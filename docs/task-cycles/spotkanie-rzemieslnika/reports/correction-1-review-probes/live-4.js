async (page) => {
 const skip = page.getByRole("button", { name: /^Pomiń/ });
 const shut = async () => { for (let i = 0; i < 5; i++) { await page.waitForTimeout(400); const b = page.getByRole("button", { name: /^(Rozumiem|Pomiń|Zamknij)/ }).filter({ visible: true }); if (!(await b.count())) { await page.keyboard.press("Escape"); break; } await b.first().click(); } };
 const go = async (label) => {
  await shut();
  if (await skip.count()) await skip.first().click();
  await page.getByRole("link", { name: "Mapy", exact: true }).click();
  await page.waitForTimeout(500);
  if (await skip.count()) await skip.first().click();
  const l = page.locator("a:visible").filter({ hasText: /Zbocze(?! —| I)/ }); if (!(await l.count())) throw new Error(JSON.stringify(await page.evaluate(() => [location.hash, ...[...document.querySelectorAll("a")].map((a) => (a.getAttribute("aria-label") ?? "") + "/" + a.textContent + "/" + a.getAttribute("href"))])));
  await l.first().click();
  await shut();
  await page.getByText(/Wejdź jako Agent/).first().click();
  await page.waitForTimeout(800);
  if (await skip.count()) await skip.first().click();
 };
 const read = () => page.evaluate(() => ({
  minute: document.body.innerText.match(/Minuta[^\n]*/)?.[0],
  figures: [...document.querySelectorAll(".scene-figure")].map((f) => f.className),
  anvilTiles: [...document.querySelectorAll("[data-tile]")].filter((t) => t.outerHTML.includes("anvil")).map((t) => t.dataset.tile),
  iconTiles: [...document.querySelectorAll("[data-tile]")].filter((t) => /icons\//.test(t.outerHTML)).map((t) => t.dataset.tile + ":" + [...t.outerHTML.matchAll(/icons\/([\w-]+)/g)].map((m) => m[1])),
  met: document.body.innerText.includes("Poznano: rzemieślnik"),
  outline: document.querySelectorAll("[data-tile]").length,
 }));
 const paused = () => page.waitForFunction(() => /\(pauza\)/.test(document.body.innerText.match(/Minuta[^\n]*/)?.[0] ?? ""), null, { timeout: 60000 });
 const resume = async () => { if (await skip.count()) await skip.first().click(); await page.getByRole("button", { name: "Wznów" }).first().click(); };
 const out = [];
 await go();
 out.push(await read());
 if (/\(pauza\)/.test(out[0].minute ?? "")) await resume();
 await page.getByRole("button", { name: "4×" }).first().click();
 for (let i = 0; i < 20; i++) {
  await page.waitForTimeout(700);
  const r = await read();
  out.push(r);
  if (Number(r.minute?.match(/\d+/)?.[0]) >= 21) break;
 }
 return [out[0], ...out.slice(-2)];
}
