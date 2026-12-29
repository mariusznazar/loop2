import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send, setProgram, advanceMinutes } from "../../dist/browser/sim/game.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";
for (const [name, fire, used] of [["burning",{minutesLeft:30,emberMinutesLeft:0,embersUsed:false}],["embers",{minutesLeft:0,emberMinutesLeft:0,embersUsed:true}]])
test("attack breaks a cooking: " + name, () => {
  const game = setProgram(createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala").state,
    programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } })).state;
  const sent = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  const backpack = { ...sent.run.character.backpack, berry: 3 };
  const state = { ...sent, run: { ...sent.run, campfires: [{ at: { ...sent.run.character.at }, ...fire }],
    minute: 180, attackRandom: 35, dish: { item: "mossBrew", minutesLeft: 100 }, character: { ...sent.run.character, backpack },
    current: { activity: ruleActivity({ kind: "cookDish", item: "berrySoup" }), startMinute: 170, endMinute: 185, stepTo: null } } };
  const before = state.run.cookingRandom;
  const { state: next, events } = advanceMinutes(state, 1);
  console.log(name, JSON.stringify({ ev: events.map(e=>e.kind), cur: next.run.current, b: next.run.character.backpack.berry, s: next.run.character.backpack.berrySoup, fires: next.run.campfires, dish: next.run.dish, rnd: before === next.run.cookingRandom, pr: next.run.practice }));
});
