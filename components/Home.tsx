"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  ScanLine,
  Network,
  ShieldCheck,
  Globe,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useApp } from "./context";
import { MissionList } from "./Client";
import { Leaders, metrics } from "./HQ";
import { labs, num } from "@/lib/shared";
import dynamic from "next/dynamic";
const Game = dynamic(() => import("./Game"));
export default function Home() {
  const { t, data, profile } = useApp(),
    reduce = useReducedMotion();
  const { rank, xp, level } = metrics(profile),
    daily = data.missions.find((m) => m.id === data.daily);
  const how = [
    [
      "Inspect the evidence~প্রমাণ দেখুন",
      "Read the exchange and pin the detail that changes your assessment.~কথোপকথন পড়ে সিদ্ধান্তের মূল সূত্র চিহ্নিত করুন।",
    ],
    [
      "Weigh the risk~ঝুঁকি মাপুন",
      "Compare records, consider context and choose a safe response.~নথি মিলিয়ে পরিস্থিতি বুঝে নিরাপদ পদক্ষেপ বাছুন।",
    ],
    [
      "Submit a verdict~রায় দিন",
      "See why each clue matters and retry a case to earn XP.~সূত্রের গুরুত্ব জানুন ও আবার খেলে এক্সপি পান।",
    ],
  ];
  const faq = [
    [
      "Can I play without an account?~অ্যাকাউন্ট ছাড়া খেলতে পারি?",
      "Yes. Guest progress stays in this browser and does not transfer to an account.~হ্যাঁ। অতিথির অগ্রগতি এই ব্রাউজারে থাকে। অ্যাকাউন্টে স্থানান্তর হয় না।",
    ],
    [
      "Are the messages real?~বার্তাগুলো কি আসল?",
      "No. All evidence is fictional and links inside investigations are inert. Never enter a real password or code.~না। সব প্রমাণ কাল্পনিক এবং তদন্তের লিংক নিষ্ক্রিয়। আসল পাসওয়ার্ড বা কোড দেবেন না।",
    ],
    [
      "How does scoring work?~স্কোর কীভাবে হয়?",
      "Solve every stage to earn the listed XP once per mission. The daily challenge adds 25 XP to its case reward once per UTC day. Weekly rankings reset Monday UTC.~সব ধাপ ঠিক করলে মিশনের এক্সপি একবার মেলে। দৈনিক মিশনে ইউটিসি দিনে একবার মূল পুরস্কারের সঙ্গে আরও ২৫ এক্সপি মেলে। সাপ্তাহিক তালিকা সোমবার ইউটিসিতে শুরু হয়।",
    ],
    [
      "What if a scam has already happened?~প্রতারণা হলে কী করব?",
      "Stop contact. Secure affected accounts and contact the payment provider through a trusted channel. Preserve records privately. See Resources for official services.~যোগাযোগ থামান। হিসাব সুরক্ষিত করুন ও পরিচিত পথে সেবাদাতাকে জানান। নথি গোপনে রাখুন। সরকারি সেবা তথ্যসূত্রে দেখুন।",
    ],
  ];
  return (
    <>
      <section className="band demo">
        <div className="eyebrow mb-6">
          {t("Interactive demo · Try a case~নমুনা তদন্ত · চেষ্টা করুন")}
        </div>
        {data.missions[0] && <Game m={data.missions[0]} />}
      </section>
      <section className="band">
        <h2>{t("How CyberDetective works~যেভাবে তদন্ত করবেন")}</h2>
        <div className="thirds">
          {how.map(([name, body], i) => {
            const Icon = [ScanLine, Network, ShieldCheck][i];
            return (
              <motion.div
                key={i}
                initial={false}
                whileInView={reduce ? {} : { y: [12, 0], opacity: [0.65, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="stack"
              >
                <Icon size={28} />
                <h3>{t(name)}</h3>
                <p>{t(body)}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
      <section className="band">
        <div className="spread">
          <h2>{t("Featured investigations~নির্বাচিত তদন্ত")}</h2>
          <Link className="btn" href="/missions">
            {t("All missions~সব মিশন")} →
          </Link>
        </div>
        <MissionList
          items={[6, 12, 19, 30].flatMap((i) =>
            data.missions[i] ? [data.missions[i]] : [],
          )}
        />
      </section>
      <section className="band split">
        <h2>{t("Scam categories~প্রতারণার ধরন")}</h2>
        <div className="row">
          {data.scams.slice(0, 9).map((e) => (
            <Link key={e.id} href={"/library/" + e.id} className="chip">
              {t(e.title)}
            </Link>
          ))}
          <Link className="btn" href="/library">
            {t("Full guide~পুরো নির্দেশিকা")} →
          </Link>
        </div>
      </section>
      <section className="band">
        <div className="spread">
          <h2>{t("Cybersecurity Academy~সাইবার নিরাপত্তা একাডেমি")}</h2>
          <Link className="btn" href="/academy">
            {t("Learning paths~শেখার পথ")} ↗
          </Link>
        </div>
        {data.lessons
          .filter((l) => l.level === 0)
          .slice(0, 3)
          .map((l) => (
            <Link key={l.id} href={"/academy/" + l.id} className="line">
              <span className="eyebrow">{l.id}</span>
              <strong>{t(l.title)}</strong>
              <small>{t(l.path)}</small>
              <ArrowUpRight className="ml-auto" />
            </Link>
          ))}
      </section>
      {daily && (
        <section className="daily stack">
          <div className="eyebrow">
            {data.day} · {t("Daily challenge~দৈনিক চ্যালেঞ্জ")}
          </div>
          <h2>{t(daily.title)}</h2>
          <Link href="/daily" className="btn primary">
            {t("Investigate~তদন্ত করুন")} · +{daily.xp + 25} XP{" "}
            <ArrowUpRight size={18} />
          </Link>
        </section>
      )}
      <section className="band split">
        <div>
          <h2>{t("Interactive security labs~নিরাপত্তা ল্যাব")}</h2>
          <Link href="/labs">{t("View all labs~সব ল্যাব")} →</Link>
        </div>
        <div>
          {labs.slice(0, 4).map((l, i) => (
            <Link className="line" key={i} href={"/labs/" + i}>
              <span className="eyebrow">{num(i + 1)}</span>
              {t(l)}
              <ArrowUpRight className="ml-auto" size={16} />
            </Link>
          ))}
        </div>
      </section>
      <div className="band split">
        {[
          [
            MapPin,
            "Bangladesh~বাংলাদেশ",
            "A caller claims they sent money by mistake. Verify the balance in your own mobile wallet before acting. Never share a PIN or OTP.~ভুল করে টাকা পাঠানোর দাবি করলে নিজের ওয়ালেটে হিসাব দেখুন। পিন বা ওটিপি দেবেন না।",
            "/library/scam-00",
          ],
          [
            Globe,
            "Global threats~বিশ্বজুড়ে হুমকি",
            "A familiar voice can be synthetic. Confirm urgent payment requests with a separate call to a number you already know.~পরিচিত কণ্ঠ নকল হতে পারে। জরুরি টাকার দাবি পরিচিত নম্বরে আলাদা কল করে যাচাই করুন।",
            "/library/scam-17",
          ],
        ].map(([Icon, title, body, url]) => (
          <section key={String(url)} className="stack">
            <Icon size={28} />
            <h3>{t(String(title))}</h3>
            <p>{t(String(body))}</p>
            {Icon === MapPin && (
              <Link href="/missions?bd=1">
                {t("Play Bangladesh cases~বাংলাদেশের মিশন খেলুন")} →
              </Link>
            )}
            <Link href={String(url)}>
              {t("Read the guide~নির্দেশিকা পড়ুন")} →
            </Link>
          </section>
        ))}
      </div>
      <section className="band split">
        <div>
          <div className="eyebrow">
            {t("Detective progression~গোয়েন্দার অগ্রগতি")}
          </div>
          <h2>{t(rank)}</h2>
          <p>
            {t("Level~স্তর")} {level} · {xp} XP
          </p>
          <progress max={100} value={xp % 100} />
          <Link className="btn mt-6" href="/hq">
            {t("Detective HQ~গোয়েন্দা সদর")} →
          </Link>
        </div>
        <div>
          <h3 className="mb-5">{t("Leaderboard~সেরা গোয়েন্দা")}</h3>
          <Leaders />
        </div>
      </section>
      <section className="band">
        <Link href="/resources">
          <h2>{t("Resource library~তথ্যসূত্র")} ↗</h2>
        </Link>
        <div className="row">
          {data.resources.slice(0, 4).map((r) => (
            <a
              className="chip"
              href={r.url}
              key={r.id}
              target="_blank"
              rel="noreferrer"
            >
              {t(r.title)} ↗
            </a>
          ))}
        </div>
      </section>
      <section className="band split">
        <h2>{t("FAQ~সাধারণ প্রশ্ন")}</h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary className="line">
                {t(q)}
                <ChevronDown className="ml-auto" size={16} />
              </summary>
              <p className="pb-6">{t(a)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
