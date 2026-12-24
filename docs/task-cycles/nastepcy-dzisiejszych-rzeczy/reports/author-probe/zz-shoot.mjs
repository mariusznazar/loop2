import { test } from "node:test";
import { mkdirSync } from "node:fs";
import { send, setPaused } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { knownTeam, CHARACTER_ID } from "./known-game.mjs";
import { withLocalGame, openGame, settled } from "./local-game.mjs";
const SET = process.env.SET, SHEET = { 0: 8, 1: 8, 2: 6, 3: 7 }[SET];
const OUT = `.runs/author/shots/${SET}`;
mkdirSync(OUT, { recursive: true });
const maps = (process.env.MAPS ?? "forest,forestEdge,forestDeep,forestPack,forestClearcut,wasteland,wastelandDen,forestLair,forestRavine,deadZone,forestPack3,wastelandDen2,slope,slopeRidge3").split(",");
const layouts = (process.env.LAYOUTS ?? "computer,phone").split(",");
const game = withLocalGame();
test("shoot", async () => {
  const player = await game.newPlayer();
  for (const mapId of maps) {
    const creature = MAPS[mapId].attackers?.[0]?.id ?? "wolf";
    const state = setPaused(send(knownTeam(), { mapId, characterId: CHARACTER_ID }, 0).state, true).state;
    await player.putState(state);
    for (const layout of layouts)
      for (const [name, probe] of Object.entries({
        full: { fire: "full", flame: 1 }, low: { fire: "low", flame: 1, dust: 1, sheet: SHEET },
        fight: { fire: "out", creature, dust: 1, sheet: SHEET } }))
        await game.onPage({ layout, player }, async ({ page }) => {
          await page.addInitScript((p) => { globalThis.loop2Probe = p; }, probe);
          await openGame(page, game.origin(), { kind: "run", characterId: CHARACTER_ID });
          await page.addStyleTag({ content: ".scene-picture[data-paused]{filter:none !important} .scene-badge-carrier{display:none}" });
          await page.locator(".scene canvas").waitFor();
          await settled(page); await page.waitForTimeout(250);
          if (mapId === maps[0] && name === "full") console.log(await page.evaluate(() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(i.UNMASKED_RENDERER_WEBGL) + " still " + (document.querySelector(".scene .scene-still") !== null); }));
          await page.locator(".scene").screenshot({ path: `${OUT}/${mapId}-${layout}-${name}.png` });
        });
  }
});
