"use client";
import { createContext, useContext } from "react";
import type { Init, Profile, T } from "@/lib/shared";
import type { Command } from "@/lib/models";
export async function request<R>(cmd?: Command, admin = false): Promise<R> {
  const res = await fetch(
    cmd ? "/api/action" : admin ? "/api/admin" : "/api/init",
    cmd
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Detective": "1" },
          body: JSON.stringify(cmd),
        }
      : { cache: "no-store" },
  );
  if (!res.ok) throw Error(String(res.status));
  return res.json();
}
export type AppState = Init & {
  t: T;
  bn: boolean;
  update: (p: Profile) => void;
  refresh: () => Promise<void>;
  notify: (s: string) => void;
};
export const Context = createContext<AppState | null>(null);
export const useApp = () => useContext(Context)!;
