// What the scene shows of the turns of a fight: the steps of each turn, the signs of the effects that
// last and how the fight ended. Every record of a turn and every expected look is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  sameTurnLook,
  turnLooks,
} from "../../dist/browser/view/scene-turn-looks.js";

/** The creature's strike that takes `damage` of the character's health. */
const bite = (damage = 7, characterHealth = 50) => ({
  kind: "strike",
  damage,
  characterHealth,
});
const DODGE = { kind: "dodge" };
const LOST = { kind: "lost" };

/** The character's action, as the record holds it. */
const did = (action, more = {}) => ({
  ruleId: 1,
  action,
  refill: false,
  damage: 0,
  creatureHealth: 20,
  characterHealth: 50,
  broke: false,
  ...more,
});

const STICK = { kind: "strike", item: "stick" };
const KICK = { kind: "kick" };
const GUST = { kind: "gust" };
const GALE = { kind: "gale" };
const EMBER = { kind: "ember" };
const FROST = { kind: "frost" };
const WAIT_DODGE = { kind: "dodge" };
const PUT_ON = { kind: "equip", item: "stick" };

const turn = (creatureAction, characterAction, creatureEffects) => ({
  creatureAction,
  characterAction,
  ...(creatureEffects && { creatureEffects }),
});

const looksOf = (
  exchanges,
  { characterFirst = false, outcome = "creatureDeparted" } = {},
) => turnLooks({ exchanges, characterFirst, outcome });

const creature = (action, tookHealth, answer, signs = []) => ({
  side: "creature",
  action,
  tookHealth,
  answer,
  signs,
});
const character = (action, answer, more = {}) => ({
  side: "character",
  action,
  thing: null,
  tookHealth: false,
  broke: false,
  answer,
  signs: [],
  ...more,
});
const fall = (signs = []) => ({ side: "fall", signs });

const stepsOf = (looks) => looks.map(({ steps }) => steps);

test("a bite that takes health gets the hurt and one that takes none is held off", () => {
  // decision: D-831 "In a turn of a fight the scene plays the action of each side together with the other side's answer to it, in the order the fight took them"
  const looks = looksOf([turn(bite(7), did(KICK)), turn(bite(0), did(KICK))]);
  assert.deepEqual(
    looks.map(({ steps }) => steps[0]),
    [
      creature("strike", true, "hitTaken"),
      creature("strike", false, "hitHeldOff"),
    ],
  );
});

test("at a dodge or a lost turn of the creature the character stands ready, or stands with no action of its own", () => {
  const looks = looksOf([
    turn(DODGE, did(KICK)),
    turn(LOST, did(KICK)),
    turn(DODGE, null),
    turn(LOST, null),
  ]);
  assert.deepEqual(
    looks.map(({ steps }) => steps[0]),
    [
      creature("dodge", false, "readiness"),
      creature("lost", false, "readiness"),
      creature("dodge", false, "stands"),
      creature("lost", false, "stands"),
    ],
  );
});

test("an action of the character that takes health hurts the creature, „Podmuch” takes its balance and any other leaves it standing", () => {
  const looks = looksOf(
    [
      turn(bite(), did(KICK, { damage: 3 })),
      turn(bite(), did(WAIT_DODGE)),
      turn(bite(), did(GUST)),
    ],
    { outcome: "characterFled" },
  );
  assert.deepEqual(
    looks.map(({ steps }) => steps[1]),
    [
      character("kick", "hurt", { tookHealth: true }),
      character("dodge", "stands"),
      character("gust", "balanceLost"),
    ],
  );
});

test("a strike names the weapon it is made with and says whether it broke, and „Załóż” names no thing", () => {
  const looks = looksOf([
    turn(bite(), did(STICK, { damage: 5, broke: true })),
    turn(bite(), did(PUT_ON)),
  ]);
  assert.deepEqual(
    looks.map(({ steps }) => steps[1]),
    [
      character("strike", "hurt", {
        thing: "stick",
        tookHealth: true,
        broke: true,
      }),
      character("equip", "stands"),
    ],
  );
});

test("a turn with no action of the character holds the creature's step alone", () => {
  assert.deepEqual(stepsOf(looksOf([turn(bite(), null)])), [
    [creature("strike", true, "hitTaken")],
  ]);
});

test("where the character acts first its step comes before the creature's", () => {
  const looks = looksOf([turn(bite(), did(KICK, { damage: 3 }))], {
    characterFirst: true,
  });
  assert.deepEqual(stepsOf(looks), [
    [
      character("kick", "hurt", { tookHealth: true }),
      creature("strike", true, "hitTaken"),
    ],
  ]);
});

