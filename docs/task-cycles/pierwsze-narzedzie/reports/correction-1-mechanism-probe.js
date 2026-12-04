// What moves the page: with the window of a new rule open on the pick of actions and the page
// scrolled to its end, takes the minimum height of the rule list away, reads a box and puts the
// height back, as one commit of the window does, and reads the place of the page before and after.
// Playwright CLI: run-code --filename <this file>, on a signed-in page at 1280 x 720.
async (page) => {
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
  const read = await page.evaluate(() => {
    scrollTo(0, document.documentElement.scrollHeight);
    const list = document.querySelector(".rule-list");
    const dialog = document.querySelector("[role=dialog]");
    const held = list.style.minHeight;
    const before = {
      scrollY: Math.round(scrollY),
      pageHeight: document.documentElement.scrollHeight,
      listBottom: Math.round(list.getBoundingClientRect().bottom + scrollY),
      windowBottom: Math.round(dialog.getBoundingClientRect().bottom + scrollY),
    };
    list.style.minHeight = "";
    dialog.getBoundingClientRect();
    const without = {
      scrollY: Math.round(scrollY),
      pageHeight: document.documentElement.scrollHeight,
    };
    list.style.minHeight = held;
    const after = {
      scrollY: Math.round(scrollY),
      pageHeight: document.documentElement.scrollHeight,
    };
    return { held, before, without, after };
  });
  await page.getByRole("button", { name: "Zamknij okno" }).click();
  return read;
}
