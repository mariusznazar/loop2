import assert from "node:assert/strict";
import { test } from "node:test";
import { isCombatSpell } from "../../dist/browser/sim/combat-spells.js";
import { MAPS, composeMaps } from "../../dist/browser/sim/data/maps.js";
import { REGIONS } from "../../dist/browser/sim/data/map-defs.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CONDITIONS,
  revelationsOf,
} from "../../dist/browser/sim/data/conditions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { BALANCE, INITIAL_SEED } from "../../dist/browser/sim/data/balance.js";
import { GEAR_PLACES, GEAR_SLOTS } from "../../dist/browser/sim/data/gear.js";
import { ITEM_GROUPS } from "../../dist/browser/sim/data/item-groups.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  CREATURES,
  MOVE_KINDS,
} from "../../dist/browser/sim/data/creatures.js";
import { TRAITS } from "../../dist/browser/sim/data/traits.js";
import {
  actionMinutes,
  pieceNumberBonusOf,
} from "../../dist/browser/sim/skills.js";
import {
  newUnderstanding,
  suppressedPair,
} from "../../dist/browser/sim/understanding.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import { withEdgeSolved } from "./understanding-fixture.mjs";

/** The row without the words that tests of their own pin: its description, the forms of its name and what a condition suggests. */
function withoutPinnedWords(row) {
  const copy = { ...row };
  for (const word of [
    "description",
    "gender",
    "accusative",
    "instrumental",
    "suggests",
  ])
    delete copy[word];
  // The kind of an item has a case of its own below; `group` of another row is pinned with the row.
  if ("keeping" in copy) delete copy.group;
  return copy;
}

test("the map Las has the size, entrance, step and resources of D-388", () => {
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-388 "The resources of both maps, each with its density, its stock per tile and the game minutes to renew one piece"
  // decision: D-388 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  const forest = MAPS.forest;
  assert.equal(forest.name, "Las");
  assert.equal(forest.width, 4);
  assert.equal(forest.height, 4);
  assert.deepEqual(forest.entrance, { col: 1, row: 1 });
  assert.equal(forest.stepMinutes, 5);
  assert.deepEqual(forest.resources, [
    { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
    { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
    { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
    { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
  ]);
});

test("Skraj lasu has the map data of D-398, no opening map, and opens Las", () => {
  // decision: D-397 "A new game opens the map Skraj lasu, and solving it opens Las"
  // decision: D-398 "Skraj lasu is a grid of 4 × 4 tiles with its entrance fixed at column 1, row 1"
  // decision: D-398 "Its resources are sticks, with density 1, a stock of 12 per tile"
  // decision: D-398 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C, and the ambient temperature stands in the game map's data"
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved"
  // decision: D-133 "The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”"
  assert.deepEqual(MAPS.forestEdge, {
    name: "Skraj lasu",
    region: "Las",
    kind: "forestEdge",
    layout: "forestEdge1",
    time: "morning",
    weather: "clear",
    width: 4,
    height: 4,
    entrance: { col: 1, row: 1 },
    ambientTemperature: 0,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 1, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 1, stock: 8, renewMinutes: 40 },
    ],
    solving: { streak: 480 },
    solvingText:
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText: "Osiem godzin bez jednej zmiany programu.",
    completionText: "Skraj lasu rozwiązany",
  });
  assert.equal(MAPS.forest.opensAfter, "forestEdge");
});

test("Las — głębiej has the map data, attacker, solving requirements and opening map of D-388", () => {
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-388 "The resources of both maps, each with its density, its stock per tile and the game minutes to renew one piece"
  // decision: D-388 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C, and the ambient temperature stands in the game map's data"
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved"
  // decision: D-133 "The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”"
  // decision: D-142 "An attack of a map run uses the per-game-minute chance and cooldown in its map's data, with the cooldown counted from the start of the map run and from the end of each encounter; for Las — głębiej the chance is 0.028 and the cooldown protects the full 54 minutes after either point, so the first eligible minute is 55 or E+55 after an encounter ending in E"
  assert.deepEqual(MAPS.forestDeep, {
    name: "Las — głębiej",
    region: "Las",
    kind: "deepForest",
    layout: "deepForest1",
    time: "afternoon",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -6,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.6, stock: 12, renewMinutes: 30 },
      ...MAPS.forest.resources.slice(1),
    ],
    attackers: [{ id: "fox", chancePerMinute: 0.028, cooldownMinutes: 54 }],
    solving: { streak: 540, defeatedAttacks: 2 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz dwie pokonane napaści lisa",
    goalText: "Dziewięć godzin bez zmiany programu i dwa pokonane lisy.",
    completionText: "Las — głębiej rozwiązany",
    opensAfter: "forest",
    figure: { archetype: "cook", at: "entrance" },
  });
});

test("a fox attacks Las — głębiej and its rungs, and a wolf Las — jar and its rungs", () => {
  // decision: D-388 "A fox attacks on the rungs of Las — głębiej too, and a wolf on Las — jar and its rungs."
  const attackers = (id) => MAPS[id].attackers.map((attacker) => attacker.id);
  for (const id of ["forestDeep", "forestDeep2", "forestDeep3", "forestDeep4"])
    assert.deepEqual(attackers(id), ["fox"], id);
  for (const id of ["forestRavine", "forestRavine2", "forestRavine3"])
    assert.deepEqual(attackers(id), ["wolf"], id);
});

test("each map's data name its region, and the region stands in the list of regions", () => {
  // decision: D-24 "The region a map belongs to stands in the map's data"
  const regionOf = Object.fromEntries(
    Object.entries(MAPS).map(([id, map]) => [id, map.region]),
  );
  assert.deepEqual(regionOf, {
    forestEdge: "Las",
    forest: "Las",
    forestDeep: "Las",
    forestPack: "Las",
    forestDeep2: "Las",
    forestDeep3: "Las",
    forestDeep4: "Las",
    forestClearcut: "Las",
    forestClearcut2: "Las",
    wasteland: "Pustkowie",
    wastelandDen: "Pustkowie",
    wastelandDen2: "Pustkowie",
    wasteland2: "Pustkowie",
    wasteland3: "Pustkowie",
    slope: "Zbocze",
    slopeRidge: "Zbocze",
    slopeRidge2: "Zbocze",
    slopeRidge3: "Zbocze",
    slope2: "Zbocze",
    slope3: "Zbocze",
    forestCrossroads: "Las",
    slopeHut: "Zbocze",
    wastelandWreck: "Pustkowie",
    forestGlade: "Las",
    forestGlade2: "Las",
    forestSaplings: "Las",
    slopeScree: "Zbocze",
    slopeScree2: "Zbocze",
    slopePass: "Zbocze",
    slopePass2: "Zbocze",
    forestWolfTrail: "Las",
    forestWolfTrail2: "Las",
    slopeGully: "Zbocze",
    slopeGully2: "Zbocze",
    slopeAlp: "Zbocze",
    slopeFurnace: "Zbocze",
    slopeLong: "Zbocze",
    slopeForge: "Zbocze",
    forestLair: "Las",
    forestRavine: "Las",
    deadZone: "Martwa strefa",
    deadZone2: "Martwa strefa",
    deadZone3: "Martwa strefa",
    forestRavine2: "Las",
    forestRavine3: "Las",
    forestPack2: "Las",
    forestPack3: "Las",
    forestUprooted: "Las",
    forestHunt: "Las",
    forestThreeBears: "Las",
    wastelandHush: "Pustkowie",
    forestHides: "Las",
    slopeBlizzard: "Zbocze",
  });
  for (const region of Object.values(regionOf)) {
    assert.ok(REGIONS.includes(region), region);
  }
});

test("the maps stand in the order D-466 gives, each map's opener standing before it", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved"
  // decision: D-466 "A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map"
  // decision: D-466 "The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — rozstaje, Las — polana, Las — polana II, Las — młodnik, Las — wilczy trop, Las — wilczy trop II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II, Las — wataha III, Las — wykrot, Las — naganka, Las — trzy niedźwiedzie and Las — łowisko, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opened before them, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik."
  // decision: D-466 "Las — młodnik, which Las — polana opens, stands right after Las — polana II, the rung that Las — polana opened before it, and before Zbocze — rumowisko."
  // decision: D-466 "Zbocze — hala, which Zbocze opens, stands right after Zbocze — żleb II, the rung that grows from Zbocze — żleb, the last map that Zbocze opened before it, and before Zbocze — stary piec."
  // decision: D-466 "Las — naganka and Las — łowisko, which Las — wataha III opens, stand at the end of the data, each followed by the maps it opens: Las — naganka, Las — trzy niedźwiedzie, Pustkowie — głusza, Las — łowisko and Zbocze — zamieć."
  // decision: D-466 "Zbocze — stary piec, which Zbocze — żleb opens, stands after Zbocze — żleb II, the rung that Zbocze — żleb opened before it, right after Zbocze — hala, and before Las — matecznik."
  // decision: D-466 "Las — wykrot, which Las — wataha opens, stands right after Las — wataha III, the line of rungs of Las — wataha II, the last map that Las — wataha opened before it, and before the maps that Las — wataha III opens."
  // decision: D-1351 "In the order of the game maps' data „Zbocze — chata” stands right after „Las — rozstaje”, and „Pustkowie — rozbity wóz” right after „Zbocze — chata” and before „Las — polana”, as D-466 orders them."
  const ids = Object.keys(MAPS);
  assert.deepEqual(ids, [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestDeep2",
    "forestDeep3",
    "forestDeep4",
    "forestClearcut",
    "forestClearcut2",
    "wasteland",
    "wastelandDen",
    "wastelandDen2",
    "wasteland2",
    "wasteland3",
    "slope",
    "slopeRidge",
    "slopeRidge2",
    "slopeRidge3",
    "slope2",
    "slope3",
    "forestCrossroads",
    "slopeHut",
    "wastelandWreck",
    "forestGlade",
    "forestGlade2",
    "forestSaplings",
    "slopeScree",
    "slopeScree2",
    "slopePass",
    "slopePass2",
    "forestWolfTrail",
    "forestWolfTrail2",
    "slopeGully",
    "slopeGully2",
    "slopeAlp",
    "slopeFurnace",
    "slopeLong",
    "slopeForge",
    "forestLair",
    "forestRavine",
    "deadZone",
    "deadZone2",
    "deadZone3",
    "forestRavine2",
    "forestRavine3",
    "forestPack2",
    "forestPack3",
    "forestUprooted",
    "forestHunt",
    "forestThreeBears",
    "wastelandHush",
    "forestHides",
    "slopeBlizzard",
  ]);
  assert.equal(MAPS.forestEdge.opensAfter, undefined);
  for (let at = 1; at < ids.length; at += 1) {
    const opener = ids.indexOf(MAPS[ids[at]].opensAfter);
    assert.ok(opener >= 0 && opener < at, `${ids[at]} stands after its opener`);
  }
});

test("Las — głębiej opens the wolf pack, the first rung, Zbocze and Las — rozstaje, which opens Zbocze — chata, which opens Pustkowie — rozbity wóz, each rung opens the next, Las — wyręb opens its line of rungs, Las opens Pustkowie, which opens Pustkowie — legowisko and its own line of rungs, Zbocze opens Zbocze — grań, its own line of rungs, the four order maps of the craftsman, Zbocze — hala, which opens nothing, and Zbocze — żleb, which opens its rung and Zbocze — stary piec, which opens Zbocze — długi stok and Zbocze — kuźnia pod granią, each of those four order maps opens its rung, and Las — polana also Las — młodnik, which opens nothing, each line of rungs growing by one rung after another, the wolf pack opens the lair, Las — jar, Las — wykrot and its own line of rungs, whose last opens Las — naganka and Las — łowisko, which open the last three maps, and Las — jar opens Martwa strefa and its own line of rungs, as Martwa strefa opens its", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved"
  // decision: D-464 "A rung stands in the game maps' data as a row of its own that names the map that opens it"
  // decision: D-1351 "The solving of „Las — rozstaje” opens „Zbocze — chata”, and that of „Zbocze — chata” opens „Pustkowie — rozbity wóz”."
  const openedBy = (opener) =>
    Object.keys(MAPS).filter((id) => MAPS[id].opensAfter === opener);
  assert.deepEqual(openedBy("forest"), ["forestDeep", "wasteland"]);
  assert.deepEqual(openedBy("forestDeep"), [
    "forestPack",
    "forestDeep2",
    "slope",
    "forestCrossroads",
  ]);
  assert.deepEqual(openedBy("forestCrossroads"), ["slopeHut"]);
  assert.deepEqual(openedBy("slopeHut"), ["wastelandWreck"]);
  assert.deepEqual(openedBy("wastelandWreck"), []);
  assert.deepEqual(openedBy("forestDeep2"), ["forestDeep3"]);
  assert.deepEqual(openedBy("forestDeep3"), ["forestDeep4"]);
  assert.deepEqual(openedBy("forestDeep4"), ["forestClearcut"]);
  assert.deepEqual(openedBy("forestClearcut"), ["forestClearcut2"]);
  assert.deepEqual(openedBy("forestClearcut2"), []);
  assert.deepEqual(openedBy("wasteland"), ["wastelandDen", "wasteland2"]);
  assert.deepEqual(openedBy("wasteland2"), ["wasteland3"]);
  assert.deepEqual(openedBy("wasteland3"), []);
  assert.deepEqual(openedBy("wastelandDen"), ["wastelandDen2"]);
  assert.deepEqual(openedBy("wastelandDen2"), []);
  assert.deepEqual(openedBy("forestPack"), [
    "forestLair",
    "forestRavine",
    "forestPack2",
    "forestUprooted",
  ]);
  assert.deepEqual(openedBy("forestPack2"), ["forestPack3"]);
  assert.deepEqual(openedBy("forestPack3"), ["forestHunt", "forestHides"]);
  assert.deepEqual(openedBy("forestHunt"), [
    "forestThreeBears",
    "wastelandHush",
  ]);
  assert.deepEqual(openedBy("forestHides"), ["slopeBlizzard"]);
  for (const id of ["forestThreeBears", "wastelandHush", "slopeBlizzard"])
    assert.deepEqual(openedBy(id), [], id);
  assert.deepEqual(openedBy("slope"), [
    "slopeRidge",
    "slope2",
    "forestGlade",
    "slopeScree",
    "slopePass",
    "forestWolfTrail",
    "slopeGully",
    "slopeAlp",
  ]);
  assert.deepEqual(openedBy("slopeAlp"), []);
  assert.deepEqual(openedBy("slopeGully"), ["slopeGully2", "slopeFurnace"]);
  assert.deepEqual(openedBy("slopeGully2"), []);
  assert.deepEqual(openedBy("slopeFurnace"), ["slopeLong", "slopeForge"]);
  assert.deepEqual(openedBy("slopeLong"), []);
  assert.deepEqual(openedBy("slopeForge"), []);
  assert.deepEqual(openedBy("forestGlade"), ["forestGlade2", "forestSaplings"]);
  assert.deepEqual(openedBy("forestGlade2"), []);
  assert.deepEqual(openedBy("forestSaplings"), []);
  for (const id of ["slopeScree", "slopePass", "forestWolfTrail"]) {
    assert.deepEqual(openedBy(id), [`${id}2`], id);
    assert.deepEqual(openedBy(`${id}2`), [], `${id}2`);
  }
  assert.deepEqual(openedBy("slopeRidge"), ["slopeRidge2"]);
  assert.deepEqual(openedBy("slopeRidge2"), ["slopeRidge3"]);
  assert.deepEqual(openedBy("slopeRidge3"), []);
  assert.deepEqual(openedBy("slope2"), ["slope3"]);
  assert.deepEqual(openedBy("slope3"), []);
  assert.deepEqual(openedBy("forestLair"), []);
  assert.deepEqual(openedBy("forestRavine"), ["deadZone", "forestRavine2"]);
  assert.deepEqual(openedBy("deadZone"), ["deadZone2"]);
  assert.deepEqual(openedBy("deadZone2"), ["deadZone3"]);
  assert.deepEqual(openedBy("deadZone3"), []);
  assert.deepEqual(openedBy("forestRavine2"), ["forestRavine3"]);
  assert.deepEqual(openedBy("forestRavine3"), []);
});

// Catches a combat spell of the data that works on Pustkowie — głusza, which asks for a fight without the
// combat spells (D-1340): a new one that a skill the map leaves working grows, or that no skill grows.
test("Pustkowie — głusza suppresses every combat spell of the data", () => {
  const spells = Object.keys(ACTIONS).filter((kind) => isCombatSpell(kind));
  assert.ok(
    spells.includes("spark"),
    "precondition: „Iskra” is a combat spell",
  );
  assert.deepEqual(
    spells.filter(
      (kind) => !suppressedPair(suppressedOn("wastelandHush"), kind),
    ),
    [],
    "the combat spells that work on the map",
  );
});

