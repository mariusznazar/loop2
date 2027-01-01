/**
 * The rows of the maps of the cook, which ask for those on them to be fed (D-136), one table for each
 * place D-466 gives them in the maps' data. They stand apart from the other rows for the size of one
 * file (D-425), and `maps.ts` alone reads them: they are written literals, on which the fingerprint of
 * the balance instrument relies.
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
    foodFromChest: "none",
    teaches: "mushroomsWithBerries",
    measuredBy: "cook",
  },

  // Berries are so few that the cook needs two dishes (D-1350). The berry, the mushroom and the herb
  // stay off the tile of those fed, since their props would stand where the scene draws the hut.
  slopeHut: {
    name: "Zbocze — chata",
    region: "Zbocze",
    kind: "slope",
    layout: "slope13",
    time: "night",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    fed: {
      at: { col: 2, row: 2 },
      people: ["grandfather", "mother", "daughter"],
    },
    ambientTemperature: -12,
    stepMinutes: 8,
    resources: [
      { id: "stick", density: 0.6, stock: 8, renewMinutes: 40 },
      {
        id: "berry",
        density: 0.2,
        stock: 4,
        renewMinutes: 90,
        offFedTile: true,
      },
      {
        id: "mushroom",
        density: 0.6,
        stock: 8,
        renewMinutes: 40,
        offFedTile: true,
      },
      {
        id: "herb",
        density: 0.3,
        stock: 5,
        renewMinutes: 60,
        offFedTile: true,
      },
    ],
    solving: { streak: 120, fedStreak: 120 },
    solvingText:
      "120 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 120 minut z rzędu, przez które żaden mieszkaniec chaty nie jest głodny",
    goalText:
      "Dwie godziny bez jednej zmiany programu i z mieszkańcami chaty najedzonymi przez dwie godziny z rzędu. Jest ich troje, a jagód rośnie tu mało.",
    completionText: "Zbocze — chata rozwiązana",
    opensAfter: "forestCrossroads",
    foodFromChest: "none",
    teaches: "pemmican",
    measuredBy: "cook",
  },

  // Almost nothing grows here, so the dishes alone come from the chest (D-1092), and the wood too. The
  // berry stays off the tile of those fed, since its bush would stand where the scene draws the wagon.
  wastelandWreck: {
    name: "Pustkowie — rozbity wóz",
    region: "Pustkowie",
    kind: "wasteland",
    layout: "wasteland5",
    time: "dawn",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    fed: {
      at: { col: 2, row: 2 },
      people: ["standingTrader", "sittingTrader"],
    },
    ambientTemperature: -15,
    stepMinutes: 5,
    resources: [
      {
        id: "berry",
        density: 0.3,
        stock: 6,
        renewMinutes: 60,
        offFedTile: true,
      },
    ],
    solving: { streak: 360, fedStreak: 360 },
    solvingText:
      "360 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 360 minut z rzędu, przez które żaden handlarz nie jest głodny",
    goalText:
      "Sześć godzin bez jednej zmiany programu i z handlarzami najedzonymi przez sześć godzin z rzędu. Prawie nic tu nie rośnie, więc potrawy i opał przynieś z domu.",
    completionText: "Pustkowie — rozbity wóz rozwiązany",
    opensAfter: "slopeHut",
    foodFromChest: "dishesOnly",
    teaches: "herbBroth",
    measuredBy: "cook",
  },
} as const satisfies Record<string, MapRow>;

export const LYNX_ROWS = {
  // The meat for those fed comes from the wolves alone, so the condition names no number of them (D-1330).
  // No herb and no mushroom grows here: their props would stand where the scene draws the lynxes.
  forestUprooted: {
    name: "Las — wykrot",
    region: "Las",
    kind: "lair",
    layout: "lair3",
    time: "morning",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    fed: { at: { col: 2, row: 2 }, people: ["lynx", "lynxKitten"] },
    ambientTemperature: -6,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.6, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.03, cooldownMinutes: 45 }],
    solving: { streak: 360, fedStreak: 360 },
    solvingText:
      "360 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 360 minut z rzędu, przez które żaden ryś nie jest głodny",
    goalText:
      "Sześć godzin bez jednej zmiany programu i z rysiami najedzonymi przez sześć godzin z rzędu. Rysie jedzą tylko mięso, a wokół krążą wilki. Tusza trafi do plecaka tylko wtedy, gdy przed wejściem wpiszesz ją na listę „Wynieś”.",
    completionText: "Las — wykrot rozwiązany",
    opensAfter: "forestPack",
    foodFromChest: "none",
    teaches: "stew",
    measuredBy: "cook",
  },
} as const satisfies Record<string, MapRow>;
