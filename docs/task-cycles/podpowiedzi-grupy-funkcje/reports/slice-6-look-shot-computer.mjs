async (page) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.reload();
  await page.waitForTimeout(1500);
  const understood = page.getByRole("button", { name: "Rozumiem" });
  if (await understood.count()) await understood.first().click();
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("button", { name: "Wznów" }).first().click();
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollTo(0, 0));
  const info = await page.evaluate(() => { const s = document.querySelector(".scene").getBoundingClientRect(); return { width: s.width, height: s.height, viewport: [innerWidth, innerHeight], canvas: document.querySelector(".scene canvas") !== null, still: document.querySelector(".scene .scene-still") !== null }; });
  await page.locator(".scene").screenshot({ path: "the screenshot of the forest map in clear weather on a computer (not kept in the record)" });
  return info;
}
