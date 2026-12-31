"use client";
import { Certificate } from "./Certificate";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  ArrowUpRight,
  Bookmark,
  ChevronDown,
  Check,
  ArrowRight,
} from "lucide-react";
import Fuse from "fuse.js";
import { labs, modes, type Lesson, type Entry } from "@/lib/shared";
import { useApp, request } from "./context";
const levels = ["Beginner~প্রাথমিক", "Intermediate~মধ্যবর্তী", "Advanced~অগ্রসর"];
export function Resources({ id }: { id?: string }) {
  const { t, data } = useApp();
  return (
    <>
      {!id && (
        <>
          <h1>{t("Resource library~তথ্যসূত্র")}</h1>
          <p className="mb-10">
            {t(
              "Official services and trusted educational references. Check local procedures on the organization’s current website.~সরকারি সেবা ও নির্ভরযোগ্য শিক্ষাসূত্র। বর্তমান নিয়ম সংশ্লিষ্ট সাইটে দেখুন।",
            )}
          </p>
        </>
      )}
      {data.resources
        .filter((x) => !id || x.id === id)
        .map((r) => (
          <a
            className="line"
            href={r.url}
            key={r.id}
            target="_blank"
            rel="noopener noreferrer"
          >
            <b>{t(r.title)}</b>
            <small>{t(r.body)}</small>
            <ArrowUpRight className="ml-auto" size={17} />
          </a>
        ))}
    </>
  );
}
export function Library() {
  const { data, t } = useApp(),
    [q, type] = useState("");
  const list = useMemo(
    () =>
      new Fuse(data.scams, {
        keys: ["title", "body", "signs"],
        threshold: 0.37,
        ignoreLocation: true,
      }),
    [data.scams],
  );
  const entries = q ? list.search(q).map((x) => x.item) : data.scams;
  return (
    <>
      <h1>{t("Scam library~প্রতারণা কোষ")}</h1>
      <p>
        {t(
          "A growing field guide for Bangladesh and beyond. New variations appear regularly.~বাংলাদেশ ও বিশ্বের জন্য ক্রমবর্ধমান নির্দেশিকা। নিয়মিত নতুন ধরন দেখা দেয়।",
        )}
      </p>
      <input
        className="mb-8"
        type="search"
        aria-label={t("Search library~কোষে খুঁজুন")}
        placeholder={t("Try “wallet” or “ওটিপি”~“ওটিপি” বা “wallet” লিখুন")}
        value={q}
        onChange={(e) => type(e.target.value)}
      />
      {entries.map((e) => (
        <details key={e.id}>
          <summary className="line">
            <strong>{t(e.title)}</strong>
            <ChevronDown className="ml-auto" />
          </summary>
          <Scam entry={e} />
        </details>
      ))}
      {!entries.length && (
        <button className="btn" onClick={() => type("")}>
          {t("No matches · Clear search~ফল নেই · সব দেখুন")}
        </button>
      )}
    </>
  );
}
export function Scam({ entry: e }: { entry: Entry }) {
  const { t } = useApp();
  return (
    <div className="stack py-6">
      <h2>{t(e.title)}</h2>
      <p>{t(e.body)}</p>
      <blockquote>
        {t("Fictional example~কাল্পনিক উদাহরণ")} · {t(e.example)}
      </blockquote>
      {[
        [e.signs, "Warning signs~সতর্কতার লক্ষণ"],
        [e.prevent, "Prevention~প্রতিরোধ"],
        [e.response, "Safe response~নিরাপদ করণীয়"],
      ].map(([s, k]) => (
        <div key={k}>
          <b>{t(k)}</b>
          <p>{t(s)}</p>
        </div>
      ))}
      <Link className="btn" href={"/missions/" + e.mission}>
        {t("Related investigation~সংশ্লিষ্ট তদন্ত")} →
      </Link>
      <small>
        {t("Content review~বিষয় পর্যালোচনা")} · {e.review}
      </small>
      <Resources id={e.ref} />
    </div>
  );
}
export function Academy() {
  const { data, t, profile } = useApp();
  return (
    <>
      <div className="eyebrow">
        {profile.learned.length} / {data.lessons.length}{" "}
        {t("lessons complete~পাঠ শেষ")}
      </div>
      <h1>{t("Cybersecurity Academy~সাইবার নিরাপত্তা একাডেমি")}</h1>
      {[...new Set(data.lessons.map((l) => l.path))].map((p, i) => (
        <section key={p} className="path split">
          <div>
            <h3>
              <small className="eyebrow">0{i + 1} / </small>
              {t(p)}
            </h3>
            <Certificate path={p} />
          </div>
          <div>
            {data.lessons
              .filter((l) => l.path === p)
              .map((l) => (
                <Link key={l.id} href={"/academy/" + l.id} className="line">
                  <small>{t(levels[l.level])}</small>
                  <b>{t(l.title)}</b>
                  {profile.learned.includes(l.id) ? (
                    <Check />
                  ) : (
                    <ArrowUpRight className="ml-auto" size={17} />
                  )}
                </Link>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
export function Study({ l }: { l: Lesson }) {
  const { profile, t, update, notify } = useApp(),
    [step, move] = useState(0),
    [result, show] = useState<{ correct: boolean; answer: number }>(),
    [busy, wait] = useState(false);
  const saved = profile.saved.includes(l.id);
  async function submit(i?: number) {
    wait(true);
    try {
      if (i === undefined) {
        await request({ op: "save", id: l.id, on: !saved });
        update({
          ...profile,
          saved: saved
            ? profile.saved.filter((x) => x !== l.id)
            : [...profile.saved, l.id],
        });
        notify(
          saved
            ? "Bookmark removed~সংরক্ষণ সরানো হয়েছে"
            : "Lesson saved~পাঠ সংরক্ষিত",
        );
      } else {
        const r = await request<{ correct: boolean; answer: number }>({
          op: "study",
          id: l.id,
          choice: i,
        });
        show(r);
        if (r.correct)
          update({
            ...profile,
            learned: Array.from(new Set([...profile.learned, l.id])),
          });
      }
    } catch {
      notify("Could not save. Retry.~রাখা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      wait(false);
    }
  }
  return (
    <>
      <div className="spread">
        <Link className="eyebrow" href="/academy">
          ← {t(l.path)}
        </Link>
        <button
          className="chip row"
          disabled={busy}
          onClick={() => submit()}
          aria-pressed={saved}
        >
          <Bookmark size={16} />
          {saved ? t("Saved~সংরক্ষিত") : t("Save~রাখুন")}
        </button>
      </div>
      <h1>{t(l.title)}</h1>
      <div className="mb-5">
        <Certificate path={l.path} />
      </div>
      <div className="split">
        <div className="stack">
          <p className="text-xl">{t(l.body)}</p>
          <blockquote>{t(l.example)}</blockquote>
          <div className="row">
            {l.steps.map((s, i) => (
              <div className="row" key={s}>
                {i !== 0 && <ArrowRight size={16} />}
                <button
                  className="chip"
                  aria-pressed={i === step}
                  onClick={() => move(i)}
                >
                  {t(s)}
                </button>
              </div>
            ))}
          </div>
          <p aria-live="polite">
            {t(l.steps[step])} · {t(l.details?.[step] || l.body)}
          </p>
          <Link href={"/missions/" + l.mission} className="btn">
            {t("Apply in a case~মিশনে প্রয়োগ করুন")} →
          </Link>
        </div>
        <section className="panel stack">
          <div className="eyebrow">{t("Knowledge check~জ্ঞান যাচাই")}</div>
          <h3>{t(l.question)}</h3>
          {l.choices.map((o, i) => (
            <button
              key={o}
              className="option"
              disabled={busy}
              onClick={() => submit(i)}
            >
              {t(o)}
            </button>
          ))}
          {result && (
            <div aria-live="polite">
              <b>
                {t(result.correct ? "Correct~সঠিক" : "Review~আবার দেখুন")} ·{" "}
                {t(l.choices[result.answer])}
              </b>
              <p>{t(l.body)}</p>
            </div>
          )}
        </section>
      </div>
      <div className="mt-14">
        <Resources id={l.ref} />
      </div>
    </>
  );
}
export function SearchPanel({ close }: { close: () => void }) {
  const { t, data } = useApp(),
    [q, type] = useState(""),
    [scope, filter] = useState("");
  const groups = [
    "Missions~মিশন",
    "Academy~একাডেমি",
    "Scams~প্রতারণা",
    "Labs~ল্যাব",
    "Resources~তথ্যসূত্র",
  ];
  const rows = useMemo(
    () => [
      ...data.missions.map((m) => ({
        title: m.title,
        extra:
          modes[m.mode] +
          " " +
          m.id +
          " " +
          (data.scams.find(
            (s) => s.id === "scam-" + String(m.topic).padStart(2, "0"),
          )?.title || ""),
        url: "/missions/" + m.id,
        g: 0,
      })),
      ...data.lessons.map((l) => ({
        title: l.title,
        extra: l.body + l.path,
        url: "/academy/" + l.id,
        g: 1,
      })),
      ...data.scams.map((e) => ({
        title: e.title,
        extra: e.body + e.signs,
        url: "/library/" + e.id,
        g: 2,
      })),
      ...labs.map((title, i) => ({
        title,
        extra: title,
        url: "/labs/" + i,
        g: 3,
      })),
      ...data.resources.map((r) => ({
        title: r.title,
        extra: r.body,
        url: r.url,
        g: 4,
      })),
    ],
    [data],
  );
  const index = useMemo(
    () =>
      new Fuse(rows, {
        keys: [{ name: "title", weight: 2 }, "extra"],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    [rows],
  );
  const hits = (q.trim() ? index.search(q.trim()).map((x) => x.item) : rows)
    .filter((x) => !scope || x.g === +scope)
    .slice(0, 14);
  return (
    <div className="stack">
      <div className="spread">
        <b>{t("Global search~সবখানে খুঁজুন")}</b>
        <button className="chip" onClick={close}>
          {t("Close~বন্ধ")}
        </button>
      </div>
      <input
        autoFocus
        aria-label={t("Search everything~সবখানে খুঁজুন")}
        placeholder={t("Try phishing, DNS, চাকরি…~ফিশিং, DNS, চাকরি…")}
        type="search"
        value={q}
        onChange={(e) => type(e.target.value)}
      />
      <div className="row">
        {["All~সব", ...groups].map((s, i) => (
          <button
            key={s}
            className="chip"
            aria-pressed={scope === (i ? String(i - 1) : "")}
            onClick={() => filter(i ? String(i - 1) : "")}
          >
            {t(s)}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {hits.map((h) => (
          <Link className="line" key={h.url} href={h.url} onClick={close}>
            <small>{t(groups[h.g])}</small>
            {t(h.title)}
            <ArrowUpRight className="ml-auto" size={16} />
          </Link>
        ))}
        {!hits.length && (
          <button
            className="btn"
            onClick={() => {
              filter("");
              type("");
            }}
          >
            {t(
              "No results · Clear filters and try a shorter word~ফল নেই · ফিল্টার সরিয়ে ছোট শব্দ লিখুন",
            )}
          </button>
        )}
      </div>
    </div>
  );
}
