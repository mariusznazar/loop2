// Walk of the correction on Programy at 1280 x 720: the window of a new rule, the first click on
// „Wytwórz”, the target „Toporek”, the window moved to another row, the window of a group, and the
// list after each window closes. Playwright CLI: run-code --filename <this file>, signed in.
async (page) => {
  await page.reload();
  await page.waitForTimeout(1500);
  const base = page.url().split("#")[0];
  await page.goto(base + "#/programy");
  await page.waitForTimeout(600);
  const read = () =>
    page.evaluate(() => {
      const list = document.querySelector(".rule-list");
      const dialog = document.querySelector("[role=dialog]");
      const box = list.getBoundingClientRect();
      return {
        scrollY: Math.round(scrollY),
        pageHeight: document.documentElement.scrollHeight,
        minHeight: list.style.minHeight,
        listBottom: Math.round(box.bottom + scrollY),
        window:
          dialog === null
            ? null
            : {
                heading: dialog.querySelector("h3").textContent,
                bottom: Math.round(
                  dialog.getBoundingClientRect().bottom + scrollY,
                ),
                text: dialog.innerText.replace(/\s+/g, " ").slice(0, 160),
              },
        inert: list.querySelectorAll("[inert]").length,
      };
    });
  const out = {};
  out.closed = await read();
  await page.getByRole("button", { name: "+ reguła" }).first().click();
  await page.waitForTimeout(500);
  await page
    .getByRole("dialog")
    .getByRole("button", { name: /^Czynność:/ })
    .click();
  await page.waitForTimeout(400);
  const craft = page
    .getByRole("dialog")
    .getByRole("button", { name: "Wytwórz", exact: true });
  await craft.scrollIntoViewIfNeeded();
  await page.evaluate(() =>
    scrollTo(0, document.documentElement.scrollHeight),
  );
  await page.waitForTimeout(300);
  out.atTheEnd = await read();
  const box = await craft.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(400);
  out.afterOneClick = await read();
  const hatchet = page
    .getByRole("dialog")
    .locator(".pick-cell", { hasText: "Toporek" });
  await hatchet.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const target = await hatchet.boundingBox();
  await page.mouse.click(
    target.x + target.width / 2,
    target.y + target.height / 2,
  );
  await page.waitForTimeout(400);
  out.targetChosen = await read();
  await page.screenshot({ path: ".playwright-cli/okno-wytworz.png" });
  await page.getByRole("button", { name: "Zamknij okno" }).click();
  await page.waitForTimeout(400);
  out.afterClose = await read();
  await page.locator(".rule-list-row").first().click();
  await page.waitForTimeout(400);
  out.firstRow = await read();
  await page.getByRole("button", { name: "Zamknij okno" }).click();
  await page.waitForTimeout(300);
  await page.locator(".rule-list-row").last().click();
  await page.waitForTimeout(400);
  out.lastRow = await read();
  await page.getByRole("button", { name: "Zamknij okno" }).click();
  await page.waitForTimeout(400);
  await page.locator(".rule-list-header").first().click({
    position: { x: 40, y: 10 },
  });
  await page.waitForTimeout(400);
  out.groupWindow = await read();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  out.afterEscape = await read();
  return out;
}
