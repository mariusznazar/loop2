/**
 * The rows of the maps of ore, which ask for pieces extracted on them, in the place D-466 gives them in the maps'
 * data. They stand apart from the other rows for the size of one file (D-425), and `maps.ts` alone
 * reads them: they are written literals, on which the fingerprint of the balance instrument relies.
 */
import type { MapRow } from "./map-defs.js";

export const ORE_ROWS = {
  // Ore stands out of the rock and no stone lies here, so whatever sharpens the pickaxe comes from home.
  slopeGully: {
    name: "Zbocze — żleb",
    region: "Zbocze",
    kind: "slope",
    layout: "slope6",
    time: "noon",
    weather: "overcast",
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
  },
  slopeGully2: {
    opensAfter: "slopeGully",
    layout: "slope7",
    time: "sunset",
    weather: "overcast",
    ambientTemperature: -12,
    solving: { extractedHere: { item: "ore", count: 9 } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 9 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i dziewięć rud odłupanych ze skały, na której nie ma czym ostrzyć.",
    completionText: "Zbocze — żleb II rozwiązane",
  },
} as const satisfies Record<string, MapRow>;
