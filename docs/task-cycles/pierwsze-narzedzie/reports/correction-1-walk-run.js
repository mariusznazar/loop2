// Walk of the correction on the screen of a map run that goes on, 360 x 740 with touch, on the page
// the phone walk left: opens the window of the last rule, scrolls to the end, reads the place of the
// page and the list of the window over some game minutes, then closes the window.
// Playwright CLI: run-code --filename <this file>.
async (page) => {
  const read = () =>
    page.evaluate(() => {
      const dialog = document.querySelector("[role=dialog].rule-panel");
      const list =
        dialog === null
          ? [...document.querySelectorAll(".rule-list")].find(
              (each) => each.getBoundingClientRect().height > 0,
            )
          : dialog.closest(".rule-list");
      return {
        scrollY: Math.round(scrollY),
        pageHeight: document.documentElement.scrollHeight,
        minHeight: list.style.minHeight,
        listBottom: Math.round(list.getBoundingClientRect().bottom + scrollY),
        windowBottom:
          dialog === null
            ? null
            : Math.round(dialog.getBoundingClientRect().bottom + scrollY),
        sideways:
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
        minute: document.body.innerText.match(/Minuta[^\n]*/)?.[0] ?? null,
      };
    });
  const close = page.getByRole("button", { name: "Zamknij okno" });
  if ((await close.count()) > 0) {
    await close.tap();
    await page.waitForTimeout(400);
  }
  const resume = page.getByRole("button", { name: "Wznów" });
  if ((await resume.count()) > 0 && (await resume.first().isVisible())) {
    await resume.first().tap();
    await page.waitForTimeout(300);
  }
  const out = { closed: await read() };
  await page.locator(".rule-list-row:visible").last().tap();
  await page.waitForTimeout(500);
  await page.evaluate(() =>
    scrollTo(0, document.documentElement.scrollHeight),
  );
  await page.waitForTimeout(100);
  out.during = [await read()];
  for (let i = 0; i < 4; i += 1) {
    await page.waitForTimeout(1100);
    out.during.push(await read());
  }
  await close.tap();
  await page.waitForTimeout(400);
  out.afterClose = await read();
  return out;
}
