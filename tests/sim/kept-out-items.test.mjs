// The list of items that do not go into a map run (D-187), read where the take list of a trip plan is
// read for an entry. Each case lays a list of its own on a map of the data, so that none depends on
// the lists the data hold.
// Every expected number is written out here and counted by hand from D-179 and D-187.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import {
  composeMaps,
  composeRung,
  MAPS,
  ROWS,
} from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { tripEntryCut, tripKeepsOut } from "../../dist/browser/sim/trip.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const entry = (item, count) => ({ item, count });
const KEPT_OUT = ["rope", "stoneHatchet", "fiberTunic"];
/** Las with the list and an entry cap of 5 places. */
const LAID = { keepsOut: KEPT_OUT, carryIn: 5 };
const GONE = { gone: "tłuk", count: 3 };
/** The listed items stand above the others, so a listed one that took room would cut them. */
const TAKE = [
  entry("rope", 3),
  GONE,
  entry("stoneHatchet", 1),
  entry("berry", 4),
  entry("fiberTunic", 1),
  entry("stick", 6),
];
const CHEST = { rope: 5, stoneHatchet: 1, fiberTunic: 1, berry: 10, stick: 10 };
/** What 5 places of the cap let in of `TAKE` with the listed items passed over: 4 berries and 1 stick. */
const ENTERS = [entry("berry", 4), entry("stick", 1)];

const chestPieces = () => [
  pieceOfKind("stoneHatchet"),
  pieceOfKind("fiberTunic"),
];

/** A knowing game with one character, the first program's take list `take` and the chest full. */
function game(mapIds = ["forestEdge", "forest"], take = TAKE) {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  state = createCharacter(state, "Ala").state;
  return completedByAll({
    ...state,
    // Written into the list itself, since an edit refuses a gone position (D-547).
    programs: state.programs.map((listed) => ({
      ...listed,
      program: { ...listed.program, tripPlan: { take, bring: [] } },
    })),
    solvedMaps: mapIds,
    team: {
      ...state.team,
      chest: { pieces: { ...CHEST } },
      chestPieces: chestPieces(),
    },
  });
}

const onForest = { mapId: "forest", characterId: 1 };

/** The pieces of each item in `backpack`, the items it holds none of left out. */
const held = (backpack) =>
  Object.fromEntries(Object.entries(backpack).filter(([, count]) => count > 0));

/** What the backpack and the chest hold after `starts` map runs took `ENTERS` each. */
function assertEntered(state, run, starts) {
  assert.deepEqual(held(run.character.backpack), { berry: 4, stick: 1 });
  assert.deepEqual(state.team.chest.pieces, {
    ...CHEST,
    berry: 10 - 4 * starts,
    stick: 10 - starts,
  });
  assert.deepEqual(state.team.chestPieces, chestPieces());
}

test("a manual start and „Restart” enter without the listed items, which stay in the chest, and the others are cut by the cap as if the listed were absent", () => {
  // invariant: trip-transfer
  // decision: D-187 "A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds."
  // decision: D-187 "A thing the list keeps out takes no place in the entry cap or in the backpack."
  // decision: D-547 "The simulation counts it as outside every character's repertoire, so it passes over whole a rule that holds one in its action or anywhere in its condition (D-126) and a rule group that holds one in its own condition, and neither takes nor brings such an item of the trip plan."
  withLaidMap("forest", LAID, () => {
    const sent = send(game(), onForest, T0).state;
    assertEntered(sent, sent.run, 1);
    const again = restart(sent).state;
    assertEntered(again, again.run, 2);
  });
});

test("an earning loop enters without the listed items at its start and at its next map run", () => {
  // invariant: trip-transfer
  // decision: D-187 "A thing the list keeps out takes no place in the entry cap or in the backpack."
  withLaidMap("forest", LAID, () => {
    const looping = startLoop(game(), onForest, T0).state;
    assertEntered(looping, looping.loops[1].run, 1);
    // One game minute from a death of cold, after which the earning loop starts its next map run.
    const loop = looping.loops[1];
    const dying = {
      ...looping,
      loops: {
        1: {
          ...loop,
          run: {
            ...loop.run,
            body: { temperature: 30, satiety: 100, health: 0.1 },
          },
        },
      },
    };
    const next = endLoopRun(advanceLoopRun(dying, 1, 1).state, 1, T0).state;
    assert.equal(next.loops[1].runNumber, 2);
    assertEntered(next, next.loops[1].run, 2);
  });
});

