"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  UnlockKeyhole,
  LockKeyhole,
  Server,
  Route,
  Monitor,
  ChevronRight,
} from "lucide-react";
import { labs, num } from "@/lib/shared";
import { useApp } from "./context";
const intros = [
  "Select a segment of this fictional address. Which organization receives the request?~কাল্পনিক ঠিকানার অংশ বাছুন। অনুরোধটি কার কাছে যাবে?",
  "Inspect a fictional message. Select each line to see what it actually proves.~কাল্পনিক বার্তার প্রতিটি লাইন বেছে দেখুন তা কী প্রমাণ করে।",
  "Test sign-in policies with synthetic factors. Never type a password.~কাল্পনিক উপাদানে প্রবেশের নীতি যাচাই করুন। পাসওয়ার্ড লিখবেন না।",
  "Trace who can read a message at each point in transit.~পাঠানোর পথে কে কোথায় বার্তা পড়তে পারে দেখুন।",
  "Follow a request from a device to a learning portal. Change the firewall policy to see the effect.~যন্ত্র থেকে শিক্ষা পোর্টালে অনুরোধের পথ দেখুন। ফায়ারওয়াল নীতি বদলান।",
  "A flashlight app asks for access. Grant only what its core function needs.~টর্চ অ্যাপ অনুমতি চায়। শুধু দরকারি অনুমতি দিন।",
  "Build a fictional public profile. See which details reveal a routine.~কাল্পনিক প্রকাশ্য প্রোফাইল বানান। কোন তথ্য অভ্যাস জানায় দেখুন।",
  "Build a personal action list. Select the safeguards you still need.~আপনার করণীয় তালিকা বানান। বাকি সুরক্ষা বেছে নিন।",
  "Choose signs from a fictional offer. This teaching exercise cannot certify a message as safe.~কাল্পনিক প্রস্তাবে লক্ষণ বেছে নিন। এই অনুশীলন কোনো বার্তাকে নিরাপদ প্রমাণ করে না।",
];
export default function Labs({ id }: { id?: string }) {
  const { t } = useApp();
  if (id === undefined || !labs[Number(id)])
    return (
      <>
        <h1>{t("Security labs~নিরাপত্তা ল্যাব")}</h1>
        {labs.map((l, i) => (
          <Link key={l} className="line" href={"/labs/" + i}>
            <span className="eyebrow">{num(i + 1)}</span>
            <strong>{t(l)}</strong>
            <ArrowUpRight className="ml-auto" />
          </Link>
        ))}
      </>
    );
  const i = Number(id);
  return (
    <>
      <Link href="/labs" className="eyebrow">
        ← {t("All labs~সব ল্যাব")}
      </Link>
      <h1>{t(labs[i])}</h1>
      <p className="text-lg mb-8">{t(intros[i])}</p>
      <section className="panel stack lab">
        <Experiment key={i} i={i} />
      </section>
      <Link className="btn mt-10" href={"/labs/" + ((i + 1) % 9)}>
        {t("Next lab~পরের ল্যাব")} →
      </Link>
    </>
  );
}
function Experiment({ i }: { i: number }) {
  const { t, notify } = useApp();
  const [step, go] = useState(0),
    [on, toggle] = useState(true),
    [selected, set] = useState<number[]>([]);
  function flip(n: number) {
    set(
      selected.includes(n) ? selected.filter((k) => k !== n) : [...selected, n],
    );
  }
  const has = (n: number) => selected.includes(n);
  const switcher = (label: string) => (
    <button className="chip row" aria-pressed={on} onClick={() => toggle(!on)}>
      {t(label)} · {t(on ? "On~চালু" : "Off~বন্ধ")}
    </button>
  );
  if (i < 2) {
    const rows =
      i === 0
        ? [
            [
              "https://",
              "The scheme indicates an encrypted connection, not endorsement.~সংযোগ এনক্রিপ্ট করা হলেও সাইটের সততা প্রমাণ হয় না।",
            ],
            [
              "bank.",
              "This subdomain can contain a familiar word. It does not identify the parent domain.~সাবডোমেইনে পরিচিত নাম থাকতে পারে। এতে মূল ডোমেইন চেনা যায় না।",
            ],
            [
              "orchid.example",
              "This is the parent domain in this example. The request goes to a host under it.~এখানে এটিই মূল ডোমেইন। এর অধীনে থাকা হোস্টে অনুরোধ যায়।",
            ],
            [
              "/orders",
              "The path identifies a resource on that host.~পথটি হোস্টের একটি সম্পদ নির্দেশ করে।",
            ],
            [
              "?page=2",
              "Query values may appear in history. Avoid private data here.~কোয়েরি ইতিহাসে থাকতে পারে। গোপন তথ্য দেবেন না।",
            ],
          ]
        : [
            [
              "From · Library Team~প্রেরক · পাঠাগার",
              "A display name is not verified identity.~দেখানো নাম পরিচয়ের প্রমাণ নয়।",
            ],
            [
              "alerts@unrelated.example",
              "The library uses leaf.example. Check the mismatch with the library.~পাঠাগার leaf.example ব্যবহার করে। অমিলটি যাচাই করুন।",
            ],
            [
              "Final notice · 5 minutes~শেষ নোটিশ · ৫ মিনিট",
              "A short deadline tries to suppress verification.~অল্প সময় দিয়ে যাচাই আটকাতে চায়।",
            ],
            [
              "Attachment · fee notice~সংযুক্তি · ফির নোটিশ",
              "Leave unexpected files closed. Check your account independently.~অচেনা ফাইল খুলবেন না। নিজে হিসাব দেখুন।",
            ],
          ];
    return (
      <>
        <div className={i ? "stack" : "segments"}>
          {rows.map(([name], n) => (
            <button
              className="option"
              key={name}
              aria-pressed={step === n}
              onClick={() => go(n)}
            >
              {t(name)}
            </button>
          ))}
        </div>
        <blockquote aria-live="polite">{t(rows[step][1])}</blockquote>
      </>
    );
  }
  if (i === 3) {
    const locked = on && step === 1;
    return (
      <>
        {switcher("Transport encryption~পথে এনক্রিপশন")}
        <div className="row">
          {[
            "Sender~প্রেরক",
            "Network observer~পথের পর্যবেক্ষক",
            "Recipient~প্রাপক",
          ].map((s, n) => (
            <button
              className="chip"
              key={s}
              aria-pressed={step === n}
              onClick={() => go(n)}
            >
              {t(s)}
            </button>
          ))}
        </div>
        <div className="readout">
          {locked ? <LockKeyhole /> : <UnlockKeyhole />}
          {locked ? "▱ ▨ ◩ ◈ ▦ ▧" : t("Meet at the library~পাঠাগারে দেখা হবে")}
        </div>
        <p>
          {t(
            locked
              ? "A passive observer cannot read the encrypted payload. This is a conceptual illustration.~পথের পর্যবেক্ষক সুরক্ষিত বার্তা পড়তে পারে না। এটি ধারণাগত চিত্র।"
              : on
                ? "Both endpoints see the message. Choose the observer to see the difference.~দুই প্রান্তেই লেখা দেখা যায়। পার্থক্য দেখতে পর্যবেক্ষক বাছুন।"
                : "With this protection disabled, the message can be read in transit.~এই সুরক্ষা বন্ধ থাকলে পথেই লেখা পড়া যায়।",
          )}
        </p>
      </>
    );
  }
  if (i === 4) {
    const nodes = [Monitor, Route, ShieldCheck, Server],
      info = [
        "The browser requests learn.example.~ব্রাউজার learn.example চায়।",
        "DNS supplies the address for this name.~ডিএনএস নামের ঠিকানা দেয়।",
        on
          ? "The firewall permits this request.~ফায়ারওয়াল অনুরোধটি যেতে দেয়।"
          : "Policy blocks the request here. Nothing reaches the server.~নীতি এখানে অনুরোধ আটকে দেয়। সার্ভারে পৌঁছায় না।",
        "The portal receives the request over HTTPS.~পোর্টাল HTTPS দিয়ে অনুরোধ পায়।",
      ];
    return (
      <>
        {switcher("Allow portal traffic~পোর্টালে অনুমতি")}
        <div className="row">
          {nodes.map((Icon, n) => (
            <div className="row" key={n}>
              {n > 0 && <ChevronRight size={14} />}
              <button
                className="option"
                disabled={!on && n === 3}
                aria-pressed={Math.min(step, on ? 3 : 2) === n}
                onClick={() => go(n)}
              >
                <Icon />
                {t(
                  ["Device~যন্ত্র", "DNS", "Firewall~ফায়ারওয়াল", "Server~সার্ভার"][
                    n
                  ],
                )}
              </button>
            </div>
          ))}
        </div>
        <blockquote>{t(info[Math.min(step, on ? 3 : 2)])}</blockquote>
      </>
    );
  }
  const options: Record<number, string[]> = {
    2: [
      "Correct sample password~সঠিক নমুনা পাসওয়ার্ড",
      "Registered security key~নিবন্ধিত নিরাপত্তা চাবি",
    ],
    5: [
      "Flash control~ফ্ল্যাশ নিয়ন্ত্রণ",
      "Contacts~পরিচিতি",
      "Precise location~সুনির্দিষ্ট অবস্থান",
      "Microphone~মাইক্রোফোন",
    ],
    6: [
      "Nickname~ডাকনাম",
      "School name~স্কুলের নাম",
      "Live route~চলতি পথ",
      "Weekly schedule~সাপ্তাহিক সূচি",
    ],
    7: [
      "Enable MFA on email~ইমেইলে দ্বিতীয় ধাপ চালু করুন",
      "Create unique passwords~আলাদা পাসওয়ার্ড বানান",
      "Review recovery options~পুনরুদ্ধার ব্যবস্থা দেখুন",
      "Update devices~যন্ত্র আপডেট করুন",
      "Test an offline backup~অফলাইন ব্যাকআপ যাচাই করুন",
    ],
    8: [
      "Unexpected prize~অযাচিত পুরস্কার",
      "Immediate payment~জরুরি পেমেন্ট",
      "Code request~কোড দাবি",
      "Keep it secret~গোপন রাখতে বলা",
    ],
  };
  const items = options[i];
  const result =
    i === 2
      ? !has(0)
        ? "Denied · Missing password factor~প্রবেশ বন্ধ · পাসওয়ার্ড নেই"
        : on && !has(1)
          ? "Denied · Security key required~প্রবেশ বন্ধ · চাবি দরকার"
          : on
            ? "Access granted with two factors~দুই ধাপে প্রবেশ সফল"
            : "Access granted with just one factor. Enable MFA.~এক ধাপেই প্রবেশ। দ্বিতীয় ধাপ চালু করুন।"
      : i === 5
        ? selected.some((x) => x > 0)
          ? "Excessive access. A flashlight needs no audio, location or contact data.~বেশি অনুমতি। টর্চে শব্দ, অবস্থান বা পরিচিতি লাগে না।"
          : has(0)
            ? "Least privilege · only the light is available.~ন্যূনতম অনুমতি · শুধু আলো চালানো যাবে।"
            : "Flash unavailable. Enable only flash control.~আলো বন্ধ। শুধু ফ্ল্যাশের অনুমতি দিন।"
        : i === 6
          ? has(2) && has(3)
            ? "Your future location may be predictable. Remove route and schedule.~পরের অবস্থান অনুমান করা যায়। পথ ও সূচি সরান।"
            : has(2) || has(3) || has(1)
              ? "A school, route or schedule can narrow your location. Limit visibility.~স্কুল, পথ বা সূচিতে অবস্থান বোঝা যায়। দর্শক সীমিত রাখুন।"
              : "Less exposed. Even a repeated nickname can link profiles.~কম প্রকাশ। একই ডাকনামেও প্রোফাইল মেলানো যায়।"
          : i === 7
            ? "Your next actions~আপনার করণীয়"
            : has(1) || has(2) || selected.length >= 2
              ? "High concern · Stop and verify independently. Do not send money or codes.~উচ্চ ঝুঁকি · থামুন ও যাচাই করুন। টাকা বা কোড দেবেন না।"
              : "Uncertain · Missing signs do not prove safety. Check the source directly.~অনিশ্চিত · লক্ষণ না থাকলেই নিরাপদ নয়। উৎস যাচাই করুন।";
  return (
    <>
      {i === 2 && switcher("Require MFA~দ্বিতীয় ধাপ আবশ্যক")}
      {items.map((s, n) => (
        <label key={s} className="row">
          <input type="checkbox" checked={has(n)} onChange={() => flip(n)} />
          {t(s)}
        </label>
      ))}
      <blockquote aria-live="polite">
        {t(result)}
        {i === 7 && (
          <ol>
            {selected.map((n, k) => (
              <li key={n}>
                {k + 1}. {t(items[n])}
              </li>
            ))}
          </ol>
        )}
      </blockquote>
      <div className="row">
        <button className="chip" onClick={() => set([])}>
          {t("Clear~মুছুন")}
        </button>
        {i === 7 && (
          <button
            className="btn"
            disabled={!selected.length}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  selected.map((n) => "☐ " + t(items[n])).join("\n"),
                );
                notify("Checklist copied~তালিকা কপি হয়েছে");
              } catch {
                notify("Select the list to copy manually~তালিকা বেছে কপি করুন");
              }
            }}
          >
            {t("Copy list~তালিকা কপি করুন")}
          </button>
        )}
      </div>
    </>
  );
}
