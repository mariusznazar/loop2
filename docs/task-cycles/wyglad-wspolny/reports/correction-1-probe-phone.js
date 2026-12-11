async (page) => {
  const out = {};
  const read = () => page.evaluate(() => { const a = document.activeElement; const cs = getComputedStyle(a); return { tag: a.tagName, cls: a.className.toString().slice(0, 40), fv: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` }; });
  const closes = () => page.evaluate(() => [...document.querySelectorAll("button.close")].filter(b => b.getBoundingClientRect().width > 0).map(b => { const r = b.getBoundingClientRect(); return { label: b.getAttribute("aria-label"), w: r.width, h: r.height, host: b.closest(".end-window") ? "end-window" : b.closest(".hint") ? "hint" : "other" }; }));
  out.runUrl = page.url();
  out.endWindowCloses = await closes();
  await page.evaluate(() => { location.hash = "#/mapy"; });
  await page.waitForTimeout(500);
  await page.reload();
  await page.waitForTimeout(1000);
  out.afterReloadAtMapy = await read();
  await page.evaluate(() => { location.hash = "#/postac/1"; });
  await page.waitForTimeout(500);
  out.hashChangeToPostac = await read();
  await page.keyboard.press("Tab");
  out.afterTab = await read();
  await page.evaluate(() => { location.hash = "#/mapy"; });
  await page.waitForTimeout(400);
  await page.locator(".maps-screen").getByText("Skraj lasu").first().tap().catch(e => out.tapErr = String(e).slice(0, 80));
  await page.waitForTimeout(500);
  out.mapsHintCloses = await closes();
  return out;
}
