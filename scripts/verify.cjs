const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.URL || "http://127.0.0.1:3124";
const fs = require("node:fs");
const { evidence } = require("../src/data/evidence.ts");
const { chapters } = require("../src/data/nusantara.ts");
assert.deepEqual(
  Object.keys(evidence).sort(),
  chapters.map((c) => c.slug).sort(),
);
for (const chapter of chapters) {
  const group = evidence[chapter.slug];
  assert.equal(group.length, 5);
  assert.equal(new Set(group.map((r) => r.detail)).size, 5);
  for (const { url, label, detail } of group) {
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(label && detail);
  }
}
fs.mkdirSync(".cache", { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ["--disable-gpu"] });
  try {
    const p = await b.newPage({
      reducedMotion: process.env.MOTION || "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (m) => {
      if (m.type() === "error" || /hydration|did not match/i.test(m.text()))
        errors.push(m.text());
    });
    p.setDefaultTimeout(10000);
    p.setDefaultNavigationTimeout(30000);
    const click = (sel) => p.locator(sel).first().click();
    const check = async (w) => {
      await p.evaluate(() => document.fonts.ready);
      const width = await p.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert.equal(width, w, p.url() + " overflow at " + w);
    };
    for (const [width, height] of [
      [360, 800],
      [390, 844],
      [621, 920],
      [768, 1024],
      [900, 800],
      [1024, 768],
      [1280, 800],
      [1440, 900],
      [844, 390],
    ]) {
      await p.setViewportSize({ width, height });
      await p.goto(url);
      await p.waitForSelector(".pin");
      await check(width);
      const collisions = await p.evaluate(() => {
        const map = document.querySelector(".plate").getBoundingClientRect();
        const tags = Array.from(
          document.querySelectorAll(".tag,.pin .dot"),
          (el) => ({
            name: el.textContent || el.parentElement.dataset.label,
            rect: el.getBoundingClientRect(),
          }),
        );
        return tags.flatMap(({ name, rect: r }, i) => {
          const issues = [];
          if (
            r.left < map.left ||
            r.right > map.right ||
            r.top < map.top ||
            r.bottom > map.bottom
          )
            issues.push(name + " clipped");
          for (const { name: other, rect: s } of tags.slice(i + 1)) {
            if (
              s.left < r.right &&
              r.left < s.right &&
              r.top < s.bottom &&
              s.top < r.bottom
            )
              issues.push(name + " overlaps " + other);
          }
          return issues;
        });
      });
      assert.deepEqual(
        collisions,
        [],
        "Map labels at " + width + "px: " + collisions.join(", "),
      );
      if ([360, 768, 1280].includes(width))
        await p.screenshot({ path: ".cache/map" + width + ".png" });
      await p.waitForTimeout(250);
      assert.equal(await p.locator(".spine").count(), 17);
      await click('[aria-label="Kisi"]');
      await p.selectOption("select", "Bali–Nusa Tenggara");
      await p.waitForSelector(".card:nth-child(3)");
      assert.equal(await p.locator(".card").count(), 3);
      await p.locator(".tabs button").nth(1).click();
      await p.waitForSelector(".card", { state: "detached" });
      await check(width);
      await click('[aria-label="Reset filter"]');
      await p.waitForSelector(".card");
      await p.goto(url + "/bab/sriwijaya");
      await check(width);
      if ([360, 1280].includes(width))
        await p.screenshot({ path: ".cache/bab" + width + ".png" });
      await p.goto(url + "/linimasa");
      await check(width);
      assert.equal(await p.locator(".events article").count(), 17);
      console.log(width, "OK");
    }
    await p.setViewportSize({ width: 360, height: 800 });
    await p.goto(url);
    await p.waitForTimeout(350);
    await p.locator(".archiveShelf").focus();
    await p.keyboard.press("ArrowLeft");
    assert.equal(
      await p.locator(".jacket").getAttribute("data-slug"),
      "kediri",
    );
    await click('[aria-label="Jilid berikutnya"]');
    assert.equal(
      await p.locator(".jacket a").getAttribute("href"),
      "/bab/majapahit",
    );
    await click('[aria-label="Daftar"]');
    await p.waitForSelector(".rows");
    await click('[aria-label="Kisi"]');
    const urls = await p
      .locator(".card>a:first-child")
      .evaluateAll((links) => links.map((l) => l.href));
    assert.equal(urls.length, 18);
    for (const [region, slug, label] of [
      ["Kalimantan", "yupa-kutai", "Kutai"],
      ["Bali–Nusa Tenggara", "prasasti-blanjong", "Blanjong"],
      ["Bali–Nusa Tenggara", "tambora", "Tambora"],
      ["Papua", "koreri-biak", "Koreri"],
    ]) {
      await click('[data-label="' + label + '"] .tag');
      assert.equal(
        await p.locator(".preview a").getAttribute("href"),
        "/bab/" + slug,
      );
      await click(".preview button");
      await p.selectOption("select", region);
      assert.equal(
        await p.locator('.card a[href="/bab/' + slug + '"]').count(),
        1,
      );
      await click('[aria-label="Reset filter"]');
    }
    for (const [name, slug] of [
      ["Palembang", "palembang-1947"],
      ["17 Mei", "hulu-sungai-1949"],
      ["Kediri", "kediri"],
      ["Surabaya", "surabaya-1945"],
      ["Proklamasi", "proklamasi-1945"],
      ["KMB", "kedaulatan-1949"],
      ["Margarana", "margarana"],
      ["PDRI", "pdri"],
    ]) {
      await p
        .getByRole("button", { name: new RegExp(name) })
        .first()
        .click();
      if (await p.locator(".choices").count())
        await p.locator(".choices").getByText(name, { exact: true }).click();
      assert.equal(
        await p.locator(".preview a").getAttribute("href"),
        "/bab/" + slug,
      );
      await click(".preview button");
    }
    for (let i = 1; i <= 5; i++) {
      await p.locator(".tabs button").nth(i).click();
      assert.equal(await p.locator(".card").count(), [18, 1, 6, 3, 3, 9][i]);
    }
    await click('[aria-label="Reset filter"]');
    await click('[aria-label="Perbesar"]');
    await click('[aria-label="Perkecil"]');
    await click('[aria-label="Layar penuh"]');
    await click('[aria-label="Tutup layar penuh"]');
    await click('[aria-label="Reset filter"]');
    await p.locator("input[type=range]").first().press("ArrowRight");
    assert.equal(
      await p
        .locator("input[type=range]")
        .first()
        .getAttribute("aria-valuetext"),
      "69.999 SM",
    );
    assert.equal(await p.locator(".card").count(), 18);
    await click('[aria-label="Reset filter"]');
    await click(".maros .tag");
    await click(".preview a");
    await p.waitForURL(urls[0]);
    for (const link of urls) {
      await p.goto(link);
      await p.waitForTimeout(250);
      await click('[aria-label="Putar"]');
      await click('[aria-label="Jeda"]');
      const checkMap = async () => {
        const metrics = await p.evaluate(() => {
          const outside = [...document.querySelectorAll(".landmark")]
            .filter((g) => {
              const { x, y, width, height } = g.getBBox();
              return x < 0 || y < 0 || x + width > 480 || y + height > 320;
            })
            .map((g) => g.textContent);
          return {
            outside,
            height: document.querySelector(".chronicle").offsetHeight,
          };
        });
        assert.deepEqual(metrics.outside, [], link);
        return metrics.height;
      };
      const checkIllustration = async (j) => {
        const slug = link.split("/").pop();
        const source = p.locator(".textBlock:not(.reserve) .citation a");
        const expected = evidence[slug][j];
        await p.waitForFunction(
          (detail) =>
            document.querySelector(".textBlock:not(.reserve) .citation a")
              ?.title === detail,
          expected.detail,
        );
        assert.equal(await source.getAttribute("href"), expected.url);
        await p.waitForFunction(
          (file) => {
            const art = document.querySelector(".lens img");
            return art?.src.endsWith(file) && art.naturalWidth > 0;
          },
          "/" + slug + "-" + j + ".webp",
        );
      };
      await checkIllustration(0);
      await click(".hotspot");
      assert.equal(
        await p.locator(".hotspot").getAttribute("aria-pressed"),
        "true",
      );
      await click(".focusNote");

      const stable = await checkMap();
      for (let j = 1; j <= 4; j++) {
        await click(".story button:last-child");
        assert.equal(
          await p
            .locator(".chronology button")
            .nth(j)
            .getAttribute("aria-current"),
          "step",
        );
        await check(360);
        await checkIllustration(j);
        assert.equal(await checkMap(), stable, link + " step " + j);
      }
      await click('[aria-label="Reset"]');
      assert.equal(
        await p
          .locator(".chronology button")
          .first()
          .getAttribute("aria-current"),
        "step",
      );
      await click(".modes > div:first-child button:nth-child(2)");
      for (let j = 0; j < 5; j++) {
        await p.locator(".chronology button").nth(j).click();
        await p.waitForSelector(".landmark");
        const marks = await p.locator(".landmark").allTextContents();
        if (link.endsWith("/margarana")) {
          assert.equal(marks.length, 1);
          assert.ok(marks[0].startsWith(j < 3 ? "Bali" : "Marga"));
        }
        if (link.endsWith("/prasasti-blanjong"))
          assert.match(marks.join(" "), /914 M/);
        if (link.endsWith("/lukisan-gua"))
          assert.ok(marks.includes("Muna≥67.800 th"));
        assert.equal(await checkMap(), stable, link + " map step " + j);
      }
      console.log(link, "OK");
    }
    await click(".detail .neighbors a");
    await p.waitForURL(urls.at(-2));
    await p.keyboard.press("Control+k");
    await p.fill('input[type="search"]', "Ternate");
    assert.equal(await p.locator(".hit").count(), 1);
    await click(".hit");
    await p.waitForURL(url + "/bab/ternate-tidore");
    for (const name of ["majapahit", "surabaya-1945"]) {
      await p.goto(url + "/bab/" + name);
      await click(".optionalScene");
      await p.waitForSelector(".cinema span");
      if (await p.locator('[aria-label="Putar"]').count())
        await click('[aria-label="Putar"]');
      await p.waitForTimeout(500);
      await click('[aria-label="Jeda"]');
      await click('[aria-label="Putar kamera ke kanan"]');
      await check(360);
      await p.screenshot({ path: ".cache/scene-" + name + ".png" });
      await click(".modes > div:first-child button:nth-child(2)");
      await p.waitForSelector(".stage .chartPlate");
    }
    await p.goto(url + "/linimasa");
    for (const [slug, n] of [
      ["majapahit", 7],
      ["kediri", 5],
      ["sriwijaya", 5],
    ]) {
      await click('.filters a[href="?kerajaan=' + slug + '"]');
      await p.waitForURL("**/linimasa?kerajaan=" + slug);
      await p.waitForSelector(".thesis a");
      assert.equal(await p.locator(".events article").count(), n);
    }
    assert.deepEqual(errors, []);
    console.log("All checks passed");
  } finally {
    await b.close();
  }
})();
