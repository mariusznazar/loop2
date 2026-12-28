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
    ambientTemperature: 7,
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
    keepsOut: ["sword", "ore"],
    measuredBy: "craftsman",
  },
} as const satisfies Record<string, MapRow>;
