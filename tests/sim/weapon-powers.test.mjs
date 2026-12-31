// The power an enchanted weapon gives at a strike (D-791): „płomyk” takes damage off the creature's
// nearest blow that hits, „żar” sets it burning and „szron” takes a turn of it, one power in an
// encounter. Every expected number is written out by hand: the fox has 24 health, no defence and bites
// for 3 and 8; the wolf bites for 4 and leaps for 10 and dodges a strike for 30 of its 30 stamina; the
// bear has 66 health and strikes for 7, 7 and 24. A character starts with 100 health and 100 nature
// energy; a strike takes 4 of it, „Zawierucha” 30, „Żar” 15 and „Szron” 25.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action, condition = ALWAYS) => ({ condition, action });
/** Holds once a creature of `health` at full health has been hurt. */
const hurt = (health) => ({ kind: "opponentHealthBelow", value: health });
const strike = (item) => ({ kind: "strike", item });
const CLUB = strike("club");
const KNIFE = strike("stoneKnife");
const EQUIP_KNIFE = { kind: "equip", item: "stoneKnife" };

/** A piece with the damage and the blows given, enchanted where a power is named. */
function piece(item, damage, power, value, blows = 30) {
  const made = pieceOfKind(item);
  return {
    ...made,
    numbers: { ...made.numbers, damage, blows },
    ...(power && { enchantment: { kind: power, value } }),
  };
}

/**
 * A fight whose character holds `held` in the main hand, `spare` in the backpack and `shield` in the
 * second hand, with the rules given in order.
 */
function fight({
  held,
  spare,
  shield,
  rules,
  creature = "fox",
  skills = {},
  natureEnergy = 100,
  seed = 1,
  health = 100,
}) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(
    MAPS.forest,
    seed,
    program,
    { mapId: "forest", characterId: 1 },
    { skills },
  );
  const character = {
    ...run.character,
    gear: {
      ...run.character.gear,
      mainHand: held.kind,
      secondHand: shield?.kind ?? null,
    },
    gearPieces: {
      ...run.character.gearPieces,
      mainHand: held,
      secondHand: shield ?? null,
    },
    backpack: {
      ...run.character.backpack,
      ...(spare && { [spare.kind]: 1 }),
    },
    backpackPieces: spare ? [spare] : [],
  };
  const body = { ...run.body, health };
  return resolveCombat(
    { ...run, character, body, natureEnergy },
    creature,
    program,
  );
}

/** The creature's part of the first turns: the damage of a blow, „missed”, else the kind of the part. */
const creatureParts = (result, turns) =>
  result.exchanges.slice(0, turns).map(({ creatureAction }) => {
    if (creatureAction.kind !== "strike") return creatureAction.kind;
    return creatureAction.missed ? "missed" : creatureAction.damage;
  });
const powers = (result, turns) =>
  result.exchanges.slice(0, turns).map((turn) => turn.characterAction?.power);
const effects = (result, turns) =>
  result.exchanges.slice(0, turns).map((turn) => turn.creatureEffects);

function shield(reduction, blows = 30) {
  const made = pieceOfKind("hideShield");
  return { ...made, numbers: { ...made.numbers, reduction, blows } };
}

test("„płomyk” is taken off the creature's blow before the shield and the breastplate", () => {
  // decision: D-791 "It is taken off before the protection of the shield and the breastplate (D-144), and by itself it never brings a blow to zero."
  // The bite of 3 keeps 1 past „płomyk”, which the shield of 2 takes; taken the other way it would keep 1.
  const held = piece("club", 2, "flame", 4);
  const bare = fight({ held, rules: [rule(CLUB)] });
  const shielded = fight({ held, shield: shield(2), rules: [rule(CLUB)] });

  assert.deepEqual(creatureParts(bare, 3), [1, 8, 3]);
  assert.deepEqual(creatureParts(shielded, 3), [0, 6, 1]);
  assert.deepEqual(powers(bare, 3), ["flame", undefined, undefined]);
  assert.equal("power" in bare.exchanges[1].characterAction, false);
});