test("a judging on the twelve seeds enters without the listed items and takes nothing", () => {
  // invariant: trip-transfer
  // decision: D-439 "The character enters each of the twelve runs with the take list of the program cut by what lies in the chest, by the height of the character's backpack (D-64) and by the map's entry cap and its list of items that do not go in (D-187), all twelve starting with the same equipment, and nothing leaves the chest."
  const state = game();
  const asked = { ...onForest, programId: 1 };
  const judged = withLaidMap("forest", LAID, () => judgeOnSeeds(state, asked));
  assert.deepEqual(judged.equipment, ENTERS);
  assert.equal(judged.results.length, 12);
  // The same twelve runs as of a plan that names no listed item on a map with the cap alone.
  const without = game(undefined, [entry("berry", 4), entry("stick", 6)]);
  assert.deepEqual(
    withLaidMap("forest", { carryIn: 5 }, () => judgeOnSeeds(without, asked))
      .results,
    judged.results,
  );
  assert.deepEqual(state.team.chest.pieces, CHEST);
});

test("a listed hatchet and a listed piece of clothing in the gear go in", () => {
  // invariant: trip-transfer
  // decision: D-187 "A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds."
  const state = game();
  const [hatchet, tunic] = chestPieces();
  const [ala] = state.team.characters;
  const gear = { ...ala.gear, mainHand: "stoneHatchet", torso: "fiberTunic" };
  const gearPieces = { ...ala.gearPieces, mainHand: hatchet, torso: tunic };
  const worn = {
    ...state,
    team: { ...state.team, characters: [{ ...ala, gear, gearPieces }] },
  };
  withLaidMap("forest", LAID, () => {
    const { run } = send(worn, onForest, T0).state;
    assert.deepEqual(run.character.gear, gear);
    assert.deepEqual(run.character.gearPieces, gearPieces);
    const loop = startLoop(worn, onForest, T0).state.loops[1];
    assert.deepEqual(loop.run.character.gear, gear);
  });
});

test("a rung of a map with a list keeps the same items out", () => {
  // invariant: trip-transfer
  // decision: D-187 "A thing the list keeps out takes no place in the entry cap or in the backpack."
  const rung = composeRung(
    { ...MAPS.forestDeep, ...LAID },
    {
      opensAfter: "forestDeep",
      solvingText: "",
      goalText: "",
      completionText: "",
    },
    MAPS.forestDeep2.name,
  );
  withLaidMap("forestDeep2", rung, () => {
    const state = game(["forestEdge", "forest", "forestDeep", "forestDeep2"]);
    const sent = send(
      state,
      { mapId: "forestDeep2", characterId: 1 },
      T0,
    ).state;
    assertEntered(sent, sent.run, 1);
  });
});

test("the cap is compared with the take list without the listed items", () => {
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} miejsc.” in `warning`, „miejsc” taking the form its number asks for, stands when its entry cap is below the smaller of the places that the things of the take list of that character's chosen program take together, without the items the map's list keeps out (D-187), and the height of the character's backpack (D-64)."
  const plan = { take: TAKE, bring: [] };
  // 15 pieces asked for in all, 10 of them of items the list lets in.
  const listed = { ...MAPS.forest, keepsOut: KEPT_OUT };
  assert.equal(tripEntryCut(plan, 20, { ...listed, carryIn: 10 }), false);
  assert.equal(tripEntryCut(plan, 20, { ...listed, carryIn: 9 }), true);
  assert.equal(tripEntryCut(plan, 20, { ...MAPS.forest, carryIn: 10 }), true);
});

