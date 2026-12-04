// Walk of the correction in the phone layout, 360 x 740 with touch: signs in, taps „Wytwórz” once in
// the window of a new rule with the page scrolled to its end, closes the window; then sends the
// character to Las, opens a window of a rule while the map run goes on, scrolls to the end
// and reads the place of the page over some game minutes.
// Playwright CLI: run-code --filename <this file>.
// `process_password` stands for the password of the made-up account of the start.
async (page) => {
  await page.getByLabel("Adres e-mail").fill("click2@example.test");
  await page.getByLabel("Hasło", { exact: true }).fill(process_password);
  await page.locator("form").getByRole("button", { name: "Zaloguj się" }).tap();
  await page.waitForTimeout(2500);
  const base = page.url().split("#")[0];
  await page.goto(base + "#/programy");
  await page.waitForTimeout(800);
  const read = () =>
    page.evaluate(() => {
      const list = document.querySelector(".rule-list");
      const dialog = document.querySelector("[role=dialog]");
      return {
        page: `${innerWidth} x ${innerHeight}`,
        touch: navigator.maxTouchPoints,
        scrollY: Math.round(scrollY),
        pageHeight: document.documentElement.scrollHeight,
        minHeight: list === null ? null : list.style.minHeight,
        listBottom:
          list === null
            ? null
            : Math.round(list.getBoundingClientRect().bottom + scrollY),
        windowBottom:
          dialog === null
            ? null
            : Math.round(dialog.getBoundingClientRect().bottom + scrollY),
        value:
          dialog === null
            ? null
            : dialog.innerText.replace(/\s+/g, " ").slice(0, 120),
        sideways:
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
        minute: document.body.innerText.match(/Minuta[^\n]*/)?.[0] ?? null,
      };
    });
  const out = {};
  await page.getByRole("button", { name: "+ reguła" }).first().tap();
  await page.waitForTimeout(500);
  await page
    .getByRole("dialog")
    .getByRole("button", { name: /^Czynność:/ })
    .tap();
  await page.waitForTimeout(500);
  const craft = page
    .getByRole("dialog")
    .getByRole("button", { name: "Wytwórz", exact: true });
  // The cell near the bottom of the window of the browser, the page near its end.
  await craft.evaluate((cell) => cell.scrollIntoView({ block: "end" }));
  await page.waitForTimeout(300);
  out.beforeTap = await read();
  await craft.tap();
  await page.waitForTimeout(500);
  out.afterOneTap = await read();
  await page.getByRole("button", { name: "Zamknij okno" }).tap();
  await page.waitForTimeout(400);
  out.afterClose = await read();

  await page.goto(base + "#/mapy");
  await page.waitForTimeout(800);
  await page.getByRole("link", { name: /Las 8 h/ }).or(page.getByRole("button", { name: /Las 8 h/ })).first().tap();
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /^Wejdź.*Agent/ }).tap();
  await page.waitForTimeout(1500);
  await page.locator(".rule-list-row").last().tap();
  await page.waitForTimeout(500);
  await page.evaluate(() =>
    scrollTo(0, document.documentElement.scrollHeight),
  );
  await page.waitForTimeout(100);
  const during = [await read()];
  for (let i = 0; i < 4; i += 1) {
    await page.waitForTimeout(1100);
    during.push(await read());
  }
  out.duringRun = during;
  return out;
}
