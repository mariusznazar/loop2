// What the fight with announced moves costs a good program: for each creature apart, with the same
// gear and no healing, the best reference program loses no more health than the best one did in the
// fight before the moves were announced.
//
// Each number of CASES was counted with this file's own fixture on the game and the reference
// programs of commit 3d32afc5d: the least health lost by a reference program that beat the creature.
// A fight that ends in the creature's leaving or in „Podmuch” beats nothing and is not counted. A set
// of gear with which no program beat a creature then, as the bear with sticks alone, has no case.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { REFERENCE_PROGRAMS } from "./reference-programs.mjs";

/** What the character goes into the fight with: what it holds, beside ten sticks, and its energy. */
const GEAR = {
  sticks: { held: {}, natureEnergy: 0 },
  "nature energy": { held: {}, natureEnergy: 100 },
  "a club": { held: { mainHand: "club" }, natureEnergy: 0 },
  "a club and a shield": {
    held: { mainHand: "club", secondHand: "hideShield" },
    natureEnergy: 100,
  },
  "a fang knife": { held: { mainHand: "fangKnife" }, natureEnergy: 0 },
};

/** The creature, the gear and the health the best program of 3d32afc5d lost. */
const CASES = [
  ["wolf", "sticks", 21],
  ["wolf", "nature energy", 21],
  ["wolf", "a club", 14],
  ["wolf", "a club and a shield", 10],
  ["wolf", "a fang knife", 14],
  ["bear", "a club", 72],
  ["bear", "a club and a shield", 60],
  ["bear", "a fang knife", 84],
  ["fox", "sticks", 48],
  ["fox", "nature energy", 40],
  ["fox", "a club", 24],
  ["fox", "a club and a shield", 18],
  ["fox", "a fang knife", 32],
];

/** The health `program` loses in a fight it wins against `creature`; Infinity where it wins none. */
function lossOf(program, creature, { held, natureEnergy }) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { hasNatureEnergy: true },
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  for (const [slot, item] of Object.entries(held)) {
    gear[slot] = item;
    gearPieces[slot] = pieceOfKind(item);
  }
  const character = {
    ...run.character,
    gear,
    gearPieces,
    backpack: { ...run.character.backpack, stick: 10 },
  };
  const result = resolveCombat(
    { ...run, character, natureEnergy },
    creature,
    program,
  );
  return result.outcome === "creatureDefeated"
    ? run.body.health - result.characterHealth
    : Infinity;
}

for (const [creature, gear, before] of CASES)
  test(`the best reference program loses to the ${creature} with ${gear} no more than ${before}`, () => {
    const best = Math.min(
      ...Object.values(REFERENCE_PROGRAMS).map((program) =>
        lossOf(program, creature, GEAR[gear]),
      ),
    );
    assert.ok(best <= before, `the best program loses ${best}`);
  });
