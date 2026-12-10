// The weakening after a hit (D-144, D-498): „Uderz” with a bought „Parowanie” and „Kopnij” with a bought
// „Podcięcie” set the pending reduction of the creature's next damaging strike, by 2 for each rank. The
// encounter holds one pending reduction together with whether „Odskocz” set it: an action that sets one
// later replaces the waiting one with its source, and only a reduction of „Odskocz” gives practice of
// „Unik przed ciosem” when the blow takes it (D-193). With no rank of its branch, „Uderz” and „Kopnij”
// set nothing and leave the waiting one. Every expected damage is written out by hand: the wolf strikes
// 7 and starts with 24 health, a stick deals 6 and a kick 3, and a character starts with 100 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
// Holds only once the character has hit the wolf: the wolf starts at 24 health.
const WOLF_HURT = { kind: "opponentHealthBelow", value: 24 };
// Holds once the wolf's blows have taken the character below 92: from the second turn on, when the
// first turn's blow of 7 leaves 93 and the second turn's blow after a dodge of 5 leaves 91.
const SELF_HURT = { kind: "healthBelow", value: 92 };
// Holds once a spell has taken nature energy from the 100 a map run starts with.
const ENERGY_SPENT = { kind: "natureEnergyBelow", value: 100 };
const GALE = { kind: "gale" };
const STICK_STRIKE = { kind: "strike", item: "stick" };
const KICK = { kind: "kick" };
const DODGE = { kind: "dodge" };

/** The skills of one branch tree with the given ranks bought, with practice enough for every tier. */
const skillsWith = (skill, ranks) => ({ [skill]: { practice: 1000, ranks } });

/**
 * A map run of forest at its start, with a stick in the backpack for „Uderz”, that fights a wolf with the
 * rules given in order, each `{ condition, action }`, and the skills given.
 */
function fighting(rules, skills = {}) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(MAPS.forest, 1, program, ids, undefined, skills);
  const backpack = { stick: 1, berry: 0, moss: 0, fiber: 0 };
  return {
    run: { ...run, character: { ...run.character, backpack } },
    program,
  };
}

/** The damage of the wolf's strikes in its first turns, a turn with no strike of it as `null`. */
function wolfBlows(result, turns) {
  return result.exchanges
    .slice(0, turns)
    .map((exchange) =>
      exchange.creatureAction.kind === "strike"
        ? exchange.creatureAction.damage
        : null,
    );
}

test("„Uderz” with one rank of „Parowanie” takes 2 off the wolf's next blow, each turn", () => {
  // decision: D-144 "„Uderz” with a bought „Parowanie” and „Kopnij” with a bought „Podcięcie” also set the pending reduction for the creature's next damaging strike"
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2"
  // Catches a weakening that never reaches the wolf's blow, or one that stays at 0 (7 is the blow with none).
  const { run, program } = fighting(
    [{ condition: ALWAYS, action: STICK_STRIKE }],
    skillsWith("oneHandedCombat", { parry: 1 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 5, 5]);
});

test("two ranks of „Parowanie” take 4 off the wolf's next blow", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2"
  // Catches a weakening of one rank whatever the number of ranks bought: 7 - 4 = 3.
  const { run, program } = fighting(
    [{ condition: ALWAYS, action: STICK_STRIKE }],
    skillsWith("oneHandedCombat", { parry: 2 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 3, 3]);
});

test("„Uderz” with no rank of „Parowanie” sets no weakening, so the wolf strikes 7 each turn", () => {
  // decision: D-144 "„Uderz” with a bought „Parowanie” and „Kopnij” with a bought „Podcięcie” also set the pending reduction for the creature's next damaging strike, and with no rank of their branch they set nothing and leave a waiting one."
  // Catches a strike that sets a reduction without a bought rank of its branch.
  const { run, program } = fighting([
    { condition: ALWAYS, action: STICK_STRIKE },
  ]);
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 7, 7]);
});

test("„Kopnij” with one rank of „Podcięcie” takes 2 off the wolf's next blow, each turn", () => {
  // decision: D-144 "„Uderz” with a bought „Parowanie” and „Kopnij” with a bought „Podcięcie” also set the pending reduction for the creature's next damaging strike"
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2"
  // Catches a kick whose branch is not read, which leaves the wolf's blow at 7.
  const { run, program } = fighting(
    [{ condition: ALWAYS, action: KICK }],
    skillsWith("kicking", { legSweep: 1 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 5, 5]);
});

test("„Kopnij” with no rank of „Podcięcie” sets no weakening", () => {
  // decision: D-144 "„Uderz” with a bought „Parowanie” and „Kopnij” with a bought „Podcięcie” also set the pending reduction for the creature's next damaging strike, and with no rank of their branch they set nothing and leave a waiting one."
  // Catches a kick that weakens the blow with no bought rank of its branch.
  const { run, program } = fighting([{ condition: ALWAYS, action: KICK }]);
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 7, 7]);
});