test("a take list names a listed item whatever the chest holds, and a gone position names none", () => {
  const listed = { ...MAPS.forest, keepsOut: ["rope"] };
  const names = (take, map = listed) => tripKeepsOut({ take, bring: [] }, map);
  assert.equal(names([entry("berry", 1), entry("rope", 1)]), true);
  assert.equal(names([entry("berry", 1), GONE]), false);
  assert.equal(names([]), false);
  assert.equal(names([entry("rope", 1)], MAPS.forest), false);
  // The list „Wynieś” is about leaving the map, so it is not read.
  assert.equal(
    tripKeepsOut({ take: [], bring: [entry("rope", 1)] }, listed),
    false,
  );
});

// The two maps of Zbocze — żleb and Zbocze — stary piec: the list of each keeps out the items listed
// here and none of those let in. The item worn is one of the listed.
const DATA_LISTS = [
  ...["slopeGully", "slopeGully2"].map((id) => ({
    id,
    listed: ["ore", "pickaxe", "ironPickaxe"],
    letIn: ["stone", "rope", "whetstone"],
    worn: "pickaxe",
  })),
  {
    id: "slopeFurnace",
    listed: ["sword", "ore", "ironPickaxe"],
    letIn: ["stick", "rope", "flint"],
    worn: "sword",
  },
  {
    id: "forestSaplings",
    listed: [
      "fiber",
      "berry",
      "driedBerry",
      "mushroom",
      "wolfCarcass",
      "bearCarcass",
      "meat",
      "driedMeat",
    ],
    letIn: [
      "berrySoup",
      "mossBrew",
      "mushroomsWithBerries",
      "stew",
      "pemmican",
      "herbBroth",
      "stick",
      "flint",
    ],
    worn: null,
  },
  {
    id: "slopeAlp",
    listed: [
      "stick",
      "fiber",
      "berry",
      "driedBerry",
      "mushroom",
      "wolfCarcass",
      "bearCarcass",
      "meat",
      "driedMeat",
    ],
    letIn: [
      "berrySoup",
      "mossBrew",
      "mushroomsWithBerries",
      "stew",
      "pemmican",
      "herbBroth",
      "lantern",
    ],
    worn: null,
  },
  // The maps that ask for those on them to be fed list only what can be eaten and what is dressed or
  // dried into it (D-1092), so no piece in the hand is listed: no worn one.
  ...["forestCrossroads", "slopeHut", "forestUprooted"].map((id) => ({
    id,
    listed: [
      "berry",
      "driedBerry",
      "mushroom",
      "berrySoup",
      "mossBrew",
      "mushroomsWithBerries",
      "stew",
      "pemmican",
      "herbBroth",
      "wolfCarcass",
      "bearCarcass",
      "meat",
      "driedMeat",
    ],
    letIn: ["stick", "moss", "lantern"],
    worn: null,
  })),
  // The one map with those fed that lets the dishes in (D-1092).
  {
    id: "wastelandWreck",
    listed: [
      "berry",
      "driedBerry",
      "mushroom",
      "wolfCarcass",
      "bearCarcass",
      "meat",
      "driedMeat",
    ],
    letIn: [
      "berrySoup",
      "mossBrew",
      "mushroomsWithBerries",
      "stew",
      "pemmican",
      "herbBroth",
      "stick",
    ],
    worn: null,
  },
];

for (const { id, listed, letIn, worn: held } of DATA_LISTS) {
  test(`${MAPS[id].name} keeps out ${listed.join(" and ")}, and lets in ${letIn.join(", ")}`, () => {
    // invariant: trip-transfer
    // decision: D-187 "A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds."
    // decision: D-1092 "Nothing that can be eaten, neither a food nor a dish, and no carcass and no meat goes from the chest into a map run on a map that asks in its solving condition for those on it to stay fed (D-136)."
    // decision: D-1092 "„Pustkowie — rozbity wóz” is the one exception: every dish goes into it, while every other food, every carcass and all meat stay out, by a list worked out from the data in the same way."
    const names = (item) =>
      tripKeepsOut({ take: [entry(item, 1)], bring: [] }, MAPS[id]);
    assert.deepEqual(MAPS[id].keepsOut, listed);
    for (const item of listed) assert.equal(names(item), true, item);
    for (const item of letIn) assert.equal(names(item), false, item);
  });

  if (held)
    test(`a ${held} in the hand goes into ${MAPS[id].name}, which its list keeps out of the chest`, () => {
      // invariant: trip-transfer
      // decision: D-187 "A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds."
      const state = game([
        "forestEdge",
        "forest",
        "forestDeep",
        "slope",
        "slopeGully",
      ]);
      const [ala] = state.team.characters;
      const gear = { ...ala.gear, mainHand: held };
      const gearPieces = { ...ala.gearPieces, mainHand: pieceOfKind(held) };
      const worn = {
        ...state,
        team: { ...state.team, characters: [{ ...ala, gear, gearPieces }] },
      };
      const { run } = send(worn, { mapId: id, characterId: 1 }, T0).state;
      assert.equal(run.character.gear.mainHand, held);
    });
}

