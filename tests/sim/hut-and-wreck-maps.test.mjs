// Zbocze — chata and Pustkowie — rozbity wóz, the last two maps of the cook, which feed the three
// residents of a hut and two traders (D-1090): their data, written out here, what the chest may send
// onto them, what stays off the tile of those fed, whom a portion goes to, and the recipe the first
// completion by hand alone brings.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newBackpack } from "../../dist/browser/sim/character.js";
import {
  FED_GROUPS,
  FED_PEOPLE,
} from "../../dist/browser/sim/data/fed-people.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
} from "../../dist/browser/sim/game.js";
import { drawLayout } from "../../dist/browser/sim/layout.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { letsIn } from "../../dist/browser/sim/trip.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_800_000;
const MIDDLE = { col: 2, row: 2 };

const DATA = {
  slopeHut: {
    name: "Zbocze — chata",
    region: "Zbocze",
    kind: "slope",
    time: "night",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    fed: { at: MIDDLE, people: ["grandfather", "mother", "daughter"] },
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
  wastelandWreck: {
    name: "Pustkowie — rozbity wóz",
    region: "Pustkowie",
    kind: "wasteland",
    time: "dawn",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    fed: { at: MIDDLE, people: ["standingTrader", "sittingTrader"] },
    ambientTemperature: -15,
    stepMinutes: 5,
    resources: [
      {
        id: "berry",
        density: 0.2,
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
};
const IDS = Object.keys(DATA);

const precondition = (mapId) =>
  assert.ok(mapId in MAPS, `precondition: ${mapId} stands in the data`);

for (const mapId of IDS)
  test(`${DATA[mapId].name} holds the numbers, the sentences and the people it was given`, () => {
    // decision: D-1350 "„Zbocze — chata” asks for a streak of 120 game minutes and for its three residents to stay fed for 120 game minutes in a row (D-136)."
    // decision: D-1351 "The solving of „Las — rozstaje” opens „Zbocze — chata”, and that of „Zbocze — chata” opens „Pustkowie — rozbity wóz”."
    // decision: D-24 "A map's data may hold those who are fed on it, with their one tile (D-1090), and the dish whose recipe the map gives (D-1006)."
    precondition(mapId);
    // Where its things stand is judged by eye and held by no number; what it keeps out has its own test.
    const map = structuredClone(MAPS[mapId]);
    delete map.layout;
    delete map.keepsOut;
    assert.deepEqual(map, DATA[mapId]);
  });

test("the two maps stand in the data right after Las — rozstaje, the hut first, before Las — polana", () => {
  // decision: D-1351 "In the order of the game maps' data „Zbocze — chata” stands right after „Las — rozstaje”, and „Pustkowie — rozbity wóz” right after „Zbocze — chata” and before „Las — polana”, as D-466 orders them."
  const ids = Object.keys(MAPS);
  const from = ids.indexOf("forestCrossroads");
  assert.deepEqual(ids.slice(from, from + 4), [
    "forestCrossroads",
    "slopeHut",
    "wastelandWreck",
    "forestGlade",
  ]);
});

test("the residents and the traders are two groups of their own that eat what a character eats", () => {
  const groupOf = (person) => FED_PEOPLE[person]?.group;
  for (const person of ["grandfather", "mother", "daughter"])
    assert.equal(groupOf(person), "residents", person);
  for (const person of ["standingTrader", "sittingTrader"])
    assert.equal(groupOf(person), "traders", person);
  for (const group of ["residents", "traders"])
    assert.equal(FED_GROUPS[group].eats, "asTheCharacter", group);
});

const DISHES = [
  "berrySoup",
  "mossBrew",
  "mushroomsWithBerries",
  "stew",
  "pemmican",
  "herbBroth",
];
const OTHER_FOOD = [
  "berry",
  "driedBerry",
  "mushroom",
  "meat",
  "driedMeat",
  "wolfCarcass",
  "bearCarcass",
];

test("every dish goes from the chest onto Pustkowie — rozbity wóz, and no other food, meat or carcass", () => {
  // decision: D-1092 "„Pustkowie — rozbity wóz” is the one exception: every dish goes into it, while every other food, every carcass and all meat stay out, by a list worked out from the data in the same way."
  precondition("wastelandWreck");
  for (const item of [...DISHES, "stick"])
    assert.equal(letsIn(MAPS.wastelandWreck, item), true, item);
  for (const item of OTHER_FOOD)
    assert.equal(letsIn(MAPS.wastelandWreck, item), false, item);
});

test("no food, dish, meat or carcass goes from the chest onto Zbocze — chata", () => {
  // decision: D-1092 "Nothing that can be eaten, neither a food nor a dish, and no carcass and no meat goes from the chest into a map run on a map that asks in its solving condition for those on it to stay fed (D-136)."
  precondition("slopeHut");
  for (const item of [...DISHES, ...OTHER_FOOD])
    assert.equal(letsIn(MAPS.slopeHut, item), false, item);
  assert.equal(letsIn(MAPS.slopeHut, "stick"), true);
});

test("no berry, mushroom or herb lies on the tile of those fed on the seeds 1 to 200, and sticks lie there on some", () => {
  // decision: D-1090 "On „Zbocze — chata” and „Pustkowie — rozbity wóz” nothing to eat and no herb grows on the tile of those fed, while sticks may, and what the draw of the map's layout (D-22) puts there of such things is lost."
  const onTheTile = { slopeHut: new Set(), wastelandWreck: new Set() };
  const elsewhere = { slopeHut: new Set(), wastelandWreck: new Set() };
  for (const mapId of IDS) {
    precondition(mapId);
    for (let seed = 1; seed <= 200; seed += 1)
      for (const { col, row, stock } of drawLayout(MAPS[mapId], seed).tiles) {
        const there = col === MIDDLE.col && row === MIDDLE.row;
        for (const id of Object.keys(stock))
          (there ? onTheTile : elsewhere)[mapId].add(id);
      }
  }
  assert.deepEqual([...onTheTile.slopeHut], ["stick"]);
  assert.deepEqual([...onTheTile.wastelandWreck], []);
  assert.deepEqual(
    [...elsewhere.slopeHut].sort(),
    ["berry", "herb", "mushroom", "stick"],
    "precondition: each grows elsewhere",
  );
  assert.deepEqual([...elsewhere.wastelandWreck], ["berry"]);
});

/** Whom the first portions of a character that walks to those fed of the map and feeds go to, in order. */
function firstFed(mapId, portions) {
  const program = programFromRules(
    {
      condition: { kind: "always" },
      action: { kind: "feed", item: "mushroomsWithBerries" },
    },
    { condition: { kind: "always" }, action: { kind: "walkToWanderers" } },
  );
  let { run } = newMapRun(
    MAPS[mapId],
    3,
    program,
    { mapId, characterId: 1 },
    { backpack: { ...newBackpack(), mushroomsWithBerries: portions } },
  );
  const people = [];
  for (let minute = 0; minute < 100 && people.length < portions; minute += 1) {
    const stepped = stepMinute(run, MAPS[mapId], program);
    run = stepped.run;
    for (const event of stepped.events)
      if (event.kind === "fedPortion") people.push(event.person);
  }
  return people;
}

test("those equally hungry are fed in the order grandfather, mother, daughter, and standing trader, sitting trader", () => {
  // decision: D-1091 "„Nakarm — {jedzenie}” gives one portion of a thing that those fed on the map (D-1090) eat, a dish or raw meat included where they eat it, from the backpack to the one of them whose satiety is the lowest when the action ends, and at equal satiety to the first in the order of the map's data."
  IDS.forEach(precondition);
  assert.deepEqual(firstFed("slopeHut", 3), [
    "grandfather",
    "mother",
    "daughter",
  ]);
  assert.deepEqual(firstFed("wastelandWreck", 2), [
    "standingTrader",
    "sittingTrader",
  ]);
});

/** A cook's game in which the map is open and the recipe it gives is not held. */
function ready(mapId) {
  const { teaches } = DATA[mapId];
  const state = createCharacter(newKnowingGame(), "Ola", "cook").state;
  return {
    ...state,
    understanding: {
      ...state.understanding,
      items: state.understanding.items.filter((item) => item !== teaches),
    },
    solvedMaps: [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestCrossroads",
      ...(mapId === "wastelandWreck" ? ["slopeHut"] : []),
    ],
  };
}

/** The map run one game minute short of both requirements. */
const oneShort = (run) => {
  const { streak, fedStreak } = DATA[run.mapId].solving;
  return { ...run, streak: streak - 1, fedStreak: fedStreak - 1 };
};

for (const mapId of IDS) {
  const { name, teaches } = DATA[mapId];
  const ids = { mapId, characterId: 1 };

  test(`the first completion of ${name} by hand brings the recipe of ${teaches}`, () => {
    // decision: D-1006 "The recipe of „pemikan” is the one that „Zbocze — chata” gives, and that of „polewka ziołowa” the one that „Pustkowie — rozbity wóz” gives, each in the same way."
    precondition(mapId);
    const sent = send(ready(mapId), ids, REAL_MS).state;
    assert.equal(sent.understanding.items.includes(teaches), false);
    const { state } = advanceMinutes({ ...sent, run: oneShort(sent.run) }, 1);
    assert.deepEqual(state.run.completion, { minute: 1 });
    assert.equal(state.understanding.items.includes(teaches), true);
  });

  test(`a completion of ${name} in an earning loop brings no recipe`, () => {
    // decision: D-1006 "The recipe of „pemikan” is the one that „Zbocze — chata” gives, and that of „polewka ziołowa” the one that „Pustkowie — rozbity wóz” gives, each in the same way."
    precondition(mapId);
    const game = ready(mapId);
    const start = completedByAll({
      ...game,
      solvedMaps: [...game.solvedMaps, mapId],
    });
    const looping = startLoop(start, ids, REAL_MS).state;
    const loop = looping.loops[1];
    const short = {
      ...looping,
      loops: { 1: { ...loop, run: oneShort(loop.run) } },
    };
    const passed = advanceLoopRun(short, 1, 1).state;
    assert.deepEqual(passed.loops[1].run.completion, { minute: 1 });
    const taken = endLoopRun(passed, 1, REAL_MS).state;
    assert.equal(taken.understanding.items.includes(teaches), false);
  });
}
