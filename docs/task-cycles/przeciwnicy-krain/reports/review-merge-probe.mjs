// Probe of the meeting of a drawn attack of a journey with a journey that goes on off its screen.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceJourney, setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { send } from "../../dist/browser/sim/game.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { shownTurnOf } from "../../dist/browser/view/state-store.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { opponentOf } from "../../dist/browser/sim/opponent.js";
import { returnToJourneyEntry } from "../../dist/browser/view/screen-address.js";
import { T, always, atCamp, nobodyAttacks, setOff, tripProgram, withJourney } from "../../tests/sim/journey-fixture.mjs";
import { onStore } from "../../tests/view/store-fixture.mjs";

// A journey played by the rules from its start, held in the minute before its first attack.
function beforeAttack() {
  for (let k = 0; k < 400; k += 1) {
    let state = setOff(send(atCamp(tripProgram({}, always({ kind: "kick" }), always({ kind: "wander" }))), { mapId: "forest", characterId: 2 }, T).state, T + k);
    for (;;) {
      const next = advanceJourney(setJourneyPaused(state, false).state, 1);
      if (next.state.journey.death) break;
      if (next.events.some((e) => e.kind === "attacked")) return setJourneyPaused(state, false).state;
      state = next.state;
    }
  }
  throw new Error("none");
}
test("a drawn attack off the screen: numbers, slow clock, chronicles, sign, save", async () => {
  const start = beforeAttack();
  const map = createChronicle(start), own = createChronicle(start, "journey");
  const alone = { ...start, journey: undefined };
  const runs = [];
  await onStore(start, async ({ store, taken, sent, pass }) => {
    await pass(2000);
    const { activeCombat, minute } = store.get().journey;
    assert.equal(activeCombat.tilesToCamp > 0, true);
    console.log("fight", activeCombat, "journey", minute, "map", store.get().run.minute, "health", opponentOf(activeCombat).health, "turn", shownTurnOf(store.journey.get()), returnToJourneyEntry(store.get()).text);
    const doc = JSON.parse(JSON.stringify(store.keep().document));
    const back = loadSavedGame(doc);
    assert.ok(back.ok, JSON.stringify(back).slice(0, 200));
    assert.deepEqual(back.state?.journey.activeCombat ?? back.game.journey.activeCombat, activeCombat);
    await pass(10000);
    assert.equal(shownTurnOf(store.get()), undefined);
    await pass(60000);
    for (const t of taken) { map.record(t.result, t.before, t.copyAct); own.record(t.result, t.before, t.copyAct); }
    runs.push(store.get().run);
    const ends = taken.flatMap((t) => t.result.events.filter((e) => ["attacked", "combatEnded", "characterDied"].includes(e.kind)));
    console.log(ends.map((e) => [e.kind, e.minute]), "journey", store.get().journey.minute, !!store.get().journey.death, store.get().journey.deathSettlement, returnToJourneyEntry(store.get()).text, "saves", sent.length);
    assert.equal(map.window("combat", 50).rows.length, 0);
    assert.equal(own.window("combat", 50).rows.length, 1);
  });
  await onStore(alone, async ({ store, pass }) => { await pass(72000); runs.push(store.get().run); });
  assert.deepEqual(runs[0], runs[1]);
});
test("a hidden tab gives the same journey as one in front", async () => {
  const start = beforeAttack(), seen = [];
  await onStore(start, async ({ store, pass }) => { await pass(300000); seen.push(store.get().journey); });
  await onStore(start, async ({ store, gap }) => { await gap(300000); seen.push(store.get().journey); });
  console.log(seen.map((j) => [j.minute, j.realMsCarry, !!j.death, j.lastCombat?.attackMinute]));
  assert.equal(seen[0].minute, seen[1].minute);
});
test("an attack of an unknown creature off the screen stops the journey alone", async () => {
  const start = { ...beforeAttack(), understanding: newUnderstanding() };
  await onStore(start, async ({ store, pass }) => {
    await pass(20000);
    const { journey, run } = store.get();
    console.log(journey.minute, journey.paused, journey.discovery.creatures, run.minute, store.get().paused, returnToJourneyEntry(store.get()));
    assert.ok(journey.activeCombat);
    assert.equal(journey.paused, true);
  });
});
