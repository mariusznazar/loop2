// A shield in the second hand lowers the damage of each blow a creature deals (D-144): the reduction of
// its piece, never below 0. The shield wears by one blow at each blow that reaches it, in its piece, and
// breaks at its blows, leaving its slot with no event and no entry of the chronicle (D-481). Every
// expected number is written out by hand: the wolf bites for 4 and leaps for 10, the fox bites for 3
// and 8 and has 24 health and no defence, a kick deals 3 and a character starts with 100 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const mapId = "forest";
const map = MAPS[mapId];
const ids = { mapId, characterId: 1 };
const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const IDLE = programFromRules();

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
  const { run } = newMapRun(map, 1, program, ids, { skills });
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

/** The damage of the creature's strikes in the first `count` turns. */
const blows = (result, count) =>
  result.exchanges
    .slice(0, count)
    .map((exchange) => exchange.creatureAction.damage);

test("a shield in the second hand takes the reduction of its piece off each blow of a creature", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, never below zero."
  // decision: D-478 "Each piece of clothing makes the body cool more slowly than it does without it, the leather tunic more slowly than the fibre tunic too and the fur tunic more slowly than the leather one, and the hide shield makes the damage of a blow lower than with a second hand without it."
  const bitten = (worn) =>
    resolveCombat(fighting(IDLE, { worn }), "wolf", IDLE);

  assert.deepEqual(blows(bitten(null), 2), [4, 10]);
  assert.deepEqual(blows(bitten(shield(100)), 2), [2, 8]);
  assert.deepEqual(blows(bitten(shield(100, 3)), 2), [1, 7]);
  assert.equal(
    bitten(shield(100, 3)).exchanges[0].creatureAction.characterHealth,
    99,
  );
});

test("a shield in the backpack lowers no blow, the second hand being empty", () => {
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, never below zero."
  const run = fighting(IDLE, { carried: [shield(20)] });
  const result = resolveCombat(run, "wolf", IDLE);

  assert.equal(result.exchanges[0].creatureAction.damage, 4);
  assert.equal(result.exchanges[0].creatureAction.characterHealth, 96);
});

test("bites reduced by a shield with no dodge add no practice of „Unik przed ciosem”", () => {
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when any blow of a creature missed by it, counted in the turn of that blow."
  // The shield takes 2 of each of the fox's bites; no dodge misses any of them.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(20) }),
    "fox",
    KICK,
  );

  assert.equal(result.exchanges.length, 8);
  assert.equal(result.practice.dodging ?? 0, 0);
});

test("a shield wears by one blow at each blow of a creature that reaches it, and keeps the wear in its piece", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // decision: D-481 "The break of a shield gives no event of the simulation and no entry of the chronicle, and the record of a turn of an encounter holds nothing of it."
  // Eight kicks beat the fox, and it bites after each of the first seven.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(20) }),
    "fox",
    KICK,
  );

  assert.deepEqual(blows(result, 7), [1, 6, 1, 6, 1, 6, 1]);
  assert.equal(result.characterHealth, 78);
  assert.equal(result.gear.secondHand, "hideShield");
  assert.deepEqual(result.gearPieces.secondHand, shield(20, 2, 7));
  assert.deepEqual(result.exchanges[0].creatureAction, {
    kind: "strike",
    damage: 1,
    characterHealth: 99,
    missed: false,
    defence: null,
  });
});

test("a shield wears by a blow that its reduction takes all of, and the damage stays 0", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // decision: D-144 "A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, never below zero."
  // The fox's 3 and 8 meet a shield of 9: the damage is 0, yet each blow reached the shield above 0.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(20, 9) }),
    "fox",
    KICK,
  );

  assert.deepEqual(blows(result, 7), [0, 0, 0, 0, 0, 0, 0]);
  assert.equal(result.characterHealth, 100);
  assert.deepEqual(result.gearPieces.secondHand, shield(20, 9, 7));
});

test("a shield with its last blow left breaks at that blow, leaves its slot and its piece, and gives no sign of it in the record", () => {
  // decision: D-481 "The break of a shield gives no event of the simulation and no entry of the chronicle, and the record of a turn of an encounter holds nothing of it."
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // Three blows reach a shield of 3 blows: the third breaks it. The bites after it are the fox's own.
  const result = resolveCombat(
    fighting(KICK, { worn: shield(3) }),
    "fox",
    KICK,
  );

  assert.deepEqual(blows(result, 7), [1, 6, 1, 8, 3, 8, 3]);
  assert.equal(result.characterHealth, 70);
  assert.equal(result.gear.secondHand, null);
  assert.equal(result.gearPieces.secondHand, null);
  assert.deepEqual(result.exchanges[2].creatureAction, {
    kind: "strike",
    damage: 1,
    characterHealth: 92,
    missed: false,
    defence: null,
  });
  assert.deepEqual(result.exchanges[3].creatureAction, {
    kind: "strike",
    damage: 8,
    characterHealth: 84,
    missed: false,
    defence: null,
  });
});

test("the wear of a shield stays with its piece from one encounter to the next", () => {
  // decision: D-481 "A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144)."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // The first encounter leaves 7 blows borne; the second, from the gear and pieces the first left, adds 7 more.
  const start = fighting(KICK, { worn: shield(20) });
  const first = resolveCombat(start, "fox", KICK);
  const next = {
    ...start,
    character: {
      ...start.character,
      gear: first.gear,
      gearPieces: first.gearPieces,
    },
  };
  const second = resolveCombat(next, "fox", KICK);

  assert.deepEqual(second.gearPieces.secondHand, shield(20, 2, 14));
});