/** A made-up map that opens made-up rungs: its numbers are the test's, not the game's. */
const FIELD = {
  name: "Pole",
  region: "Las",
  carryIn: 3,
  width: 4,
  height: 4,
  entrance: { col: 1, row: 1 },
  ambientTemperature: 20,
  stepMinutes: 5,
  resources: [
    { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
    { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
    { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
  ],
  attackers: [{ id: "wolf", chancePerMinute: 0.01, cooldownMinutes: 180 }],
  solving: { streak: 540, defeatedAttacks: 2 },
  solvingText: "tekst warunku pola",
  goalText: "Krótko o polu.",
  completionText: "Pole rozwiązane",
  recordCreature: "wolf",
};
/** The three sentences a made-up rung writes by hand. */
const SENTENCES = {
  solvingText: "tekst warunku stopnia",
  goalText: "Krótko o stopniu.",
  completionText: "Pole II rozwiązane",
};

/** The table of the made-up map and one rung's row, as the game's data hold them. */
const tableWith = (row) => ({
  field: FIELD,
  fieldRung: { opensAfter: "field", ...SENTENCES, ...row },
});

test("a rung takes the numbers its row gives and everything else from the map that opens it", () => {
  // decision: D-464 "A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — together with its layout of the landscape, its time of day and its weather, and takes all the rest from that map save the figure of an archetype (D-541), which no rung carries"
  const { fieldRung } = composeMaps(
    tableWith({
      carryIn: 0,
      width: 6,
      height: 7,
      entrance: null,
      ambientTemperature: 5,
      stepMinutes: 10,
      carryOut: 2,
      solving: { streak: 600 },
    }),
  );
  assert.deepEqual(fieldRung, {
    name: "Pole II",
    region: "Las",
    carryIn: 0,
    carryOut: 2,
    width: 6,
    height: 7,
    entrance: null,
    ambientTemperature: 5,
    stepMinutes: 10,
    resources: FIELD.resources,
    attackers: FIELD.attackers,
    solving: { streak: 600, defeatedAttacks: 2 },
    solvingText: "tekst warunku stopnia",
    goalText: "Krótko o stopniu.",
    completionText: "Pole II rozwiązane",
    opensAfter: "field",
    recordCreature: "wolf",
  });
});

test("a row that gives no number of its own composes a rung with the opener's numbers and its own sentences and name", () => {
  // decision: D-464 "Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row"
  const { field, fieldRung } = composeMaps(tableWith({}));
  assert.deepEqual(fieldRung, {
    ...FIELD,
    ...SENTENCES,
    name: "Pole II",
    opensAfter: "field",
  });
  assert.deepEqual(field, FIELD, "a map that is no rung stands as written");
});

test("a rung's resources and attackers are matched to the opener's by identifier, whatever order its row writes them in, and keep the opener's order", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  const { fieldRung } = composeMaps(
    tableWith({
      resources: [
        { id: "moss", density: 0.2 },
        { id: "stick", stock: 20, renewMinutes: 25 },
      ],
      attackers: [{ id: "wolf", chancePerMinute: 0.02 }],
    }),
  );
  assert.deepEqual(fieldRung.resources, [
    { id: "stick", density: 0.7, stock: 20, renewMinutes: 25 },
    { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
    { id: "moss", density: 0.2, stock: 6, renewMinutes: 60 },
  ]);
  assert.deepEqual(fieldRung.attackers, [
    { id: "wolf", chancePerMinute: 0.02, cooldownMinutes: 180 },
  ]);
});

test("a resource of density 0 keeps its place on the rung's list and no map run of the rung places it", async () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone, and a resource the rung is not to give takes the density 0, so that no map run places it"
  const { newMapRun } = await import("../../dist/browser/sim/run.js");
  const { fieldRung } = composeMaps(
    tableWith({ resources: [{ id: "berry", density: 0 }] }),
  );
  assert.deepEqual(
    fieldRung.resources.map(({ id, density }) => [id, density]),
    [
      ["stick", 0.7],
      ["berry", 0],
      ["moss", 0.4],
    ],
  );
  const program = programFromRules(rule(ALWAYS, EXPLORE));
  let sticks = 0;
  for (let seed = 1; seed <= 10; seed += 1) {
    const { tiles } = newMapRun(fieldRung, seed, program, SENT).run;
    for (const tile of tiles) {
      assert.ok(!tile.stock.berry, `a berry on a tile of seed ${seed}`);
      if (tile.stock.stick) sticks += 1;
    }
  }
  assert.ok(sticks > 0, "precondition: the other resources are placed");
});

test("a row that would add a resource, an attacker or a kind of solving condition the opener lacks is refused, and a row without it composes", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it"
  const bare = { ...FIELD, solving: { streak: 540 } };
  delete bare.attackers;
  delete bare.recordCreature;
  const onBare = (row) => ({
    field: bare,
    fieldRung: { opensAfter: "field", ...SENTENCES, ...row },
  });
  assert.ok(composeMaps(tableWith({ solving: { streak: 1 } })).fieldRung);
  assert.ok(composeMaps(onBare({ solving: { streak: 1 } })).fieldRung);
  assert.throws(
    () =>
      composeMaps(tableWith({ resources: [{ id: "fiber", density: 0.3 }] })),
    /fiber/,
  );
  assert.throws(
    () => composeMaps(tableWith({ attackers: [{ id: "bear" }] })),
    /bear/,
  );
  assert.throws(
    () => composeMaps(onBare({ attackers: [{ id: "wolf" }] })),
    /wolf/,
  );
  assert.throws(
    () => composeMaps(onBare({ solving: { defeatedAttacks: 3 } })),
    /defeatedAttacks/,
  );
});

test("a row that names a resource or an attacker twice is refused", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  assert.throws(
    () =>
      composeMaps(
        tableWith({
          resources: [
            { id: "stick", density: 0.1 },
            { id: "stick", density: 0.2 },
          ],
        }),
      ),
    /stick/,
  );
  assert.throws(
    () =>
      composeMaps(tableWith({ attackers: [{ id: "wolf" }, { id: "wolf" }] })),
    /wolf/,
  );
});

test("a rung whose opener stands later in the data, or nowhere in it, is refused", () => {
  // decision: D-466 "A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map"
  const row = { opensAfter: "field", ...SENTENCES };
  assert.throws(() => composeMaps({ fieldRung: row, field: FIELD }), /field/);
  assert.throws(() => composeMaps({ fieldRung: row }), /field/);
  assert.throws(
    () =>
      composeMaps({ field: FIELD, other: { ...row, opensAfter: "toString" } }),
    /toString/,
  );
});

test("a rung is named after the first map of its line that is no rung with the Roman numeral of its place in the line from II, and no row writes the name", () => {
  // decision: D-465 "The game composes the name of a rung in the code of the game maps' data (`src/browser/sim/data/maps.ts`), so that it stands in the maps' data as the name of every map does, and no row of the data writes it: the name of the first map of the rung's line of rungs that is no rung, a space and the Roman numeral of the rung's place in that line, the first rung taking II and each next one the numeral after that of the rung that opens it"
  const numerals = ["II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const table = { field: FIELD };
  numerals.forEach((_, at) => {
    table[`rung${at + 2}`] = {
      opensAfter: at === 0 ? "field" : `rung${at + 1}`,
      ...SENTENCES,
    };
  });
  const maps = composeMaps(table);
  assert.deepEqual(
    Object.keys(maps).map((id) => maps[id].name),
    ["Pole", ...numerals.map((numeral) => `Pole ${numeral}`)],
  );
});

test("a rung whose opener is a map that is no rung, standing after rungs of another line, starts a line of its own", () => {
  // decision: D-465 "A line of rungs is a map that is no rung together with the rung it opens and each rung that a rung of the line opens"
  const grove = { ...FIELD, name: "Gaj", opensAfter: "field" };
  const maps = composeMaps({
    field: FIELD,
    fieldRung: { opensAfter: "field", ...SENTENCES },
    fieldRungTwo: { opensAfter: "fieldRung", ...SENTENCES },
    grove,
    groveRung: { opensAfter: "grove", ...SENTENCES },
    groveRungTwo: { opensAfter: "groveRung", ...SENTENCES },
  });
  assert.deepEqual(
    Object.keys(maps).map((id) => maps[id].name),
    ["Pole", "Pole II", "Pole III", "Gaj", "Gaj II", "Gaj III"],
  );
});

test("the rungs of the game are named after the first map of their line with the numeral of their place, with a completion text that names the rung", () => {
  // decision: D-465 "A line of rungs is a map that is no rung together with the rung it opens and each rung that a rung of the line opens, so the rung that Las — głębiej opens is „Las — głębiej II”, the rung that one opens „Las — głębiej III” and the next „Las — głębiej IV”, never „Las — głębiej II II”"
  // decision: D-464 "Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row, the completion text naming the rung by the name the game composes (D-465), as „Las — głębiej II rozwiązany”"
  const completed = {
    forestDeep2: "Las — głębiej II rozwiązany",
    forestDeep3: "Las — głębiej III rozwiązany",
    forestDeep4: "Las — głębiej IV rozwiązany",
    forestClearcut2: "Las — wyręb II rozwiązany",
    wastelandDen2: "Pustkowie — legowisko II rozwiązane",
    wasteland2: "Pustkowie II rozwiązane",
    wasteland3: "Pustkowie III rozwiązane",
    slopeRidge2: "Zbocze — grań II rozwiązane",
    slopeRidge3: "Zbocze — grań III rozwiązane",
    slope2: "Zbocze II rozwiązane",
    slope3: "Zbocze III rozwiązane",
    forestGlade2: "Las — polana II rozwiązany",
    slopeScree2: "Zbocze — rumowisko II rozwiązane",
    slopePass2: "Zbocze — przełęcz II rozwiązane",
    forestWolfTrail2: "Las — wilczy trop II rozwiązany",
    slopeGully2: "Zbocze — żleb II rozwiązane",
    deadZone2: "Martwa strefa II rozwiązana",
    deadZone3: "Martwa strefa III rozwiązana",
    forestRavine2: "Las — jar II rozwiązany",
    forestRavine3: "Las — jar III rozwiązany",
    forestPack2: "Las — wataha II rozwiązany",
    forestPack3: "Las — wataha III rozwiązany",
  };
  const names = {
    forestDeep2: "Las — głębiej II",
    forestDeep3: "Las — głębiej III",
    forestDeep4: "Las — głębiej IV",
    forestClearcut2: "Las — wyręb II",
    wastelandDen2: "Pustkowie — legowisko II",
    wasteland2: "Pustkowie II",
    wasteland3: "Pustkowie III",
    slopeRidge2: "Zbocze — grań II",
    slopeRidge3: "Zbocze — grań III",
    slope2: "Zbocze II",
    slope3: "Zbocze III",
    forestGlade2: "Las — polana II",
    slopeScree2: "Zbocze — rumowisko II",
    slopePass2: "Zbocze — przełęcz II",
    forestWolfTrail2: "Las — wilczy trop II",
    slopeGully2: "Zbocze — żleb II",
    deadZone2: "Martwa strefa II",
    deadZone3: "Martwa strefa III",
    forestRavine2: "Las — jar II",
    forestRavine3: "Las — jar III",
    forestPack2: "Las — wataha II",
    forestPack3: "Las — wataha III",
  };
  for (const [id, name] of Object.entries(names)) {
    assert.ok(id in MAPS, `precondition: ${id} stands in the data`);
    assert.equal(MAPS[id].name, name, id);
    assert.equal(MAPS[id].completionText, completed[id], id);
    assert.ok(MAPS[id].completionText.startsWith(`${name} `), id);
  }
});

test("each rung of the game has the resources in the same order, the attackers, the kinds of solving condition, the region and the record creature of the map that opens it, and sentences of its own", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it"
  // decision: D-464 "Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row, the completion text naming the rung by the name the game composes (D-465), as „Las — głębiej II rozwiązany”"
  const rungs = [
    "forestDeep2",
    "forestDeep3",
    "forestDeep4",
    "forestClearcut2",
    "wastelandDen2",
    "wasteland2",
    "wasteland3",
    "slopeRidge2",
    "slopeRidge3",
    "slope2",
    "slope3",
    "forestGlade2",
    "slopeScree2",
    "slopePass2",
    "forestWolfTrail2",
    "slopeGully2",
    "deadZone2",
    "deadZone3",
    "forestRavine2",
    "forestRavine3",
    "forestPack2",
    "forestPack3",
  ];
  for (const id of rungs) {
    assert.ok(id in MAPS, `precondition: ${id} stands in the data`);
    const rung = MAPS[id];
    const opener = MAPS[rung.opensAfter];
    const ids = (list) => (list ?? []).map((entry) => entry.id);
    assert.deepEqual(ids(rung.resources), ids(opener.resources), id);
    assert.deepEqual(ids(rung.attackers), ids(opener.attackers), id);
    assert.deepEqual(
      Object.keys(rung.solving).sort(),
      Object.keys(opener.solving).sort(),
      id,
    );
    assert.equal(rung.region, opener.region, id);
    assert.equal(rung.recordCreature, opener.recordCreature, id);
    assert.deepEqual(rung.suppresses, opener.suppresses, id);
    for (const resource of rung.resources) {
      assert.ok(
        resource.density > 0,
        `${id} gives ${resource.id} the density 0, which its card would show as „≈ 0 z {kafelki} kafelków”`,
      );
    }
    for (const sentence of ["solvingText", "goalText", "completionText"]) {
      assert.notEqual(rung[sentence], opener[sentence], `${id} ${sentence}`);
    }
  }
});

test("the order maps of the game carry their names and completion texts", () => {
  const written = {
    forestGlade: ["Las — polana", "Las — polana rozwiązany"],
    forestSaplings: ["Las — młodnik", "Las — młodnik rozwiązany"],
    slopeScree: ["Zbocze — rumowisko", "Zbocze — rumowisko rozwiązane"],
    slopePass: ["Zbocze — przełęcz", "Zbocze — przełęcz rozwiązane"],
    forestWolfTrail: ["Las — wilczy trop", "Las — wilczy trop rozwiązany"],
    slopeAlp: ["Zbocze — hala", "Zbocze — hala rozwiązana"],
  };
  for (const [id, [name, completionText]] of Object.entries(written)) {
    assert.ok(id in MAPS, `precondition: ${id} stands in the data`);
    assert.equal(MAPS[id].name, name, id);
    assert.equal(MAPS[id].completionText, completionText, id);
  }
});

test("the sentence of each map's solving condition begins with the minutes of the map's own streak", () => {
  // decision: D-133 "The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”"
  for (const [id, map] of Object.entries(MAPS)) {
    assert.ok(
      map.solvingText.startsWith(`${map.solving.streak} minut `),
      `${id}: ${map.solvingText}`,
    );
  }
});

test("Las — rozstaje is a forest map that Las — głębiej opens, asks for those fed and teaches a dish, and opens Zbocze — chata alone", () => {
  // decision: D-1090 "Those whom the character feeds on a map stand on one fixed tile of it, which the map's data give together with who they are, the same in every map run, and they are fed on that tile alone."
  // decision: D-1092 "Nothing that can be eaten, neither a food nor a dish, and no carcass and no meat goes from the chest into a map run on a map that asks in its solving condition for those on it to stay fed (D-136)."
  // decision: D-466 "Las — rozstaje, which Las — głębiej opens, stands right after Zbocze III, the last of the line of rungs that grows from Zbocze, the map Las — głębiej opened before it, and before Las — polana."
  const map = MAPS.forestCrossroads;
  assert.equal(map.name, "Las — rozstaje");
  assert.equal(map.region, "Las");
  assert.equal(map.kind, "forest");
  assert.equal(map.layout, "forest4");
  assert.equal(map.opensAfter, "forestDeep");
  assert.equal(map.teaches, "mushroomsWithBerries");
  assert.deepEqual(map.fed, {
    at: { col: 2, row: 2 },
    people: ["oldMan", "girl"],
  });
  assert.deepEqual(map.resources, [
    { id: "berry", density: 0.7, stock: 8, renewMinutes: 40 },
    { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
    { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
  ]);
  assert.deepEqual(map.solving, { streak: 240, fedStreak: 240 });
  assert.ok(map.solvingText.startsWith("240 minut "), map.solvingText);
  assert.deepEqual([...map.keepsOut].sort(), [
    "bearCarcass",
    "berry",
    "berrySoup",
    "driedBerry",
    "driedMeat",
    "herbBroth",
    "meat",
    "mossBrew",
    "mushroom",
    "mushroomsWithBerries",
    "pemmican",
    "stew",
    "wolfCarcass",
  ]);
  assert.deepEqual(
    Object.keys(MAPS).filter(
      (id) => MAPS[id].opensAfter === "forestCrossroads",
    ),
    ["slopeHut"],
    "the maps Las — rozstaje opens",
  );
});

test("Las — wataha is a map of wolf attacks that Las — głębiej opens and a streak with beaten attacks solves", () => {
  // decision: D-24 "A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, resources, the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541) stand in the map's data"
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  const pack = MAPS.forestPack;
  assert.equal(pack.name, "Las — wataha");
  assert.equal(pack.opensAfter, "forestDeep");
  assert.deepEqual(
    pack.attackers.map((attacker) => attacker.id),
    ["wolf"],
  );
  assert.ok(pack.solving.streak > 0, "a streak");
  assert.ok(pack.solving.defeatedAttacks > 0, "attacks to beat");
  assert.equal(pack.completionText, "Las — wataha rozwiązany");
});

test("Las — matecznik is a map of the bear with an entry cap of 0, that Las — wataha opens, and its data name the bear for the record of damage", () => {
  // decision: D-24 "A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, resources, the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541) stand in the map's data"
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  // decision: D-438 "The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not."
  const lair = MAPS.forestLair;
  assert.equal(lair.name, "Las — matecznik");
  assert.equal(lair.opensAfter, "forestPack");
  assert.equal(lair.carryIn, 0);
  assert.deepEqual(
    lair.attackers.map((attacker) => attacker.id),
    ["bear"],
  );
  assert.ok(lair.solving.streak > 0, "a streak");
  assert.ok(lair.solving.defeatedAttacks > 0, "attacks to beat");
  assert.equal(lair.completionText, "Las — matecznik rozwiązany");
  assert.equal(lair.recordCreature, "bear");
});

test("a map that names a creature for the record of damage has that creature among its attackers", () => {
  const named = Object.entries(MAPS).filter(([, map]) => map.recordCreature);
  assert.ok(named.length > 0, "precondition: a map names one");
  for (const [id, map] of named) {
    assert.ok(
      map.attackers.some((attacker) => attacker.id === map.recordCreature),
      id,
    );
    assert.ok(map.recordCreature in CREATURES, id);
  }
});

test("every resource of the map is defined in the resource data, with name and icon", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży” and „Zapas” and the items lying on the tile it reveals, each tile revealed later adding the items lying on it, moss, fibre and stone included"
  assert.deepEqual(Object.keys(RESOURCES), [
    "stick",
    "berry",
    "moss",
    "fiber",
    "stone",
    "mushroom",
    "herb",
    "ore",
  ]);
  assert.deepEqual(
    Object.values(RESOURCES).map((r) => [r.name, r.icon]),
    [
      ["patyk", "stick"],
      ["jagoda", "berry"],
      ["mech", "moss"],
      ["włókno", "fiber"],
      ["kamień", "stone"],
      ["grzyb", "mushroom"],
      ["zioło", "herb"],
      ["ruda", "ore"],
    ],
  );
  assert.deepEqual(RESOURCES.stone.plural, {
    few: "kamienie",
    many: "kamieni",
  });
  assert.deepEqual(RESOURCES.mushroom.plural, {
    few: "grzyby",
    many: "grzybów",
  });
  assert.deepEqual(RESOURCES.herb.plural, {
    few: "zioła",
    many: "ziół",
  });
  assert.deepEqual(RESOURCES.ore.plural, {
    few: "rudy",
    many: "rud",
  });
  for (const entry of MAPS.forest.resources) assert.ok(entry.id in RESOURCES);
});

test("actions carry their labels, status texts and the fixed explore duration", () => {
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature, and a condition or an action the Understanding holds from the start of a new game has none there"
  assert.deepEqual(withoutPinnedWords(ACTIONS.explore), {
    label: "Eksploruj",
    group: "move",
    status: "Eksploruje",
    minutes: 20,
    addsToBackpack: "none",
    icon: "explore",
    plate: "move",
  });
  assert.deepEqual(withoutPinnedWords(ACTIONS.wander), {
    label: "Wędruj",
    group: "move",
    status: "Wędruje",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "chilled" },
    icon: "wander",
    plate: "move",
  });
  assert.deepEqual(withoutPinnedWords(ACTIONS.walkTo), {
    label: "Idź",
    question: "Dokąd iść?",
    group: "move",
    status: "Idzie po",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "explored" },
    icon: "walk-to",
    plate: "move",
  });
});

