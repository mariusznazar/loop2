import assert from "node:assert/strict";
import { test } from "node:test";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { HEADQUARTERS } from "../../tests/sim/saved-game-fixture.mjs";
import { openGame, withLocalGame, goTo, OPEN_SCREEN } from "../../tests/browser/local-game.mjs";

const { origin, newPlayer, onPage } = withLocalGame();

for (const [name, waiting] of [
  ["sound wait", { mapId: "forest", seed: 77, sinceMs: Date.now() }],
  ["damaged wait", {}],
])
  for (const layout of ["computer", "phone"]) test(`${name} ${layout}`, async () => {
    const player = await newPlayer();
    const document = structuredClone(HEADQUARTERS);
    const [ala] = document.game.team.characters;
    ala.skills.exploration.practice = 3;
    Object.assign(document.game.loops[1], { run: null, waiting, practice: { exploration: 4 } });
    await player.putState(loadSavedGame(HEADQUARTERS).state, { version: 37, game: document.game });
    await onPage({ layout, player }, async ({ page }) => {
      await openGame(page, origin(), { kind: "headquarters" });
      const text = await page.locator("body").innerText();
      console.log(name, layout, JSON.stringify(text.split("\n").filter((line) => /wersj|uszkodz|zako|Przepad/.test(line))));
      await goTo(page, { kind: "character", characterId: 1 });
      const screen = await page.locator(OPEN_SCREEN).first().innerText();
      console.log(name, layout, "gear shown", screen.includes("2 z 9 miejsc"), screen.includes("15/20"));
    });
    let held = await player.readSave();
    for (let i = 0; i < 50 && held.version === 37; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      held = await player.readSave();
    }
    const [kept] = held.game.team.characters;
    console.log(name, "held version", held.version, JSON.stringify({ gear: kept.gear, exploration: kept.skills.exploration, loops: held.game.loops, chest: held.game.team.chest }));
    assert.ok(held);
  });
