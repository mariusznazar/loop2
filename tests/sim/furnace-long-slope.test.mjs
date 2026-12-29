// The two reference programs of „Zbocze — długi stok”, one for the pickaxe and one for the iron
// pickaxe: a craftsman camps by the ore, sharpens the pickaxe and makes two swords at the furnace that
// lies far from it (D-997). On the map sharpening beats doing without it and making new pickaxes
// (D-959), and the program of the first furnace map does not suffice for it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import { craftsmanGame } from "./furnace-fixture.mjs";
import {
  REFERENCE_PROGRAM_NEEDS,
  slopeFurnaceSword,
  slopeLongIronSwords,
  slopeLongNewPickaxes,
  slopeLongSwords,
} from "./reference-programs.mjs";

const SENT = { mapId: "slopeLong", characterId: 1 };
const FIRST_REAL_MS = 1_760_000_000_000;
/** A streak that a loss of health breaks starts again, so a map run may end long after minute 240. */
const MINUTES = 4000;
/** The seeds, each the send of one real time, named here: both programs solve the map on each. */
const SEEDS = [5, 9, 14];
/** The seeds of the comparisons, the same for every program compared. */
const COMPARED_SEEDS = Array.from({ length: 60 }, (_, index) => index + 1);
/** Practice near that which the maps before this one give a craftsman (D-438), in what the programs lean on. */
const PRACTICE = {
  exploration: 40,
  smallItemGathering: 691,
  eating: 282,
  oneHandedCombat: 111,
  toolCrafting: 49,
  fireStriking: 131,
};

/**
 * A craftsman who holds „Ostrzenie” and the ranks his practice reaches of the branches the program
 * names, and wears its gear.
 */
const ready = (program, { branches, gear }) =>
  craftsmanGame({
    program,
    solvedMaps: ["forestEdge", "slope", "slopeGully", "slopeFurnace"],
    practice: PRACTICE,
    gear,
    bought: ["sharpening", ...branches],
  });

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

/** How many of the compared seeds `program` solves the map on, for the character of the needs `id`. */
function solved(program, id) {
  const state = ready(program, REFERENCE_PROGRAM_NEEDS[id]);
  return COMPARED_SEEDS.filter((seed) => {
    const sent = send(state, SENT, FIRST_REAL_MS + seed).state;
    return advanceMinutes(sent, MINUTES).state.run.completion !== null;
  }).length;
}

const withoutSharpening = (program) => ({
  ...program,
  groups: program.groups.map((group) => ({
    ...group,
    rules: group.rules.filter((rule) => rule.action.kind !== "sharpen"),
  })),
});

/** The program of the first furnace map holding `pickaxe`, with only the number of swords changed to 2. */
const firstMapForTwo = (pickaxe) =>
  JSON.parse(
    JSON.stringify(slopeFurnaceSword)
      .replaceAll('"item":"sword","value":1', '"item":"sword","value":2')
      .replaceAll('"item":"pickaxe"', `"item":"${pickaxe}"`),
  );

const places = (program) =>
  program.tripPlan.take.reduce((sum, { count }) => sum + count, 0);

for (const [pickaxe, id, program] of [
  ["pickaxe", "slopeLongSwords", slopeLongSwords],
  ["ironPickaxe", "slopeLongIronSwords", slopeLongIronSwords],
])
  test(`on Zbocze — długi stok sharpening the ${pickaxe} beats doing without and making new pickaxes, and the first furnace map's program wins at most half as much`, () => {
    // decision: D-959 "On a map with ore, a program that sharpens the pickaxe solves a larger share of the map runs than the same program without sharpening, and than a program that makes new pickaxes instead and takes as many places of the backpack"
    // decision: D-959 "All of this holds with the iron pickaxe as with the pickaxe, and no map with ore takes an iron pickaxe from the chest into a map run on it (D-187)."
    const remaking = slopeLongNewPickaxes(pickaxe);
    assert.equal(places(remaking), places(program), "precondition");
    const own = solved(program, id);
    const without = solved(withoutSharpening(program), id);
    const remade = solved(remaking, id);
    const first = solved(firstMapForTwo(pickaxe), id);
    const of = `of ${COMPARED_SEEDS.length}`;
    assert.ok(own > without, `${own} sharpening, ${without} without, ${of}`);
    assert.ok(own > remade, `${own} sharpening, ${remade} remaking, ${of}`);
    assert.ok(
      2 * first <= own,
      `${first} by the first map's program, ${own} by its own, ${of}`,
    );
  });
