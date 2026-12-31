import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const base = process.env.TEST_URL || "http://localhost:3000";
async function run() {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 850 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(9000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const text = (s: string) => page.getByText(s, { exact: true }).first();
    const btn = (s: string) =>
      page.getByRole("button", { name: s, exact: true }).first();
    async function view(url: string) {
      console.log(url);
      await page.goto(base + url, { waitUntil: "domcontentloaded" });
      await page.locator("footer").waitFor();
      await page.locator("main").locator("h1,h2,.game").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      assert(overflow <= 1, "overflow " + url + " " + overflow);
    }
    await view("/missions?mode=0");
    await page.getByRole("link", { name: "Back to home", exact: true }).click();
    await page.waitForURL(base + "/");
    await page.locator(".sky").waitFor();
    await view("/");
    assert.equal(
      await page
        .locator(".sky")
        .evaluate((el) => getComputedStyle(el).animationName),
      "none",
    );
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("searchbox").fill("phishng");
    await dialog.getByRole("link").first().waitFor();
    await dialog.getByRole("searchbox").fill("ওটিপি");
    await dialog.getByRole("link").first().waitFor();
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await text("Start Investigating").click();
    await page.waitForURL("**/missions/case-01");
    await btn("Open case file").click();
    await btn("Message details").click();
    await page
      .getByText(/second delivery fee/)
      .first()
      .click();
    await btn("High risk").click();
    await page.locator(".board summary").click();
    await page.locator(".board .chip").nth(0).click();
    await page.locator(".board .chip").nth(1).click();
    await page.locator("textarea").fill("discard my test notes");
    await page.locator(".mission-exit a").click();
    await page
      .locator(".signal")
      .filter({ hasText: "Continue investigation" })
      .click();
    await btn("Continue investigation →").click();
    await page.locator(".sim").waitFor();
    assert.equal(await page.locator(".compare>div").count(), 2);
    assert.equal(await page.locator("textarea").inputValue(), "");
    assert.equal(await btn("High risk").getAttribute("aria-pressed"), "true");
    await btn("Check the original order directly").click();
    await btn("Submit verdict").click();
    await page.getByText(/Verdict confirmed/).waitFor();
    await btn("Replay").click();
    await btn("Hint").click();
    await view("/hq");
    assert.match(await page.locator("main").innerText(), /50/);
    await view("/academy/lesson-01");
    await btn("Save").click();
    await btn("Saved").waitFor();
    await btn("One long shared phrase").click();
    await page.getByText(/Review ·/).waitFor();
    await btn("Unique secrets").click();
    await page.getByText(/Correct ·/).waitFor();
    await view("/hq");
    await text("Unique passwords").waitFor();
    await view("/library");
    await page.getByRole("searchbox").fill("loan");
    await page.locator("summary").first().click();
    await text("Safe response").waitFor();
    await view("/missions?bd=1");
    await page.waitForFunction(
      () => document.querySelectorAll("main .line").length === 7,
    );
    await btn("Advanced").click();
    assert.equal(await page.locator("main .line").count(), 2);
    await view("/missions/case-19");
    await btn("Open case file").click();
    await page.locator(".option").first().click();
    await btn("Ask for details").click();
    await page.getByText(/no time to explain/).waitFor();
    await view("/missions/case-31");
    await btn("Open case file").click();
    await page
      .getByText(/new forwarding rule/)
      .first()
      .click();
    await page
      .getByText(/Device audit/)
      .first()
      .click();
    await btn("High risk").click();
    await btn("Remove the rule and revoke sessions").click();
    await btn("Submit verdict").click();
    await btn("Next stage →").click();
    await page.getByText(/owner cannot sign/).waitFor();
    await view("/daily");
    await page.getByRole("checkbox").check();
    await btn("Open case file").click();
    await page.getByText(/1[12][0-9] s/).waitFor();
    for (let i = 0; i < 9; i++) {
      await view("/labs/" + i);
      const lab = page.locator(".lab");
      if (await lab.getByRole("checkbox").count())
        await lab.getByRole("checkbox").first().check();
      else await lab.getByRole("button").nth(1).click();
    }
    await view("/leaderboard");
    await btn("All time").click();
    await view("/admin");
    await text("Administrator access required").waitFor();
    const api = page.request;
    assert.equal((await api.get(base + "/api/admin")).status(), 403);
    assert.equal(
      (
        await api.post(base + "/api/action", { data: { op: "logout" } })
      ).status(),
      403,
    );
    assert.equal(
      (
        await api.post(base + "/api/action", {
          headers: { Origin: base, "X-Detective": "1" },
          data: {
            op: "start",
            id: "case-01",
            daily: false,
            timed: false,
            xp: 500,
          },
        })
      ).status(),
      400,
    );
    await page.setViewportSize({ width: 375, height: 812 });
    await view("/");
    await btn("বাংলা").click();
    await text("তদন্ত শুরু করুন").waitFor();
    await btn("মেনু").click();
    await page.locator(".flyout a").nth(1).click();
    await page.waitForURL("**/missions");
    await page.locator("main h1").getByText("মিশন").waitFor();
    for (const url of [
      "/",
      "/missions",
      "/academy",
      "/academy/lesson-01",
      "/library",
      "/library/scam-00",
      "/labs",
      "/labs/0",
      "/daily",
      "/leaderboard",
      "/resources",
      "/hq",
      "/suggest",
      "/missions/case-07",
    ])
      await view(url);
    await btn("নথি খুলুন").click();
    await page.locator(".sim").waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "bn");
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
      0,
    );
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const exit = page.getByRole("link", { name: "হোমে ফিরুন", exact: true });
    const box = await exit.boundingBox();
    assert(box && box.y >= 0 && box.y + box.height <= 812);
    await exit.click();
    await page.waitForURL(base + "/");
    await text("তদন্ত শুরু করুন").waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "Navigation, keyboard search, mobile Bengali, replay, progression, lessons, library, branches, daily, labs, CSRF and guest boundaries passed.",
    );
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
