// The data of the maps of ore that the game holds. The numbers are written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

test("Zbocze — żleb is a map of ore without stone that Zbocze opens, measured by the craftsman", () => {
  assert.ok("slopeGully" in MAPS, "precondition: the map stands in the data");
  // Its look is judged by eye and held by no number.
  const map = structuredClone(MAPS.slopeGully);
  for (const look of ["layout", "time", "weather"]) delete map[look];
  assert.deepEqual(map, {
    name: "Zbocze — żleb",
    region: "Zbocze",
    kind: "slope",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -11,
    stepMinutes: 8,
    resources: [
      { id: "ore", density: 0.5, stock: 15 },
      { id: "stick", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: { streak: 240, extractedHere: { item: "ore", count: 8 } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i osiem rud odłupanych ze skały, na której nie ma czym ostrzyć.",
    completionText: "Zbocze — żleb rozwiązane",
    opensAfter: "slope",
    keepsOut: ["ore", "pickaxe", "ironPickaxe"],
    measuredBy: "craftsman",
  });
});

test("Zbocze — żleb II is Zbocze — żleb with nine pieces of ore, opened by it", () => {
  assert.ok("slopeGully2" in MAPS, "precondition: the rung stands in the data");
  // Its look is judged by eye and held by no number.
  const map = structuredClone(MAPS.slopeGully2);
  for (const look of ["layout", "time", "weather"]) delete map[look];
  assert.deepEqual(map, {
    name: "Zbocze — żleb II",
    region: "Zbocze",
    kind: "slope",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -12,
    stepMinutes: 8,
    resources: [
      { id: "ore", density: 0.5, stock: 15 },
      { id: "stick", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: { streak: 240, extractedHere: { item: "ore", count: 9 } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 9 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i dziewięć rud odłupanych ze skały, na której nie ma czym ostrzyć.",
    completionText: "Zbocze — żleb II rozwiązane",
    opensAfter: "slopeGully",
    keepsOut: ["ore", "pickaxe", "ironPickaxe"],
    measuredBy: "craftsman",
  });
});

test("Zbocze — żleb and its rung stand right after the last order map of the craftsman, before Zbocze — hala and the maps with a furnace", () => {
  const ids = Object.keys(MAPS);
  const at = ids.indexOf("slopeGully");
  assert.ok(at >= 0, "precondition: the map stands in the data");
  assert.deepEqual(ids.slice(at - 1, at + 4), [
    "forestWolfTrail2",
    "slopeGully",
    "slopeGully2",
    "slopeAlp",
    "slopeFurnace",
  ]);
});
