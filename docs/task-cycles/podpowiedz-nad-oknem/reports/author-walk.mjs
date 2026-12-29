// Walk of the change in the running game: a hint's „Rozumiem” with something open under it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createCharacter, newGame, send, setPaused, setProgram } from "../../dist/browser/sim/game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

import { openGame, withLocalGame } from "../../tests/browser/local-game.mjs";

const state = () => {
  const program = programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } });
  const made = setProgram(createCharacter(newGame(), "Ala").state, program).state;
  const sent = send(made, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
  const paused = setPaused(sent, true).state;
  const cold = { ...paused.run, body: { ...paused.run.body, temperature: 34.5 } };
  return { ...paused, run: cold, hints: { shown: Object.keys(HINTS).filter((id) => id !== "chill"), restored: false } };
};
const game = withLocalGame();
const hint = (page) => page.locator(".tutorial-step");
const CASES = [
  ["large map window", (p) => p.getByRole("button", { name: "Powiększ" }), ".map-window"],
  ["menu Konto", (p) => p.getByRole("button", { name: "Konto" }), ".account-menu-block"],
  ["menu more", (p) => p.getByRole("button", { name: "Więcej" }).first(), ".more-menu-block"],
];
for (const [name, opener, block] of CASES)
  for (const how of ["Rozumiem", "text"]) {
    test(`${name}: a press on ${how} of the hint`, async () => {
      const player = await game.newPlayer();
      await player.putState(state());
      await game.onPage({ layout: name === "menu more" ? "phone" : "computer", player }, async ({ page }) => {
        await openGame(page, game.origin(), { kind: "run", characterId: 1 });
        await hint(page).waitFor({ timeout: 8000 }).catch(async (e) => { await page.screenshot({ path: ".runs/author/fail.png" }); throw e; });
        await opener(page).click();
        await page.locator(block).waitFor();
        if (how === "text") {
          await hint(page).locator("h2").click();
          assert.equal(await hint(page).count(), 1);
        } else {
          await hint(page).getByRole("button", { name: "Rozumiem" }).click();
          await hint(page).waitFor({ state: "detached" });
        }
        assert.equal(await page.locator(block).count(), 1, `${name} stays`);
        if (name === "large map window" && how === "Rozumiem") {
          await page.screenshot({ path: ".runs/author/map-window-after.png" });
          await page.mouse.click(5, 700);
          assert.equal(await page.locator(block).count(), 0, "a click beside still closes it");
        }
      });
    });
  }
