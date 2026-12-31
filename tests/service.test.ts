import { test, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { execute, init, manage } from "../lib/service";
import { limit, put, read, close, persistent } from "../lib/db";
import { type Actor } from "../lib/auth";
import { type Round, type Result } from "../lib/shared";
import { missions } from "../lib/scenarios";
if (
  persistent &&
  (!process.env.MONGODB_DB?.endsWith("_test") ||
    !process.env.MONGODB_URI?.startsWith("mongodb://127.0.0.1:"))
)
  throw Error(
    "Integration tests only accept a disposable local _test database.",
  );
after(close);
const guest = { id: "guest-" + randomUUID() };
async function user(admin = false): Promise<Actor> {
  const id = "test-" + randomUUID();
  await put("Users", {
    id,
    name: "Test " + id,
    version: 1,
    active: true,
    admin,
  });
  return { id, user: (await read("Users", id))! };
}
async function open(a: Actor, id = "case-01", daily = false) {
  return (await execute(a, { op: "start", id, daily, timed: false })) as Round;
}
function solve(r: Round, id = "case-01") {
  const q = missions.find((m) => m.id === id)!.stages[r.stage];
  return {
    op: "submit" as const,
    key: r.key,
    pins: q.proof.map((i) =>
      r.evidence.findIndex((e) => e.text === q.evidence[i].text),
    ),
    action: r.actions.indexOf(q.actions[q.answer]),
    risk: q.risk,
  };
}
test("public catalog contains no keys, stages or solutions", async () => {
  const s = await init(guest);
  assert(!JSON.stringify(s.data).match(/"(answer|proof|stages|why)":/));
  assert.equal(s.data.missions.length, 42);
});
test("round locked to owner and consumed exactly once", async () => {
  const a = await user(),
    q = solve(await open(a));
  await assert.rejects(execute(guest, q));
  const result = await Promise.allSettled([execute(a, q), execute(a, q)]);
  assert.equal(result.filter((x) => x.status === "fulfilled").length, 1);
  const replay = (await execute(a, solve(await open(a)))) as Result;
  assert.equal(replay.xp, 0);
  assert.equal((await init(a)).profile.history.length, 1);
  await assert.rejects(open(guest, "case-42"));
});
test("wrong first stage prevents completing the case, replay unlocks next mission", async () => {
  const a = await user(),
    id = "case-31";
  for (const valid of [false, true]) {
    const first = solve(await open(a, id), id);
    const r = (await execute(a, {
      ...first,
      pins: valid ? first.pins : [],
    })) as Result;
    assert.equal(r.xp, 0);
    assert(r.next);
    const end = (await execute(
      a,
      solve((await execute(a, { op: "advance", key: r.next })) as Round, id),
    )) as Result;
    assert.equal(end.xp, valid ? 100 : 0);
  }
  await open(a, "case-36");
});
test("daily eligibility and award enforced", async () => {
  const a = await user(),
    id = (await init(a)).data.daily;
  await assert.rejects(open(a, "case-11", true));
  for (const replay of [false, true]) {
    let r = await open(a, id, true);
    for (;;) {
      const end = (await execute(a, solve(r, id))) as Result;
      if (!end.next) {
        assert.equal(
          end.xp,
          replay ? 0 : missions.find((m) => m.id === id)!.xp + 25,
        );
        break;
      }
      r = (await execute(a, { op: "advance", key: end.next })) as Round;
    }
  }
});
test("bookmarks, knowledge checks, moderation and admin boundaries", async () => {
  const a = await user(),
    admin = await user(true);
  await assert.rejects(manage(guest));
  await assert.rejects(manage(a));
  await assert.rejects(execute(a, { op: "access", id: a.id, active: false }));
  const id = "lesson-01";
  await execute(a, { op: "save", id, on: true });
  await execute(a, { op: "study", id, choice: 1 });
  let info = await init(a);
  assert.deepEqual(info.profile.saved, [id]);
  assert.deepEqual(info.profile.learned, [id]);
  await execute(a, { op: "save", id, on: false });
  info = await init(a);
  assert.deepEqual(info.profile.saved, []);
  const suggestion = {
    op: "suggest" as const,
    kind: "case" as const,
    theme: "pressure" as const,
    channel: "chat" as const,
    category: 1,
  };
  await assert.rejects(execute(guest, suggestion));
  await execute(a, suggestion);
  const records = await manage(admin);
  const row = records.Contributions.find(
    (v: { userId: string }) => v.userId === a.id,
  );
  assert.equal(row.status, "pending");
  await execute(admin, { op: "moderate", id: row.id, status: "accepted" });
  assert.equal((await read("Contributions", row.id))?.status, "accepted");
  await execute(admin, { op: "access", id: a.id, active: false });
  assert.equal((await read("Users", a.id))?.active, false);
  const draft = {
    op: "publish" as const,
    table: "Missions" as const,
    value: { ...missions[0], id: "draft-" + randomUUID(), status: "draft" },
  };
  await assert.rejects(execute(a, draft));
  await execute(admin, draft);
  await assert.rejects(open(a, draft.value.id));
});
test("rate bucket stops excessive requests", async () => {
  const id = randomUUID();
  assert(await limit(id, 1));
  assert(!(await limit(id, 1)));
});
test("timed follow-ups wait for the player and only open once", async () => {
  const a = await user(),
    id = "case-31";
  const start = (await execute(a, {
    op: "start",
    id,
    daily: false,
    timed: true,
  })) as Round;
  const result = (await execute(a, solve(start, id))) as Result;
  assert(result.next);
  const time = Date.now();
  const next = (await execute(a, { op: "advance", key: result.next })) as Round;
  assert(next.until >= time + 120000);
  await assert.rejects(execute(a, { op: "advance", key: result.next }));
});
test("resume keeps shuffled evidence private to owner and rejects consumed or timed rounds", async () => {
  const r = await open(guest);
  const cmd = {
    op: "resume" as const,
    id: "case-01",
    daily: false,
    key: r.key,
  };
  assert.deepEqual(await execute(guest, cmd), r);
  await assert.rejects(execute({ id: "guest-" + randomUUID() }, cmd));
  await assert.rejects(execute(guest, { ...cmd, id: "case-02" }));
  await execute(guest, solve(r));
  await assert.rejects(execute(guest, cmd));
  const timed = (await execute(guest, {
    op: "start",
    id: cmd.id,
    daily: false,
    timed: true,
  })) as Round;
  await assert.rejects(execute(guest, { ...cmd, key: timed.key }));
});
