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
 await go();
 out.start = await read();
 if (/\(pauza\)/.test(out.start.minute ?? "")) await resume();
 await page.getByRole("button", { name: "4×" }).first().click();
 await paused();
 out.stop = await read();
 out.reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
 // Samples of the scene's figures in the first second after „Wznów”.
 await page.evaluate(() => { const s = (window.__s = []); const t0 = performance.now(); const f = () => { const g = [...document.querySelectorAll(".scene-figure")].map((e) => e.className + "@" + Math.round(e.getBoundingClientRect().x)).join("|"); if (s.at(-1)?.[1] !== g) s.push([Math.round(performance.now() - t0), g]); if (performance.now() - t0 < 6000) requestAnimationFrame(f); }; f(); });
 await resume();
 await page.waitForTimeout(3000);
 out.after3s = await read();
 await page.waitForTimeout(3500);
 out.after6s = await read();
 out.figureSamples = await page.evaluate(() => window.__s);
 return out;
}
