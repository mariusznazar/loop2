/**
 * The rows of the order maps of the craftsman, whose solving condition asks for pieces made on the map
 * (D-136); Zbocze — hala, the order map of the mage, stands in map-rows-ore.ts. Each keeps out
 * the whole material of what it asks for, the half-made pieces included, so that the work starts from
 * what the map gives; ready pieces go in and count nothing. Only maps.ts loads this file. It holds written
 * literals alone: with a computed value, a spread or a shared constant in it, the balance instrument counts
 * it as code, and a changed number of one map then puts aside the saved results of every map (D-981).
 */
import type { MapRow } from "./map-defs.js";

export const ORDER_ROWS = {
  forestGlade: {
    name: "Las — polana",
    region: "Las",
    kind: "forest",
    layout: "forest2",
    time: "morning",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -5,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: { streak: 240, madeHere: { items: [{ item: "rope", count: 8 }] } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i osiem sznurów zrobionych na miejscu.",
    completionText: "Las — polana rozwiązany",
    opensAfter: "slope",
    keepsOut: ["fiber"],
    measuredBy: "craftsman",
  },
  forestGlade2: {
    opensAfter: "forestGlade",
    layout: "forest3",
    time: "sunset",
    weather: "overcast",
    ambientTemperature: -6,
    solving: { madeHere: { items: [{ item: "rope", count: 9 }] } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 9 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i dziewięć sznurów zrobionych na miejscu.",
    completionText: "Las — polana II rozwiązany",
  },
  // The first wall of the dishes: no fuel grows back, so the time a character spends on berries is lost to the
  // fire and the ropes, and a meal cooked before the way gives that time back. Of food the list lets in the
  // dishes alone (D-1290), since a dried berry fills almost as a soup does and would take its place.
  forestSaplings: {
    name: "Las — młodnik",
    region: "Las",
    kind: "forest",
    layout: "forest5",
    time: "dusk",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -8,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.5, stock: 9 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
      { id: "fiber", density: 0.3, stock: 6, renewMinutes: 60 },
    ],
    solving: { streak: 240, madeHere: { items: [{ item: "rope", count: 6 }] } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 6 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i sześć sznurów, zanim skończy się opał, który tu nie odrasta.",
    completionText: "Las — młodnik rozwiązany",
    opensAfter: "forestGlade",
    keepsOut: ["fiber", "berry", "driedBerry", "mushroom"],
    measuredBy: "craftsman",
  },
  slopeScree: {
    name: "Zbocze — rumowisko",
    region: "Zbocze",
    kind: "slope",
    layout: "slope4",
    time: "sunset",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -10,
    stepMinutes: 8,
    resources: [
      { id: "stone", density: 0.3, stock: 15 },
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: {
      streak: 240,
      madeHere: { items: [{ item: "stoneHatchet", count: 4 }] },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 4 toporki zrobione na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i cztery toporki zrobione na miejscu.",
    completionText: "Zbocze — rumowisko rozwiązane",
    opensAfter: "slope",
    keepsOut: ["stone", "stick", "rope", "fiber"],
    measuredBy: "craftsman",
  },
  slopeScree2: {
    opensAfter: "slopeScree",
    layout: "slope5",
    time: "dusk",
    weather: "fog",
    ambientTemperature: -11,
    solving: { madeHere: { items: [{ item: "stoneHatchet", count: 5 }] } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 toporków zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i pięć toporków zrobionych na miejscu.",
    completionText: "Zbocze — rumowisko II rozwiązane",
  },
  slopePass: {
    name: "Zbocze — przełęcz",
    region: "Zbocze",
    kind: "ridge",
    layout: "ridge4",
    time: "noon",
    weather: "overcast",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -16,
    stepMinutes: 8,
    resources: [
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: {
      streak: 240,
      madeHere: {
        items: [
          { item: "fiberCap", count: 1 },
          { item: "fiberTunic", count: 1 },
          { item: "fiberLeggings", count: 1 },
        ],
        kit: { name: "komplet", many: "ubrań z włókna" },
      },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.",
    completionText: "Zbocze — przełęcz rozwiązane",
    opensAfter: "slope",
    keepsOut: ["fiber"],
    measuredBy: "craftsman",
  },
  slopePass2: {
    opensAfter: "slopePass",
    layout: "ridge5",
    time: "morning",
    weather: "heavySnow",
    ambientTemperature: -19,
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, w otoczeniu −19 °C, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny na mrozie bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.",
    completionText: "Zbocze — przełęcz II rozwiązane",
  },
  // The knives are made of the fangs of beaten wolves, so the wolf comes here far oftener than on the other three.
  forestWolfTrail: {
    name: "Las — wilczy trop",
    region: "Las",
    kind: "packGround",
    layout: "packGround4",
    time: "dawn",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -6,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.05, cooldownMinutes: 40 }],
    solving: {
      streak: 240,
      madeHere: { items: [{ item: "fangKnife", count: 5 }] },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i pięć noży z kłów wilka zrobionych na miejscu.",
    completionText: "Las — wilczy trop rozwiązany",
    opensAfter: "slope",
    keepsOut: ["wolfFang"],
    measuredBy: "craftsman",
  },
  forestWolfTrail2: {
    opensAfter: "forestWolfTrail",
    layout: "packGround5",
    time: "noon",
    weather: "overcast",
    solving: { madeHere: { items: [{ item: "fangKnife", count: 6 }] } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 6 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i sześć noży z kłów wilka zrobionych na miejscu.",
    completionText: "Las — wilczy trop II rozwiązany",
  },
} as const satisfies Record<string, MapRow>;
