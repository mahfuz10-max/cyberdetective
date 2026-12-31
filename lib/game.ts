import { randomInt } from "node:crypto";
import type { Puzzle } from "./scenarios";
export function shuffle(p: Puzzle) {
  const ids = p.evidence.map((_, i) => i);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const flip = randomInt(2);
  return {
    ...p,
    evidence: ids.map((i) => p.evidence[i]),
    proof: p.proof.map((i) => ids.indexOf(i)),
    actions: flip ? [...p.actions].reverse() : p.actions,
    answer: flip ? 1 - p.answer : p.answer,
  };
}
export function judge(
  q: Puzzle,
  input: { pins: number[]; action: number; risk: number },
  until: number,
  now = Date.now(),
) {
  const correct =
    (!until || now <= until) &&
    q.answer === input.action &&
    q.risk === input.risk &&
    q.proof.length === input.pins.length &&
    q.proof.every((i) => input.pins.includes(i));
  return {
    correct,
    why: q.why,
    proof: q.proof.map((i) => q.evidence[i].text),
    action: q.actions[q.answer],
    risk: q.risk,
  };
}
export function present(
  p: Puzzle,
  key: string,
  stage: number,
  total: number,
  until: number,
) {
  return {
    brief: p.brief,
    evidence: p.evidence,
    actions: p.actions,
    hint: p.hint,
    count: p.proof.length,
    key,
    stage,
    total,
    until,
  };
}