test("„płomyk” of more than the blow leaves 1 of it", () => {
  // Catches a flame that brings a blow to zero by itself.
  const held = piece("club", 2, "flame", 10);
  const result = fight({ held, rules: [rule(CLUB)] });

  assert.deepEqual(creatureParts(result, 3), [1, 8, 3]);
});

test("„płomyk” waits through lost turns and is taken off the next blow that lands", () => {
  // Catches a flame spent in a turn the creature loses.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    natureEnergy: 38,
    rules: [rule({ kind: "gale" }), rule(CLUB)],
  });

  // „Zawierucha” leaves 8 of the 38 energy, two strikes; the bite of its own round still comes.
  assert.deepEqual(creatureParts(result, 4), [3, "lost", "lost", 4]);
  assert.deepEqual(powers(result, 3), [undefined, "flame", undefined]);
});

test("„płomyk” goes with a blow that the shield would take whole anyway", () => {
  // Catches a flame that waits for a blow it can show on: the shield of 9 breaks at its second blow.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    shield: shield(9, 2),
    rules: [rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 3), [0, 0, 3]);
});

test("a blow the wolf dodged wears no weapon and starts no power, and it is paid all the same", () => {
  // decision: D-791 "No power acts at a blow the creature dodged (D-1262)."
  // The leap of the second round kills the character, so the fight holds one miss and one hit.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    creature: "wolf",
    seed: 26,
    health: 10,
    rules: [rule(CLUB)],
  });

  assert.deepEqual(
    result.exchanges.slice(0, 2).map((turn) => turn.characterAction.missed),
    [true, false],
    "precondition",
  );
  assert.deepEqual(powers(result, 2), [undefined, "flame"]);
  assert.deepEqual(creatureParts(result, 2), [4, 6]);
  assert.equal(result.exchanges[0].characterAction.damage, 0);
  assert.equal(result.gearPieces.mainHand.wear, 1);
  assert.equal(result.natureEnergy, 92);
});

test("„żar” burns for its value over 4 turns, whatever the branches of „Żar”, and gives no practice", () => {
  // Catches a burn with the numbers of the spell or of its branches, and practice for the power.
  const skills = {
    emberSpell: {
      practice: 1000,
      ranks: { strongerEmber: 1, longerEmber: 1 },
    },
  };
  // One strike's worth of energy.
  const options = {
    rules: [rule(CLUB)],
    creature: "bear",
    skills,
    natureEnergy: 4,
  };
  const result = fight({ held: piece("club", 1, "ember", 5), ...options });
  const plain = fight({ held: piece("club", 1), ...options });

  assert.deepEqual(effects(result, 5), [
    { burn: { damage: 5, creatureHealth: 60, ends: false } },
    { burn: { damage: 5, creatureHealth: 55, ends: false } },
    { burn: { damage: 5, creatureHealth: 50, ends: false } },
    { burn: { damage: 5, creatureHealth: 45, ends: true } },
    undefined,
  ]);
  assert.deepEqual(powers(result, 2), ["ember", undefined]);
  assert.deepEqual(result.practice, plain.practice);
});

test("„żar” does not wait at a stun", () => {
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    natureEnergy: 34,
    rules: [rule({ kind: "gale" }), rule(CLUB)],
  });

  assert.deepEqual(powers(result, 2), [undefined, "ember"]);
});

test("„żar” waits while the creature burns and acts after the last turn of that burning", () => {
  // Catches a power that overwrites the burning of the spell, or one spent while it waited.
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    natureEnergy: 35,
    rules: [rule({ kind: "ember" }), rule(CLUB)],
  });

  assert.deepEqual(powers(result, 6), [
    undefined,
    undefined,
    undefined,
    undefined,
    "ember",
    undefined,
  ]);
});

test("the spell „Żar” is refused while the burning of a weapon lasts", () => {
  // decision: D-582 "The burning that the power of a weapon left on the creature (D-791) refuses „Żar” in the same way."
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    rules: [rule({ kind: "ember" }, hurt(66)), rule(CLUB)],
  });

  assert.deepEqual(
    result.exchanges
      .slice(0, 5)
      .map((turn) => turn.characterAction.action.kind),
    ["strike", "strike", "strike", "strike", "ember"],
  );
});

