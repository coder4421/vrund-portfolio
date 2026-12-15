import { checkHome } from "./home-check.mjs";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const load = createRequire(import.meta.url);
const { chromium } = load("playwright-core");
async function checkScenarioLink(page) {
  const link = page.getByRole("link", { name: "Start with Scenario 01", exact: true });
  assert.equal(await link.getAttribute("href"), "#s1");
  await link.scrollIntoViewIfNeeded();
  const contrast = async state => {
    const ratio = await link.evaluate(element => {
      const style = getComputedStyle(element);
      function luminance(color) {
        const [r, g, b] = color.match(/[\d.]+/g).map(Number).map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      const ink = luminance(style.color);
      const surface = luminance(style.backgroundColor);
      return Number(style.opacity) === 1 ? (Math.max(ink, surface) + 0.05) / (Math.min(ink, surface) + 0.05) : 0;
    });
    assert.ok(ratio >= 4.5, state + " contrast " + ratio);
  };
  await page.mouse.move(0, 0);
  await contrast("default");
  await link.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  assert.ok(await link.evaluate(el => el.matches(":focus-visible")));
  await contrast("focus");
  await link.blur();
  await link.hover();
  await contrast("hover");
  await page.mouse.down();
  await contrast("active");
  await page.mouse.move(0, 0);
  await page.mouse.up();
}

const browser = await chromium.launch({ channel: "chrome", args: ["--disable-gpu"], timeout: 90000 });
const reports = process.env.REPORTS || "reports";
mkdirSync(reports, { recursive: true });
const failures = [];
const paths = ["", "artifact/", "data-challenge-scenarios/", "healthcare-ai-ethics/", "experiments/", "artifact.html", "data-challenge-scenarios.html"];
try {
  for (const version of ["before", "after"]) {
    const base = `http://127.0.0.1:${version === "before" ? 8774 : 8775}/vrund-portfolio/`;
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ colorScheme, reducedMotion: "reduce" });
      page.on("pageerror", error => failures.push([page.url(), error.message]));
      for (const path of paths) {
        const name = path.replace("/", "") || "home";
        const label = `${version}-${colorScheme}-${name}`;
        console.log(label);
        const response = await page.goto(base + path, { waitUntil: "networkidle" });
        assert.equal(response.status(), 200, label);
        // The original shell only supported dark. Record its actual theme under both OS preferences.
        for (const width of path.endsWith(".html") ? [375] : [320, 375, 768, 1024, 1440, 1920]) {
          await page.setViewportSize({ width, height: 900 });
          await page.evaluate(async () => {
            document.querySelectorAll("img").forEach(image => { image.loading = "eager"; });
            await document.fonts.ready;
            await Promise.all(Array.from(document.images, image => image.decode()));
          });
          const file = `${reports}/${label}-${width}`;
          await page.screenshot({ path: file + ".png", fullPage: !path, animations: "disabled" });
          if (version === "before") continue;
          if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) failures.push([label, width, "overflow"]);
          if (path.endsWith(".html") || ![375, 1440].includes(width)) continue;
          await page.addScriptTag({ path: load.resolve("axe-core/axe.min.js") });
          const violations = await page.evaluate(async () => (await window.axe.run()).violations);
          writeFileSync(file + ".json", JSON.stringify(violations, null, 2));
          for (const v of violations) if (["critical", "serious"].includes(v.impact)) failures.push([label, width, v.id]);
        }
        if (version === "before") continue;
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), colorScheme);
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
        await page.keyboard.press("Tab");
        assert.ok(await page.locator(".site-header").evaluate(() => document.activeElement.matches(".skip-link:focus-visible")));
        await page.keyboard.press("Enter");
        await page.waitForURL(url => url.hash === "#main-content");
        if (path.startsWith("artifact")) {
          await page.locator("#deck").press("End");
          await page.locator('.kpd-dot[aria-label="Go to slide 11"][aria-current]').waitFor();
          await page.locator("#deck").press("Home");
          await page.locator('.kpd-dot[aria-label="Go to slide 1"][aria-current]').waitFor();
          assert.equal(await page.locator(".jump-nav a").count(), 5);
        }
        if (path.includes("scenarios") || path.startsWith("artifact")) {
          await checkScenarioLink(page);
          await page.getByRole("button", { name: "By Cluster" }).click();
          await page.locator('.split-state[aria-hidden="false"] [data-split="cluster"]').waitFor();
        } else if (path.includes("ethics")) {
          await page.locator("#deep-mode").check();
          assert.ok(await page.locator("#technical-title").isVisible());
          await page.getByLabel("Clinical medical needs").check();
          assert.match(await page.locator(".ethics-result").innerText(), /Patient B is first/);
          await page.locator(".ethics-pipeline summary").first().click();
        } else if (path.includes("experiments")) {
          await page.getByText("Wallet preview", { exact: true }).click();
          assert.ok(await page.locator("#wallet-demo").isVisible());
          await page.getByRole("tab", { name: "Accordion" }).click();
          await page.getByRole("button", { name: "References" }).click();
        } else {
          await page.locator(".email-copy button").click();
          await page.locator(".email-copy [role=status]:not(:empty)").waitFor();
          const theme = page.getByLabel("Color theme");
          const opposite = colorScheme === "dark" ? "light" : "dark";
          await theme.selectOption(opposite);
          await page.reload({ waitUntil: "networkidle" });
          assert.equal(await theme.inputValue(), opposite);
          await theme.selectOption("system");
        }
      }
      await page.close();
    }
  }
  await checkHome(browser, "http://127.0.0.1:8775/vrund-portfolio/");
  const deepLink = await browser.newPage({ reducedMotion: "no-preference" });
  await deepLink.goto("http://127.0.0.1:8775/vrund-portfolio/artifact/#artifact-5", { waitUntil: "networkidle" });
  await deepLink.locator('.jump-nav [href="#artifact-5"][aria-current]').waitFor();
  assert.ok(await deepLink.locator("#artifact-5").evaluate(section => {
    const top = section.getBoundingClientRect().top;
    return top >= 0 && top < innerHeight;
  }));
  await deepLink.close();
  assert.deepEqual(failures, []);
  console.log("Browser checks passed");
} finally {
  await browser.close();
}
