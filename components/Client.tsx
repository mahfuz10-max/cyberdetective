"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  tOf,
  type Init,
  type Profile,
  blank,
  xpOf,
  modes,
  type Card,
  num,
} from "@/lib/shared";
import { Context, request, useApp } from "./context";
import { drafts } from "./checkpoints";
import Hero from "./Hero";
import Nav, { Brand, links } from "./Nav";
import {
  ArrowUpRight,
  LockKeyhole,
  Check,
  X,
  House,
  FolderSearch,
  BookOpen,
  UserRound,
} from "lucide-react";
const Game = dynamic(() => import("./Game"));
const Home = dynamic(() => import("./Home"));
const Labs = dynamic(() => import("./Labs"));
const Admin = dynamic(() => import("./Admin"));
const SearchPanel = dynamic(() => import("./Learn").then((m) => m.SearchPanel));
const Resources = dynamic(() => import("./Learn").then((m) => m.Resources));
const Academy = dynamic(() => import("./Learn").then((m) => m.Academy));
const Study = dynamic(() => import("./Learn").then((m) => m.Study));
const Library = dynamic(() => import("./Learn").then((m) => m.Library));
const Scam = dynamic(() => import("./Learn").then((m) => m.Scam));
const HQ = dynamic(() => import("./HQ").then((m) => m.HQ));
const Suggest = dynamic(() => import("./HQ").then((m) => m.Suggest));
const Leaders = dynamic(() => import("./HQ").then((m) => m.Leaders));
const store = "cyberdetective:v1";
function guest() {
  try {
    const p = JSON.parse(localStorage.getItem(store) || "null");
    if (
      p &&
      [p.saved, p.learned, p.history].every(Array.isArray) &&
      p.history.every(
        (h: { id: string; xp: number }) =>
          typeof h?.id === "string" && Number.isFinite(h.xp),
      )
    )
      return p as Profile;
  } catch {}
  return blank;
}
export default function Client({
  initialBN,
  path,
}: {
  initialBN: boolean;
  path: string[];
}) {
  const [bn, set] = useState(initialBN),
    t = tOf(bn),
    [state, load] = useState<Init>(),
    [err, fail] = useState(false),
    [message, notify] = useState(""),
    [search, find] = useState(false);
  const refresh = useCallback(async () => {
    const s = await request<Init>();
    if (!s.person) s.profile = guest();
    load(s);
    fail(false);
  }, []);
  useEffect(() => {
    refresh().catch(() => fail(true));
  }, [refresh]);
  useEffect(() => {
    const h = setTimeout(() => notify(""), 4500);
    return () => clearTimeout(h);
  }, [message]);
  function update(profile: Profile) {
    if (!state?.person)
      try {
        localStorage.setItem(store, JSON.stringify(profile));
      } catch {
        notify("Storage unavailable~সংরক্ষণ সম্ভব নয়");
      }
    load((v) => (v ? { ...v, profile } : v));
  }
  function change() {
    const lang = bn ? "en" : "bn";
    document.documentElement.lang = lang;
    document.cookie =
      "lang=" +
      lang +
      "; path=/; max-age=31536000; " +
      (window.self !== window.top && location.protocol === "https:"
        ? "SameSite=None; Secure; Partitioned"
        : "SameSite=Lax");
    set(!bn);
  }
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (search) dialog.current?.showModal();
    else dialog.current?.close();
  }, [search]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        find(true);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <Nav bn={bn} t={t} change={change} search={() => find(true)} />
      {path.length > 0 && (
        <div className="mission-exit">
          <Link href="/" replace>
            <X size={19} aria-hidden="true" />
            {t("Back to home~হোমে ফিরুন")}
          </Link>
        </div>
      )}
      {!path.length && <Hero bn={bn} t={t} />}
      {state ? (
        <Context.Provider value={{ ...state, t, bn, update, refresh, notify }}>
          <main className="wrap" key={path.join("/")}>
            <Route path={path} />
          </main>
          <dialog
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                find(false);
              }
            }}
            ref={dialog}
            onClose={() => find(false)}
            aria-label={t("Search~খুঁজুন")}
          >
            {search && <SearchPanel close={() => find(false)} />}
          </dialog>
          <footer className="wrap">
            <Brand />
            <div className="row">
              {links.map(([url, name]) => (
                <Link key={url} href={"/" + url}>
                  {t(name)}
                </Link>
              ))}
            </div>
            <p>
              {t(
                "Fictional scenarios only. Never enter personal information.~সব ঘটনা কাল্পনিক। ব্যক্তিগত তথ্য দেবেন না।",
              )}
            </p>
          </footer>
        </Context.Provider>
      ) : (
        <div className="wrap" role="status">
          {err ? (
            <button
              className="btn"
              onClick={() => refresh().catch(() => fail(true))}
            >
              {t("Could not connect · Retry~সংযোগ মেলেনি · আবার চেষ্টা করুন")}
            </button>
          ) : (
            t("Loading case files…~নথি লোড হচ্ছে…")
          )}
        </div>
      )}
      <div
        className="dock"
        role="navigation"
        aria-label={t("Quick links~দ্রুত লিংক")}
      >
        {[House, FolderSearch, BookOpen, UserRound].map((Icon, i) => {
          const slug = ["", "missions", "academy", "hq"][i];
          return (
            <Link
              href={"/" + slug}
              key={slug}
              aria-current={(path[0] || "") === slug ? "page" : undefined}
            >
              <Icon size={20} />
              {t(
                [
                  "Home~হোম",
                  "Missions~মিশন",
                  "Academy~একাডেমি",
                  "Progress~অগ্রগতি",
                ][i],
              )}
            </Link>
          );
        })}
      </div>
      {message && (
        <div className="toast" role="status">
          {t(message)}
        </div>
      )}
    </>
  );
}
function Route({ path: [page, id] }: { path: string[] }) {
  const { data, t, profile, person } = useApp();
  if (!page) return <Home />;
  if (page === "labs") return <Labs id={id} />;
  if (page === "hq") return <HQ />;
  if (page === "admin") return <Admin />;
  if (page === "suggest") return <Suggest />;
  if (page === "leaderboard")
    return (
      <>
        <h1>{t("Leaderboard~সেরা গোয়েন্দা")}</h1>
        <Leaders />
      </>
    );
  if (page === "resources") return <Resources />;
  if (page === "academy") {
    const l = data.lessons.find((x) => x.id === id);
    return l ? <Study l={l} /> : <Academy />;
  }
  if (page === "library") {
    const entry = data.scams.find((x) => x.id === id);
    return entry ? (
      <>
        <Link href="/library">← {t("Scam library~প্রতারণা কোষ")}</Link>
        <Scam entry={entry} />
      </>
    ) : (
      <Library />
    );
  }
  if (page === "missions" && !id) return <Missions />;
  if (page === "missions" || page === "daily") {
    const m = data.missions.find(
      (x) => x.id === (page === "daily" ? data.daily : id),
    );
    if (m)
      return m.unlock && (!person || xpOf(profile) < m.unlock) ? (
        <Link href="/hq">
          {t("Account required~অ্যাকাউন্ট প্রয়োজন")} · {m.unlock} XP →
        </Link>
      ) : (
        <Game m={m} daily={page === "daily"} />
      );
  }
  return <Link href="/">← {t("Home~হোম")}</Link>;
}
const difficulty = ["Beginner~সহজ", "Intermediate~মাঝারি", "Advanced~কঠিন"];
const tier = (m: Card) =>
  m.mode === 5 || m.unlock ? 2 : m.mode === 3 || m.mode === 4 ? 1 : 0;
