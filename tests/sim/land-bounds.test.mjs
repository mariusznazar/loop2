import assert from "node:assert/strict";
import { test } from "node:test";
import { LANDS, landOfMap } from "../../dist/browser/sim/data/lands.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

const within = (value, [easy, hard]) =>
  value >= Math.min(easy, hard) && value <= Math.max(easy, hard);

/** What of a map's numbers lies outside the pattern of a land, and whether it leaves a skill of the land working. */
function outside(map, land) {
  const found = [];
  if (!within(map.ambientTemperature, land.temperature))
    found.push("temperature");
  for (const resource of map.resources) {
    // A resource of chance 0 is not given at all (D-464).
    if (resource.density === 0) continue;
    const bounds = land.resources.find(({ id }) => id === resource.id);
    if (bounds === undefined) {
      found.push(resource.id);
      continue;
    }
    if (!within(resource.density, bounds.chance))
      found.push(`${resource.id} chance`);
    if (!within(resource.stock, bounds.stock))
      found.push(`${resource.id} stock`);
    if (
      resource.renewMinutes !== undefined &&
      !within(resource.renewMinutes, bounds.renewMinutes)
    )
      found.push(`${resource.id} renewal`);
  }
  const { suppresses = [] } = map;
  if (!land.suppresses.every((skill) => suppresses.includes(skill)))
    found.push("suppressed skills");
  return found;
}

test("each map of a land keeps within the bounds of its land", () => {
  // decision: D-1161 "A tile of a journey draws its numbers within the bounds of its land, and the numbers of each game map of a land keep within them, so a change of the land holds for the maps and the journeys alike."
  // decision: D-1340 "A game map of a land suppresses every character skill its land suppresses, and it may suppress others of its own, which neither its land nor a journey takes over."
  const judged = Object.entries(MAPS).flatMap(([id, map]) => {
    const land = landOfMap(map);
    return land === undefined ? [] : [[id, outside(map, LANDS[land])]];
  });
  assert.ok(judged.length > 0, "precondition: maps of lands");
  assert.deepEqual(
    judged.filter(([, found]) => found.length > 0),
    [],
  );
});

test("a map belongs to a land by its kind of place, or else by its region", () => {
  const landOf = (id) => landOfMap(MAPS[id]);
  assert.equal(landOf("deadZone"), "deadZone");
  assert.equal(landOf("forest"), "forest");
  assert.equal(landOf("forestCrossroads"), "forest");
  assert.equal(landOf("forestClearcut"), "forest");
  assert.equal(landOf("wasteland"), "wasteland");
  assert.equal(landOf("wastelandDen2"), "wasteland");
  assert.equal(landOf("slope"), undefined);
  assert.equal(landOf("slopeRidge3"), undefined);
});

const MAP = {
  ambientTemperature: -1,
  resources: [{ id: "stick", density: 0.7, stock: 12, renewMinutes: 30 }],
};
const LAND = {
  temperature: [0, -9],
  resources: [
    { id: "stick", chance: [1, 0.5], stock: [12, 8], renewMinutes: [30, 40] },
  ],
  suppresses: [],
};

test("control: the check of a map judges only what the map gives", () => {
  // decision: D-1164 "A game map of a land keeps within the bounds of the land in the numbers it gives alone, so a resource that does not renew on a map is allowed there, while on a journey every resource renews."
  const stick = MAP.resources[0];
  const changed = (resource, map = {}) => ({
    ...MAP,
    ...map,
    resources: [{ ...stick, ...resource }],
  });
  assert.deepEqual(outside(MAP, LAND), []);
  assert.deepEqual(outside(changed({ renewMinutes: undefined }), LAND), []);
  assert.deepEqual(outside(changed({ id: "berry", density: 0 }), LAND), []);
  assert.deepEqual(outside(changed({ id: "berry" }), LAND), ["berry"]);
  assert.deepEqual(outside(changed({ density: 0.4 }), LAND), ["stick chance"]);
  assert.deepEqual(outside(changed({ stock: 13 }), LAND), ["stick stock"]);
  assert.deepEqual(outside(changed({ renewMinutes: 41 }), LAND), [
    "stick renewal",
  ]);
  assert.deepEqual(outside(changed({}, { ambientTemperature: 1 }), LAND), [
    "temperature",
  ]);
});

test("control: a map may suppress more skills than its land, and none fewer", () => {
  // decision: D-1340 "A game map of a land suppresses every character skill its land suppresses, and it may suppress others of its own, which neither its land nor a journey takes over."
  const silent = { ...LAND, suppresses: ["enchanting"] };
  const map = (...suppresses) => ({ ...MAP, suppresses });
  assert.deepEqual(outside(map("wrapSpell"), LAND), []);
  assert.deepEqual(outside(map("wrapSpell", "enchanting"), silent), []);
  assert.deepEqual(outside(map("wrapSpell"), silent), ["suppressed skills"]);
  assert.deepEqual(outside(MAP, silent), ["suppressed skills"]);
});
