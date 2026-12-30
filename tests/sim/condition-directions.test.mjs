// The two directions of a condition (D-376): a condition holds „poniżej”, „puste” or „nie ma”, and
// with `opposite: true` it holds „co najmniej”, „zajęte” or „jest”. Every value below is written out
// by hand and stands below, at and above the number of its condition.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { neighbours, offsetToAxial } from "../../dist/browser/sim/hex.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
import "./rare-attack-fixture.mjs";

const forest = MAPS.forest;
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);

/** A map run of `mapId` at minute 0 with no program rules, with the given fields replaced. */
function runOf(mapId, fields = {}) {
  const { run } = newMapRun(MAPS[mapId], 3, programFromRules(), {
    mapId,
    characterId: 1,
  });
  return { ...run, ...fields };
}

const handMade = (fields) => runOf("forest", fields);

const opposite = (condition) => ({ ...condition, opposite: true });

/**
 * Asserts both directions of `condition` on each case: the run whose value is `value`, and whether
 * the value is below the number of the condition.
 */
function bothDirections(condition, cases, context) {
  for (const [value, run, below] of cases) {
    assert.equal(
      conditionHolds(run, condition, context?.(value)),
      below,
      `„poniżej” at ${value}`,
    );
    assert.equal(
      conditionHolds(run, opposite(condition), context?.(value)),
      !below,
      `„co najmniej” at ${value}`,
    );
  }
}

/** The cases of 29, 30 and 31 against a condition with the number 30. */
const around30 = (runWith) => [
  [29, runWith(29), true],
  [30, runWith(30), false],
  [31, runWith(31), false],
];

test("„Temperatura” holds below its number one way and from it up the other", () => {
  // decision: D-376 "A condition that takes a number holds in one of two directions, „poniżej” below the number or „co najmniej” from the number up."
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  const at = (temperature) =>
    handMade({ body: { temperature, satiety: 100, health: 100 } });
  bothDirections({ kind: "temperatureBelow", value: 36.6 }, [
    [36.59, at(36.59), true],
    [36.6, at(36.6), false],
    [36.61, at(36.61), false],
  ]);
});

test("„Sytość” holds below its number one way and from it up the other", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  bothDirections(
    { kind: "satietyBelow", value: 30 },
    around30((satiety) =>
      handMade({ body: { temperature: 37, satiety, health: 100 } }),
    ),
  );
});

test("„Zdrowie” reads the health of the body outside combat and of the acting side in it", () => {
  // decision: D-151 "Outside combat the own-health condition still reads the character’s health and the opponent-health condition is false"
  const condition = { kind: "healthBelow", value: 30 };
  bothDirections(
    condition,
    around30((health) =>
      handMade({ body: { temperature: 37, satiety: 100, health } }),
    ),
  );
  bothDirections(
    condition,
    around30(() => handMade()),
    (health) => ({ health, opponentHealth: 100 }),
  );
});

test("„Zdrowie przeciwnika” holds in combat in either direction by the opponent's health", () => {
  // decision: D-151 "The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie przeciwnika” compares its opponent’s current health points, with strict less-than comparison in the direction „poniżej” and from the number up in „co najmniej”; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  bothDirections(
    { kind: "opponentHealthBelow", value: 30 },
    around30(() => handMade()),
    (opponentHealth) => ({ health: 100, opponentHealth }),
  );
});

test("„Zdrowie przeciwnika” holds in neither direction outside combat", () => {
  // decision: D-376 "Where there is nothing to ask about, both directions of a condition are false: the opponent's health outside combat, the nature energy of a character that has none, and the time to a possible attack during a fight."
  for (const value of [0, 30, 100]) {
    const condition = { kind: "opponentHealthBelow", value };
    for (const context of [undefined, { health: 100 }]) {
      assert.equal(conditionHolds(handMade(), condition, context), false);
      assert.equal(
        conditionHolds(handMade(), opposite(condition), context),
        false,
      );
    }
  }
});

test("„Energia natury” holds below its number one way and from it up the other", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  bothDirections(
    { kind: "natureEnergyBelow", value: 30 },
    around30((natureEnergy) =>
      handMade({ natureEnergy, hasNatureEnergy: true }),
    ),
  );
});

test("„Energia natury” holds in neither direction for a character with no nature energy", () => {
  // decision: D-376 "Where there is nothing to ask about, both directions of a condition are false: the opponent's health outside combat, the nature energy of a character that has none, and the time to a possible attack during a fight."
  const run = handMade({ natureEnergy: 50, hasNatureEnergy: false });
  for (const value of [0, 30, 100]) {
    const condition = { kind: "natureEnergyBelow", value };
    assert.equal(conditionHolds(run, condition), false);
    assert.equal(conditionHolds(run, opposite(condition)), false);
  }
});

test("„Zapas” holds below its number of pieces one way and from it up the other", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  const carrying = (stick) => {
    const run = handMade();
    const backpack = { ...run.character.backpack, stick };
    return { ...run, character: { ...run.character, backpack } };
  };
  bothDirections(
    { kind: "itemBelow", item: "stick", value: 30 },
    around30(carrying),
  );
});

test("„Tu leży” holds below its number one way and from it up the other", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  const lying = (stick) => {
    const run = handMade();
    const tiles = run.tiles.map((tile) => ({
      ...tile,
      revealed: true,
      stock: { stick },
    }));
    return { ...run, tiles };
  };
  bothDirections(
    { kind: "hereBelow", resource: "stick", value: 30 },
    around30(lying),
  );
});

test("„Czas palenia ogniska” holds below its minutes one way and from them up the other", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  bothDirections(
    { kind: "campfireLeftBelow", value: 30 },
    around30((minutesLeft) =>
      handMade({ campfires: [{ at: entrance, minutesLeft }] }),
    ),
  );
});

