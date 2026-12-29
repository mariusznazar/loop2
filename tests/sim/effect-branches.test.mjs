// The six branches of „Rzucanie czaru Żar” and „Rzucanie czaru Szron” (D-496, D-497, D-581) and what they
// change in a fight. Every expected number is written out by hand: the bear has 70 health and bites 12,
// „Iskra” deals 6 for 10 nature energy, „Żar” costs 15 and burns 3 a turn for 4 turns, „Szron” costs 25
// and slows for 2 turns, and a character starts with 100 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { natureEnergyCost } from "../../dist/browser/sim/action-price.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action: { kind: action } });
const tree = (practice, ranks) => ({ practice, ranks });

/** The mage of state S1 of the task: three points in the tree of each combat spell, and „Zawierucha”. */
const S1 = {
  sparkSpell: tree(70, { strongerSpark: 3 }),
  gustSpell: tree(30, { galeOpening: 1 }),
  emberSpell: tree(30, { strongerEmber: 2, longerEmber: 1 }),
  frostSpell: tree(30, { cheaperFrost: 2, longerFrost: 1 }),
};

/** A fight with a bear of a character of `skills` and the rules of `kinds`, each always holding. */
function fight(kinds, skills, natureEnergy = 100) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills },
  );
  return resolveCombat({ ...run, natureEnergy }, "bear", program);
}

const blows = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map((turn) => [
      turn.characterAction?.action.kind ?? null,
      turn.characterAction?.damage ?? null,
    ]);
const burns = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map((turn) => turn.creatureEffects?.burn ?? null);
const burnt = (damage, creatureHealth, ends) => ({
  damage,
  creatureHealth,
  ends,
});

test("the six branches stand in the trees of „Żar” and „Szron” with their tiers, prices, descriptions, effects and previews", () => {
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
  // decision: D-497 "Each rank of a branch below lowers the nature energy of the spell named, never below 0, and the ranks of a branch cost the points listed, in order:"
  // decision: D-581 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order:"
  const TURNS = { one: "tura", few: "tury", many: "tur" };
  const DAMAGE = { one: "obrażenie", few: "obrażenia", many: "obrażeń" };
  const rows = (skill) =>
    Object.values(BRANCHES)
      .filter((branch) => branch.skill === skill)
      .map((branch) => [
        branch.name,
        branch.tier,
        branch.costs,
        branch.description,
        branch.preview,
      ]);

  assert.deepEqual(rows("emberSpell"), [
    [
      "Mocniejszy żar",
      1,
      [1, 1],
      "Żar parzy mocniej",
      { base: 3, step: 1, unit: DAMAGE },
    ],
    [
      "Dłuższy żar",
      2,
      [1, 2],
      "Żar tli się dłużej",
      { base: 4, step: 1, unit: TURNS },
    ],
    ["Podsycenie", 5, [3], "Iskra podsyca żar", undefined],
  ]);
  assert.deepEqual(rows("frostSpell"), [
    [
      "Tańszy szron",
      1,
      [1, 1],
      "Szron kosztuje mniej energii natury",
      { base: 25, step: -5, unit: "energii natury" },
    ],
    [
      "Dłuższy szron",
      2,
      [1, 2],
      "Szron trzyma dłużej",
      { base: 2, step: 2, unit: TURNS },
    ],
    [
      "Kruchy lód",
      5,
      [3],
      "Iskra mocniej rani spowolnione stworzenie",
      undefined,
    ],
  ]);
});

test("a mage of state S1 casts „Szron” and „Żar” on the bear, whose fire takes 5 a turn, and „Iskra” deals 12", () => {
  // decision: D-144 "„Iskra” deals 6 damage, 2 more for each bought rank of „Mocniejsza iskra”"
  // The first three turns of the task: the frost holds the bear in the second turn, the fire burns before
  // its bite in the third.
  const result = fight(["frost", "ember", "spark"], S1);

  assert.deepEqual(blows(result, 3), [
    ["frost", 0],
    ["ember", 0],
    ["spark", 12],
  ]);
  assert.deepEqual(
    result.exchanges
      .slice(0, 3)
      .map((turn) => [turn.creatureAction.kind, turn.creatureAction.damage]),
    [
      ["strike", 12],
      ["lost", undefined],
      ["strike", 12],
    ],
  );
  assert.deepEqual(burns(result, 3), [null, null, burnt(5, 65, false)]);
  assert.equal(result.exchanges[2].characterAction.creatureHealth, 53);
});