test("the actions the branches open carry their groups, labels, status texts and prices", () => {
  // decision: D-773 "„Wielka odnowa”, a spell with no target that the bought branch of the same name opens, mends outside combat, in 40 game minutes and for 30 nature energy, both the weapon kept piece by piece in the main hand and the shield in the second hand."
  // decision: D-775 "It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes"
  // decision: D-774 "„Rzuć — {broń}”, an action of combat that the bought branch „Rzut bronią” opens, throws a weapon kept piece by piece"
  // The words, the groups and the prices written out from the task's words for each action (D-290).
  assert.equal(ACTIONS.dismantleCampfire.label, "Rozbierz — ognisko");
  assert.equal(ACTIONS.dismantleCampfire.group, "fire");
  assert.equal(ACTIONS.dismantleCampfire.status, "Rozbiera ognisko");
  assert.equal(ACTIONS.throwWeapon.label, "Rzuć");
  assert.equal(ACTIONS.throwWeapon.group, "combat");
  assert.equal(ACTIONS.throwWeapon.question, "Czym rzucić?");
  assert.equal(ACTIONS.throwWeapon.status, "Rzuca");
  assert.equal(ACTIONS.throwWeapon.minutes, null);
  assert.equal(
    ACTIONS.throwWeapon.description,
    "W walce rzuca w stworzenie zrobioną bronią, która rani mocniej niż cios i zawsze przepada.",
  );
  assert.deepEqual(ACTIONS.throwWeapon.combat, {
    throws: "target",
    multiplier: 2,
  });
  assert.deepEqual(ACTIONS.throwWeapon.fightCost, {
    stamina: 40,
    natureEnergy: 4,
  });
  assert.equal(ACTIONS.summon.label, "Przywołaj");
  assert.equal(ACTIONS.summon.group, "spells");
  assert.equal(ACTIONS.summon.question, "Co przywołać?");
  assert.equal(ACTIONS.summon.status, "Przywołuje jedzenie");
  assert.equal(ACTIONS.summon.minutes, 5);
  assert.equal(ACTIONS.summon.natureEnergy, 35);
  assert.equal(
    ACTIONS.summon.description,
    "Czar, który sprowadza do plecaka jedzenie ze znanego kafelka w pobliżu.",
  );
  assert.equal(ACTIONS.greatRenewal.label, "Wielka odnowa");
  assert.equal(ACTIONS.greatRenewal.group, "spells");
  assert.equal(ACTIONS.greatRenewal.status, "Odnawia broń i tarczę");
  assert.equal(ACTIONS.greatRenewal.minutes, 40);
  assert.equal(ACTIONS.greatRenewal.natureEnergy, 30);
  assert.equal(
    ACTIONS.greatRenewal.description,
    "Długi czar, który naprawia naraz broń i tarczę w rękach postaci, ale tylko do połowy zużycia.",
  );
});

test("the actions of the furnace carry their groups, labels, status texts, times, targets, icons and reveals", () => {
  // decision: D-998 "The first finished lighting of a furnace, by „Rozpal — piec” or by „Rozdmuchaj — piec”, brings „Dołóż do pieca” and the sword."
  // The words, the groups, the times and the icons written out from the task (D-290). „Rozdmuchaj —
  // piec” and „Przekuj” come with their tree, „Praca przy piecu” (D-998).
  const read = (id) => {
    const { question, itemTargets, ...row } = withoutPinnedWords(ACTIONS[id]);
    return { ...row, question, itemTargets };
  };
  assert.deepEqual(read("walkToFurnace"), {
    label: "Idź — piec",
    question: undefined,
    group: "move",
    status: "Idzie do pieca",
    minutes: null,
    addsToBackpack: "none",
    itemTargets: undefined,
    revealedBy: { kind: "furnaceEntered" },
    icon: "walk-to",
    plate: "move",
  });
  assert.deepEqual(read("lightFurnace"), {
    label: "Rozpal — piec",
    question: undefined,
    group: "fire",
    status: "Rozpala piec",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: undefined,
    revealedBy: { kind: "furnaceEntered" },
    icon: "flint-item",
    plate: "fire",
  });
  assert.deepEqual(read("feedFurnace"), {
    label: "Dołóż do pieca",
    question: "Co dołożyć?",
    group: "fire",
    status: "Dokłada do pieca",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: { property: "fuel" },
    revealedBy: { kind: "furnaceLit" },
    icon: "feed-campfire",
    plate: "fire",
  });
  assert.deepEqual(read("rekindleFurnace"), {
    label: "Rozdmuchaj — piec",
    question: undefined,
    group: "fire",
    status: "Rozdmuchuje piec",
    minutes: 5,
    addsToBackpack: "none",
    itemTargets: undefined,
    revealedBy: { kind: "treeDiscovered", skill: "furnaceWork" },
    icon: "rekindle-furnace",
    plate: "fire",
  });
  assert.deepEqual(read("reforge"), {
    label: "Przekuj",
    question: "Co przekuć?",
    group: "crafting",
    status: "Przekuwa",
    minutes: 20,
    addsToBackpack: "returns",
    itemTargets: { property: "reforge" },
    revealedBy: { kind: "treeDiscovered", skill: "furnaceWork" },
    icon: "reforge",
    plate: "crafting",
  });
});

test("the sword, the breastplate and the iron pickaxe alone are reforged, into 3, 3 and 2 pieces of ore", () => {
  const reforged = Object.entries(ITEMS)
    .filter(([, row]) => row.reforge !== undefined)
    .map(([id, row]) => [id, row.reforge]);
  assert.deepEqual(reforged, [
    ["sword", { returns: { item: "ore", count: 3 } }],
    ["breastplate", { returns: { item: "ore", count: 3 } }],
    ["ironPickaxe", { returns: { item: "ore", count: 2 } }],
  ]);
});

test("the conditions of the furnace take the directions, the unit and the range of those of the campfire", () => {
  // decision: D-376 "„Czas palenia pieca” takes the range, the step and the first number of „Czas palenia ogniska”"
  // decision: D-994 "The condition „Czas palenia pieca” reads from any tile the minutes of burning the furnace of the map has left, 0 for a cold one, for embers (D-995) and for a map with none, and takes the numbers of „Czas palenia ogniska” (D-376)."
  // The unit, the range and the step written out from the campfire's two conditions (D-376).
  assert.deepEqual(withoutPinnedWords(CONDITIONS.furnaceLeftBelow), {
    label: "Czas palenia pieca",
    directions: { plain: "poniżej", opposite: "co najmniej", first: "plain" },
    group: "terrain",
    target: "none",
    place: 6,
    revealedBy: { kind: "furnaceEntered" },
    unit: "min",
    defaultValue: 20,
    min: 0,
    max: 120,
    step: 1,
  });
  assert.deepEqual(withoutPinnedWords(CONDITIONS.awayFromFurnace), {
    label: "Piec tutaj",
    directions: {
      plain: "nie ma",
      opposite: "jest",
      first: "opposite",
      joint: ":",
    },
    group: "terrain",
    target: "none",
    place: 7,
    revealedBy: { kind: "furnaceEntered" },
  });
});

test("the condition „Czas do możliwej napaści” takes its minutes from 1 to 240 in steps of 1, starting at 40, in the unit min", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name:"
  // D-772 says that „Czujność” of „Unik przed ciosem” opens this condition.
  // The range and the unit written out from the task: from 1 to 240 minutes in steps of 1, the default 40.
  assert.equal(
    CONDITIONS.attackPossibleWithin.label,
    "Czas do możliwej napaści",
  );
  assert.equal(CONDITIONS.attackPossibleWithin.group, "other");
  assert.equal(CONDITIONS.attackPossibleWithin.unit, "min");
  assert.equal(CONDITIONS.attackPossibleWithin.defaultValue, 40);
  assert.equal(CONDITIONS.attackPossibleWithin.min, 1);
  assert.equal(CONDITIONS.attackPossibleWithin.max, 240);
  assert.equal(CONDITIONS.attackPossibleWithin.step, 1);
  assert.deepEqual(CONDITIONS.attackPossibleWithin.revealedBy, {
    kind: "treeDiscovered",
    skill: "dodging",
  });
  assert.equal(
    CONDITIONS.attackPossibleWithin.description,
    "Porównuje z liczbą, za ile minut stworzenie będzie mogło napaść.",
  );
});

test("„Wyrzuć” is a gathering action of one game minute, revealed by a full backpack, targeting every item by its keeping property, with its own icon", () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”"
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”."
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute"
  // decision: D-363 "„Wyrzuć” with an item as the target is an action whose price its target gives too"
  // The targets follow the mark every item row carries, `keeping` (D-469), so every item is a target.
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  assert.equal(ACTIONS.drop.label, "Wyrzuć");
  assert.equal(typeof ACTIONS.drop.status, "string");
  assert.equal(ACTIONS.drop.group, "gather");
  assert.equal(ACTIONS.drop.minutes, 1);
  assert.deepEqual(ACTIONS.drop.revealedBy, { kind: "backpackFull" });
  assert.deepEqual(ACTIONS.drop.itemTargets, { property: "keeping" });
  assert.equal(ACTIONS.drop.icon, "drop");
  assert.equal(ACTIONS.drop.combat, undefined);
  assert.equal(ACTIONS.drop.alsoInCombat, undefined);
  assert.equal(ACTIONS.drop.natureEnergy, undefined);
  assert.ok(
    Object.values(ITEMS).every(
      (row) => row.keeping === "counted" || row.keeping === "piece-by-piece",
    ),
    "every item row carries the mark of its keeping",
  );
});

test("combat actions carry their item requirement, combat effect and attack revelation", () => {
  // decision: D-128 "An attack of any creature, which names no creature, is a kind of revealing event too."
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage"
  assert.deepEqual(withoutPinnedWords(ACTIONS.strike), {
    label: "Uderz",
    question: "Czym uderzyć?",
    group: "combat",
    status: "Uderza",
    minutes: null,
    addsToBackpack: "none",
    itemTargets: { property: "weapon" },
    revealedBy: { kind: "attackedByAny" },
    combat: { strikes: "target" },
    fightCost: { stamina: 40, natureEnergy: 4 },
    icon: "strike",
    plate: "combat",
  });
  assert.deepEqual(withoutPinnedWords(ACTIONS.kick), {
    label: "Kopnij",
    group: "combat",
    status: "Kopie",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "attackedByAny" },
    combat: { damage: 3 },
    fightCost: { stamina: 0, natureEnergy: 0 },
    icon: "kick",
    plate: "combat",
  });
  assert.deepEqual(withoutPinnedWords(ACTIONS.dodge), {
    label: "Odskocz",
    group: "combat",
    status: "Odskakuje",
    minutes: null,
    addsToBackpack: "none",
    revealedBy: { kind: "attackedByAny" },
    combat: { avoids: true },
    fightCost: { stamina: 10, natureEnergy: 5 },
    dodgeChance: 70,
    icon: "dodge",
    plate: "combat",
  });
  assert.equal(
    ACTIONS.kick.description,
    "W walce kopie stworzenie, bez żadnej broni, i zabiera mu siły na obronę.",
  );
  assert.equal(
    ACTIONS.dodge.description,
    "W walce odskakuje w turze stworzenia i z szansą 70 % unika ciosu, ale najpierw płaci twoja tura, więc na odskok może zabraknąć sił.",
  );
});

test("the wolf has its icon, 24 health, a bite and a leap, and dodges with its stamina", () => {
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-1240 "The wolf has 24 health and its moves are a bite of 4, an ordinary blow, and a leap of 10, a strong blow; its defence is a dodge with a chance of 30 %, and of its 30 stamina a defence costs 30 and 30 come back in a round."
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf among the creatures"
  assert.deepEqual(withoutPinnedWords(CREATURES.wolf), {
    name: "wilk",
    nameWith: "wilkiem",
    icon: "wolf",
    revealedBy: { kind: "attacked", creature: "wolf" },
    health: 24,
    strikeDamage: 10,
    moves: [
      {
        id: "bite",
        kind: "blow",
        damage: 4,
        frame: 0,
        announced: "szykuje się do ugryzienia",
        carriedOut: "gryzie",
      },
      {
        id: "leap",
        kind: "strongBlow",
        damage: 10,
        frame: 4,
        announced: "szykuje się do skoku",
        carriedOut: "skacze",
      },
    ],
    defence: {
      kind: "dodge",
      chance: 30,
      against: ["strike", "kick"],
      stamina: { max: 30, cost: 30, regain: 30 },
    },
    defenceWords: "unika ciosu bronią i kopnięcia",
    // The loot a beaten wolf leaves, in pieces, in the order of its row (D-480).
    loot: [
      { item: "wolfHide", count: 1 },
      { item: "wolfFang", count: 1 },
      { item: "wolfCarcass", count: 1 },
    ],
  });
});

test("the bear has its icon, 66 health, two paw blows and a crush, and counterattacks with its stamina", () => {
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-1240 "The bear has 66 health and its moves are a paw blow of 7 and again a paw blow of 7, both ordinary, and a crush of 24, a strong blow; its defence is a counterattack of 15, and of its 100 stamina a defence costs 100 and 50 come back in a round."
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  const paw = {
    id: "paw",
    kind: "blow",
    damage: 7,
    frame: 0,
    announced: "szykuje się do ciosu łapą",
    carriedOut: "bije łapą",
  };
  assert.deepEqual(withoutPinnedWords(CREATURES.bear), {
    name: "niedźwiedź",
    nameWith: "niedźwiedziem",
    icon: "bear",
    revealedBy: { kind: "attacked", creature: "bear" },
    health: 66,
    strikeDamage: 24,
    moves: [
      paw,
      paw,
      {
        id: "crush",
        kind: "strongBlow",
        damage: 24,
        frame: 5,
        announced: "szykuje się do przygniecenia",
        carriedOut: "przygniata",
      },
    ],
    defence: {
      kind: "counterattack",
      damage: 15,
      against: ["strike", "kick"],
      strikesBackAt: ["strike"],
      stamina: { max: 100, cost: 100, regain: 50 },
    },
    defenceWords: "na cios bronią odpowiada ciosem",
    // The loot a beaten bear leaves: one fur (D-480) and its carcass.
    loot: [
      { item: "bearFur", count: 1 },
      { item: "bearCarcass", count: 1 },
    ],
  });
});

// Catches a counterattack listed for an action the creature does not defend against, which would
// never be given: the fight asks for a defence against the action first.
test("a creature strikes back only at actions it defends against", () => {
  for (const [id, { defence }] of Object.entries(CREATURES)) {
    if (defence?.kind !== "counterattack") continue;
    for (const action of defence.strikesBackAt)
      assert.ok(defence.against.includes(action), `${id}: ${action}`);
  }
});

test("the fox has its icon, 30 health, a bite and a strong bite, and no defence", () => {
  // decision: D-1240 "The fox has 30 health and its moves are a bite of 4, an ordinary blow, and a strong bite of 10, a strong blow; it has no defence."
  assert.deepEqual(withoutPinnedWords(CREATURES.fox), {
    name: "lis",
    nameWith: "lisem",
    icon: "fox",
    revealedBy: { kind: "attacked", creature: "fox" },
    health: 30,
    strikeDamage: 10,
    moves: [
      {
        id: "bite",
        kind: "blow",
        damage: 4,
        frame: 0,
        announced: "szykuje się do ukąszenia",
        carriedOut: "kąsa",
      },
      {
        id: "strongBite",
        kind: "strongBlow",
        damage: 10,
        frame: 0,
        announced: "szykuje się do mocnego ukąszenia",
        carriedOut: "mocno kąsa",
      },
    ],
    defenceWords: "się nie broni",
    loot: [],
  });
});

test("„Przeciwnik szykuje” picks an ordinary blow, a strong blow or „obronę”", () => {
  // decision: D-1242 "The condition „Przeciwnik szykuje” asks for the kind of the blow the creature announced in the round, an ordinary blow or a strong blow, or for „obronę”"
  assert.deepEqual(
    Object.entries(MOVE_KINDS).map(([kind, { label }]) => [kind, label]),
    [
      ["blow", "zwykły cios"],
      ["strongBlow", "mocny cios"],
      ["guard", "obronę"],
    ],
  );
});

