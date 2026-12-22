async (page) => {
 const skip = page.getByRole("button", { name: /^Pomiń/ });
 const go = async (label) => {
  if (await skip.count()) await skip.first().click();
  await page.getByRole("link", { name: "Mapy", exact: true }).click();
  await page.waitForTimeout(500);
  if (await skip.count()) await skip.first().click();
  const l = page.getByRole("link", { name: /Zbocze$/ });
  await l.first().click();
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
 const out = {};
 await page.getByRole("button", { name: "Zakończ" }).first().click();
 await page.waitForTimeout(500);
 out.ask = (await page.evaluate(() => document.body.innerText)).slice(0, 900);
 const yes = page.getByRole("button", { name: /^Tak/ });
 if (await yes.count()) await yes.first().click();
 await page.waitForTimeout(500);
 out.buttons = await page.evaluate(() => [...document.querySelectorAll("button")].map((b) => b.textContent).slice(0, 40));
 return out;
}
