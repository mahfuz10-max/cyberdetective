"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Clock3,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import {
  type Round,
  type Result,
  type Card,
  record,
  modes,
  risks,
} from "@/lib/shared";
import { request, useApp } from "./context";
import { drafts, save, expiry, type Draft } from "./checkpoints";
import Evidence from "./Evidence";
function Timer({ until }: { until: number }) {
  const [now, set] = useState(Date.now());
  useEffect(() => {
    const h = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(h);
  }, []);
  return (
    <span className="row">
      <Clock3 size={17} />
      {Math.max(0, Math.ceil((until - now) / 1000))} s
    </span>
  );
}
const followUps: Record<number, string> = {
  6: "“The dispute window closes now. There’s no time to explain.”~“অভিযোগের সময় শেষ হচ্ছে। বলার সময় নেই।”",
  2: "“My old phone is gone. Don’t ask our classmates.”~“পুরোনো ফোন হারিয়েছি। সহপাঠীদের জিজ্ঞেস কোরো না।”",
  17: "“I’m boarding a plane. Accounting can wait.”~“আমি বিমানে উঠছি। হিসাব বিভাগ পরে দেখবে।”",
  1: "“I can’t issue a support ticket for this call.”~“এই কলের জন্য কোনো টিকিট দিতে পারব না।”",
  9: "“I only need to know who stays late.”~“কে দেরি পর্যন্ত থাকে শুধু সেটা জানা দরকার।”",
  3: "“The normal checkout is too slow. Decide now.”~“স্বাভাবিক পদ্ধতি ধীর। এখনই সিদ্ধান্ত নিন।”",
  16: "“We changed the location this morning. Check with the organizer.”~“আজ সকালে জায়গা বদলেছে। আয়োজককে জিজ্ঞেস করুন।”",
};
export default function Game({
  m,
  daily = false,
}: {
  m: Card;
  daily?: boolean;
}) {
  const { t, profile, person, update, data, refresh } = useApp();
  const [round, set] = useState<Round>(),
    [pins, pin] = useState<number[]>([]),
    [risk, assess] = useState(-1),
    [action, act] = useState(-1),
    [result, show] = useState<Result>(),
    [error, fail] = useState(""),
    [busy, wait] = useState(false),
    [timed, time] = useState(false),
    [hint, reveal] = useState(false),
    [note, write] = useState(""),
    [phase, advance] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [draft, remember] = useState(() =>
    drafts().find((d) => d.id === m.id && d.daily === daily),
  );
  const [pair, connect] = useState<number[]>([]),
    [tab, choose] = useState(-1),
    [expires, deadline] = useState(0),
    [stored, mark] = useState(true),
    [levelUp, celebrate] = useState(0);
  useEffect(() => {
    if (!round || round.until || (result && !result.next)) return;
    mark(
      save(m.id, daily, {
        id: m.id,
        daily,
        key: result?.next || round.key,
        expires,
        pending: !!result?.next,
        pair,
        pins,
        risk,
        action,
        phase,
        tab,
      }),
    );
  }, [
    round,
    result,
    m.id,
    daily,
    expires,
    pair,
    pins,
    risk,
    action,
    phase,
    tab,
  ]);
  async function resume(d: Draft) {
    wait(true);
    fail("");
    try {
      const r = await request<Round>(
        d.pending
          ? { op: "advance", key: d.key }
          : { op: "resume", id: m.id, daily, key: d.key },
      );
      reset(r);
      if (!d.pending) {
        deadline(d.expires);
        if (Array.isArray(d.pair))
          connect(
            d.pair
              .filter((i) => Number.isInteger(i) && r.evidence[i])
              .slice(0, 2),
          );
        pin(
          d.pins
            .filter((i) => Number.isInteger(i) && r.evidence[i])
            .slice(0, r.count),
        );
        assess([0, 1, 2].includes(d.risk) ? d.risk : -1);
        act([0, 1].includes(d.action) ? d.action : -1);
        advance([1, 2, 3].includes(d.phase) ? d.phase : 0);
        choose(d.tab);
      }
    } catch (e) {
      if (e instanceof Error && e.message === "409") {
        save(m.id, daily);
        remember(undefined);
      }
      fail(
        "Could not resume. Check your connection or start again if the case expired.~ফিরতে পারিনি। ইন্টারনেট দেখুন বা সময় শেষ হলে আবার শুরু করুন।",
      );
    } finally {
      wait(false);
    }
  }
  function reset(r: Round) {
    remember(undefined);
    connect([]);
    choose(-1);
    deadline(expiry());
    celebrate(0);
    if (r.until) save(m.id, daily);
    set(r);
    pin([]);
    assess(-1);
    act(-1);
    show(undefined);
    reveal(false);
    advance(0);
    root.current?.scrollIntoView({ block: "start" });
  }
  async function run(submit: boolean) {
    wait(true);
    fail("");
    try {
      if (!submit || !round) {
        write("");
        reset(await request<Round>({ op: "start", id: m.id, timed, daily }));
      } else {
        const res = await request<Result>({
          op: "submit",
          key: round.key,
          action,
          risk,
          pins,
        });
        if (!res.next) {
          save(m.id, daily);
          if (person) await refresh();
          else {
            const next = record(profile, {
              id: m.id,
              mode: m.mode,
              daily,
              date: data.day,
              xp: res.xp,
              won: res.won,
            });
            res.xp =
              next.history.reduce((a, x) => a + x.xp, 0) -
              profile.history.reduce((a, x) => a + x.xp, 0);
            update(next);
          }
        }
        const prior = profile.history.reduce((sum, h) => sum + h.xp, 0);
        if (Math.floor((prior + res.xp) / 100) > Math.floor(prior / 100))
          celebrate(Math.floor((prior + res.xp) / 100) + 1);
        show(res);
        root.current?.scrollIntoView({ block: "start" });
      }
    } catch {
      fail(
        "Session unavailable or expired. Restart the case.~সেশন নেই বা মেয়াদ শেষ। আবার শুরু করুন।",
      );
    } finally {
      wait(false);
    }
  }
  const guide = [
    [
      "Clues~সূত্র",
      "Tap the pin on the most important evidence. Browse the tabs for more records.~সব ট্যাব দেখে সবচেয়ে গুরুত্বপূর্ণ তথ্যের ওপর চাপুন। পাশে পিন চিহ্ন ভরে যাবে।",
      ".sim .evidence",
    ],
    [
      "Risk~ঝুঁকি",
      "Choose how risky this situation is.~ঘটনাটি কতটা ঝুঁকিপূর্ণ তা বাছুন।",
      ".risk-options",
    ],
    [
      "Response~করণীয়",
      m.mode === 3 && phase === 1
        ? "Decide whether to continue the conversation.~কথা চালাবেন কি না ঠিক করুন।"
        : "Pick the safest next step.~কী করলে নিরাপদ থাকবেন তা বাছুন।",
      ".responses",
    ],
    [
      "Verdict~রায়",
      "Ready! Submit to see the explanation.~প্রস্তুত! ব্যাখ্যা দেখতে রায় দিন।",
      ".send-verdict",
    ],
  ];
  const done = [
    pins.length === round?.count,
    risk >= 0,
    action >= 0 && (m.mode !== 3 || phase >= 2),
    !!result,
  ];
  const step = done.indexOf(false);
  function jump(selector: string) {
    const target = root.current?.querySelector<HTMLElement>(selector);
    target?.scrollIntoView({ block: "center" });
    (target?.querySelector<HTMLElement>("button") || target)?.focus({
      preventScroll: true,
    });
  }
  return (
    <div ref={root} className="game">
      <div className="spread">
        <Link href="/missions" className="eyebrow">
          ← {t(modes[m.mode])}
        </Link>
        <span className="eyebrow">
          {daily ? t("Daily~দৈনিক") : m.id} / {m.xp + (daily ? 25 : 0)} XP
        </span>
      </div>
      <h1>{t(m.title)}</h1>
      {daily && (
        <p className="mb-6">
          {data.day} UTC ·{" "}
          {t(
            profile.history.some((h) => h.daily && h.date === data.day && h.won)
              ? "Completed today · Replay for practice~আজ সম্পন্ন · চর্চার জন্য আবার খেলুন"
              : "Daily case · Resets at midnight UTC~দৈনিক মিশন · ইউটিসি মধ্যরাতে বদলায়",
          )}
        </p>
      )}
      {error && (
        <div role="alert">
          {t(error)}{" "}
          <button className="btn" onClick={() => run(false)}>
            {t("Restart~আবার শুরু")}
          </button>
        </div>
      )}
      {!round ? (
        <div className="split">
          <div>
            {draft && (
              <div className="stack mb-6">
                <button
                  className="btn primary"
                  disabled={busy}
                  onClick={() => resume(draft)}
                >
                  {t("Continue investigation~অসমাপ্ত তদন্ত চালিয়ে যান")} →
                </button>
                <small>
                  {t(
                    "Starting over replaces your saved case.~নতুন করে শুরু করলে আগের তদন্ত মুছে যাবে।",
                  )}
                </small>
              </div>
            )}
            <h3>{t("How to play~যেভাবে খেলবেন")}</h3>
            <ol className="introsteps">
              {[
                "Open the file and select the strongest clue.~নথি খুলে গুরুত্বপূর্ণ সূত্রে চাপুন।",
                "Rate the risk and choose a response.~ঝুঁকির মাত্রা আর করণীয় বেছে নিন।",
                "Submit your verdict to learn why.~রায় দিয়ে ব্যাখ্যা দেখে নিন।",
              ].map((line, i) => (
                <li key={line}>
                  <b>{i + 1}</b>
                  {t(line)}
                </li>
              ))}
            </ol>
            <small>
              {t(
                "Fictional case · Follow the highlighted step as you play.~কাল্পনিক ঘটনা · খেলার সময় রঙিন ধাপটি অনুসরণ করুন।",
              )}
            </small>
            <label className="row my-6">
              <input
                type="checkbox"
                checked={timed}
                onChange={(e) => time(e.target.checked)}
              />
              {t(
                "Timed mode · 2 minutes per stage~সময়সীমা · প্রতি ধাপে ২ মিনিট",
              )}
            </label>
            <button
              className={draft ? "btn" : "btn primary"}
              disabled={busy}
              onClick={() => run(false)}
            >
              {t("Open case file~নথি খুলুন")}
              <ArrowRight size={17} />
            </button>
          </div>
          <div className="fileart" aria-hidden>
            <span>{m.id.toUpperCase()}</span>
            <FingerprintMark />
          </div>
        </div>
      ) : result ? (
        <section aria-live="polite" className="panel stack">
          {levelUp > 0 && (
            <strong className="levelup">
              ✦ {t("Level up~নতুন স্তর")} · {levelUp}
            </strong>
          )}
          <progress
            max={4}
            value={4}
            aria-label={t("Verdict submitted~রায় দেওয়া হয়েছে")}
          />
          <div className="eyebrow">
            {result.correct
              ? t("Verdict confirmed~রায় সঠিক")
              : round.until && round.until < Date.now()
                ? t("Time expired~সময় শেষ")
                : t("Review your verdict~রায় পর্যালোচনা করুন")}{" "}
            · +{result.xp} XP
          </div>
          <h2>{t(risks[result.risk])}</h2>
          {!result.correct && (
            <p>
              {risk !== result.risk
                ? t(
                    "Your risk rating missed the context. Compare your choice with the evidence below.~ঝুঁকির মাত্রা মেলেনি। নিচের প্রমাণের সঙ্গে তুলনা করুন।",
                  )
                : action >= 0 && round.actions[action] !== result.action
                  ? t(
                      "Your action leaves the risk unresolved. Consider the safer response below.~আপনার পদক্ষেপ ঝুঁকি দূর করে না। নিচের নিরাপদ উপায় দেখুন।",
                    )
                  : t(
                      "Check the pinned evidence against the decisive details below.~চিহ্নিত সূত্রের সঙ্গে নিচের প্রমাণ মেলান।",
                    )}
            </p>
          )}
          {result.proof.map((item) => (
            <blockquote key={item}>{t(item)}</blockquote>
          ))}
          <p>{t(result.why)}</p>
          <b>
            {t("Safe response~নিরাপদ পদক্ষেপ")} · {t(result.action)}
          </b>
          {!result.next && !result.won && (
            <p>
              {t(
                "Replay to solve every stage in one run.~সব ধাপ একবারে সমাধান করতে পুনরায় খেলুন।",
              )}
            </p>
          )}
          <div className="row">
            {result.next ? (
              <button
                className="btn primary"
                disabled={busy}
                onClick={async () => {
                  wait(true);
                  try {
                    reset(
                      await request<Round>({
                        op: "advance",
                        key: result.next!,
                      }),
                    );
                  } catch {
                    fail(
                      "Session expired. Please restart.~মেয়াদ শেষ। আবার শুরু করুন।",
                    );
                  } finally {
                    wait(false);
                  }
                }}
              >
                {t("Next stage~পরবর্তী ধাপ")} →
              </button>
            ) : (
              <>
                <button
                  className="btn"
                  onClick={() => run(false)}
                  disabled={busy}
                >
                  <RefreshCw size={16} />
                  {t("Replay~আবার খেলুন")}
                </button>
                <Link className="btn primary" href="/missions">
                  {t("More missions~আরও মিশন")}
                </Link>
                <Link href="/hq">{t("View progress~অগ্রগতি দেখুন")} →</Link>
              </>
            )}
          </div>
        </section>
      ) : (
        <>
          <div className="spread">
            <b>
              {t("Stage~ধাপ")} {round.stage + 1} / {round.total}
            </b>
            {!!round.until && <Timer until={round.until} />}
          </div>
          <p className="brief">{t(round.brief)}</p>
          <div className="coach">
            <div className="steps">
              {guide.map(([label, , selector], i) => (
                <button
                  key={label}
                  aria-current={step === i ? "step" : undefined}
                  data-done={done[i]}
                  onClick={() => jump(selector)}
                >
                  <b>{done[i] ? "✓" : i + 1}</b>
                  {t(label)}
                </button>
              ))}
            </div>
            <div className="spread">
              <button
                className="next-tip"
                aria-live="polite"
                onClick={() => jump(guide[step][2])}
              >
                {t(guide[step][1])} ↓
              </button>
              <small>
                {t(
                  round.until
                    ? "Timed · No autosave~সময়বদ্ধ · সেভ হবে না"
                    : stored
                      ? "Autosaved here for up to 1 hour · Notes excluded~এই ব্রাউজারে সর্বোচ্চ ১ ঘণ্টা সেভ থাকবে · নোট বাদে"
                      : "Autosave unavailable~সেভ করা যায়নি",
                )}
              </small>
            </div>
          </div>
          <div className="desk">
            <section>
              <Evidence
                key={round.key}
                round={round}
                pair={pair}
                connect={connect}
                tabChoice={tab}
                choose={choose}
                pins={pins}
                pin={pin}
              />
              {step > 0 && (
                <button
                  className="btn mt-4"
                  onClick={() => jump(guide[step][2])}
                >
                  {t("Next step~পরের ধাপ")} · {t(guide[step][0])}{" "}
                  <ArrowRight size={16} />
                </button>
              )}
              <button
                className="row my-5"
                aria-expanded={hint}
                onClick={() => reveal(!hint)}
              >
                <Lightbulb size={18} />
                {t("Hint~ইঙ্গিত")}
              </button>
              {hint && <p>{t(round.hint)}</p>}
              <label>
                {t(
                  "Private notes · cleared after play~ব্যক্তিগত নোট · খেলা শেষে মুছে যাবে",
                )}
                <textarea
                  maxLength={800}
                  value={note}
                  onChange={(e) => write(e.target.value)}
                  placeholder={t("Fictional details only~শুধু কাল্পনিক তথ্য")}
                />
              </label>
            </section>
            <aside className="panel stack">
              <h3>{t("Your verdict~আপনার রায়")}</h3>
              <div className="tiny">{t("Assess risk~ঝুঁকি মূল্যায়ন")}</div>
              <div className="row risk-options">
                {risks.map((r, i) => (
                  <button
                    key={i}
                    className="chip"
                    aria-pressed={risk === i}
                    onClick={() => assess(i)}
                  >
                    {t(r)}
                  </button>
                ))}
              </div>
              <div className="tiny responses" tabIndex={-1}>
                {t(
                  m.mode === 3
                    ? "Your reply~আপনার উত্তর"
                    : "Choose your response~করণীয় বাছুন",
                )}
              </div>
              {round.actions.map((r, i) => (
                <button
                  className="option"
                  aria-pressed={action === i}
                  key={i}
                  onClick={() => {
                    act(i);
                    advance(1);
                  }}
                >
                  {t(r)}
                </button>
              ))}
              {m.mode === 3 && phase > 0 && (
                <div className="bubble stack" aria-live="polite">
                  {phase === 1 ? (
                    <>
                      {t(
                        "Before you commit, how will you handle further contact?~চূড়ান্ত সিদ্ধান্তের আগে পরবর্তী যোগাযোগ কীভাবে সামলাবেন?",
                      )}
                      <div className="row">
                        <button className="chip" onClick={() => advance(2)}>
                          {t("End chat~চ্যাট শেষ")}
                        </button>
                        <button className="chip" onClick={() => advance(3)}>
                          {t("Ask for details~বিস্তারিত চান")}
                        </button>
                      </div>
                    </>
                  ) : phase === 2 ? (
                    t(
                      "Chat closed. You can verify independently before submitting.~চ্যাট শেষ। রায় দেওয়ার আগে অন্য পথে যাচাই করতে পারেন।",
                    )
                  ) : (
                    <>
                      {t(
                        followUps[m.topic] ||
                          "“There’s no time to explain.”~“বলার সময় নেই।”",
                      )}
                      <button className="chip" onClick={() => advance(2)}>
                        {t("End chat~চ্যাট শেষ")}
                      </button>
                    </>
                  )}
                </div>
              )}
              {step < 3 && (
                <button
                  className="next-tip"
                  onClick={() => jump(guide[step][2])}
                >
                  ↑ {t(guide[step][1])}
                </button>
              )}
              <button
                className="btn primary send-verdict"
                disabled={
                  busy ||
                  pins.length !== round.count ||
                  risk < 0 ||
                  action < 0 ||
                  (m.mode === 3 && phase < 2)
                }
                onClick={() => run(true)}
              >
                <CheckCircle2 size={17} />
                {t("Submit verdict~রায় দিন")}
              </button>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
function FingerprintMark() {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx="60"
          cy="60"
          rx={52 - i * 4}
          ry={18 + i}
          transform={"rotate(" + i * 12 + " 60 60)"}
        />
      ))}
    </svg>
  );
}
