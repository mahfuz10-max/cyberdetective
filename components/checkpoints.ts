import { dayUTC } from "@/lib/shared";
export type Draft = {
  id: string;
  daily: boolean;
  key: string;
  expires: number;
  pending: boolean;
  pair: number[];
  pins: number[];
  risk: number;
  action: number;
  phase: number;
  tab: number;
};
const slot = "cd:cases:v1";
export function drafts(): Draft[] {
  try {
    const list: Draft[] = JSON.parse(localStorage.getItem(slot) || "[]");
    return list.filter(
      (d) =>
        d &&
        typeof d.id === "string" &&
        typeof d.key === "string" &&
        Array.isArray(d.pins) &&
        d.expires > Date.now() &&
        d.expires <= Date.parse(dayUTC()) + 86400000,
    );
  } catch {
    return [];
  }
}
export function save(id: string, daily: boolean, d?: Draft) {
  try {
    const rest = drafts().filter((v) => v.id !== id || v.daily !== daily);
    localStorage.setItem(slot, JSON.stringify(d ? [d, ...rest] : rest));
    window.dispatchEvent(new Event("casechange"));
    return true;
  } catch {
    return false;
  }
}
export function expiry() {
  return Math.min(Date.now() + 3600000, Date.parse(dayUTC()) + 86400000);
}
