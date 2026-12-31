import { useState } from "react";
import {
  Pin,
  Mail,
  Globe,
  MessageCircle,
  Terminal,
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  Paperclip,
} from "lucide-react";
import { channels, type Round } from "@/lib/shared";
import { useApp } from "./context";
const icons = [Mail, Globe, MessageCircle, Terminal];
export default function Evidence({
  round,
  tabChoice,
  choose,
  pair,
  connect,
  pins,
  pin,
}: {
  round: Round;
  tabChoice: number;
  choose: (n: number) => void;
  pair: number[];
  connect: (p: number[]) => void;
  pins: number[];
  pin: (ids: number[]) => void;
}) {
  const { t } = useApp();
  const tabs = Array.from(new Set(round.evidence.map((e) => e.channel))).sort();
  const tab = tabs.includes(tabChoice) ? tabChoice : tabs[0];
  const visible = round.evidence
    .map((e, i) => ({ ...e, i }))
    .filter((e) => e.channel === tab);
  const [expanded, inspect] = useState(false);
  const header = visible.find(
    (e) => e.text.startsWith("https:") || e.text.includes("@"),
  );
  const Icon = icons[tab];
  return (
    <>
      <div className="eyebrow">
        {t("Evidence · Pin the strongest clues~প্রমাণ · মূল সূত্র বাছুন")} (
        {pins.length}/{round.count})
      </div>
      <div className="row my-4">
        {tabs.map((n) => {
          const Tab = icons[n];
          return (
            <button
              key={n}
              className="chip row"
              aria-pressed={tab === n}
              onClick={() => {
                choose(n);
                inspect(false);
              }}
            >
              <Tab size={15} />
              {t(channels[n])}
            </button>
          );
        })}
      </div>
      <div className={"sim sim" + tab}>
        <div className="spread simtop">
          <div className="row">
            <Icon size={17} />
            {t(channels[tab])}
          </div>
          <small>
            {tab === 0 ? "01 / 01 · " : tab === 2 ? "● " : ""}
            {t("Simulation~অনুকরণ")}
          </small>
        </div>
        {tab === 1 && (
          <div className="address">
            <ArrowLeft size={14} />
            <ArrowRight size={14} />
            <LockKeyhole size={13} />
            {header && t(header.text)}
          </div>
        )}
        {tab === 0 && (
          <div className="spread p-4">
            <strong>{header?.text.split(" · ")[0]}</strong>
            <button
              className="tiny row"
              onClick={() => inspect(!expanded)}
              aria-expanded={expanded}
            >
              <Paperclip size={13} />
              {t("Message details~মেইলের তথ্য")}
            </button>
          </div>
        )}
        {expanded && (
          <div className="address">
            {t("From~প্রেরক")} · {header?.text.split(" · ")[1]} ·{" "}
            {t("Recipient~প্রাপক")} · me@example.test
          </div>
        )}
        {tab === 2 && <div className="bubble m-4">{t(round.brief)}</div>}
        {visible.map(({ text, i }) => (
          <button
            key={i}
            className="evidence"
            aria-pressed={pins.includes(i)}
            onClick={() =>
              pin(
                pins.includes(i)
                  ? pins.filter((x) => x !== i)
                  : [...pins, i].slice(-round.count),
              )
            }
          >
            <span className="mr-2 text-pink-200">{i + 1}.</span>
            {t(text)}
            <Pin
              className="corner"
              size={16}
              fill={pins.includes(i) ? "currentColor" : "none"}
            />
          </button>
        ))}
      </div>
      <details className="board">
        <summary>
          {t(
            "Evidence board · Compare two details~প্রমাণ বোর্ড · দুটি তথ্য মিলিয়ে দেখুন",
          )}
        </summary>
        <p>
          {t(
            "Select two records to compare their sources. Does one support or contradict the other? This does not change your pins.~দুটি তথ্য চাপুন। একটির সঙ্গে অন্যটির মিল নাকি অমিল? এখানে বাছলে মূল সূত্র বদলাবে না।",
          )}
        </p>
        <div className="row">
          {round.evidence.map((e, i) => (
            <button
              key={i}
              className="chip"
              aria-pressed={pair.includes(i)}
              onClick={() =>
                connect(
                  pair.includes(i)
                    ? pair.filter((j) => j !== i)
                    : [...pair, i].slice(-2),
                )
              }
            >
              {i + 1} · {t(channels[e.channel])}
            </button>
          ))}
        </div>
        <div className="compare" aria-live="polite">
          {pair.map((i) => (
            <div key={i}>
              <small>
                {i + 1} · {t(channels[round.evidence[i].channel])}
              </small>
              <br />
              {t(round.evidence[i].text)}
            </div>
          ))}
        </div>
      </details>
      {pins.length > 0 && (
        <div className="stack mt-5">
          <small>{t("Pinned · Select to remove~চিহ্নিত · সরাতে চাপুন")}</small>
          {pins.map((i) => (
            <button
              key={i}
              className="row text-left text-sm"
              onClick={() => pin(pins.filter((x) => x !== i))}
            >
              <Pin size={13} />
              <span className="flex-1">{t(round.evidence[i].text)}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
