"use client";
import Editor from "./Editor";
import { useEffect, useState } from "react";
import { useApp, request } from "./context";
import type { Command } from "@/lib/models";
type Doc = Record<string, unknown> & { id: string };
type Records = Record<string, Doc[]>;
export default function Admin() {
  const { person, t, notify, refresh } = useApp();
  const [db, set] = useState<Records>(),
    [table, pick] = useState("Missions"),
    [value, edit] = useState(""),
    [busy, wait] = useState(false);
  useEffect(() => {
    if (person?.admin)
      request<Records>(undefined, true)
        .then(set)
        .catch(() => notify("Admin unavailable~প্রশাসন সেবা নেই"));
  }, [person?.admin, notify]);
  if (!person?.admin)
    return <h2>{t("Administrator access required~প্রশাসকের অনুমতি প্রয়োজন")}</h2>;
  if (!db) return <p>{t("Loading…~লোড হচ্ছে…")}</p>;
  async function save(x: Command) {
    wait(true);
    try {
      await request(x);
      set(await request<Records>(undefined, true));
      await refresh();
      notify("Saved~সংরক্ষিত");
      edit("");
    } catch {
      notify("Check permissions, fields and references~অনুমতি, তথ্য ও সূত্র দেখুন");
    } finally {
      wait(false);
    }
  }
  const editable = !["Users", "Contributions", "ModerationLogs"].includes(
    table,
  );
  return (
    <>
      <h1>{t("Administration~প্রশাসন")}</h1>
      <div className="row">
        {Object.keys(db).map((k) => (
          <button
            className="chip"
            key={k}
            aria-pressed={table === k}
            onClick={() => {
              pick(k);
              edit("");
            }}
          >
            {k}
          </button>
        ))}
      </div>
      {editable && (
        <form
          className="stack my-8"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              save({
                op: "publish",
                table: table as "Missions",
                value: JSON.parse(value),
              });
            } catch {
              notify("Invalid JSON~ভুল JSON");
            }
          }}
        >
          <p>
            {t(
              "Select a record below to edit. Use a new id to create a copy. Set status to draft, published or archived. Review both languages before publishing.~সম্পাদনার জন্য নথি বাছুন। নতুন কপির জন্য id বদলান। status হিসেবে draft, published বা archived দিন। প্রকাশের আগে দুই ভাষা যাচাই করুন।",
            )}
          </p>
          {value ? (
            <Editor value={value} edit={edit} />
          ) : (
            <button
              type="button"
              className="btn"
              onClick={() =>
                edit(
                  JSON.stringify(
                    { ...db[table][0], id: "", status: "draft" },
                    null,
                    2,
                  ),
                )
              }
            >
              {t("New draft~নতুন খসড়া")}
            </button>
          )}
          <button className="btn primary" disabled={busy || !value}>
            {t("Validate and save~যাচাই ও সংরক্ষণ")}
          </button>
        </form>
      )}
      {db[table].map((d) => (
        <div className="line" key={d.id}>
          <small>{d.id}</small>
          {editable ? (
            <>
              <b>
                {t(String(d.title || d.mission))} · {String(d.status)}
              </b>
              <button
                className="chip"
                onClick={() => {
                  edit(JSON.stringify(d, null, 2));
                  requestAnimationFrame(() =>
                    document.querySelector(".editor")?.scrollIntoView(),
                  );
                }}
              >
                {t("Edit~সম্পাদনা")}
              </button>
            </>
          ) : (
            <>
              <code className="break-all text-sm">{JSON.stringify(d)}</code>
              {table === "Users" && !d.admin && (
                <button
                  className="chip"
                  disabled={busy}
                  onClick={() =>
                    save({ op: "access", id: d.id, active: !d.active })
                  }
                >
                  {t(d.active ? "Suspend~স্থগিত" : "Restore~ফেরান")}
                </button>
              )}
              {table === "Contributions" &&
                (["accepted", "rejected", "published"] as const).map(
                  (status) => (
                    <button
                      key={status}
                      className="chip"
                      disabled={busy}
                      onClick={() => save({ op: "moderate", id: d.id, status })}
                    >
                      {status}
                    </button>
                  ),
                )}
            </>
          )}
        </div>
      ))}
    </>
  );
}
