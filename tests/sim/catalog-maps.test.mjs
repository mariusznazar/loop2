// The maps that lie mushrooms and herbs: Las — wataha, Zbocze and Las — jar (task question Q2, D-449),
// the rungs of Las — wataha, of Zbocze and of Las — jar, which have the resources of the map that opens them
// (D-464), and Zbocze — chata, whose residents the cook feeds.
// The mushroom and the herb are appended at the end of each of their lists (Choice C18), after the
// resources the map had. The test reads the data alone: it checks which maps hold the two resources,
// that each lies on tiles, and the order of the lists. It expects none of the numbers of a map, since
// D-449 makes the density, the stock and the renewal of a map no requirement of the game.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

const gatheringMaps = [
  "forestPack",
  "forestPack2",
  "forestPack3",
  "slope",
  "slope2",
  "slope3",
  "slopeHut",
  "forestRavine",
  "forestRavine2",
  "forestRavine3",
];
const gathered = ["mushroom", "herb"];

/** The identifiers of the resources a map lists, in the order the list gives them. */
const resourceIds = (mapId) =>
  MAPS[mapId].resources.map((resource) => resource.id);

test("each of these maps holds a mushroom and an herb, each on tiles with a stock and a renewal", () => {
  for (const mapId of gatheringMaps)
    for (const resourceId of gathered) {
      const entry = MAPS[mapId].resources.find(({ id }) => id === resourceId);
      assert.ok(entry, `${mapId} holds no ${resourceId}`);
      assert.ok(
        entry.density > 0 && entry.density <= 1,
        `${mapId} ${resourceId} has density ${entry.density}, not one above 0 and up to 1`,
      );
      assert.ok(
        Number.isInteger(entry.stock) && entry.stock > 0,
        `${mapId} ${resourceId} has stock ${entry.stock}, not a whole number above 0`,
      );
      assert.ok(
        Number.isInteger(entry.renewMinutes) && entry.renewMinutes > 0,
        `${mapId} ${resourceId} has renewal ${entry.renewMinutes}, not a whole number of minutes above 0`,
      );
    }
});

test("no other map of the game holds a mushroom or an herb", () => {
  for (const mapId of Object.keys(MAPS))
    if (!gatheringMaps.includes(mapId))
      for (const resourceId of gathered)
        assert.ok(
          !resourceIds(mapId).includes(resourceId),
          `${mapId} holds a ${resourceId}, which only Las — wataha, Zbocze and Las — jar, their rungs and Zbocze — chata hold`,
        );
});

test("the mushroom and the herb are the last two resources of each of these maps", () => {
  for (const mapId of [
    "forestPack",
    "forestPack2",
    "forestPack3",
    "forestRavine",
    "forestRavine2",
    "forestRavine3",
  ])
    assert.deepEqual(
      resourceIds(mapId),
      ["stick", "berry", "moss", "fiber", "mushroom", "herb"],
      mapId,
    );
  for (const mapId of ["slope", "slope2", "slope3"])
    assert.deepEqual(
      resourceIds(mapId),
      ["stone", "stick", "berry", "mushroom", "herb"],
      mapId,
    );
  assert.deepEqual(resourceIds("slopeHut"), [
    "stick",
    "berry",
    "mushroom",
    "herb",
  ]);
});
