// node shoot.mjs <new|base> <reduced|motion> <tag> <act:off,off,...> ... : pictures of the acts at a held clock
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const [side, motion, tag, ...jobs] = process.argv.slice(2); const D = ".runs/executor-30";
const list = jobs.map((j) => { const [act, off] = j.split(":"); return { act, off: off.split(",").map(Number), doc: JSON.parse(readFileSync(`${D}/${side}-acts/${act}.json`, "utf8")) }; });
const css = side === "base" ? ".tutorial-step-hole,.tutorial-step{display:none!important}.scene-tint,.scene-frost,.scene-chill,.scene-badge-carrier,.scene-discovery,.scene-flight,.scene-specks{display:none!important}" : ".tutorial-step-hole,.tutorial-step,.scene-badge-carrier{display:none!important}";
import { existsSync } from "node:fs"; const over = existsSync(`${D}/over.css`) ? readFileSync(`${D}/over.css`, "utf8") : "";
const code = `async (page) => {
  const list = ${JSON.stringify(list)}; const out = [];
  await page.emulateMedia({ reducedMotion: "${motion === "reduced" ? "reduce" : "no-preference"}" });
  for (const { act, off, doc } of list) {
    try { await page.clock.resume(); } catch {}
    if (!page.url().endsWith("#/")) { await page.evaluate(() => { location.hash = "#/"; }); await page.waitForTimeout(300); }
    const sent = await page.evaluate(async (saved) => {
      for (let i = 0; i < 3; i++) {
        const now = await (await fetch("/api/saved-game")).json();
        const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) });
        if (r.status === 200) return 200; 
      } return "refused";
    }, doc);
    await page.reload();
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor({ timeout: 8000 });
    await page.addStyleTag({ content: ${JSON.stringify(css + over)} });
    await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 5000));
    await back.click();
    ${side === "new" ? 'await page.locator(".scene canvas").waitFor({ timeout: 8000 });' : 'await page.locator(".scene-mage").waitFor({ timeout: 8000 });'}
    const skip = page.getByRole("button", { name: "Pomiń samouczek" }); if (await skip.count()) await skip.click();
    let at = 0;
    const shot = async (n) => { await page.waitForTimeout(${side === "base" ? 500 : 60}); const close = page.locator(".end-window button", { hasText: "✕" }); if (await close.count()) { await close.click(); await page.waitForTimeout(500); } await page.locator(".scene").screenshot({ timeout: 4000, path: "${D}/shots/${side}-${tag}-" + act + "-" + String(n).padStart(5, "0") + ".png", animations: "allow" }); };
    if (off.includes(0)) await shot(0);
    await page.getByRole("button", { name: "Wznów" }).first().click();
    for (const n of off) { if (n === 0) continue; if (n < 0) { await page.getByRole("button", { name: "Wznów" }).first().click(); continue; } await page.clock.runFor(n - at); at = n; try { await shot(n); } catch (e) { out.push(act + n + " no picture"); } }
    out.push(act + " " + sent + " " + (await page.evaluate(() => document.querySelector(".scene").dataset.standing + " still " + document.querySelectorAll(".scene-still").length + " " + (document.body.innerText.match(/Minuta[^\\n]*/) ?? [""])[0])));
  }
  await page.clock.resume();
  return out;
}`;
writeFileSync(`${D}/run-${side}.js`, code);
console.log(execFileSync("playwright-cli", [`-s=${side}`, "--raw", "run-code", "--filename", `${D}/run-${side}.js`], { encoding: "utf8", shell: true, timeout: 280000 }));
