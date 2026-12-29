// Review: what a real browser hits under .tutorial-window-dim with the large map window open. From a built checkout:
// copy to .runs/<dir>/dim.test.mjs, then: node --test .runs/<dir>/dim.test.mjs
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createCharacter, newGame, send, setPaused, setProgram } from "../../dist/browser/sim/game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { openGame, withLocalGame } from "../../tests/browser/local-game.mjs";
const game = withLocalGame();
test("hit targets under the dimming", async () => {
  const program = programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } });
  const made = setProgram(createCharacter(newGame(), "Ala").state, program).state;
  const sent = send(made, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
  const state = { ...setPaused(sent, true).state, hints: { shown: Object.keys(HINTS), restored: false } };
  const player = await game.newPlayer();
  await player.putState(state);
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "run", characterId: 1 });
    await page.getByRole("button", { name: "Powiększ" }).click();
    await page.locator(".map-window").waitFor();
    const out = await page.evaluate(() => {
      const dim = document.createElement("div");
      dim.className = "tutorial-window-dim";
      document.body.append(dim);
      const seen = {};
      for (let x = 2; x < innerWidth; x += 20)
        for (let y = 2; y < innerHeight; y += 20) {
          const e = document.elementFromPoint(x, y);
          let top = e;
          while (top.parentElement && top.parentElement !== document.body) top = top.parentElement;
          const key = `${e.closest(".over-screen") ? "in the map window" : e.closest("[data-tutorial-reach]") ? "in a part out of reach" : "outside the window, press is let through"}; child of body: ${top.tagName}#${top.id}.${top.className}`;
          seen[key] = (seen[key] ?? 0) + 1;
        }
      return { seen, size: [innerWidth, innerHeight], body: [...document.body.children].map((c) => `${c.tagName}#${c.id}.${c.className}`) };
    });
    console.log(JSON.stringify(out, null, 1));
  });
});
