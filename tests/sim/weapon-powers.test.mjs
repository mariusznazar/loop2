// The power an enchanted weapon gives at a strike (D-791): „płomyk” takes damage off the creature's
// nearest blow, „żar” sets it burning and „szron” slows it, one power in an encounter. Every expected
// number is written out by hand: the wolf strikes 7, has 24 health and dodges below 8 health, the bear
// strikes 12 and has 70 health, a character starts with 100 health and nature energy, „Zawierucha”
// costs 30, „Żar” 15 and „Szron” 25.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (action, condition = ALWAYS) => ({ condition, action });
/** Holds once a creature of `health` at full health has been hurt. */
const hurt = (health) => ({ kind: "opponentHealthBelow", value: health });
const strike = (item) => ({ kind: "strike", item });
const CLUB = strike("club");
const KNIFE = strike("stoneKnife");
const EQUIP_KNIFE = { kind: "equip", item: "stoneKnife" };
const PARRY = { oneHandedCombat: { practice: 1000, ranks: { parry: 2 } } };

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
  creature = "wolf",
  skills = {},
  natureEnergy = 100,
  hasNatureEnergy = true,
}) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy },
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
  return resolveCombat({ ...run, character, natureEnergy }, creature, program);
}

/** The creature's part of the first turns: the damage of a strike, else the kind of the part. */
const creatureParts = (result, turns) =>
  result.exchanges
    .slice(0, turns)
    .map((turn) =>
      turn.creatureAction.kind === "strike"
        ? turn.creatureAction.damage
        : turn.creatureAction.kind,
    );
const powers = (result, turns) =>
  result.exchanges.slice(0, turns).map((turn) => turn.characterAction.power);
const effects = (result, turns) =>
  result.exchanges.slice(0, turns).map((turn) => turn.creatureEffects);

function shield(reduction, blows = 30) {
  const made = pieceOfKind("hideShield");
  return { ...made, numbers: { ...made.numbers, reduction, blows } };
}

test("„płomyk” stands beside „Parowanie” and the shield: 7 less 4 less 4 leaves 1, and the shield 0", () => {
  // Catches a flame that replaces the waiting reduction, or a floor taken after the shield.
  const held = piece("club", 2, "flame", 4);
  const bare = fight({ held, rules: [rule(CLUB)], skills: PARRY });
  const shielded = fight({
    held,
    shield: shield(2),
    rules: [rule(CLUB)],
    skills: PARRY,
  });

  assert.deepEqual(creatureParts(bare, 3), [7, 1, 3]);
  assert.deepEqual(creatureParts(shielded, 3), [5, 0, 1]);
  assert.deepEqual(powers(bare, 3), ["flame", undefined, undefined]);
  assert.equal("power" in bare.exchanges[1].characterAction, false);
});

test("„płomyk” of more than the blow leaves 1 of it", () => {
  // Catches a flame that brings a blow to zero by itself.
  const held = piece("club", 2, "flame", 10);
  const result = fight({ held, rules: [rule(CLUB)] });

  assert.deepEqual(creatureParts(result, 3), [7, 1, 7]);
});

test("„płomyk” waits through a lost turn and then adds to the reduction of „Odskocz”", () => {
  // Catches a flame spent in a lost turn, or one that replaces the reduction of the dodge.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    natureEnergy: 30,
    rules: [
      rule({ kind: "gale" }),
      rule({ kind: "dodge" }, hurt(24)),
      rule(CLUB),
    ],
  });

  // The dodge leaves 2 of the blow of 7, „płomyk” 1 of it.
  assert.deepEqual(creatureParts(result, 4), [7, "lost", "lost", 1]);
  assert.deepEqual(powers(result, 3), [undefined, "flame", undefined]);
});

test("„płomyk” leaves at 0 a blow that the waiting reduction brought to 0", (t) => {
  // Catches a floor of 1 that raises a blow which takes nothing. The wolf of this case strikes 4.
  const { strikeDamage } = CREATURES.wolf;
  CREATURES.wolf.strikeDamage = 4;
  t.after(() => {
    CREATURES.wolf.strikeDamage = strikeDamage;
  });
  const result = fight({
    held: piece("club", 2, "flame", 4),
    rules: [rule(CLUB)],
    skills: PARRY,
  });

  assert.deepEqual(creatureParts(result, 2), [4, 0]);
});

