/**
 * The rows of the maps with a furnace, which ask for what is made at it (D-997), in the place D-466 gives
 * them in the maps' data. They stand apart from the other rows for the size of one file (D-425), and
 * `maps.ts` alone reads them: they are written literals, on which the fingerprint of the balance
 * instrument relies.
 */
import type { MapRow } from "./map-defs.js";

export const FURNACE_ROWS = {
  // The map is small and thick with ore, so that ore lies near the furnace. A tile holds few
  // pieces, fewer than a sword takes and an odd number: with more, new pickaxes split at one tile solve
  // the map as often as a sharpened one (D-959). Rope may be brought, since the map is not about it.
  slopeFurnace: {
    name: "Zbocze — stary piec",
    region: "Zbocze",
    kind: "slope",
    layout: "slope8",
    time: "morning",
    weather: "overcast",
    width: 5,
    height: 5,
    entrance: null,
    furnace: { col: 2, row: 2 },
    ambientTemperature: -10,
    stepMinutes: 8,
    resources: [
      { id: "ore", density: 0.75, stock: 3 },
      { id: "stick", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: {
      streak: 240,
      madeHere: { items: [{ item: "sword", count: 1 }] },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 1 miecz zrobiony na tej mapie, który postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i miecz z rudy, zrobiony w starym piecu, który trzeba rozpalić i podtrzymywać.",
    completionText: "Zbocze — stary piec rozwiązane",
    opensAfter: "slopeGully",
    keepsOut: ["sword", "ore", "ironPickaxe"],
    measuredBy: "craftsman",
  },
  // Ore lies far from the furnace and the map is larger than the others, so that a program plans the way.
  // A tile holds as few pieces as on Zbocze — stary piec (D-959). Stone lies here, since the pickaxe is
  // made on the map.
  slopeLong: {
    name: "Zbocze — długi stok",
    region: "Zbocze",
    kind: "slope",
    layout: "slope9",
    time: "noon",
    weather: "clear",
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
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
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
  },
  // No ore lies here, so it comes from home. The wolves come as often as on Las — wilczy trop, since the
  // breastplate takes their hides, which do not come from the chest either. Sticks lie on fewer
  // tiles than on Zbocze — stary piec, which opens this map: with as many the frost and the wolves leave
  // it easier than that map (D-448).
  slopeForge: {
    name: "Zbocze — kuźnia pod granią",
    region: "Zbocze",
    kind: "slope",
    layout: "slope10",
    time: "dusk",
    weather: "lightSnow",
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
  },
} as const satisfies Record<string, MapRow>;
