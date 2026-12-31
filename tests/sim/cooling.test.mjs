// How fast a body with nothing worn cools at an ambient temperature (D-58, D-387). Each expected
// number is worked out by hand from the numbers of D-387: the body starts at 37.0 °C, is chilled below
// 35.0 °C and cools in a game minute by 0.0004 × d + 0.00004 × d² °C, d being the degrees its map lies
// below 20 °C.
import assert from "node:assert/strict";
import { test } from "node:test";
import { bodyMinute } from "../../dist/browser/sim/body.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { minutesWithoutFire } from "../../dist/browser/sim/map-card.js";

const at = (ambientTemperature) => ({ ...MAPS.forest, ambientTemperature });
const BODY = { temperature: 37, satiety: 100, health: 100 };

test("the colder the map, the faster the body cools, by more for each further degree", () => {
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect: the body starts at 37.0 °C, 100 satiety and 100 health, which are also its caps; in a game minute outside combat it cools, with no clothing worn (D-58), by 0.0004 × d + 0.00004 × d² °C, where d is the degrees by which the ambient temperature of its map, or on a journey of the tile on which it stands, lies below 20 °C"
  for (const [ambient, temperature] of [
    // d = 1: 0.0004 + 0.00004 = 0.00044.
    [19, 36.99956],
    // d = 10: 0.004 + 0.004 = 0.008.
    [10, 36.992],
    // d = 20: 0.008 + 0.016 = 0.024.
    [0, 36.976],
    // d = 30: 0.012 + 0.036 = 0.048.
    [-10, 36.952],
    // d = 45: 0.018 + 0.081 = 0.099.
    [-25, 36.901],
  ])
    assert.equal(
      bodyMinute(BODY, 0, at(ambient)).body.temperature,
      temperature,
      `${ambient} °C`,
    );
});

test("a body with nothing worn lasts without fire 250, 83, 41 and 20 game minutes at 10, 0, −10 and −25 °C", () => {
  // decision: D-387 "The colder the map, the faster the body cools, and the numbers of the cooling are fitted to how long a body with nothing worn that slows it lasts without fire before it is chilled: about 4 hours at 10 °C, 1.5 hours at 0 °C, 45 minutes at −10 °C and 20 minutes at −25 °C"
  // 2 / 0.008 = 250, whose last minute ends at exactly 35.0 °C; 2 / 0.024 = 83.3; 2 / 0.048 = 41.7;
  // 2 / 0.099 = 20.2.
  for (const [ambient, minutes] of [
    [10, 250],
    [0, 83],
    [-10, 41],
    [-25, 20],
  ])
    assert.equal(minutesWithoutFire(at(ambient)), minutes, `${ambient} °C`);
});

test("a body cools on a map just below 20 °C and not at 20 °C or warmer", () => {
  // decision: D-58 "A map of 20 °C or warmer does not cool the body at all."
  const chilled = { ...BODY, temperature: 36 };
  for (const ambient of [20, 25, 36, 37, 40]) {
    assert.deepEqual(
      bodyMinute(chilled, 0, at(ambient)).body.temperature,
      36,
      `${ambient} °C`,
    );
    assert.equal(minutesWithoutFire(at(ambient)), null, `${ambient} °C`);
  }
  // 2 / 0.00044 = 4545.5.
  assert.equal(minutesWithoutFire(at(19)), 4545);
});
