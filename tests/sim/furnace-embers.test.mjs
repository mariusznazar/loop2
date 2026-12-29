// „Żar pod popiołem” and „Rozdmuchaj — piec” (D-995, D-999, D-380). Every number is written out by
// hand: a furnace that goes out keeps embers for 60 game minutes, a rekindling lasts 5 game minutes,
// takes 2 sticks and no flint and gives 60 minutes of burning, and level 3 of „Praca przy piecu”,
// reached at practice 10, gives the 2 points the branch costs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

// The cases compose their own map with a furnace.
const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);
const REKINDLE = { kind: "rekindleFurnace" };
const LIGHT = { kind: "lightFurnace" };
const IDLE = programFromRules();

const BOUGHT = {
  furnaceWork: { practice: 10, ranks: { embersUnderAsh: 1 } },
};

/**
 * A run of a craftsman with no flint on the tile of the furnace, with the given sticks and the given
 * minutes left on the furnace and on its embers.
 */
function at({
  sticks = 2,
  minutesLeft = 0,
  emberMinutesLeft = 0,
  skills = BOUGHT,
  here = furnaceAt,
} = {}) {
  const { run } = newMapRun(
    withFurnace,
    3,
    IDLE,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: false },
  );
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    furnace: { ...run.furnace, minutesLeft, emberMinutesLeft },
    character: {
      ...run.character,
      at: here,
      backpack: { ...empty, stick: sticks },
      backpackPieces: [],
    },
  };
}

function after(run, minutes) {
  let current = run;
  for (let i = 0; i < minutes; i += 1)
    current = stepMinute(current, withFurnace, IDLE).run;
  return current;
}

/** `run` after it picks `action` and carries it to its end, with the minutes it lasted. */
function carriedOut(run, action) {
  const program = programFromRules({ condition: { kind: "always" }, action });
  let current = pickActivity(run, program).run;
  assert.deepEqual(current.current.activity.action, action, "precondition");
  const { startMinute, endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, withFurnace, IDLE).run;
  return { run: current, minutes: endMinute - startMinute };
}

test("a furnace is rekindled in the last minute of its embers and refused one minute later", () => {
  // decision: D-995 "While they last, „Rozdmuchaj — piec” gives the furnace 60 minutes of burning in 5 game minutes for 2 sticks and no flint, and one begun in time is carried through."
  // The furnace goes out in the first minute; 59 minutes later one minute of its embers is left.
  const lastMinute = after(at({ minutesLeft: 1 }), 60);
  assert.equal(lastMinute.furnace.emberMinutesLeft, 1, "precondition");
  const rekindled = carriedOut(lastMinute, REKINDLE);
  assert.equal(rekindled.minutes, 5);
  assert.equal(rekindled.run.furnace.minutesLeft, 60);
  assert.equal(rekindled.run.furnace.emberMinutesLeft, 0);
  assert.equal(rekindled.run.character.backpack.stick, 0);

  const late = after(lastMinute, 1);
  assert.equal(actionRefusal(late, REKINDLE), "piec nie trzyma żaru");
});

test("„Rozdmuchaj — piec” names the furnace, then its fire, its embers, the sticks and then the branch", () => {
  // decision: D-380 "At a furnace the reasons of the furnace stand first, and „nie ma tu pieca” before every other"
  const unbought = { furnaceWork: { practice: 10, ranks: {} } };
  const reason = (given) =>
    actionRefusal(at({ sticks: 0, skills: unbought, ...given }), REKINDLE);
  assert.equal(reason({ here: offsetToAxial(1, 1) }), "nie ma tu pieca");
  assert.equal(reason({ minutesLeft: 1 }), "piec już się pali");
  assert.equal(reason({}), "piec nie trzyma żaru");
  assert.equal(reason({ emberMinutesLeft: 9 }), "brakuje 2 × patyk");
  assert.equal(
    reason({ emberMinutesLeft: 9, sticks: 2 }),
    "gałąź niewykupiona",
  );
});

test("embers are kept without the branch, and „Rozpal — piec” works at them as at a cold furnace", () => {
  // decision: D-995 "„Rozpal — piec” works at embers as at a cold furnace."
  const out = after(at({ minutesLeft: 1, skills: {} }), 1);
  assert.equal(out.furnace.emberMinutesLeft, 60);
  assert.equal(actionRefusal(out, LIGHT), "brakuje 1 × krzesiwo");
});

test("a rekindling that cannot take hold at its end uses nothing up", () => {
  for (const [name, given] of [
    ["one stick", { sticks: 1, emberMinutesLeft: 30 }],
    ["a burning furnace", { minutesLeft: 30 }],
    ["away from the furnace", { here: offsetToAxial(1, 1) }],
  ]) {
    const before = at(given);
    const run = stepMinute(
      {
        ...before,
        current: {
          activity: ruleActivity(REKINDLE),
          startMinute: before.minute - 4,
          endMinute: before.minute + 1,
          stepTo: null,
        },
      },
      withFurnace,
      IDLE,
    ).run;
    assert.deepEqual(run.character.backpack, before.character.backpack, name);
    assert.ok(
      run.furnace.minutesLeft <= before.furnace.minutesLeft,
      `${name}: no minute added`,
    );
  }
});

test("the price of „Rozdmuchaj — piec” names 2 sticks and no flint", () => {
  // decision: D-999 "„Rozpal — piec (2 patyki, 1 użycie krzesiwa)” and „Rozdmuchaj — piec (2 patyki)” show their price as D-363 gives"
  assert.deepEqual(actionPrice("rekindleFurnace", BOUGHT), {
    pieces: [{ item: "stick", count: 2 }],
    natureEnergy: 0,
  });
});
