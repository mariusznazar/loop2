// The working dish, the embers of the campfires and the stream of cooking in the saved game state
// (D-1024, D-1005): a map run and the camp hold them, and the load reads each strictly (D-213).
import assert from "node:assert/strict";
import { test } from "node:test";
import { campCharacterOf, newCamp } from "../../dist/browser/sim/camp-state.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { campEntry } from "./camp-fixture.mjs";
import { DOCUMENT_OF_39 } from "./carried-document-39.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENT, HEADQUARTERS } from "./saved-game-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const NOW = 1_760_000_100_000;

/** A copy of `source` as the current version writes it: the fields the version adds, at their empty values. */
function current(source) {
  const document = structuredClone(source);
  document.version = 55;
  const { run, loops, camp } = document.game;
  for (const mapRun of [run, ...Object.values(loops).map((loop) => loop.run)]) {
    if (mapRun === null) continue;
    mapRun.dish ??= null;
    mapRun.cookingRandom ??= 11;
    mapRun.dressingRandom ??= 13;
    for (const campfire of mapRun.campfires) {
      campfire.emberMinutesLeft ??= 0;
      campfire.embersUsed ??= false;
    }
  }
  // The record of a manual map run counts the game minutes of both cookings, at none here.
  if (run !== null) {
    run.minutesByAction.cookDish ??= 0;
    run.minutesByAction.cookPot ??= 0;
  }
  withDishesInBackpacks(document.game);
  camp.emberMinutesLeft ??= 0;
  camp.embersUsed ??= false;
  for (const entry of Object.values(camp.characters)) {
    entry.dish ??= null;
    entry.cookingRandom ??= 12;
    entry.dressingRandom ??= 14;
  }
  return document;
}

/** A backpack counts every item of the data, the dishes among them, here at none. */
function withDishesInBackpacks(value) {
  if (typeof value !== "object" || value === null) return;
  for (const [key, held] of Object.entries(value)) {
    if (key !== "backpack") withDishesInBackpacks(held);
    else {
      held.berrySoup ??= 0;
      held.mossBrew ??= 0;
      held.mushroomsWithBerries ??= 0;
      held.stew ??= 0;
      held.pemmican ??= 0;
      held.herbBroth ??= 0;
    }
  }
}

const PLACES = [
  ["the manual map run", DOCUMENT, (game) => game.run],
  ["the map run of an earning loop", HEADQUARTERS, (game) => game.loops[1].run],
  [
    "a character's entry of the camp",
    DOCUMENT,
    (game) => game.camp.characters[1],
  ],
];

/** A copy of the current `source` with `change` applied to what `pick` picks of its game. */
function edited(source, pick, change) {
  const document = current(source);
  change(pick(document.game));
  return document;
}

/** The load of `document` gives it back as it stands, and the save writes it again unchanged. */
function loadsAndSaves(document, pick, message) {
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true, message);
  assert.deepEqual(pick(savedGame(loaded.state).game), pick(document.game));
}

function refused(document, message) {
  assert.deepEqual(
    loadSavedGame(document),
    { ok: false, reason: "shape" },
    message,
  );
}

const WRONG_DISHES = [
  { item: "berry", minutesLeft: 5 },
  { item: "stick", minutesLeft: 5 },
  { item: "noSuchThing", minutesLeft: 5 },
  { item: 5, minutesLeft: 5 },
  { item: "berrySoup", minutesLeft: 0 },
  { item: "berrySoup", minutesLeft: -1 },
  { item: "berrySoup", minutesLeft: 2.5 },
  { item: "berrySoup", minutesLeft: "5" },
  { item: "berrySoup" },
  { minutesLeft: 5 },
  { item: "berrySoup", minutesLeft: 5, kind: "soup" },
  {},
  "berrySoup",
];

const WRONG_STREAMS = [-1, 0.5, 0x100000000, "1", null];

for (const [place, source, pick] of PLACES) {
  test(`a dish of any kind and any whole minutes from 1, or none, loads and saves in ${place}`, () => {
    for (const dish of [
      null,
      { item: "berrySoup", minutesLeft: 1 },
      { item: "mossBrew", minutesLeft: 240 },
      { item: "mushroomsWithBerries", minutesLeft: 90 },
      { item: "stew", minutesLeft: 180 },
      { item: "pemmican", minutesLeft: 480 },
      { item: "herbBroth", minutesLeft: 240 },
      // Longer than the data let a dish last: the load compares it with no data (D-386).
      { item: "berrySoup", minutesLeft: 100_000 },
    ]) {
      const document = edited(source, pick, (holder) => {
        holder.dish = dish;
        holder.cookingRandom = 4294967295;
      });
      loadsAndSaves(document, pick, JSON.stringify(dish));
    }
  });

  test(`a dish or a stream of cooking or dressing badly formed or missing is refused in ${place}`, () => {
    for (const dish of WRONG_DISHES)
      refused(
        edited(source, pick, (holder) => {
          holder.dish = dish;
        }),
        JSON.stringify(dish),
      );
    for (const field of ["cookingRandom", "dressingRandom"])
      for (const stream of WRONG_STREAMS)
        refused(
          edited(source, pick, (holder) => {
            holder[field] = stream;
          }),
          `${field} ${stream}`,
        );
    for (const field of ["dish", "cookingRandom", "dressingRandom"])
      refused(
        edited(source, pick, (holder) => {
          delete holder[field];
        }),
        field,
      );
  });
}

