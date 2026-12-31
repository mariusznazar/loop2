// „Podcięcie” (D-498): a creature that was preparing a defence at the announcement and was hit by
// „Kopnij” still deals the blow of the round and loses the next round whole. Every expected number is
// written out by hand: the wolf has 24 health, bites for 4, leaps for 10 and dodges for all of its 30
// stamina; the fox bites for 3 and 8 and has no defence; the bear has 66, strikes for 7, 7 and 24 and
// strikes back for all of its 100 stamina, of which 50 come back a round; „Kopnij” deals 3, a club
// here 5 and „Iskra” 12.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (kind, condition = ALWAYS) => ({ condition, action: { kind } });
const KICK = rule("kick");
const SWEEP = { kicking: { practice: 1000, ranks: { legSweep: 1 } } };

/**
 * A fight by `rules`, a mage where `mage`, with a club of 5 damage in the main hand. Seed 2 draws a
 * failed dodge of the creature in each of the first three rounds, seed 26 a successful one in the
 * first round and a failed one in the second.
 */
function fight(
  rules,
  { creature = "wolf", skills = SWEEP, seed = 2, mage = false } = {},
) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(
    MAPS.forest,
    seed,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: mage },
  );
  const made = pieceOfKind("club");
  const club = { ...made, numbers: { ...made.numbers, damage: 5 } };
  const character = {
    ...run.character,
    gear: { ...run.character.gear, mainHand: "club" },
    gearPieces: { ...run.character.gearPieces, mainHand: club },
  };
  return resolveCombat(
    { ...run, character, natureEnergy: 100 },
    creature,
    program,
  );
}

const first = (result, rounds, read) =>
  result.exchanges.slice(0, rounds).map(read);
const moves = (result, rounds) =>
  first(result, rounds, ({ creatureAction }) =>
    creatureAction.kind === "strike"
      ? creatureAction.damage
      : creatureAction.kind,
  );

test("with „Podcięcie” a wolf kicked while preparing a dodge still bites and loses the next round whole", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Podcięcie” has one rank for 3 points, with which a creature that was preparing a defence at the announcement and was hit by „Kopnij” still deals the blow it announced and loses the next round, with no attack and no defence, while without it „Kopnij” throws nothing over"
  const result = fight([KICK]);
  assert.deepEqual(moves(result, 4), [4, "lost", 10, "lost"]);
  assert.deepEqual(
    first(result, 4, (round) => round.announced),
    [0, null, 1, null],
  );
  assert.deepEqual(
    first(result, 4, (round) => round.defends),
    [true, false, true, false],
  );
  assert.equal(result.exchanges[1].characterAction.reaction, null);
  assert.equal(result.exchanges[1].characterAction.damage, 3);
});

test("a wolf that dodged the kick is not thrown over", () => {
  const result = fight([KICK], { seed: 26 });
  assert.deepEqual(moves(result, 3), [4, 10, "lost"]);
});

test("without „Podcięcie” „Kopnij” throws nothing over", () => {
  assert.deepEqual(moves(fight([KICK], { skills: {} }), 3), [4, 10, 4]);
});

test("a creature with no defence, or one that cannot afford it, is not thrown over", () => {
  assert.deepEqual(moves(fight([KICK], { creature: "fox" }), 3), [3, 8, 3]);
  // The strike takes the bear's counterattack and with it the stamina for the defence of the second
  // round; in the third the bear can defend again.
  const bear = fight(
    [rule("kick", { kind: "opponentHealthBelow", value: 66 }), strike()],
    { creature: "bear" },
  );
  assert.deepEqual(moves(bear, 4), [7, 7, 24, "lost"]);
});

function strike() {
  return { condition: ALWAYS, action: { kind: "strike", item: "club" } };
}

test("„Kruchy lód” adds to „Iskra” on a creature that „Podcięcie” threw over", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a creature that loses turns, for any reason, deals it 3 more damage"
  const result = fight(
    [rule("spark", { kind: "opponentHealthBelow", value: 24 }), KICK],
    {
      mage: true,
      skills: {
        ...SWEEP,
        frostSpell: { practice: 90, ranks: { brittleIce: 1 } },
      },
    },
  );
  assert.deepEqual(
    first(result, 2, (round) => round.characterAction.damage),
    [3, 15],
  );
});

test("„Podcięcie” has one rank for 3 points and raises no number", () => {
  // decision: D-770 "Every tree of a character skill has at least one branch that is no number"
  assert.deepEqual(BRANCHES.legSweep.costs, [3]);
  assert.equal(BRANCHES.legSweep.preview, undefined);
});
