// The ground under the frost: the scene of the built game at density 1 with the frost not drawn, the clock
// held, for each map, layout, state of the light, with and without a full campfire, at four instants.
import { mkdirSync } from "node:fs";
import { startGame } from "./game.mjs";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
const maps = process.argv.slice(2);
const out = ".runs/executor-15/frost"; mkdirSync(out, { recursive: true });
const STATES = [{ warmth: 0, gold: 0, cold: 0 }, { warmth: 1, gold: 0, cold: 0 }, { warmth: 1, gold: 1, cold: 0 }, { warmth: 0, gold: 0, cold: 1 }];
const g = await startGame();
try {
  for (const map of maps) for (const fire of [0, 1]) {
    let state = createCharacter(newKnowingGame(), "Agent").state;
    state = { ...state, hints: { shown: Object.keys(HINTS), restored: false }, solvedMaps: Object.keys(MAPS) };
    state = send(state, { mapId: map, characterId: 1 }, 0).state;
    if (fire) state = { ...state, run: { ...state.run, campfires: [{ at: { ...state.run.character.at }, minutesLeft: 200 }] } };
    await g.put(state);
    for (const layout of ["computer", "phone"]) {
      const page = await g.page(layout);
      let patched = 0;
      await page.route("**/main.js", async (route) => {
        const reply = await route.fetch();
        const text = (await reply.text()).replace(/strengths:\{warmth:([^}]*?),gold:e\.gold,cold:([^}]*?),frost:e\.frost\}/, (_, w, c) => { patched++; return `strengths:{warmth:(window.S?window.S.warmth:${w}),gold:(window.S?window.S.gold:e.gold),cold:(window.S?window.S.cold:${c}),frost:0}`; });
        await route.fulfill({ response: reply, body: text });
      });
      await page.clock.install();
      await page.goto(`${g.origin}/#/postac/1/przejscie`);
      await page.locator(".scene canvas").waitFor();
      await page.clock.pauseAt(new Date(Date.now() + 5000));
      await page.getByRole("button", { name: "Wznów" }).click();
      await page.addStyleTag({ content: ".scene :not(canvas):not(:has(canvas)){visibility:hidden!important} .scene{position:fixed!important;left:0!important;top:0!important;z-index:9999}" });
      for (const [i, s] of STATES.entries()) {
        await page.evaluate((s) => { window.S = s; }, s);
        for (let t = 0; t < 4; t++) {
          await page.clock.runFor(130);
          await page.waitForTimeout(60);
          await page.locator(".scene canvas").screenshot({ path: `${out}/${map}-${layout}-${fire}-${i}-${t}.png` });
        }
      }
      if (map === maps[0] && !fire) console.log(layout, patched, await page.evaluate(() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); const x = gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(x.UNMASKED_RENDERER_WEBGL); }), page.lines);
      await page.clock.resume();
      await page.context().close();
    }
    console.log(map, fire);
  }
} finally { await g.stop(); }