test("„szron” takes the creature's next turn, whatever the branches of „Szron”", () => {
  // decision: D-791 "„Żar” and „szron” are the effects over turns of D-140 with numbers of their own, a burning of 5 damage a turn for 4 of the creature's turns and one lost turn, which the branches of the spells „Żar” and „Szron” do not change"
  const result = fight({
    held: piece("club", 2, "frost", 1),
    rules: [rule(CLUB)],
    skills: {
      frostSpell: { practice: 1000, ranks: { longerFrost: 1 } },
    },
  });

  assert.deepEqual(creatureParts(result, 3), [3, "lost", 8]);
  assert.deepEqual(powers(result, 3), ["frost", undefined, undefined]);
});

test("„szron” waits for the end of „Zawierucha” and takes the turn after it", () => {
  // decision: D-791 "„Żar” waits while the creature burns and „szron” while the creature loses turns, and a power that waits is not spent and acts at the first blow with the same weapon after the last turn of that effect."
  const result = fight({
    held: piece("club", 1, "frost", 1),
    creature: "bear",
    natureEnergy: 50,
    rules: [rule({ kind: "gale" }), rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 6), [
    7,
    "lost",
    "lost",
    7,
    "lost",
    24,
  ]);
  assert.deepEqual(powers(result, 4), [
    undefined,
    undefined,
    undefined,
    "frost",
  ]);
});

test("„szron” waits while the spell „Szron” holds the creature", () => {
  const result = fight({
    held: piece("club", 1, "frost", 1),
    creature: "bear",
    natureEnergy: 33,
    rules: [rule({ kind: "frost" }), rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 5), [7, "lost", 7, "lost", 24]);
  assert.deepEqual(powers(result, 3), [undefined, undefined, "frost"]);
});

test("one power acts in an encounter: the second enchanted weapon gives none after „płomyk”", () => {
  // Catches a „płomyk” that does not spend the one power while its weakening waits.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    spare: piece("stoneKnife", 2, "ember", 5),
    rules: [rule(EQUIP_KNIFE, hurt(24)), rule(CLUB), rule(KNIFE)],
  });

  assert.deepEqual(
    result.exchanges.slice(0, 3).map((turn) => turn.characterAction.action),
    [CLUB, EQUIP_KNIFE, KNIFE],
  );
  assert.deepEqual(powers(result, 3), ["flame", undefined, undefined]);
  assert.equal(result.exchanges[3].creatureEffects, undefined);
});

test("a power that only waited is not spent and leaves the one power to a second weapon", () => {
  const result = fight({
    held: piece("club", 1, "frost", 1),
    spare: piece("stoneKnife", 1, "flame", 4),
    creature: "bear",
    natureEnergy: 50,
    rules: [
      rule({ kind: "gale" }),
      rule(EQUIP_KNIFE, hurt(66)),
      rule(CLUB),
      rule(KNIFE),
    ],
  });

  assert.deepEqual(powers(result, 4), [
    undefined,
    undefined,
    undefined,
    "flame",
  ]);
});

test("the last blow of a weapon carries its power", () => {
  const result = fight({
    held: piece("club", 2, "frost", 1, 1),
    rules: [rule(CLUB)],
  });

  const [first] = result.exchanges;
  assert.equal(first.characterAction.broke, true);
  assert.equal(first.characterAction.power, "frost");
  assert.equal(result.exchanges[1].creatureAction.kind, "lost");
});

test("a blow that beats the creature carries no power", () => {
  const result = fight({
    held: piece("club", 24, "flame", 4),
    rules: [rule(CLUB)],
  });

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal("power" in result.exchanges[0].characterAction, false);
});

test("a kick with an enchanted weapon in the hand carries no power", () => {
  const result = fight({
    held: piece("club", 2, "flame", 4),
    rules: [rule({ kind: "kick" })],
  });

  assert.deepEqual(powers(result, 2), [undefined, undefined]);
  assert.deepEqual(creatureParts(result, 2), [3, 8]);
});

