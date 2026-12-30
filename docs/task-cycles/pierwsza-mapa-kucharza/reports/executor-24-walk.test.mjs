import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceMinutes, createCharacter, send, setProgram, setPaused } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { openGame, withLocalGame } from "../../tests/browser/local-game.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { completedByAll, newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { DOCUMENT_OF_42 } from "../../tests/sim/carried-document-42.mjs";

const game = withLocalGame();
const always = { kind: "always" };
const program = programFromRules(
  { condition: { kind: "fedSatietyBelow", value: 60 }, action: { kind: "feed", item: "berry" } },
  { condition: { kind: "itemBelow", item: "berry", value: 1 }, action: { kind: "gather", resource: "berry" } },
  { condition: always, action: { kind: "walkToWanderers" } },
  { condition: always, action: { kind: "explore" } },
);
function ready() {
  let s = setProgram(newKnowingGame(), program).state;
  s = createCharacter(s, "Ala").state;
  s = createCharacter(s, "Ula").state;
  return completedByAll({ ...s, hints: { shown: Object.keys(s.hints.shown), restored: false },
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestCrossroads"] });
}
const text = (page) => page.evaluate(() => document.querySelector(".game-view > :not([hidden])").innerText);
const about = (t) => t.split("\n").filter((l) => /Minuta|tarzec|ziewczynka|wędrow|ytość|^\d+(,\d+)?$|najedz/i.test(l)).slice(0, 40);

test("run by hand, reload, loop", async () => {
  let s = send(ready(), { mapId: "forestCrossroads", characterId: 1 }, Date.now()).state;
  s = advanceMinutes(s, 12).state;
  s = { ...s, run: { ...s.run, fed: [{ satiety: 24.5, dish: null }, { satiety: 88, dish: { item: "mushroomsWithBerries", minutesLeft: 90 } }], fedStreak: 0 } };
  s = startLoop(s, { mapId: "forestCrossroads", characterId: 2 }, Date.now()).state;
  const player = await game.newPlayer();
  await player.putState(setPaused(s, true).state);
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "run", characterId: 1 });
    const first = await text(page);
    console.log("LOADED", JSON.stringify(about(first)));
    const go = page.getByRole("button", { name: "Wznów", exact: true });
    const saved = page.waitForResponse((r) => r.url().endsWith("/api/saved-game") && r.request().method() === "PUT" && r.status() === 200, { timeout: 90000 });
    await go.click();
    await page.waitForTimeout(6000);
    await page.getByRole("button", { name: /Pauza/ }).first().click().catch(() => {});
    await saved;
    const before = about(await text(page));
    console.log("BEFORE", JSON.stringify(before));
    const save = await player.readSave();
    console.log("SAVE", save.version, JSON.stringify({ m: save.game.run.minute, fed: save.game.run.fed, s: save.game.run.fedStreak, l: save.game.run.longestFedStreak, loop: save.game.loops[2].run.fed, bytes: JSON.stringify(save.game).length }));
    await page.reload();
    await page.locator(".game-view > :not([hidden])").first().waitFor();
    await page.waitForTimeout(500);
    console.log("AFTER", JSON.stringify(about(await text(page))));
    const body = await page.evaluate(() => document.body.innerText);
    assert.doesNotMatch(body, /Zapis (był|pochodził)/);
  });
});

test("a game of version 42", async () => {
  const player = await game.newPlayer();
  const held = await player.readSave();
  assert.equal(held, null);
  await player.putState(ready(), { version: 42, game: DOCUMENT_OF_42.game });
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "headquarters" });
    const body = await page.evaluate(() => document.body.innerText);
    console.log("V42", body.slice(0, 1800));
    assert.match(body, /Ula/);
  });
});