const localCases: Record<string, string> = {
  "case-13":
    "Mobile wallet refund (bKash / Nagad safety)~মোবাইল ওয়ালেটে ভুল লেনদেন (বিকাশ / নগদ সতর্কতা)",
  "case-20": "Facebook impersonation~ফেসবুকের নকল প্রোফাইল",
  "case-14": "Fake jobs~ভুয়া চাকরি",
  "case-35": "Online marketplace~অনলাইন কেনাবেচা",
  "case-01": "Courier messages~কুরিয়ারের মেসেজ",
  "case-21": "AI voice imitation~এআই দিয়ে কণ্ঠ নকল",
  "case-31": "Account takeover~অ্যাকাউন্ট দখল",
};
export function MissionList({ items }: { items: Card[] }) {
  const { profile, t, person } = useApp();
  const [saved] = useState(() => drafts());
  return (
    <div>
      {items.map((m) => (
        <Link className="line" key={m.id} href={"/missions/" + m.id}>
          <span className="eyebrow">{m.id}</span>
          <strong>
            {t(m.title)}
            {saved.some((d) => d.id === m.id && !d.daily) && (
              <small className="block text-pink-200">
                {t("In progress~অসমাপ্ত")} →
              </small>
            )}
          </strong>
          <small>
            {t(localCases[m.id] || modes[m.mode])}
            <br />
            {t(difficulty[tier(m)])} · ~{[3, 5, 8][tier(m)]} {t("min~মিনিট")}
          </small>
          <span className="row ml-auto">
            {profile.history.some((h) => h.id === m.id && h.won) ? (
              <Check />
            ) : m.unlock && (!person || xpOf(profile) < m.unlock) ? (
              <>
                <LockKeyhole size={15} />
                {m.unlock}
              </>
            ) : (
              "+" + m.xp
            )}{" "}
            XP <ArrowUpRight size={18} />
          </span>
        </Link>
      ))}
    </div>
  );
}
function Missions() {
  const { t, data } = useApp(),
    [level, setLevel] = useState(-1),
    [bd, local] = useState(false),
    [filter, choose] = useState(-1),
    [q, type] = useState("");
  useEffect(() => {
    const m = new URLSearchParams(location.search).get("mode");
    local(new URLSearchParams(location.search).has("bd"));
    if (m !== null) choose(Number(m));
  }, []);
  const items = data.missions.filter(
    (m) =>
      (!bd || !!localCases[m.id]) &&
      (level === -1 || tier(m) === level) &&
      (filter === -1 || m.mode === filter) &&
      (m.title + m.id + (localCases[m.id] || "") + modes[m.mode])
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="eyebrow">
        {num(items.length)} / {data.missions.length}
      </div>
      <h1>{t("Missions~মিশন")}</h1>
      <div className="spread mb-6">
        <Link className="btn primary" href="/missions/case-01">
          {t("Play the guided case~নির্দেশনা নিয়ে খেলুন")} →
        </Link>
        <button
          className="chip"
          aria-pressed={bd}
          onClick={() => {
            local(!bd);
            choose(-1);
            setLevel(-1);
            type("");
          }}
        >
          {t("Bangladesh cases~বাংলাদেশের পরিচিত প্রতারণা")}
        </button>
      </div>
      <input
        type="search"
        aria-label={t("Search cases~মিশন খুঁজুন")}
        placeholder={t("Search cases~মিশন খুঁজুন")}
        value={q}
        onChange={(e) => type(e.target.value)}
      />
      <div className="row my-6">
        {["All~সব", ...modes].map((m, i) => (
          <button
            className="chip"
            key={m}
            aria-pressed={i - 1 === filter}
            onClick={() => choose(i - 1)}
          >
            {t(m)}
          </button>
        ))}
      </div>
      <div className="row mb-6">
        {["All levels~সব স্তর", ...difficulty].map((l, i) => (
          <button
            key={l}
            className="chip"
            aria-pressed={level === i - 1}
            onClick={() => setLevel(i - 1)}
          >
            {t(l)}
          </button>
        ))}
      </div>
      <MissionList items={items} />
      {!items.length && (
        <p>{t("No matches. Try another topic.~মেলেনি। অন্য বিষয় দেখুন।")}</p>
      )}
    </>
  );
}
