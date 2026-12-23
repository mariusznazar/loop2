async (page) => {
  const out = { console: [], shots: {}, bad: [] };
  page.on("console", (m) => out.console.push(m.type() + ": " + m.text()));
  page.on("pageerror", (e) => out.console.push("pageerror: " + e.message));
  page.on("response", (r) => { if (r.status() >= 400) out.bad.push(r.status() + " " + r.url()); });
  page.on("requestfailed", (r) => out.bad.push("failed " + r.url()));
  const url = page.url();
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.clock.install({ time: 1000000 });
  await page.goto(url);
  await page.locator("canvas").first().waitFor();
  await page.clock.pauseAt(1100000);
  await page.waitForTimeout(1500);
  out.sections = await page.evaluate(() => [...document.querySelectorAll(".drawing-group")].map((g) => ({ name: g.querySelector(".group-heading").textContent, rows: [...g.querySelectorAll(".drawing-row")].map((r) => [r.querySelector("h4")?.textContent ?? null, [...r.querySelectorAll("figure")].map((f) => f.querySelector("figcaption").textContent + ": " + [...f.querySelectorAll("canvas,.drawing-gap")].map((e) => e.tagName + e.dataset.scale + (e.textContent ? " " + e.textContent : "")).join(" | "))]) })));
  const rows = page.locator(".drawing-row", { has: page.locator("h4", { hasText: "ruch próbny" }) });
  out.count = await rows.count();
  out.renderer = await page.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); const r = gl.getParameter(i.UNMASKED_RENDERER_WEBGL); gl.getExtension("WEBGL_lose_context").loseContext(); return r; });
  const grab = (n) => rows.nth(n).evaluate((r) => [...r.querySelectorAll("canvas")].map((c) => ({ w: c.width, h: c.height, cssw: c.getBoundingClientRect().width, url: c.toDataURL() })));
  const beats = [4, 1, 1, 1, 1, 2, 1, 3, 2, 3, 3, 4, 2], B = 120, period = 28 * B + 1000;
  const dir = ".runs/executor-13";
  for (let n = 0; n < out.count; n++) {
    await rows.nth(n).scrollIntoViewIfNeeded();
    let at = 0;
    const marks = beats.map((b) => { const m = at + (b * B) / 2; at += b * B; return m; });
    marks.push(at + 900);
    for (let i = 0; i < marks.length; i++) {
      const now = await page.evaluate(() => performance.now());
      const wait = (((marks[i] - now) % period) + period) % period;
      await page.clock.runFor(Math.round(wait) || 1);
      await page.waitForTimeout(150);
      out.shots[`${n}-${i}`] = await grab(n);
      if (i === 1 || i === 5) await rows.nth(n).screenshot({ path: `${dir}/row-${n}-${i}.png` });
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (let n = 0; n < out.count; n++) {
    await rows.nth(n).scrollIntoViewIfNeeded();
    await page.clock.runFor(100);
    await page.waitForTimeout(300);
    const a = await grab(n);
    await page.clock.runFor(1777);
    await page.waitForTimeout(300);
    const b = await grab(n);
    out.shots[`${n}-still`] = a;
    out[`stillSame${n}`] = a.every((c, i) => c.url === b[i].url);
    await rows.nth(n).screenshot({ path: `${dir}/row-${n}-still.png` });
  }
  await page.clock.resume();
  return out;
}
