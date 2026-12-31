import { seeds } from "./content";
import { type Row, editorial } from "./models";
import { persistent, list, put } from "./db";
import { dayUTC, type Catalog } from "./shared";
type Topic = (typeof editorial)[number];
export async function docs<K extends Topic>(t: K): Promise<Row<K>[]> {
  const saved = await list(t);
  if (persistent) return saved;
  const defaults = seeds[t].map((v) => ({
    ...v,
    createdAt: new Date(0),
    updatedAt: new Date(0),
    status: "published",
  })) as unknown as Row<K>[];
  return [
    ...defaults.filter((d) => !saved.some((s) => s.id === d.id)),
    ...saved,
  ];
}
export async function published<K extends Topic>(t: K) {
  return (await docs(t))
    .filter((x) => x.status === "published")
    .sort((a, b) => a.id.localeCompare(b.id));
}
export async function catalog(): Promise<Catalog> {
  const [ms, ls, scams, resources, badges, days] = await Promise.all([
    published("Missions"),
    published("Lessons"),
    published("ScamEntries"),
    published("ResourceLinks"),
    published("Achievements"),
    published("DailyChallenges"),
  ]);
  const day = dayUTC(),
    valid = days.filter((d) => ms.some((m) => m.id === d.mission && !m.unlock)),
    pool = valid.filter((d) => d.date === "rotation");
  const daily =
    (
      valid.find((d) => d.date === day) ||
      pool[Math.floor(Date.parse(day) / 86400000) % pool.length]
    )?.mission || "";
  const missions = ms.map(({ id, title, mode, topic, unlock, xp }) => ({
    id,
    title,
    mode,
    topic,
    unlock,
    xp,
  }));
  const lessons = ls.map(
    ({
      id,
      title,
      level,
      path,
      body,
      example,
      steps,
      details,
      question,
      choices,
      mission,
      ref,
    }) => ({
      id,
      title,
      level,
      path,
      body,
      example,
      steps,
      details,
      question,
      choices,
      mission,
      ref,
    }),
  );
  return { missions, lessons, scams, resources, badges, daily, day };
}
export async function project(t: Topic, id: string) {
  if (t === "Missions") {
    const m = (await docs(t)).find((m) => m.id === id)!;
    const { title, status } = m;
    await put("CaseFiles", {
      id,
      title,
      status,
      mission: id,
      brief: m.stages[0].brief,
    });
    for (const table of ["EvidenceItems", "Challenges"] as const)
      for (const old of await list(table, { mission: id }))
        await put(table, { ...old, status: "archived" });
    for (const [index, s] of m.stages.entries()) {
      const key = id + "-" + index;
      await put("Challenges", { id: key, mission: id, status, stage: s });
      await Promise.all(
        s.evidence.map((e, j) =>
          put("EvidenceItems", {
            ...e,
            id: key + "-" + j,
            stage: index,
            mission: id,
            status,
          }),
        ),
      );
    }
  }
  if (t === "Lessons" || t === "ScamEntries") {
    const items = await docs(t);
    const unique = new Set(
      items.map((item) => ("path" in item ? item.path : item.title)),
    );
    for (const [i, title] of Array.from(unique).entries())
      await put(t === "Lessons" ? "LearningPaths" : "ScamCategories", {
        id: "type-" + i,
        title,
        order: i,
        topic: i,
        status: "published",
      });
  }
}
