// The meeting of the craftsman on Zbocze (D-541, D-542, D-543): the figure the data of the map place
// on its entrance tile, the discovery of the archetype when a manual map run reveals that tile, and
// what carries no figure. An exploration takes the 20 game minutes of a new character, so a map run
// whose program explores first reveals its entrance in minute 20.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  restart,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { neighbours, sameHex, tileAt } from "../../dist/browser/sim/hex.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { unmetFigure } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, fullUnderstanding } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const EXPLORE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

/** Everything of the data but the craftsman, whom the meeting is to bring. */
const onlyMage = () => ({
  ...fullUnderstanding(),
  archetypes: ["elementalMage"],
});

/**
 * A game with one mage, Las — głębiej and Zbocze open and Las — głębiej solved, the program
 * „Zawsze → Eksploruj” and `understanding` held.
 */
function beforeZbocze(understanding = onlyMage()) {
  const solved = {
    ...newGame(),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  };
  const state = setProgram(createCharacter(solved, "Ala").state, EXPLORE).state;
  return { ...state, understanding };
}

const sentOn = (state, realMs = T0, mapId = "slope") =>
  send(state, { mapId, characterId: 1 }, realMs).state;

const discoveries = (result) =>
  result.events.filter((event) => event.kind === "discovered");

/**
 * The map run of `state` with the entrance holding a stick and nothing else holding one, the character
 * on the tile `at`, and `action` ending in the next game minute.
 */
function about(state, at, action, skills = state.run.character.skills) {
  const { run } = state;
  const entrance = run.figure.at;
  return {
    ...state,
    run: {
      ...run,
      tiles: run.tiles.map((tile) => {
        const stock = { ...tile.stock };
        delete stock.stick;
        return sameHex(tile.at, entrance)
          ? { ...tile, stock: { ...stock, stick: 5 } }
          : { ...tile, stock };
      }),
      character: { ...run.character, at, skills },
      current: {
        activity: { kind: "rule", ruleId: 1, action },
        startMinute: run.minute,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
  };
}

const beside = (run) => neighbours(run.tiles, run.figure.at)[0].at;

/**
 * The meeting held by `result`: `archetype` last in the Understanding and the map run stopped. The
 * craftsman is the archetype of the meeting on Zbocze unless a case names another.
 */
function assertMet(result, archetype = "craftsman") {
  assert.deepEqual(
    discoveries(result).map((event) => event.archetypes),
    [[archetype]],
  );
  assert.deepEqual(result.state.understanding.archetypes, [
    "elementalMage",
    archetype,
  ]);
  assert.deepEqual(result.state.discovery.archetypes, [archetype]);
  assert.equal(result.state.paused, true);
}

test("the data of Las — głębiej and of Zbocze place the figures of the cook and of the craftsman on the entrance, and none of their rungs places one", () => {
  // decision: D-542 "An archetype whose work is the thing a wall asks for is met on a map that stands before that wall in the order of the rows of the game maps' data"
  // decision: D-464 "A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — together with its layout of the landscape, its time of day and its weather, and takes all the rest from that map save the figure of an archetype (D-541), which no rung carries"
  // decision: D-128 "What reveals an archetype stands in the data of the game map that places its figure (D-541), and an archetype the Understanding holds from the start of a new game stands on no map"
  const placing = Object.entries(MAPS)
    .filter(([, map]) => map.figure !== undefined)
    .map(([id, map]) => [id, map.figure]);
  assert.deepEqual(placing, [
    ["forestDeep", { archetype: "cook", at: "entrance" }],
    ["slope", { archetype: "craftsman", at: "entrance" }],
  ]);
  const order = Object.keys(MAPS);
  assert.ok(order.indexOf("forestDeep") < order.indexOf("forestDeep2"));
  assert.ok(order.indexOf("slope") < order.indexOf("slopeRidge"));
  assert.ok(order.indexOf("forestDeep") < order.indexOf("forestSaplings"));
  assert.ok(order.indexOf("forestDeep") < order.indexOf("slopeAlp"));
  for (const rung of ["forestDeep2", "forestDeep3", "forestDeep4"])
    assert.equal(Object.hasOwn(MAPS[rung], "figure"), false, rung);
  for (const rung of ["slope2", "slope3"])
    assert.equal(Object.hasOwn(MAPS[rung], "figure"), false, rung);
});

test("a map has an unmet figure while the archetype of its figure is not among those the player knows", () => {
  // decision: D-331 "The circle of an open map whose figure the player has not met (D-541), which the game tells from the figure in the map's data and the archetypes the player knows"
  assert.deepEqual(unmetFigure(MAPS.slope, ["elementalMage"]), {
    archetype: "craftsman",
    at: "entrance",
  });
  assert.equal(unmetFigure(MAPS.slope, ["elementalMage", "craftsman"]), null);
  assert.deepEqual(unmetFigure(MAPS.forestDeep, ["elementalMage"]), {
    archetype: "cook",
    at: "entrance",
  });
  assert.equal(unmetFigure(MAPS.forestDeep, ["elementalMage", "cook"]), null);
  assert.equal(unmetFigure(MAPS.forest, ["elementalMage"]), null);
});

test("a map run of Las — głębiej begun without the cook carries the figure on the tile it enters on, whichever tile the seed draws", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there"
  const entrances = new Set();
  for (let seed = 0; seed < 12; seed += 1) {
    const { run } = sentOn(beforeZbocze(), T0 + seed * 7919, "forestDeep");
    assert.deepEqual(run.figure, {
      archetype: "cook",
      at: run.character.at,
    });
    entrances.add(`${run.character.at.q},${run.character.at.r}`);
  }
  assert.ok(entrances.size > 1, "precondition: the seeds draw other tiles");
});

test("„Eksploruj” on the entrance of Las — głębiej brings the cook in the minute it reveals the tile, though the map is solved, and not before", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122)"
  const sent = sentOn(beforeZbocze(), T0, "forestDeep");
  const before = advanceMinutes(sent, 19);
  assert.deepEqual(discoveries(before), []);
  assert.deepEqual(before.state.understanding.archetypes, ["elementalMage"]);
  const met = advanceMinutes(before.state, 30);
  assertMet(met, "cook");
  assert.equal(met.state.run.minute, 20);
  assert.deepEqual(met.state.run.figure, sent.run.figure);
});

