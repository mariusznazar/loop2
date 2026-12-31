// What the place where the character stands does to it (`surroundingsHere`, `suppressedHere`): on a tile
// of a journey the tile's own temperature and exactly the suppressed skills of its land, on a game map
// the temperature and the suppressed skills of the map's data, those beyond its land included. The tiles
// are of the world of seed 1; their lands and temperatures are written out by hand, and the first case
// checks that the world still draws them.
import assert from "node:assert/strict";
import { test } from "node:test";
import { bodyMinute } from "../../dist/browser/sim/body.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { powerOf } from "../../dist/browser/sim/enchanting.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  skillsHere,
  suppressedHere,
  surroundingsHere,
} from "../../dist/browser/sim/surroundings.js";

const SEED = 1;
const standingOn = (q, r) => ({
  world: { seed: SEED },
  character: { at: { q, r } },
});
const WASTELAND = standingOn(-12, 2);
const COLDER_WASTELAND = standingOn(-14, -14);
const DEAD_ZONE = standingOn(-14, 2);
const FOREST = standingOn(-14, -6);

/** The skills Martwa strefa suppresses, as a map and as a land. */
const DEAD_ZONE_SKILLS = [
  "emberSpell",
  "enchanting",
  "flameSpell",
  "frostSpell",
  "gustSpell",
  "renewSpell",
  "senseSpell",
  "sparkSpell",
  "wrapSpell",
];

const sorted = (skills) => [...skills].sort();

test("precondition: the tiles asked about lie in the lands they are named for", () => {
  assert.deepEqual(
    [WASTELAND, COLDER_WASTELAND, DEAD_ZONE, FOREST].map(
      ({ world, character }) => journeyTile(world.seed, character.at).land,
    ),
    ["wasteland", "wasteland", "deadZone", "forest"],
  );
});

// Catches the temperature taken from a map of the land or as one number of the whole land.
test("a tile of a journey gives its own temperature, and the body cools by it", () => {
  // decision: D-58 "On a journey the body is cooled by the temperature of the tile on which the character stands."
  const degrees = (at) => surroundingsHere(at).ambientTemperature;
  assert.equal(degrees(WASTELAND), -15);
  assert.equal(degrees(COLDER_WASTELAND), -18);
  assert.equal(degrees(DEAD_ZONE), 37);
  assert.equal(degrees(FOREST), -5);

  const healthy = { temperature: 37, satiety: 100, health: 100 };
  const after = (at) =>
    bodyMinute(healthy, 0, surroundingsHere(at)).body.temperature;
  // 35 degrees below 20 °C: 0.0004 × 35 + 0.00004 × 35² = 0.063.
  assert.equal(after(WASTELAND), 36.937);
  assert.equal(after(DEAD_ZONE), 37);
});

// Catches the skills of a journey read from a map of the land, which may suppress more than its land.
test("a tile of Pustkowie on a journey suppresses no skill, though Pustkowie — głusza suppresses four combat spells", () => {
  // decision: D-1340 "A game map of a land suppresses every character skill its land suppresses, and it may suppress others of its own, which neither its land nor a journey takes over."
  assert.deepEqual(sorted(suppressedHere({ mapId: "wastelandHush" })), [
    "emberSpell",
    "frostSpell",
    "gustSpell",
    "sparkSpell",
  ]);
  assert.deepEqual(suppressedHere(WASTELAND), []);
  assert.deepEqual(suppressedHere(FOREST), []);
});

// Catches a tile that suppresses nothing, or not all its land does, and an enchantment acting there.
test("a tile of Martwa strefa on a journey suppresses every skill its land does, and silences the power in things", () => {
  // decision: D-120 "On a journey the skills of the land in which the character stands are suppressed, together with the power of enchanted things where that land suppresses „Zaklinanie przedmiotów”."
  assert.deepEqual(sorted(suppressedHere(DEAD_ZONE)), DEAD_ZONE_SKILLS);

  const skill = (practice) => ({ practice, ranks: {} });
  const skills = { sparkSpell: skill(70), kicking: skill(5) };
  const holding = ({ world, character }) => ({
    world,
    character: { ...character, skills },
  });
  assert.deepEqual(skillsHere(holding(DEAD_ZONE)), { kicking: skill(5) });
  assert.equal(skillsHere(holding(WASTELAND)), skills);

  const club = { kind: "club", enchantment: { kind: "frost", value: 1 } };
  assert.equal(powerOf(club, suppressedHere(DEAD_ZONE)), undefined);
  assert.deepEqual(powerOf(club, suppressedHere(WASTELAND)), {
    kind: "frost",
    value: 1,
  });
});

// Catches the data of a map handed in passed over for the game's own, which a test and the instrument change.
test("a game map gives the surroundings of its data, or of the map handed in", () => {
  const at = { mapId: "deadZone" };
  assert.equal(surroundingsHere(at).ambientTemperature, 37);
  assert.deepEqual(sorted(suppressedHere(at)), DEAD_ZONE_SKILLS);
  const colder = { ...MAPS.deadZone, ambientTemperature: -40 };
  assert.equal(surroundingsHere(at, colder).ambientTemperature, -40);
});

test("nothing is suppressed without a run and at the camp, which is on no map", () => {
  assert.deepEqual(suppressedHere(null), []);
  assert.deepEqual(suppressedHere({}), []);
});
