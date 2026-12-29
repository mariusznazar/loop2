// Zbocze — długi stok and Zbocze — kuźnia pod granią, the second and third map with a furnace: their
// data written out, their place in the maps, what their lists keep out of the chest and what the worn
// sword and breastplate count for, and that the older maps of ore keep the iron pickaxe out.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { hexDistance, offsetToAxial } from "../../dist/browser/sim/hex.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { solvingRequirements } from "../../dist/browser/sim/solving.js";
import { tripKeepsOut } from "../../dist/browser/sim/trip.js";
import { newKnowingGame } from "./understanding-fixture.mjs";

const S = 1_760_000_800_000;

const WOLF_AS_FURNACE = {
  id: "wolf",
  chancePerMinute: 0.004,
  cooldownMinutes: 240,
};

/** A map's data without its look, which is judged by eye and held by no number. */
function dataOf(id) {
  assert.ok(id in MAPS, `precondition: ${id} stands in the data`);
  const map = structuredClone(MAPS[id]);
  for (const look of ["layout", "time", "weather"]) delete map[look];
  return map;
}

test("Zbocze — długi stok is larger than 5 × 5, keeps ore 3 tiles from its furnace and asks for 2 swords", () => {
  // decision: D-997 "A map with a furnace asks in its solving condition for a time of survival too, a streak (D-136), beside what is made at the furnace."
  assert.deepEqual(dataOf("slopeLong"), {
    name: "Zbocze — długi stok",
    region: "Zbocze",
    kind: "slope",
    width: 6,
    height: 6,
    entrance: null,
    furnace: { col: 1, row: 1 },
    ambientTemperature: -13,
    stepMinutes: 8,
    resources: [
      { id: "ore", density: 0.5, stock: 3, minFurnaceDistance: 3 },
      { id: "stone", density: 0.3, stock: 15 },
      { id: "stick", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [WOLF_AS_FURNACE],
    solving: {
      streak: 240,
      madeHere: { items: [{ item: "sword", count: 2 }] },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 2 miecze zrobione na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i dwa miecze z rudy, która leży daleko od pieca.",
    completionText: "Zbocze — długi stok rozwiązane",
    opensAfter: "slopeFurnace",
    keepsOut: ["sword", "ore", "pickaxe", "ironPickaxe"],
    measuredBy: "craftsman",
  });
});

test("Zbocze — kuźnia pod granią is cold, has no ore, has the wolf of Las — wilczy trop and asks for a sword and a breastplate", () => {
  // decision: D-997 "A map with a furnace asks in its solving condition for a time of survival too, a streak (D-136), beside what is made at the furnace."
  assert.deepEqual(dataOf("slopeForge"), {
    name: "Zbocze — kuźnia pod granią",
    region: "Zbocze",
    kind: "slope",
    width: 5,
    height: 5,
    entrance: null,
    furnace: { col: 2, row: 2 },
    ambientTemperature: -14,
    stepMinutes: 8,
    resources: [
      { id: "stick", density: 0.3, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.05, cooldownMinutes: 40 }],
    solving: {
      streak: 240,
      madeHere: {
        items: [
          { item: "sword", count: 1 },
          { item: "breastplate", count: 1 },
        ],
        kit: { name: "miecz i napierśnik", many: "uzbrojenia" },
      },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz miecz i napierśnik zrobione na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu, miecz i napierśnik w mrozie i wśród wilków, a 12 rud na nie trzeba przynieść z domu.",
    completionText: "Zbocze — kuźnia pod granią rozwiązane",
    opensAfter: "slopeFurnace",
    keepsOut: ["sword", "breastplate", "wolfHide"],
    measuredBy: "craftsman",
  });
});

test("the two maps stand right after Zbocze — stary piec, długi stok first", () => {
  const ids = Object.keys(MAPS);
  const at = ids.indexOf("slopeFurnace");
  assert.deepEqual(ids.slice(at, at + 3), [
    "slopeFurnace",
    "slopeLong",
    "slopeForge",
  ]);
});

test("on Zbocze — długi stok no map run lays ore nearer than 3 tiles to the furnace", () => {
  const furnace = offsetToAxial(1, 1);
  let oreTiles = 0;
  for (let step = 0; step < 50; step += 1) {
    const { run } = send(
      ready(),
      { mapId: "slopeLong", characterId: 1 },
      S + step * 1000,
    ).state;
    for (const tile of run.tiles) {
      if (!("ore" in tile.stock)) continue;
      oreTiles += 1;
      assert.ok(hexDistance(tile.at, furnace) >= 3, JSON.stringify(tile.at));
    }
  }
  assert.ok(oreTiles > 0, "precondition: ore lies somewhere");
});

/** A craftsman of a game that has solved what leads to the maps with a furnace. */
function ready() {
  const state = createCharacter(newKnowingGame(), "Kuba", "craftsman").state;
  return {
    ...state,
    solvedMaps: ["forestEdge", "slope", "slopeGully", "slopeFurnace"],
  };
}

/** `ready` with the character holding a sword in the hand and a breastplate on the torso. */
function armed() {
  const state = ready();
  const [kuba] = state.team.characters;
  const gear = { ...kuba.gear, mainHand: "sword", torso: "breastplate" };
  const gearPieces = {
    ...kuba.gearPieces,
    mainHand: pieceOfKind("sword"),
    torso: pieceOfKind("breastplate"),
  };
  return {
    ...state,
    team: { ...state.team, characters: [{ ...kuba, gear, gearPieces }] },
  };
}

test("a sword and a breastplate worn on entry enter Zbocze — kuźnia pod granią and count for nothing", () => {
  const { run } = send(
    armed(),
    { mapId: "slopeForge", characterId: 1 },
    S,
  ).state;
  assert.equal(run.character.gear.mainHand, "sword");
  assert.equal(run.character.gear.torso, "breastplate");
  const made = solvingRequirements(run, MAPS.slopeForge).find(
    ({ kind }) => kind === "madeHere",
  );
  assert.equal(made.count, 0);
});

test("the older maps of ore keep the iron pickaxe out of the chest and let a pickaxe in", () => {
  // decision: D-959 "All of this holds with the iron pickaxe as with the pickaxe, and no map with ore takes an iron pickaxe from the chest into a map run on it (D-187)."
  const takes = (map, item) =>
    tripKeepsOut({ take: [{ item, count: 1 }], bring: [] }, MAPS[map]);
  for (const map of ["slopeGully", "slopeGully2", "slopeFurnace", "slopeLong"])
    assert.equal(takes(map, "ironPickaxe"), true, map);
  assert.equal(takes("slopeFurnace", "pickaxe"), false);
});