test("„Podcięcie” and „Kontra” carry their ranks, prices, effects and descriptions", () => {
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Podcięcie” has one rank for 3 points, with which a creature that was preparing a defence at the announcement and was hit by „Kopnij” still deals the blow it announced and loses the next round, with no attack and no defence, while without it „Kopnij” throws nothing over; „Kontra” +2 damage to the creature at each successful „Odskocz”, prices 2, 2."
  const read = (id) => {
    const { skill, tier, name, description, costs, effect } = BRANCHES[id];
    return { skill, tier, name, description, costs, effect };
  };
  assert.deepEqual(read("legSweep"), {
    skill: "kicking",
    tier: 4,
    name: "Podcięcie",
    description:
      "Kopnięte stworzenie, które szykowało obronę, leży przez następną rundę",
    costs: [3],
    effect: { kind: "throwsOver", actions: ["kick"], amount: 1 },
  });
  assert.deepEqual(read("counter"), {
    skill: "dodging",
    tier: 1,
    name: "Kontra",
    description: "Każdy udany odskok bez tarczy w ręce rani stworzenie",
    costs: [2, 2],
    effect: { kind: "dodgeDamage", amount: 2 },
  });
});

// D-290: the group of each action and the group of each condition in the pick of the rule panel,
// written out in the order the pick shows them.
test("each action names its group and each condition its group in the pick", () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność — „Zjedz”; Walka — „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Opatrz”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”"
  // decision: D-290 "The pick of an action sets the actions in seven named groups"
  // decision: D-290 "„Rozpal latarenką — ognisko” stands right after both „Skrzesaj” in Ogień."
  // decision: D-290 "„Rozbierz — ognisko” stands last in Ogień, „Rzuć” right after „Uderz” in Walka, „Przywołaj” right after „Wyczuj” and „Wielka odnowa” right after „Odnów” in Czary, and the condition „Czas do możliwej napaści” last in Inne."
  // decision: D-290 "„Przeciwnik szykuje” stands right after „Zdrowie przeciwnika” in Inne."
  // decision: D-290 "„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren."
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika."
  assert.deepEqual(
    Object.entries(ACTIONS).map(([id, action]) => [id, action.group]),
    [
      ["explore", "move"],
      ["wander", "move"],
      ["walkTo", "move"],
      ["walkToCampfire", "move"],
      ["walkToFurnace", "move"],
      ["walkToWanderers", "move"],
      ["walkToCamp", "move"],
      ["gather", "gather"],
      ["patrol", "gather"],
      ["chip", "gather"],
      ["split", "gather"],
      ["drop", "gather"],
      ["craftCampfire", "fire"],
      ["lightCampfire", "fire"],
      ["lightItem", "fire"],
      ["flintCampfire", "fire"],
      ["flintItem", "fire"],
      ["lanternCampfire", "fire"],
      ["feedCampfire", "fire"],
      ["lightFurnace", "fire"],
      ["feedFurnace", "fire"],
      ["rekindleFurnace", "fire"],
      ["dismantleCampfire", "fire"],
      ["eat", "food"],
      ["cookDish", "food"],
      ["cookPot", "food"],
      ["dress", "food"],
      ["feed", "food"],
      ["strike", "combat"],
      ["throwWeapon", "combat"],
      ["kick", "combat"],
      ["dodge", "combat"],
      ["spark", "combat"],
      ["gust", "combat"],
      ["gale", "combat"],
      ["ember", "combat"],
      ["frost", "combat"],
      ["pressure", "combat"],
      ["tend", "combat"],
      ["equip", "combat"],
      ["craft", "crafting"],
      ["repair", "crafting"],
      ["sharpen", "crafting"],
      ["patch", "crafting"],
      ["reforge", "crafting"],
      ["wrap", "spells"],
      ["sense", "spells"],
      ["summon", "spells"],
      ["renew", "spells"],
      ["greatRenewal", "spells"],
      ["enchantFlame", "spells"],
      ["enchantEmber", "spells"],
      ["enchantFrost", "spells"],
      ["enchantWarmth", "spells"],
    ],
  );
  const written = {
    always: "other",
    temperatureBelow: "body",
    satietyBelow: "body",
    fedSatietyBelow: "body",
    healthBelow: "body",
    natureEnergyBelow: "body",
    staminaBelow: "body",
    itemBelow: "backpack",
    backpackRoomBelow: "backpack",
    hereBelow: "terrain",
    campfireLeftBelow: "terrain",
    awayFromCampfire: "terrain",
    furnaceLeftBelow: "terrain",
    awayFromFurnace: "terrain",
    campDistanceBelow: "terrain",
    farthestBelow: "terrain",
    inLand: "terrain",
    emptyPlace: "body",
    // D-290 places the condition „Działanie potrawy” right after „Miejsce wyposażenia” in Ciało.
    dishBelow: "body",
    opponentHealthBelow: "other",
    opponentPrepares: "other",
    attackPossibleWithin: "other",
  };
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(CONDITIONS).map(([id, def]) => [id, def.group]),
    ),
    written,
  );
  // D-290: „Czas do możliwej napaści” stands last in Inne.
  assert.deepEqual(
    Object.keys(CONDITIONS).filter((id) => CONDITIONS[id].group === "other"),
    [
      "always",
      "opponentHealthBelow",
      "opponentPrepares",
      "attackPossibleWithin",
    ],
  );
});

test("each condition carries its name, the words of its two directions and its group", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika."
  // decision: D-306 "Where a condition has two directions, „poniżej” and „co najmniej” or a pair of its own such as „jest” and „nie ma”, its pick holds the switch of the direction"
  // decision: D-306 "A condition freshly picked stands in the direction „poniżej” where it takes a number, save „Tu leży”, which stands in „mniej niż”, while „Ognisko tutaj” stands in „nie ma” and „Miejsce wyposażenia” in „puste”."
  // Each row: the name, the group and, where the condition has two directions, the word of the one
  // without `opposite`, the word of the one with it and the one a freshly picked condition stands in.
  const below = ["poniżej", "co najmniej", "plain"];
  const written = {
    always: ["Zawsze", "other"],
    temperatureBelow: ["Temperatura", "body", ...below],
    satietyBelow: ["Sytość", "body", ...below],
    fedSatietyBelow: ["Sytość podopiecznych", "body", ...below],
    healthBelow: ["Zdrowie", "body", ...below],
    natureEnergyBelow: ["Energia natury", "body", ...below],
    staminaBelow: ["Wytrzymałość", "body", ...below],
    emptyPlace: ["Miejsce wyposażenia", "body", "puste", "zajęte", "plain"],
    dishBelow: ["Działanie potrawy", "body", ...below],
    itemBelow: ["Zapas", "backpack", ...below],
    backpackRoomBelow: ["Wolne miejsca w plecaku", "backpack", ...below],
    hereBelow: ["Tu leży", "terrain", "mniej niż", "co najmniej", "plain"],
    campfireLeftBelow: ["Czas palenia ogniska", "terrain", ...below],
    awayFromCampfire: [
      "Ognisko tutaj",
      "terrain",
      "nie ma",
      "jest",
      "opposite",
    ],
    furnaceLeftBelow: ["Czas palenia pieca", "terrain", ...below],
    awayFromFurnace: ["Piec tutaj", "terrain", "nie ma", "jest", "opposite"],
    campDistanceBelow: ["Odległość od obozu", "terrain", ...below],
    farthestBelow: ["Najdalej w tej podróży", "terrain", ...below],
    inLand: ["Jestem w", "terrain"],
    opponentHealthBelow: ["Zdrowie przeciwnika", "other", ...below],
    opponentPrepares: ["Przeciwnik szykuje", "other"],
    attackPossibleWithin: ["Czas do możliwej napaści", "other", ...below],
  };
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(CONDITIONS).map(([id, def]) => {
        const words = def.directions
          ? [
              def.directions.plain,
              def.directions.opposite,
              def.directions.first,
            ]
          : [];
        return [id, [def.label, def.group, ...words]];
      }),
    ),
    written,
  );
});

// Breaks: a direction of a condition that suggests another action or group than the table the task gives,
// or one that suggests where the table gives nothing. The rows of „Zapas” are read item by item in
// tests/view/action-suggestion.test.mjs.
test("each condition suggests the action it writes or the group it opens in each direction, and nothing in the rest", () => {
  const written = {
    always: undefined,
    hereBelow: { plain: ["walkTo"], opposite: ["gather", "chip"] },
    temperatureBelow: { plain: "fire" },
    satietyBelow: { plain: "food" },
    // D-988: „Sytość podopiecznych” below a number opens „Żywność”, and „co najmniej” suggests nothing.
    fedSatietyBelow: { plain: "food" },
    natureEnergyBelow: { opposite: "spells" },
    staminaBelow: undefined,
    itemBelow: {
      plain: [
        "gather",
        "chip",
        ["dish", "food"],
        ["recipe", "crafting"],
        "combat",
      ],
      opposite: [
        ["food", "food"],
        ["fuel", "fire"],
        ["lightable", "fire"],
        ["fits", "combat"],
        "crafting",
      ],
    },
    backpackRoomBelow: { plain: "gather", opposite: "gather" },
    campfireLeftBelow: { plain: "fire" },
    healthBelow: { plain: "combat" },
    opponentHealthBelow: { plain: "combat", opposite: "combat" },
    opponentPrepares: { plain: "combat" },
    awayFromCampfire: { plain: "fire", opposite: "fire" },
    furnaceLeftBelow: { plain: "fire" },
    awayFromFurnace: { plain: "fire", opposite: "fire" },
    // D-988: „Odległość od obozu” opens „Ruch” in either direction, and „Jestem w” suggests nothing.
    campDistanceBelow: { plain: "move", opposite: "move" },
    farthestBelow: { plain: "move", opposite: "move" },
    inLand: undefined,
    emptyPlace: { plain: "combat" },
    // D-988: „Działanie potrawy” below a number opens „Żywność”, and „co najmniej” suggests nothing.
    dishBelow: { plain: "food" },
    attackPossibleWithin: { plain: "combat" },
  };
  const read = ({ writes = [], opens = [] }) => {
    const rows = opens.map(({ holds, group }) =>
      holds === undefined ? group : [holds, group],
    );
    const all = [...writes, ...rows];
    return writes.length === 0 && opens.length === 1 ? all[0] : all;
  };
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(CONDITIONS).map(([id, { suggests }]) => [
        id,
        suggests &&
          Object.fromEntries(
            Object.entries(suggests).map(([direction, given]) => [
              direction,
              read(given),
            ]),
          ),
      ]),
    ),
    written,
  );
});

test("conditions carry labels and the value range of hereBelow", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  assert.equal(CONDITIONS.always.label, "Zawsze");
  assert.deepEqual(withoutPinnedWords(CONDITIONS.hereBelow), {
    label: "Tu leży",
    directions: { plain: "mniej niż", opposite: "co najmniej", first: "plain" },
    group: "terrain",
    target: "resource",
    place: 3,
    revealedBy: { kind: "explored" },
    unit: "szt.",
    defaultValue: 1,
    min: 0,
    max: 50,
    step: 1,
  });
});

test("each condition that takes a number carries its unit, save „Wolne miejsca w plecaku”, and a condition that takes none carries no unit", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  const numberFields = ["defaultValue", "min", "max", "step"];
  for (const [id, condition] of Object.entries(CONDITIONS)) {
    if (numberFields.some((field) => field in condition)) {
      for (const field of numberFields) {
        assert.ok(
          field in condition,
          `${id} takes a number but lacks ${field}`,
        );
      }
      // Free places of the backpack are a bare count: „Wolne miejsca w plecaku poniżej 1”.
      if (id === "backpackRoomBelow") {
        assert.equal("unit" in condition, false, `${id} has a unit`);
        continue;
      }
      // decision: D-1578 "„Odległość od obozu” takes a number from 0 to 200 in steps of 1, with 10 at first and with no unit"
      // decision: D-1579 "In its numbers, its directions, its lack of a unit and its standing on no game map it is as „Odległość od obozu” (D-1578)."
      if (id === "campDistanceBelow" || id === "farthestBelow") {
        assert.equal("unit" in condition, false, `${id} has a unit`);
        assert.deepEqual(
          numberFields.map((field) => condition[field]),
          [10, 0, 200, 1],
          id,
        );
        continue;
      }
      assert.equal(
        typeof condition.unit,
        "string",
        `${id} takes a number without a unit`,
      );
      assert.notEqual(condition.unit, "", `${id} has an empty unit`);
    } else {
      assert.equal(
        "unit" in condition,
        false,
        `${id} has a unit but takes no number`,
      );
    }
  }
});

test("health conditions use the approved thresholds, „Zdrowie” revealed by the first gathered moss or attack and „Zdrowie przeciwnika” by an attack", () => {
  // decision: D-128 "An attack of any creature, which names no creature, is a kind of revealing event too."
  // decision: D-376 "„Zdrowie” and „Zdrowie przeciwnika” take the numbers D-151 gives"
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
  // decision: D-151 "The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie przeciwnika” compares its opponent’s current health points, with strict less-than comparison in the direction „poniżej” and from the number up in „co najmniej”; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-151 "„Zdrowie przeciwnika” takes numbers from 0 to 100 also where an opponent on a journey has more health than that (D-1162)."
  assert.deepEqual(withoutPinnedWords(CONDITIONS.healthBelow), {
    label: "Zdrowie",
    directions: { plain: "poniżej", opposite: "co najmniej", first: "plain" },
    group: "body",
    target: "none",
    place: 3,
    revealedBy: [{ kind: "gathered", item: "moss" }, { kind: "attackedByAny" }],
    unit: "pkt",
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
  });
  assert.deepEqual(withoutPinnedWords(CONDITIONS.opponentHealthBelow), {
    label: "Zdrowie przeciwnika",
    directions: { plain: "poniżej", opposite: "co najmniej", first: "plain" },
    group: "other",
    target: "none",
    place: 1,
    revealedBy: { kind: "attackedByAny" },
    unit: "pkt",
    defaultValue: 10,
    min: 0,
    max: 100,
    step: 1,
  });
});

test("Las has an ambient temperature of −1 degree in its map data", () => {
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-388 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C, and the ambient temperature stands in the game map's data"
  assert.equal(MAPS.forest.ambientTemperature, -1);
  for (const [id, map] of Object.entries(MAPS)) {
    assert.equal(typeof map.ambientTemperature, "number", id);
  }
});

test("a solving sentence that names the air of its map gives the ambient temperature of its data", () => {
  // decision: D-133 "The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”"
  const named = Object.values(MAPS).flatMap((map) => {
    const found = /otoczeniu (−?)(\d+) °C/.exec(map.solvingText);
    return found ? [[map, Number(`${found[1] ? "-" : ""}${found[2]}`)]] : [];
  });
  assert.ok(named.length > 0, "precondition: a sentence names the air");
  for (const [map, degrees] of named)
    assert.equal(degrees, map.ambientTemperature, map.name);
});

test("the body starts at its caps, with the rates and thresholds of D-387", () => {
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // decision: D-387 "A gathering lasts 10 game minutes and succeeds with the chance 0.7"
  // The cap of what worn clothing takes from the cooling is a number of the body's data (D-58)
  // and none of D-387.
  const numbers = { ...BALANCE.body };
  delete numbers.insulationCap;
  assert.deepEqual(numbers, {
    startTemperature: 37.0,
    startSatiety: 100,
    startHealth: 100,
    coolsBelow: 20,
    coolingPerDegreeBelow: 0.0004,
    coolingPerSquaredDegreeBelow: 0.00004,
    satietyLossPerMinute: 0.6,
    chilledBelow: 35.0,
    starvingBelow: 30,
    healthLossChilled: 0.35,
    healthLossStarving: 0.35,
    healthRegain: 0.05,
  });
  assert.equal(BALANCE.gatherChance, 0.7);
});

test("a new character's traits hold carrying capacity 15, apart from the archetype", () => {
  // decision: D-64 "The carrying capacity of a new character is 15 places"
  // decision: D-192 "A number that acts in one action only belongs to the tree of that action's character skill, never to a trait"
  assert.deepEqual(TRAITS, { carryingCapacity: 15 });
  for (const archetype of Object.values(ARCHETYPES)) {
    assert.ok(!("carryingCapacity" in archetype));
  }
});

