// node walk.mjs <prefix> [keys...] : writes walk-<prefix>.js for playwright-cli run-code
import {readFileSync,writeFileSync} from "node:fs";
const [prefix,...keys]=process.argv.slice(2); const all=JSON.parse(readFileSync("states.json","utf8"));
const docs=Object.fromEntries(Object.entries(all).filter(([k])=>!keys.length||keys.includes(k)));
writeFileSync(`walk-${prefix}.js`,`async (page) => {
  const docs = ${JSON.stringify(docs)}; const out = [];
  await page.clock.install();
  for (const [key, saved] of Object.entries(docs)) {
    const row = { key }; out.push(row);
    try {
      row.put = await page.evaluate(async (saved) => {
        const current = await (await fetch("/api/saved-game")).json();
        const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }) });
        return r.status; }, saved);
      await page.evaluate(() => { location.hash = "#/"; });
      await page.reload();
      const back = page.getByRole("link", { name: "Wróć do przejścia" });
      await back.waitFor({ timeout: 15000 });
      await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 30000));
      await back.click();
      await page.locator(".scene").waitFor({ timeout: 15000 });
      row.stillAtOnce = await page.locator(".scene .scene-still").count();
      if (row.stillAtOnce) await page.locator(".scene").screenshot({ path: ".runs/executor-18/shots/${prefix}-" + key.replace(":", "-") + "-still.png" });
      await page.locator(".scene canvas").waitFor({ timeout: 15000 });
      const skip = page.getByRole("button", { name: "Pomiń samouczek" });
      if (await skip.count()) await skip.click();
      await page.clock.runFor(100);
      row.renderer = await page.evaluate(() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : gl.RENDERER); });
      const go = page.getByRole("button", { name: "Wznów", exact: true });
      let at = 0;
      const shot = async (name) => { await page.waitForTimeout(350); await page.locator(".scene").screenshot({ path: ".runs/executor-18/shots/${prefix}-" + key.replace(":", "-") + "-" + name + ".png" }); };
      if (await go.count()) await go.first().click();
      row.hints = 0; const quiet = async () => { for (let i = 0; i < 3; i++) { const h = page.getByRole("button", { name: /^(Rozumiem|Zamknij|OK|Dalej)/ }); if (!(await h.count())) break; await h.first().click(); row.hints++; await page.clock.runFor(100); } };
      if (key.endsWith("found")) for (let i = 0; i < 30; i++) { await page.clock.runFor(100); const seen = await page.evaluate(() => { const b = document.querySelector(".scene").getBoundingClientRect(), k = b.width / 336; return [...document.querySelectorAll(".scene-discovery-plaque")].map((e) => { const r = e.getBoundingClientRect(); return [Math.round((r.x + r.width / 2 - b.x) / k), Math.round((r.y + r.height / 2 - b.y) / k), getComputedStyle(e).opacity]; }); }); if (seen.length) { row.born = (row.born ?? []); row.born.push(JSON.stringify(seen)); if (row.born.length === 2) { await shot("born"); } if (row.born.length > 8) break; } }
      for (const ms of [400, 1900, 3000]) { await page.clock.runFor(ms); at += ms; await quiet(); await shot(at);
        row[at] = await page.evaluate(() => (document.body.innerText.match(/Minuta[^\\n]*/) || [""])[0] + " | plaques " + document.querySelectorAll(".scene-discovery-plaque").length + " still " + document.querySelectorAll(".scene .scene-still").length); }
      row.box = await page.evaluate(() => { const r = document.querySelector(".scene").getBoundingClientRect(); return [r.width, r.height]; });
    } catch (e) { row.error = String(e).slice(0, 300); }
    await page.clock.resume();
  }
  return out;
}
`);
