// D-71, D-141: the turns of an attack under way, read ahead, are those the game resolves in M+5.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../../../dist/browser/sim/combat.js";
import { CREATURES } from "../../../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../../../dist/browser/sim/game.js";
import { switchProgram } from "../../../../dist/browser/sim/programs.js";
import { encounterTurns } from "../../../../dist/browser/sim/run-readouts.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../../../tests/sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const DODGE = programFromRules({
  condition: ALWAYS,
  action: { kind: "dodge" },
});
// This real generator state draws 0.0074537..., below every chance of attack used here.
const HIT = 35;
const SAVED_MS = 1_760_000_000_000;
/** A map each creature attacks on; a creature added to the data needs its row here. */
const MAP_OF = {
  wolf: "forestDeep",
  bear: "forestLair",
  fox: "forestRavine",
};

/**
 * The game in the minute M of an attack on `mapId`, the program `program` running, M being one
 * minute after `before`, a minute past the cooldown of the map.
 */
function attacked(
  program = KICK,
  mapId = "forestDeep",
  before = MAPS[mapId].attackers[0].cooldownMinutes,
) {
  const game = setProgram(
    createCharacter(
      { ...newKnowingGame(), solvedMaps: Object.keys(MAPS) },
      "Ala",
    ).state,
    program,
  ).state;
  const sent = send(game, { mapId, characterId: 1 }, 1000).state;
  const state = advanceMinutes(
    {
      ...sent,
      run: {
        ...sent.run,
        minute: before,
        longestStreak: before,
        minutesByAction: { ...sent.run.minutesByAction, wait: before },
        attackRandom: HIT,
        current: {
          activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
          startMinute: before - 5,
          endMinute: before + 30,
          stepTo: null,
        },
      },
    },
    1,
  ).state;
  assert.equal(state.run.activeCombat?.attackMinute, before + 1);
  return state;
}

const state = attacked();
const times = [];
for (let i = 0; i < 200; i++) {
  const fresh = { ...state };
  const from = performance.now();
  encounterTurns(fresh);
  times.push(performance.now() - from);
}
const first = times[0];
times.sort((a, b) => a - b);
console.log("first", first.toFixed(2), "median", times[100].toFixed(2), "ms");
