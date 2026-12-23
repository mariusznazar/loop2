import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const D = ".runs/executor-32";
const load = (n) => JSON.parse(readFileSync(`${D}/new-acts/${n}.json`, "utf8"));
const hide = ".tutorial-step-hole,.tutorial-step,.scene-badge-carrier,.end-window{display:none!important}";
const code = `async (page) => {
  const docs = ${JSON.stringify({ done8: load("done8"), frost16: load("frost16") })}; const out = {};
  const send = async (saved) => {
    await page.evaluate(() => { location.hash = "#/"; }); await page.waitForTimeout(300);
    await page.evaluate(async (saved) => {
      for (let i = 0; i < 3; i++) {
        const now = await (await fetch("/api/saved-game")).json();
        const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) });
        if (r.status === 200) return;
      }
    }, saved);
    await page.reload();
  };
  const enter = async () => {
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor({ timeout: 8000 });
    await page.addStyleTag({ content: ${JSON.stringify(hide)} });
    await back.click();
    await page.locator(".scene canvas").waitFor({ timeout: 8000 });
    const skip = page.getByRole("button", { name: "Pomiń samouczek" }); if (await skip.count()) await skip.click();
  };
  const shot = async (name) => { await page.waitForTimeout(250); await page.locator(".scene").screenshot({ path: "${D}/shots/" + name + ".png" }); };
  const standing = () => page.evaluate(() => document.querySelector(".scene")?.dataset.standing);
  for (const [w, h] of [[1280, 720], [360, 740]]) {
    try { await page.clock.resume(); } catch {}
    await page.setViewportSize({ width: w, height: h });
    await send(docs.done8);
    await page.clock.install();
    await page.reload();
    await page.getByRole("link", { name: "Wróć do przejścia" }).waitFor();
    await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 5000));
    await enter();
    await shot("specks-paused-" + w);
    await page.getByRole("button", { name: "Wznów" }).first().click();
    let at = 0;
    for (const n of [1100, 1500, 2000, 2600, 3200, 4200]) { await page.clock.runFor(n - at); at = n; out[w + " " + n] = await page.evaluate(() => [document.querySelector(".scene")?.dataset.standing, document.querySelector(".scene")?.getBoundingClientRect().height]); if (out[w + " " + n][1]) await shot("specks-" + n + "-" + w); }
    await page.clock.resume();
    out[w + " after"] = await page.evaluate(() => document.body.innerText.slice(0, 400));
    for (const how of ["return", "reload"]) {
      if (how === "reload") await page.reload(); else { await page.evaluate(() => { location.hash = "#/"; }); await page.waitForTimeout(300); }
      try { await enter(); await shot("specks-" + how + "-" + w); out[w + " " + how] = await standing(); } catch (e) { out[w + " " + how] = "no scene: " + e.message.slice(0, 120) + " | " + (await page.evaluate(() => document.body.innerText.slice(0, 300))); }
    }
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await send(docs.frost16); await enter(); await shot("pause-frost");
  out.pause = await standing();
  await page.evaluate(() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); window.loss = gl.getExtension("WEBGL_lose_context"); window.loss.loseContext(); });
  await page.waitForTimeout(600);
  out.lost = await page.evaluate(() => ({ canvas: !!document.querySelector(".scene canvas"), still: !!document.querySelector(".scene-still") }));
  await page.evaluate(() => window.loss.restoreContext()); await page.waitForTimeout(800);
  await shot("pause-frost-regained");
  return out;
}`;
writeFileSync(`${D}/run-specks.js`, code);
console.log(execFileSync("playwright-cli", ["-s=new", "--raw", "run-code", "--filename", `${D}/run-specks.js`], { encoding: "utf8", shell: true, timeout: 280000 }));
