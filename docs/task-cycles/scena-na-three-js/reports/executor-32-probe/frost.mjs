import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const side = process.argv[2], D = ".runs/executor-32";
const names = ["frost0","frost1","frost8","frost16","frost16warm","frostDeathCold"];
const docs = names.map((n) => [n, JSON.parse(readFileSync(`${D}/${side}-acts/${n}.json`, "utf8"))]);
const css = ".tutorial-step-hole,.tutorial-step,.scene-badge-carrier,.end-window{display:none!important}.scene,.scene *{filter:none!important}";
const code = `async (page) => {
  const docs = ${JSON.stringify(docs)}; const out = [];
  for (const [name, saved] of docs) {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.evaluate(() => { location.hash = "#/"; }); await page.waitForTimeout(300);
    const sent = await page.evaluate(async (saved) => {
      for (let i = 0; i < 3; i++) {
        const now = await (await fetch("/api/saved-game")).json();
        const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) });
        if (r.status === 200) return 200;
      } return "refused";
    }, saved);
    await page.reload();
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor({ timeout: 8000 });
    await page.addStyleTag({ content: ${JSON.stringify(css)} });
    await back.click();
    await page.locator("${side === "new" ? ".scene canvas" : ".scene-mage"}").waitFor({ state: "attached", timeout: 8000 });
    const skip = page.getByRole("button", { name: "Pomiń samouczek" }); if (await skip.count()) await skip.click();
    for (const [w, h] of [[1280, 720], [360, 740], [320, 640]]) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(700);
      await page.evaluate(() => window.scrollTo(0, 0)); const r = await page.locator(".scene").boundingBox(); const x = Math.max(0, r.x); await page.screenshot({ path: "${D}/shots/${side}-" + name + "-" + w + ".png", fullPage: true, clip: { x, y: r.y, width: Math.min(w, r.x + r.width) - x, height: r.height } });
      out.push(name + " " + w + " " + sent + " " + JSON.stringify(await page.evaluate(() => { const s = document.querySelector(".scene").getBoundingClientRect(); const c = document.querySelector(".scene canvas"); const gl = c?.getContext("webgl2"); const i = gl?.getExtension("WEBGL_debug_renderer_info"); return { box: [s.x, s.width, s.height], standing: document.querySelector(".scene").dataset.standing, still: !!document.querySelector(".scene .scene-still"), gpu: i ? gl.getParameter(i.UNMASKED_RENDERER_WEBGL) : null }; })));
    }
  }
  return out;
}`;
writeFileSync(`${D}/run-${side}.js`, code);
console.log(execFileSync("playwright-cli", [`-s=${side}`, "--raw", "run-code", "--filename", `${D}/run-${side}.js`], { encoding: "utf8", shell: true, timeout: 280000 }));
