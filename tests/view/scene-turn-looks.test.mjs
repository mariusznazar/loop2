// What the scene shows of the turns of a fight: the announcement, the step of each turn with the other
// side's reaction, the signs of the effects that last and how the fight ended. Every record of a round
// and every expected look is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  sameTurnLook,
  turnLooks,
} from "../../dist/browser/view/scene-turn-looks.js";

/** The creature's blow that takes `damage`, with the character's defence. */
const bite = (damage = 7, defence = null, missed = false) => ({
  kind: "strike",
  damage,
  characterHealth: 50,
  missed,
  defence,
});
const LOST = { kind: "lost" };
const dodged = (avoided, damage = 0) => ({
  kind: "dodge",
  ruleId: 2,
  avoided,
  damage,
  creatureHealth: 20,
});
const NO_STRENGTH = { kind: "noStrength" };

/** The character's action, as the record holds it. */
const did = (action, more = {}) => ({
  ruleId: 1,
  action,
  refill: false,
  damage: 0,
  creatureHealth: 20,
  characterHealth: 50,
  broke: false,
  missed: false,
  reaction: null,
  ...more,
});

const STICK = { kind: "strike", item: "stick" };
const KICK = { kind: "kick" };
const GUST = { kind: "gust" };
const GALE = { kind: "gale" };
const EMBER = { kind: "ember" };
const PUT_ON = { kind: "equip", item: "stick" };

const AVOIDED = { kind: "dodge", avoided: true };
const FAILED = { kind: "dodge", avoided: false };
const counter = (damage) => ({
  kind: "counterattack",
  damage,
  characterHealth: 40,
});

/** A round with the announced blow of place 0, which the creature can defend against. */
const round = (creatureAction, characterAction, more = {}) => ({
  announced: 0,
  defends: true,
  creatureAction,
  characterAction,
  ...more,
});
/** A round the creature loses. */
const lost = (characterAction, more = {}) =>
  round(characterAction === undefined ? null : LOST, characterAction ?? null, {
    announced: null,
    defends: false,
    ...more,
  });

const looksOf = (exchanges, outcome = "creatureDeparted") =>
  turnLooks({ exchanges, outcome });

const creature = (action, tookHealth, answer, more = {}) => ({
  side: "creature",
  action,
  tookHealth,
  answer,
  dodge: null,
  hurt: false,
  signs: [],
  ...more,
});
const character = (action, answer, more = {}) => ({
  side: "character",
  action,
  thing: null,
  tookHealth: false,
  broke: false,
  answer,
  counter: null,
  signs: [],
  ...more,
});
const waits = (signs = []) => ({ side: "waits", answer: "stands", signs });
const fall = (signs = []) => ({ side: "fall", signs });

const stepsOf = (looks) => looks.map(({ steps }) => steps);
const signsOf = (looks) =>
  looks.map(({ steps }) => steps.map(({ signs }) => signs.join(",")));
/** The first step of the character's turn of a round. */
const own = (characterAction, more) =>
  looksOf([round(bite(), characterAction, more)])[0].steps[0];
/** The step of the creature's turn of a round. */
const theirs = (creatureAction) =>
  looksOf([round(creatureAction, did(KICK))])[1].steps[0];

test("a round gives two looks, the character's turn and then the creature's", () => {
  // decision: D-831 "In a turn of a fight the scene plays the action of one side together with the other side's answer to it, the turns in the order the fight took them"
  const looks = looksOf([
    round(bite(), did(KICK, { damage: 3 })),
    round(bite(0), did(KICK)),
  ]);
  assert.deepEqual(stepsOf(looks), [
    [character("kick", "hurt", { tookHealth: true })],
    [creature("strike", true, "hitTaken")],
    [character("kick", "stands")],
    [creature("strike", false, "hitHeldOff")],
  ]);
});