test("a dodge that wounds by „Kontra” with an enchanted weapon in the hand carries no power", () => {
  // The first dodge succeeds and the second fails, so a flame at the dodge would show on the bite of 8.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    seed: 2,
    rules: [rule({ kind: "dodge" })],
    skills: { dodging: { practice: 1000, ranks: { counter: 1 } } },
  });

  assert.equal(
    result.exchanges[0].creatureAction.defence.damage,
    2,
    "precondition",
  );
  assert.deepEqual(creatureParts(result, 2), ["missed", 8]);
});

test("the spell „Szron” is refused while the lost turn of a weapon lasts", () => {
  // decision: D-582 "„Żar” is not carried out while the creature burns, and neither „Szron” nor „Zawierucha” is cast while the creature loses turns, whatever took them."
  // The piece takes 2 turns, so they still last when the character picks again.
  const result = fight({
    held: piece("club", 1, "frost", 2),
    creature: "bear",
    rules: [rule({ kind: "frost" }, hurt(66)), rule(CLUB)],
  });

  assert.deepEqual(
    result.exchanges
      .slice(0, 4)
      .map((turn) => turn.characterAction.action.kind),
    ["strike", "strike", "strike", "frost"],
  );
});

const throwing = (item) => ({ kind: "throwWeapon", item });
const THROWER = {
  oneHandedCombat: { practice: 550, ranks: { weaponThrow: 1 } },
};

test("a power acts at a throw as at a blow, and is lost with the weapon", () => {
  // decision: D-791 "The power of a weapon acts at the first blow of „Uderz” or throw of „Rzuć” with it at which nothing makes the power wait, after the damage of the blow and while the creature lives, also where the weapon breaks at that blow or is lost by the throw (D-774)."
  // Catches a throw that wakes no power, or one whose power reads the hand the throw has emptied.
  const thrown = (power, value) =>
    fight({
      held: piece("club", 1, power, value),
      creature: "bear",
      skills: THROWER,
      rules: [rule(throwing("club"))],
    });
  const flame = thrown("flame", 4);
  const ember = thrown("ember", 5);
  const frost = thrown("frost", 1);

  assert.equal(flame.exchanges[0].characterAction.power, "flame");
  assert.deepEqual(creatureParts(flame, 3), [3, 7, 24]);
  assert.equal(ember.exchanges[0].characterAction.power, "ember");
  // The throw takes 2 of the 66 and each turn of the burning 5.
  assert.deepEqual(effects(ember, 2), [
    { burn: { damage: 5, creatureHealth: 59, ends: false } },
    { burn: { damage: 5, creatureHealth: 54, ends: false } },
  ]);
  assert.equal(frost.exchanges[0].characterAction.power, "frost");
  assert.deepEqual(creatureParts(frost, 3), [7, "lost", 7]);
  for (const { gearPieces, backpackPieces } of [flame, ember, frost]) {
    assert.equal(gearPieces.mainHand, null);
    assert.deepEqual(backpackPieces, []);
  }
});

test("a power that waited at a throw is not spent and leaves the one power to the next weapon thrown", () => {
  // decision: D-791 "One power acts in an encounter, and only a power that acted counts, so where the power of one weapon only waited, that of another acts."
  const result = fight({
    held: piece("club", 1, "frost", 1),
    spare: piece("stoneKnife", 1, "flame", 4),
    creature: "bear",
    natureEnergy: 50,
    skills: THROWER,
    rules: [
      rule({ kind: "gale" }),
      rule(throwing("club")),
      rule(throwing("stoneKnife")),
    ],
  });

  assert.deepEqual(powers(result, 3), [undefined, undefined, "flame"]);
  assert.deepEqual(creatureParts(result, 4), [7, "lost", "lost", 3]);
});

test("a throw that beats the creature carries no power", () => {
  const result = fight({
    held: piece("club", 12, "flame", 4),
    skills: THROWER,
    rules: [rule(throwing("club"))],
  });

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal("power" in result.exchanges[0].characterAction, false);
});
