// „Ciepły posiłek” (D-58, D-71, D-141, D-772): food eaten at a burning campfire slows the cooling of
// the body by 50 % for 60 game minutes. Every number below is written out by hand from the data: a
// body cools by 0.0004 × d + 0.00004 × d² °C a minute, d the degrees its map's air lies below 20 °C, so by
// 0.048 °C in the air of −10 °C of these map runs, is chilled below 35 °C, a campfire warms by
// 0.5 °C and a stick or torch does not count for the meal. The cap of what clothing and a meal take
// away is 70 %, the leather tunic takes 26 %.
import assert from "node:assert/strict";
import { test } from "node:test";
import { needNotes } from "../../dist/browser/sim/body.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { createCharacter, restart, send } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const deep = { ...MAPS.forestDeep, ambientTemperature: -10 };
const ids = { mapId: "forestDeep", characterId: 1 };
const IDLE = programFromRules();
const WARM_MAP = { ...deep, ambientTemperature: 37 };

/** 80 practice give „Jedzenie” level 4 and 3 points, the price of the branch. */
const BOUGHT = { eating: { practice: 80, ranks: { warmMeal: 1 } } };

/**
 * A map run of `map` at minute 0 with the given `skills`, body temperature, warm meal and pieces of
 * clothing by their slots.
 */
function runWith({
  map = deep,
  skills = BOUGHT,
  temperature = 37,
  meal = null,
  worn = {},
  fields = {},
} = {}) {
  const { run } = newMapRun(map, 3, IDLE, ids, { skills });
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  for (const [slot, piece] of Object.entries(worn)) {
    gear[slot] = piece.kind;
    gearPieces[slot] = piece;
  }
  return {
    ...run,
    body: { ...run.body, temperature },
    warmMeal: meal === null ? null : { minutesLeft: meal },
    character: { ...run.character, gear, gearPieces },
    ...fields,
  };
}

