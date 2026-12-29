// „Kontra” (D-144, D-498): „Odskocz” with a bought rank also takes 2 health of the creature for each rank,
// at the moment of the dodge, only while the character holds no shield in the second hand; the damage ends
// a fight as a blow does, wears no weapon and gives no practice. Every expected number is written out by
// hand: the wolf has 24 health, strikes 7 and dodges below 8 health, „Odskocz” takes 5 off the wolf's
// next strike, a character starts with 100 health, and the wolf acts first in each turn.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { branchRank } from "../../dist/browser/sim/skills.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const DODGE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "dodge" },
});

/** The skills of „Unik przed ciosem” with the ranks given, with practice enough for every tier. */
const dodging = (ranks) => ({ dodging: { practice: 1000, ranks } });

const shield = (blows) => ({
  kind: "hideShield",
  numbers: { reduction: 2, blows },
  wear: 0,
});

/**
 * A map run of forest at its start that only dodges, with `skills`, and with `worn` in the second hand,
 * `carried` shields in the backpack and `held` in the main hand where given.
 */
function dodgingRun(skills, { worn = null, carried = [], held = null } = {}) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    DODGE,
    { mapId: "forest", characterId: 1 },
    { skills },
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

const fight = (skills, kept) =>
  resolveCombat(dodgingRun(skills, kept), "wolf", DODGE);

/** The damage of the character's actions and the creature's health after them, in the first turns. */
const dodges = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map(({ characterAction }) => [
      characterAction.damage,
      characterAction.creatureHealth,
    ]);

test("„Odskocz” with one rank of „Kontra” takes 2 from the wolf at each dodge and beats it in the twelfth turn", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand"
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // Catches a counter that never reaches the wolf. The wolf bites 7, then 7 - 5 = 2 in the turns 2 to 9,
  // and dodges from the turn 10, its health then below 8: 100 - 7 - 8 * 2 = 77.
  const result = fight(dodging({ counter: 1 }));
  assert.deepEqual(dodges(result, 3), [
    [2, 22],
    [2, 20],
    [2, 18],
  ]);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 12);
  assert.equal(result.creatureHealth, 0);
  assert.equal(result.characterHealth, 77);
});

test("two ranks of „Kontra” take 4 from the wolf at each dodge", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // Catches a counter of one rank whatever the number of ranks bought: 24 / 4 = 6 turns.
  const result = fight(dodging({ counter: 2 }));
  assert.deepEqual(dodges(result, 2), [
    [4, 20],
    [4, 16],
  ]);
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 6);
  assert.equal(result.characterHealth, 85);
});

test("the counter of a character with „Rozbłysk” that beats the wolf ends the turn with no action of the wolf", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand, and that damage can end the encounter (D-146)"
  // Catches a counter that is taken after the turn, so the beaten wolf still acts in it.
  const result = fight({
    ...dodging({ counter: 2 }),
    sparkSpell: { practice: 1000, ranks: { firstBlow: 1 } },
  });
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 6);
  assert.equal(result.exchanges[5].creatureAction, null);
});

test("„Odskocz” with no rank of „Kontra” takes nothing from the wolf", () => {
  // Catches a dodge that deals damage without a bought rank.
  const result = fight(dodging({ agileDodge: 1 }));
  assert.deepEqual(dodges(result, 3), [
    [0, 24],
    [0, 24],
    [0, 24],
  ]);
  assert.equal(result.creatureHealth, 24);
  assert.equal(result.outcome, "creatureDeparted");
});

test("with a shield in the second hand „Kontra” takes nothing from the wolf", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand"
  // Catches a counter that does not read the second hand.
  const result = fight(dodging({ counter: 2 }), { worn: shield(100) });
  assert.ok(
    result.exchanges.every((exchange) => exchange.characterAction.damage === 0),
  );
  assert.equal(result.creatureHealth, 24);
});

test("a shield in the backpack does not stop „Kontra”", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand"
  // Catches a counter that looks for a shield the character carries rather than holds.
  const result = fight(dodging({ counter: 1 }), { carried: [shield(100)] });
  assert.deepEqual(dodges(result, 2), [
    [2, 22],
    [2, 20],
  ]);
});

test("a shield that breaks in the fight no longer stops „Kontra”", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand"
  // The shield of 2 blows takes the wolf's bite of the turns 1 and 2 and breaks at the second, before the
  // dodge of that turn. Catches a counter that reads the shield the character started the fight with.
  const result = fight(dodging({ counter: 1 }), { worn: shield(2) });
  assert.deepEqual(dodges(result, 3), [
    [0, 24],
    [2, 22],
    [2, 20],
  ]);
  assert.equal(result.gear.secondHand, null);
});

test("the damage of „Kontra” wears no weapon and gives no practice beyond the dodge's", () => {
  // decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand, and that damage can end the encounter (D-146), wears no weapon (D-145) and gives no practice"
  // The wolf's 8 bites of the turns 2 to 9 are weakened by the dodge, one practice each. Catches a counter
  // that counts as a blow of the stick in the hand, with its wear or its practice.
  const run = dodgingRun(dodging({ counter: 1 }), { held: "stick" });
  const result = resolveCombat(run, "wolf", DODGE);
  assert.equal(result.outcome, "creatureDefeated");
  assert.deepEqual(result.wear, run.character.wear);
  assert.equal(result.gear.mainHand, "stick");
  assert.deepEqual(result.practice, { dodging: 8 });
});

test("„Kontra” is bought from level 4 for 2 points a rank, and „Zwinny odskok” has one rank for 2 points", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
  // Level 4 stands at 35 practice of „Unik przed ciosem” with 3 points, level 5 at 65 with 4.
  const at = (practice) => {
    const created = createCharacter(withEdgeSolved(newGame()), "Ala").state;
    return {
      ...created,
      understanding: fullUnderstanding(),
      team: {
        ...created.team,
        characters: created.team.characters.map((character) => ({
          ...character,
          skills: { dodging: { practice, ranks: {} } },
        })),
      },
    };
  };
  const ranksOf = (state) => {
    const [{ skills }] = state.team.characters;
    return [branchRank(skills, "counter"), branchRank(skills, "agileDodge")];
  };
  const buy = (state, ...ids) =>
    ids.reduce((after, id) => buyBranch(after, 1, id).state, state);

  assert.deepEqual(ranksOf(buy(at(34), "counter")), [0, 0]);
  assert.deepEqual(ranksOf(buy(at(35), "counter", "counter")), [1, 0]);
  assert.deepEqual(
    ranksOf(buy(at(65), "counter", "counter", "agileDodge")),
    [2, 0],
  );
  assert.deepEqual(
    ranksOf(buy(at(65), "agileDodge", "agileDodge", "counter")),
    [1, 1],
  );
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
