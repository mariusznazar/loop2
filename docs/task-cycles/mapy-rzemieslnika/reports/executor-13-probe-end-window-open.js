async (page) => {
  await page.evaluate(() => { location.hash = "#/postac/1/przejscie"; });
  await page.waitForTimeout(800);
  const skip = page.getByRole("button", { name: /^Pomiń/ }); if (await skip.count()) await skip.first().click();
  await page.getByRole("button", { name: /Wznów/ }).tap();
  await page.getByRole("dialog").waitFor({ timeout: 25000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: ".playwright-cli/zbocze.png" });
  return await page.evaluate(() => {
    const d = document.querySelector("[role=dialog]");
    const btns = [...d.querySelectorAll("button,a")].filter((b) => /Otwarte/.test(b.textContent));
    const r = d.getBoundingClientRect();
    return { open: btns.map((b) => { const x = b.getBoundingClientRect(); return [b.textContent, Math.round(x.left), Math.round(x.top), Math.round(x.width), Math.round(x.height), Math.round(x.bottom)]; }), dialog: [Math.round(r.top), Math.round(r.bottom)], vh: innerHeight, scrollW: document.documentElement.scrollWidth, w: innerWidth };
  });
}