test("a loaded save of a player who solved Las — głębiej and does not know the cook meets him in the next manual run of that map", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there"
  const saved = savedGame(withSaveTime(beforeZbocze(), T0));
  const loaded = loadSavedGame(saved);
  assert.equal(loaded.ok, true, "precondition: the saved game loads");
  assert.deepEqual(loaded.state.solvedMaps, [
    "forestEdge",
    "forest",
    "forestDeep",
  ]);
  const sent = sentOn(loaded.state, T0, "forestDeep");
  assertMet(advanceMinutes(sent, 20), "cook");
});

test("a map run of Las — głębiej after the craftsman is met still carries the cook, whom the player does not know yet", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there"
  const met = advanceMinutes(sentOn(beforeZbocze()), 20).state;
  assert.deepEqual(met.understanding.archetypes, [
    "elementalMage",
    "craftsman",
  ]);
  const deep = sentOn(end(met).state, T0, "forestDeep");
  assert.deepEqual(deep.run.figure, {
    archetype: "cook",
    at: deep.run.character.at,
  });
});

test("a map run of Zbocze begun without the craftsman carries the figure on the tile it enters on, whichever tile the seed draws", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there"
  const entrances = new Set();
  for (let seed = 0; seed < 12; seed += 1) {
    const { run } = sentOn(beforeZbocze(), T0 + seed * 7919);
    assert.deepEqual(run.figure, {
      archetype: "craftsman",
      at: run.character.at,
    });
    entrances.add(`${run.character.at.q},${run.character.at.r}`);
  }
  assert.ok(entrances.size > 1, "precondition: the seeds draw other tiles");
});

test("„Eksploruj” on the entrance brings the craftsman in the minute it reveals the tile and not before, and the map run keeps the figure after it", () => {
  // decision: D-543 "The icon stays to the end of that map run"
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122)"
  const sent = sentOn(beforeZbocze());
  const before = advanceMinutes(sent, 19);
  assert.deepEqual(discoveries(before), []);
  assert.deepEqual(before.state.understanding.archetypes, ["elementalMage"]);
  const met = advanceMinutes(before.state, 30);
  assertMet(met);
  assert.equal(met.state.run.minute, 20);
  assert.deepEqual(met.state.run.figure, sent.run.figure);
  const later = advanceMinutes(met.state, 60);
  assert.deepEqual(later.state.run.figure, sent.run.figure);
  assert.deepEqual(discoveries(later), []);
});

