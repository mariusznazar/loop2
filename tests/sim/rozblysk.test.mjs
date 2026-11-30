import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action: { kind: action } });

/** The bought branch „Rozbłysk”: 70 practice of „Rzucanie czaru Iskra” give the 3 points it costs. */
const FLARE = { sparkSpell: { practice: 70, ranks: { firstBlow: 1 } } };
/** The three ranks of „Mocniejsza iskra”, the other branch of the same tree, and no „Rozbłysk”. */
const STRONGER_FULL = {
  sparkSpell: { practice: 70, ranks: { strongerSpark: 3 } },
};
/** „Rozbłysk” and the bought branch „Zawierucha”: 30 practice of „Rzucanie czaru Podmuch” give its 3 points. */
const FLARE_AND_GALE = {
  ...FLARE,
  gustSpell: { practice: 30, ranks: { galeOpening: 1 } },
};

/**
 * A map run of Las at minute 0 whose character holds `skills`, `natureEnergy` and `health`, and the
 * program of `kinds`, one rule of each in order, every rule always holding; the wolf attacked it.
 */
function fight({ kinds, skills = {}, natureEnergy = 100, health = 100 }) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    undefined,
    skills,
  );
  return {
    run: { ...run, natureEnergy, body: { ...run.body, health } },
    program,
  };
}

const creatureKinds = (result) =>
  result.exchanges.map((exchange) => exchange.creatureAction?.kind ?? null);
const characterKinds = (result) =>
  result.exchanges.map(
    (exchange) => exchange.characterAction?.action.kind ?? null,
  );

// Catches „Rozbłysk” giving the first action of the first turn alone, the wolf still striking first in
// the turns after it, and a turn whose kick beat the wolf going on to an action of the wolf.
test("with „Rozbłysk” the mage kicks before the wolf's bite in every turn, and the kick that beats the wolf ends the turn with no action of the wolf", () => {
  // decision: D-140 "An exception to the first strike of the side that attacked is the character with „Rozbłysk” bought: it acts first in every turn of the encounter, also when the creature attacked."
  // decision: D-146 "The encounter ends immediately when either side reaches zero health"
  const { run, program } = fight({ kinds: ["kick"], skills: FLARE });

  const result = resolveCombat(run, "wolf", program);

  // Kicks of 3 take the wolf's 24 in 8 turns; from 6 health, below 8, the wolf dodges.
  assert.deepEqual(characterKinds(result), Array(8).fill("kick"));
  assert.deepEqual(creatureKinds(result), [
    "strike",
    "strike",
    "strike",
    "strike",
    "strike",
    "dodge",
    "dodge",
    null,
  ]);
  // The health of the mage after each kick is the health before the wolf's bite of the same turn.
  assert.deepEqual(
    result.exchanges.map(
      (exchange) => exchange.characterAction.characterHealth,
    ),
    [100, 93, 86, 79, 72, 65, 65, 65],
  );
  assert.deepEqual(
    result.exchanges.map((exchange) => exchange.characterAction.creatureHealth),
    [21, 18, 15, 12, 9, 6, 3, 0],
  );
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.characterHealth, 100 - 5 * 7);
  assert.equal(result.characterFirst, true);
});

// Catches an order taken from anything but the bought branch: the wolf, which attacked, acting second
// for a mage with no „Rozbłysk”, or with only the other branch of the same tree.
test("without „Rozbłysk” the wolf that attacked bites first in every turn, and the record says the mage was not first", () => {
  // decision: D-140 "Combat goes in turns, the sides exchanging one action each, and the side that attacked strikes first"
  for (const [name, skills] of [
    ["no branch bought", {}],
    ["the three ranks of „Mocniejsza iskra”", STRONGER_FULL],
  ]) {
    const { run, program } = fight({ kinds: ["kick"], skills });

    const result = resolveCombat(run, "wolf", program);

    assert.equal(result.characterFirst, false, name);
    assert.equal(
      result.exchanges[0].creatureAction.characterHealth,
      93,
      `${name}: the first bite`,
    );
    assert.equal(
      result.exchanges[0].characterAction.characterHealth,
      93,
      `${name}: the first kick comes after the bite`,
    );
    assert.ok(
      result.exchanges.every((exchange) => exchange.creatureAction !== null),
      `${name}: every turn holds the wolf's action`,
    );
  }
});

// Catches the flight by „Podmuch” letting the wolf bite in the turn it ended, when the mage acts first.
test("with „Rozbłysk” „Podmuch” in the first turn ends the encounter before the wolf acts: one turn, no bite", () => {
  // decision: D-140 "An exception to the first strike of the side that attacked is the character with „Rozbłysk” bought: it acts first in every turn of the encounter, also when the creature attacked."
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature"
  const { run, program } = fight({ kinds: ["gust"], skills: FLARE });

  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "characterFled");
  assert.deepEqual(result.exchanges, [
    {
      creatureAction: null,
      characterAction: {
        ruleId: 1,
        action: { kind: "gust" },
        refill: false,
        damage: 0,
        creatureHealth: 24,
        characterHealth: 100,
        broke: false,
      },
    },
  ]);
  assert.equal(result.characterHealth, 100);
  assert.equal(result.natureEnergy, 80);
  assert.equal(result.characterFirst, true);
});

// Catches „Zawierucha” cast first in a turn taking only the wolf's later actions, so that with
// „Rozbłysk” the wolf still bites in the turn of the spell.
test("with „Rozbłysk” „Zawierucha” takes the wolf's action of the same turn and of the next one", () => {
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  const { run, program } = fight({
    kinds: ["gale", "kick"],
    skills: FLARE_AND_GALE,
    natureEnergy: 30,
  });

  const result = resolveCombat(run, "wolf", program);

  assert.deepEqual(characterKinds(result).slice(0, 3), [
    "gale",
    "kick",
    "kick",
  ]);
  assert.deepEqual(creatureKinds(result).slice(0, 3), [
    "lost",
    "lost",
    "strike",
  ]);
  // The first bite comes in the third turn, at the full 100.
  assert.equal(result.exchanges[2].creatureAction.characterHealth, 93);
  assert.equal(
    creatureKinds(result).filter((kind) => kind === "lost").length,
    2,
  );
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.natureEnergy, 0);
});

// Catches a mage first in a turn answering the wolf's lethal bite, or the encounter going on after it.
test("with „Rozbłysk” the wolf's bite after the mage's action kills the mage at 7 health, and the encounter ends in that turn", () => {
  // decision: D-146 "The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike."
  const { run, program } = fight({ kinds: ["kick"], skills: FLARE, health: 7 });

  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.outcome, "characterDied");
  assert.equal(result.exchanges.length, 1);
  assert.deepEqual(result.exchanges[0].creatureAction, {
    kind: "strike",
    damage: 7,
    characterHealth: 0,
  });
  assert.equal(result.exchanges[0].characterAction?.action.kind, "kick");
  assert.equal(result.exchanges[0].characterAction?.creatureHealth, 21);
  assert.equal(result.characterFirst, true);
});
