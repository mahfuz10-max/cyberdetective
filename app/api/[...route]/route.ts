import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { actor, base, digest, oauth } from "@/lib/auth";
import { guestPreviewOrigin } from "@/lib/preview";
import { limit } from "@/lib/db";
import { command } from "@/lib/models";
import { init, execute, manage, HttpError } from "@/lib/service";
export const runtime = "nodejs";
const response = (data: unknown, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
async function handle(req: NextRequest) {
  const path = req.nextUrl.pathname;
  try {
    const ip = process.env.VERCEL
      ? req.headers.get("x-vercel-forwarded-for") || "unknown"
      : "local";
    if (!(await limit(digest(ip))))
      return response({ error: "Slow down" }, 429);
    if (req.method === "GET") {
      if (path === "/api/auth/github" || path === "/api/auth/callback/github")
        return await oauth(req.nextUrl, path.includes("callback"));
      if (path === "/api/init") return response(await init(await actor()));
      if (path === "/api/admin") return response(await manage(await actor()));
    } else if (path === "/api/action") {
      const origin = req.headers.get("origin");
      if (
        !origin ||
        (base
          ? origin !== base
          : origin !== guestPreviewOrigin() &&
            new URL(origin).host !== req.headers.get("host")) ||
        req.headers.get("x-detective") !== "1" ||
        req.headers.get("content-type") !== "application/json"
      )
        return response({}, 403);
      if (Number(req.headers.get("content-length")) > 64000)
        return response({}, 413);
      const raw = await req.text();
      if (raw.length > 64000) return response({}, 413);
      const input = command.safeParse(JSON.parse(raw));
      if (!input.success) return response({}, 400);
      const a = await actor();
      if (!(await limit(digest(a.id), 55))) return response({}, 429);
      const out = await execute(a, input.data);
      if (input.data.op === "logout") (await cookies()).delete("cd_session");
      return response(out);
    }
    return response({}, 404);
  } catch (err) {
    if (path.includes("/callback/") && base)
      return NextResponse.redirect(base + "/hq?error=auth");
    const status =
      err instanceof HttpError
        ? err.status
        : err instanceof SyntaxError ||
            (err instanceof Error && err.name === "ZodError")
          ? 400
          : 503;
    return response(
      { error: status === 503 ? "Service unavailable" : "Request rejected" },
      status,
    );
  }
}
export { handle as GET, handle as POST };