test("„płomyk” goes with a blow that the shield would take whole anyway", () => {
  // Catches a flame that waits for a blow it can show on: the shield of 9 breaks at its second blow.
  const result = fight({
    held: piece("club", 2, "flame", 4),
    shield: shield(9, 2),
    rules: [rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 3), [0, 0, 7]);
});

test("„płomyk” waits while the creature dodges", (t) => {
  // The wolf of this case dodges below 23 health until a spell has taken nature energy.
  const { rules } = CREATURES.wolf;
  CREATURES.wolf.rules = [
    {
      condition: { kind: "natureEnergyBelow", value: 100 },
      action: { kind: "strike" },
    },
    {
      condition: { kind: "healthBelow", value: 23 },
      action: { kind: "dodge" },
    },
    { condition: ALWAYS, action: { kind: "strike" } },
  ];
  t.after(() => {
    CREATURES.wolf.rules = rules;
  });
  const result = fight({
    held: piece("club", 2, "flame", 4),
    rules: [rule({ kind: "spark" }, hurt(24)), rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 3), [7, "dodge", 3]);
});

test("„żar” burns for its value over 4 turns, whatever the branches of „Żar”, and gives no practice", () => {
  // Catches a burn with the numbers of the spell or of its branches, and practice for the power.
  const skills = {
    emberSpell: {
      practice: 1000,
      ranks: { strongerEmber: 1, longerEmber: 1 },
    },
  };
  const rules = [rule(CLUB)];
  const creature = "bear";
  const result = fight({
    held: piece("club", 1, "ember", 5),
    rules,
    creature,
    skills,
    natureEnergy: 0,
    hasNatureEnergy: false,
  });
  const plain = fight({
    held: piece("club", 1),
    rules,
    creature,
    skills,
    natureEnergy: 0,
    hasNatureEnergy: false,
  });

  assert.deepEqual(effects(result, 6), [
    undefined,
    { burn: { damage: 5, creatureHealth: 64, ends: false } },
    { burn: { damage: 5, creatureHealth: 58, ends: false } },
    { burn: { damage: 5, creatureHealth: 52, ends: false } },
    { burn: { damage: 5, creatureHealth: 46, ends: true } },
    undefined,
  ]);
  assert.deepEqual(powers(result, 3), ["ember", undefined, undefined]);
  assert.deepEqual(result.practice, plain.practice);
});

test("„żar” does not wait at a stun", () => {
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    natureEnergy: 30,
    rules: [rule({ kind: "gale" }), rule(CLUB)],
  });

  assert.deepEqual(powers(result, 2), [undefined, "ember"]);
});

test("„żar” waits while the creature burns and acts after the last turn of that burning", () => {
  // Catches a power that overwrites the burning of the spell, or one spent while it waited.
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    natureEnergy: 15,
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
  // decision: D-582 "The burning or the slowing that the power of a weapon left on the creature (D-791) refuses the spell of the same effect in the same way."
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    rules: [rule({ kind: "ember" }, hurt(70)), rule(CLUB)],
  });

  assert.deepEqual(
    result.exchanges
      .slice(0, 5)
      .map((turn) => turn.characterAction.action.kind),
    ["strike", "strike", "strike", "strike", "ember"],
  );
});

test("„szron” takes the creature's nearest turn, whatever the branches of „Szron”", () => {
  const result = fight({
    held: piece("club", 2, "frost", 1),
    rules: [rule(CLUB)],
    skills: {
      frostSpell: { practice: 1000, ranks: { longerFrost: 1 } },
    },
  });

  assert.deepEqual(creatureParts(result, 3), [7, "lost", 7]);
  assert.deepEqual(effects(result, 3), [
    undefined,
    { slow: { takesTurn: true, ends: true } },
    undefined,
  ]);
  assert.deepEqual(powers(result, 3), ["frost", undefined, undefined]);
});