// The minutes a stick adds as fuel and burns when lit, its warmth and the satiety of a berry are
// those of D-387.
test("the items are the eight resources, the rope, the club, the bandage, the catalog's items, the toporek, the flint, the hide carrier, the pickaxe, the whetstone, the breastplate and the iron pickaxe, with their words and their uses", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  // decision: D-456 "The data of each item name the place it fits."
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  assert.deepEqual(Object.keys(ITEMS), [
    "stick",
    "berry",
    "moss",
    "fiber",
    "stone",
    "rope",
    "club",
    "bandage",
    "driedBerry",
    "mushroom",
    "berrySoup",
    "mossBrew",
    "mushroomsWithBerries",
    "stew",
    "pemmican",
    "herbBroth",
    "firewood",
    "torch",
    "herb",
    "poultice",
    "wolfHide",
    "wolfFang",
    "bearFur",
    "wolfCarcass",
    "bearCarcass",
    "meat",
    "driedMeat",
    "stoneKnife",
    "spear",
    "fangKnife",
    "sword",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "leatherTunic",
    "furTunic",
    "hideShield",
    "breastplate",
    "stoneHatchet",
    "flint",
    "lantern",
    "ore",
    "pickaxe",
    "ironPickaxe",
    "whetstone",
    "hideCarrier",
  ]);
  // The blows of wear a weapon withstands are balance figures (D-145), read from its row by shape here;
  // the row holds them, and a change of the data alone changes them.
  const { blows: stickBlows, ...stickWeapon } = ITEMS.stick.weapon;
  const { blows: clubBlows, ...clubWeapon } = ITEMS.club.weapon;
  for (const blows of [stickBlows, clubBlows])
    assert.ok(Number.isInteger(blows) && blows >= 1, `blows ${blows}`);
  assert.deepEqual(
    withoutPinnedWords({ ...ITEMS.stick, weapon: stickWeapon }),
    {
      name: "patyk",
      plural: { few: "patyki", many: "patyków" },
      icon: "stick",
      revealedBy: { kind: "tileHolds", item: "stick" },
      keeping: "counted",
      fuel: { burnMinutes: 20 },
      lightable: { burnMinutes: 3, warmth: 0.15 },
      fits: "mainHand",
      weapon: { damage: 6 },
    },
  );
  assert.deepEqual(withoutPinnedWords(ITEMS.berry), {
    name: "jagoda",
    plural: { few: "jagody", many: "jagód" },
    icon: "berry",
    revealedBy: { kind: "tileHolds", item: "berry" },
    keeping: "counted",
    food: { satiety: 25, minutes: 5 },
  });
  assert.deepEqual(withoutPinnedWords(ITEMS.moss), {
    name: "mech",
    plural: { few: "mchy", many: "mchów" },
    icon: "moss",
    revealedBy: { kind: "tileHolds", item: "moss" },
    keeping: "counted",
  });
  assert.deepEqual(withoutPinnedWords(ITEMS.fiber), {
    name: "włókno",
    plural: { few: "włókna", many: "włókien" },
    icon: "fiber",
    revealedBy: { kind: "tileHolds", item: "fiber" },
    keeping: "counted",
  });
  assert.deepEqual(withoutPinnedWords(ITEMS.stone), {
    name: "kamień",
    plural: { few: "kamienie", many: "kamieni" },
    icon: "stone",
    revealedBy: { kind: "tileHolds", item: "stone" },
    keeping: "counted",
  });
  // The numbers of the rope's and the club's recipes are held by the tests of „Wytwórz”.
  const { recipe: ropeRecipe, ...ropeWords } = ITEMS.rope;
  assert.deepEqual(withoutPinnedWords(ropeWords), {
    name: "sznur",
    plural: { few: "sznury", many: "sznurów" },
    icon: "rope",
    revealedBy: { kind: "gathered", item: "fiber" },
    keeping: "counted",
  });
  assert.ok(ropeRecipe !== undefined, "the rope has a recipe");
  const { recipe: clubRecipe, drawn: clubDrawn, ...clubWords } = ITEMS.club;
  assert.deepEqual(withoutPinnedWords({ ...clubWords, weapon: clubWeapon }), {
    name: "tłuk",
    plural: { few: "tłuki", many: "tłuków" },
    icon: "club",
    revealedBy: { kind: "gathered", item: "stone" },
    keeping: "piece-by-piece",
    fits: "mainHand",
    weapon: { damage: 12 },
    enchantable: true,
    binding: true,
    repair: { uses: { item: "rope", count: 1 }, blows: 10 },
  });
  assert.ok(clubRecipe !== undefined, "the club has a recipe");
  assert.ok(clubDrawn !== undefined, "the club has the draws of its numbers");
  // The bandage's numbers of its recipe and its healing are balance figures, read from its row by
  // shape here; the row holds them, and a change of the data alone changes them.
  const { recipe, healing, ...words } = ITEMS.bandage;
  assert.deepEqual(withoutPinnedWords(words), {
    name: "opatrunek",
    plural: { few: "opatrunki", many: "opatrunków" },
    icon: "bandage",
    revealedBy: { kind: "gathered", item: "moss" },
    keeping: "counted",
    fits: "pocket",
  });
  assert.ok(recipe.uses.some((use) => use.item === "moss"));
  for (const use of recipe.uses)
    assert.ok(
      Number.isInteger(use.count) && use.count >= 1,
      `count ${use.count}`,
    );
  assert.ok(
    Number.isInteger(recipe.minutes) && recipe.minutes >= 1,
    `minutes ${recipe.minutes}`,
  );
  assert.ok(
    typeof healing.health === "number" && healing.health > 0,
    `health ${healing.health}`,
  );
});

// Catches an item set under another kind than the task's table gives it. A thing added later is not
// listed here; the type of a row asks a kind of it.
test("each item stands under its one kind", () => {
  // decision: D-1018 "Where an action or a condition of a rule takes a thing as its target and the pick shows more than eight things, the greyed ones counted, the pick sets them in named groups by kind"
  for (const [group, label, ids] of [
    [
      "food",
      "Jedzenie",
      "berry driedBerry mushroom berrySoup mossBrew mushroomsWithBerries driedMeat",
    ],
    ["healing", "Leczenie", "bandage poultice"],
    ["weapons", "Broń", "club stoneKnife spear fangKnife sword"],
    [
      "tools",
      "Narzędzia",
      "torch stoneHatchet flint lantern pickaxe whetstone",
    ],
    [
      "clothing",
      "Ubrania i osłony",
      "fiberCap fiberTunic fiberLeggings leatherTunic furTunic hideShield hideCarrier",
    ],
    [
      "materials",
      "Materiały i opał",
      "stick moss fiber stone rope firewood herb wolfHide wolfFang bearFur ore wolfCarcass bearCarcass meat",
    ],
  ]) {
    assert.equal(ITEM_GROUPS[group].label, label);
    for (const id of ids.split(" "))
      assert.equal(ITEMS[id].group, group, `${id} stands under ${label}`);
  }
  assert.deepEqual(Object.keys(ITEM_GROUPS), [
    "food",
    "healing",
    "weapons",
    "tools",
    "clothing",
    "materials",
  ]);
});

// Catches a carcass with another meat or number, one that does not take 5 places, meat that somebody
// can eat, dried meat with another price, and a making that hunger stops as it stops that of the
// dried berry.
test("the carcasses, the meat and the dried meat hold their data", () => {
  // decision: D-121 "A first beaten wolf or bear brings its carcass, meat and dried meat."
  // decision: D-1311 "There is one „mięso” and one „suszone mięso”, the same from a wolf and from a bear, and the carcass of a bear gives more pieces of meat than that of a wolf."
  // decision: D-1311 "How many each gives stands in the game's data (D-18), so that with no branch bought the meat fits in the places its carcass leaves (D-64)."
  // decision: D-1310 "No character eats raw meat, on a map or at the camp."
  // decision: D-1310 "Every character, whatever its archetype, dries it with „Wytwórz” into dried meat, as it dries berries, on a map and at the camp, and dried meat is simple food and no dish (D-1023)."
  const carcasses = [
    ["wolfCarcass", "wolf-carcass", "wolf", "tusza wilka", 3],
    ["bearCarcass", "bear-carcass", "bear", "tusza niedźwiedzia", 5],
  ];
  for (const [id, icon, creature, name, count] of carcasses) {
    const item = ITEMS[id];
    assert.equal(item.name, name);
    assert.equal(item.icon, icon);
    assert.equal(item.keeping, "counted");
    assert.equal(item.places, 5);
    assert.deepEqual(item.dressing, { item: "meat", count });
    assert.ok(item.dressing.count <= item.places, `${id} meat fits`);
    assert.deepEqual(item.revealedBy, { kind: "beaten", creature });
    assert.match(item.description, /„Wynieś”/);
    assert.equal(item.food, undefined);
  }
  const fromEither = [
    { kind: "beaten", creature: "wolf" },
    { kind: "beaten", creature: "bear" },
  ];
  const { meat, driedMeat, driedBerry } = ITEMS;
  assert.equal(meat.name, "mięso");
  assert.equal(meat.icon, "meat");
  assert.equal(meat.keeping, "counted");
  assert.deepEqual(meat.revealedBy, fromEither);
  for (const absent of ["food", "dish", "places", "dressing"])
    assert.equal(meat[absent], undefined, `meat ${absent}`);
  assert.equal(driedMeat.name, "suszone mięso");
  assert.equal(driedMeat.icon, "dried-meat");
  assert.equal(driedMeat.keeping, "counted");
  assert.deepEqual(driedMeat.revealedBy, fromEither);
  assert.deepEqual(driedMeat.food, { satiety: 50, minutes: 5 });
  assert.equal(driedMeat.dish, undefined);
  assert.deepEqual(driedMeat.recipe, {
    uses: [{ item: "meat", count: 1 }],
    minutes: 5,
    despiteHunger: true,
  });
  assert.equal(driedBerry.recipe.despiteHunger, undefined);
});

// Catches ore taken as a gathered material is, without the mark of extraction, and a mark with other
// numbers than the ones the material starts with.
test("the ore is a counted material that carries the mark of extraction with its numbers", () => {
  // decision: D-953 "It lasts 15 game minutes, hits with a chance of 70 in 100, drawn from a random generator of its own (D-22), and a hit brings one ore into the backpack."
  assert.deepEqual(withoutPinnedWords(ITEMS.ore), {
    name: "ruda",
    plural: { few: "rudy", many: "rud" },
    icon: "ore",
    revealedBy: { kind: "tileHolds", item: "ore" },
    keeping: "counted",
    extraction: {
      minutes: 15,
      chance: 0.7,
      uses: 10,
      splitPieces: 2,
      splitUsesLeft: 20,
    },
  });
});

// Catches a pickaxe or a whetstone made of other pieces or in other minutes, revealed by another event,
// and a whetstone with no name to stand after „użycie”.
test("the pickaxe and the whetstone are made from their pieces in their minutes and revealed by the first stone and the first ore", () => {
  // decision: D-953 "The pickaxe is a tool kept piece by piece (D-469), made of two stones, one stick and one rope in 40 game minutes, with 30 uses in the data, which chance, the level of its maker and „Wytrzymałe narzędzia” change as they change those of a hatchet."
  // decision: D-955 "The whetstone is the first thing made of ore: the craftsman makes it of two ores in 20 game minutes, which grows „Wytwarzanie narzędzi”, and it is kept piece by piece, lies in the backpack and fits no slot."
  assert.deepEqual(ITEMS.pickaxe.recipe, {
    uses: [
      { item: "stone", count: 2 },
      { item: "stick", count: 1 },
      { item: "rope", count: 1 },
    ],
    minutes: 40,
  });
  assert.deepEqual(ITEMS.whetstone.recipe, {
    uses: [{ item: "ore", count: 2 }],
    minutes: 20,
  });
  assert.deepEqual(ITEMS.pickaxe.revealedBy, {
    kind: "gathered",
    item: "stone",
  });
  assert.deepEqual(ITEMS.whetstone.revealedBy, {
    kind: "gathered",
    item: "ore",
  });
  assert.equal(ITEMS.whetstone.genitive, "osełki");
});

test("the fang's description says what the fang makes and what it binds, with no number and no origin", () => {
  // decision: D-487 "Each action, item, creature and condition of the game and the campfire hold in their own rows of the game's data a description, one short sentence of what the thing is and what it is for, which holds no number and no origin that another field of the data holds."
  assert.equal(
    ITEMS.wolfFang.description,
    "Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.",
  );
});

// The widths and the bonuses of the draw are balance figures, tuned by a change of data (D-472); the
// test holds that the data give a draw its whole meaning: an interval of whole numbers around the
// number of the kind that never reaches below 1, which a bonus moves up.
test("every kind kept piece by piece draws each number of its row from an interval of whole numbers around it, moved up by a whole bonus, and no counted item has a draw", () => {
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords"
  // decision: D-472 "The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data."
  const numbersOfKind = {
    weapon: ["damage", "blows"],
    clothing: ["insulation", "minutes"],
    shield: ["reduction", "blows"],
    armour: ["reduction", "insulation", "blows"],
    tool: ["shortening", "uses"],
  };
  for (const [id, item] of Object.entries(ITEMS)) {
    if (item.keeping === "counted") {
      assert.equal(Object.hasOwn(item, "drawn"), false, `${id} is counted`);
      continue;
    }
    const given = Object.keys(numbersOfKind).filter(
      (property) => item[property] !== undefined,
    );
    assert.equal(given.length, 1, `${id} gives the numbers of one kind`);
    // A tool that shortens no action gives no shortening (D-469), so its row names the uses alone.
    const names = numbersOfKind[given[0]].filter(
      (name) => name !== "shortening" || item.tool.shortening !== undefined,
    );
    assert.deepEqual(Object.keys(item[given[0]]), names, id);
    assert.deepEqual(Object.keys(item.drawn), names, id);
    for (const name of names) {
      // A fixed number is drawn by no chance, so it has no interval (D-472).
      if (item.drawn[name] === "fixed") {
        const fixed = item[given[0]][name];
        assert.ok(Number.isInteger(fixed) && fixed >= 1, `${id} ${name}`);
        continue;
      }
      const { width, bonus } = item.drawn[name];
      assert.ok(
        Number.isInteger(width) && width >= 0 && width % 2 === 0,
        `${id} ${name} width ${width}`,
      );
      assert.ok(
        Number.isInteger(bonus) && bonus >= 0,
        `${id} ${name} bonus ${bonus}`,
      );
      // The flint's minutes are 0 with no width and no bonus, as D-469 gives them.
      const centre = item[given[0]][name];
      assert.ok(
        centre - width / 2 >= 1 || (centre === 0 && width === 0 && bonus === 0),
        `${id} ${name}: the interval stays at 1 or above, or is the 0 of a flint`,
      );
    }
  }
});

// Catches a row of clothing, its width or its bonus, or a branch of insulation whose ranks can give a
// piece an insulation that the load of a saved game refuses, so that the game saves a game state it then
// discards whole.
test("every row of clothing draws its insulation within 0 to 100, the bonus of a maker's level and every rank of the warm weave included, 51 % at most for the fur tunic", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // The bonus of the level counts up to the fourth (D-472), three levels above the first, and the warm
  // weave has three ranks of 2 points (D-562): 40 + 2 + 3 + 6 for the fur tunic.
  const weave = BRANCHES.warmWeave;
  const raise = weave.costs.length * weave.effect.amount;
  assert.equal(raise, 6);
  const highest = {};
  const clothing = Object.entries(ITEMS).filter(([, item]) => item.clothing);
  assert.equal(clothing.length, 5, "precondition: the five pieces of clothing");
  for (const [id, item] of clothing) {
    const { width, bonus } = item.drawn.insulation;
    const low = item.clothing.insulation - width / 2;
    const high = item.clothing.insulation + width / 2 + 3 * bonus + raise;
    assert.ok(low >= 0 && high <= 100, `${id} draws from ${low} to ${high}`);
    highest[id] = high;
  }
  assert.equal(highest.furTunic, 51);
});

test("the clothing and the shield are rows of the data with their words, their reveals, their materials and the places they fit, with no binding and no repair", () => {
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood, the first gathered fibre the torch, the fibre cap, the fibre tunic and the fibre leggings"
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the wolf's skin and fang, the fang knife, the leather tunic and the hide shield, and the first beaten attack of a bear the bear's fur and the fur tunic"
  // decision: D-456 "The data of each item name the place it fits."
  // decision: D-469 "Clothing, shields and the tools — the hatchet, the flint, the pickaxe, the whetstone and the lantern — are kept piece by piece, as the club is, and loot, food, fuel, poultices and ore are counted."
  const fromFibre = { kind: "gathered", item: "fiber" };
  const fromWolf = { kind: "beaten", creature: "wolf" };
  const rows = {
    fiberCap: {
      words: ["czapka z włókna", "czapki z włókna", "czapek z włókna"],
      icon: "fiber-cap",
      revealedBy: fromFibre,
      materials: ["fiber"],
      fits: "head",
      numbers: "clothing",
    },
    fiberTunic: {
      words: ["kaftan z włókna", "kaftany z włókna", "kaftanów z włókna"],
      icon: "fiber-tunic",
      revealedBy: fromFibre,
      materials: ["fiber"],
      fits: "torso",
      numbers: "clothing",
    },
    fiberLeggings: {
      words: ["nogawice z włókna", "nogawice z włókna", "nogawic z włókna"],
      icon: "fiber-leggings",
      revealedBy: fromFibre,
      materials: ["fiber"],
      fits: "legs",
      numbers: "clothing",
    },
    leatherTunic: {
      words: ["kaftan ze skóry", "kaftany ze skóry", "kaftanów ze skóry"],
      icon: "leather-tunic",
      revealedBy: fromWolf,
      materials: ["wolfHide"],
      fits: "torso",
      numbers: "clothing",
    },
    furTunic: {
      words: ["kaftan z futra", "kaftany z futra", "kaftanów z futra"],
      icon: "fur-tunic",
      revealedBy: { kind: "beaten", creature: "bear" },
      materials: ["bearFur"],
      fits: "torso",
      numbers: "clothing",
    },
    hideShield: {
      words: ["tarcza ze skóry", "tarcze ze skóry", "tarcz ze skóry"],
      icon: "hide-shield",
      revealedBy: fromWolf,
      materials: ["stick", "wolfHide"],
      fits: "secondHand",
      numbers: "shield",
    },
  };
  for (const [id, row] of Object.entries(rows)) {
    const item = ITEMS[id];
    assert.deepEqual(
      [item.name, item.plural.few, item.plural.many],
      row.words,
      id,
    );
    assert.equal(item.icon, row.icon, id);
    assert.deepEqual(item.revealedBy, row.revealedBy, id);
    assert.deepEqual(
      item.recipe.uses.map((use) => use.item),
      row.materials,
      id,
    );
    assert.equal(item.fits, row.fits, id);
    assert.equal(item.keeping, "piece-by-piece", id);
    assert.ok(
      item[row.numbers],
      `${id} gives the numbers of its ${row.numbers}`,
    );
    for (const absent of ["weapon", "binding", "repair"])
      assert.equal(item[absent], undefined, `${id} ${absent}`);
  }
});

