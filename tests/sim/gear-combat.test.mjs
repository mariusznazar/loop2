// The strike with the gear of a character: „Uderz — Patyk” takes its stick from the main hand, an
// empty hand takes one stick from the backpack at the strike, in the same turn, the stick stays in the
// hand, and the turns of an encounter read the gear and the backpack as the turns before left them,
// which the map run takes when the turns resolve. Every gear, backpack and health expected is written
// out here: the fox has 24 health, no defence and bites for 3 and 8.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import {
  actionRefusal,
  conditionHolds,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const mapId = "forest";
const map = MAPS[mapId];
const ALWAYS = { kind: "always" };
const STRIKE = { kind: "strike", item: "stick" };
const KICK = { kind: "kick" };

/** The gear of a new character: the nine slots of the data, each holding none. */
const EMPTY_GEAR = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};
const STICK_IN_HAND = { ...EMPTY_GEAR, mainHand: "stick" };
const NO_PIECES = { stick: 0, berry: 0, moss: 0, fiber: 0, bandage: 0 };

/** A map run at its start whose character carries `sticks` sticks and holds `gear`. */
function carrying(program, sticks, gear) {
  return newMapRun(
    map,
    1,
    program,
    { mapId, characterId: 1 },
    { skills: {}, backpack: { ...NO_PIECES, stick: sticks }, gear },
  ).run;
}

/** The exchanges in which the character's action took its piece from the backpack first. */
function refills(result) {
  return result.exchanges.filter(
    (exchange) => exchange.characterAction?.refill === true,
  ).length;
}

test("a strike with a stick in the main hand takes that stick and leaves the backpack's sticks", () => {
  // decision: D-23 "Which piece of an item an action uses — which of the sticks of the backpack goes into a campfire — the simulation chooses, not the program, and an action that uses an item from the gear uses the piece the gear holds (D-451)."
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear"
  // decision: D-456 "„Uderz — {rzecz}” takes its weapon from the main hand and from no other slot."
  const program = programFromRules({ condition: ALWAYS, action: STRIKE });
  const run = carrying(program, 2, STICK_IN_HAND);
  const result = resolveCombat(run, "fox", program);

  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 4);
  assert.equal(result.characterHealth, 86);
  assert.equal(refills(result), 0);
  assert.deepEqual(result.gear, STICK_IN_HAND);
  assert.deepEqual(result.backpack, { ...NO_PIECES, stick: 2 });
});

test("a strike at an empty main hand takes one stick from the backpack into the hand and strikes in the same turn", () => {
  // decision: D-457 "An empty slot of the gear stays empty until a rule puts something on it or the character uses an action that takes a piece from that slot."
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457)"
  const program = programFromRules({ condition: ALWAYS, action: STRIKE });
  const run = carrying(program, 3, EMPTY_GEAR);
  const runBefore = structuredClone(run);
  const programBefore = structuredClone(program);
  const result = resolveCombat(run, "fox", program);

  // Four strikes of 6 beat the fox, which bites after each of the first three: 100 - 3 - 8 - 3 = 86.
  assert.equal(result.outcome, "creatureDefeated");
  assert.equal(result.exchanges.length, 4);
  assert.equal(result.characterHealth, 86);
  assert.deepEqual(result.exchanges[0].characterAction, {
    ruleId: 1,
    action: STRIKE,
    refill: true,
    damage: 6,
    creatureHealth: 18,
    characterHealth: 100,
    broke: false,
    missed: false,
    reaction: null,
  });
  assert.equal(refills(result), 1);
  assert.deepEqual(result.gear, STICK_IN_HAND);
  assert.deepEqual(result.backpack, { ...NO_PIECES, stick: 2 });
  assert.deepEqual(run, runBefore);
  assert.deepEqual(program, programBefore);
});

