// What each side of a fight has left at the turn the scene shows (D-1264): the pure function of
// src/browser/view/fight-strength.ts, on records written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { fightStrength } from "../../dist/browser/view/fight-strength.js";

/** A round in which the character strikes and pays, and the wolf bites and the character does not defend. */
const ROUND = {
  announced: 0,
  defends: true,
  characterAction: {
    ruleId: 1,
    action: { kind: "strike", item: "stick" },
    damage: 6,
    creatureHealth: 18,
    characterHealth: 90,
    refill: false,
    broke: false,
    missed: false,
    reaction: null,
  },
  creatureAction: {
    kind: "strike",
    damage: 4,
    characterHealth: 86,
    missed: false,
    defence: null,
  },
  strengths: {
    afterCharacter: { character: 60, creature: 30 },
    afterCreature: { character: 50, creature: 30 },
    afterReturn: { character: 70, creature: 30 },
  },
};

/** The round after it: a counterattack, a dodge of the character and a „Kontra”. */
const SECOND = {
  ...ROUND,
  characterAction: {
    ...ROUND.characterAction,
    creatureHealth: 12,
    characterHealth: 86,
    reaction: { kind: "counterattack", damage: 5, characterHealth: 81 },
  },
  creatureAction: {
    kind: "strike",
    damage: 0,
    characterHealth: 81,
    missed: true,
    defence: {
      kind: "dodge",
      ruleId: 2,
      avoided: true,
      damage: 3,
      creatureHealth: 9,
    },
  },
  strengths: {
    afterCharacter: { character: 30, creature: 0 },
    afterCreature: { character: 20, creature: 0 },
    afterReturn: { character: 40, creature: 30 },
  },
};

const turnsOf = (...exchanges) => ({
  kind: "turns",
  result: { exchanges, outcome: "creatureDeparted" },
  gearAfterTurns: [],
});

/** A craftsman of 90 health attacked by a wolf. */
const RUN = {
  hasNatureEnergy: false,
  natureEnergy: 0,
  body: { health: 90 },
  completion: null,
  death: null,
  activeCombat: { creatureId: "wolf", attackMinute: 10, resolveMinute: 15 },
};

const at = (turn, share, turns = turnsOf(ROUND, SECOND)) => {
  const { character, creature } = fightStrength(RUN, turns, { turn, share });
  return [
    character.health,
    character.stamina,
    creature.health,
    creature.stamina,
  ];
};

// Catches values that run ahead of the scene, lag a turn behind it or skip the return of a round
// (D-1264): each row is character health and stamina, then creature health and stamina.
test("the values follow the turn the scene shows, and before the first turn they are full", () => {
  // decision: D-1264 "The stamina of the creature is in the same unit as the character's, its bar full at its own maximum, and the values of both sides follow the turn the scene shows"
  assert.deepEqual(at(0, -0.3), [90, 100, 24, 30]);
  assert.deepEqual(at(0, 0), [90, 100, 24, 30]);
  assert.deepEqual(at(0, 0.8), [90, 60, 18, 30]);
  // The creature's turn starts with what the character's turn left.
  assert.deepEqual(at(1, 0.1), [90, 60, 18, 30]);
  assert.deepEqual(at(1, 0.8), [86, 50, 18, 30]);
  // The next round starts after the return at the end of the round.
  assert.deepEqual(at(2, 0.1), [86, 70, 18, 30]);
  assert.deepEqual(at(2, 0.8), [81, 30, 12, 0]);
  assert.deepEqual(at(3, 1), [81, 20, 9, 0]);
});

test("a creature that the fire hurts shows its health after the fire", () => {
  const burnt = {
    ...ROUND,
    creatureAction: { kind: "lost" },
    creatureEffects: { burn: { damage: 2, creatureHealth: 16, ends: false } },
  };
  assert.deepEqual(at(1, 0.8, turnsOf(burnt)), [90, 50, 16, 30]);
});

test("a round that the character's turn ended has no creature turn", () => {
  const last = { ...ROUND, creatureAction: null };
  assert.deepEqual(at(0, 1, turnsOf(last, SECOND)), [90, 60, 18, 30]);
  assert.deepEqual(at(1, 0.8, turnsOf(last, SECOND)), [81, 30, 12, 0]);
});

test("turns not counted show what the sides start with", () => {
  assert.deepEqual(at(1, 0.8, { kind: "notYet" }), [90, 100, 24, 30]);
});

test("a mage has no stamina, and a creature without a defence none either", () => {
  const mage = {
    ...RUN,
    hasNatureEnergy: true,
    natureEnergy: 80,
    activeCombat: { ...RUN.activeCombat, creatureId: "fox" },
  };
  const { character, creature } = fightStrength(mage, { kind: "notYet" });
  assert.deepEqual(character, {
    health: 90,
    stamina: null,
    natureEnergy: 80,
  });
  assert.deepEqual(creature, { health: 30, stamina: null });
});

// Catches the nature energy of a mage standing at its value of before the fight while the turns pay it
// and the rounds give it back.
test("the nature energy of a mage follows the turn the scene shows", () => {
  // decision: D-1264 "The stamina of the creature is in the same unit as the character's, its bar full at its own maximum, and the values of both sides follow the turn the scene shows"
  const mage = { ...RUN, hasNatureEnergy: true, natureEnergy: 100 };
  const energy = (turn, share) => {
    const { character } = fightStrength(mage, turnsOf(ROUND, SECOND), {
      turn,
      share,
    });
    return [character.stamina, character.natureEnergy];
  };
  assert.deepEqual(energy(0, 0), [null, 100]);
  assert.deepEqual(energy(0, 0.8), [null, 60]);
  assert.deepEqual(energy(1, 0.8), [null, 50]);
  assert.deepEqual(energy(2, 0.1), [null, 70]);
  assert.deepEqual(energy(3, 1), [null, 20]);
});

test("there is no strength outside a fight, after a death and after a completion", () => {
  const turns = turnsOf(ROUND);
  assert.equal(fightStrength({ ...RUN, activeCombat: null }, turns), null);
  assert.equal(fightStrength({ ...RUN, death: { minute: 10 } }, turns), null);
  assert.equal(fightStrength({ ...RUN, completion: {} }, turns), null);
});

test("a fight on a journey starts with the creature's health at the distance it began at", () => {
  // decision: D-1264 "In a journey the health of the creature and the maximum of its bar are those of the distance from the camp where the fight began (D-1162)."
  const strength = fightStrength(
    { ...RUN, activeCombat: { ...RUN.activeCombat, tilesToCamp: 20 } },
    { kind: "uncounted" },
  );
  assert.equal(strength.creature.health, 35);
  assert.equal(strength.tilesToCamp, 20);
});
