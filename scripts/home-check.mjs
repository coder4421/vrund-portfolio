import assert from "node:assert/strict";

export async function checkHome(browser, base) {
  const page = await browser.newPage({ reducedMotion: "reduce", colorScheme: "light" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.addInitScript(() => {
    window.copies = [];
    Object.defineProperty(navigator, "clipboard", { value: {
      async writeText(text) {
        if (window.denyCopy) throw new Error("Clipboard denied");
        window.copies.push(text);
      },
    } });
  });
  const theme = page.locator("#color-theme");
  const copy = page.locator(".email-copy button");
  async function checkCopy() {
    const email = await page.locator(".contact-email").textContent();
    assert.ok((await page.locator(".contact-email").getAttribute("href")).startsWith("mailto:" + email + "?"));
    await page.evaluate(() => { window.copies.length = 0; });
    await copy.click();
    assert.deepEqual(await page.evaluate(() => window.copies), [email]);
    assert.equal(await page.locator(".email-copy [role=status]").innerText(), "Copied!");
  }

  await page.goto(base);
  await checkCopy();
  await theme.selectOption("dark");
  await page.locator(".ranking input").first().focus();
  await page.keyboard.press("ArrowRight");
  assert.ok(await page.locator("#need-result").isVisible());
  assert.ok(await page.locator("#cost-result").isHidden());
  for (const summary of await page.locator(".flow summary").all()) {
    if (!await summary.evaluate(el => el.parentElement.open)) await summary.press("Enter");
    assert.ok(await summary.evaluate(el => el.parentElement.open));
  }

  await page.locator(".featured-artifact .work-arrow").click();
  await page.waitForURL(base + "healthcare-ai-ethics/#simulator");
  await page.getByLabel("Clinical medical needs").check();
  await page.locator(".ethics-result").filter({ hasText: "Patient B is first" }).waitFor();
  assert.equal(await theme.inputValue(), "dark");
  await theme.selectOption("light");
  await page.goBack();
  await checkCopy();
  assert.equal(await theme.inputValue(), "light");
  await page.goForward();
  await page.locator("header > nav a[href$='#contact']").click();
  await page.waitForURL(base + "#contact");
  await checkCopy();
  await page.goBack();
  await page.goForward();
  await checkCopy();
  await page.goto(base + "artifact/#artifact-5", { waitUntil: "networkidle" });
  await page.locator("header .wordmark").click();
  await page.waitForURL(base);
  await checkCopy();
  await page.goto(base + "#contact");
  await page.reload();
  await checkCopy();
  await page.evaluate(() => { window.denyCopy = true; });
  await copy.click();
  assert.match(await page.locator(".email-copy [role=status]").innerText(), /manually/);
  await page.close();
  assert.deepEqual(errors, []);

  const mobile = await browser.newPage({ isMobile: true, hasTouch: true, viewport: { width: 375, height: 812 } });
  await mobile.goto(base);
  await mobile.locator(".mobile-menu summary").tap();
  await mobile.locator(".mobile-menu a[href$='#expertise']").tap();
  await mobile.waitForURL(base + "#expertise");
  await mobile.locator(".flow summary").last().tap();
  assert.ok(await mobile.locator(".flow details:last-child p").isVisible());
  await mobile.locator(".ranking label").last().tap();
  assert.ok(await mobile.locator("#need-result").isVisible());
  await mobile.close();
}
