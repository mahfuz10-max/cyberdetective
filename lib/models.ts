import { z } from "zod";
const id = z.string().regex(/^[a-zA-Z0-9_-]{1,110}$/),
  text = z.string().trim().min(1).max(2000),
  mode = z.int().min(0).max(5),
  day = z.iso.date(),
  status = z.enum(["published", "draft", "archived"]),
  base = { id, title: text, status },
  xp = z.int().min(0).max(500),
  userId = id,
  mission = id;
const exhibit = z.object({ channel: z.int().min(0).max(3), text });
const stage = z
  .object({
    brief: text,
    evidence: z.array(exhibit).min(2).max(12),
    actions: z.tuple([text, text]),
    hint: text,
    answer: z.int().min(0).max(1),
    why: text,
    risk: z.int().min(0).max(2),
    proof: z.array(z.int().nonnegative()).min(1),
  })
  .refine(
    (s) =>
      new Set(s.proof).size === s.proof.length &&
      s.proof.every((i) => i < s.evidence.length),
  );
export const editorial = [
  "Missions",
  "Lessons",
  "ScamEntries",
  "DailyChallenges",
  "Achievements",
  "ResourceLinks",
] as const;
export const suggestion = z.strictObject({
  category: z.int().min(0).max(18),
  channel: z.enum(["chat", "email", "web", "phone"]),
  theme: z.enum(["pressure", "impersonation", "recovery", "privacy"]),
  kind: z.enum(["case", "guide"]),
});
export const models = {
  Users: z.object({
    id,
    name: text,
    admin: z.boolean(),
    active: z.boolean(),
    version: z.int().nonnegative(),
  }),
  UserProfiles: z.object({ id, userId, language: z.enum(["en", "bn"]) }),
  Missions: z.object({
    ...base,
    mode,
    topic: z.int().min(0).max(18),
    unlock: z.int().nonnegative(),
    xp: xp.min(1).max(475),
    stages: z.array(stage).min(1).max(8),
  }),
  CaseFiles: z.object({ ...base, mission, brief: text }),
  EvidenceItems: z.object({
    id,
    mission,
    stage: z.int(),
    ...exhibit.shape,
    status,
  }),
  Challenges: z.object({ id, mission, stage, status }),
  ChallengeAttempts: z.object({
    id,
    userId,
    mission,
    correct: z.boolean(),
    stage: z.int(),
    xp,
  }),
  GameSessions: z.object({
    id,
    userId,
    mission,
    stage: z.int(),
    daily: z.boolean(),
    date: day,
    passed: z.boolean(),
    pending: z.boolean().default(false),
    puzzle: stage,
    expiresAt: z.date(),
    until: z.number(),
    revision: text,
  }),
  LearningPaths: z.object({ ...base, order: z.int() }),
  Lessons: z.object({
    ...base,
    path: text,
    level: z.int().min(0).max(2),
    body: text,
    example: text,
    steps: z.array(text).min(2),
    details: z.array(text).min(2).optional(),
    question: text,
    choices: z.tuple([text, text]),
    answer: z.int().min(0).max(1),
    mission,
    ref: id,
  }),
  LessonProgress: z.object({ id, userId, lesson: id }),
  ScamCategories: z.object({ ...base, topic: z.int() }),
  ScamEntries: z.object({
    ...base,
    body: text,
    signs: text,
    example: text,
    prevent: text,
    response: text,
    mission,
    ref: id,
    review: day,
  }),
  Achievements: z.object({ ...base, threshold: xp.or(z.int().positive()) }),
  UserAchievements: z.object({ id, userId, achievement: id }),
  DailyChallenges: z.object({
    id,
    mission,
    status,
    date: z.union([day, z.literal("rotation")]),
    reviewed: z.literal(true),
  }),
  LeaderboardRecords: z.object({
    id,
    userId,
    mission,
    daily: z.boolean(),
    date: day,
    xp,
    mode,
    won: z.boolean(),
  }),
  Bookmarks: z.object({ id, userId, lesson: id }),
  Contributions: z.object({
    ...suggestion.shape,
    id,
    userId,
    status: z.enum(["pending", "accepted", "rejected", "published"]),
  }),
  ResourceLinks: z.object({
    ...base,
    url: z.url({ protocol: /^https$/ }),
    body: text,
  }),
  ModerationLogs: z.object({ id, userId, target: id, operation: text }),
  SiteSettings: z.object({ id, enabled: z.boolean() }),
  Limits: z.object({ id, hits: z.int(), expiresAt: z.date() }),
};
export type Table = keyof typeof models;
export type Row<K extends Table> = z.infer<(typeof models)[K]> & {
  createdAt: Date;
  updatedAt: Date;
};
export const now = () => new Date();
export function validate<K extends Table>(table: K, input: unknown) {
  return models[table].parse(input) as z.infer<(typeof models)[K]>;
}
export const changeSchema = z.strictObject({
  table: z.enum(editorial),
  value: z.record(z.string(), z.unknown()),
});
export const command = z.discriminatedUnion("op", [
  z.strictObject({
    op: z.literal("start"),
    id,
    daily: z.boolean(),
    timed: z.boolean(),
  }),
  z.strictObject({
    op: z.literal("submit"),
    key: id,
    pins: z.array(z.int().min(0).max(11)).max(12),
    action: z.int().min(0).max(1),
    risk: z.int().min(0).max(2),
  }),
  z.strictObject({ op: z.literal("resume"), key: id, id, daily: z.boolean() }),
  z.strictObject({ op: z.literal("advance"), key: id }),
  z.strictObject({ op: z.literal("study"), id, choice: z.int().min(0).max(1) }),
  z.strictObject({ op: z.literal("save"), id, on: z.boolean() }),
  z.strictObject({ op: z.literal("suggest"), ...suggestion.shape }),
  z.strictObject({ op: z.literal("logout") }),
  z.strictObject({ op: z.literal("publish"), ...changeSchema.shape }),
  z.strictObject({
    op: z.literal("moderate"),
    id,
    status: models.Contributions.shape.status,
  }),
  z.strictObject({ op: z.literal("access"), id, active: z.boolean() }),
]);
export type Command = z.infer<typeof command>;
