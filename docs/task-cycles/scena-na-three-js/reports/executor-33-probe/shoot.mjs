// node shoot.mjs <act> ... : screenshots of .scene at density 1 with the clock held, at both sizes of the scene.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const D = ".runs/executor-33";
const list = process.argv.slice(2).map((act) => ({ act, doc: JSON.parse(readFileSync(`${D}/acts/${act}.json`, "utf8")) }));
const css = ".tutorial-step-hole,.tutorial-step,.scene-badge-carrier{display:none!important}.scene{position:fixed!important;left:0!important;top:0!important;z-index:9999!important;margin:0!important}";
const code = `async (page) => {
  const list = ${JSON.stringify(list)}; const out = [];
  for (const { act, doc } of list) for (const [w, h] of [[1280, 720], [360, 740]]) {
    try { await page.clock.resume(); } catch {}
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(() => { location.hash = "#/"; }); await page.waitForTimeout(300);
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
    await page.addStyleTag({ content: ${JSON.stringify(css)} });
    await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 5000));
    await back.click();
    await page.locator(".scene canvas").waitFor({ state: "attached", timeout: 8000 });
    const skip = page.getByRole("button", { name: "Pomiń samouczek" }); if (await skip.count()) await skip.click();
    await page.getByRole("button", { name: "Wznów" }).first().click();
    const long = /^(done|cold)/.test(act);
    if (long) { for (let i = 0; i < 12; i++) await page.clock.runFor(500); } else await page.clock.runFor(120);
    const close = page.locator(".end-window button", { hasText: "✕" }); if (await close.count()) { await close.click(); await page.clock.runFor(600); }
    await page.waitForTimeout(250);
    await page.screenshot({ path: "${D}/shots/" + act + "-" + w + ".png", clip: { x: 0, y: 0, width: w === 1280 ? 672 : 336, height: w === 1280 ? 304 : 152 }, scale: "css" });
    out.push(act + " " + w + " " + sent + " " + JSON.stringify(await page.evaluate(() => { const s = document.querySelector(".scene"); const r = s.getBoundingClientRect(); const c = s.querySelector("canvas"); const gl = c.getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); return { box: [r.x, r.y, r.width, r.height], canvas: [c.width, c.height], dpr: devicePixelRatio, standing: s.dataset.standing, still: s.querySelectorAll(".scene-still").length, minute: (document.body.innerText.match(/Minuta[^\\n]*/) ?? [""])[0], gpu: gl.getParameter(i.UNMASKED_RENDERER_WEBGL) }; })));
  }
  await page.clock.resume();
  return out;
}`;
writeFileSync(`${D}/run.js`, code);
console.log(execFileSync("playwright-cli", ["-s=s33", "--raw", "run-code", "--filename", `${D}/run.js`], { encoding: "utf8", shell: true, timeout: 280000 }));
