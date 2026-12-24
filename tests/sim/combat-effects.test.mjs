// The effects over turns in combat (D-140): burning and slowing on the creature, beside the stun of
// „Zawierucha”. Each case lays an effect of its own numbers on an action of the data for its own time,
// apart from the spells that carry burning and slowing. Every expected number is written out by hand:
// the wolf starts with 24 health, strikes 7 and dodges below 8 health, „Iskra” deals 6 for 10 nature
// energy, „Zawierucha” costs 30, and a character starts with 100 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action: { kind: action } });
const burn = (turns, damage) => ({
  kind: "burn",
  turns,
  damage,
  recast: "refreshes",
});
const slow = (turns) => ({ kind: "slow", turns, recast: "refreshes" });
/** „Rozbłysk” (70 practice of „Iskra”) and „Zawierucha” (30 practice of „Podmuch”). */
const FLARE = { sparkSpell: { practice: 70, ranks: { firstBlow: 1 } } };
const GALE = { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } };

/**
 * A fight with a wolf whose character holds `natureEnergy`, `health` and `skills` and the program of
 * `kinds`, one rule of each in order, each always holding, while the action `laidOn` leaves `leaves`.
 */
function fight(
  t,
  { laidOn = "spark", leaves, kinds, natureEnergy = 10, ...rest },
) {
  const data = ACTIONS[laidOn].combat;
  data.leaves = leaves;
  t.after(() => delete data.leaves);
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills: rest.skills ?? {} },
  );
  const body = { ...run.body, health: rest.health ?? 100 };
  return resolveCombat({ ...run, natureEnergy, body }, "wolf", program);
}

const effects = (result, turns) =>
  result.exchanges.slice(0, turns).map((turn) => turn.creatureEffects);
const creatureKinds = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map((turn) => turn.creatureAction?.kind ?? null);
const burnt = (damage, creatureHealth, ends) => ({
  burn: { damage, creatureHealth, ends },
});
const slowed = (takesTurn, ends) => ({ slow: { takesTurn, ends } });

test("burning takes its damage at the start of each of the creature's next turns, then ends", (t) => {
  // decision: D-140 "A stunning, such as that of „Zawierucha”, takes the creature's next turns; a burning takes health at the start of each of the creature's turns, before the creature acts, also in a turn the creature loses; a slowing takes the first, the third, the fifth and every further odd one of those turns."
  // Catches a fire that takes health after the creature's action, starts in the turn of the cast or
  // lasts a turn too long: the wolf at 6 health dodges in the very turn the fire took it there.
  const result = fight(t, { leaves: burn(3, 4), kinds: ["spark"] });

  assert.deepEqual(effects(result, 5), [
    undefined,
    burnt(4, 14, false),
    burnt(4, 10, false),
    burnt(4, 6, true),
    undefined,
  ]);
  assert.deepEqual(creatureKinds(result, 4), [
    "strike",
    "strike",
    "strike",
    "dodge",
  ]);
  assert.equal("creatureEffects" in result.exchanges[0], false);
  assert.equal(result.creatureHealth, 6);
});

test("slowing takes the first and the third of the creature's next four turns", (t) => {
  // decision: D-140 "A stunning, such as that of „Zawierucha”, takes the creature's next turns; a burning takes health at the start of each of the creature's turns, before the creature acts, also in a turn the creature loses; a slowing takes the first, the third, the fifth and every further odd one of those turns."
  // Catches a slowing that takes every turn, or the even ones.
  const result = fight(t, { leaves: slow(4), kinds: ["spark"] });

  assert.deepEqual(creatureKinds(result, 6), [
    "strike",
    "lost",
    "strike",
    "lost",
    "strike",
    "strike",
  ]);
  assert.deepEqual(effects(result, 6), [
    undefined,
    slowed(true, false),
    slowed(false, false),
    slowed(true, false),
    slowed(false, true),
    undefined,
  ]);
});

test("a turn a stun and slowing both take is lost once, and slowing counts it", (t) => {
  // decision: D-140 "A turn that a stunning and a slowing take together is lost once, and the slowing counts it."
  // „Zawierucha” in the first turn takes turns 2 and 3; „Iskra” in the second lays slowing on turns 3
  // to 6. Catches a slowing that waits for the stun to end: turn 4 would then be lost too.
  const result = fight(t, {
    leaves: slow(4),
    kinds: ["gale", "spark"],
    natureEnergy: 40,
    skills: GALE,
  });

  assert.deepEqual(creatureKinds(result, 6), [
    "strike",
    "lost",
    "lost",
    "strike",
    "lost",
    "strike",
  ]);
  assert.deepEqual(effects(result, 6), [
    undefined,
    undefined,
    slowed(false, false),
    slowed(false, false),
    slowed(true, false),
    slowed(false, true),
  ]);
});

