// Builds a script for playwright-cli run-code: for each named state it opens the map run under a held clock
// and takes the scene. argv: origin, prefix, tokens JSON or {}, wait ms list, states...
import { readFileSync, writeFileSync } from "node:fs";
const [origin, prefix, tokens, waits] = process.argv.slice(2);
const docs = JSON.parse(readFileSync(".runs/executor-14/states.json"));
const code = `async (page) => {
  const docs = ${JSON.stringify(docs)}, tokens = ${tokens}, waits = ${waits}, done = [];
  for (const [name, saved] of Object.entries(docs)) {
    await page.goto("${origin}/styles.css");
    const put = await page.evaluate(async (saved) => {
      const current = await (await fetch("/api/saved-game")).json();
      const reply = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }) });
      return reply.status;
    }, saved);
    await page.clock.install();
    await page.goto("${origin}/#/mapy");
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor({ timeout: 8000 });
    await page.evaluate((t) => { for (const k in t) document.documentElement.style.setProperty(k, t[k]); }, tokens);
    await page.clock.pauseAt(new Date(Date.now() + 60000));
    await back.click();
    await page.locator(".scene canvas").waitFor();
    await page.getByRole("button", { name: "Wznów" }).click();
    let at = 0;
    for (const wait of waits) {
      await page.clock.runFor(wait - at); at = wait;
      await page.waitForTimeout(300);
      await page.locator(".scene").screenshot({ path: ".runs/executor-14/shots/${prefix}" + name.replace(":", "-") + "-" + wait + ".png" });
    }
    const gpu = await page.evaluate(() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(i.UNMASKED_RENDERER_WEBGL) + " still=" + (document.querySelector(".scene .scene-still") !== null) + " " + (document.body.innerText.match(/Minuta[^\\n]*/)||[])[0]; });
    done.push([name, put, gpu]);
    await page.clock.resume();
  }
  return done;
}`;
writeFileSync(".runs/executor-14/run.js", code);
