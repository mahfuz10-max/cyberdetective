import test from "node:test";
import assert from "node:assert/strict";
import { guestPreviewOrigin } from "../lib/preview";

test("only an isolated Cloud guest preview opts into framing", () => {
  const keys = [
    "APP_URL",
    "GITHUB_ID",
    "GITHUB_SECRET",
    "MONGODB_URI",
    "VERCEL",
    "AUTH_SECRET",
  ];
  const saved = process.env;
  try {
    process.env = { NODE_ENV: "test" };
    assert.equal(guestPreviewOrigin(), undefined);
    process.env.CODEX_PREVIEW_HOST = "preview.example";
    assert.equal(guestPreviewOrigin(), undefined);
    const host = "demo--3000--preview.chatgpt.site";
    process.env.CODEX_PREVIEW_HOST = host;
    assert.equal(guestPreviewOrigin(), "https://" + host);
    for (const key of keys) {
      process.env[key] = "configured";
      assert.equal(guestPreviewOrigin(), undefined, key);
      delete process.env[key];
    }
  } finally {
    process.env = saved;
  }
});
