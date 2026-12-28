// The two reference programs of „Zbocze — długi stok”, one for the pickaxe and one for the iron
// pickaxe: a craftsman camps by the ore, sharpens the pickaxe and makes two swords at the furnace that
// lies far from it (D-997).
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
  slopeLongIronSwords,
  slopeLongSwords,
} from "./reference-programs.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const SENT = { mapId: "slopeLong", characterId: 1 };
const FIRST_REAL_MS = 1_760_000_000_000;
/** A streak that a loss of health breaks starts again, so a map run may end long after minute 240. */
const MINUTES = 4000;
/** The seeds, each the send of one real time, named here: both programs solve the map on each. */
const SEEDS = [5, 9, 14];
/** Practice near that which the maps before this one give a craftsman (D-438), in what the programs lean on. */
const PRACTICE = {
  exploration: 40,
  smallItemGathering: 691,
  eating: 282,
  oneHandedCombat: 111,
  toolCrafting: 49,
  fireStriking: 131,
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

/**
 * A game whose craftsman holds „Ostrzenie” and the ranks his practice reaches of the branches the program
 * names, wears its gear and has in the chest what its trip plan takes.
 */
function ready(program, { branches, gear }) {
  const [pickaxe, back, torso, head, legs] = gear;
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Kuba", "craftsman").state;
  const take = program.tripPlan.take;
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
        prepared(state.team.characters[0], {
          mainHand: pickaxe,
          back,
          torso,
          head,
          legs,
        }),
      ],
    },
  };
  for (const branch of ["sharpening", ...branches])
    for (let rank = 0; rank < BRANCHES[branch].costs.length; rank += 1)
      state = buyBranch(state, 1, branch).state;
  return completedByAll(state);
}

for (const [pickaxe, id, program] of [
  ["pickaxe", "slopeLongSwords", slopeLongSwords],
  ["ironPickaxe", "slopeLongIronSwords", slopeLongIronSwords],
])
  test(`the reference program of Zbocze — długi stok solves its map with two swords and the ${pickaxe} it sharpens`, () => {
    const state = ready(program, REFERENCE_PROGRAM_NEEDS[id]);
    const [{ gear, skills }] = state.team.characters;
    assert.equal(gear.mainHand, pickaxe, "precondition");
    for (const branch of [
      "sharpening",
      ...REFERENCE_PROGRAM_NEEDS[id].branches,
    ])
      assert.ok(
        skills[BRANCHES[branch].skill].ranks[branch] > 0,
        `precondition: ${branch}`,
      );
    assert.ok(MAPS.slopeLong.keepsOut.includes(pickaxe), "precondition");
    for (const seed of SEEDS) {
      const sent = send(state, SENT, FIRST_REAL_MS + seed).state;
      const { run } = advanceMinutes(sent, MINUTES).state;
      assert.notEqual(run.completion, null, `seed ${seed} is solved`);
      assert.equal(run.character.backpack.sword, 2, `seed ${seed}: the swords`);
      assert.ok(run.minutesByAction.sharpen > 0, `seed ${seed}: sharpened`);
    }
  });
