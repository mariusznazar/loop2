async (page) => {
  const read = () => page.evaluate(() => {
    const CONTROLS = 'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])';
    const label = (el) => (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 28);
    const screen = [...document.querySelectorAll(".screen")].find((s) => s.checkVisibility());
    if (!screen) return null;
    const frames = [...screen.querySelectorAll(".hint-place > .hint")].filter((f) => f.checkVisibility());
    const boxes = frames.map((f) => f.getBoundingClientRect());
    const depth = (el) => { const r = el.getBoundingClientRect(); return Math.max(0, ...boxes.map((b) => (r.right < b.left || r.left > b.right || r.height === 0 ? 0 : Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top)))); };
    const before = (el) => frames.some((f) => (f.parentElement.compareDocumentPosition(el) & 2) !== 0);
    const windowOpen = screen.querySelector(".rule-panel");
    const inert = [...screen.querySelectorAll("[inert]")];
    const controls = [...screen.querySelectorAll(CONTROLS)].filter((el) => !el.closest(".hint-place") && !(windowOpen && windowOpen.contains(el)) && el.checkVisibility());
    return {
      frames: frames.map((f) => f.querySelector(".hint-text").textContent.slice(0, 18)),
      explanation: !!screen.querySelector(".body-explanation"),
      windowOpen: !!windowOpen,
      inertUncovered: inert.filter((el) => depth(el) === 0 && !(windowOpen && el.closest(".rule-list"))).map(label),
      inertShallow: inert.filter((el) => depth(el) > 0 && depth(el) < 3).map((el) => `${label(el)} ${depth(el).toFixed(1)}`),
      inertCovered: inert.filter((el) => depth(el) >= 3).map(label),
      inertBeforeAStack: inert.filter(before).map(label),
      coveredButInReach: controls.filter((el) => depth(el) > 0 && !el.closest("[inert]")).map((el) => `${label(el)} ${depth(el).toFixed(1)}`),
      closeOutOfReach: frames.filter((f) => f.querySelector("button").closest("[inert]")).length,
    };
  });
  const seen = new Map();
  const started = Date.now();
  let clickedExplanation = 0;
  while (Date.now() - started < 45000) {
    await page.waitForTimeout(400);
    const now = await read();
    if (now === null) continue;
    const key = JSON.stringify([now.frames, now.explanation, now.windowOpen, now.inertUncovered, now.inertShallow, now.coveredButInReach, now.closeOutOfReach]);
    const minute = await page.evaluate(() => document.body.innerText.match(/Minuta \d+/)?.[0] ?? "");
    if (!seen.has(key)) seen.set(key, { minute, ...now });
    if (now.frames.some((t) => t.startsWith("Postać marznie")) && clickedExplanation < 2) {
      const cell = page.getByRole("button", { name: clickedExplanation === 0 ? /^Temperatura/ : /^Zdrowie/ }).first();
      if ((await cell.evaluate((e) => !e.closest("[inert]")))) { await cell.click(); clickedExplanation += 1; await page.waitForTimeout(400); const after = await read(); seen.set("explanation" + clickedExplanation, { minute, ...after }); }
    }
    const band = page.locator(".discovery-band");
    if ((await band.count()) > 0 && (await band.first().isVisible())) {
      await page.waitForTimeout(500);
      const at = await read();
      const k = "band" + JSON.stringify(at.frames) + JSON.stringify(at.coveredButInReach);
      if (!seen.has(k)) seen.set(k, { minute, band: true, ...at });
      const add = page.getByRole("button", { name: "Dodaj regułę z tym" }).first();
      if ((await add.count()) > 0 && (await add.evaluate((e) => !e.disabled && !e.closest("[inert]")))) { await add.click(); await page.waitForTimeout(500); seen.set("added" + minute, { minute, afterAdd: true, ...(await read()) }); }
      const go = page.getByRole("button", { name: "Wznów" }).last();
      if ((await go.count()) > 0) await go.click({ timeout: 2000 }).catch(() => {});
    } else {
      const go = page.getByRole("button", { name: "Wznów" }).first();
      if ((await go.count()) > 0 && (await go.isVisible())) await go.click({ timeout: 2000 }).catch(() => {});
    }
  }
  return [...seen.values()];
}
