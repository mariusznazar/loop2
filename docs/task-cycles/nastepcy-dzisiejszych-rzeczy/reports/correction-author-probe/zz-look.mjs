// Copied into tests/browser/ for a run: photographs the scene of real saved states in the built game. SET picks the set.
import { test } from "node:test";
import { mkdirSync } from "node:fs";
import { send, setPaused } from "../../dist/browser/sim/game.js";
import { knownTeam, CHARACTER_ID } from "./known-game.mjs";
import { withLocalGame, openGame, settled } from "./local-game.mjs";
const SET = process.env.SET;
const OUT = `.runs/correction-author/shots/${SET}`;
mkdirSync(OUT, { recursive: true });
const game = withLocalGame();
const stateOf = (mapId, action, minutesLeft) => {
  const sent = setPaused(send(knownTeam(), { mapId, characterId: CHARACTER_ID }, 0).state, true).state;
  const { run } = sent;
  return { ...sent, run: { ...run,
    campfires: minutesLeft === undefined ? [] : [{ at: run.character.at, minutesLeft }],
    current: { activity: action === null ? { kind: "wait" } : { kind: "rule", ruleId: 1, action }, startMinute: run.minute, endMinute: run.minute + 10, stepTo: action?.kind.startsWith("walkTo") ? { q: run.character.at.q + 1, r: run.character.at.r } : null } } };
};
const g = (target) => ({ kind: "gather", resource: target });
const SETS = {
  maps: ["forestEdge","forest","forestDeep","forestDeep4","forestPack","forestClearcut","wasteland","wastelandDen","forestLair","forestRavine","deadZone","slope","slopeRidge","wastelandDen2","slopeRidge3","forestPack3"]
    .flatMap((m) => [[`${m}-full`, m, { kind: "feedCampfire", item: "stick" }, 60], [`${m}-low`, m, null, 10]]),
  acts: ["stick","berry","moss","fiber"].map((r) => [`gather-${r}`, "forest", g(r), 60])
    .concat([
      ["craftCampfire", "forest", { kind: "craftCampfire" }, undefined], ["lightCampfire", "forest", { kind: "lightCampfire" }, 0],
      ["feedCampfire", "forest", { kind: "feedCampfire", item: "stick" }, 60], ["feedLow", "forest", { kind: "feedCampfire", item: "stick" }, 10],
      ["eat", "forest", { kind: "eat", item: "berry" }, 60],
      ["walkTo", "forest", { kind: "walkTo", resource: "stick" }, 60], ["walkToCampfire", "forest", { kind: "walkToCampfire" }, 60],
    ]),
};
test("look", async () => {
  const player = await game.newPlayer();
  for (const [name, mapId, action, fire] of SETS[SET]) {
    await player.putState(stateOf(mapId, action, fire));
    for (const layout of (process.env.LAYOUTS ?? "phone").split(","))
      await game.onPage({ layout, player }, async ({ page }) => {
        await openGame(page, game.origin(), { kind: "run", characterId: CHARACTER_ID });
        await page.addStyleTag({ content: ".scene-picture[data-paused]{filter:none !important}" });
        await page.locator(".scene canvas").waitFor();
        await settled(page); await page.waitForTimeout(300);
        await page.locator(".scene").screenshot({ path: `${OUT}/${name}-${layout}.png` });
        if (process.env.MOTION) {
          await page.emulateMedia({ reducedMotion: "no-preference" });
          await page.getByRole("button", { name: "Wznów" }).first().click();
          for (let i = 0; i < 6; i += 1) { await page.waitForTimeout(220); await page.locator(".scene").screenshot({ path: `${OUT}/${name}-${layout}-m${i}.png` }); }
        }
      });
  }
});