test("with no burning campfire „Czas palenia ogniska” reads 0 minutes in both directions", () => {
  // decision: D-376 "No burning campfire is 0 minutes of burning, so „Czas palenia ogniska” then holds „poniżej” every number above 0 and „co najmniej” no number above 0."
  const extinguished = handMade({
    campfires: [{ at: entrance, minutesLeft: 0 }],
  });
  for (const run of [handMade(), extinguished]) {
    bothDirections({ kind: "campfireLeftBelow", value: 20 }, [[0, run, true]]);
    bothDirections({ kind: "campfireLeftBelow", value: 0 }, [[0, run, false]]);
  }
});

test("„Ognisko tutaj” holds „nie ma” with no campfire on the tile and „jest” with one", () => {
  const away = { kind: "awayFromCampfire" };
  const [near] = neighbours(handMade().tiles, entrance);
  const at = (place, minutesLeft) =>
    handMade({ campfires: [{ at: place, minutesLeft }] });
  for (const [name, run, absent] of [
    ["no campfire", handMade(), true],
    ["a campfire on a neighbouring tile", at(near.at, 30), true],
    ["a burning campfire here", at(entrance, 30), false],
    ["an extinguished campfire here", at(entrance, 0), false],
  ]) {
    assert.equal(conditionHolds(run, away), absent, `„nie ma”, ${name}`);
    assert.equal(
      conditionHolds(run, opposite(away)),
      !absent,
      `„jest”, ${name}`,
    );
  }
});

test("„Czas palenia pieca” holds below its minutes one way and from them up the other", () => {
  bothDirections(
    { kind: "furnaceLeftBelow", value: 30 },
    around30((minutesLeft) =>
      handMade({
        furnace: { at: entrance, minutesLeft, emberMinutesLeft: 0 },
      }),
    ),
  );
});

test("„Piec tutaj” holds „nie ma” away from the furnace and „jest” on its tile", () => {
  const away = { kind: "awayFromFurnace" };
  const [near] = neighbours(handMade().tiles, entrance);
  const at = (place, minutesLeft) =>
    handMade({
      furnace: { at: place, minutesLeft, emberMinutesLeft: 0 },
    });
  for (const [name, run, absent] of [
    ["a map without a furnace", handMade(), true],
    ["a furnace on a neighbouring tile", at(near.at, 30), true],
    ["a burning furnace here", at(entrance, 30), false],
    ["a cold furnace here", at(entrance, 0), false],
  ]) {
    assert.equal(conditionHolds(run, away), absent, `„nie ma”, ${name}`);
    assert.equal(
      conditionHolds(run, opposite(away)),
      !absent,
      `„jest”, ${name}`,
    );
  }
});

test("„Miejsce wyposażenia zajęte — Kieszeń” holds only with all three pockets taken", () => {
  // decision: D-459 "In the direction „zajęte” the condition is the exact opposite: „Miejsce wyposażenia zajęte — {miejsce}” holds only when every slot of the place it names is taken, so „Miejsce wyposażenia zajęte — Kieszeń” holds when all three pockets are full."
  const empty = { kind: "emptyPlace", place: "pocket" };
  const withPockets = (pocket1, pocket2, pocket3) => {
    const run = handMade();
    const gear = { ...run.character.gear, pocket1, pocket2, pocket3 };
    return { ...run, character: { ...run.character, gear } };
  };
  const taken = "bandage";
  for (const [count, run] of [
    [0, withPockets(null, null, null)],
    [1, withPockets(taken, null, null)],
    [2, withPockets(taken, null, taken)],
    [3, withPockets(taken, taken, taken)],
  ]) {
    assert.equal(conditionHolds(run, empty), count < 3, `„puste”, ${count}`);
    assert.equal(
      conditionHolds(run, opposite(empty)),
      count === 3,
      `„zajęte”, ${count}`,
    );
  }
});

test("„Czas do możliwej napaści” holds below its minutes one way and from them up the other", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  // 180 minutes of quiet on forestDeep draw first in minute 181, so 30 minutes are left in 151.
  const at = (minute) => runOf("forestDeep", { minute });
  bothDirections({ kind: "attackPossibleWithin", value: 30 }, [
    ["29 minutes left", at(152), true],
    ["30 minutes left", at(151), false],
    ["31 minutes left", at(150), false],
  ]);
});

test("„Czas do możliwej napaści” holds in neither direction during a fight", () => {
  // decision: D-376 "It goes on holding from then until an encounter, and it holds neither in combat nor on a map with no attacks; that is its direction „poniżej”, and in „co najmniej” it holds on a map with no attacks at any number and does not hold in combat."
  const fighting = runOf("forestDeep", {
    minute: 200,
    lastCombat: {
      creatureId: "wolf",
      attackMinute: 199,
      resolveMinute: 205,
      result: null,
    },
  });
  for (const value of [1, 240]) {
    const condition = { kind: "attackPossibleWithin", value };
    assert.equal(conditionHolds(fighting, condition), false);
    assert.equal(conditionHolds(fighting, opposite(condition)), false);
  }
});

test("on a map with no attacks „Czas do możliwej napaści” holds „co najmniej” every number", () => {
  // decision: D-376 "It goes on holding from then until an encounter, and it holds neither in combat nor on a map with no attacks; that is its direction „poniżej”, and in „co najmniej” it holds on a map with no attacks at any number and does not hold in combat."
  for (const value of [1, 240]) {
    const condition = { kind: "attackPossibleWithin", value };
    assert.equal(conditionHolds(handMade(), condition), false);
    assert.equal(conditionHolds(handMade(), opposite(condition)), true);
  }
});
