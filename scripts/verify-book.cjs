const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.URL || "http://127.0.0.1:3133";
require("node:fs").mkdirSync(".cache", { recursive: true });
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 240));
    });
    p.setDefaultTimeout(10000);
    await p.goto(url);
    const icons = await p
      .locator('link[rel*="icon"]')
      .evaluateAll((links) => links.map((link) => link.href));
    assert(icons.some((link) => link.includes("apple-touch-icon.png")));
    assert(icons.some((link) => link.includes("favicon.ico")));
    for (const icon of icons) assert((await p.request.get(icon)).ok());
    const manifest = await (
      await p.request.get(url + "/manifest.webmanifest")
    ).json();
    for (const icon of manifest.icons)
      assert((await p.request.get(url + icon.src)).ok());
    const animate = (sel, t) =>
      p.locator(sel).evaluate(
        (el, t) =>
          el.getAnimations({ subtree: true }).forEach((a) => {
            if (t) {
              a.pause();
              a.currentTime = t;
            } else a.play();
          }),
        t,
      );
    for (const width of [360, 1280]) {
      await p.setViewportSize({ width, height: 830 });
      await p.goto(url);
      await p.waitForTimeout(450);
      await p.locator('nav a[href="/#katalog"]').click();
      await p.waitForTimeout(700);
      await p.locator(".archiveShelf").focus();
      await p.keyboard.press("ArrowLeft");
      await p.waitForTimeout(500);
      await p.locator(width === 360 ? ".jacket a" : ".shelfInfo h3 a").click();
      await animate(".bindingScene", 640);
      await p.waitForURL("**/bab/kediri");
      await p.screenshot({ path: ".cache/open" + width + ".png" });
      await animate(".bindingScene", 925);
      await p.screenshot({ path: ".cache/spread" + width + ".png" });
      await animate(".bindingScene");
      await p.waitForSelector(".bindingScene", { state: "detached" });
      const height = await p
        .locator(".chronicle")
        .evaluate((el) => el.offsetHeight);
      for (const index of [1, 0, 3]) {
        await p.locator(".chronology button").nth(index).click();
        await animate(".turnScene", 180);
        assert.equal(
          await p.locator(".reverseTurn").count(),
          index === 0 ? 1 : 0,
        );
        assert.equal(
          await p.locator(".chronicle").evaluate((el) => el.offsetHeight),
          height,
        );
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
        if (index === 1)
          await p
            .locator(".viewport")
            .screenshot({ path: ".cache/turn" + width + ".png" });
        await animate(".turnScene");
        await p.waitForSelector(".turnScene", { state: "detached" });
      }
      await p.getByText("Peta & Alur", { exact: true }).click();
      await p.locator(".chronology button").nth(1).click();
      await p.waitForSelector(".reverseTurn");
      await p.locator(".chronology button").last().click();
      await p.waitForSelector(".turnScene", { state: "detached" });
      await p.goBack();
      await p.waitForSelector(".archiveShelf");
      assert.equal(await p.locator(".bindingScene").count(), 0);
      console.log(width, "OK");
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.reload();
    await p.waitForTimeout(500);
    await p.locator(".jacket a").click();
    await p.waitForURL("**/bab/majapahit");
    await p.locator(".chronology button").nth(2).click();
    assert.equal(await p.locator(".bindingScene,.turnScene").count(), 0);
    assert.deepEqual(errors, []);
    console.log("Book and icon checks passed");
  } finally {
    await b.close();
  }
})();
