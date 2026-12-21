const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const fs = require("node:fs");
const { facsimiles } = require("../src/data/facsimiles.ts");
const { chapters } = require("../src/data/nusantara.ts");
const base = process.env.URL || "http://127.0.0.1:3138";
async function main() {
  assert.deepEqual(
    Object.keys(facsimiles).sort(),
    chapters.map((c) => c.slug).sort(),
  );
  const sheets = Object.values(facsimiles).flatMap((e) => e.pages);
  assert.equal(new Set(sheets.map((p) => p.src)).size, sheets.length);
  for (const page of sheets) {
    assert.ok(fs.existsSync("public" + page.src));
    assert.ok(page.alt && page.translation && page.excerpt);
    assert.equal(new URL(page.source).protocol, "https:");
  }
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(9000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (m) => {
      if (m.type() === "error" || /hydration/i.test(m.text()))
        errors.push(m.text());
    });
    const fits = async () =>
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        p.viewportSize().width,
        p.url(),
      );
    for (const width of [1440, 1280, 768, 390, 360]) {
      await p.setViewportSize({ width, height: 820 });
      await p.goto(base + "/koleksi");
      await p.evaluate(() => document.fonts.ready);
      await fits();
      const cards = p.locator("main a[href$='#faksimile']");
      assert.equal(await cards.count(), 18);
      await cards.last().scrollIntoViewIfNeeded();
      await p.waitForFunction(
        () => document.querySelector("main a:last-child img")?.naturalWidth > 0,
      );
      await cards.last().click();
      await p.waitForURL("**/bab/kedaulatan-1949#faksimile");
      await p.waitForFunction(() => {
        const r = document.querySelector("#faksimile")?.getBoundingClientRect();
        return r && r.top < innerHeight && r.bottom > 0;
      });
      await fits();
    }
    for (const { slug } of chapters) {
      const entry = facsimiles[slug];
      await p.goto(base + "/bab/" + slug + "#faksimile");
      const folio = p.locator("#faksimile");
      assert.equal(await folio.locator("h2").textContent(), entry.name);
      for (const [i, item] of entry.pages.entries()) {
        if (entry.pages.length > 1)
          await folio.locator(".folioCopy .folioSwitch button").nth(i).click();
        await folio.scrollIntoViewIfNeeded();
        await p.waitForFunction((src) => {
          const img = document.querySelector(".folioImage img");
          return img?.naturalWidth && img.getAttribute("src") === src;
        }, item.src);
        assert.equal(
          await folio.locator("blockquote").textContent(),
          item.excerpt,
        );
        assert.equal(
          await folio.locator(".folioRefs a").first().getAttribute("href"),
          item.source,
        );
        await fits();
        await folio.locator(".folioImage").click();
        const dialog = p.locator(".folioModal[open]");
        await dialog.locator('[aria-label="Perbesar lembar"]').click();
        await p.waitForFunction(
          () =>
            document.querySelector(".folioScroll").scrollWidth >
            document.querySelector(".folioScroll").clientWidth,
        );
        await fits();
        await p.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
      }
    }
    assert.deepEqual(errors, []);
    console.log(
      chapters.length + " chapters / " + sheets.length + " sheets checked",
    );
  } finally {
    await browser.close();
  }
}
main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
