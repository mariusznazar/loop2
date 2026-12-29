// Sharpening the iron pickaxe on the maps with ore that lie before the first furnace thing: a
// craftsman who holds it from the start solves more map runs with the sharpening rule of the reference
// program of the map than without it (D-959). The measurement gives him the pickaxe in the gear, since
// the balance instrument makes no furnace thing on these maps.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import { craftsmanGame } from "./furnace-fixture.mjs";
import {
  REFERENCE_PROGRAM_NEEDS,
  slopeFurnaceSword,
  slopeGullyNineOre,
  slopeGullyOre,
} from "./reference-programs.mjs";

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

/** How many of the named seeds `program` solves the map on. */
function solved(mapId, before, program, ranks, gear, moreUses) {
  const state = craftsmanGame({
    program,
    solvedMaps: ["forestEdge", before],
    practice: PRACTICE,
    gear,
    ranks,
    moreUses,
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