/** `run` in the last minute of eating `item`, its backpack holding one piece of it. */
function eating(run, item = "berry") {
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, [item]: 1 },
    },
    current: {
      activity: ruleActivity({ kind: "eat", item }),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

const campfire = (run, minutesLeft) => ({
  campfires: [{ at: { ...run.character.at }, minutesLeft }],
});

/** The run after `count` minutes of `map`. */
function after(run, count, map = deep) {
  let current = run;
  for (let minute = 0; minute < count; minute += 1)
    current = stepMinute(current, map, IDLE).run;
  return current;
}

/** The meal eaten at a campfire that burns through the minute, `run` otherwise. */
const eatenAtFire = (run, item) =>
  after({ ...eating(run, item), ...campfire(run, 30) }, 1);

test("the branch is one rank of 3 points in tier 4 at the end of „Jedzenie”", () => {
  // decision: D-496 "Each of the seven branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name"
  const branch = BRANCHES.warmMeal;
  assert.equal(branch.skill, "eating");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.equal(branch.preview, undefined);
  const row = Object.keys(BRANCHES).filter(
    (id) => BRANCHES[id].skill === "eating",
  );
  assert.equal(row.at(-1), "warmMeal");
  assert.deepEqual(SKILLS.eating.thresholds, [15, 40, 80, 140, 230, 360, 540]);
});

// The minutes from 37.0 °C to chill in four airs, with the meal eaten just before.
for (const [air, bare, meal, tunic, both] of [
  [-10, 41, 71, 56, 91],
  [-14, 33, 63, 45, 80],
  [-20, 25, 50, 33, 69],
  [-25, 20, 40, 27, 62],
]) {
  test(`the minutes without fire at ${air} °C count the warm meal for the minutes it lasts`, () => {
    // decision: D-58 "Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes"
    const worn = { torso: pieceOfKind("leatherTunic") };
    const note = (options) =>
      needNotes(runWith(options), { ...deep, ambientTemperature: air })
        .temperature.minutes;
    assert.equal(note({}), bare);
    assert.equal(note({ meal: 60 }), meal);
    assert.equal(note({ worn }), tunic);
    assert.equal(note({ worn, meal: 60 }), both);
  });
}

for (const item of ["berry", "driedBerry", "mushroom"]) {
  test(`„Zjedz” with ${item} at a burning campfire slows the cooling from the next minute`, () => {
    const eaten = eatenAtFire(runWith({ temperature: 36 }), item);
    assert.deepEqual(eaten.warmMeal, { minutesLeft: 60 });
    // The minute of the meal still cools in full: 36 + 0.5 − 0.048.
    assert.equal(eaten.body.temperature, 36.452);
    const next = after({ ...eaten, campfires: [] }, 1);
    assert.equal(next.body.temperature, 36.428);
    assert.deepEqual(next.warmMeal, { minutesLeft: 59 });
  });
}

for (const [name, skills, fields] of [
  ["without the branch", { eating: { practice: 80, ranks: {} } }, "fire"],
  ["at a burning torch", BOUGHT, "torch"],
  ["at a campfire that is out", BOUGHT, "out"],
  ["where the campfire goes out in the minute of the meal", BOUGHT, "dying"],
]) {
  test(`a meal ${name} gives no warm meal`, () => {
    // decision: D-58 "Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes"
    const run = runWith({ skills });
    const burning = {
      fire: campfire(run, 30),
      out: campfire(run, 0),
      dying: campfire(run, 1),
      torch: {
        burningItems: [
          { item: "torch", at: { ...run.character.at }, minutesLeft: 5 },
        ],
      },
    }[fields];
    const eaten = after({ ...eating(run), ...burning }, 1);
    assert.equal(eaten.character.backpack.berry, 0, "the meal was eaten");
    assert.equal(eaten.warmMeal, null);
  });
}

test("a second meal sets 60 minutes anew and adds no percent", () => {
  // decision: D-58 "Another such meal sets the 60 minutes anew and adds nothing more"
  const eaten = eatenAtFire(runWith({ temperature: 36, meal: 40 }));
  assert.deepEqual(eaten.warmMeal, { minutesLeft: 60 });
  const next = after({ ...eaten, campfires: [] }, 1);
  assert.equal(
    Math.round((eaten.body.temperature - next.body.temperature) * 1e6) / 1e6,
    0.024,
  );
});

test("a meal away from a fire leaves the warm meal that lasts as it was", () => {
  const eaten = after(eating(runWith({ meal: 40 })), 1);
  assert.deepEqual(eaten.warmMeal, { minutesLeft: 39 });
});

test("the meal and the clothing take away no more than the cap together", () => {
  // decision: D-58 "Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes, wherever it goes, and those 50 percent add to the insulation of the worn clothing under the same cap."
  const worn = { torso: pieceOfKind("leatherTunic") };
  // 26 + 50 = 76 percent, held at 70: 0.048 × 30 / 100 = 0.0144.
  assert.equal(after(runWith({ worn, meal: 60 }), 1).body.temperature, 36.9856);
});

test("Otulina warms apart from the meal", () => {
  // 0.1 of Otulina less half of 0.048 of cooling.
  const run = runWith({
    temperature: 36,
    meal: 60,
    fields: { wrap: { kind: "timed", minutesLeft: 60 } },
  });
  assert.equal(after(run, 1).body.temperature, 36.076);
});

test("the meal ends after its 60 minutes and the body cools in full again", () => {
  const last = after(runWith({ meal: 1 }), 1);
  assert.equal(last.body.temperature, 36.976);
  assert.equal(last.warmMeal, null);
  assert.equal(after(last, 1).body.temperature, 36.928);
});

test("a minute of the meal passes at a fire and on a map that does not cool", () => {
  // decision: D-71 "In the step of the body outside combat a warm meal slows the cooling with the worn clothing (D-58), from the game minute after the one in which it was eaten, and one of its minutes passes in that same step."
  const run = runWith({ meal: 30 });
  const byFire = after({ ...run, ...campfire(run, 30) }, 1);
  assert.deepEqual(byFire.warmMeal, { minutesLeft: 29 });
  const warm = after(runWith({ map: WARM_MAP, meal: 30 }), 1, WARM_MAP);
  assert.deepEqual(warm.warmMeal, { minutesLeft: 29 });
});

test("the minutes of the meal stand still through a fight", () => {
  // decision: D-141 "The minutes of a warm meal (D-58) stand still during M+1 through M+5 too."
  const fighting = runWith({
    meal: 37,
    fields: {
      current: null,
      activeCombat: {
        creatureId: "wolf",
        attackMinute: 0,
        resolveMinute: 5,
      },
    },
  });
  assert.deepEqual(after(fighting, 5).warmMeal, { minutesLeft: 37 });
});

test("„Restart” begins the map run with no warm meal", () => {
  // decision: D-58 "Another such meal sets the 60 minutes anew and adds nothing more, and the meal ends with the map run."
  const created = createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
  const sent = send(created.state, { mapId: "forest", characterId: 1 }, 1000);
  const warmed = {
    ...sent.state,
    run: { ...sent.state.run, warmMeal: { minutesLeft: 12 } },
  };
  assert.equal(restart(warmed).state.run.warmMeal, null);
});
