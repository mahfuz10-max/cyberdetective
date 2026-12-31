"use client";
import { drafts } from "./checkpoints";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  MailSearch,
  ScanSearch,
  Fingerprint,
  MessagesSquare,
} from "lucide-react";
import { modes, type T } from "@/lib/shared";
function Rain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    function paint() {
      const w = (canvas.width = canvas.clientWidth * 2),
        h = (canvas.height = canvas.clientHeight * 2);
      let seed = 651;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const size = w < 1300 ? 22 : 29;
      ctx.font = size + "px monospace";
      ctx.fillStyle = "#fff";
      for (let x = 0; x < w; x += size * 1.18) {
        const stop = h * (0.68 + 0.35 * ((x / w) * 2 - 1) ** 2 + rand() * 0.13);
        for (let y = -rand() * 30; y < stop; y += size * 1.45) {
          if (rand() < 0.45) continue;
          ctx.globalAlpha =
            (0.12 + rand() * 0.56) * Math.min(1, (stop - y) / 90);
          ctx.fillText("01#08$01"[Math.floor(rand() * 8)], x, y);
        }
      }
    }
    const ro = new ResizeObserver(paint);
    ro.observe(canvas);
    paint();
    return () => ro.disconnect();
  }, []);
  return <canvas aria-hidden ref={ref} className="rain" />;
}
export default function Hero({ t, bn }: { t: T; bn: boolean }) {
  const [saved, set] = useState("");
  useEffect(() => {
    const sync = () => {
      const d = drafts()[0];
      set(
        d ? (d.daily ? "/daily" : "/missions/" + encodeURIComponent(d.id)) : "",
      );
    };
    sync();
    window.addEventListener("casechange", sync);
    const tick = setInterval(sync, 30000);
    return () => {
      clearInterval(tick);
      window.removeEventListener("casechange", sync);
    };
  }, []);
  return (
    <section className="hero">
      <div className="sky" />
      <Rain />
      <motion.div className="center" initial={false}>
        <Link href={saved || "/daily"} className="signal">
          <span className="live" />
          {saved
            ? t("Continue investigation~অসমাপ্ত তদন্ত চালিয়ে যান")
            : t("Daily challenge available~আজকের চ্যালেঞ্জ প্রস্তুত")}{" "}
          <ArrowUpRight size={14} />
        </Link>
        <h1 className={bn ? "bengali" : "matrix"}>
          {t("Every Click~প্রতি ক্লিকে")}
          <br />
          {t("Leaves a Clue.~লুকিয়ে আছে সূত্র।")}
        </h1>
        <p>
          {t(
            "Investigate digital threats, solve cybercrime cases, and build the skills to stay safe online.~ভুয়া মেসেজ চিনুন, সূত্র খুঁজে প্রতারণার রহস্য ভেদ করুন আর অনলাইনে নিরাপদ থাকতে শিখুন।",
          )}
        </p>
        <div className="actions">
          <Link className="btn primary" href="/missions/case-01">
            {t("Start Investigating~তদন্ত শুরু করুন")}
            <ArrowUpRight size={19} />
          </Link>
          <Link className="btn ghost" href="/academy">
            <BookOpen size={17} />
            {t("Explore the Academy~একাডেমি ঘুরে দেখুন")}
          </Link>
        </div>
        <Link className="first-guide" href="/missions/case-01">
          {t(
            "New here? Try a guided case · 3 min~প্রথমবার? নির্দেশনা নিয়ে খেলুন · ৩ মিনিট",
          )}{" "}
          →
        </Link>
      </motion.div>
      <div className="modes">
        {[MailSearch, ScanSearch, Fingerprint, MessagesSquare].map(
          (Icon, i) => (
            <Link key={i} href={"/missions?mode=" + i}>
              <Icon size={28} strokeWidth={1.45} />
              <span>{t(modes[i])}</span>
            </Link>
          ),
        )}
      </div>
    </section>
  );
}
