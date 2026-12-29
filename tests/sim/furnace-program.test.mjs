// The reference program of „Zbocze — stary piec”: a craftsman with a pickaxe, a rope and clothes from
// home walks to the furnace, lights it and keeps it burning, extracts the ore, sharpens the pickaxe,
// makes the sword and stays alive for the streak of the map (D-997).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import { craftsmanGame } from "./furnace-fixture.mjs";
import {
  REFERENCE_PROGRAM_NEEDS,
  slopeFurnaceSword,
} from "./reference-programs.mjs";

const SENT = { mapId: "slopeFurnace", characterId: 1 };
const FIRST_REAL_MS = 1_760_000_000_000;
/** A streak that a loss of health breaks starts again, so a map run may end long after minute 240. */
const MINUTES = 3000;
/** The seeds, each the send of one real time, named here: the program solves the map on each. */
const SEEDS = [5, 7, 12, 18, 21];

const { gear, branches } = REFERENCE_PROGRAM_NEEDS.slopeFurnaceSword;
/** Practice near that which the maps before this one give a craftsman (D-438), in what the program leans on. */
const PRACTICE = {
  toolCrafting: 46,
  smallItemGathering: 666,
  eating: 273,
  fireStriking: 127,
};
/** A craftsman who holds „Ostrzenie” and every rank of the branches the program names. */
const ready = () =>
  craftsmanGame({
    program: slopeFurnaceSword,
    solvedMaps: ["forestEdge", "slopeGully"],
    practice: PRACTICE,
    gear,
    bought: ["sharpening", ...branches],
  });

test("the reference program of Zbocze — stary piec solves its map with a sword made at the furnace it keeps burning", () => {
  const state = ready();
  const [character] = state.team.characters;
  assert.equal(
    character.skills.toolCrafting.ranks.sharpening,
    1,
    "precondition",
  );
  for (const item of gear)
    assert.equal(
      character.gear[ITEMS[item].fits],
      item,
      `precondition: ${item}`,
    );
  for (const seed of SEEDS) {
    const sent = send(state, SENT, FIRST_REAL_MS + seed).state;
    const { run } = advanceMinutes(sent, MINUTES).state;
    assert.notEqual(run.completion, null, `seed ${seed} is solved`);
    assert.equal(run.character.backpack.sword, 1, `seed ${seed}: a sword`);
    for (const action of [
      "walkToFurnace",
      "lightFurnace",
      "feedFurnace",
      "chip",
      "sharpen",
    ])
      assert.ok(run.minutesByAction[action] > 0, `seed ${seed}: ${action}`);
  }
});