test("with no stick in the main hand or the backpack the strike is passed over with „brakuje 1 × patyk”, and a stick in the hand alone is enough", () => {
  // decision: D-456 "„Uderz — {rzecz}” takes its weapon from the main hand and from no other slot."
  const program = programFromRules(
    { condition: ALWAYS, action: STRIKE },
    { condition: ALWAYS, action: KICK },
  );
  const fight = { combat: { health: 100, opponentHealth: 24 } };
  const cases = [
    ["nothing anywhere", EMPTY_GEAR, 0, "blocked", "brakuje 1 × patyk"],
    [
      "a stick in the second hand",
      { ...EMPTY_GEAR, secondHand: "stick" },
      0,
      "blocked",
      "brakuje 1 × patyk",
    ],
    [
      "a stick in a pocket",
      { ...EMPTY_GEAR, pocket1: "stick" },
      0,
      "blocked",
      "brakuje 1 × patyk",
    ],
    [
      "a stick in the hand and none in the backpack",
      STICK_IN_HAND,
      0,
      "go",
      null,
    ],
    ["an empty hand and a stick in the backpack", EMPTY_GEAR, 1, "go", null],
  ];
  for (const [name, gear, sticks, bar, reason] of cases) {
    const run = carrying(program, sticks, gear);
    assert.deepEqual(
      judgeProgram(run, program, fight).rules[1],
      { bar, reason },
      name,
    );
    const first = resolveCombat(run, "wolf", program).exchanges[0];
    assert.equal(
      first.characterAction.action.kind,
      bar === "go" ? "strike" : "kick",
      name,
    );
  }
});

// Catches a strike that refills a main hand that holds a piece of another item, and one that takes its
// stick from the backpack past that piece. No item of the data but the stick fits the main hand, so the
// hand here holds a bandage, which the data refuse it, to stand for such an item.
test("a strike takes a stick from the backpack only into an empty main hand: a hand holding another item keeps it and the strike is passed over", () => {
  // decision: D-457 "An empty slot of the gear stays empty until a rule puts something on it or the character uses an action that takes a piece from that slot."
  // decision: D-456 "„Uderz — {rzecz}” takes its weapon from the main hand and from no other slot."
  const program = programFromRules(
    { condition: ALWAYS, action: STRIKE },
    { condition: ALWAYS, action: KICK },
  );
  const otherInHand = { ...EMPTY_GEAR, mainHand: "bandage" };
  const run = carrying(program, 2, otherInHand);
  const fight = { combat: { health: 100, opponentHealth: 24 } };
  assert.equal(judgeProgram(run, program, fight).rules[1].bar, "blocked");
  const result = resolveCombat(run, "wolf", program);
  assert.equal(result.exchanges[0].characterAction.action.kind, "kick");
  assert.equal(refills(result), 0);
  assert.deepEqual(result.gear, otherInHand);
  assert.deepEqual(result.backpack, { ...NO_PIECES, stick: 2 });
});

test("outside combat the strike stays refused with „tylko w walce”, a stick in the main hand or not", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it, but for „Załóż” (D-458)."
  for (const [gear, sticks] of [
    [STICK_IN_HAND, 0],
    [EMPTY_GEAR, 1],
  ]) {
    const run = carrying(programFromRules(), sticks, gear);
    assert.equal(actionRefusal(run, STRIKE), "tylko w walce");
  }
});

test("each turn reads the backpack and the gear as the turns before left them", () => {
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  // decision: D-23 "A character acts only by its program: in each free game minute and immediately before its action in each combat turn it carries out the first program rule whose condition holds and whose action of the character can be carried out then"
  // The first strike takes the one stick into the hand, so from the second turn „Zapas poniżej 1 szt.
  // · Patyk” holds and the kick above the strike wins.
  const program = programFromRules(
    {
      condition: { kind: "itemBelow", item: "stick", value: 1 },
      action: KICK,
    },
    { condition: ALWAYS, action: STRIKE },
  );
  const result = resolveCombat(
    carrying(program, 1, EMPTY_GEAR),
    "wolf",
    program,
  );
  const [first, second] = result.exchanges.map(
    (exchange) => exchange.characterAction,
  );

  assert.equal(first.ruleId, 2);
  assert.equal(first.refill, true);
  assert.equal(second.ruleId, 1);
  assert.equal(second.action.kind, "kick");
  assert.equal(refills(result), 1);
  assert.deepEqual(result.gear, STICK_IN_HAND);
  assert.deepEqual(result.backpack, NO_PIECES);
});

