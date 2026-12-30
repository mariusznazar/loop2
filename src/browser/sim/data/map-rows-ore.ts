/**
 * The rows of the maps of ore, which ask for pieces extracted on them, and of Zbocze — hala, which follows
 * them, in the place D-466 gives them in the maps' data. They stand apart from the other rows for the size
 * of one file (D-425), and `maps.ts` alone reads them: they are written literals, on which the fingerprint
 * of the balance instrument relies.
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
  // The second wall of the dishes, and the mage's: the few berries do not grow back, so the longer a
  // character looks for food, the less of it is left and the farther it lies, and a meal cooked before the
  // way spares that search. Of food the list lets in the dishes alone (D-1290). No row of an ore map, it
  // stands here for the order of the data (D-466).
  slopeAlp: {
    name: "Zbocze — hala",
    region: "Zbocze",
    kind: "slope",
    layout: "slope11",
    time: "night",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -12,
    stepMinutes: 8,
    resources: [
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.2, stock: 4 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    solving: {
      streak: 240,
      madeHere: { items: [{ item: "lantern", count: 5 }] },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 latarenek zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i pięć latarenek, zanim skończą się jagody, które tu nie odrastają.",
    completionText: "Zbocze — hala rozwiązana",
    opensAfter: "slope",
    keepsOut: ["stick", "fiber", "berry", "driedBerry", "mushroom"],
  },
} as const satisfies Record<string, MapRow>;
