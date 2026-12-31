import { MongoClient, type Document } from "mongodb";
import { models, type Table, type Row, validate } from "./models";
type Doc = Document & { _id: string };
const g = globalThis as typeof globalThis & {
  client?: MongoClient;
  cache?: Map<string, Row<Table>>;
};
const ram = (g.cache ??= new Map());
export const persistent = !!process.env.MONGODB_URI;
export function database() {
  if (!process.env.MONGODB_URI) throw Error("Configure MONGODB_URI");
  return (g.client ??= new MongoClient(process.env.MONGODB_URI, {
    maxPoolSize: 8,
    serverSelectionTimeoutMS: 5000,
  })).db(process.env.MONGODB_DB || "cyberdetective");
}
const col = (t: Table) => database().collection<Doc>(t);
export async function read<K extends Table>(t: K, id: string) {
  const data = persistent
    ? await col(t).findOne({ _id: id }, { projection: { _id: 0 } })
    : ram.get(t + ":" + id);
  return data as Row<K> | undefined;
}
export async function list<K extends Table>(
  t: K,
  where: Record<string, string | boolean> = {},
) {
  const data = persistent
    ? await col(t)
        .find(where, { projection: { _id: 0 } })
        .toArray()
    : Array.from(ram)
        .filter(
          ([k, v]) =>
            k.startsWith(t + ":") &&
            Object.entries(where).every(([a, b]) => Reflect.get(v, a) === b),
        )
        .map(([, v]) => v);
  return data as Row<K>[];
}
export async function put<K extends Table>(
  t: K,
  input: unknown,
  insert = false,
) {
  const data = validate(t, input),
    k = t + ":" + data.id,
    now = new Date();
  if (persistent) {
    const update = insert
      ? { $setOnInsert: { ...data, createdAt: now, updatedAt: now } }
      : { $set: { ...data, updatedAt: now }, $setOnInsert: { createdAt: now } };
    const r = await col(t).updateOne({ _id: data.id }, update, {
      upsert: true,
    });
    return !!r.upsertedCount;
  }
  const old = ram.get(k);
  if (!insert || !old)
    ram.set(k, {
      ...data,
      createdAt: old?.createdAt || now,
      updatedAt: now,
    } as Row<Table>);
  return !old;
}
export async function take<K extends Table>(t: K, id: string, userId: string) {
  if (persistent)
    return (await col(t).findOneAndDelete({
      _id: id,
      userId,
    })) as Row<K> | null;
  const k = t + ":" + id,
    v = ram.get(k);
  if (!v || !("userId" in v) || v.userId !== userId) return null;
  ram.delete(k);
  return v as Row<K>;
}
export async function limit(ip: string, n = 100) {
  const now = Date.now(),
    id = ip + "-" + Math.floor(now / 60000),
    expiresAt = new Date(now + 120000);
  if (persistent) {
    const data = await col("Limits").findOneAndUpdate(
      { _id: id },
      {
        $inc: { hits: 1 },
        $setOnInsert: { expiresAt, id, createdAt: new Date() },
        $currentDate: { updatedAt: true },
      },
      { upsert: true, returnDocument: "after" },
    );
    return (data?.hits || 0) <= n;
  }
  for (const [k, v] of ram)
    if ("expiresAt" in v && v.expiresAt.getTime() < now) ram.delete(k);
  const key = "Limits:" + id,
    old = ram.get(key) as Row<"Limits"> | undefined;
  const hits = (old?.hits || 0) + 1;
  await put("Limits", { id, hits, expiresAt });
  return hits <= n;
}
export async function indexes() {
  for (const t of Object.keys(models) as Table[]) {
    const c = col(t);
    await c.createIndex({ id: 1 }, { unique: true });
    const fields = models[t].shape;
    for (const key of [
      "status",
      "userId",
      "mission",
      "topic",
      "date",
      "lesson",
      "path",
      "mode",
      "achievement",
    ])
      if (key in fields) await c.createIndex({ [key]: 1 });
    if ("expiresAt" in fields)
      await c.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  }
  await col("LeaderboardRecords").createIndex({ userId: 1, date: -1 });
  await col("DailyChallenges").createIndex({ date: 1, status: 1 });
}
export async function close() {
  await g.client?.close();
}
export async function aggregateScores(start: string) {
  return col("LeaderboardRecords")
    .aggregate<{ name: string; xp: number }>([
      { $match: { won: true, date: { $gte: start } } },
      { $group: { _id: "$userId", xp: { $sum: "$xp" } } },
      {
        $lookup: {
          from: "Users",
          localField: "_id",
          foreignField: "_id",
          as: "owner",
        },
      },
      { $unwind: "$owner" },
      { $match: { "owner.active": true } },
      { $sort: { xp: -1, _id: 1 } },
      { $limit: 50 },
      { $project: { _id: 0, name: "$owner.name", xp: 1 } },
    ])
    .toArray();
}
// A single immutable award per member and slot, including concurrent replays.
export async function storeOutcome(input: unknown) {
  const data = validate("LeaderboardRecords", input);
  if (!persistent) {
    const key = "LeaderboardRecords:" + data.id,
      prior = ram.get(key) as Row<"LeaderboardRecords"> | undefined;
    if (prior?.won || (prior && !data.won)) return false;
    await put("LeaderboardRecords", data);
    return true;
  }
  const now = new Date();
  try {
    const result = await col("LeaderboardRecords").updateOne(
      { _id: data.id, won: false },
      { $set: { ...data, updatedAt: now }, $setOnInsert: { createdAt: now } },
      { upsert: true },
    );
    return !!(result.upsertedCount || result.modifiedCount);
  } catch (e) {
    if (e instanceof Error && "code" in e && e.code === 11000) return false;
    throw e;
  }
}