test("burning takes health in a turn a stun takes", (t) => {
  // decision: D-140 "A stunning, such as that of „Zawierucha”, takes the creature's next turns; a burning takes health at the start of each of the creature's turns, before the creature acts, also in a turn the creature loses; a slowing takes the first, the third, the fifth and every further odd one of those turns."
  // Catches a fire that waits out a stunned turn.
  const result = fight(t, {
    leaves: burn(2, 4),
    kinds: ["gale", "spark"],
    natureEnergy: 40,
    skills: GALE,
  });

  assert.deepEqual(creatureKinds(result, 4), [
    "strike",
    "lost",
    "lost",
    "strike",
  ]);
  assert.deepEqual(effects(result, 4), [
    undefined,
    undefined,
    burnt(4, 14, false),
    burnt(4, 10, true),
  ]);
});

test("fire that beats the creature ends the fight before either side acts", (t) => {
  // decision: D-146 "The encounter ends immediately when either side reaches zero health"
  // The fire of 20 takes the wolf's 18 left and no more. Catches a creature that bites while dead, a
  // character that acts after it, health below 0, and `ends` set by the turn that ended the fight.
  const result = fight(t, { leaves: burn(1, 20), kinds: ["spark", "kick"] });

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.creatureHealth, 0);
  assert.equal(result.characterHealth, 93);
  assert.equal(result.exchanges.length, 2);
  assert.deepEqual(result.exchanges[1], {
    creatureAction: null,
    characterAction: null,
    creatureEffects: burnt(18, 0, false),
  });
});

test("with „Rozbłysk” the fire acts in the turn of the cast, and it can end the fight there", (t) => {
  // decision: D-140 "An effect that lasts over turns (D-580) sits on the creature and counts the creature's turns from the first one after the cast"
  // Catches an effect that waits for the next combat turn when the character acts first.
  const result = fight(t, {
    leaves: burn(2, 18),
    kinds: ["spark"],
    skills: FLARE,
  });

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 100);
  assert.equal(result.exchanges.length, 1);
  assert.equal(result.exchanges[0].creatureAction, null);
  assert.equal(result.exchanges[0].characterAction.action.kind, "spark");
  assert.deepEqual(result.exchanges[0].creatureEffects, burnt(18, 0, false));
});

test("with „Rozbłysk” slowing takes the creature's turn of the cast", (t) => {
  // decision: D-140 "An effect that lasts over turns (D-580) sits on the creature and counts the creature's turns from the first one after the cast"
  const result = fight(t, {
    leaves: slow(2),
    kinds: ["spark"],
    skills: FLARE,
  });

  assert.deepEqual(creatureKinds(result, 3), ["lost", "strike", "strike"]);
  assert.deepEqual(effects(result, 3), [
    slowed(true, false),
    slowed(false, true),
    undefined,
  ]);
});

test("a second cast sets the turns of the fire anew and adds none", (t) => {
  // Catches a recast that adds its turns to those left (a fire in turn 5), or changes nothing (the
  // fire ending in turn 3).
  const result = fight(t, {
    leaves: burn(2, 1),
    kinds: ["spark"],
    natureEnergy: 20,
  });

  assert.deepEqual(effects(result, 5), [
    undefined,
    burnt(1, 17, false),
    burnt(1, 10, false),
    burnt(1, 9, true),
    undefined,
  ]);
});

test("slowing cast anew takes the next turn again", (t) => {
  // decision: D-580 "The offensive spells of the mage differ by the effects they leave on the creature or on the character for the number of combat turns the game's data give, not by their damage alone, and such an effect is a mechanism of combat that any combat action may use."
  // „Odskocz” lays it anew in every turn, so each turn of the wolf after the first is its first one.
  // Catches a recast that leaves the count of every other turn where it was.
  const result = fight(t, {
    laidOn: "dodge",
    leaves: slow(2),
    kinds: ["dodge"],
  });

  assert.deepEqual(creatureKinds(result, 4), [
    "strike",
    "lost",
    "lost",
    "lost",
  ]);
  assert.deepEqual(effects(result, 3), [
    undefined,
    slowed(true, false),
    slowed(true, false),
  ]);
});

test("a creature's blow that ends the fight ends no effect", (t) => {
  // The wolf's second bite of 7 kills the character at 14 health in the last turn of the fire, and its
  // third in the last turn of the slowing. Catches `ends` set in a turn the creature's part ended.
  for (const [leaves, expected, turns] of [
    [burn(1, 1), burnt(1, 17, false), 2],
    [slow(2), slowed(false, false), 3],
  ]) {
    const result = fight(t, { leaves, kinds: ["spark"], health: 14 });

    assert.equal(result.outcome, "characterDied", leaves.kind);
    assert.equal(result.exchanges.length, turns, leaves.kind);
    assert.deepEqual(result.exchanges.at(-1).creatureEffects, expected);
  }
});
