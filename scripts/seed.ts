import "./env";
import { indexes, close, put, list } from "../lib/db";
import { project } from "../lib/catalog";
import { editorial } from "../lib/models";
import { seeds } from "../lib/content";
async function initialize() {
  await indexes();
  await put("SiteSettings", { id: "contributions", enabled: true }, true);
  for (const table of editorial) {
    const rows = seeds[table];
    for (const row of rows)
      await put(table, { ...row, status: "published" }, true);
    if (table === "Missions")
      for (const m of await list(table)) await project(table, m.id);
    if (table === "Lessons" || table === "ScamEntries")
      await project(table, rows[0].id);
    console.log(table, (await list(table)).length);
  }
}
initialize()
  .catch((e) => {
    console.error(
      "Initialization failed",
      e.name,
      e.code ?? "Check configuration",
    );
    process.exitCode = 1;
  })
  .finally(close);
