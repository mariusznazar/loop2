// The reference program of „Zbocze — kuźnia pod granią”: a craftsman brings twelve pieces of ore from home,
// warms at the furnace, takes the hides of the wolves that attack him there and makes a sword and a
// breastplate (D-997).
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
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
  slopeForgeArms,
} from "./reference-programs.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const SENT = { mapId: "slopeForge", characterId: 1 };
const FIRST_REAL_MS = 1_760_000_000_000;
/** A streak that a loss of health breaks starts again, so a map run may end long after minute 240. */
const MINUTES = 3000;
/** The seeds, each the send of one real time, named here: the program solves the map on each. */
const SEEDS = [3, 6, 9];
/** Practice near that which the maps before this one give a craftsman (D-438), in what the programs lean on. */
const PRACTICE = {
  exploration: 40,
  smallItemGathering: 691,
  eating: 282,
  oneHandedCombat: 111,
};

/** The character with that practice, wearing `gear`, an item by its slot. */
function prepared(character, gear) {
  const skills = structuredClone(character.skills);
  for (const [skill, practice] of Object.entries(PRACTICE))
    skills[skill].practice = practice;
  const slots = { ...character.gear };
  const gearPieces = { ...character.gearPieces };
  for (const [slot, item] of Object.entries(gear)) {
    slots[slot] = item;
    gearPieces[slot] = keptPieceByPiece(item) ? pieceOfKind(item) : null;
  }
  return { ...character, skills, gear: slots, gearPieces };
}

const SLOTS = {
  club: "mainHand",
  hideShield: "secondHand",
  hideCarrier: "back",
  leatherTunic: "torso",
  fiberCap: "head",
  fiberLeggings: "legs",
};

const { gear, branches } = REFERENCE_PROGRAM_NEEDS.slopeForgeArms;

/**
 * A game whose craftsman holds the ranks his practice reaches of the branches the program names, wears its
 * gear and has in the chest what its trip plan takes.
 */
function ready() {
  let state = setProgram(newKnowingGame(), slopeForgeArms).state;
  state = createCharacter(state, "Kuba", "craftsman").state;
  const { take } = slopeForgeArms.tripPlan;
  state = {
    ...state,
    solvedMaps: ["forestEdge", "slope", "slopeGully", "slopeFurnace"],
    team: {
      ...state.team,
      chest: {
        pieces: Object.fromEntries(
          take.map(({ item, count }) => [item, count]),
        ),
      },
      chestPieces: take
        .filter(({ item }) => keptPieceByPiece(item))
        .map(({ item }) => pieceOfKind(item)),
      characters: [
        prepared(
          state.team.characters[0],
          Object.fromEntries(gear.map((item) => [SLOTS[item], item])),
        ),
      ],
    },
  };
  for (const branch of branches)
    for (let rank = 0; rank < BRANCHES[branch].costs.length; rank += 1)
      state = buyBranch(state, 1, branch).state;
  return completedByAll(state);
}

test("the reference program of Zbocze — kuźnia pod granią solves its map with a sword and a breastplate of the ore it brings and the hides of the wolves there", () => {
  const state = ready();
  const [{ skills }] = state.team.characters;
  for (const branch of branches)
    assert.ok(
      skills[BRANCHES[branch].skill].ranks[branch] > 0,
      `precondition: ${branch}`,
    );
  for (const item of ["sword", "breastplate", "wolfHide"])
    assert.ok(MAPS.slopeForge.keepsOut.includes(item), "precondition");
  for (const seed of SEEDS) {
    const sent = send(state, SENT, FIRST_REAL_MS + seed).state;
    assert.equal(sent.run.character.backpack.ore, 12, "precondition: the ore");
    const { run } = advanceMinutes(sent, MINUTES).state;
    assert.notEqual(run.completion, null, `seed ${seed} is solved`);
    const { sword, breastplate } = run.character.backpack;
    assert.deepEqual(
      { sword, breastplate },
      { sword: 1, breastplate: 1 },
      `seed ${seed}`,
    );
    for (const action of ["walkToFurnace", "lightFurnace"])
      assert.ok(run.minutesByAction[action] > 0, `seed ${seed}: ${action}`);
  }
});
