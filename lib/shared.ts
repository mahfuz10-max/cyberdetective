export const modes = [
  "Phishing Detective~ফিশিং গোয়েন্দা",
  "Website Inspector~ওয়েবসাইট পরিদর্শক",
  "Scam Hunter~প্রতারণা অনুসন্ধান",
  "Social Engineering~সামাজিক কৌশল",
  "Password Security~পাসওয়ার্ড নিরাপত্তা",
  "Cybercrime Case Files~সাইবার অপরাধের নথি",
];
export const labs = [
  "URL Anatomy Explorer~ইউআরএল বিশ্লেষণ",
  "Simulated Email Inspector~ইমেইল পরীক্ষা",
  "Authentication Explorer~পরিচয় যাচাই",
  "Encryption Visualizer~এনক্রিপশন দেখুন",
  "Network Journey~নেটওয়ার্কের পথ",
  "Permission Detective~অনুমতি যাচাই",
  "Digital Footprint Explorer~ডিজিটাল পদচিহ্ন",
  "Security Checklist Builder~নিরাপত্তা তালিকা",
  "Scam Risk Assessment~প্রতারণার ঝুঁকি যাচাই",
];
export const risks = [
  "Low risk~কম ঝুঁকি",
  "Needs verification~যাচাই প্রয়োজন",
  "High risk~উচ্চ ঝুঁকি",
];
export const channels = [
  "Inbox~ইনবক্স",
  "Browser~ব্রাউজার",
  "Chat~চ্যাট",
  "Security log~নিরাপত্তা লগ",
];
export const ranks = [
  "Rookie~নবীন",
  "Investigator~অনুসন্ধানী",
  "Analyst~বিশ্লেষক",
  "Senior detective~জ্যেষ্ঠ গোয়েন্দা",
  "Chief inspector~প্রধান পরিদর্শক",
];
export const tOf = (bn: boolean) => (s: string) =>
  s.split("~")[bn ? 1 : 0] || s.split("~")[0];
export type T = ReturnType<typeof tOf>;
export type Card = {
  id: string;
  title: string;
  mode: number;
  topic: number;
  unlock: number;
  xp: number;
};
export type Exhibit = { channel: number; text: string };
export type Stage = {
  brief: string;
  evidence: Exhibit[];
  actions: string[];
  hint: string;
};
export type Round = Stage & {
  key: string;
  count: number;
  stage: number;
  total: number;
  until: number;
};
export type Result = {
  xp: number;
  correct: boolean;
  why: string;
  proof: string[];
  action: string;
  risk: number;
  next?: string;
  won: boolean;
};
export type RecordItem = {
  id: string;
  xp: number;
  date: string;
  mode: number;
  won: boolean;
  daily: boolean;
};
export type Profile = {
  history: RecordItem[];
  saved: string[];
  learned: string[];
};
export const blank: Profile = { history: [], saved: [], learned: [] };
export type Lesson = {
  id: string;
  title: string;
  path: string;
  level: number;
  body: string;
  example: string;
  steps: string[];
  details?: string[];
  question: string;
  choices: string[];
  mission: string;
  ref: string;
};
export type Entry = {
  id: string;
  title: string;
  body: string;
  signs: string;
  example: string;
  prevent: string;
  response: string;
  mission: string;
  ref: string;
  review: string;
};
export type Resource = { id: string; title: string; url: string; body: string };
export type Badge = { id: string; title: string; threshold: number };
export type Catalog = {
  missions: Card[];
  lessons: Lesson[];
  scams: Entry[];
  resources: Resource[];
  badges: Badge[];
  daily: string;
  day: string;
};
export type Person = { name: string; admin: boolean };
export type Board = { name: string; xp: number }[];
export type Init = {
  data: Catalog;
  person: Person | null;
  auth: boolean;
  profile: Profile;
  weekly: Board;
  all: Board;
};
export const xpOf = (p: Profile) => p.history.reduce((a, h) => a + h.xp, 0);
export function record(p: Profile, h: RecordItem) {
  const old = p.history.find(
    (r) =>
      r.id === h.id && r.daily === h.daily && (!h.daily || h.date === r.date),
  );
  return !old
    ? { ...p, history: [h, ...p.history] }
    : old.xp >= h.xp
      ? p
      : { ...p, history: p.history.map((r) => (r === old ? h : r)) };
}
export function dayUTC() {
  return new Date().toISOString().slice(0, 10);
}
export const num = (i: number) => String(i).padStart(2, "0");