test("a strike that takes the last stick into the hand turns no later strike into a second take", () => {
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  const program = programFromRules({ condition: ALWAYS, action: STRIKE });
  const result = resolveCombat(
    carrying(program, 1, EMPTY_GEAR),
    "wolf",
    program,
  );

  assert.equal(result.outcome, "creatureDefeated");
  assert.ok(
    result.exchanges.every(
      (exchange) => exchange.characterAction.action.kind === "strike",
    ),
  );
  assert.equal(refills(result), 1);
  assert.equal(result.exchanges[0].characterAction.refill, true);
  assert.deepEqual(result.backpack, NO_PIECES);
});

test("the map run takes the gear and the backpack its fight left, and the stick in the hand serves no action of the backpack", () => {
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  // decision: D-455 "The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas” and by no badge of the backpack on the screen of a map run (D-311), and is taken by none of the actions that take pieces from the backpack — „Zasil”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Wytwórz — ognisko”, „Wytwórz”, „Zjedz” and „Opatrz”."
  const program = programFromRules({ condition: ALWAYS, action: STRIKE });
  const attack = { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 };
  const carried = carrying(program, 1, EMPTY_GEAR);
  const fighting = {
    ...carried,
    // The loot's items are keys of the backpack, as every backpack of the game holds them (D-480).
    character: {
      ...carried.character,
      backpack: {
        ...carried.character.backpack,
        wolfHide: 0,
        wolfFang: 0,
        wolfCarcass: 0,
      },
    },
    current: null,
    activeCombat: attack,
    lastCombat: { ...attack, result: null },
  };
  const before = structuredClone(fighting);
  const resolved = stepMinute(fighting, map, program).run;

  assert.equal(resolved.lastCombat.result.outcome, "creatureDefeated");
  assert.deepEqual(resolved.character.gear, STICK_IN_HAND);
  // The beaten wolf leaves its skin and its fang in the backpack, as its row gives, and no carcass,
  // which no list „Wynieś” of this program names (D-480).
  assert.deepEqual(resolved.character.backpack, {
    ...NO_PIECES,
    wolfHide: 1,
    wolfFang: 1,
    wolfCarcass: 0,
  });
  assert.deepEqual(fighting, before);

  const at = resolved.character.at;
  const byACampfire = {
    ...resolved,
    tiles: resolved.tiles.map((tile) =>
      tile.at.q === at.q && tile.at.r === at.r
        ? { ...tile, revealed: true }
        : tile,
    ),
    campfires: [{ at: { ...at }, minutesLeft: 10 }],
  };
  assert.equal(
    actionRefusal(byACampfire, { kind: "feedCampfire", item: "stick" }),
    "brakuje 1 × patyk",
  );
  assert.equal(
    actionRefusal(byACampfire, { kind: "lightItem", item: "stick" }),
    "brakuje 1 × patyk",
  );
  assert.equal(
    conditionHolds(byACampfire, {
      kind: "itemBelow",
      item: "stick",
      value: 1,
    }),
    true,
  );
});

/** The pieces of the gear slots that hold a piece with numbers of its own: none, unless named. */
const NO_GEAR_PIECES = Object.fromEntries(
  Object.keys(EMPTY_GEAR).map((slot) => [slot, null]),
);
const HATCHET_PIECE = {
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses: 30 },
  wear: 0,
};
const SHIELD_PIECE = {
  kind: "hideShield",
  numbers: { reduction: 2, blows: 20 },
  wear: 0,
};