test("the creature's defeat adds the fall as the last step of the last turn and the outcome to it alone", () => {
  const looks = looksOf(
    [
      turn(bite(), did(KICK, { damage: 3 })),
      turn(bite(), did(KICK, { damage: 3 })),
    ],
    { outcome: "creatureDefeated" },
  );
  assert.deepEqual(
    looks.map(({ steps, outcome }) => [steps.length, outcome]),
    [
      [2, null],
      [3, "creatureDefeated"],
    ],
  );
  assert.deepEqual(looks[1].steps[2], fall());
});

test("a fight that ends with the character dead or the creature leaving has no fall", () => {
  for (const outcome of ["characterDied", "creatureDeparted"]) {
    const [look] = looksOf([turn(bite(), null)], { outcome });
    assert.deepEqual(look, {
      startsWith: [],
      steps: [creature("strike", true, "hitTaken")],
      outcome,
    });
  }
});

/** A turn in which the fire takes the creature's last health. */
const fireKills = (characterAction) =>
  turn(null, characterAction, {
    burn: { damage: 3, creatureHealth: 0, ends: false },
  });

test("where the fire beats the creature, the fall is the only step with the creature first and follows the character's action with the character first", () => {
  // decision: D-833 "Health that the fire takes is shown by that sign and by no hit, and a creature the fire beats falls from it"
  const lit = turn(bite(), did(EMBER));
  const creatureFirst = looksOf([lit, fireKills(null)], {
    outcome: "creatureDefeated",
  });
  assert.deepEqual(creatureFirst[1].steps, [fall(["burn"])]);

  const characterFirst = looksOf([lit, fireKills(did(KICK, { damage: 3 }))], {
    characterFirst: true,
    outcome: "creatureDefeated",
  });
  assert.deepEqual(characterFirst[1].steps, [
    character("kick", "hurt", { tookHealth: true, signs: ["burn"] }),
    fall(["burn"]),
  ]);
});

const signsOf = (looks) =>
  looks.map(({ steps }) => steps.map(({ signs }) => signs.join(",")));

const burn = (ends) => ({
  burn: { damage: 3, creatureHealth: 10, ends },
});
const slow = (takesTurn, ends) => ({ slow: { takesTurn, ends } });