test("„Eksploruj” with „Zwiad” from a tile beside the entrance brings the craftsman", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands"
  const sent = sentOn(beforeZbocze());
  const at = beside(sent.run);
  const skills = {
    ...sent.run.character.skills,
    exploration: { practice: 0, ranks: { scout: 1 } },
  };
  const unscouted = about(sent, at, { kind: "explore" });
  assert.deepEqual(discoveries(advanceMinutes(unscouted, 1)), []);
  assertMet(advanceMinutes(about(sent, at, { kind: "explore" }, skills), 1));
});

test("„Wyczuj” that reveals the tile of the figure brings the craftsman, from the tile itself and from beside it", () => {
  // decision: D-25 "„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character, the tile it stands on included, on which the thing lies, with the discoveries of an exploration"
  const sent = sentOn(beforeZbocze());
  const sense = { kind: "sense", resource: "stick" };
  for (const at of [sent.run.figure.at, beside(sent.run)]) {
    const result = advanceMinutes(about(sent, at, sense), 1);
    assert.equal(
      tileAt(result.state.run.tiles, sent.run.figure.at).revealed,
      true,
      "precondition: the spell reveals the tile of the figure",
    );
    assertMet(result);
  }
});

test("a map run begun with the craftsman known carries no figure and meets nobody, a restart of the map run of the meeting among them", () => {
  // decision: D-543 "In a map run that starts with the archetype already in the Understanding the tile shows no such icon, and nothing happens on it"
  const met = advanceMinutes(sentOn(beforeZbocze()), 20).state;
  for (const state of [restart(met).state, sentOn(end(met).state)]) {
    assert.equal(state.run.figure, null);
    const result = advanceMinutes(state, 20);
    assert.ok(
      result.state.run.tiles.some((tile) => tile.revealed),
      "precondition: the entrance is explored again",
    );
    assert.deepEqual(discoveries(result), []);
    assert.equal(result.state.paused, false);
  }
});

test("a map run ended before the meeting leaves the craftsman unmet, and the next one carries the figure", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands"
  const ended = end(advanceMinutes(sentOn(beforeZbocze()), 19).state).state;
  assert.deepEqual(ended.understanding.archetypes, ["elementalMage"]);
  assert.equal(sentOn(ended).run.figure.archetype, "craftsman");
});

test("a saved map run with the figure meets the craftsman after the load", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands"
  const passed = advanceMinutes(sentOn(beforeZbocze()), 5).state;
  const saved = savedGame(withSaveTime(passed, T0));
  const loaded = loadSavedGame(saved);
  assert.equal(loaded.ok, true, "precondition: the saved game loads");
  assertMet(advanceMinutes(loaded.state, 15));
});

test("a map run of an earning loop on Zbocze carries no figure and meets nobody", () => {
  // decision: D-249 "A map run of an earning loop discovers nothing"
  const open = beforeZbocze();
  const state = completedByAll({
    ...open,
    solvedMaps: [...open.solvedMaps, "slope"],
  });
  const started = startLoop(
    state,
    { mapId: "slope", characterId: 1 },
    T0,
  ).state;
  const passed = advanceLoopRun(started, 1, 20).state;
  const { run } = passed.loops[1];
  assert.equal(run.figure, null);
  assert.ok(
    run.tiles.some((tile) => tile.revealed),
    "precondition: the loop explores the entrance",
  );
  assert.deepEqual(passed.understanding.archetypes, ["elementalMage"]);
});

test("the judging of a program on Zbocze meets nobody", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands"
  const state = beforeZbocze();
  const judging = judgeOnSeeds(state, {
    mapId: "slope",
    characterId: 1,
    programId: 1,
  });
  assert.equal(judging.results.length, 12, "precondition: the judging runs");
  assert.deepEqual(state.understanding.archetypes, ["elementalMage"]);
});
