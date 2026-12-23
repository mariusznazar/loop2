async (page) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const row = page.locator(".drawing-row", { has: page.locator("h4", { hasText: "ruch próbny" }) });
  const out = {};
  for (let n = 0; n < 2; n++) {
    await row.nth(n).scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
    out[n] = await row.nth(n).evaluate(async (r) => {
      const [a, b] = r.querySelectorAll("canvas"); const seen = []; const ids = new Map(); const t0 = performance.now(); let last = null, sync = true;
      const ids2 = new Map();
      while (performance.now() - t0 < 9000) {
        await new Promise((f) => requestAnimationFrame(f));
        const u = a.toDataURL(), v = b.toDataURL();
        if (!ids.has(u)) ids.set(u, ids.size); if (!ids2.has(v)) ids2.set(v, ids2.size);
        if (ids.get(u) !== ids2.get(v)) sync = false;
        if (u !== last) { seen.push([ids.get(u), Math.round(performance.now() - t0)]); last = u; }
      }
      return { distinct: ids.size, sync, seen: seen.map((s) => s.join("@")).join(" ") };
    });
  }
  return out;
}