test("the announcement stands in both turns of a round, with the sign of the defence only while it can still come", () => {
  // decision: D-831 "A round begins with the creature's announcement, which stands through both of its turns, and each turn shows its action and the reaction to it"
  const announcedOf = (action, more) =>
    looksOf([round(bite(), action, more)]).map(({ announced }) => announced);
  const stands = (defends) => ({ move: 2, defends });
  assert.deepEqual(announcedOf(did(KICK), { announced: 2 }), [
    stands(true),
    stands(true),
  ]);
  assert.deepEqual(announcedOf(did(KICK), { announced: 2, defends: false }), [
    stands(false),
    stands(false),
  ]);
  for (const reaction of [AVOIDED, FAILED, counter(5), { kind: "drained" }])
    assert.deepEqual(
      announcedOf(did(KICK, { reaction }), { announced: 2 }),
      [stands(true), stands(false)],
      reaction.kind,
    );
});

test("the creature's dodge lets the strike pass, and one that failed shows as a blow taken", () => {
  assert.deepEqual(
    own(did(STICK, { missed: true, reaction: AVOIDED })),
    character("strike", "dodge", { thing: "stick" }),
  );
  assert.deepEqual(
    own(did(STICK, { damage: 5, reaction: FAILED })),
    character("strike", "hurt", { thing: "stick", tookHealth: true }),
  );
});

test("a counterattack comes in the character's turn, after the creature takes the blow", () => {
  for (const [damage, taken] of [
    [15, "hitTaken"],
    [0, "hitHeldOff"],
  ])
    assert.deepEqual(
      own(did(STICK, { damage: 5, reaction: counter(damage) })),
      character("strike", "hurt", {
        thing: "stick",
        tookHealth: true,
        counter: taken,
      }),
    );
  assert.deepEqual(
    own(did(KICK, { reaction: { kind: "drained" } })),
    character("kick", "stands"),
  );
});

test("the character's defence shows with the creature's blow, and none without the strength for it", () => {
  assert.deepEqual(
    theirs(bite(0, dodged(true), true)),
    creature("strike", false, "readiness", { dodge: "avoided" }),
  );
  assert.deepEqual(
    theirs(bite(7, dodged(false))),
    creature("strike", true, "hitTaken", { dodge: "failed" }),
  );
  assert.deepEqual(
    theirs(bite(7, NO_STRENGTH)),
    creature("strike", true, "hitTaken"),
  );
});

test("„Kontra” that wounds the creature at a dodge hurts it in its own turn, and its defeat by it brings the fall", () => {
  const looks = looksOf(
    [round(bite(0, dodged(true, 4), true), did(KICK))],
    "creatureDefeated",
  );
  assert.deepEqual(looks[1].steps, [
    creature("strike", false, "readiness", { dodge: "avoided", hurt: true }),
    fall(),
  ]);
});

test("a turn of a character with no action shows it standing, and the creature's turn as ever", () => {
  assert.deepEqual(stepsOf(looksOf([round(bite(), null)])), [
    [waits()],
    [creature("strike", true, "hitTaken")],
  ]);
});

test("a lost round shows the stars alone in both turns, with no announcement", () => {
  // decision: D-833 "An effect that lasts over turns (D-140) stands as a sign of its own on the creature for as long as it lasts, every lost turn having one sign, the stars, whatever took it"
  // decision: D-831 "A creature that loses its turn does not threaten in it: the whole turn shows that it loses it, and only the character stands ready."
  const looks = looksOf([lost(did(KICK)), lost(did(STICK))]);
  assert.deepEqual(signsOf(looks), [["stun"], ["stun"], ["stun"], ["stun"]]);
  assert.deepEqual(
    looks.map(({ announced }) => announced),
    [null, null, null, null],
  );
  assert.deepEqual(looks[0].startsWith, ["stun"]);
  assert.equal(looks[0].steps[0].answer, "losingTurn");
  assert.deepEqual(
    looks[1].steps[0],
    creature("lost", false, "readiness", { signs: ["stun"] }),
  );
});

