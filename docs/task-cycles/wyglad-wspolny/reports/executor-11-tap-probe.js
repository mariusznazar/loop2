async (page) => {
  const panel = page.locator(".programs-screen .program-panel");
  const header = panel.locator(".rule-list-header").first();
  const state = () =>
    page.evaluate(() => ({
      windows: document.querySelectorAll(".programs-screen .rule-panel").length,
      open: document.querySelector(".programs-screen .rule-list-header .collapser").getAttribute("aria-expanded"),
      log: window.tapLog,
    }));
  const reset = async () => {
    const x = page.locator(".programs-screen .rule-panel").getByRole("button", { name: "Zamknij", exact: false });
    if (await x.count()) await x.first().tap();
    const collapser = header.locator(".collapser");
    if ((await collapser.getAttribute("aria-expanded")) === "false") await collapser.tap();
    await header.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.evaluate(() => { window.tapLog = null; });
  };
  await page.evaluate(() => {
    document.addEventListener("click", (event) => {
      const r = document.querySelector(".programs-screen .rule-list-header").getBoundingClientRect();
      window.tapLog ??= [String(event.target.className.baseVal ?? event.target.className), Math.round(event.clientX - r.left), Math.round(event.clientY - r.top)];
    }, true);
  });
  const out = {};
  for (const [dx, dy] of [[26, 26], [8, 26], [4, 26], [26, 8], [26, 4], [26, 45], [26, 49], [45, 26], [49, 26], [5, 5], [47, 47], [52, 26], [200, 26]]) {
    await reset();
    const box = await header.boundingBox();
    await page.touchscreen.tap(box.x + dx, box.y + dy);
    out[`${dx},${dy}`] = await state();
  }
  await reset();
  return out;
}
