import { randomUUID } from "node:crypto";
import { type Actor, configured } from "./auth";
import {
  put,
  list,
  take,
  read,
  storeOutcome,
  persistent,
  aggregateScores,
} from "./db";
import { type Command, editorial, validate } from "./models";
import { catalog, published, project, docs } from "./catalog";
import { present, judge, shuffle } from "./game";
import {
  type RecordItem,
  dayUTC,
  blank,
  xpOf,
  type Profile,
  type Board,
} from "./shared";
import type { Mission } from "./scenarios";
export class HttpError extends Error {
  constructor(public status: number) {
    super("Request rejected");
  }
}
function check(condition: unknown, status = 400): asserts condition {
  if (!condition) throw new HttpError(status);
}
async function progress(userId: string): Promise<Profile> {
  const [scores, saves, lessons] = await Promise.all([
    list("LeaderboardRecords", { userId }),
    list("Bookmarks", { userId }),
    list("LessonProgress", { userId }),
  ]);
  const history = scores
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .map(({ mission: id, date, xp, won, mode, daily }): RecordItem => ({
      id,
      date,
      xp,
      won,
      mode,
      daily,
    }));
  return {
    history,
    saved: saves.map((x) => x.lesson),
    learned: lessons.map((x) => x.lesson),
  };
}
async function leaders() {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  const monday = d.toISOString().slice(0, 10);
  if (persistent) {
    const [weekly, all] = await Promise.all([
      aggregateScores(monday),
      aggregateScores(""),
    ]);
    return { weekly, all };
  }
  const users = new Map(
    (await list("Users", { active: true })).map((u) => [u.id, u.name]),
  );
  const data = await list("LeaderboardRecords", { won: true });
  function board(start: string): Board {
    const totals = new Map<string, number>();
    for (const r of data)
      if (users.has(r.userId) && r.date >= start)
        totals.set(r.userId, (totals.get(r.userId) || 0) + r.xp);
    return [...totals]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 50)
      .map(([id, xp]) => ({ name: users.get(id)!, xp }));
  }
  return { weekly: board(monday), all: board("") };
}
export async function init(a: Actor) {
  const [data, boards, profile] = await Promise.all([
    catalog(),
    leaders(),
    a.user ? progress(a.id) : blank,
  ]);
  return {
    data,
    ...boards,
    profile,
    person: a.user ? { name: a.user.name, admin: a.user.admin } : null,
    auth: configured,
  };
}
export async function manage(a: Actor) {
  check(a.user?.admin, 403);
  return Object.fromEntries(
    await Promise.all(
      [...editorial, "Users", "Contributions", "ModerationLogs"].map(
        async (t) => [
          t,
          editorial.some((x) => x === t)
            ? await docs(t as (typeof editorial)[number])
            : await list(t as "Users" | "Contributions" | "ModerationLogs"),
        ],
      ),
    ),
  );
}
async function round(
  userId: string,
  m: Mission,
  revision: string,
  daily: boolean,
  timed: boolean,
  stage = 0,
  passed = true,
) {
  const key = randomUUID(),
    puzzle = shuffle(m.stages[stage]),
    until = timed ? Date.now() + 120000 : 0;
  await put("GameSessions", {
    id: key,
    userId,
    mission: m.id,
    puzzle,
    revision,
    stage,
    daily,
    date: dayUTC(),
    until,
    passed,
    expiresAt: new Date(Date.now() + 3600000),
  });
  return present(puzzle, key, stage, m.stages.length, until);
}
export async function execute(a: Actor, x: Command) {
  const userId = a.id;
  if (x.op === "start") {
    const m = (await published("Missions")).find((m) => m.id === x.id);
    check(m, 404);
    if (x.daily) check((await catalog()).daily === m.id);
    if (m.unlock)
      check(a.user && xpOf(await progress(userId)) >= m.unlock, 403);
    return round(userId, m, m.updatedAt.toISOString(), x.daily, x.timed);
  }
  if (x.op === "resume") {
    const s = await read("GameSessions", x.key);
    check(
      s &&
        s.userId === userId &&
        s.mission === x.id &&
        s.daily === x.daily &&
        !s.pending &&
        !s.until &&
        s.expiresAt.getTime() > Date.now() &&
        s.date === dayUTC(),
      409,
    );
    const m = (await published("Missions")).find((m) => m.id === s.mission);
    check(m && s.revision === m.updatedAt.toISOString(), 409);
    return present(s.puzzle, x.key, s.stage, m.stages.length, 0);
  }
  if (x.op === "submit" || x.op === "advance") {
    const s = await take("GameSessions", x.key, userId);
    check(s && s.expiresAt.getTime() > Date.now() && s.date === dayUTC(), 409);
    const m = (await published("Missions")).find((m) => m.id === s.mission);
    check(m && s.revision === m.updatedAt.toISOString(), 409);
    if (x.op === "advance") {
      check(s.pending, 409);
      return round(
        userId,
        m,
        s.revision,
        s.daily,
        !!s.until,
        s.stage + 1,
        s.passed,
      );
    }
    check(!s.pending, 409);
    const result = judge(s.puzzle, x, s.until);
    const won = s.passed && result.correct,
      done = s.stage + 1 === m.stages.length;
    // Do not consume timed play while the player reads feedback.
    const next = done ? undefined : randomUUID();
    if (next)
      await put("GameSessions", { ...s, id: next, pending: true, passed: won });
    let xp = won && done ? m.xp + (s.daily ? 25 : 0) : 0;
    if (a.user) {
      const id = userId + "-" + (s.daily ? "daily-" + s.date : m.id);
      if (done) {
        const record = {
          id,
          mission: m.id,
          userId,
          daily: s.daily,
          date: s.date,
          mode: m.mode,
          xp,
          won,
        };
        if (!(await storeOutcome(record))) xp = 0;
      }
      await put("ChallengeAttempts", {
        id: x.key,
        mission: m.id,
        userId,
        stage: s.stage,
        correct: result.correct,
        xp,
      });
      if (xp) {
        const total = xpOf(await progress(userId));
        for (const b of await published("Achievements"))
          if (total >= b.threshold)
            await put(
              "UserAchievements",
              { id: userId + "-" + b.id, userId, achievement: b.id },
              true,
            );
      }
    }
    return { ...result, xp, next, won };
  }
  if (x.op === "study" || x.op === "save") {
    const lesson = (await published("Lessons")).find((l) => l.id === x.id);
    check(lesson, 404);
    const id = userId + "-" + x.id;
    if (x.op === "study") {
      const correct = lesson.answer === x.choice;
      if (correct && a.user)
        await put("LessonProgress", { id, userId, lesson: x.id });
      return { correct, answer: lesson.answer };
    }
    if (a.user) {
      if (x.on) await put("Bookmarks", { id, userId, lesson: x.id });
      else await take("Bookmarks", id, userId);
    }
    return { ok: true };
  }
  if (x.op === "logout") {
    if (a.user) await put("Users", { ...a.user, version: a.user.version + 1 });
    return { ok: true };
  }
  if (x.op === "suggest") {
    check(a.user, 401);
    check(
      (await read("SiteSettings", "contributions"))?.enabled !== false,
      403,
    );
    await put("Contributions", {
      ...x,
      userId,
      id: randomUUID(),
      status: "pending",
    });
    return { ok: true };
  }
  check(a.user?.admin, 403);
  const log = { id: randomUUID(), userId, operation: x.op };
  if (x.op === "publish") {
    const item = validate(x.table, x.value);
    check(item.id.length <= 45);
    if ("mission" in item)
      check((await docs("Missions")).some((m) => m.id === item.mission));
    if ("ref" in item)
      check((await docs("ResourceLinks")).some((r) => r.id === item.ref));
    await put(x.table, item);
    await project(x.table, item.id);
    await put("ModerationLogs", {
      ...log,
      operation: "publish " + x.table + " " + item.status,
      target: item.id,
    });
  } else if (x.op === "moderate") {
    const item = await read("Contributions", x.id);
    check(item, 404);
    await put("Contributions", { ...item, status: x.status });
    await put("ModerationLogs", { ...log, target: x.id, operation: x.status });
  } else {
    const user = await read("Users", x.id);
    check(user && !user.admin);
    await put("Users", {
      ...user,
      active: x.active,
      version: user.version + 1,
    });
    await put("ModerationLogs", { ...log, target: x.id });
  }
  return { ok: true };
}