/** A map run at its start, with `sticks` in the backpack, `gear` and the pieces of `gearPieces` held. */
function holding(program, sticks, gear, gearPieces) {
  return newMapRun(
    map,
    1,
    program,
    { mapId, characterId: 1 },
    {
      skills: {},
      backpack: { ...NO_PIECES, stick: sticks },
      gear,
      gearPieces: { ...NO_GEAR_PIECES, ...gearPieces },
    },
  ).run;
}

// The hatchet fits a pocket of the belt and is no weapon, so a strike with a stick in the main hand must
// deal the same damage whether a hatchet lies in a pocket or not. The first strike of a stick held from
// the start deals 6, as the test of the stick held from the start above gives.
test("a hatchet in a pocket of the belt leaves the damage of a strike as it is", () => {
  // decision: D-456 "The hatchet fits a pocket of the belt too and is no weapon: it is no target of „Uderz — {rzecz}”, and it leaves the strike, the weapon of the main hand and the shield of the second hand as they are without it."
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear"
  const program = programFromRules({ condition: ALWAYS, action: STRIKE });
  const withoutHatchet = resolveCombat(
    holding(program, 2, STICK_IN_HAND, {}),
    "fox",
    program,
  );
  const withHatchet = resolveCombat(
    holding(
      program,
      2,
      { ...STICK_IN_HAND, pocket1: "stoneHatchet" },
      { pocket1: HATCHET_PIECE },
    ),
    "fox",
    program,
  );

  assert.equal(withHatchet.exchanges[0].characterAction.damage, 6);
  assert.equal(withHatchet.outcome, withoutHatchet.outcome);
  assert.equal(withHatchet.characterHealth, withoutHatchet.characterHealth);
  assert.equal(withHatchet.characterHealth, 86);
  assert.deepEqual(
    withHatchet.exchanges.map((exchange) => exchange.characterAction?.damage),
    withoutHatchet.exchanges.map(
      (exchange) => exchange.characterAction?.damage,
    ),
  );
});

// A shield in the second hand takes 2 off each bite of the fox: 3 and 8 become 1 and 6. A hatchet in a pocket must
// take nothing more off and nothing less, so the blows and the character's health come out the same.
test("a hatchet in a pocket of the belt leaves what the shield of the second hand takes off a blow as it is", () => {
  // decision: D-456 "The hatchet fits a pocket of the belt too and is no weapon: it is no target of „Uderz — {rzecz}”, and it leaves the strike, the weapon of the main hand and the shield of the second hand as they are without it."
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, never below zero"
  const program = programFromRules({ condition: ALWAYS, action: KICK });
  const shieldOnly = resolveCombat(
    holding(
      program,
      0,
      { ...EMPTY_GEAR, secondHand: "hideShield" },
      { secondHand: SHIELD_PIECE },
    ),
    "fox",
    program,
  );
  const shieldAndHatchet = resolveCombat(
    holding(
      program,
      0,
      { ...EMPTY_GEAR, secondHand: "hideShield", pocket1: "stoneHatchet" },
      { secondHand: SHIELD_PIECE, pocket1: HATCHET_PIECE },
    ),
    "fox",
    program,
  );

  const blows = (result) =>
    result.exchanges
      .map((exchange) => exchange.creatureAction)
      .filter((record) => record?.kind === "strike")
      .map((record) => record.damage);
  assert.deepEqual(blows(shieldOnly), [1, 6, 1, 6, 1, 6, 1]);
  assert.deepEqual(blows(shieldAndHatchet), blows(shieldOnly));
  assert.equal(shieldAndHatchet.outcome, shieldOnly.outcome);
  assert.equal(shieldAndHatchet.characterHealth, shieldOnly.characterHealth);
});