const EMBER_PLACES = [
  [
    "a campfire of the manual map run",
    DOCUMENT,
    (game) => game.run.campfires[0],
    "minutesLeft",
  ],
  [
    "a campfire of an earning loop's map run",
    loopWithCampfire(),
    (game) => game.loops[1].run.campfires[0],
    "minutesLeft",
  ],
  ["the camp", DOCUMENT, (game) => game.camp, "campfireMinutes"],
];

/** `HEADQUARTERS` with a campfire on the tile of the first earning loop's character. */
function loopWithCampfire() {
  const document = structuredClone(HEADQUARTERS);
  const run = document.game.loops[1].run;
  run.campfires = [{ at: { ...run.character.at }, minutesLeft: 3 }];
  return document;
}

for (const [place, source, pick, burning] of EMBER_PLACES) {
  const fire = (minutes, emberMinutesLeft, embersUsed) =>
    edited(source, pick, (holder) => {
      holder[burning] = minutes;
      holder.emberMinutesLeft = emberMinutesLeft;
      holder.embersUsed = embersUsed;
    });

  test(`a burning campfire and one with embers load and save in ${place}`, () => {
    for (const values of [
      [41, 0, false],
      // A feeding brings a used fire back and leaves the embers used (D-1024).
      [41, 0, true],
      [0, 37, false],
      [0, 100_000, false],
      [0, 0, true],
    ])
      loadsAndSaves(fire(...values), pick, JSON.stringify(values));
  });

  test(`embers badly formed, missing or under a burning fire are refused in ${place}`, () => {
    for (const minutes of [-1, 0.5, "5", null])
      refused(fire(0, minutes, false), `minutes ${minutes}`);
    for (const used of [0, 1, "false", null])
      refused(fire(0, 0, used), `used ${used}`);
    refused(fire(1, 1, false), "embers while it burns");
    for (const field of ["emberMinutesLeft", "embersUsed"])
      refused(
        edited(source, pick, (holder) => {
          delete holder[field];
        }),
        field,
      );
  });
}

test("a new camp has no embers, and a new entry of it has no dish and a stream of cooking of its own", () => {
  const camp = newCamp();
  assert.equal(camp.emberMinutesLeft, 0);
  assert.equal(camp.embersUsed, false);
  const entry = campCharacterOf({ camp, madeAtMs: NOW }, 1);
  assert.equal(entry.dish, null);
  assert.equal(entry.cookingRandom, streamState(entry.seed, "cooking"));
  for (const other of ["layout", "wander", "gather", "attack", "piece"])
    assert.notEqual(entry.cookingRandom, streamState(entry.seed, other), other);
});

test("a new map run starts with no dish and with a stream of cooking of its own", () => {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const ready = createCharacter(
    setProgram(withEdgeSolved(newKnowingGame()), program).state,
    "Ala",
  ).state;
  // A dish that works on the character at the camp when it leaves for the map.
  const dish = { item: "berrySoup", minutesLeft: 100 };
  const fed = {
    ...ready,
    camp: {
      ...ready.camp,
      characters: { ...ready.camp.characters, 1: campEntry({ dish }) },
    },
  };
  // decision: D-1005 "The effect of a dish eaten at the camp does not go with it into a map run, so a dish that is to act on a map is carried there."
  const { run } = send(fed, { mapId: "forest", characterId: 1 }, NOW).state;
  assert.equal(run.dish, null);
  assert.equal(run.cookingRandom, streamState(run.seed, "cooking"));
  assert.equal(run.dressingRandom, streamState(run.seed, "dressing"));
});

test("a game of version 39 with the cook met holds the cooking, both dishes and the tree after the load", () => {
  // invariant: saved-game-reader
  const document = structuredClone(DOCUMENT_OF_39);
  assert.equal(document.version, 39, "precondition");
  const known = document.game.understanding;
  known.archetypes = [...known.archetypes, "cook"];
  assert.ok(!known.actions.includes("cookDish"), "precondition");
  assert.ok(!known.trees.includes("cooking"), "precondition");

  const carried = carriedSave(document, NOW);
  assert.equal(carried.kind, "carried");
  const { understanding, run, camp } = carried.state;
  for (const action of ["cookDish", "cookPot"])
    assert.ok(understanding.actions.includes(action), action);
  for (const item of ["berrySoup", "mossBrew"])
    assert.ok(understanding.items.includes(item), item);
  assert.ok(understanding.trees.includes("cooking"));
  assert.equal(run, null);
  assert.equal(camp.emberMinutesLeft, 0);
  assert.equal(camp.embersUsed, false);
  for (const entry of Object.values(camp.characters))
    assert.equal(entry.dish, null);
  assert.equal(loadSavedGame(savedGame(carried.state)).ok, true);
});
