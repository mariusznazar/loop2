import { test } from "node:test";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { withLocalGame, openGame, settled } from "../../tests/browser/local-game.mjs";
import { attackedRun } from "../../tests/sim/attack-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { setPaused } from "../../dist/browser/sim/game.js";
const A = { kind: "always" };
const out = ".runs/executor-18/shots";
mkdirSync(out, { recursive: true });
const game = withLocalGame();
for (const [creature, mapId] of [ ["bear", "forestLair"] ])
  test(creature, async () => {
    const program = programFromRules(
      { condition: A, action: { kind: "dodge" } },
      { condition: A, action: { kind: "kick" } },
    );
    const state = setPaused(attackedRun(program, { mapId }), true).state;
    const player = await game.newPlayer();
    await player.putState(state);
    await game.onPage({ layout: "desktop", player }, async ({ page }) => {
      const read = () => page.evaluate(() => ({
        minute: document.body.innerText.match(/Minuta[^\n]*/)?.[0],
        opponent: document.querySelector(".opponent-row")?.innerText.replace(/\s+/g, " "),
        body: document.querySelector(".body-row")?.innerText.replace(/\s+/g, " "),
        note: document.body.innerText.match(/[^\n]*(nową wersję|uszkodzony)[^\n]*/)?.[0] ?? null,
      }));
      const button = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
      await openGame(page, game.origin(), { kind: "run", characterId: 1 });
      console.log(creature, "opened", await read());
      await button("Wznów").click();
      await page.waitForFunction((from) => Number(document.body.innerText.match(/Minuta (\d+)/)?.[1]) >= from, state.run.minute + 2, { timeout: 120000 });
      const saved = page.waitForResponse((r) => r.request().method() === "PUT" && r.url().endsWith("/api/saved-game") && r.status() === 200);
      await button("Pauza").click();
      await saved;
      await settled(page);
      const before = await read();
      const doc = await player.readSave();
      assert.equal(doc.version, 47);
      assert.ok(doc.game.run.activeCombat, "in the middle of the fight");
      const loaded = loadSavedGame(doc);
      assert.equal(loaded.ok, true);
      const expected = encounterTurns(loaded.state).result;
      assert.deepEqual(expected, encounterTurns(state).result, "same fight as before the save");
      await page.screenshot({ path: `${out}/${creature}-before.png` });
      await page.reload();
      await button("Wznów").waitFor();
      await settled(page);
      const after = await read();
      await page.screenshot({ path: `${out}/${creature}-after.png` });
      console.log(creature, "before", before, "\nafter", after);
      const fromMinute = doc.game.run.minute;
      await button("Wznów").click();
      await page.waitForFunction((to) => Number(document.body.innerText.match(/Minuta (\d+)/)?.[1]) >= to, doc.game.run.activeCombat.resolveMinute, { timeout: 180000 });
      const again = page.waitForResponse((r) => r.request().method() === "PUT" && r.url().endsWith("/api/saved-game") && r.status() === 200).catch(() => null);
      if (await button("Pauza").isVisible()) await button("Pauza").click();
      await again;
      const done = await player.readSave();
      console.log(creature, "rounds", expected.exchanges.length, "outcome", expected.outcome, "reactions", expected.exchanges.map((e) => e.characterAction?.reaction?.kind + ":" + e.characterAction?.reaction?.avoided + "/" + e.creatureAction?.defence?.kind + ":" + e.creatureAction?.defence?.avoided).join(" "));
      assert.deepEqual(done.game.run.lastCombat.result, JSON.parse(JSON.stringify(expected)));
      await page.reload();
      await settled(page);
      await page.waitForTimeout(1500);
      const last = await read();
      const text = await page.evaluate(() => [...document.querySelectorAll("*")].filter((e) => !e.children.length || e.tagName === "P").map((e) => e.innerText).find((t) => /^Napada/.test(t ?? "")));
      console.log(creature, "after the fight", last, "\nparagraph", text?.slice(0, 400), fromMinute);
      await page.screenshot({ path: `${out}/${creature}-ended.png` });
    });
  });