// The hide carrier, the item worn on „Plecy”: a counted item of the catalog, made and worn like the
// clothing, that raises the backpack's height by the places its row gives and does not wear (D-64,
// D-455, D-456, D-479, D-481). Its raise is read from the row, not pinned, since the balance tuning
// sets the number.
test("the hide carrier is a counted item of the catalog, named with no word „plecak”, fitting „Plecy” alone, made from 2 wolf's skins and 1 rope in 20 game minutes, and holding no wear", () => {
  // decision: D-455 "The item that raises the backpack's height (D-64) is named „nosidło ze skóry”, neither „plecak” nor a name that holds the word „plecak”, which names the container a character always has."
  // decision: D-456 "The data of the item that raises the backpack's height (D-64), the hide carrier, name the place „Plecy”, which no other item of the data fits."
  // decision: D-481 "The item worn on „Plecy” does not wear, and the raise it gives the backpack's height (D-64) is fixed, drawn at no making."
  // decision: D-479 "The making of the rope, the making of the item that raises the backpack's height (D-64) and the repair of a weapon with a rope grow one of those three skills, as the game's data give"
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const item = ITEMS.hideCarrier;
  assert.ok(item, "the item of the data");
  assert.deepEqual(
    [item.name, item.plural.few, item.plural.many],
    ["nosidło ze skóry", "nosidła ze skóry", "nosideł ze skóry"],
  );
  assert.equal(
    [item.name, item.plural.few, item.plural.many].some((word) =>
      word.includes("plecak"),
    ),
    false,
  );
  assert.deepEqual(item.revealedBy, { kind: "beaten", creature: "wolf" });
  assert.equal(item.keeping, "counted");
  assert.equal(item.fits, "back");
  assert.deepEqual(item.recipe, {
    uses: [
      { item: "wolfHide", count: 2 },
      { item: "rope", count: 1 },
    ],
    minutes: 20,
  });
  const raise = item.carries?.pieces;
  assert.ok(Number.isInteger(raise) && raise > 0, `the raise ${raise}`);
  for (const absent of [
    "weapon",
    "clothing",
    "shield",
    "tool",
    "serves",
    "drawn",
    "binding",
    "repair",
  ])
    assert.equal(item[absent], undefined, `hideCarrier ${absent}`);
});

test("the slots of the gear are nine, the ninth „Plecy” last after the pockets, and the item of „Plecy” is the last row of the items' data", () => {
  // decision: D-456 "The gear has nine slots, each holding one piece: „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, three pockets of the belt and „Plecy”, each slot being of one place, the three pockets of the place „Kieszeń”."
  // decision: D-456 "The data of the item that raises the backpack's height (D-64), the hide carrier, name the place „Plecy”, which no other item of the data fits."
  assert.deepEqual(Object.keys(GEAR_SLOTS), [
    "mainHand",
    "secondHand",
    "head",
    "torso",
    "legs",
    "pocket1",
    "pocket2",
    "pocket3",
    "back",
  ]);
  assert.equal(GEAR_SLOTS.back, "back");
  assert.equal(GEAR_PLACES.back.name, "Plecy");
  assert.equal(Object.keys(ITEMS).at(-1), "hideCarrier");
  // The action drop („Wyrzuć”, D-484) stands after the gatherings in the actions' data: „Obchód”,
  // „Odłup” and „Rozłup”, then drop.
  const actions = Object.keys(ACTIONS);
  const patrol = actions.indexOf("patrol");
  assert.deepEqual(actions.slice(patrol, patrol + 4), [
    "patrol",
    "chip",
    "split",
    "drop",
  ]);
});

test("the bandage is no resource and lies on no map", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  assert.equal("bandage" in RESOURCES, false);
  for (const [id, map] of Object.entries(MAPS))
    for (const entry of map.resources)
      assert.notEqual(entry.id, "bandage", `map ${id} lays the bandage`);
});

test("every recipe uses at least one piece of an item of the data, and every healing property is a positive number", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  for (const [id, item] of Object.entries(ITEMS)) {
    if (item.recipe !== undefined) {
      assert.ok(item.recipe.uses.length >= 1, `${id} recipe uses no piece`);
      for (const use of item.recipe.uses) {
        assert.ok(use.item in ITEMS, `${id} recipe uses ${use.item}`);
        assert.ok(
          Number.isInteger(use.count) && use.count >= 1,
          `${id} recipe count ${use.count}`,
        );
      }
      assert.ok(
        Number.isInteger(item.recipe.minutes) && item.recipe.minutes >= 1,
        `${id} recipe minutes ${item.recipe.minutes}`,
      );
    }
    if (item.healing !== undefined)
      assert.ok(
        typeof item.healing.health === "number" && item.healing.health > 0,
        `${id} healing ${item.healing.health}`,
      );
  }
});

// The sticks to craft and to light a campfire, its minutes of burning and its warmth are those of
// D-387.
test("the campfire holds its name, costs, burning minutes, warmth and icon", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  assert.deepEqual(withoutPinnedWords(CAMPFIRE), {
    id: "campfire",
    name: "ognisko",
    revealedBy: { kind: "gathered", item: "stick" },
    craft: { item: "stick", count: 6 },
    light: { item: "stick", count: 2 },
    burnMinutes: 60,
    emberMinutes: 60,
    warmth: 0.5,
    icon: "campfire",
    extinguished: {
      name: "ognisko wygasłe",
      icon: "campfire-extinguished",
    },
  });
});

test("every item of a resource takes its words from the resource, and every item of the campfire names an item of the data", () => {
  // The bandage, the rope, the club, the made items of the catalog, the loot of the beaten creatures, the
  // weapons, the clothing, the shield, the breastplate, the toporek and the iron pickaxe no map holds and the dishes are no resource, as no map holds them (D-444); the other items take their words from
  // their resource row.
  for (const [id, item] of Object.entries(ITEMS)) {
    if (
      [
        "bandage",
        "rope",
        "club",
        "driedBerry",
        "berrySoup",
        "mossBrew",
        "mushroomsWithBerries",
        "stew",
        "pemmican",
        "herbBroth",
        "firewood",
        "torch",
        "poultice",
        "wolfHide",
        "wolfFang",
        "bearFur",
        "wolfCarcass",
        "bearCarcass",
        "meat",
        "driedMeat",
        "stoneKnife",
        "spear",
        "fangKnife",
        "sword",
        "fiberCap",
        "fiberTunic",
        "fiberLeggings",
        "leatherTunic",
        "furTunic",
        "hideShield",
        "breastplate",
        "stoneHatchet",
        "flint",
        "lantern",
        "hideCarrier",
        "pickaxe",
        "ironPickaxe",
        "whetstone",
      ].includes(id)
    )
      continue;
    assert.ok(id in RESOURCES, `item ${id} is a resource of the data`);
    for (const word of [
      "name",
      "gender",
      "accusative",
      "instrumental",
      "plural",
      "icon",
    ])
      assert.deepEqual(item[word], RESOURCES[id][word], `${id} ${word}`);
  }
  for (const resource of MAPS.forest.resources) assert.ok(resource.id in ITEMS);
  assert.ok(CAMPFIRE.craft.item in ITEMS);
  assert.ok(CAMPFIRE.light.item in ITEMS);
});

// Catches an item with no gender or with the nominative left where a sentence needs another case; the
// forms are written out, as Polish grammar gives them for the name of the item.
test("every item carries the gender, the accusative and the instrumental of its name", () => {
  // decision: D-444 "Every item of the game has a row in the items' data, which holds its properties and its words — its name, the gender of its name (masculine, feminine, neuter or plural), the accusative and the instrumental of its name, the plural forms of its name, its icon and its description — and a resource is an item that some game map holds on its tiles: the resources' data hold one row for each such item, under the item's identifier, and none for an item no game map holds, such as the bandage."
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(ITEMS).map(([id, item]) => [
        id,
        [item.gender, item.accusative, item.instrumental],
      ]),
    ),
    {
      stick: ["masculine", "patyk", "patykiem"],
      berry: ["feminine", "jagodę", "jagodą"],
      moss: ["masculine", "mech", "mchem"],
      fiber: ["neuter", "włókno", "włóknem"],
      stone: ["masculine", "kamień", "kamieniem"],
      mushroom: ["masculine", "grzyba", "grzybem"],
      herb: ["neuter", "zioło", "ziołem"],
      rope: ["masculine", "sznur", "sznurem"],
      club: ["masculine", "tłuk", "tłukiem"],
      bandage: ["masculine", "opatrunek", "opatrunkiem"],
      driedBerry: ["feminine", "suszoną jagodę", "suszoną jagodą"],
      berrySoup: ["feminine", "zupę jagodową", "zupą jagodową"],
      mossBrew: ["masculine", "gorący wywar z mchu", "gorącym wywarem z mchu"],
      mushroomsWithBerries: [
        "plural",
        "grzyby z jagodami",
        "grzybami z jagodami",
      ],
      firewood: ["feminine", "szczapę", "szczapą"],
      torch: ["feminine", "pochodnię", "pochodnią"],
      stew: ["masculine", "gulasz", "gulaszem"],
      pemmican: ["masculine", "pemikan", "pemikanem"],
      herbBroth: ["feminine", "polewkę ziołową", "polewką ziołową"],
      poultice: ["masculine", "okład z ziół", "okładem z ziół"],
      wolfHide: ["feminine", "skórę wilka", "skórą wilka"],
      wolfFang: ["masculine", "kieł wilka", "kłem wilka"],
      bearFur: ["neuter", "futro niedźwiedzia", "futrem niedźwiedzia"],
      wolfCarcass: ["feminine", "tuszę wilka", "tuszą wilka"],
      bearCarcass: ["feminine", "tuszę niedźwiedzia", "tuszą niedźwiedzia"],
      meat: ["neuter", "mięso", "mięsem"],
      driedMeat: ["neuter", "suszone mięso", "suszonym mięsem"],
      stoneKnife: ["masculine", "kamienny nóż", "kamiennym nożem"],
      spear: ["feminine", "włócznię", "włócznią"],
      fangKnife: ["masculine", "nóż z kła", "nożem z kła"],
      sword: ["masculine", "miecz", "mieczem"],
      fiberCap: ["feminine", "czapkę z włókna", "czapką z włókna"],
      fiberTunic: ["masculine", "kaftan z włókna", "kaftanem z włókna"],
      fiberLeggings: ["plural", "nogawice z włókna", "nogawicami z włókna"],
      leatherTunic: ["masculine", "kaftan ze skóry", "kaftanem ze skóry"],
      furTunic: ["masculine", "kaftan z futra", "kaftanem z futra"],
      hideShield: ["feminine", "tarczę ze skóry", "tarczą ze skóry"],
      breastplate: ["masculine", "napierśnik", "napierśnikiem"],
      stoneHatchet: ["masculine", "toporek", "toporkiem"],
      flint: ["neuter", "krzesiwo", "krzesiwem"],
      lantern: ["feminine", "latarenkę", "latarenką"],
      hideCarrier: ["neuter", "nosidło ze skóry", "nosidłem ze skóry"],
      ore: ["feminine", "rudę", "rudą"],
      pickaxe: ["masculine", "kilof", "kilofem"],
      ironPickaxe: ["masculine", "żelazny kilof", "żelaznym kilofem"],
      whetstone: ["feminine", "osełkę", "osełką"],
    },
  );
});

// Catches a tool of the backpack laid with no name after „użycie”, so that the price of its use reads
// „1 użycie undefined”.
test("every tool taken from the backpack holds the name that stands after „użycie” in a price", () => {
  const tools = Object.values(ITEMS).filter(
    (item) => item.serves?.from === "backpack",
  );
  assert.ok(tools.length > 0, "the data hold such a tool");
  for (const item of tools) assert.equal(typeof item.genitive, "string");
});

// Catches an item given a place its slot list does not give it, one that loses its place, and a new item
// laid with a place.
test("each item of the data fits the one place D-456 gives it, and every other item fits no slot", () => {
  // decision: D-456 "The data of each item name the place it fits."
  // decision: D-456 "An item whose data name no place fits no slot."
  // decision: D-456 "The hatchet fits a pocket of the belt too"
  const placed = Object.entries(ITEMS).filter(
    ([, item]) => item.fits !== undefined,
  );
  assert.deepEqual(
    Object.fromEntries(placed.map(([id, item]) => [id, item.fits])),
    {
      stick: "mainHand",
      club: "mainHand",
      stoneKnife: "mainHand",
      spear: "mainHand",
      fangKnife: "mainHand",
      sword: "mainHand",
      bandage: "pocket",
      poultice: "pocket",
      fiberCap: "head",
      fiberTunic: "torso",
      leatherTunic: "torso",
      furTunic: "torso",
      fiberLeggings: "legs",
      hideShield: "secondHand",
      breastplate: "torso",
      stoneHatchet: "pocket",
      hideCarrier: "back",
      pickaxe: "mainHand",
      ironPickaxe: "mainHand",
    },
  );
});

// D-190: the resurrection has three uses, and one used use returns after four hours, 240 real
// minutes. Real minutes, not game minutes.
test("the resurrection holds 3 uses and one returns 240 real minutes after the clock started", () => {
  // decision: D-190 "The account has one resurrection, shared by all its characters, held as numbers of the account, no item of any backpack, equipment or chest: a number of uses and the span of real time after which one used use returns, both set in the balance data, 3 uses and 4 hours to start."
  assert.equal(BALANCE.resurrectionUses, 3);
  assert.equal(BALANCE.resurrectionRenewalRealMinutes, 240);
});

// D-18, D-239: one game minute of an earning loop is 60 real seconds, a whole number from 1 up so
// that every real moment of the loop clock stays a whole number of milliseconds; the speed control
// does not reach it.
test("an earning loop goes one game minute in 60 real seconds, a whole number of seconds", () => {
  // decision: D-239 "An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded"
  assert.ok(
    Number.isInteger(BALANCE.loopMinuteRealSeconds) &&
      BALANCE.loopMinuteRealSeconds >= 1,
  );
  assert.equal(BALANCE.loopMinuteRealSeconds, 60);
});

test("the archetype and the pace are in data", () => {
  // decision: D-21 "A map run the player starts passes at one game minute per real second times the pace the player picks of 1×, 2×, 4×, 8× and 16×"
  assert.equal(ARCHETYPES.elementalMage.name, "Mag żywiołów");
  assert.equal(BALANCE.gameMinutesPerRealSecond, 1);
  // D-21: the paces 1×, 2×, 4×, 8× and 16×.
  assert.deepEqual(BALANCE.paces, [1, 2, 4, 8, 16]);
  assert.equal(BALANCE.waitMinutes, 1);
  assert.equal(INITIAL_SEED, 1);
});

// The expectations below come from D-118, D-120, D-121 and D-195.

test("the character skills grow the listed pairs of verb and target, and the walks stand in none", () => {
  // decision: D-560 "Both grow „Krzesanie ognia”, the fourth character skill of the craftsman, which has a tree of its own."
  // decision: D-63 "A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk: the actions „Zapal — ognisko” and „Zapal — {rzecz}”, whose targets are the things to light of the game's data"
  // decision: D-120 "An action that no character skill grows, such as a move onto a neighbouring tile"
  // decision: D-150 "„Uderz — {rzecz}”, with every target, grows „Walka bronią jednoręczną”, „Kopnij” grows „Kopanie”, and „Odskocz” grows „Unik przed ciosem”, all present among the elemental mage’s predispositions"
  // decision: D-479 "The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds"
  // decision: D-479 "A skill that grows by an action whatever its target, as „Rzucanie czaru Płomyk” does by a lighting and „Zbieranie małych przedmiotów” by a gathering, grows by it with every item."
  // D-120: the character skills and the action pairs each one grows.
  assert.deepEqual(
    Object.values(SKILLS).map((skill) => [skill.name, skill.grownBy]),
    [
      ["Eksploracja", [{ action: "explore" }]],
      [
        "Zbieranie małych przedmiotów",
        [{ action: "gather" }, { action: "patrol" }],
      ],
      [
        "Wytwarzanie ogniska",
        [
          { action: "craftCampfire" },
          { action: "feedCampfire" },
          { action: "dismantleCampfire" },
          { action: "lanternCampfire" },
          { action: "craft", item: "firewood" },
          { action: "craft", item: "torch" },
        ],
      ],
      [
        "Jedzenie",
        [
          { action: "eat" },
          { action: "craft", item: "driedBerry" },
          // decision: D-479 "The making of simple food, dried meat included, grows „Jedzenie”, which the archetypes share."
          { action: "craft", item: "driedMeat" },
          { action: "feed" },
        ],
      ],
      [
        "Walka bronią jednoręczną",
        [{ action: "strike" }, { action: "throwWeapon" }],
      ],
      ["Kopanie", [{ action: "kick" }]],
      ["Unik przed ciosem", [{ action: "dodge" }]],
      [
        "Opatrywanie małych ran",
        [
          { action: "craft", item: "bandage" },
          { action: "tend", item: "bandage" },
          { action: "craft", item: "poultice" },
          { action: "tend", item: "poultice" },
          { action: "pressure" },
        ],
      ],
      [
        "Wytwarzanie broni",
        [
          { action: "craft", item: "club" },
          { action: "repair", item: "club" },
          { action: "craft", item: "stoneKnife" },
          { action: "craft", item: "spear" },
          { action: "craft", item: "fangKnife" },
          { action: "repair", item: "spear" },
        ],
      ],
      [
        "Wytwarzanie narzędzi",
        [
          { action: "craft", item: "rope" },
          { action: "craft", item: "stoneHatchet" },
          { action: "sharpen", item: "stoneHatchet" },
          { action: "sharpen", item: "pickaxe" },
          { action: "sharpen", item: "ironPickaxe" },
          { action: "craft", item: "flint" },
          { action: "craft", item: "hideCarrier" },
          { action: "craft", item: "pickaxe" },
          { action: "craft", item: "whetstone" },
        ],
      ],
      [
        "Wytwarzanie ubrań",
        [
          { action: "craft", item: "fiberCap" },
          { action: "craft", item: "fiberTunic" },
          { action: "craft", item: "fiberLeggings" },
          { action: "craft", item: "leatherTunic" },
          { action: "craft", item: "furTunic" },
          { action: "craft", item: "hideShield" },
          { action: "patch", item: "fiberCap" },
          { action: "patch", item: "fiberTunic" },
          { action: "patch", item: "fiberLeggings" },
          { action: "patch", item: "leatherTunic" },
          { action: "patch", item: "furTunic" },
        ],
      ],
      [
        "Krzesanie ognia",
        [{ action: "flintCampfire" }, { action: "flintItem" }],
      ],
      ["Wydobycie", [{ action: "chip" }, { action: "split" }]],
      // decision: D-479 "The making of the iron pickaxe and of the breastplate (D-1021) grows that skill alone too."
      [
        "Praca przy piecu",
        [
          { action: "lightFurnace" },
          { action: "feedFurnace" },
          { action: "craft", item: "sword" },
          { action: "craft", item: "ironPickaxe" },
          { action: "craft", item: "breastplate" },
          { action: "rekindleFurnace" },
          { action: "reforge", item: "sword" },
          { action: "reforge", item: "ironPickaxe" },
          { action: "reforge", item: "breastplate" },
        ],
      ],
      [
        "Rzucanie czaru Płomyk",
        [
          { action: "lightCampfire" },
          { action: "lightItem" },
          { action: "craft", item: "lantern" },
        ],
      ],
      ["Rzucanie czaru Otulina", [{ action: "wrap" }]],
      ["Rzucanie czaru Iskra", [{ action: "spark" }]],
      ["Rzucanie czaru Podmuch", [{ action: "gust" }, { action: "gale" }]],
      ["Rzucanie czaru Wyczucie", [{ action: "sense" }, { action: "summon" }]],
      [
        "Rzucanie czaru Odnowa",
        [{ action: "renew" }, { action: "greatRenewal" }],
      ],
      ["Rzucanie czaru Żar", [{ action: "ember" }]],
      ["Rzucanie czaru Szron", [{ action: "frost" }]],
      [
        "Zaklinanie przedmiotów",
        [
          { action: "enchantFlame" },
          { action: "enchantEmber" },
          { action: "enchantFrost" },
          { action: "enchantWarmth" },
        ],
      ],
      ["Gotowanie", [{ action: "cookDish" }, { action: "cookPot" }]],
      ["Oprawianie", [{ action: "dress" }]],
    ],
  );
  // A verb with several targets may be grown by several skills, each by its own pair (D-120).
  const pairs = Object.values(SKILLS).flatMap((skill) =>
    skill.grownBy.map((pair) => `${pair.action} ${pair.item ?? "*"}`),
  );
  assert.equal(new Set(pairs).size, pairs.length, "a pair in two skills");
  const grown = Object.values(SKILLS).flatMap((skill) =>
    skill.grownBy.map((pair) => pair.action),
  );
  const free = Object.keys(ACTIONS).filter((id) => !grown.includes(id));
  assert.deepEqual(free, [
    "wander",
    "walkTo",
    "walkToCampfire",
    "walkToFurnace",
    "walkToWanderers",
    "walkToCamp",
    "drop",
    "equip",
  ]);
});

