// Writes the run-code script that shows the first frost on a light and on a dark map.
import { writeFileSync } from "node:fs";
import { send, setPaused, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";

const [outDir, origin] = process.argv.slice(2);
const MAPS_SHOWN = { light: "forestEdge", dark: "forestPack3" };
const states = Object.fromEntries(
  Object.entries(MAPS_SHOWN).map(([name, mapId]) => {
    const solvedMaps = [];
    for (let at = MAPS[mapId].opensAfter; at; at = MAPS[at].opensAfter) solvedMaps.unshift(at);
    const known = knownTeam();
    const team = { ...known, solvedMaps: [...new Set([...known.solvedMaps, ...solvedMaps])] };
    const sent = send(team, { mapId, characterId: 1 }, 0).state;
    const run = {
      ...sent.run,
      // One tenth under the start: today one pixel of frost.
      body: { ...sent.run.body, temperature: 36.9 },
    };
    const state = setPaused({ ...sent, run }, true).state;
    const save = savedGame(withSaveTime(state, Date.now()));
    console.log(name, solvedMaps.join(), loadSavedGame(save).ok, loadSavedGame(save).reason ?? "");
    return [name, save];
  }),
);

for (const [name, save] of Object.entries(states)) {
  writeFileSync(
    `${outDir}/shot-${name}.js`,
    `async (page) => {
  const origin = ${JSON.stringify(origin)};
  const headers = { Origin: origin };
  await page.goto(origin);
  const email = "frost-${name}-" + Date.now() + "@example.test";
  const password = "a password for the tests";
  const made = await page.request.post(origin + "/api/accounts", { headers, data: { email, password, passwordConfirmation: password } });
  if (made.status() !== 201) throw new Error("account " + made.status());
  const put = await page.request.put(origin + "/api/saved-game", { headers, data: { ...${JSON.stringify(save)}, basedOn: 0 } });
  if (put.status() !== 200) throw new Error("save " + put.status() + " " + (await put.text()));
  await page.clock.install();
  await page.reload();

  await page.getByRole("button", { name: /Wznów/ }).first().waitFor();
  await page.clock.pauseAt(new Date(Date.now() + 60000));

  await page.locator(".scene canvas").waitFor();
  const skip = page.getByRole("button", { name: "Pomiń samouczek" });
  if (await skip.count()) await skip.click();
  await page.getByRole("button", { name: /Wznów/ }).first().click();
  await page.clock.runFor(400);
  await page.waitForTimeout(600);
  await page.locator(".scene").screenshot({ path: ".playwright-cli/frost-${name}.png" });
  const read = await page.evaluate(() => {
    const gl = document.querySelector(".scene canvas").getContext("webgl2");
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    return { renderer: gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER), still: document.querySelector(".scene .scene-still") !== null, temperature: document.body.innerText.match(/[0-9]+,[0-9] °C/)?.[0] };
  });
  await page.clock.resume();
  return read;
}
`,
  );
}
