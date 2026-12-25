async (page) => {
  const read = () => page.evaluate(() => { const d = document.querySelector("[role=dialog]"); const b = d.querySelector(".end-window-body").getBoundingClientRect(); const s = d.querySelector(".end-window-buttons"); return { body: Math.round(b.height), buttons: Math.round(s.getBoundingClientRect().height), buttonsContent: s.scrollHeight, dialog: Math.round(d.getBoundingClientRect().height) }; });
  const now = await read();
  await page.addStyleTag({ content: "@media (width < 1280px) { .end-window-buttons { max-height: 30svh; overflow-y: auto; } }" });
  await page.waitForTimeout(300);
  const tried = await read();
  await page.screenshot({ path: ".playwright-cli/try.png" });
  return { now, tried };
}
