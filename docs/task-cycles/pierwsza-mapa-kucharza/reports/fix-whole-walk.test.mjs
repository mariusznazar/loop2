import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createCharacter, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { openGame, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { completedByAll, newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const game = withLocalGame();
const measure = (0, eval)(readFileSync(".claude/skills/loop2-play/phone-measure.js", "utf8").replace(/^\/\/.*\n/gm, "").trim().replace(/;$/, ""));
const always = { kind: "always" };
const program = programFromRules(
  { condition: { kind: "fedSatietyBelow", value: 60 }, action: { kind: "feed", item: "berry" } },
  { condition: { kind: "itemBelow", item: "berry", value: 1 }, action: { kind: "gather", resource: "berry" } },
  { condition: always, action: { kind: "walkToWanderers" } },
  { condition: always, action: { kind: "explore" } },
);
const SOLVED = ["forestEdge", "forest", "forestDeep"];

function ready(solved) {
  let s = setProgram(newKnowingGame(), program).state;
  s = createCharacter(s, "Ala").state;
  s = createCharacter(s, "Kuba", "cook").state;
  return completedByAll({
    ...s,
    hints: { shown: Object.keys(s.hints.shown), restored: false },
    solvedMaps: solved,
  });
}

async function look(page, layout, name) {
  await settled(page);
  console.log(`=== ${name} ${layout}`);
  console.log(await page.locator(".game-view > :not([hidden])").first().innerText());
  console.log("MEASURE", JSON.stringify(await measure(page)));
  const skip = page.getByRole("button", { name: "Pomiń", exact: true });
  if (await skip.isVisible()) {
    await skip.click();
    await settled(page);
    console.log("AFTER-SKIP MEASURE", JSON.stringify(await measure(page)));
  }
  await page.screenshot({ path: `.runs/fix-whole/${name}-${layout}.png` });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await settled(page);
  await page.screenshot({ path: `.runs/fix-whole/${name}-${layout}-end.png` });
}

for (const [name, solved] of [
  ["card-unsolved", SOLVED],
  ["card-solved", [...SOLVED, "forestCrossroads"]],
])
  test(name, async () => {
    const player = await game.newPlayer();
    await player.putState(ready(solved));
    await game.onPage({ layout: "phone", player }, async ({ page }) => {
      await openGame(page, game.origin(), { kind: "map", mapId: "forestCrossroads" });
      await look(page, "phone", `${name}-first`);
      await page.getByRole("button", { name: /Kuba/ }).first().tap();
      await look(page, "phone", `${name}-cook`);
    });
  });

test("report after a long absence with a loop", async () => {
  const then = Date.now() - 6 * 3600 * 1000;
  let s = ready([...SOLVED, "forestCrossroads"]);
  s = startLoop(s, { mapId: "forestCrossroads", characterId: 2 }, then).state;
  if (!s.loops[2]) throw new Error("no loop");
  for (const layout of ["phone", "computer"]) {
    const player = await game.newPlayer();
    await player.putState(s, savedGame(withSaveTime(s, then)));
    await game.onPage({ layout, player }, async ({ page }) => {
      await openGame(page, game.origin(), { kind: "headquarters" });
      await page.waitForTimeout(1500);
      await look(page, layout, "report");
    });
  }
});
