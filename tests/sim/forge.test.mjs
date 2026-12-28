// „Wytwórz — miecz” at the furnace (D-992, D-380): when it starts, what it uses and what it counts
// as made on a map that asks for swords. Every number is written out by hand: a sword takes 6 ore, a
// rope and 40 minutes, a rank of „Wprawne kucie” takes 4 of them off, and a burning furnace loses one
// minute in the world's step before an action that ends in that minute lands.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { finishUse } from "../../dist/browser/sim/landing.js";
import { countMadeHere } from "../../dist/browser/sim/made-here.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { pickActivity, stepMinute } from "../../dist/browser/sim/run.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The cases compose their own map with a furnace.
const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const ordering = {
  ...withFurnace,
  solving: {
    streak: 100000,
    madeHere: { items: [{ item: "sword", count: 2 }] },
  },
};
const furnaceAt = offsetToAxial(2, 1);
const beside = offsetToAxial(0, 3);
const SWORD = { kind: "craft", item: "sword" };
const IDLE = programFromRules();
const FORGING = programFromRules({
  condition: { kind: "always" },
  action: SWORD,
});

/** A tree of `skill` with every rank of every branch of it bought. */
const fullTree = (skill) => ({
  [skill]: {
    practice: 1000,
    ranks: Object.fromEntries(
      Object.entries(BRANCHES)
        .filter(([, branch]) => branch.skill === skill)
        .map(([id, branch]) => [id, branch.costs?.length ?? 1]),
    ),
  },
});

/**
 * A run of a craftsman with what one sword takes in the backpack, on `here`, with `minutesLeft` on
 * the furnace of `map`.
 */
function at({
  minutesLeft,
  here = furnaceAt,
  skills = {},
  map = withFurnace,
  ore = 6,
  rope = 1,
  gearPieces,
}) {
  const run = laidRun({ map, items: { ore, rope }, gearPieces });
  return {
    ...run,
    furnace: { ...run.furnace, minutesLeft },
    character: { ...run.character, at: here, skills },
  };
}

/** `run` after it picks „Wytwórz — miecz” and carries it to its end, with the minutes it lasted. */
function forged(run, map = withFurnace) {
  let current = pickActivity(run, FORGING).run;
  assert.deepEqual(current.current.activity.action, SWORD, "precondition");
  const { startMinute, endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, map, IDLE).run;
  return { run: current, minutes: endMinute - startMinute };
}

/** That `run` refuses the sword for `reason` and its pick takes no action and uses nothing. */
function assertRefused(run, reason) {
  assert.equal(actionRefusal(run, SWORD), reason);
  const picked = pickActivity(run, FORGING).run;
  assert.equal(picked.current.activity.kind, "wait");
  assert.deepEqual(picked.character.backpack, run.character.backpack);
}

test("a furnace with one minute too few refuses the sword, with exactly enough it is made", () => {
  // decision: D-992 "A furnace stands cold until the craftsman lights it and burns on only while it is fed, and a thing whose recipe names the furnace is made only on the tile of a burning furnace that has at least as many minutes left as the work lasts."
  // decision: D-992 "In any other case the work does not start, uses nothing up and names the reason (D-380)."
  assertRefused(at({ minutesLeft: 39 }), "piec zgaśnie za wcześnie");

  const made = forged(at({ minutesLeft: 40 }));
  assert.equal(made.minutes, 40);
  assert.equal(made.run.furnace.minutesLeft, 0);
  assert.equal(made.run.character.backpack.sword, 1);
  assert.equal(made.run.character.backpack.ore, 0);
  assert.equal(made.run.character.backpack.rope, 0);
});

test("the reasons of the furnace stand before a lack in the backpack", () => {
  // decision: D-380 "At a furnace the reasons of the furnace stand first, and „nie ma tu pieca” before every other"
  const empty = { ore: 0, rope: 0 };
  const away = { here: beside };
  assertRefused(at({ minutesLeft: 0, ...away, ...empty }), "nie ma tu pieca");
  assertRefused(at({ minutesLeft: 60, ...away }), "nie ma tu pieca");
  assertRefused(at({ minutesLeft: 0, ...empty }), "piec jest zimny");
  assertRefused(at({ minutesLeft: 39, ...empty }), "piec zgaśnie za wcześnie");
  assertRefused(at({ minutesLeft: 40, ...empty }), "brakuje 6 × ruda");
});

test("a sword is made only where the character still stands at the furnace at its end", () => {
  const run = at({ minutesLeft: 60, here: beside });
  assert.equal(finishUse(run, SWORD, {}, []), run);
});

test("„Wprawne kucie” shortens the work, and the furnace needs the shortened time alone", () => {
  const skills = {
    furnaceWork: { practice: 1000, ranks: { deftForging: 1 } },
  };
  assertRefused(at({ minutesLeft: 35, skills }), "piec zgaśnie za wcześnie");
  const made = forged(at({ minutesLeft: 36, skills }));
  assert.equal(made.minutes, 36);
  assert.equal(made.run.character.backpack.sword, 1);
});

test("no branch of „Wytwarzanie broni” changes the sword or its work", () => {
  // decision: D-562 "No branch of this tree does anything to the sword"
  // decision: D-994 "„Napraw”, „Odnów” and the branches of „Wytwarzanie broni”, „Mocne wiązanie”, „Ostra krawędź” and „Sprawne ręce” included, do nothing to it."
  const skills = fullTree("weaponMaking");
  assertRefused(at({ minutesLeft: 39, skills }), "piec zgaśnie za wcześnie");
  const made = forged(at({ minutesLeft: 40, skills }));
  assert.equal(made.minutes, 40);
  assert.deepEqual(
    made.run.character.backpackPieces,
    forged(at({ minutesLeft: 40 })).run.character.backpackPieces,
  );
});

test("a sword made on a map that asks for it counts, one brought on the gear does not", () => {
  // decision: D-136 "Work that a condition asks for counts only where the character did it on that map in that map run"
  const brought = {
    kind: "sword",
    numbers: { damage: 18, blows: 40 },
    wear: 0,
  };
  const run = at({
    minutesLeft: 40,
    map: ordering,
    gearPieces: { mainHand: brought },
  });
  const count = (of) => countMadeHere(of.character, of.madeHereCounts, "sword");
  assert.equal(count(run), 0);
  assert.equal(count(forged(run, ordering).run), 1);
});

test("a mage's „Wytwórz — miecz” gives the reason of the archetype, not of the furnace", () => {
  let state = withEdgeSolved(newKnowingGame());
  state = setProgram(state, FORGING).state;
  state = createCharacter(state, "Ala", "elementalMage").state;
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
  const [rule] = Object.values(ruleSigns(state).judgement.rules);
  assert.equal(rule.reason, "robi to rzemieślnik");
});
