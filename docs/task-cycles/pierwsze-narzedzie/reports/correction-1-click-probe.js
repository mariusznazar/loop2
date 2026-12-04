// The first mouse click on the cell „Wytwórz” of the pick of actions on Programy: the place of the
// cell and of the page before the button of the mouse goes down, while it is down and after it is
// up, and whether the click picked the verb; then the same with a second click where the first did
// nothing. Playwright CLI: run-code --filename <this file>, on a signed-in page at 1280 x 720.
async (page) => {
  const results = [];
  for (const attempt of [1, 2]) {
    await page.reload();
    await page.waitForTimeout(1500);
    const base = page.url().split("#")[0];
    await page.goto(base + "#/programy");
    await page.waitForTimeout(600);
    await page.getByRole("button", { name: "+ reguła" }).first().click();
    await page.waitForTimeout(500);
    await page
      .getByRole("dialog")
      .getByRole("button", { name: /^Czynność:/ })
      .click();
    await page.waitForTimeout(400);
    const cell = page
      .getByRole("dialog")
      .getByRole("button", { name: "Wytwórz", exact: true });
    await cell.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const read = () =>
      page.evaluate(() => {
        const c = [
          ...document.querySelectorAll("[role=dialog] .pick-cell"),
        ].find((e) => e.innerText.trim() === "Wytwórz");
        const list = document.querySelector(".rule-list");
        const dialog = document.querySelector("[role=dialog]");
        const r = c === undefined ? null : c.getBoundingClientRect();
        return {
          cellTop: r === null ? null : Math.round(r.top),
          cellBottom: r === null ? null : Math.round(r.bottom),
          scrollY: Math.round(scrollY),
          pageHeight: document.documentElement.scrollHeight,
          listMinHeight: list.style.minHeight,
          listHeight: Math.round(list.getBoundingClientRect().height),
          windowBottom: Math.round(
            dialog.getBoundingClientRect().bottom + scrollY,
          ),
          picked: dialog.innerText.includes("Cel czynności"),
        };
      });
    const box = await cell.boundingBox();
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width / 2, y);
    const before = await read();
    await page.mouse.down();
    await page.waitForTimeout(300);
    const down = await read();
    await page.mouse.up();
    await page.waitForTimeout(300);
    const up = await read();
    results.push({ attempt, mouseY: Math.round(y), before, down, up });
    await page.getByRole("button", { name: "Zamknij okno" }).click();
    await page.waitForTimeout(500);
  }
  return results;
}
