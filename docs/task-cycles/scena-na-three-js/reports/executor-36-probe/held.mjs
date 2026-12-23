// node held.mjs <out.js> <shotdir> <times comma list> <names...> — states shot at held moments after „Wznów”.
import { readFileSync, writeFileSync } from "node:fs";
const [out, dir, times, ...names] = process.argv.slice(2);
const docs = Object.fromEntries(names.map((n) => [n, JSON.parse(readFileSync(`.runs/executor-36/${process.env.ACTS ?? "acts"}/${n}.json`, "utf8"))]));
writeFileSync(out, `async (page) => {
  const docs = ${JSON.stringify(docs)};
  const times = ${JSON.stringify(times.split(",").map(Number))};
  await page.clock.install();
  const out = {};
  for (const [name, saved] of Object.entries(docs)) {
    await page.clock.resume();
    await page.evaluate(() => { location.hash = "#/"; });
    await page.evaluate(async (saved) => {
      const now = await (await fetch("/api/saved-game")).json();
      await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) });
    }, saved);
    await page.reload();
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor();
    await page.clock.pauseAt(new Date(Date.now() + 60000));
    await back.click();
    await page.locator(".scene").waitFor();
    await page.waitForTimeout(400);
    await page.getByRole("button", { name: "Wznów" }).first().click();
    let at = 0;
    for (const t of times) {
      await page.clock.runFor(t - at); at = t;
      await page.waitForTimeout(250);
      await page.locator(".scene").screenshot({ path: "${dir}/" + name + "-" + String(t).padStart(5, "0") + ".png" });
    }
    out[name] = await page.evaluate(() => ({ canvas: !!document.querySelector(".scene canvas"), still: !!document.querySelector(".scene-still") }));
  }
  await page.clock.resume();
  return JSON.stringify(out);
}`);