test("two ranks of „Mocniejszy żar” and one of „Dłuższy żar” burn 5 a turn for 5 turns", () => {
  // decision: D-582 "The mage uses the spells „Żar” and „Szron” in combat as well, each with no target"
  const result = fight(["ember"], S1, 15);

  assert.deepEqual(burns(result, 7), [
    null,
    burnt(5, 65, false),
    burnt(5, 60, false),
    burnt(5, 55, false),
    burnt(5, 50, false),
    burnt(5, 45, true),
    null,
  ]);
});

test("two ranks of „Dłuższy szron” slow the bear for 6 turns, taking every other one", () => {
  const result = fight(
    ["frost"],
    { frostSpell: tree(30, { longerFrost: 2 }) },
    25,
  );

  assert.deepEqual(
    result.exchanges.slice(0, 10).map((turn) => turn.creatureAction.kind),
    [
      "strike",
      "lost",
      "strike",
      "lost",
      "strike",
      "lost",
      "strike",
      "strike",
      "strike",
      "strike",
    ],
  );
});

test("each rank of „Tańszy szron” takes 5 nature energy off „Szron” and nothing off „Żar”", () => {
  // decision: D-497 "Each rank of a branch below lowers the nature energy of the spell named, never below 0"
  const skills = { frostSpell: tree(15, { cheaperFrost: 2 }) };

  assert.equal(natureEnergyCost({ kind: "frost" }, {}), 25);
  assert.equal(natureEnergyCost({ kind: "frost" }, skills), 15);
  assert.equal(natureEnergyCost({ kind: "ember" }, skills), 15);
});

test("with „Podsycenie” each „Iskra” on the burning bear adds a turn to the fire, and without it none", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”."
  // 35 nature energy: „Żar” and two „Iskra”. Catches a fire that no spark feeds, one that only the first
  // spark feeds, and turns added by the rank alone.
  const fed = fight(
    ["ember", "spark"],
    { emberSpell: tree(90, { emberFeeding: 1 }) },
    35,
  );
  const plain = fight(["ember", "spark"], {}, 35);

  assert.deepEqual(burns(fed, 8), [
    null,
    burnt(3, 67, false),
    burnt(3, 58, false),
    burnt(3, 49, false),
    burnt(3, 46, false),
    burnt(3, 43, false),
    burnt(3, 40, true),
    null,
  ]);
  assert.deepEqual(burns(plain, 6), [
    null,
    burnt(3, 67, false),
    burnt(3, 58, false),
    burnt(3, 49, false),
    burnt(3, 46, true),
    null,
  ]);
});

test("with „Podsycenie” an „Iskra” on a bear that does not burn lights no fire", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”."
  const result = fight(
    ["spark"],
    { emberSpell: tree(90, { emberFeeding: 1 }) },
    20,
  );

  assert.deepEqual(burns(result, 3), [null, null, null]);
});

test("„Kruchy lód” adds 3 to „Iskra” with „Mocniejsza iskra” while the bear is slowed, and not after", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”."
  // 65 nature energy: „Szron” and four „Iskra”; one rank of „Dłuższy szron” slows the bear for 4 turns, so
  // three „Iskra” find it slowed. The fourth turn of the frost starts the fifth turn of the
  // fight, so the fifth „Iskra” finds the bear free of it.
  const result = fight(
    ["frost", "spark"],
    {
      sparkSpell: tree(70, { strongerSpark: 3 }),
      frostSpell: tree(90, { longerFrost: 1, brittleIce: 1 }),
    },
    65,
  );

  assert.deepEqual(blows(result, 5), [
    ["frost", 0],
    ["spark", 15],
    ["spark", 15],
    ["spark", 15],
    ["spark", 12],
  ]);
  assert.equal(result.exchanges[3].characterAction.creatureHealth, 25);
});

test("„Kruchy lód” raises no kick on a slowed bear", () => {
  // decision: D-581 "„Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”."
  const result = fight(
    ["frost", "kick"],
    { frostSpell: tree(90, { brittleIce: 1 }) },
    25,
  );

  assert.deepEqual(blows(result, 2), [
    ["frost", 0],
    ["kick", 3],
  ]);
});
