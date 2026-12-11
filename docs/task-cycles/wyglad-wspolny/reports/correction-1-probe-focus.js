async (page) => {
  const read = () => page.evaluate(() => {
    const a = document.activeElement;
    const cs = getComputedStyle(a);
    return { tag: a.tagName, cls: a.className.toString().slice(0, 40), fv: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
  });
  const out = {};
  await page.reload();
  await page.waitForTimeout(800);
  // old behaviour for comparison: plain focus of the host from a body with no interaction
  out.plainFocusOfHostAfterReload = await page.evaluate(() => { const h = document.querySelector(".screen:not([hidden]), [class$=screen-host]:not([hidden])"); h.focus({ preventScroll: true }); const cs = getComputedStyle(document.activeElement); return { cls: document.activeElement.className.toString(), fv: document.activeElement.matches(":focus-visible"), outline: cs.outlineStyle }; });
  await page.reload();
  await page.waitForTimeout(800);
  // keyboard: Tab to the menu link, Enter
  await page.keyboard.press("Tab");
  out.firstTab = await read();
  for (let i = 0; i < 12; i++) {
    const t = await page.evaluate(() => document.activeElement.textContent?.trim());
    if (t === "Mapy") break;
    await page.keyboard.press("Tab");
  }
  out.onMapyLink = await read();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  out.afterEnterOnLink = await read();
  // mouse click on a menu link
  await page.reload();
  await page.waitForTimeout(800);
  await page.getByRole("link", { name: "Siedziba", exact: true }).click();
  await page.waitForTimeout(400);
  out.afterMouseClickLink = await read();
  return out;
}
