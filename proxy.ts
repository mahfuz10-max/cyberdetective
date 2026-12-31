import { NextRequest, NextResponse } from "next/server";
import { guestPreviewOrigin } from "./lib/preview";
export function proxy(req: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const policy =
    "default-src 'self'; script-src 'self' 'nonce-" +
    nonce +
    "' 'strict-dynamic' " +
    (process.env.NODE_ENV === "development" ? "'unsafe-eval'" : "") +
    "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'" +
    (process.env.NODE_ENV === "development" ? " ws: wss:" : "") +
    "; object-src 'none'; base-uri 'self'; form-action 'self'" +
    (guestPreviewOrigin() ? "" : "; frame-ancestors 'none'");
  const headers = new Headers(req.headers);
  headers.set("Content-Security-Policy", policy);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("Content-Security-Policy", policy);
  return res;
}
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.webp).*)"],
};
