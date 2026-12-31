import { missions } from "./scenarios";
import type { Badge } from "./shared";
import { lessons } from "./academy";
import { scams, resources } from "./library";
export const badges: Badge[] = [
  { id: "rookie", title: "First lead~প্রথম সূত্র", threshold: 50 },
  { id: "sleuth", title: "Trail finder~সূত্র সন্ধানী", threshold: 250 },
  { id: "expert", title: "Evidence expert~প্রমাণ বিশেষজ্ঞ", threshold: 750 },
];
export const seeds = {
  Missions: missions,
  Lessons: lessons,
  ScamEntries: scams,
  ResourceLinks: resources,
  Achievements: badges,
  DailyChallenges: [0, 6, 12, 18, 24, 30, 2].map((i) => ({
    id: "rotation-" + i,
    date: "rotation",
    mission: missions[i].id,
    reviewed: true,
  })),
};
