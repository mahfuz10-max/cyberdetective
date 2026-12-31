import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { guestPreviewOrigin } from "./preview";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { read, put, persistent } from "./db";
import type { Row } from "./models";
const globalKeys = globalThis as typeof globalThis & { localKey?: Uint8Array };
const secret = process.env.AUTH_SECRET;
const key =
  secret && secret.length >= 32
    ? new TextEncoder().encode(secret)
    : (globalKeys.localKey ??= randomBytes(32));
export const base = process.env.APP_URL?.replace(/\/$/, "");
const secure = base
  ? base.startsWith("https://")
  : process.env.NODE_ENV === "production";
export const configured = !!(
  secret &&
  secret.length >= 32 &&
  persistent &&
  base &&
  process.env.GITHUB_ID &&
  process.env.GITHUB_SECRET &&
  (secure || base.startsWith("http://localhost:"))
);
export const digest = (text: string) =>
  createHash("sha256").update(text).digest("base64url");
const token = () => randomBytes(32).toString("base64url");
export async function sign(
  data: Record<string, string | number>,
  age: number,
  kind: string,
) {
  return new SignJWT(data)
    .setProtectedHeader({ alg: "HS256" })
    .setAudience(kind)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + age)
    .sign(key);
}
export async function verify(jwt: string, kind: string) {
  try {
    return (
      await jwtVerify(jwt, key, { audience: kind, algorithms: ["HS256"] })
    ).payload;
  } catch {
    return null;
  }
}
async function cookie(
  name: string,
  data: Record<string, string | number>,
  age: number,
) {
  const embeddedGuest =
    !!guestPreviewOrigin() && data.id?.toString().startsWith("guest-");
  (await cookies()).set(name, await sign(data, age, name), {
    httpOnly: true,
    sameSite: embeddedGuest ? "none" : "lax",
    partitioned: embeddedGuest,
    path: "/",
    secure: embeddedGuest || secure,
    maxAge: age,
  });
}
export type Actor = { id: string; user?: Row<"Users"> };
export async function actor(): Promise<Actor> {
  const jar = await cookies(),
    data = await verify(jar.get("cd_session")?.value || "", "cd_session");
  if (typeof data?.id === "string") {
    if (data.id.startsWith("guest-")) return { id: data.id };
    if (configured) {
      const user = await read("Users", data.id);
      if (user?.active && user.version === data.v) return { id: user.id, user };
    }
  }
  const id = "guest-" + token();
  await cookie("cd_session", { id }, 86400);
  return { id };
}
export async function oauth(url: URL, callback: boolean) {
  if (!configured || !base)
    return NextResponse.json({ error: "OAuth unavailable" }, { status: 503 });
  const redirect_uri = base + "/api/auth/callback/github";
  if (!callback) {
    const verifier = token(),
      state = token();
    await cookie("cd_oauth", { state, verifier }, 600);
    const params = new URLSearchParams({
      client_id: process.env.GITHUB_ID!,
      redirect_uri,
      state,
      scope: "read:user",
      code_challenge: digest(verifier),
      code_challenge_method: "S256",
    });
    return NextResponse.redirect(
      "https://github.com/login/oauth/authorize?" + params,
    );
  }
  const jar = await cookies(),
    data = await verify(jar.get("cd_oauth")?.value || "", "cd_oauth");
  jar.delete("cd_oauth");
  const state = url.searchParams.get("state") || "",
    code = url.searchParams.get("code");
  if (
    !code ||
    typeof data?.state !== "string" ||
    typeof data.verifier !== "string" ||
    !timingSafeEqual(
      Buffer.from(digest(state)),
      Buffer.from(digest(data.state)),
    )
  )
    throw Error("Bad state");
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new URLSearchParams({
      code,
      redirect_uri,
      code_verifier: data.verifier,
      client_id: process.env.GITHUB_ID!,
      client_secret: process.env.GITHUB_SECRET!,
    }),
    cache: "no-store",
  });
  const { access_token } = await res.json();
  if (!res.ok || !access_token) throw Error("OAuth denied");
  const gh = await fetch("https://api.github.com/user", {
    headers: { Authorization: "Bearer " + access_token },
    cache: "no-store",
  });
  const info = await gh.json();
  if (!gh.ok || !Number.isSafeInteger(info.id))
    throw Error("Profile unavailable");
  const id = "gh-" + info.id;
  await put(
    "Users",
    {
      id,
      name: "Detective " + digest(id).slice(0, 7),
      active: true,
      admin: false,
      version: 1,
    },
    true,
  );
  const user = await read("Users", id);
  if (!user?.active) throw Error("Disabled");
  await put("UserProfiles", {
    id,
    userId: id,
    language: jar.get("lang")?.value === "bn" ? "bn" : "en",
  });
  await cookie("cd_session", { id, v: user.version }, 604800);
  return NextResponse.redirect(base + "/hq");
}
