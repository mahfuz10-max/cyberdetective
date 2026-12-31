// Run only against the isolated local MongoDB fixture described in docs/testing.md.
import { chromium } from "playwright";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { sign } from "../lib/auth";
import { close, put, read, list } from "../lib/db";
const base = "http://localhost:3200";
async function run() {
  assert.equal(process.env.APP_URL, base);
  assert.equal(process.env.GITHUB_ID, "offline-fixture");
  assert(process.env.MONGODB_URI?.startsWith("mongodb://127.0.0.1:"));
  assert(process.env.MONGODB_DB?.endsWith("_test"));
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  const headers = {
    Origin: base,
    "Content-Type": "application/json",
    "X-Detective": "1",
  };
  try {
    const page = await browser.newPage();
    const req = page.request;
    const begin = await req.get(base + "/api/auth/github", { maxRedirects: 0 });
    assert.equal(begin.status(), 307);
    const location = new URL(begin.headers().location);
    assert.equal(location.origin, "https://github.com");
    assert.equal(location.searchParams.get("code_challenge_method"), "S256");
    const invalid = await req.get(
      base + "/api/auth/callback/github?state=wrong",
      { maxRedirects: 0 },
    );
    assert.match(invalid.headers().location, /error=auth/);
    for (const admin of [false, true]) {
      const id = admin ? "gh-700002" : "gh-700001";
      await put("Users", {
        id,
        admin,
        name: admin ? "Local admin" : "Local member",
        active: true,
        version: 11,
      });
      const jwt = await sign({ id, v: 11 }, 120, "cd_session");
      await page
        .context()
        .addCookies([
          { name: "cd_session", value: jwt, httpOnly: true, url: base },
        ]);
      await page.goto(base + "/hq");
      await page
        .getByRole("heading", { name: admin ? "Local admin" : "Local member" })
        .waitFor();
      assert.equal(
        (await req.get(base + "/api/admin")).status(),
        admin ? 200 : 403,
      );
      if (!admin) {
        await page.goto(base + "/suggest");
        await page.getByText("Send for review").click();
        await page.getByText("Queued for review").waitFor();
        await page.goto(base + "/academy/lesson-02");
        if (!(await read("Bookmarks", id + "-lesson-02")))
          await page.getByRole("button", { name: "Save", exact: true }).click();
        await page
          .getByRole("button", { name: "Saved", exact: true })
          .waitFor();
        assert(await read("Bookmarks", id + "-lesson-02"));
      } else {
        await page.goto(base + "/admin");
        await page
          .getByRole("button", { name: "Edit", exact: true })
          .first()
          .click();
        await page
          .locator(".editor")
          .getByRole("textbox", { name: "Title", exact: true })
          .waitFor();
        await page
          .locator(".editor")
          .getByRole("textbox", { name: "id", exact: true })
          .fill("browser-draft");
        await page
          .locator(".editor")
          .getByRole("combobox", { name: "Status", exact: true })
          .selectOption("draft");
        await page.getByRole("button", { name: "Validate and save" }).click();
        await page.getByRole("status").waitFor();
        assert.equal(
          (await read("Missions", "browser-draft"))?.status,
          "draft",
        );
        await page.getByRole("button", { name: "Contributions" }).click();
        const reviewed = page.waitForResponse((r) =>
          r.url().endsWith("/api/admin"),
        );
        await page.getByRole("button", { name: "accepted" }).last().click();
        await reviewed;
        assert(
          (
            await list("Contributions", {
              userId: "gh-700001",
              status: "accepted",
            })
          ).length,
        );
        const result = await req.post(base + "/api/action", {
          headers,
          data: {
            op: "publish",
            table: "ResourceLinks",
            value: {
              id: "unlisted",
              status: "draft",
              title: "Example",
              url: "https://example.test/",
              body: "Fictional",
            },
          },
        });
        assert.equal(result.status(), 200);
        assert(
          !(await (await req.get(base + "/api/init")).text()).includes(
            "unlisted",
          ),
        );
      }
      const logout = await req.post(base + "/api/action", {
        headers,
        data: { op: "logout" },
      });
      assert.equal(logout.status(), 200);
      await page
        .context()
        .addCookies([
          { name: "cd_session", value: jwt, httpOnly: true, url: base },
        ]);
      assert.equal(
        (await (await req.get(base + "/api/init")).json()).person,
        null,
      );
    }
    console.log(
      "Local signed sessions, PKCE start, state rejection, moderation, publishing boundary and revocation passed",
    );
  } finally {
    await browser.close();
  }
}
run()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(close);
