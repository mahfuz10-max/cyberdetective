"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  Search,
  ChevronDown,
  UserRound,
  Globe2,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { usePathname } from "next/navigation";
import type { T } from "@/lib/shared";
export const links = [
  ["", "Home~হোম"],
  ["missions", "Missions~মিশন"],
  ["library", "Scam Library~প্রতারণা কোষ"],
  ["academy", "Academy~একাডেমি"],
  ["labs", "Security Labs~নিরাপত্তা ল্যাব"],
  ["daily", "Daily Challenge~দৈনিক চ্যালেঞ্জ"],
  ["leaderboard", "Leaderboard~সেরা গোয়েন্দা"],
  ["resources", "Resources~তথ্যসূত্র"],
  ["hq", "Detective HQ~গোয়েন্দা সদর"],
  ["suggest", "Contribute~পরামর্শ দিন"],
];
export function Brand() {
  return (
    <Link href="/" className="brand">
      <Image src="/shield.svg" unoptimized width={40} height={40} alt="" />
      CyberDetective
    </Link>
  );
}
export default function Nav({
  bn,
  t,
  change,
  search,
}: {
  bn: boolean;
  t: T;
  change: () => void;
  search: () => void;
}) {
  const path = usePathname(),
    [open, set] = useState(false),
    ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) set(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const link = ([href, label]: string[]) => (
    <Link
      key={href}
      href={"/" + href}
      onClick={() => set(false)}
      aria-current={path.split("/")[1] === href ? "page" : undefined}
    >
      {t(label)}
    </Link>
  );
  return (
    <header
      ref={ref}
      className={path === "/" ? "homehead" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <Brand />
      <nav>
        {links.slice(0, 4).map(link)}
        <button onClick={() => set(!open)} aria-expanded={open}>
          {t("More~আরও")} <ChevronDown size={14} />
        </button>
      </nav>
      <div className="tools">
        <button
          aria-label={t("Search~খুঁজুন")}
          onClick={() => {
            set(false);
            search();
          }}
        >
          <Search size={20} />
        </button>
        <button aria-label={bn ? "English" : "বাংলা"} onClick={change}>
          <Globe2 size={18} />
          {bn ? "EN" : "বাংলা"}
        </button>
        <Link className="profile" href="/hq" aria-label={t("Profile~প্রোফাইল")}>
          <UserRound size={19} />
        </Link>
        <button
          className="mobile"
          aria-label={t("Menu~মেনু")}
          onClick={() => set(!open)}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="flyout">
          {links.map((item) => (
            <div key={item[0]}>
              {link(item)}
              <ArrowUpRight size={16} />
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
