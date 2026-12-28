// The reference program of „Zbocze — stary piec”: a craftsman with a pickaxe, a rope and clothes from
// home walks to the furnace, lights it and keeps it burning, extracts the ore, sharpens the pickaxe,
// makes the sword and stays alive for the streak of the map (D-995).
import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  keptPieceByPiece,
  pieceOfKind,
} from "../../dist/browser/sim/pieces.js";
import { buyBranch } from "../../dist/browser/sim/skills.js";
import {
  REFERENCE_PROGRAM_NEEDS,
  slopeFurnaceSword,
} from "./reference-programs.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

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
const SLOTS = {
  pickaxe: "mainHand",
  hideCarrier: "back",
  leatherTunic: "torso",
  fiberCap: "head",
  fiberLeggings: "legs",
};

/**
 * A craftsman with that practice, „Ostrzenie” and every rank of the branches the program names, wearing
 * the gear it names, with what its trip plan takes in the chest.
 */
function ready() {
  const pieces = Object.fromEntries(
    slopeFurnaceSword.tripPlan.take.map(({ item, count }) => [item, count]),
  );
  for (const item of gear) pieces[item] = 1;
  const chestPieces = Object.entries(pieces).flatMap(([item, count]) =>
    keptPieceByPiece(item)
      ? Array.from({ length: count }, () => pieceOfKind(item))
      : [],
  );
  let state = setProgram(newKnowingGame(), slopeFurnaceSword).state;
  state = createCharacter(state, "Kuba", "craftsman").state;
  const [character] = state.team.characters;
  state = {
    ...state,
    solvedMaps: ["forestEdge", "slopeGully"],
    team: {
      ...state.team,
      chest: { pieces },
      chestPieces,
      characters: [
        {
          ...character,
          skills: {
            ...character.skills,
            ...Object.fromEntries(
              Object.entries(PRACTICE).map(([skill, practice]) => [
                skill,
                { ...character.skills[skill], practice },
              ]),
            ),
          },
        },
      ],
    },
  };
  for (const branch of ["sharpening", ...branches])
    for (let rank = 0; rank < BRANCHES[branch].costs.length; rank += 1)
      state = buyBranch(state, 1, branch).state;
  for (const item of gear)
    state = putOnPiece(state, 1, SLOTS[item], item).state;
  return completedByAll(state);
}

test("the reference program of Zbocze — stary piec solves its map with a sword made at the furnace it keeps burning", () => {
  const state = ready();
  const [character] = state.team.characters;
  assert.equal(
    character.skills.toolCrafting.ranks.sharpening,
    1,
    "precondition",
  );
  for (const item of gear)
    assert.equal(character.gear[SLOTS[item]], item, `precondition: ${item}`);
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
