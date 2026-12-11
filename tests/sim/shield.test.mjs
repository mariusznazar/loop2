// A shield in the second hand lowers the damage of each blow a creature deals (D-144): its reduction is
// taken after any waiting reduction, of „Odskocz” or of a weakening, and the damage stays at 0 or more.
// The shield wears by one blow at each blow that reaches it with damage above 0 after that reduction, in
// its piece, and breaks at
// its blows, leaving its slot with no event and no entry of the chronicle (D-481). The practice of „Unik
// przed ciosem” counts only where the dodge itself removed some damage (D-193). Every expected number is
// written out by hand: the wolf strikes 7, a character starts with 100 health, and a kick deals 3 to
// the wolf.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const mapId = "forest";
const map = MAPS[mapId];
const ids = { mapId, characterId: 1 };
const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const DODGE = programFromRules({
  condition: ALWAYS,
  action: { kind: "dodge" },
});

/** A shield kept piece by piece, with its reduction, its blows and the blows it has borne. */
const shield = (blows, reduction = 2, wear = 0) => ({
  kind: "hideShield",
  numbers: { reduction, blows },
  wear,
});

/**
 * A map run of forest at its start whose character holds `worn` in its second hand, or nothing there,
 * and `carried` shields in its backpack, with `skills` bought.
 */
function fighting(program, { worn = null, carried = [], skills = {} } = {}) {
  const { run } = newMapRun(map, 1, program, ids, undefined, skills);
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  const backpack = { ...run.character.backpack };
  if (worn !== null) {
    gear.secondHand = worn.kind;
    gearPieces.secondHand = worn;
  }
  for (const piece of carried) backpack[piece.kind] += 1;
  return {
    ...run,
    character: {
      ...run.character,
      gear,
      gearPieces,
      backpack,
      backpackPieces: carried,
    },
  };
}

test("a wolf's blow of 7 deals 5 with a shield of reduction 2 in the second hand, and 7 without it", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  // decision: D-478 "Each piece of clothing makes the body cool more slowly than it does without it, the leather tunic more slowly than the fibre tunic too and the fur tunic more slowly than the leather one, and the hide shield makes the damage of a blow lower than with a second hand without it."
  const withShield = resolveCombat(
    fighting(KICK, { worn: shield(20) }),
    "wolf",
    KICK,
  );
  const without = resolveCombat(fighting(KICK), "wolf", KICK);

  assert.equal(withShield.exchanges[0].creatureAction.damage, 5);
  assert.equal(withShield.exchanges[0].creatureAction.characterHealth, 95);
  assert.equal(without.exchanges[0].creatureAction.damage, 7);
  assert.equal(without.exchanges[0].creatureAction.characterHealth, 93);
});

test("a wolf's blow of 7 deals 4 with a shield of reduction 3 in the second hand", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  const run = fighting(KICK, { worn: shield(20, 3) });
  const result = resolveCombat(run, "wolf", KICK);

  assert.equal(result.exchanges[0].creatureAction.damage, 4);
  assert.equal(result.exchanges[0].creatureAction.characterHealth, 96);
});

test("a weakening of „Podcięcie” and a shield of 2 leave a wolf's blow of 7 at 3", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  // Catches a shield that takes nothing off a blow a weakening has lowered. One rank weakens the blow
  // after a kick by 2: the first blow meets no weakening, 7 - 2 = 5, and the next 7 - 2 - 2 = 3.
  const skills = { kicking: { practice: 60, ranks: { legSweep: 1 } } };
  const result = resolveCombat(
    fighting(KICK, { worn: shield(100), skills }),
    "wolf",
    KICK,
  );

  assert.deepEqual(
    result.exchanges
      .slice(0, 2)
      .map((exchange) => exchange.creatureAction.damage),
    [5, 3],
  );
});

test("a shield in the backpack lowers no blow, the second hand being empty", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  const run = fighting(KICK, { carried: [shield(20)] });
  const result = resolveCombat(run, "wolf", KICK);

  assert.equal(result.exchanges[0].creatureAction.damage, 7);
  assert.equal(result.exchanges[0].creatureAction.characterHealth, 93);
});

test("a dodge of 5 and a shield of 2 leave the blow after the dodge at 0, and the shield takes nothing more", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  // decision: D-144 "Another dodge refreshes that reduction, the strike consumes it with damage floored at zero, a creature’s dodge leaves it pending, and the encounter’s end clears it."
  const run = fighting(DODGE, { worn: shield(100) });
  const result = resolveCombat(run, "wolf", DODGE);

  // The first strike meets no dodge: 7 - 2 = 5. The dodge sets 5, so the next strike is 7 - 5 - 2 = 0.
  assert.equal(result.exchanges[0].creatureAction.damage, 5);
  assert.equal(result.exchanges[1].creatureAction.damage, 0);
  assert.equal(result.exchanges[1].creatureAction.characterHealth, 95);
});

test("the dodge of 6 from the rank of „Zwinny odskok” with a shield of 2 floors the blow at 0", () => {
  // decision: D-144 "Another dodge refreshes that reduction, the strike consumes it with damage floored at zero, a creature’s dodge leaves it pending, and the encounter’s end clears it."
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  const skills = { dodging: { practice: 15, ranks: { agileDodge: 1 } } };
  const run = fighting(DODGE, { worn: shield(100), skills });
  const result = resolveCombat(run, "wolf", DODGE);

  assert.equal(result.exchanges[0].creatureAction.damage, 5);
  assert.equal(result.exchanges[1].creatureAction.damage, 0);
  assert.equal(result.characterHealth, 95);
  // The dodge leaves 1 of each strike after the first, so the shield wears at all 40 strikes (D-481).
  assert.deepEqual(result.gearPieces.secondHand, shield(100, 2, 40));
});

