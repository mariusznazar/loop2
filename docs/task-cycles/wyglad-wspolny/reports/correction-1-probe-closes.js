async (page) => {
  const out = {};
  const size = (sel) => page.evaluate((sel) => [...document.querySelectorAll(sel)].filter(e => e.getBoundingClientRect().width > 0).map(e => { const r = e.getBoundingClientRect(); return { cls: e.className, label: e.getAttribute("aria-label"), w: r.width, h: r.height }; }), sel);
  await page.evaluate(() => { location.hash = "#/mapy"; });
  await page.waitForTimeout(500);
  await page.getByText("Skraj lasu").first().click();
  await page.waitForTimeout(400);
  out.hints = await size("button.close");
  await page.getByRole("button", { name: /^Wejdź/ }).first().click();
  await page.waitForTimeout(800);
  out.runScreenCloses = await size("button.close");
  await page.getByRole("button", { name: "Zakończ", exact: true }).first().click();
  await page.waitForTimeout(500);
  const confirm = page.getByRole("button", { name: /Zakończ|Tak/ });
  out.afterEnd = await page.evaluate(() => document.body.innerText.slice(0, 400));
  out.endCloses = await size("button.close");
  return out;
}
