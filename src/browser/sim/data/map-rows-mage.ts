/**
 * The rows of the maps for a mage who has things made by the craftsman, the last maps of the data: Las —
 * naganka and Las — łowisko, which Las — wataha III opens, each followed by the maps it opens (D-466).
 * They stand apart from the other rows for the size of one file (D-425), and `maps.ts` alone reads them:
 * they are written literals, on which the fingerprint of the balance instrument relies. No map here
 * refuses a character without those things (D-448); what each asks is said in the comment over its row.
 */
import type { MapRow } from "./map-defs.js";

export const MAGE_ROWS = {
  // Wolves without a break: the pause between two attacks gives the mage back the nature energy of about
  // one spell, so spells alone do not carry the fights, and a weapon, whose strike costs less, does.
  forestHunt: {
    name: "Las — naganka",
    region: "Las",
    kind: "packGround",
    layout: "packGround6",
    time: "dawn",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.1, cooldownMinutes: 20 }],
    solving: { streak: 480, defeatedAttacks: 14 },
    solvingText:
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz czternaście pokonanych napaści wilka",
    goalText:
      "Osiem godzin bez zmiany programu i czternaście pokonanych wilków.",
    completionText: "Las — naganka rozwiązany",
    opensAfter: "forestPack3",
  },
  // Three bears, each of which has to be beaten: an encounter that „Podmuch” ends counts for nothing here,
  // and the nature energy has to last from one bear to the next.
  forestThreeBears: {
    name: "Las — trzy niedźwiedzie",
    region: "Las",
    kind: "lair",
    layout: "lair2",
    time: "dusk",
    weather: "overcast",
    width: 6,
    height: 6,
    entrance: null,
    ambientTemperature: -7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.5, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.3, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.3, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "bear", chancePerMinute: 0.05, cooldownMinutes: 30 }],
    solving: { streak: 540, defeatedAttacks: 3 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz trzy pokonane napaści niedźwiedzia",
    goalText:
      "Dziewięć godzin bez zmiany programu i trzy pokonane niedźwiedzie.",
    completionText: "Las — trzy niedźwiedzie rozwiązany",
    opensAfter: "forestHunt",
  },
  // The spells of combat are silent, while „Otul” and the spells of fire work, so the wolves are met with
  // what the character holds and wears. The clear night gives it the coldest air of Pustkowie (D-1029).
  wastelandHush: {
    name: "Pustkowie — głusza",
    region: "Pustkowie",
    kind: "wasteland",
    layout: "wasteland4",
    time: "night",
    weather: "clear",
    carryIn: 10,
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -22,
    stepMinutes: 5,
    resources: [{ id: "berry", density: 0.3, stock: 6, renewMinutes: 60 }],
    attackers: [{ id: "wolf", chancePerMinute: 0.1, cooldownMinutes: 12 }],
    solving: { streak: 300, defeatedAttacks: 4 },
    solvingText:
      "300 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz cztery pokonane napaści wilka",
    goalText:
      "Pięć godzin bez zmiany programu i cztery pokonane wilki, na mrozie, bez jednego patyka i bez czarów walki.",
    completionText: "Pustkowie — głusza rozwiązane",
    opensAfter: "forestHunt",
    suppresses: ["sparkSpell", "emberSpell", "frostSpell", "gustSpell"],
  },
  // The hides of the goal are taken from the wolves of this map, since none goes in from the chest, and
  // they fill the whole backpack of a new character, so they stand against the food and the wood in it, and a
  // higher backpack, by „nosidło ze skóry” or „Mocne plecy”, makes room for both (D-64).
  forestHides: {
    name: "Las — łowisko",
    region: "Las",
    kind: "deepForest",
    layout: "deepForest5",
    time: "dawn",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -6,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.1, cooldownMinutes: 25 }],
    solving: { streak: 600, backpackItem: { item: "wolfHide", count: 15 } },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 15 skór wilka w plecaku w chwili rozwiązania",
    goalText:
      "Dziesięć godzin bez zmiany programu i piętnaście skór wilka w plecaku.",
    completionText: "Las — łowisko rozwiązany",
    opensAfter: "forestPack3",
    keepsOut: ["wolfHide"],
  },
  // Frost without „Otul”, on a map of few sticks: clothing and a campfire hold the warmth. The blizzard
  // makes it colder than the rest of the open slope and still milder than the pass (D-1029).
  slopeBlizzard: {
    name: "Zbocze — zamieć",
    region: "Zbocze",
    kind: "slope",
    layout: "slope12",
    time: "dusk",
    weather: "blizzard",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -14,
    stepMinutes: 8,
    resources: [
      { id: "stick", density: 0.3, stock: 6, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.006, cooldownMinutes: 200 }],
    solving: { streak: 480 },
    solvingText:
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Osiem godzin bez jednej zmiany programu, w zamieci, bez Otuliny i z garstką patyków.",
    completionText: "Zbocze — zamieć rozwiązane",
    opensAfter: "forestHides",
    suppresses: ["wrapSpell"],
  },
} as const satisfies Record<string, MapRow>;