// The data give „Zwinny odskok” one rank, so no purchase makes a dodge that takes a whole bite; two ranks
// written into the skills make a dodge of 7, the wolf's whole blow.
test("a blow that a dodge brought to 0 wears no shield, with ranks of „Zwinny odskok” above what the data allow", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // Catches a shield worn by a blow of the creature that the dodge took whole.
  const skills = { dodging: { practice: 15, ranks: { agileDodge: 2 } } };
  const run = fighting(DODGE, { worn: shield(100), skills });
  const result = resolveCombat(run, "wolf", DODGE);

  assert.equal(result.exchanges[1].creatureAction.damage, 0);
  assert.equal(result.characterHealth, 95);
  // Only the first strike, which met no dodge, reached the shield.
  assert.deepEqual(result.gearPieces.secondHand, shield(100, 2, 1));
});

test("bites reduced by a shield with no dodge add no practice of „Unik przed ciosem”", () => {
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when it removes some damage from an enemy strike, counted in the turn of that strike."
  // The shield takes 2 of each of the wolf's six bites; no dodge removes any of it, so the practice stays at 0.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(20) }),
    "wolf",
    KICK,
  );

  assert.equal(result.exchanges.length, 8);
  assert.equal(result.practice.dodging ?? 0, 0);
});

test("the practice of „Unik przed ciosem” grows by one at each strike that the dodge's reduction takes damage from", () => {
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when it removes some damage from an enemy strike, counted in the turn of that strike."
  // The dodge removes 5 from each strike after the first, the shield taking 2 more: 39 strikes of 40.
  const result = resolveCombat(
    fighting(DODGE, { worn: shield(100) }),
    "wolf",
    DODGE,
  );

  assert.equal(result.exchanges.length, 40);
  assert.equal(result.practice.dodging, 39);
});

test("a shield wears by one blow at each blow of a creature that reaches it, and keeps the wear in its piece", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // decision: D-481 "The break of a piece of clothing or of a shield gives no event of the simulation and no entry of the chronicle, and the record of a turn of an encounter holds nothing of a shield's break."
  // Six bites of 5 reach the shield, the wolf's seventh turn is its dodge, which no blow reaches.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(20) }),
    "wolf",
    KICK,
  );

  assert.deepEqual(
    result.exchanges
      .slice(0, 6)
      .map((exchange) => exchange.creatureAction.damage),
    [5, 5, 5, 5, 5, 5],
  );
  assert.equal(result.characterHealth, 70);
  assert.equal(result.gear.secondHand, "hideShield");
  assert.deepEqual(result.gearPieces.secondHand, shield(20, 2, 6));
  assert.deepEqual(result.exchanges[0].creatureAction, {
    kind: "strike",
    damage: 5,
    characterHealth: 95,
  });
});

test("a shield wears by a blow that its reduction takes all of, and the damage stays 0", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero."
  // The wolf's 7 meets a shield of 9: the damage is 0, yet the blow reached the shield with 7 above 0.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(20, 9) }),
    "wolf",
    KICK,
  );

  assert.deepEqual(
    result.exchanges
      .slice(0, 6)
      .map((exchange) => exchange.creatureAction.damage),
    [0, 0, 0, 0, 0, 0],
  );
  assert.equal(result.characterHealth, 100);
  assert.deepEqual(result.gearPieces.secondHand, shield(20, 9, 6));
});

test("a shield with its last blow left breaks at that blow, leaves its slot and its piece, and gives no sign of it in the record", () => {
  // decision: D-481 "The break of a piece of clothing or of a shield gives no event of the simulation and no entry of the chronicle, and the record of a turn of an encounter holds nothing of a shield's break."
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // Three blows reach a shield of 3 blows: the third breaks it. The bites after it are the wolf's 7.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(3) }),
    "wolf",
    KICK,
  );

  assert.deepEqual(
    result.exchanges
      .slice(0, 6)
      .map((exchange) => exchange.creatureAction.damage),
    [5, 5, 5, 7, 7, 7],
  );
  assert.equal(result.characterHealth, 64);
  assert.equal(result.gear.secondHand, null);
  assert.equal(result.gearPieces.secondHand, null);
  assert.deepEqual(result.exchanges[2].creatureAction, {
    kind: "strike",
    damage: 5,
    characterHealth: 85,
  });
  assert.deepEqual(result.exchanges[3].creatureAction, {
    kind: "strike",
    damage: 7,
    characterHealth: 78,
  });
});

test("the wear of a shield stays with its piece from one encounter to the next", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // The first encounter leaves 6 blows borne; the second, from the gear and pieces the first left, adds 6 more.
  const start = fighting(KICK, { worn: shield(20) });
  const first = resolveCombat(start, "wolf", KICK);
  const next = {
    ...start,
    character: {
      ...start.character,
      gear: first.gear,
      gearPieces: first.gearPieces,
    },
  };
  const second = resolveCombat(next, "wolf", KICK);

  assert.deepEqual(second.gearPieces.secondHand, shield(20, 2, 12));
});