// Catches a change of the blows the repair of the club gives back that leaves the sentence of the
// branch „Naprawa”, written by hand, stating the old number.
test("the sentence of the branch „Naprawa” states the blows of wear the repair of the club gives back", () => {
  const stated = BRANCHES.repair.description.match(/\d+/g)?.map(Number);
  assert.deepEqual(stated, [ITEMS.club.repair.blows]);
});

// Catches a change of the uses a sharpening gives back that leaves the sentence of the branch
// „Ostrzenie”, written by hand, stating the old numbers, and a sentence that leaves out a tool or the
// whetstone.
test("the sentence of the branch „Ostrzenie” states the uses a sharpening gives back to each tool and names the whetstone", () => {
  const { description } = BRANCHES.sharpening;
  assert.deepEqual(description.match(/\d+/g)?.map(Number), [
    ITEMS.stoneHatchet.sharpen.wear,
    ITEMS.pickaxe.sharpen.wear,
  ]);
  for (const word of ["toporka", "kilofa", "osełki"])
    assert.ok(description.includes(word), word);
  for (const word of ["toporek", "kilof", "osełką"])
    assert.ok(ACTIONS.sharpen.description.includes(word), word);
});

// Catches a tree added to the data between the trees of another group, or one no archetype holds.
test("the trees stand in four groups read from the archetypes: the shared, the craftsman's alone, the mage's alone and the cook's alone", () => {
  // decision: D-479 "The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage."
  const mage = ARCHETYPES.elementalMage.predispositions;
  const craftsman = ARCHETYPES.craftsman.predispositions;
  const cook = ARCHETYPES.cook.predispositions;
  const groupOf = (id) => {
    assert.ok(
      mage.includes(id) || craftsman.includes(id) || cook.includes(id),
      `${id}: held by no archetype`,
    );
    if (mage.includes(id) && craftsman.includes(id)) return 0;
    if (craftsman.includes(id)) return 1;
    if (mage.includes(id)) return 2;
    return 3;
  };
  const groups = Object.keys(SKILLS).map(groupOf);
  assert.deepEqual(
    groups,
    [...groups].sort((a, b) => a - b),
    Object.keys(SKILLS).join(" "),
  );
  assert.deepEqual(
    Object.keys(SKILLS).filter((id) => groupOf(id) === 1),
    [
      "weaponCrafting",
      "toolCrafting",
      "clothingCrafting",
      "fireStriking",
      "extraction",
      "furnaceWork",
    ],
  );
  // The cook's alone, „Gotowanie” (D-1026) and „Oprawianie” (D-1312), at the end of the data.
  assert.deepEqual(
    Object.keys(SKILLS).filter((id) => groupOf(id) === 3),
    ["cooking", "dressing"],
  );
});

test("the elemental mage holds the shared trees and the eight spell trees", () => {
  // decision: D-150 "„Żar” grows „Rzucanie czaru Żar” and „Szron” grows „Rzucanie czaru Szron”, both trees standing among the elemental mage’s predispositions."
  // decision: D-150 "„Ucisk — {rzecz}” grows „Opatrywanie małych ran”, which stands among the elemental mage’s predispositions too."
  assert.deepEqual([...ARCHETYPES.elementalMage.predispositions].sort(), [
    "campfireCrafting",
    "dodging",
    "eating",
    "emberSpell",
    "enchanting",
    "exploration",
    "flameSpell",
    "frostSpell",
    "gustSpell",
    "kicking",
    "oneHandedCombat",
    "renewSpell",
    "senseSpell",
    "smallItemGathering",
    "sparkSpell",
    "tending",
    "wrapSpell",
  ]);
  assert.equal(Object.keys(SKILLS).length, 25);
});

test("the three trees of making give a level at the practice D-495 sets", () => {
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  assert.deepEqual(
    [
      SKILLS.weaponCrafting.thresholds,
      SKILLS.toolCrafting.thresholds,
      SKILLS.clothingCrafting.thresholds,
    ],
    [
      [3, 8, 15, 25, 40, 60, 85, 115],
      [5, 12, 22, 35, 55, 80, 110, 145, 185],
      [3, 8, 15, 25, 40, 60, 85, 115, 150, 190],
    ],
  );
});

// Catches a threshold, a price, a level or an effect of the tree „Wydobycie” that differs from the one
// set for it, and a tree whose ranks cost other than 14 points.
test("„Wydobycie” gives a level at each of nine amounts of practice, and its five branches cost 14 points", () => {
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  // decision: D-496 "„Wydobycie” holds „Pewny cios” 1, „Szybki cios” 1, „Lekka ręka” 3, „Rozłupanie” 4 and „Bogata żyła” 6, in the same data."
  // decision: D-954 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.equal(SKILLS.extraction.name, "Wydobycie");
  assert.deepEqual(
    SKILLS.extraction.thresholds,
    [4, 10, 20, 32, 50, 72, 100, 132, 170],
  );
  const tree = Object.values(BRANCHES).filter(
    (branch) => branch.skill === "extraction",
  );
  assert.deepEqual(
    tree.map((branch) => [
      branch.name,
      branch.tier,
      branch.costs,
      branch.effect,
    ]),
    [
      ["Pewny cios", 1, [1, 1, 2], { kind: "extractionChance", amount: 0.05 }],
      [
        "Szybki cios",
        1,
        [1, 1],
        { kind: "duration", actions: ["chip", "split"], amount: 2 },
      ],
      ["Lekka ręka", 3, [1, 2], { kind: "extractionUses", amount: 2 }],
      ["Rozłupanie", 4, [2], { kind: "action", action: "split" }],
      ["Bogata żyła", 6, [3], { kind: "extractionAmount", amount: 1 }],
    ],
  );
  assert.equal(
    tree.flatMap((branch) => branch.costs).reduce((a, b) => a + b),
    14,
  );
});

// Catches a preview of the next rank that does not count from the values of extraction, in the units
// the screen Postać writes, and one given to „Rozłupanie”, which shows its price alone.
test("the branches of „Wydobycie” preview their end values, and „Rozłupanie” none", () => {
  // decision: D-954 "Each rank of a branch gives the effect below"
  assert.deepEqual(
    Object.values(BRANCHES)
      .filter((branch) => branch.skill === "extraction")
      .map((branch) => branch.preview),
    [
      { base: 70, step: 5, unit: "%" },
      { base: 15, step: -2, unit: "min", minimum: 1 },
      {
        base: 10,
        step: -2,
        unit: { one: "użycie", few: "użycia", many: "użyć" },
      },
      undefined,
      { base: 1, step: 1, unit: "szt." },
    ],
  );
});

// Each maker holds every rank of its trees. The numbers are those of D-562, and a piece of another kind
// gets nothing from them.
test("the branches of making raise the numbers of the pieces of their own tree at the ranks bought", () => {
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below"
  // decision: D-562 "Each rank of a branch of „Wytwarzanie narzędzi” gives"
  // decision: D-562 "Each rank of a branch of „Wytwarzanie ubrań” gives"
  const maker = {
    weaponCrafting: { practice: 0, ranks: { keenEdge: 1 } },
    toolCrafting: {
      practice: 0,
      ranks: { sturdyTools: 3, sharperTools: 2 },
    },
    clothingCrafting: {
      practice: 0,
      ranks: { warmWeave: 3, durableSeams: 2, strongShield: 1 },
    },
  };
  const cases = [
    // [kind, number, expected]
    ["club", "damage", 2],
    ["club", "blows", 0],
    ["stoneHatchet", "uses", 15],
    ["stoneHatchet", "shortening", 2],
    ["furTunic", "insulation", 6],
    ["furTunic", "minutes", 240],
    ["hideShield", "blows", 5],
    ["hideShield", "reduction", 0],
  ];
  for (const [kind, name, expected] of cases) {
    assert.equal(
      pieceNumberBonusOf(maker, kind, name),
      expected,
      `${kind} ${name}`,
    );
  }
});

test("the nimble hands of each tree of making shorten the making of the things of that tree alone", () => {
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  const cases = [
    // [tree, branch, item made, minutes of its making at two ranks]
    ["weaponCrafting", "weaponNimbleHands", "club", 11],
    ["toolCrafting", "toolNimbleHands", "rope", 6],
    ["clothingCrafting", "clothingNimbleHands", "furTunic", 21],
  ];
  for (const [skill, branch, item, minutes] of cases) {
    const maker = { [skill]: { practice: 0, ranks: { [branch]: 2 } } };
    const recipe = ITEMS[item].recipe.minutes;
    assert.equal(actionMinutes(recipe, "craft", maker, item), minutes, item);
    for (const [, , other] of cases)
      if (other !== item)
        assert.equal(
          actionMinutes(ITEMS[other].recipe.minutes, "craft", maker, other),
          ITEMS[other].recipe.minutes,
          `${branch} leaves ${other}`,
        );
  }
});

test("the tree of Eksploracja, whose first action is held from the start, is revealed by the first finished exploration, and no other tree has an event of its own", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // D-195: every other tree enters with the first action it grows.
  assert.deepEqual(SKILLS.exploration.revealedBy, { kind: "explored" });
  assert.deepEqual(
    Object.keys(SKILLS).filter((id) => "revealedBy" in SKILLS[id]),
    ["exploration"],
  );
});

/** The rows of D-121, by the revealing event: what each reveals. */
const ROWS = [
  {
    // D-1093: the first game minute on a map with those fed brings „Idź — podopieczni”, „Nakarm” and „Sytość podopiecznych”.
    event: { kind: "fedEntered" },
    actions: ["walkToWanderers", "feed"],
    conditions: ["fedSatietyBelow"],
    items: [],
  },
  {
    // The dish comes into the Understanding with its given recipe, as its row in the items' data says.
    event: { kind: "recipeGiven", item: "mushroomsWithBerries" },
    actions: [],
    conditions: [],
    items: ["mushroomsWithBerries"],
  },
  {
    event: { kind: "recipeGiven", item: "pemmican" },
    actions: [],
    conditions: [],
    items: ["pemmican"],
  },
  {
    event: { kind: "recipeGiven", item: "herbBroth" },
    actions: [],
    conditions: [],
    items: ["herbBroth"],
  },
  {
    event: { kind: "chilled" },
    actions: ["wander", "wrap"],
    conditions: ["temperatureBelow"],
    items: [],
  },
  {
    // An item enters with the revealed tile that holds it.
    event: { kind: "explored" },
    actions: ["walkTo", "gather", "sense"],
    conditions: ["hereBelow", "itemBelow"],
    items: [],
  },
  {
    event: { kind: "gathered", item: "stick" },
    actions: ["craftCampfire", "lightCampfire", "lightItem"],
    conditions: [],
    items: ["firewood"],
    campfire: true,
  },
  {
    event: { kind: "campfireCrafted" },
    actions: ["walkToCampfire"],
    conditions: ["campfireLeftBelow", "awayFromCampfire"],
    items: [],
  },
  {
    // D-121: the first finished „Zapal” brings the condition on nature energy; a finished lighting of
    // either kind brings „Zasil” (the row below).
    event: { kind: "lit" },
    actions: [],
    conditions: ["natureEnergyBelow"],
    items: [],
  },
  {
    // D-121: the first finished „Skrzesaj”, of a campfire or of a thing, brings „Zasil” alone; a
    // finished „Zapal” brings it too, as a fire started in either way.
    event: { kind: "kindled" },
    actions: ["feedCampfire"],
    conditions: [],
    items: [],
  },
  {
    event: { kind: "gathered", item: "berry" },
    actions: ["eat"],
    conditions: ["satietyBelow"],
    items: ["driedBerry"],
  },
  {
    // D-121: the first gathered moss brings the bandage and „Zdrowie”; „Wytwórz” comes with the first
    // piece of any item a recipe uses, not with the moss alone.
    event: { kind: "gathered", item: "moss" },
    actions: [],
    conditions: ["healthBelow"],
    items: ["bandage"],
  },
  {
    // D-121: „Wytwórz” comes with the first piece of an item some recipe uses that enters the backpack.
    event: { kind: "ingredientCollected" },
    actions: ["craft"],
    conditions: [],
    items: [],
  },
  {
    // D-121: the first gathered fibre brings the rope, the torch and the three fibre garments.
    event: { kind: "gathered", item: "fiber" },
    actions: [],
    conditions: [],
    items: ["rope", "torch", "fiberCap", "fiberTunic", "fiberLeggings"],
  },
  {
    // D-121: the first gathered herb brings the poultice.
    event: { kind: "gathered", item: "herb" },
    actions: [],
    conditions: [],
    items: ["poultice"],
  },
  {
    // D-121: the first gathered stone brings the club.
    event: { kind: "gathered", item: "stone" },
    actions: [],
    conditions: [],
    items: ["club", "stoneKnife", "spear", "stoneHatchet", "flint", "pickaxe"],
  },
  {
    // D-955: the first gathered ore brings the whetstone.
    event: { kind: "gathered", item: "ore" },
    actions: [],
    conditions: [],
    items: ["whetstone"],
  },
  {
    // D-998: the first game minute on a map with a furnace brings the way to it, its lighting and its
    // two conditions.
    event: { kind: "furnaceEntered" },
    actions: ["walkToFurnace", "lightFurnace"],
    conditions: ["furnaceLeftBelow", "awayFromFurnace"],
    items: [],
  },
  {
    // The first lighting of a furnace brings „Dołóż do pieca” and the three things made at it.
    // „Rozdmuchaj — piec” and „Przekuj” come with their tree, not with this event (D-998).
    event: { kind: "furnaceLit" },
    actions: ["feedFurnace"],
    conditions: [],
    items: ["sword", "breastplate", "ironPickaxe"],
  },
  {
    // D-121: the first piece of the bandage crafted brings „Opatrz”.
    event: { kind: "crafted", item: "bandage" },
    actions: ["tend"],
    conditions: [],
    items: [],
  },
  {
    // The first attack of any creature reveals the combat health conditions, the condition on an empty
    // place and the action that puts a piece on the gear (D-143, D-458, D-459).
    event: { kind: "attackedByAny" },
    actions: ["strike", "kick", "dodge", "spark", "gust", "equip"],
    conditions: [
      "staminaBelow",
      "healthBelow",
      "opponentHealthBelow",
      "opponentPrepares",
      "emptyPlace",
    ],
    items: [],
  },
  {
    // D-121: the first attack of the bear brings „Żar” and „Szron”, beside the set of combat.
    event: { kind: "attacked", creature: "bear" },
    actions: ["ember", "frost"],
    conditions: [],
    items: [],
  },
  {
    event: { kind: "beaten", creature: "wolf" },
    actions: [],
    conditions: [],
    items: [
      "wolfHide",
      "wolfFang",
      "wolfCarcass",
      "meat",
      "driedMeat",
      "fangKnife",
      "leatherTunic",
      "hideShield",
      "hideCarrier",
    ],
  },
  {
    event: { kind: "beaten", creature: "bear" },
    actions: [],
    conditions: [],
    items: ["bearFur", "bearCarcass", "meat", "driedMeat", "furTunic"],
  },
  {
    // D-998: the actions of the branches of the tree of the furnace come with the tree.
    event: { kind: "treeDiscovered", skill: "furnaceWork" },
    actions: ["rekindleFurnace", "reforge"],
    conditions: [],
    items: [],
  },
  {
    // D-195: the action is discovered with its tree.
    event: { kind: "treeDiscovered", skill: "smallItemGathering" },
    actions: ["patrol"],
    conditions: [],
    items: [],
  },
  {
    // D-195: „Ucisk”, which a branch of the tree of tending opens, is discovered with its tree.
    event: { kind: "treeDiscovered", skill: "tending" },
    actions: ["pressure"],
    conditions: [],
    items: [],
  },
  {
    // D-121, D-195: „Napraw”, which a branch of the tree of weapons opens, is discovered with its tree.
    event: { kind: "treeDiscovered", skill: "weaponCrafting" },
    actions: ["repair"],
    conditions: [],
    items: [],
  },
  {
    // D-150: „Zawierucha” is discovered with the tree of „Podmuch”, the tree whose branch opens it.
    event: { kind: "treeDiscovered", skill: "gustSpell" },
    actions: ["gale"],
    conditions: [],
    items: [],
  },
  {
    // D-772: the branch „Rozbiórka” opens „Rozbierz — ognisko”, which its tree reveals with it.
    event: { kind: "treeDiscovered", skill: "campfireCrafting" },
    actions: ["dismantleCampfire"],
    conditions: [],
    items: [],
  },
  {
    // D-772: the branch „Rzut bronią” of this tree opens „Rzuć — {broń}”, which the tree reveals with it.
    event: { kind: "treeDiscovered", skill: "oneHandedCombat" },
    actions: ["throwWeapon"],
    conditions: [],
    items: [],
  },
  {
    // D-772: the branch „Czujność” opens the condition „Czas do możliwej napaści”, revealed with its tree.
    event: { kind: "treeDiscovered", skill: "dodging" },
    actions: [],
    conditions: ["attackPossibleWithin"],
    items: [],
  },
  {
    // D-772: the branch „Przywołanie” opens „Przywołaj — {jedzenie}”, which its tree reveals with it.
    event: { kind: "treeDiscovered", skill: "senseSpell" },
    actions: ["summon"],
    conditions: [],
    items: [],
  },
  {
    // D-772: the branch „Wielka odnowa” opens the spell of the same name, revealed with its tree.
    event: { kind: "treeDiscovered", skill: "renewSpell" },
    actions: ["greatRenewal"],
    conditions: [],
    items: [],
  },
  {
    // D-1110: the meeting of the craftsman brings the flint, „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”.
    event: { kind: "met", archetype: "craftsman" },
    actions: ["flintCampfire", "flintItem"],
    conditions: [],
    items: ["flint"],
  },
  {
    // D-195: „Naostrz”, which a branch of the tree of tools opens, is discovered with its tree.
    event: { kind: "treeDiscovered", skill: "toolCrafting" },
    actions: ["sharpen"],
    conditions: [],
    items: [],
  },
  {
    // D-195: „Załataj”, which a branch of the tree of clothing opens, is discovered with its tree.
    event: { kind: "treeDiscovered", skill: "clothingCrafting" },
    actions: ["patch"],
    conditions: [],
    items: [],
  },
  {
    // D-121: the first club crafted brings „Odnów”.
    event: { kind: "crafted", item: "club" },
    actions: ["renew"],
    conditions: [],
    items: [],
  },
  {
    // D-121: the first piece crafted of a weapon that can be enchanted brings „Zaklnij płomykiem”.
    event: { kind: "craftedAny", property: "enchantable" },
    actions: ["enchantFlame"],
    conditions: [],
    items: [],
  },
  {
    // D-121: the first piece of clothing crafted brings „Zaklnij ciepłem”.
    event: { kind: "craftedAny", property: "clothing" },
    actions: ["enchantWarmth"],
    conditions: [],
    items: [],
  },
  {
    // D-121: whichever of the two comes first brings the tree „Zaklinanie przedmiotów”, with it „Zaklnij żarem” and „Zaklnij szronem”.
    event: { kind: "treeDiscovered", skill: "enchanting" },
    actions: ["enchantEmber", "enchantFrost"],
    conditions: [],
    items: [],
  },
  {
    // D-121: the first game minute in which the backpack is full brings „Wyrzuć” and
    // „Wolne miejsca w plecaku”.
    event: { kind: "backpackFull" },
    actions: ["drop"],
    conditions: ["backpackRoomBelow"],
    items: [],
  },
  {
    // D-954: „Rozłup”, which a branch of the tree of extraction opens, is discovered with its tree.
    event: { kind: "treeDiscovered", skill: "extraction" },
    actions: ["split"],
    conditions: [],
    items: [],
  },
  {
    // D-1017: the meeting of the cook brings the lantern and „Rozpal latarenką — ognisko”, the two dishes,
    // the two cookings „Ugotuj” and „Ugotuj w garnku” (D-1024) and the condition „Działanie potrawy”,
    // and „Opraw” (D-1313).
    event: { kind: "met", archetype: "cook" },
    actions: ["lanternCampfire", "cookDish", "cookPot", "dress"],
    conditions: ["dishBelow"],
    items: ["berrySoup", "mossBrew", "lantern"],
  },
  ...["stick", "berry", "moss", "fiber", "stone", "ore"].map((item) => ({
    // Each item with the revealed tile that holds it; the tile of ore brings „Odłup” too.
    event: { kind: "tileHolds", item },
    actions: item === "ore" ? ["chip"] : [],
    conditions: [],
    items: [item],
  })),
];

