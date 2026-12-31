"use client";
import { useApp } from "./context";
import { modes, risks, channels } from "@/lib/shared";
import { useState } from "react";
const names: Record<string, string> = {
  title: "Title~শিরোনাম",
  status: "Status~অবস্থা",
  mode: "Mode~ধরন",
  topic: "Topic index~বিষয় নম্বর",
  unlock: "Unlock XP~খুলতে এক্সপি",
  xp: "XP",
  stages: "Stages~ধাপ",
  brief: "Briefing~পরিচিতি",
  proof: "Evidence indexes (start at 0)~প্রমাণ নম্বর (০ থেকে)",
  actions: "Responses~করণীয়",
  evidence: "Evidence~প্রমাণ",
  answer: "Correct index~সঠিক নম্বর",
  why: "Explanation~ব্যাখ্যা",
  risk: "Risk~ঝুঁকি",
  channel: "Channel~মাধ্যম",
  text: "Text~লেখা",
  hint: "Hint~ইঙ্গিত",
  body: "Description~বিবরণ",
  example: "Example~উদাহরণ",
  prevent: "Prevention~প্রতিরোধ",
  response: "Response~প্রতিক্রিয়া",
  ref: "Reference ID~সূত্র আইডি",
  signs: "Warning signs~সতর্কতার লক্ষণ",
  threshold: "Required XP~প্রয়োজনীয় এক্সপি",
  review: "Review date~পর্যালোচনার তারিখ",
  level: "Level~স্তর",
  path: "Learning path~শেখার পথ",
  choices: "Choices~বিকল্প",
  steps: "Steps~ধাপ",
  details: "Details~বিস্তারিত",
  mission: "Mission ID~মিশন আইডি",
  date: "Date or rotation~তারিখ বা rotation",
  reviewed: "Reviewed~যাচাই হয়েছে",
  question: "Question~প্রশ্ন",
};
const menus: Record<string, string[]> = {
  mode: modes,
  risk: risks,
  channel: channels,
  answer: ["0", "1"],
  level: ["Beginner~প্রাথমিক", "Intermediate~মধ্যবর্তী", "Advanced~অগ্রসর"],
};
function Field({
  name,
  value,
  on,
}: {
  name: string;
  value: unknown;
  on: (v: unknown) => void;
}) {
  const { t } = useApp();
  const title = t(names[name] || name);
  if (Array.isArray(value))
    return (
      <details open className="editgroup">
        <summary>{title}</summary>
        {value.map((v, i) => (
          <div className="my-4" key={i}>
            <Field
              name={String(i)}
              value={v}
              on={(entry) => on(value.map((x, j) => (i === j ? entry : x)))}
            />
          </div>
        ))}
        {["evidence", "stages", "proof"].includes(name) && (
          <div className="row">
            <button
              type="button"
              className="chip"
              onClick={() => on([...value, value[value.length - 1]])}
            >
              + {t("Duplicate last~শেষটি নকল করুন")}
            </button>
            <button
              type="button"
              className="chip"
              disabled={value.length < 2}
              onClick={() => on(value.slice(0, -1))}
            >
              − {t("Remove last~শেষটি সরান")}
            </button>
          </div>
        )}
      </details>
    );
  if (value && typeof value === "object")
    return (
      <fieldset className="editgroup stack">
        <legend>{title}</legend>
        {Object.entries(value)
          .filter(([k]) => !["createdAt", "updatedAt"].includes(k))
          .map(([k, v]) => (
            <Field
              key={k}
              name={k}
              value={v}
              on={(entry) => on({ ...value, [k]: entry })}
            />
          ))}
      </fieldset>
    );
  if (typeof value === "boolean")
    return (
      <label className="row">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => on(e.target.checked)}
        />
        {title}
      </label>
    );
  if (name === "status")
    return (
      <label>
        {title}
        <select value={String(value)} onChange={(e) => on(e.target.value)}>
          {["draft", "published", "archived"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
    );
  if (menus[name])
    return (
      <label>
        {title}
        <select
          value={Number(value)}
          onChange={(e) => on(Number(e.target.value))}
        >
          {menus[name].map((s, i) => (
            <option key={s} value={i}>
              {t(s)}
            </option>
          ))}
        </select>
      </label>
    );
  if (typeof value === "number")
    return (
      <label>
        {title}
        <input
          type="number"
          min="0"
          value={value}
          onChange={(e) => on(Number(e.target.value))}
        />
      </label>
    );
  return (
    <label>
      {title}
      <textarea
        rows={String(value).length > 90 ? 4 : 1}
        value={String(value)}
        onChange={(e) => on(e.target.value)}
        required
      />
    </label>
  );
}
export default function Editor({
  value,
  edit,
}: {
  value: string;
  edit: (s: string) => void;
}) {
  const { t } = useApp(),
    [raw, set] = useState(false);
  let item;
  try {
    item = JSON.parse(value);
  } catch {}
  return (
    <div className="stack editor">
      <div className="row">
        <button
          className="chip"
          type="button"
          disabled={!item}
          aria-pressed={!raw && !!item}
          onClick={() => set(false)}
        >
          {t("Fields~ঘর")}
        </button>
        <button
          className="chip"
          type="button"
          aria-pressed={raw || !item}
          onClick={() => set(true)}
        >
          JSON
        </button>
      </div>
      {item && !raw ? (
        <>
          <small>
            {t("Use English~ইংরেজি")} <code>~</code>{" "}
            {t("Bengali · indexes start at zero~বাংলা · নম্বর শূন্য থেকে")}
          </small>
          <Field
            name="Record"
            value={item}
            on={(d) => edit(JSON.stringify(d, null, 2))}
          />
        </>
      ) : (
        <textarea
          aria-label="JSON"
          className="font-mono text-sm"
          rows={12}
          value={value}
          required
          onChange={(e) => edit(e.target.value)}
        />
      )}
    </div>
  );
}
