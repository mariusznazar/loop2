async (page) => {
  const read = () => page.evaluate(() => {
    const a = document.activeElement;
    const cs = getComputedStyle(a);
    return { tag: a.tagName, cls: a.className.toString().slice(0, 40), text: (a.textContent || "").trim().slice(0, 30), label: a.getAttribute("aria-label"), fv: a.matches(":focus-visible"), outline: `${cs.outlineStyle} ${cs.outlineWidth}` };
  });
  const out = {};
  // 1. reload at #/mapy, then the address changes to #/postac/1 by a script (finding B)
  await page.evaluate(() => { location.hash = "#/mapy"; });
  await page.waitForTimeout(500);
  await page.reload();
  await page.waitForTimeout(1500);
  out.afterReload = await read();
  await page.evaluate(() => { location.hash = "#/postac/1"; });
  await page.waitForTimeout(600);
  out.afterHashToCharacter = await read();
  await page.evaluate(() => { location.hash = "#/mapy"; });
  await page.waitForTimeout(600);
  out.afterHashToMaps = await read();
  // 2. Tab from there: the ring of a control
  await page.keyboard.press("Tab");
  await page.waitForTimeout(200);
  out.afterTab = await read();
  // 3. keyboard path to a container: focus „Wejdź” with the keyboard and press Enter
  await page.getByText("Skraj lasu", { exact: false }).first().click();
  await page.waitForTimeout(600);
  const enter = page.getByRole("button", { name: /^Wejdź/ }).first();
  await enter.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await page.waitForTimeout(200);
  out.onEnterButtonByKeyboard = await read();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(1000);
  out.afterEnterByKeyboard = await read();
  out.url = page.url();
  return out;
}