test("„Zawierucha” leaves the stars from the spell through the rounds it takes, and takes no move of its own round", () => {
  // decision: D-831 "No spell and no power of a weapon takes the move of the same round."
  const looks = looksOf([
    round(bite(), did(GALE)),
    lost(did(KICK)),
    lost(did(KICK)),
    round(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(looks), [
    ["stun"],
    ["stun"],
    ["stun"],
    ["stun"],
    ["stun"],
    ["stun"],
    [""],
    [""],
  ]);
  assert.equal(looks[0].steps[0].answer, "stands");
  assert.deepEqual(looks[1].steps[0].action, "strike");
  assert.deepEqual(looks[6].startsWith, []);
});

test("the creature's defeat in the character's turn gives the round that turn alone, with the fall", () => {
  const looks = looksOf(
    [
      round(bite(), did(KICK, { damage: 3 })),
      round(null, did(KICK, { damage: 30 })),
    ],
    "creatureDefeated",
  );
  assert.deepEqual(
    looks.map(({ steps, outcome }) => [steps.length, outcome]),
    [
      [1, null],
      [1, null],
      [2, "creatureDefeated"],
    ],
  );
  assert.deepEqual(looks[2].steps[1], fall());
});

test("a fight that ends with the character dead, fled or left has no fall", () => {
  for (const outcome of ["characterDied", "creatureDeparted"]) {
    const [, look] = looksOf([round(bite(), null)], outcome);
    assert.deepEqual(look, {
      startsWith: [],
      announced: { move: 0, defends: true },
      steps: [creature("strike", true, "hitTaken")],
      outcome,
    });
  }
  const fled = looksOf([round(null, did(GUST))], "characterFled");
  assert.deepEqual(stepsOf(fled), [[character("gust", "balanceLost")]]);
});

const burn = (ends) => ({
  creatureEffects: { burn: { damage: 3, creatureHealth: 10, ends } },
});

test("where the fire beats the creature, the fall is the only step of its turn", () => {
  // decision: D-833 "Health that the fire takes is shown by that sign and by no hit, and a creature the fire beats falls from it"
  const looks = looksOf(
    [round(bite(), did(EMBER)), round(null, did(KICK), burn(false))],
    "creatureDefeated",
  );
  assert.deepEqual(looks[2].steps, [
    character("kick", "stands", { signs: ["burn"] }),
  ]);
  assert.deepEqual(looks[3].steps, [fall(["burn"])]);
});

test("the burning stands from its spell through the creature's turn whose record says it ends", () => {
  const looks = looksOf([
    round(bite(), did(EMBER), burn(false)),
    round(bite(), did(KICK), burn(true)),
    round(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(looks), [
    ["burn"],
    ["burn"],
    ["burn"],
    ["burn"],
    [""],
    [""],
  ]);
  assert.deepEqual(
    looks.map(({ startsWith }) => startsWith),
    [[], ["burn"], ["burn"], ["burn"], [], []],
  );
});

/** A strike with the club at which the power of the club acts. */
const powered = (power) =>
  did({ kind: "strike", item: "club" }, { damage: 5, power });

test("the power of a weapon leaves the sign of its effect from the blow, „szron” that of the stars", () => {
  // decision: D-833 "An effect the power of a weapon leaves (D-791) stands as the same sign as after the spell, from the moment the blow or the throw lands"
  const embers = looksOf([round(bite(), powered("ember"), burn(true))]);
  assert.deepEqual(signsOf(embers), [["burn"], ["burn"]]);
  assert.deepEqual(embers[0].steps[0].power, { signsBefore: [] });
  const frosts = looksOf([
    round(bite(), powered("frost")),
    lost(did(KICK)),
    round(bite(), did(KICK)),
  ]);
  assert.deepEqual(signsOf(frosts), [
    ["stun"],
    ["stun"],
    ["stun"],
    ["stun"],
    [""],
    [""],
  ]);
  assert.equal(frosts[0].steps[0].answer, "hurt");
});

test("„płomyk” shows the fire from its blow to the end of the character's turn alone, and nothing more on a burning creature", () => {
  // decision: D-833 "„Płomyk”, whose weakening no sign of a spell means, shows the fire of „Żar” from then to the end of that turn alone"
  const looks = looksOf([round(bite(), powered("flame"))]);
  assert.deepEqual(signsOf(looks), [["burn"], [""]]);
  assert.deepEqual(looks[1].startsWith, []);
  const burning = looksOf([
    round(bite(), did(EMBER), burn(false)),
    round(bite(), powered("flame"), burn(false)),
  ]);
  assert.deepEqual(signsOf(burning)[2], ["burn"]);
  assert.equal("power" in burning[2].steps[0], false);
});

test("a throw of an enchanted weapon leaves the sign a blow with it leaves", () => {
  for (const power of ["flame", "ember", "frost"]) {
    const thrown = did(
      { kind: "throwWeapon", item: "club" },
      { damage: 15, power },
    );
    const byThrow = own(thrown);
    const byBlow = own(powered(power));
    assert.equal(byThrow.thing, "club");
    assert.deepEqual(byThrow, { ...byBlow, action: "throwWeapon" }, power);
  }
});

test("a blow at which no power acted leaves no sign, and one at which a power acted looks different", () => {
  const plain = did({ kind: "strike", item: "club" }, { damage: 5 });
  const [bare] = looksOf([round(bite(), plain)]);
  assert.deepEqual(signsOf([bare]), [[""]]);
  for (const power of ["flame", "ember", "frost"]) {
    const [look] = looksOf([round(bite(), powered(power))]);
    assert.equal(sameTurnLook(bare, look), false, power);
  }
});

test("turns that differ in a rule number or an amount of health alone look the same", () => {
  const looks = looksOf([
    round(bite(7), did(KICK, { damage: 3 })),
    round(
      { ...bite(2), characterHealth: 11 },
      did(KICK, { damage: 9, creatureHealth: 1, ruleId: 4, refill: true }),
      { strengths: {} },
    ),
    round(bite(), null),
  ]);
  assert.equal(sameTurnLook(looks[0], looks[2]), true);
  assert.equal(sameTurnLook(looks[1], looks[3]), true);
});

test("turns do not look the same where the thing, the health taken, the break, the reaction, the announced blow or the end differs", () => {
  const first = (action, more) => looksOf([round(bite(), action, more)])[0];
  const hit = did(STICK, { damage: 5 });
  const plain = first(hit);
  const others = [
    first(did({ kind: "strike", item: "spear" }, { damage: 5 })),
    first(did(STICK)),
    first(did(STICK, { damage: 5, broke: true })),
    first(did(STICK, { damage: 5, reaction: counter(5) })),
    first(hit, { announced: 1 }),
  ];
  const ends = (outcome) => looksOf([round(bite(), hit)], outcome)[1];
  assert.deepEqual(
    others.map((other) => sameTurnLook(plain, other)),
    others.map(() => false),
  );
  assert.equal(
    sameTurnLook(ends("creatureDeparted"), ends("characterDied")),
    false,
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
/** The turns of a fight, told with the gear each side's turn leaves in each round. */
const dressedLooks = (after) =>
  turnLooks(
    {
      exchanges: [
        round(bite(), did(PUT_ON)),
        round(null, did(KICK, { damage: 30 })),
      ],
      outcome: "creatureDefeated",
    },
    GEAR,
    after,
  );

test("a look holds what the character shows of its gear before its step and as each step leaves it", () => {
  const looks = dressedLooks([
    { character: CAPPED, creature: BROKEN },
    { character: BROKEN, creature: GEAR },
  ]);
  const mainHand = "stick";
  const shield = { mainHand, secondHand: "hideShield" };
  const both = { mainHand, head: "fiberCap", secondHand: "hideShield" };
  const cap = { mainHand, head: "fiberCap" };
  assert.deepEqual(
    looks.map(({ worn, steps }) => [worn, steps.map((step) => step.worn)]),
    [
      [shield, [both]],
      [both, [cap]],
      // The fall changes nothing.
      [cap, [cap, cap]],
    ],
  );
});

test("turns that differ in the clothes or the weapon alone do not look the same", () => {
  const kept = { creature: GEAR, character: GEAR };
  const [one] = dressedLooks([kept, kept]);
  for (const character of [CAPPED, { ...GEAR, mainHand: "spear" }]) {
    const [other] = dressedLooks([{ creature: GEAR, character }, kept]);
    assert.equal(sameTurnLook(one, other), false);
  }
});