test("each revealing event reveals exactly the actions, conditions and items of its row", () => {
  // decision: D-998 "The first finished lighting of a furnace, by „Rozpal — piec” or by „Rozdmuchaj — piec”, brings „Dołóż do pieca” and the sword."
  // decision: D-121 "The first attack of the bear brings the bear and the spells „Żar” and „Szron”, beside what the first attack of any creature brings (D-143)."
  // decision: D-128 "An attack of any creature, which names no creature, is a kind of revealing event too."
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood, the first gathered fibre the torch, the fibre cap, the fibre tunic and the fibre leggings"
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the wolf's skin and fang, the fang knife, the leather tunic and the hide shield, and the first beaten attack of a bear the bear's fur and the fur tunic"
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży” and „Zapas” and the items lying on the tile it reveals"
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox"
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie broni” (D-195), „Naostrz” with „Wytwarzanie narzędzi” and „Załataj” with „Wytwarzanie ubrań”, as „Ucisk” enters with its own."
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży” and „Zapas” and the items lying on the tile it reveals, each tile revealed later adding the items lying on it, moss, fibre and stone included"
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
  // decision: D-143 "It brings the action „Załóż” and the condition „Miejsce wyposażenia” into the Understanding with them."
  // decision: D-143 "The first attack of any creature brings the condition „Przeciwnik szykuje” (D-1242) into the Understanding as well. The first attack of any creature brings the condition „Wytrzymałość” (D-151) into the Understanding too, to every character."
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // decision: D-121 "The first gathered stone also brings the hatchet, the flint and the pickaxe."
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”."
  for (const row of ROWS) {
    const label = JSON.stringify(row.event);
    const is = (def) =>
      revelationsOf(def.revealedBy).some(
        (event) => JSON.stringify(event) === label,
      );
    assert.deepEqual(
      Object.keys(ACTIONS).filter((id) => is(ACTIONS[id])),
      row.actions,
      `actions of ${label}`,
    );
    assert.deepEqual(
      Object.keys(CONDITIONS).filter((id) => is(CONDITIONS[id])),
      row.conditions,
      `conditions of ${label}`,
    );
    assert.deepEqual(
      Object.keys(ITEMS).filter((id) => is(ITEMS[id])),
      row.items,
      `items of ${label}`,
    );
    assert.equal(is(CAMPFIRE), row.campfire === true, `campfire of ${label}`);
  }
});

test("every action and condition stands in exactly one row, „Zdrowie” in two, and Zawsze, Eksploruj and Idź — obóz in none", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature, and a condition or an action the Understanding holds from the start of a new game has none there"
  // D-121 is the table; D-118: „Zawsze” and „Eksploruj” are known from the start.
  const revealing = (def) =>
    ROWS.filter((row) =>
      revelationsOf(def.revealedBy).some(
        (event) => JSON.stringify(row.event) === JSON.stringify(event),
      ),
    );
  for (const [id, action] of Object.entries(ACTIONS)) {
    if (id === "explore" || id === "walkToCamp") continue;
    assert.equal(revealing(action).length, 1, `action ${id}`);
  }
  // The conditions of a journey come with the journeys too, as „Idź — obóz” does (D-118).
  const ofJourneys = ["campDistanceBelow", "farthestBelow", "inLand"];
  for (const [id, condition] of Object.entries(CONDITIONS)) {
    if (id === "always" || ofJourneys.includes(id)) continue;
    // D-143: the gathered moss or the first attack brings „Zdrowie”.
    const rows = id === "healthBelow" ? 2 : 1;
    assert.equal(revealing(condition).length, rows, `condition ${id}`);
  }
  assert.ok(!("revealedBy" in CONDITIONS.always));
  assert.ok(!("revealedBy" in ACTIONS.explore));
  // No revealing event of the data brings „Idź — obóz”, which comes with the journeys, and their list
  // keeps it out of a new game (D-118).
  assert.ok(!("revealedBy" in ACTIONS.walkToCamp));
  assert.deepEqual(newUnderstanding().actions, ["explore"]);
  const tableActions = ROWS.flatMap((row) => row.actions);
  const tableConditions = ROWS.flatMap((row) => row.conditions);
  assert.deepEqual(
    [...tableActions].sort(),
    Object.keys(ACTIONS)
      .filter((id) => id !== "explore" && id !== "walkToCamp")
      .sort(),
  );
  assert.deepEqual(
    [...tableConditions].sort(),
    [
      ...Object.keys(CONDITIONS).filter(
        (id) => id !== "always" && !ofJourneys.includes(id),
      ),
      "healthBelow",
    ].sort(),
  );
});

test("the campfire is revealed by the first gathered stick and has an identifier outside the items", () => {
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  // decision: D-128 "What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature"
  // D-121: the first gathered stick reveals the campfire.
  assert.deepEqual(CAMPFIRE.revealedBy, { kind: "gathered", item: "stick" });
  assert.equal(CAMPFIRE.id, "campfire");
  assert.ok(!(CAMPFIRE.id in ITEMS));
  assert.deepEqual(Object.keys(ITEMS), [
    "stick",
    "berry",
    "moss",
    "fiber",
    "stone",
    "rope",
    "club",
    "bandage",
    "driedBerry",
    "mushroom",
    "berrySoup",
    "mossBrew",
    "mushroomsWithBerries",
    "stew",
    "pemmican",
    "herbBroth",
    "firewood",
    "torch",
    "herb",
    "poultice",
    "wolfHide",
    "wolfFang",
    "bearFur",
    "wolfCarcass",
    "bearCarcass",
    "meat",
    "driedMeat",
    "stoneKnife",
    "spear",
    "fangKnife",
    "sword",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "leatherTunic",
    "furTunic",
    "hideShield",
    "breastplate",
    "stoneHatchet",
    "flint",
    "lantern",
    "ore",
    "pickaxe",
    "ironPickaxe",
    "whetstone",
    "hideCarrier",
  ]);
});

// Validation of ids and programs against the data: the ids come from the data files.
const forestId = "forest";
const forestMap = MAPS[forestId];
// The first character a new game creates takes the id 1.
const SENT = { mapId: forestId, characterId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const rule = (condition, action) => ({ condition, action });
const below = (resource, value) => ({ kind: "hereBelow", resource, value });
const walkTo = (resource) => ({ kind: "walkTo", resource });

/** The program a game state holds: the copy during a map run, else the only program of the list. */
function heldProgram(state) {
  return state.run === null
    ? state.programs[0].program
    : state.run.copy.program;
}

test("setProgram accepts every resource of the map data list, in conditions and in walks", async () => {
  const { createCharacter, newGame, send, setProgram } =
    await import("../../dist/browser/sim/game.js");
  const rules = forestMap.resources.flatMap(({ id }) => [
    rule(below(id, 3), EXPLORE),
    rule(ALWAYS, walkTo(id)),
  ]);
  const program = programFromRules(...rules);
  assert.deepEqual(heldProgram(setProgram(newGame(), program).state), program);
  const running = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  ).state;
  assert.deepEqual(heldProgram(setProgram(running, program).state), program);
});

test("setProgram accepts the empty program, both actions without a resource and the ends of the range", async () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  const { newGame, setProgram } =
    await import("../../dist/browser/sim/game.js");
  const [resource] = forestMap.resources.map(({ id }) => id);
  const { min, max } = CONDITIONS.hereBelow;
  for (const program of [
    programFromRules(),
    programFromRules(rule(ALWAYS, EXPLORE), rule(ALWAYS, { kind: "wander" })),
    programFromRules(
      rule(ALWAYS, { kind: "strike", item: "stick" }),
      rule(ALWAYS, { kind: "kick" }),
      rule(ALWAYS, { kind: "dodge" }),
    ),
    programFromRules(
      rule(below(resource, min), EXPLORE),
      rule(below(resource, max), EXPLORE),
    ),
  ]) {
    assert.deepEqual(
      heldProgram(setProgram(newGame(), program).state),
      program,
    );
  }
});

test("setProgram rejects a resource id outside the map data list", async () => {
  const { createCharacter, newGame, send, setProgram } =
    await import("../../dist/browser/sim/game.js");
  const running = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  ).state;
  for (const resource of ["granite", "toString", "", undefined]) {
    for (const state of [newGame(), running]) {
      assert.throws(
        () =>
          setProgram(state, programFromRules(rule(ALWAYS, walkTo(resource)))),
        Error,
        `walk to ${resource}`,
      );
      assert.throws(
        () =>
          setProgram(
            state,
            programFromRules(rule(below(resource, 1), EXPLORE)),
          ),
        Error,
        `below ${resource}`,
      );
    }
  }
});

test("setProgram rejects kinds outside the closed list and values outside the data range", async () => {
  // decision: D-376 "The program check refuses a number that is no finite number, lies outside the range or off the step"
  const { newGame, setProgram } =
    await import("../../dist/browser/sim/game.js");
  const [resource] = forestMap.resources.map(({ id }) => id);
  const { min, max } = CONDITIONS.hereBelow;
  const invalid = [
    null,
    {},
    programWithRules("none"),
    programFromRules(null),
    programFromRules({ condition: ALWAYS }),
    programFromRules(rule({ kind: "never" }, EXPLORE)),
    programFromRules(rule(ALWAYS, { kind: "gather" })),
    programFromRules(rule(below(resource, min - 1), EXPLORE)),
    programFromRules(rule(below(resource, max + 1), EXPLORE)),
    programFromRules(rule(below(resource, 1.5), EXPLORE)),
    programFromRules(rule(below(resource, "3"), EXPLORE)),
    programFromRules(rule(below(resource, Number.NaN), EXPLORE)),
  ];
  for (const program of invalid) {
    assert.throws(
      () => setProgram(newGame(), program),
      Error,
      JSON.stringify(program),
    );
  }
});

test("a refused program leaves the game unchanged", async () => {
  const { newGame, setProgram } =
    await import("../../dist/browser/sim/game.js");
  const state = setProgram(
    newGame(),
    programFromRules(rule(ALWAYS, EXPLORE)),
  ).state;
  assert.throws(() =>
    setProgram(state, programFromRules(rule(ALWAYS, walkTo("granite")))),
  );
  assert.deepEqual(heldProgram(state), programFromRules(rule(ALWAYS, EXPLORE)));
});

test("send rejects a map id not in the data and a character id not in the team", async () => {
  const { createCharacter, newGame, send } =
    await import("../../dist/browser/sim/game.js");
  const game = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  for (const ids of [
    { mapId: "nowhere", characterId: 1 },
    { mapId: "toString", characterId: 1 },
    { mapId: undefined, characterId: 1 },
    { mapId: forestId, characterId: 2 },
    { mapId: forestId, characterId: 0 },
    { mapId: forestId, characterId: "1" },
    { mapId: forestId, characterId: undefined },
  ]) {
    assert.throws(() => send(game, ids, REAL_MS), Error, JSON.stringify(ids));
  }
  assert.throws(() => send(newGame(), SENT, REAL_MS), Error, "an empty team");
  assert.equal(send(game, SENT, REAL_MS).state.run.mapId, forestId);
});

// Every activity must last at least one game minute (D-18: a map can be added through data alone).
test("every map step and every fixed action duration is a whole number of minutes, at least 1", () => {
  const durations = [
    ...Object.entries(MAPS).map(([id, map]) => [
      `map ${id} stepMinutes`,
      map.stepMinutes,
    ]),
    ...Object.entries(ACTIONS)
      .filter(([, action]) => typeof action.minutes === "number")
      .map(([id, action]) => [`action ${id} minutes`, action.minutes]),
    ["BALANCE.waitMinutes", BALANCE.waitMinutes],
  ];
  assert.ok(durations.length > 2);
  for (const [what, minutes] of durations) {
    assert.ok(
      Number.isInteger(minutes) && minutes >= 1,
      `${what} = ${minutes}`,
    );
  }
});

test("an activity of 0 minutes from faulty data still finishes in the next minute", async () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  const { newMapRun, stepMinute } =
    await import("../../dist/browser/sim/run.js");
  const map = { ...forestMap, stepMinutes: 0 };
  const program = programFromRules(rule(ALWAYS, { kind: "wander" }));
  const started = newMapRun(map, 1, program, SENT).run;
  assert.equal(started.current.endMinute, started.minute + 1);
  const step = stepMinute(started, map, program);
  assert.equal(step.run.minute, 1);
  assert.ok(
    step.events.some(
      (event) => event.kind === "activityFinished" && event.minute === 1,
    ),
    JSON.stringify(step.events),
  );
});

test("each map's solving condition holds a requirement, each a whole number above zero, and Las's is a streak of 480", () => {
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-388 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  for (const [id, map] of Object.entries(MAPS)) {
    const requirements = Object.entries(map.solving);
    assert.ok(requirements.length >= 1, `map ${id} solving`);
    for (const [kind, value] of requirements) {
      // The requirements that name items: each part is an item of the data with a count.
      const parts =
        {
          madeHere: value.items,
          backpackItem: [value],
          extractedHere: [value],
        }[kind] ?? null;
      if (parts !== null) {
        assert.ok(parts.length >= 1, `map ${id} solving ${kind} names no item`);
        for (const { item } of parts)
          assert.ok(item in ITEMS, `map ${id} solving names ${item}`);
      }
      const counts = parts === null ? [value] : parts.map(({ count }) => count);
      for (const count of counts)
        assert.ok(
          Number.isInteger(count) && count > 0,
          `map ${id} solving ${kind} = ${count}`,
        );
    }
  }
  assert.deepEqual(MAPS.forest.solving, { streak: 480 });
  assert.equal(
    MAPS.forest.solvingText,
    "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
  );
  assert.equal(MAPS.forest.completionText, "Las rozwiązany");
});
