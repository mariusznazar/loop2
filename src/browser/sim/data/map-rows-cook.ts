/**
 * The rows of the maps of the cook, which ask for those on them to be fed (D-136), in the place D-466
 * gives them in the maps' data. They stand apart from the other rows for the size of one file (D-425),
 * and `maps.ts` alone reads them: they are written literals, on which the fingerprint of the balance
 * instrument relies.
 */
import type { MapRow } from "./map-defs.js";

export const COOK_ROWS = {
  // No food from the chest enters, so those fed live on what grows here or is cooked from it (D-1092).
  forestCrossroads: {
    name: "Las — rozstaje",
    region: "Las",
    kind: "forest",
    layout: "forest4",
    time: "afternoon",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    fed: { at: { col: 2, row: 2 }, people: ["oldMan", "girl"] },
    ambientTemperature: -5,
    stepMinutes: 5,
    resources: [
      { id: "berry", density: 0.7, stock: 8, renewMinutes: 40 },
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    solving: { streak: 240, fedStreak: 240 },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 240 minut z rzędu, przez które żaden wędrowiec nie jest głodny",
    goalText:
      "Cztery godziny bez jednej zmiany programu i z wędrowcami najedzonymi przez cztery godziny z rzędu.",
    completionText: "Las — rozstaje rozwiązane",
    opensAfter: "forestDeep",
    keepsOut: [
      "berry",
      "driedBerry",
      "mushroom",
      "berrySoup",
      "mossBrew",
      "mushroomsWithBerries",
    ],
    teaches: "mushroomsWithBerries",
    measuredBy: "cook",
  },
} as const satisfies Record<string, MapRow>;