test("„Uderz” with „Parowanie” after „Odskocz” replaces the dodge's reduction and gives no practice of the dodge", () => {
  // decision: D-144 "The encounter holds one pending reduction, which an action that sets one later replaces together with its source, and one set by „Uderz” or „Kopnij” gives no practice of „Unik przed ciosem”"
  // The first turn: the wolf hits 7, the character dodges (5 pending). The second: the wolf's blow is 2 and
  // gives one practice of the dodge; the character's „Uderz” replaces nothing but sets 2, so the wolf's
  // third blow is 5 and gives no practice. Catches a weakening that adds to the dodge's pending reduction,
  // or one that counts as a dodge.
  const { run, program } = fighting(
    [
      { condition: SELF_HURT, action: STICK_STRIKE },
      { condition: ALWAYS, action: DODGE },
    ],
    skillsWith("oneHandedCombat", { parry: 1 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 2, 5]);
  assert.equal(result.practice.dodging, 1);
});

// „Zawierucha” takes the wolf's next two actions, so a reduction „Odskocz” set still waits when the blow
// of the next turn comes: the wolf strikes in the first turn and the character casts „Zawierucha”; in the
// second the character dodges, and its „Kontra” takes the wolf from 24 to 22, which the rule of the blow
// reads; in the third the blow comes with the dodge's reduction of 5 waiting; in the fourth the wolf
// strikes 7 - 5 = 2 and the dodge gives its practice.
for (const [name, blow] of [
  ["„Uderz” with no rank of „Parowanie”", STICK_STRIKE],
  ["„Kopnij” with no rank of „Podcięcie”", KICK],
]) {
  test(`${name} after „Odskocz” leaves the dodge's reduction waiting`, () => {
    // decision: D-144 "„Uderz” with a bought „Parowanie” and „Kopnij” with a bought „Podcięcie” also set the pending reduction for the creature's next damaging strike, and with no rank of their branch they set nothing and leave a waiting one."
    // Catches a blow with no rank of its branch that clears the waiting reduction or its source: the
    // wolf's blow of the fourth turn would be 7, or give no practice of the dodge.
    const { run, program } = fighting(
      [
        { condition: WOLF_HURT, action: blow },
        { condition: ENERGY_SPENT, action: DODGE },
        { condition: ALWAYS, action: GALE },
      ],
      {
        ...skillsWith("dodging", { counter: 1 }),
        ...skillsWith("gustSpell", { galeOpening: 1 }),
      },
    );
    const result = resolveCombat(run, "wolf", program);
    assert.deepEqual(
      result.exchanges
        .slice(0, 3)
        .map((exchange) => exchange.characterAction.action),
      [GALE, DODGE, blow],
      "precondition: the blow comes with the dodge's reduction waiting",
    );
    assert.deepEqual(wolfBlows(result, 4), [7, null, null, 2]);
    assert.equal(result.practice.dodging, 1);
  });
}

test("„Kopnij” with „Podcięcie” after „Odskocz” replaces the dodge's reduction and gives no dodge practice", () => {
  // decision: D-144 "The encounter holds one pending reduction, which an action that sets one later replaces together with its source, and one set by „Uderz” or „Kopnij” gives no practice of „Unik przed ciosem”"
  // Catches a kick whose weakening counts as a dodge, as the weakening of „Uderz” is checked above.
  const { run, program } = fighting(
    [
      { condition: SELF_HURT, action: KICK },
      { condition: ALWAYS, action: DODGE },
    ],
    skillsWith("kicking", { legSweep: 1 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 2, 5]);
  assert.equal(result.practice.dodging, 1);
});

test("„Odskocz” after „Uderz” with „Parowanie” gives practice of the dodge at the next blow", () => {
  // decision: D-144 "The encounter holds one pending reduction, which an action that sets one later replaces together with its source, and one set by „Uderz” or „Kopnij” gives no practice of „Unik przed ciosem”"
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when it removes some damage from an enemy strike, counted in the turn of that strike"
  // The first turn: the stick hits the wolf (24 to 18) and sets 2; the second: the wolf's blow is 5 with no
  // practice; the dodge then sets 5, and from the third turn on the program dodges every blow of 2 that the
  // wolf strikes, which is 40 turns less the 2 before the dodge starts: 38 practices. Catches a dodge whose
  // reduction gives no practice, or a weakening that gives it at the second blow.
  const { run, program } = fighting(
    [
      { condition: WOLF_HURT, action: DODGE },
      { condition: ALWAYS, action: STICK_STRIKE },
    ],
    skillsWith("oneHandedCombat", { parry: 1 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.deepEqual(wolfBlows(result, 3), [7, 5, 2]);
  assert.equal(result.practice.dodging, 38);
});

test("the weakening of „Parowanie” gives no dodge practice whatever the blows after it", () => {
  // decision: D-144 "The encounter holds one pending reduction, which an action that sets one later replaces together with its source, and one set by „Uderz” or „Kopnij” gives no practice of „Unik przed ciosem”"
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when it removes some damage from an enemy strike, counted in the turn of that strike"
  // Catches a strike's weakening that counts as a dodge in the turn of the wolf's blow.
  const { run, program } = fighting(
    [{ condition: ALWAYS, action: STICK_STRIKE }],
    skillsWith("oneHandedCombat", { parry: 1 }),
  );
  const result = resolveCombat(run, "wolf", program);
  assert.equal(result.practice.dodging ?? 0, 0);
});

test("the branches of the weakening carry their effect, unit forms and prices in the data", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2"
  // Catches a weakening that names the wrong action, a preview whose unit does not decline, or a price
  // that differs from the decision.
  assert.deepEqual(BRANCHES.parry.effect, {
    kind: "weakening",
    actions: ["strike"],
    amount: 2,
  });
  assert.deepEqual(BRANCHES.legSweep.effect, {
    kind: "weakening",
    actions: ["kick"],
    amount: 2,
  });
  assert.deepEqual(BRANCHES.parry.costs, [2, 3]);
  assert.deepEqual(BRANCHES.legSweep.costs, [2, 2]);
  assert.deepEqual(BRANCHES.parry.preview, {
    base: 0,
    step: 2,
    unit: {
      one: "obrażenie mniej",
      few: "obrażenia mniej",
      many: "obrażeń mniej",
    },
  });
});
