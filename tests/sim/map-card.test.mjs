// The numbers the page of a map shows (D-327, D-333 and D-142 in foundations/decisions.md). Each
// expected value is written out here with the arithmetic that gives it from the temperatures,
// densities, cooldowns and chances of D-388 and D-142, never from the functions under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  expectedTiles,
  meanAttackGap,
  minutesWithoutFire,
  usualStep,
} from "../../dist/browser/sim/map-card.js";

const { forest, forestDeep } = MAPS;
const [stick, berry, moss, fiber] = forest.resources;
const fox = forestDeep.attackers[0];

test("Las, at −1 °C with no warmth, keeps the body at or above the chill threshold for 76 game minutes", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // Start 37.0 °C, chilled below 35.0 °C; 21 degrees below 20 °C cool by
  // 0.0004 × 21 + 0.00004 × 21² = 0.02604 °C a minute. (37 − 35) / 0.02604 = 76.8…: the 76th minute
  // ends at 35.02096 °C, the 77th at 34.99492 °C.
  assert.equal(minutesWithoutFire(forest), 76);
});

test("Las — głębiej, at −6 °C with no warmth, keeps the body at or above the chill threshold for 53 game minutes", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // Cooling 0.0004 × 26 + 0.00004 × 26² = 0.03744 °C a minute. (37 − 35) / 0.03744 = 53.4…: the 53rd
  // minute ends at 35.01568 °C, the 54th at 34.97824 °C.
  assert.equal(minutesWithoutFire(forestDeep), 53);
});

test("a body that reaches exactly the chill threshold at minute 25 is still at or above it there", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // Cooling 0.0004 × 40 + 0.00004 × 40² = 0.08 °C a minute: (37 − 35) / 0.08 = 25 minutes end at
  // exactly 35.0 °C, which is not below the threshold; minute 26 ends at 34.92 °C.
  assert.equal(minutesWithoutFire({ ...forest, ambientTemperature: -20 }), 25);
});

test("a map of 20 °C or warmer does not cool the body, so no minutes are given", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // No cooling at 20 °C or warmer: the body never reaches 35 °C.
  assert.equal(minutesWithoutFire({ ...forest, ambientTemperature: 20 }), null);
  assert.equal(minutesWithoutFire({ ...forest, ambientTemperature: 37 }), null);
});

test("Las gives patyk 11 of 16 tiles, from density 0.7 on 4 × 4 = 16 tiles, rounded to the nearest whole", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // 0.7 × 16 = 11.2 → 11.
  assert.deepEqual(expectedTiles(forest, stick), { holding: 11, tiles: 16 });
});

test("Las gives jagoda 8, mech 6 and włókno 6 of 16 tiles, from densities 0.5, 0.4 and 0.4", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // 0.5 × 16 = 8; 0.4 × 16 = 6.4 → 6; 0.4 × 16 = 6.4 → 6.
  assert.deepEqual(expectedTiles(forest, berry), { holding: 8, tiles: 16 });
  assert.deepEqual(expectedTiles(forest, moss), { holding: 6, tiles: 16 });
  assert.deepEqual(expectedTiles(forest, fiber), { holding: 6, tiles: 16 });
});

test("Las — głębiej gives patyk 15 of 25 tiles, from density 0.6 on 5 × 5 = 25 tiles", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // 0.6 × 25 = 15.
  assert.deepEqual(expectedTiles(forestDeep, forestDeep.resources[0]), {
    holding: 15,
    tiles: 25,
  });
  // The 0.7 of Las on the same tiles: 0.7 × 25 = 17.5, rounded to the nearest whole.
  assert.deepEqual(expectedTiles(forestDeep, stick), {
    holding: 18,
    tiles: 25,
  });
});

test("the fox's mean gap between attacks is its cooldown 54 plus 1 / 0.028 = 35.71, so 90 game minutes", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // decision: D-142 "An attack of a map run uses the per-game-minute chance and cooldown in its map's data, with the cooldown counted from the start of the map run and from the end of each encounter; for Las — głębiej the chance is 0.028 and the cooldown protects the full 54 minutes after either point, so the first eligible minute is 55 or E+55 after an encounter ending in E"
  // D-142: the first eligible minute is 55, and a chance of 0.028 a minute gives 35.71 minutes on
  // average after it: 54 + 35.71 = 89.71, rounded to 90.
  assert.equal(meanAttackGap(fox), 90);
});

test("the mean gap is rounded to whole minutes: 1 / 0.3 = 3.33… adds 3 to a cooldown of 0", () => {
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  assert.equal(
    meanAttackGap({ id: "wolf", chancePerMinute: 0.3, cooldownMinutes: 0 }),
    3,
  );
});

test("the usual step of the data's maps is 5 minutes, as Las and Las — głębiej both give", () => {
  // decision: D-333 "The usual step is the step most maps' data give, the first of the data's order on a tie"
  assert.equal(usualStep(Object.values(MAPS)), 5);
});

test("the usual step is the step most maps give, and on a tie the one that comes first in the data", () => {
  // decision: D-333 "The usual step is the step most maps' data give, the first of the data's order on a tie"
  // Two maps give 3 and one gives 5: 3 is the usual step.
  assert.equal(
    usualStep([{ stepMinutes: 5 }, { stepMinutes: 3 }, { stepMinutes: 3 }]),
    3,
  );
  // One map gives 7 and one gives 5: a tie, and 7 comes first.
  assert.equal(usualStep([{ stepMinutes: 7 }, { stepMinutes: 5 }]), 7);
  // Two maps give 5 and two give 7, the 5s first in the data: a tie again, and 5 comes first.
  assert.equal(
    usualStep([
      { stepMinutes: 5 },
      { stepMinutes: 7 },
      { stepMinutes: 7 },
      { stepMinutes: 5 },
    ]),
    5,
  );
});
