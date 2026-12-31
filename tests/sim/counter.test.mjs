// „Kontra” (D-144, D-498): „Odskocz” with a bought rank also takes 2 health of the creature for each rank
// at each successful dodge, only while the character holds no shield in the second hand; the damage ends
// a fight as a blow does, wears no weapon and gives no practice. Every expected number is written out by
// hand: the wolf has 24 health, bites for 4 and leaps for 10. Seed 1 draws a successful dodge of the
// character in each of the first six rounds, seed 2 success, failure, success, and seed 24 failure,
// failure, success.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const DODGE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "dodge" },
});

const shield = (blows) => ({
  kind: "hideShield",
  numbers: { reduction: 2, blows },
  wear: 0,
});

/**
 * A map run of forest at its start that only dodges, with `rank` ranks of „Kontra”, and with `worn` in
 * the second hand, `carried` shields in the backpack and `held` in the main hand where given.
 */
function dodgingRun(
  rank,
  { seed = 1, worn = null, carried = [], held = null } = {},
) {
  const { run } = newMapRun(
    MAPS.forest,
    seed,
    DODGE,
    { mapId: "forest", characterId: 1 },
    { skills: { dodging: { practice: 1000, ranks: { counter: rank } } } },
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  const backpack = { ...run.character.backpack };
  if (worn !== null) {
    gear.secondHand = worn.kind;
    gearPieces.secondHand = worn;
  }
  if (held !== null) gear.mainHand = held;
  for (const piece of carried) backpack[piece.kind] += 1;
  return {
    ...run,
    character: {
      ...run.character,
      gear,
      gearPieces,
      backpack,
      backpackPieces: carried,
    },
  };
}

const fight = (rank, kept) =>
  resolveCombat(dodgingRun(rank, kept), "wolf", DODGE);

/** What each dodge of the first rounds dealt the creature and the health it left it. */
const wounds = (result, rounds) =>
  result.exchanges
    .slice(0, rounds)
    .map(({ creatureAction: { defence } }) => [
      defence.damage,
      defence.creatureHealth,
    ]);

test("„Kontra” takes 2 from the wolf at each successful dodge and nothing at a failed one", () => {
  // decision: D-144 "„Kontra” wounds at each successful dodge; its numbers are D-498's."
  assert.deepEqual(wounds(fight(1, { seed: 2 }), 3), [
    [2, 22],
    [0, 22],
    [2, 20],
  ]);
});

test("two ranks of „Kontra” take 4 at each dodge and end the fight, with no weapon worn and no practice but the dodge's", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand, and that damage can end the encounter (D-146), wears no weapon (D-145) and gives no practice."
  const run = dodgingRun(2, { held: "stick" });
  const result = resolveCombat(run, "wolf", DODGE);
  assert.deepEqual(wounds(result, 2), [
    [4, 20],
    [4, 16],
  ]);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 6);
  assert.equal(result.characterHealth, 100);
  assert.deepEqual(result.wear, run.character.wear);
  assert.deepEqual(result.practice, { dodging: 6 });
});

test("„Odskocz” with no rank of „Kontra” takes nothing from the wolf", () => {
  const result = fight(0);
  assert.deepEqual(wounds(result, 2), [
    [0, 24],
    [0, 24],
  ]);
});

test("with a shield in the second hand „Kontra” takes nothing, and with one in the backpack it does", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand"
  assert.deepEqual(wounds(fight(2, { worn: shield(100) }), 2), [
    [0, 24],
    [0, 24],
  ]);
  assert.deepEqual(wounds(fight(1, { carried: [shield(100)] }), 1), [[2, 22]]);
});

test("a shield that breaks in the fight no longer stops „Kontra”", () => {
  // The bites of the two failed dodges break the shield of 2 blows before the third dodge.
  const result = fight(1, { seed: 24, worn: shield(2) });
  assert.deepEqual(wounds(result, 3), [
    [0, 24],
    [0, 24],
    [2, 22],
  ]);
  assert.equal(result.gear.secondHand, null);
});

test("in every tree the points of all the levels buy less than the whole tree", () => {
  // decision: D-493 "The points that all the levels of a character skill give buy less than its whole tree"
  // One point comes with each threshold. Catches a tree of the data, of today or of a later change,
  // whose thresholds buy every rank of every branch.
  for (const [skill, { thresholds }] of Object.entries(SKILLS)) {
    const whole = Object.values(BRANCHES)
      .filter((branch) => branch.skill === skill)
      .flatMap((branch) => branch.costs)
      .reduce((sum, cost) => sum + cost, 0);
    assert.ok(
      thresholds.length < whole,
      `${skill}: ${thresholds.length} points for a tree of ${whole}`,
    );
  }
});
