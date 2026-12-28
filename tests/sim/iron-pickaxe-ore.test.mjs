// Sharpening the iron pickaxe on the maps with ore that lie before the first furnace thing: a
// craftsman who holds it from the start solves more map runs with the sharpening rule of the reference
// program of the map than without it (D-959). The measurement gives him the pickaxe in the gear, since
// the balance instrument makes no furnace thing on these maps.
import assert from "node:assert/strict";
import { test } from "node:test";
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
import {
  REFERENCE_PROGRAM_NEEDS,
  slopeFurnaceSword,
  slopeGullyNineOre,
  slopeGullyOre,
} from "./reference-programs.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const FIRST_REAL_MS = 1_760_000_000_000;
/** A streak that a loss of health breaks starts again, so a map run may end long after minute 240. */
const MINUTES = 4000;
/** The seeds, each the send of one real time, named here: the same for both programs of a comparison. */
const SEEDS = Array.from({ length: 60 }, (_, index) => index + 1);
/** Practice near that which the maps before these give a craftsman (D-438), in what the programs lean on. */
const PRACTICE = {
  toolCrafting: 46,
  smallItemGathering: 666,
  eating: 273,
  fireStriking: 127,
};
/**
 * The branches of the comparison beside those of the program, each in full: „Hartowanie” adds 5 uses a
 * rank to an iron pickaxe as it is made, so the one he holds carries 10 more.
 */
const SETTINGS = [
  { name: "no more branches", branches: [], moreUses: 0 },
  { name: "„Hartowanie”", branches: ["tempering"], moreUses: 10 },
  { name: "„Bogata żyła”", branches: ["richVein"], moreUses: 0 },
];
const SLOTS = {
  ironPickaxe: "mainHand",
  hideCarrier: "back",
  leatherTunic: "torso",
  fiberCap: "head",
  fiberLeggings: "legs",
};

/**
 * `program` for the iron pickaxe: each rule that puts on or sharpens the pickaxe stands before itself
 * for the iron one, so that he still makes and uses a pickaxe where the iron one breaks. Without
 * `sharpening` no rule sharpens anything.
 */
function ironized(program, sharpening) {
  let { nextRuleId } = program;
  const groups = program.groups.map((group) => ({
    ...group,
    rules: group.rules
      .filter((rule) => sharpening || rule.action.kind !== "sharpen")
      .flatMap((rule) => {
        const { kind, item } = rule.action;
        if ((kind !== "equip" && kind !== "sharpen") || item !== "pickaxe")
          return [rule];
        const iron = JSON.parse(
          JSON.stringify(rule).replaceAll('"pickaxe"', '"ironPickaxe"'),
        );
        return [iron, { ...rule, id: nextRuleId++ }];
      }),
  }));
  return { ...program, groups, nextRuleId };
}

/** The character with that practice, every rank of `branches` and the gear `worn`. */
function prepared(character, branches, worn, moreUses) {
  const skills = structuredClone(character.skills);
  for (const [skill, practice] of Object.entries(PRACTICE))
    skills[skill].practice = practice;
  for (const branch of branches)
    skills[BRANCHES[branch].skill].ranks[branch] =
      BRANCHES[branch].costs.length;
  const gear = { ...character.gear };
  const gearPieces = { ...character.gearPieces };
  for (const item of worn) {
    const piece = keptPieceByPiece(item) ? pieceOfKind(item) : null;
    if (item === "ironPickaxe") piece.numbers.uses += moreUses;
    gear[SLOTS[item]] = item;
    gearPieces[SLOTS[item]] = piece;
  }
  return { ...character, skills, gear, gearPieces };
}

/** How many of the named seeds `program` solves the map on. */
function solved(mapId, before, program, branches, worn, moreUses) {
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Kuba", "craftsman").state;
  const { take } = program.tripPlan;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", before],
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
        prepared(state.team.characters[0], branches, worn, moreUses),
      ],
    },
  });
  return SEEDS.filter((seed) => {
    const sent = send(state, { mapId, characterId: 1 }, FIRST_REAL_MS + seed);
    return advanceMinutes(sent.state, MINUTES).state.run.completion !== null;
  }).length;
}

for (const [mapId, before, program, id] of [
  ["slopeGully", "slope", slopeGullyOre, "slopeGullyOre"],
  ["slopeGully2", "slopeGully", slopeGullyNineOre, "slopeGullyNineOre"],
  ["slopeFurnace", "slopeGully", slopeFurnaceSword, "slopeFurnaceSword"],
])
  for (const { name, branches, moreUses } of SETTINGS)
    test(`sharpening the iron pickaxe solves more map runs of ${mapId} with ${name}`, () => {
      // decision: D-959 "All of this holds with the iron pickaxe as with the pickaxe, and no map with ore takes an iron pickaxe from the chest into a map run on it (D-187)."
      const needs = REFERENCE_PROGRAM_NEEDS[id];
      const worn = needs.gear.map((item) =>
        item === "pickaxe" ? "ironPickaxe" : item,
      );
      const bought = ["sharpening", ...needs.branches, ...branches];
      const [withIt, without] = [true, false].map((sharpening) =>
        solved(
          mapId,
          before,
          ironized(program, sharpening),
          bought,
          worn,
          moreUses,
        ),
      );
      assert.ok(
        withIt > without,
        `${withIt} with sharpening, ${without} without, of ${SEEDS.length}`,
      );
    });
