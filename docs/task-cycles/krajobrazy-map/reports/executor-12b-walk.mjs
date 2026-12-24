// Writes the body of `playwright-cli run-code` that walks the maps given: node make-walk.mjs <out.js> <map> ...
import { writeFileSync } from "node:fs";
import { knownTeam } from "../../tests/browser/known-game.mjs";
import { send, withSaveTime, setPaused } from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import { screenAddress } from "../../dist/browser/view/screen-address.js";
const [out, ...maps] = process.argv.slice(2);
const docs = Object.fromEntries(maps.map((mapId) => {
  const sent = send(knownTeam(), { mapId, characterId: 1 }, 0).state;
  return [mapId, savedGame(withSaveTime(setPaused(sent, true).state, Date.now()))];
}));
const address = screenAddress({ kind: "run", characterId: 1 });
writeFileSync(out, `async (page) => {
  const docs = ${JSON.stringify(docs)};
  const origin = new URL(page.url()).origin;
  const out = {};
  for (const [map, doc] of Object.entries(docs)) {
    await page.goto("about:blank");
    const headers = { Origin: origin };
    const held = await (await page.request.get(origin + "/api/saved-game")).json();
    const put = await page.request.put(origin + "/api/saved-game", { headers, data: { ...doc, basedOn: held.save?.revision ?? 0 } });
    if (!put.ok()) return { map, status: put.status(), text: await put.text() };
    await page.goto(origin + "/" + ${JSON.stringify(address)});
    await page.locator(".scene canvas").waitFor({ timeout: 15000 });
    await page.getByRole("button", { name: "Wznów" }).click();
    await page.waitForTimeout(300);
    const scene = page.locator(".scene");
    await scene.screenshot({ path: ".runs/executor-12b/shots/" + map + "-a.png" });
    await page.waitForTimeout(700);
    await scene.screenshot({ path: ".runs/executor-12b/shots/" + map + "-b.png" });
    out[map] = await page.evaluate(() => { const c = document.querySelector(".scene canvas"); const gl = c.getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); return { gpu: gl.getParameter(i.UNMASKED_RENDERER_WEBGL), still: document.querySelector(".scene .scene-still") !== null, minute: document.body.innerText.match(/Minuta[^\\n]*/)?.[0], w: c.width }; });
  }
  return out;
}`);