/** The maps that ask for a dish. */
const DISH_MAPS = ["forestSaplings", "slopeAlp"];

for (const mapId of DISH_MAPS) {
  // Catches a food added to the data later, such as meat, that nobody put on the list.
  test(`${MAPS[mapId].name} keeps out every food of the data that is no dish, and lets every dish in`, () => {
    // decision: D-1290 "Of all food, carcasses and meat, only dishes go from the chest into a map run on a map that asks for a dish (D-1023), and the list of items such a map keeps out (D-187) names every other food of the game's data, every carcass and meat."
    const foods = Object.keys(ITEMS).filter((id) => ITEMS[id].food);
    const dishes = foods.filter((id) => ITEMS[id].dish);
    assert.ok(dishes.length > 0, "precondition: the data hold a dish");
    const carcassesAndMeat = ["wolfCarcass", "bearCarcass", "meat"];
    const keptOut = MAPS[mapId].keepsOut.filter(
      (id) => ITEMS[id].food || carcassesAndMeat.includes(id),
    );
    assert.deepEqual(
      keptOut.toSorted(),
      [
        ...foods.filter((id) => !dishes.includes(id)),
        ...carcassesAndMeat,
      ].toSorted(),
    );
  });

  // Catches a sentence of the map that gives the answer away.
  test(`no text of ${MAPS[mapId].name} names a dish, cooking or the cook`, () => {
    // decision: D-1291 "The texts of a map that asks for a dish (D-1023) name the trouble the player meets on it and not the dish as its solution."
    const { name, goalText, solvingText, completionText } = MAPS[mapId];
    for (const text of [name, goalText, solvingText, completionText])
      assert.doesNotMatch(text, /potraw|zup|wywar|grzyb|gotow|kuchar|danie/i);
  });
}

// Catches a food that a marked map lets in because nobody wrote it on the map's list.
test("a food added to the data, and what it is made of, stay out of the maps that keep food in the chest with no list touched", () => {
  // decision: D-1092 "The list of items such a map keeps out (D-187) names every such thing the game's data hold, and the game works that part of the list out from the data of the things, with none of them written by hand at the map."
  // decision: D-1290 "The game works that part of the list out from the data of the things, with none of them written by hand at the map."
  // A food that is no dish, made of moss, which nothing else keeps out.
  ITEMS.trialFood = {
    ...ITEMS.mushroom,
    recipe: { uses: [{ item: "moss", count: 1 }], minutes: 5 },
  };
  try {
    const maps = composeMaps(ROWS);
    assert.deepEqual(maps.forestSaplings.keepsOut, [
      "fiber",
      "berry",
      "moss",
      "driedBerry",
      "mushroom",
      "wolfCarcass",
      "bearCarcass",
      "meat",
      "driedMeat",
      "trialFood",
    ]);
    assert.deepEqual(maps.forestCrossroads.keepsOut, [
      "berry",
      "moss",
      "driedBerry",
      "mushroom",
      "berrySoup",
      "mossBrew",
      "mushroomsWithBerries",
      "stew",
      "pemmican",
      "herbBroth",
      "wolfCarcass",
      "bearCarcass",
      "meat",
      "driedMeat",
      "trialFood",
    ]);
  } finally {
    delete ITEMS.trialFood;
  }
});
