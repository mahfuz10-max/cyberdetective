import test from "node:test";
import assert from "node:assert/strict";
import { judge, shuffle, present } from "../lib/game";
import { missions } from "../lib/scenarios";
import { seeds } from "../lib/content";
import { command, validate, editorial } from "../lib/models";
import { blank, record, xpOf, tOf } from "../lib/shared";
import { sign, verify } from "../lib/auth";
test("all starter documents validate and references resolve", () => {
  for (const table of editorial) {
    const ids = new Set();
    for (const row of seeds[table]) {
      validate(table, { ...row, status: "published" });
      assert(!ids.has(row.id));
      ids.add(row.id);
      if ("mission" in row) assert(missions.some((m) => m.id === row.mission));
      if ("ref" in row)
        assert(seeds.ResourceLinks.some((r) => r.id === row.ref));
    }
  }
  assert.equal(seeds.Lessons.length, 21);
  assert.equal(seeds.ScamEntries.length, 19);
  assert(missions.length >= 40);
  assert.equal(new Set(missions.map((m) => m.mode)).size, 6);
});
test("English and Bengali content remains paired", () => {
  const bn = tOf(true);
  for (const s of [
    ...missions.flatMap((m) => [
      m.title,
      ...m.stages.flatMap((q) => [q.why, q.hint, q.brief, ...q.actions]),
    ]),
    ...seeds.Lessons.flatMap((l) => [
      l.title,
      l.body,
      l.question,
      l.example,
      ...l.steps,
      ...l.choices,
    ]),
    ...seeds.ScamEntries.flatMap((x) => [
      x.title,
      x.body,
      x.signs,
      x.prevent,
      x.response,
      x.example,
    ]),
  ]) {
    assert(s.split("~").length === 2, s);
    assert(bn(s).length && tOf(false)(s).length);
  }
});
test("every shuffled stage validates the evidence, action, clock and risk independently", () => {
  for (const m of missions)
    for (const q of m.stages) {
      const p = shuffle(q);
      const dto = present(p, "k", 0, 1, 0);
      for (const key of ["answer", "proof", "risk", "why"])
        assert(!(key in dto));
      const input = {
        pins: q.proof.map((i) => p.evidence.indexOf(q.evidence[i])),
        action: p.actions.indexOf(q.actions[q.answer]),
        risk: q.risk,
      };
      assert(judge(p, input, 0).correct);
      assert(!judge(p, { ...input, pins: [] }, 0).correct);
      assert(!judge(p, { ...input, action: 1 - input.action }, 0).correct);
      assert(!judge(p, { ...input, risk: (q.risk + 1) % 3 }, 0).correct);
      assert(!judge(p, input, 10, 11).correct);
    }
});
test("commands reject user-selected scores, unknown properties and non-string IDs", () => {
  assert(
    !command.safeParse({
      op: "submit",
      key: "abc",
      risk: 2,
      action: 0,
      pins: [0],
      xp: 2000,
    }).success,
  );
  assert(
    !command.safeParse({
      op: "start",
      id: { bad: 1 },
      daily: false,
      timed: false,
    }).success,
  );
  assert(
    !command.safeParse({
      op: "suggest",
      category: 0,
      kind: "case",
      channel: "chat",
      theme: "privacy",
      message: "text",
    }).success,
  );
});
test("guest replay never compounds XP", () => {
  const h = {
    id: "m",
    daily: false,
    mode: 0,
    won: true,
    xp: 50,
    date: "2026-01-01",
  };
  assert.equal(xpOf(record(record(blank, h), h)), 50);
});
test("sessions require signature, correct audience and lifetime", async () => {
  const j = await sign({ id: "guest-test" }, 60, "test");
  assert.equal((await verify(j, "test"))?.id, "guest-test");
  assert.equal(await verify(j, "other"), null);
  assert.equal(await verify(j + "x", "test"), null);
  assert.equal(await verify(await sign({ id: "x" }, -1, "test"), "test"), null);
});