test("„szron” waits for the end of „Zawierucha”: lost, the blow acts after the second, a third lost", () => {
  // decision: D-791 "„Żar” waits while the creature burns and „szron” while the creature is slowed or stunned, and a power that waits is not spent and acts at the first blow with the same weapon after the last turn of that effect."
  const result = fight({
    held: piece("club", 1, "frost", 1),
    creature: "bear",
    natureEnergy: 30,
    rules: [rule({ kind: "gale" }), rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 5), [12, "lost", "lost", "lost", 12]);
  assert.deepEqual(powers(result, 4), [
    undefined,
    undefined,
    "frost",
    undefined,
  ]);
});

test("„szron” waits while the spell „Szron” of 2 turns slows the creature", () => {
  const result = fight({
    held: piece("club", 1, "frost", 1),
    creature: "bear",
    natureEnergy: 25,
    rules: [rule({ kind: "frost" }), rule(CLUB)],
  });

  assert.deepEqual(creatureParts(result, 5), [12, "lost", 12, "lost", 12]);
  assert.deepEqual(powers(result, 4), [
    undefined,
    undefined,
    "frost",
    undefined,
  ]);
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
  // A burning set by the knife in the third turn would take its first turn in the fourth.
  assert.equal(result.exchanges[3].creatureEffects, undefined);
});

test("a power that only waited is not spent and leaves the one power to a second weapon", () => {
  const result = fight({
    held: piece("club", 1, "frost", 1),
    spare: piece("stoneKnife", 1, "flame", 4),
    creature: "bear",
    natureEnergy: 30,
    rules: [
      rule({ kind: "gale" }),
      rule(EQUIP_KNIFE, hurt(70)),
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
  assert.deepEqual(creatureParts(result, 2), [7, 7]);
});

test("a dodge that wounds by „Kontra” with an enchanted weapon in the hand carries no power", () => {
  const result = fight({
    held: piece("club", 2, "flame", 4),
    rules: [rule({ kind: "dodge" })],
    skills: { dodging: { practice: 1000, ranks: { counter: 1 } } },
  });

  assert.equal(result.exchanges[0].characterAction.damage, 2, "precondition");
  assert.deepEqual(powers(result, 3), [undefined, undefined, undefined]);
  // The dodge leaves 2 of the blow of 7; „płomyk” would leave 1 of those.
  assert.deepEqual(creatureParts(result, 3), [7, 2, 2]);
});

test("the spell „Szron” is refused while the slowing of a weapon lasts", () => {
  // decision: D-582 "The burning or the slowing that the power of a weapon left on the creature (D-791) refuses the spell of the same effect in the same way."
  // The piece slows for 2 turns, so the slowing still lasts when the character picks again.
  const result = fight({
    held: piece("club", 1, "frost", 2),
    creature: "bear",
    rules: [rule({ kind: "frost" }, hurt(70)), rule(CLUB)],
  });

  assert.deepEqual(
    result.exchanges
      .slice(0, 3)
      .map((turn) => turn.characterAction.action.kind),
    ["strike", "strike", "frost"],
  );
});

test("with „Rozbłysk” a waiting power acts after the creature's last turn of the burning", () => {
  // Catches a wait that ends one turn early where the character acts before the creature.
  const result = fight({
    held: piece("club", 1, "ember", 5),
    creature: "bear",
    natureEnergy: 15,
    skills: { sparkSpell: { practice: 1000, ranks: { firstBlow: 1 } } },
    rules: [rule({ kind: "ember" }), rule(CLUB)],
  });

  assert.equal(result.characterFirst, true);
  assert.deepEqual(powers(result, 5), [
    undefined,
    undefined,
    undefined,
    undefined,
    "ember",
  ]);
  // The weapon's own burning starts in that turn: 70 less 12 of the spell, 4 strikes and its 5.
  assert.deepEqual(result.exchanges[4].creatureEffects, {
    burn: { damage: 5, creatureHealth: 49, ends: false },
  });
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
  assert.deepEqual(creatureParts(flame, 3), [12, 8, 12]);
  assert.equal(ember.exchanges[0].characterAction.power, "ember");
  // The throw takes 3 of the 70 and each turn of the burning 5.
  assert.deepEqual(effects(ember, 2), [
    undefined,
    { burn: { damage: 5, creatureHealth: 62, ends: false } },
  ]);
  assert.equal(frost.exchanges[0].characterAction.power, "frost");
  assert.deepEqual(creatureParts(frost, 3), [12, "lost", 12]);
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
    natureEnergy: 30,
    skills: THROWER,
    rules: [
      rule({ kind: "gale" }),
      rule(throwing("club")),
      rule(throwing("stoneKnife")),
    ],
  });

  assert.deepEqual(powers(result, 3), [undefined, undefined, "flame"]);
  assert.deepEqual(creatureParts(result, 4), [12, "lost", "lost", 8]);
});

test("a throw that beats the creature carries no power", () => {
  const result = fight({
    held: piece("club", 8, "flame", 4),
    skills: THROWER,
    rules: [rule(throwing("club"))],
  });

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal("power" in result.exchanges[0].characterAction, false);
});

test("the waiting reduction, „płomyk”, the shield and the third of „Kopnij w łapę” come off a blow in this order", () => {
  // decision: D-791 "It stands beside the waiting reduction of D-144, neither replacing the other, and is taken off after that reduction and before the shield."
  // decision: D-771 "The third is taken off after the waiting reduction and after the shield (D-144), and it never brings a blow to zero by itself"
  const against = (creature) =>
    creatureParts(
      fight({
        held: piece("club", 2, "flame", 4),
        shield: shield(2),
        creature,
        skills: { ...PARRY, kicking: { practice: 105, ranks: { pawKick: 1 } } },
        rules: [rule({ kind: "kickPaw" }), rule(CLUB)],
      }),
      4,
    );

  // The bear strikes 12 and a third of it is 4. Its third blow: 12 − 4 of „Parowanie” − 4 of „płomyk”
  // − 2 of the shield leaves 2, from which the third takes 1; before the shield it would leave 0.
  assert.deepEqual(against("bear"), [10, 6, 1, 2]);
  // The wolf strikes 7 and a third of it is 2. Its third blow: 7 − 4 is 3, „płomyk” leaves 1 of it and
  // the shield 0; a shield taken off before „płomyk” would leave 1.
  assert.deepEqual(against("wolf"), [5, 3, 0, 1]);
});
