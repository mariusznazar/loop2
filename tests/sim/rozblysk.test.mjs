// „Rozbłysk” (D-379, D-1262): „Iskra” takes the stamina of one defence from a creature that can afford
// it, as „Kopnij” does, and provokes nothing else. Every expected number is written out by hand: the
// wolf has 24 health, bites for 4 and dodges for all of its 30 stamina; the bear has 66, strikes for 7
// and strikes back for all of its 100 stamina, of which 50 come back a round; „Iskra” deals 12 for 10
// nature energy.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (kind) => ({ condition: ALWAYS, action: { kind } });
const FLARE = { sparkSpell: { practice: 70, ranks: { firstBlow: 1 } } };

/** A fight of a mage with `skills` by one rule of each of `kinds`, every rule always holding. */
function fight(kinds, { creature = "wolf", skills = FLARE, seed = 1 } = {}) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(
    MAPS.forest,
    seed,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: true },
  );
  return resolveCombat({ ...run, natureEnergy: 100 }, creature, program);
}

const first = (result, rounds, read) =>
  result.exchanges.slice(0, rounds).map(read);
const reactions = (result, rounds) =>
  first(result, rounds, (round) => round.characterAction.reaction);
const creatureStrength = (result, rounds) =>
  first(result, rounds, ({ strengths }) => [
    strengths.afterCharacter.creature,
    strengths.afterCreature.creature,
    strengths.afterReturn.creature,
  ]);

test("with „Rozbłysk” „Iskra” takes the stamina of a defence from a wolf, which still does not dodge it", () => {
  // decision: D-379 "With „Rozbłysk” bought, „Iskra” takes the creature's stamina as „Kopnij” does (D-1262)."
  // Seed 26 draws a successful dodge of the creature in the first round: a spell is dodged by none.
  const result = fight(["spark"], { seed: 26 });
  assert.deepEqual(reactions(result, 1), [{ kind: "drained" }]);
  assert.deepEqual(creatureStrength(result, 1), [[0, 0, 30]]);
  assert.equal(result.exchanges[0].characterAction.damage, 12);
  assert.equal(result.exchanges[0].characterAction.missed, false);
});

test("without „Rozbłysk” „Iskra” takes nothing of the creature's stamina", () => {
  const result = fight(["spark"], { skills: {} });
  assert.deepEqual(reactions(result, 1), [null]);
  assert.deepEqual(creatureStrength(result, 1), [[30, 30, 30]]);
});

test("„Rozbłysk” takes the stamina of a bear only while it can defend, and brings no blow back", () => {
  // decision: D-1262 "„Kopnij” provokes the defence and so takes the stamina of one defence, no counterattack answers it, and from a creature that cannot afford a defence it takes nothing."
  const result = fight(["spark"], { creature: "bear" });
  assert.deepEqual(reactions(result, 3), [
    { kind: "drained" },
    null,
    { kind: "drained" },
  ]);
  assert.deepEqual(creatureStrength(result, 2), [
    [0, 0, 50],
    [50, 50, 100],
  ]);
  assert.equal(result.exchanges[1].creatureAction.characterHealth, 86);
});

test("„Rozbłysk” takes nothing from a creature that loses its turn, nor from one with no defence", () => {
  // decision: D-140 "A creature that loses its turn neither attacks nor defends in that round."
  const frozen = fight(["frost", "spark"], { creature: "bear" });
  assert.equal(frozen.exchanges[1].characterAction.action.kind, "spark");
  assert.deepEqual(reactions(frozen, 2), [null, null]);
  assert.deepEqual(creatureStrength(frozen, 2)[1], [100, 100, 100]);
  assert.deepEqual(reactions(fight(["spark"], { creature: "fox" }), 1), [null]);
});

test("„Rozbłysk” gives its drain to „Iskra” alone, and keeps its price", () => {
  assert.deepEqual(reactions(fight(["ember"]), 1), [null]);
  assert.deepEqual(BRANCHES.firstBlow.costs, [3]);
});
