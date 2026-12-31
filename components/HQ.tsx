"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Award, LockKeyhole, ArrowUpRight } from "lucide-react";
import { xpOf, modes, ranks, type Profile } from "@/lib/shared";
import { useApp, request } from "./context";
export function metrics(p: Profile) {
  const xp = xpOf(p),
    won = p.history.filter((x) => x.won);
  const dates = new Set(won.filter((x) => x.daily).map((x) => x.date));
  let streak = 0,
    now = Date.now();
  const date = () => new Date(now).toISOString().slice(0, 10);
  if (!dates.has(date())) now -= 86400000;
  while (dates.has(date())) {
    streak++;
    now -= 86400000;
  }
  return {
    xp,
    level: Math.floor(xp / 100) + 1,
    rank: ranks[Math.min(4, Math.floor(xp / 300))],
    count: new Set(won.map((h) => h.id)).size,
    streak,
  };
}
export function HQ() {
  const { profile, t, person, data, auth, notify } = useApp();
  useEffect(() => {
    if (new URLSearchParams(location.search).get("error") === "auth")
      notify(
        "Sign in failed. Please try again.~প্রবেশ করা যায়নি। আবার চেষ্টা করুন।",
      );
  }, [notify]);
  const { xp, level, rank, count, streak } = metrics(profile);
  const strengths = modes.filter(
    (_, i) =>
      profile.history.some((h) => h.mode === i && h.won) &&
      !profile.history.some((h) => h.mode === i && !h.won),
  );
  const focus =
    profile.history.find((h) => !h.won)?.mode ??
    modes.findIndex((m) => !strengths.includes(m));
  const related = data.missions
    .filter((m) => m.mode === focus)
    .map((m) => m.id);
  const lesson =
    data.lessons.find(
      (l) => related.includes(l.mission) && !profile.learned.includes(l.id),
    ) || data.lessons.find((l) => !profile.learned.includes(l.id));
  return (
    <>
      <div className="spread">
        <span className="eyebrow">
          {t("Detective Headquarters~গোয়েন্দা সদর দপ্তর")}
        </span>
        {person ? (
          <div className="row">
            {person.admin && (
              <Link className="btn" href="/admin">
                {t("Administration~প্রশাসন")}
              </Link>
            )}
            <button
              className="chip"
              onClick={async () => {
                try {
                  await request({ op: "logout" });
                  location.reload();
                } catch {
                  notify("Sign out failed~সাইন আউট হয়নি");
                }
              }}
            >
              {t("Sign out~সাইন আউট")}
            </button>
          </div>
        ) : auth ? (
          // A full browser navigation is necessary for the external OAuth redirect.
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a className="btn primary" href="/api/auth/github">
            {t("Sign in with GitHub~GitHub দিয়ে প্রবেশ")}
          </a>
        ) : (
          <small>
            {t(
              "Guest mode · Sign-in is not configured~অতিথি মোড · সাইন ইন কনফিগার করা নেই",
            )}
          </small>
        )}
      </div>
      <h1>{person?.name || t("Guest detective~অতিথি গোয়েন্দা")}</h1>
      {!person && (
        <p className="mb-8">
          {t(
            "Progress stays in this browser. Only signed-in players earn leaderboard positions and unlock advanced files.~অগ্রগতি এই ব্রাউজারেই থাকে। লগইন করলে সেরা তালিকা ও উচ্চতর মিশন খোলে।",
          )}
        </p>
      )}
      <div className="badgecard">
        <Image src="/shield.svg" alt="" unoptimized width={72} height={72} />
        <div>
          <div className="eyebrow">
            CyberDetective / {t("Detective ID~গোয়েন্দা পরিচয়পত্র")}
          </div>
          <strong>{person?.name || t("Guest detective~অতিথি গোয়েন্দা")}</strong>
          <div>
            {t(rank)} · {t("Level~স্তর")} {level}
          </div>
        </div>
        <div>
          <small>
            {100 - (xp % 100)} XP {t("to next level~পেলে পরের স্তর")}
          </small>
          <progress max={100} value={xp % 100} />
        </div>
      </div>
      <div className="readout wrapstats">
        {[
          [t(rank), t("Rank~পদ")],
          [level, t("Level~স্তর")],
          [xp, "XP"],
          [count, t("Cases solved~সমাধান")],
          [streak, t("Daily streak~টানা দিন")],
        ].map(([n, k]) => (
          <div key={k}>
            {n}
            <small>{k}</small>
          </div>
        ))}
      </div>
      <section className="path split">
        <div className="stack">
          <h3>{t("Learning progress~শেখার অগ্রগতি")}</h3>
          <progress
            max={data.lessons.length || 1}
            value={profile.learned.length}
          />
          <p>
            {profile.learned.length} / {data.lessons.length} {t("lessons~পাঠ")}
          </p>
          <b>{t("Strengths~দক্ষতা")}</b>
          <p>
            {strengths.map(t).join(" · ") ||
              t(
                "Solve a case to discover your strengths.~দক্ষতা দেখতে মিশন সমাধান করুন।",
              )}
          </p>
        </div>
        <div className="stack">
          <h3>{t("Next practice~পরের অনুশীলন")}</h3>
          {focus >= 0 && (
            <Link href={"/missions?mode=" + focus}>{t(modes[focus])} →</Link>
          )}
          {lesson && (
            <Link className="btn" href={"/academy/" + lesson.id}>
              {t(lesson.title)} ↗
            </Link>
          )}
          <Link href="/daily">{t("Daily challenge~দৈনিক চ্যালেঞ্জ")} →</Link>
        </div>
      </section>
      <h2>{t("Investigation report~তদন্তের রিপোর্ট")}</h2>
      <p>
        {t(
          "Cases solved out of cases tried, using your best verdict for each.~প্রতি মিশনের সেরা ফল ধরে কতটি চেষ্টা করেছেন আর কতটি সমাধান করেছেন।",
        )}
      </p>
      {modes.map((mode, i) => {
        const tried = profile.history.filter((h) => h.mode === i);
        const total = new Set(tried.map((h) => h.id)).size;
        const solved = new Set(tried.filter((h) => h.won).map((h) => h.id))
          .size;
        return (
          <Link className="line" key={mode} href={"/missions?mode=" + i}>
            {t(mode)}
            <span className="ml-auto">
              {total ? solved + " / " + total : t("Try now~চেষ্টা করুন")} →
            </span>
          </Link>
        );
      })}
      <h2>{t("Achievements~অর্জন")}</h2>
      {data.badges.map((b) => (
        <div className="line" key={b.id}>
          {xp >= b.threshold ? <Award color="#ffc3d2" /> : <LockKeyhole />}
          {t(b.title)} <small>{b.threshold} XP</small>
        </div>
      ))}
      <h2>{t("Saved lessons~সংরক্ষিত পাঠ")}</h2>
      {data.lessons
        .filter((l) => profile.saved.includes(l.id))
        .map((l) => (
          <Link key={l.id} className="line" href={"/academy/" + l.id}>
            {t(l.title)} <ArrowUpRight size={16} />
          </Link>
        ))}
      {!profile.saved.length && (
        <Link href="/academy">
          {t("Explore the Academy~একাডেমি ঘুরে দেখুন")} →
        </Link>
      )}
      <h2>{t("Mission history~মিশনের ইতিহাস")}</h2>
      {!profile.history.length && (
        <Link href="/missions">{t("Start a mission~মিশন শুরু করুন")} →</Link>
      )}
      {profile.history.map((h, i) => (
        <Link className="line" key={i} href={"/missions/" + h.id}>
          <small>
            {h.date} {h.daily && t("Daily~দৈনিক")}
          </small>
          {t(data.missions.find((m) => m.id === h.id)?.title || h.id)}
          <span className="ml-auto">
            {h.won ? "+" + h.xp + " XP" : t("Try again~আবার চেষ্টা")}
          </span>
        </Link>
      ))}
    </>
  );
}
export function Leaders() {
  const { t, weekly, all } = useApp(),
    [week, set] = useState(true);
  const rows = week ? weekly : all;
  return (
    <>
      <div className="row mb-6">
        {["This week~এই সপ্তাহ", "All time~সর্বকাল"].map((s, i) => (
          <button
            key={s}
            className="chip"
            aria-pressed={week === !i}
            onClick={() => set(!i)}
          >
            {t(s)}
          </button>
        ))}
      </div>
      {rows.map((r, i) => (
        <div className="line" key={i}>
          <span className="eyebrow">#{i + 1}</span>
          <b>{r.name}</b>
          <span className="ml-auto">{r.xp} XP</span>
        </div>
      ))}
      {!rows.length && (
        <p>
          {t(
            "No ranked cases yet. Signed-in detectives appear after their first solved mission.~এখনও কেউ তালিকায় নেই। লগইন করে প্রথম মিশন সমাধান করলে নাম আসবে।",
          )}
        </p>
      )}
    </>
  );
}
export function Suggest() {
  const { person, t, data, notify } = useApp(),
    [done, set] = useState(false);
  return (
    <>
      <h1>{t("Suggest a scenario~ঘটনার প্রস্তাব দিন")}</h1>
      <p>
        {t(
          "Build a fictional idea using these options. No private messages or personal details. Editors review every suggestion before publication.~বিকল্পগুলো দিয়ে কাল্পনিক ধারণা সাজান। ব্যক্তিগত বার্তা বা তথ্য দেবেন না। প্রকাশের আগে সম্পাদক দেখবেন।",
        )}
      </p>
      <form
        className="panel stack mt-8"
        onSubmit={async (e) => {
          e.preventDefault();
          const values = new FormData(e.currentTarget);
          try {
            await request({
              op: "suggest",
              kind: values.get("kind") as "case" | "guide",
              channel: values.get("channel") as "chat",
              theme: values.get("theme") as "pressure",
              category: Number(values.get("category")),
            });
            set(true);
          } catch {
            notify("Could not submit~পাঠানো যায়নি");
          }
        }}
      >
        <label>
          {t("Format~ধরন")}
          <select name="kind">
            <option value="case">{t("Case~মিশন")}</option>
            <option value="guide">
              {t("Awareness guide~সচেতনতা নির্দেশিকা")}
            </option>
          </select>
        </label>
        <label>
          {t("Scam category~প্রতারণার বিভাগ")}
          <select name="category">
            {data.scams.slice(0, 19).map((s, i) => (
              <option key={s.id} value={i}>
                {t(s.title)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Channel~মাধ্যম")}
          <select name="channel">
            {["chat~চ্যাট", "email~ইমেইল", "web~ওয়েব", "phone~ফোন"].map((x) => (
              <option key={x} value={x.split("~")[0]}>
                {t(x)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Learning goal~শেখার বিষয়")}
          <select name="theme">
            {[
              "pressure~চাপ",
              "impersonation~পরিচয় নকল",
              "recovery~পুনরুদ্ধার",
              "privacy~গোপনীয়তা",
            ].map((x) => (
              <option key={x} value={x.split("~")[0]}>
                {t(x)}
              </option>
            ))}
          </select>
        </label>
        {!person ? (
          <Link href="/hq">{t("Sign in to submit~পাঠাতে লগইন করুন")} →</Link>
        ) : done ? (
          <p role="status">{t("Queued for review~পর্যালোচনার অপেক্ষায়")}</p>
        ) : (
          <button className="btn primary">
            {t("Send for review~পর্যালোচনায় পাঠান")}
          </button>
        )}
      </form>
    </>
  );
}