test("the stun stands from the spell that leaves it through the second turn the creature loses to it", () => {
  const looks = looksOf([
    turn(bite(), did(GALE)),
    turn(LOST, did(KICK)),
    turn(LOST, did(KICK)),
    turn(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(looks), [
    ["", "stun"],
    ["stun", "stun"],
    ["stun", "stun"],
    ["", ""],
  ]);
});

test("a creature that loses its turn goes on losing it while the character acts, save at the spell that takes it in the same turn", () => {
  const looks = looksOf(
    [turn(LOST, did(GALE)), turn(LOST, did(KICK)), turn(bite(), did(KICK))],
    { characterFirst: true },
  );
  assert.deepEqual(
    looks.map(({ steps }) => steps[0].answer),
    ["stands", "losingTurn", "stands"],
  );
  assert.deepEqual(signsOf(looks), [
    ["stun", "stun"],
    ["stun", "stun"],
    ["", ""],
  ]);
});

test("„Szron” that slows the creature in the turn it is cast in takes that turn, and one cast at a stunned creature does not", () => {
  // decision: D-831 "Where the character acts first and its spell takes the turn of the creature away in that same turn, the creature stands still until the spell and shows the loss from the spell on."
  const looks = looksOf(
    [
      turn(LOST, did(FROST), slow(true, false)),
      turn(bite(), did(KICK), slow(false, true)),
      turn(LOST, did(GALE)),
      turn(LOST, did(FROST), slow(false, false)),
    ],
    { characterFirst: true },
  );
  assert.deepEqual(
    looks.map(({ steps }) => steps[0].answer),
    ["stands", "stands", "stands", "losingTurn"],
  );
});

/** A strike with the club at which the power of the club acts. */
const powered = (power) =>
  did({ kind: "strike", item: "club" }, { damage: 5, power });

test("the power of a weapon that acts at a blow leaves the sign its spell leaves, for as long as its effect lasts", () => {
  // decision: D-833 "An effect the power of a weapon leaves (D-791) stands as the same sign as after the spell, from the moment the blow or the throw lands"
  const embers = looksOf([
    turn(bite(), powered("ember")),
    turn(bite(), did(KICK), burn(false)),
    turn(bite(), did(KICK), burn(true)),
    turn(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(embers), [
    ["", "burn"],
    ["burn", "burn"],
    ["burn", "burn"],
    ["", ""],
  ]);
  const frosts = looksOf([
    turn(bite(), powered("frost")),
    turn(LOST, did(KICK), slow(true, true)),
    turn(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(frosts), [
    ["", "slow"],
    ["slow", "slow"],
    ["", ""],
  ]);
});

test("„płomyk” shows the fire from its blow to the end of that turn alone, and takes away no fire that burns already", () => {
  // decision: D-833 "„Płomyk”, whose weakening no sign of a spell means, shows the fire of „Żar” from then to the end of that turn alone"
  for (const [characterFirst, first] of [
    [false, ["", "burn"]],
    [true, ["burn", "burn"]],
  ]) {
    const looks = looksOf(
      [turn(bite(), powered("flame")), turn(bite(), did(KICK))],
      { characterFirst },
    );
    assert.deepEqual(signsOf(looks), [first, ["", ""]]);
    assert.deepEqual(looks[1].startsWith, []);
  }
  const burning = looksOf([
    turn(bite(), did(EMBER)),
    turn(bite(), powered("flame"), burn(false)),
    turn(bite(), did(KICK), burn(true)),
  ]);
  assert.deepEqual(signsOf(burning)[2], ["burn", "burn"]);
});

test("„żar” of a weapon that acts in the turn the fire of the spell ends keeps the fire on", () => {
  const looks = looksOf([
    turn(bite(), did(EMBER)),
    turn(bite(), powered("ember"), burn(true)),
    turn(bite(), did(KICK), burn(false)),
  ]);
  assert.deepEqual(signsOf(looks)[2], ["burn", "burn"]);
});

test("a throw of an enchanted weapon leaves the sign a blow with it leaves", () => {
  for (const power of ["flame", "ember", "frost"]) {
    const thrown = did(
      { kind: "throwWeapon", item: "club" },
      { damage: 15, power },
    );
    const [[byThrow], [byBlow]] = [thrown, powered(power)].map((action) =>
      looksOf([turn(bite(), action)]),
    );
    const [, own] = byThrow.steps;
    assert.equal(own.thing, "club");
    assert.deepEqual(own, { ...byBlow.steps[1], action: "throwWeapon" }, power);
  }
});

test("a blow at which no power acted leaves no sign, and one at which a power acted looks different", () => {
  const plain = did({ kind: "strike", item: "club" }, { damage: 5 });
  const [bare] = looksOf([turn(bite(), plain)]);
  assert.deepEqual(signsOf([bare]), [["", ""]]);
  for (const power of ["flame", "ember", "frost"]) {
    const [look] = looksOf([turn(bite(), powered(power))]);
    assert.equal(sameTurnLook(bare, look), false, power);
  }
});

test("a second „Zawierucha” during the stun counts its two turns anew", () => {
  const looks = looksOf([
    turn(bite(), did(GALE)),
    turn(LOST, did(GALE)),
    turn(LOST, did(KICK)),
    turn(LOST, did(KICK)),
    turn(bite(), did(KICK)),
  ]);
  assert.deepEqual(
    looks.map(({ steps }) => steps[0].signs),
    [[], ["stun"], ["stun"], ["stun"], []],
  );
});

test("a turn that a stun and slowing both take counts against the stun", () => {
  const looks = looksOf([
    turn(bite(), did(GALE)),
    turn(LOST, did(FROST)),
    turn(LOST, did(KICK), slow(false, false)),
    turn(bite(), did(KICK), slow(false, true)),
  ]);
  assert.deepEqual(
    looks.map(({ steps }) => steps[0].signs),
    [[], ["stun"], ["stun", "slow"], ["slow"]],
  );
});

test("the burning and the slowing stand from their spell through the turn whose record says they end", () => {
  const looks = looksOf([
    turn(bite(), did(EMBER)),
    turn(bite(), did(FROST), burn(false)),
    turn(LOST, did(KICK), { ...burn(true), ...slow(true, false) }),
    turn(bite(), did(KICK), slow(false, true)),
    turn(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(looks), [
    ["", "burn"],
    ["burn", "burn,slow"],
    ["burn,slow", "burn,slow"],
    ["slow", "slow"],
    ["", ""],
  ]);
});

test("a burning cast again in the turn the old one ends stays on", () => {
  const looks = looksOf([
    turn(bite(), did(EMBER)),
    turn(bite(), did(EMBER), burn(true)),
    turn(bite(), did(KICK), burn(false)),
  ]);
  assert.deepEqual(signsOf(looks)[2], ["burn", "burn"]);
});

test("a turn begins with the signs the turns before it left, and not with those they ended", () => {
  const looks = looksOf(
    [
      turn(bite(), did(EMBER)),
      turn(bite(), did(KICK), burn(false)),
      turn(bite(), did(KICK), burn(true)),
      turn(bite(), did(EMBER)),
    ],
    { characterFirst: true },
  );
  assert.deepEqual(
    looks.map(({ startsWith }) => startsWith),
    [[], ["burn"], ["burn"], []],
  );
});

test("turns that differ in a rule number or an amount of health alone look the same", () => {
  const looks = looksOf([
    turn(bite(7, 50), did(KICK, { damage: 3 })),
    turn(bite(2, 11), {
      ...did(KICK, { damage: 9, creatureHealth: 1, characterHealth: 11 }),
      ruleId: 4,
      refill: true,
    }),
    turn(bite(), null),
  ]);
  assert.equal(sameTurnLook(looks[0], looks[1]), true);
});

test("turns do not look the same where the thing, the health taken, the break, the sign or the end differs", () => {
  const lastOf = (first, second, options) =>
    looksOf([turn(bite(), did(first)), second], options)[1];
  const hit = turn(bite(), did(STICK, { damage: 5 }));
  const plain = lastOf(KICK, hit);
  const others = [
    lastOf(
      KICK,
      turn(bite(), did({ kind: "strike", item: "spear" }, { damage: 5 })),
    ),
    lastOf(KICK, turn(bite(0), did(STICK, { damage: 5 }))),
    lastOf(KICK, turn(bite(), did(STICK, { damage: 5, broke: true }))),
    lastOf(EMBER, hit),
    lastOf(KICK, hit, { outcome: "characterDied" }),
  ];
  assert.deepEqual(
    others.map((other) => sameTurnLook(plain, other)),
    [false, false, false, false, false],
  );
});

const GEAR = {
  mainHand: "stick",
  secondHand: "hideShield",
  head: null,
  torso: null,
  legs: null,
  back: null,
};
const CAPPED = { ...GEAR, head: "fiberCap" };
const BROKEN = { ...CAPPED, secondHand: null };
/** The turns of a fight in which the creature acts first, told with the gear each side leaves. */
const dressedLooks = (after) =>
  turnLooks(
    {
      exchanges: [turn(bite(), did(PUT_ON)), turn(bite(), did(KICK))],
      characterFirst: false,
      outcome: "creatureDefeated",
    },
    GEAR,
    after,
  );

test("a look holds what the character shows of its gear before its first step and as each step leaves it", () => {
  const looks = dressedLooks([
    { creature: GEAR, character: CAPPED },
    { creature: BROKEN, character: BROKEN },
  ]);
  const mainHand = "stick";
  const shield = { mainHand, secondHand: "hideShield" };
  const both = { mainHand, head: "fiberCap", secondHand: "hideShield" };
  const cap = { mainHand, head: "fiberCap" };
  assert.deepEqual(
    looks.map(({ worn, steps }) => [worn, steps.map((step) => step.worn)]),
    [
      [shield, [shield, both]],
      // The fall changes nothing.
      [both, [cap, cap, cap]],
    ],
  );
});

test("turns that differ in the clothes alone do not look the same", () => {
  const kept = { creature: GEAR, character: GEAR };
  const capped = { creature: GEAR, character: CAPPED };
  const [one] = dressedLooks([kept, kept]);
  const [other] = dressedLooks([capped, capped]);
  assert.equal(sameTurnLook(one, other), false);
});

test("turns that differ in the weapon in the hand alone do not look the same", () => {
  const kept = { creature: GEAR, character: GEAR };
  const armed = { ...GEAR, mainHand: "spear" };
  const [one] = dressedLooks([kept, kept]);
  const [other] = dressedLooks([kept, { creature: GEAR, character: armed }]);
  assert.equal(sameTurnLook(one, other), true, "precondition: the first turn");
  const [, after] = dressedLooks([kept, kept]);
  const [, afterArmed] = dressedLooks([
    kept,
    { creature: GEAR, character: armed },
  ]);
  assert.equal(sameTurnLook(after, afterArmed), false);
});
