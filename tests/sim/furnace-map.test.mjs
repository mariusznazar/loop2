// Zbocze — stary piec, the first map of the game with a furnace (D-993, D-997): its data, written out
// here, a map run on it whose furnace burns through a save and through the time away, and what the
// strict load refuses of its furnace.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { catchUp, startLoop } from "../../dist/browser/sim/loop.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

/** One real minute in ms, which is one game minute of an earning loop (D-239). */
const MIN = 60_000;
const S = 1_760_000_800_000;
const IDS = { mapId: "slopeFurnace", characterId: 1 };
const AT = offsetToAxial(2, 2);

/** Walks to the furnace, lights it, feeds it while its time runs low and there are sticks, and waits. */
const TENDING = {
  ...programFromRules(
    {
      condition: { kind: "awayFromFurnace" },
      action: { kind: "walkToFurnace" },
    },
    {
      condition: { kind: "furnaceLeftBelow", value: 1 },
      action: { kind: "lightFurnace" },
    },
    {
      condition: { kind: "furnaceLeftBelow", value: 20 },
      action: { kind: "feedFurnace", item: "stick" },
    },
  ),
  tripPlan: {
    take: [
      { item: "stick", count: 4 },
      { item: "flint", count: 1 },
    ],
    bring: [],
  },
};

/** A craftsman who has completed the map himself, with four sticks and a flint in the chest. */
function ready() {
  let state = setProgram(newKnowingGame(), TENDING).state;
  state = createCharacter(state, "Kuba", "craftsman").state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "slopeGully", "slopeFurnace"],
    team: {
      ...state.team,
      chest: { pieces: { stick: 4, flint: 1 } },
      chestPieces: [pieceOfKind("flint")],
    },
  });
}

/** The manual map run after `minutes` game minutes passed one by one in the open game. */
function openedFor(minutes) {
  let { state } = send(ready(), IDS, S);
  for (let minute = 0; minute < minutes; minute += 1)
    state = advanceMinutes(state, 1).state;
  return state;
}

test("Zbocze — stary piec asks for a sword made at its furnace and a streak of 240, and keeps out swords, ore and iron pickaxes", () => {
  // decision: D-997 "A map with a furnace asks in its solving condition for a time of survival too, a streak (D-136), beside what is made at the furnace."
  assert.ok("slopeFurnace" in MAPS, "precondition: the map stands in the data");
  // Its look is judged by eye and held by no number.
  const map = structuredClone(MAPS.slopeFurnace);
  for (const look of ["layout", "time", "weather"]) delete map[look];
  assert.deepEqual(map, {
    name: "Zbocze — stary piec",
    region: "Zbocze",
    kind: "slope",
    width: 5,
    height: 5,
    entrance: null,
    furnace: { col: 2, row: 2 },
    ambientTemperature: -10,
    stepMinutes: 8,
    resources: [
      { id: "ore", density: 0.75, stock: 3 },
      { id: "stick", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: {
      streak: 240,
      madeHere: { items: [{ item: "sword", count: 1 }] },
    },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 1 miecz zrobiony na tej mapie, który postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i miecz z rudy, zrobiony w starym piecu, który trzeba rozpalić i podtrzymywać.",
    completionText: "Zbocze — stary piec rozwiązane",
    opensAfter: "slopeGully",
    keepsOut: ["sword", "ore", "ironPickaxe"],
    measuredBy: "craftsman",
  });
});

test("Zbocze — stary piec stands after Zbocze — żleb II, right after Zbocze — hala, and before Las — matecznik", () => {
  // decision: D-466 "Zbocze — stary piec, which Zbocze — żleb opens, stands after Zbocze — żleb II, the rung that Zbocze — żleb opened before it, right after Zbocze — hala, and before Las — matecznik."
  const ids = Object.keys(MAPS);
  const at = ids.indexOf("slopeFurnace");
  assert.ok(at >= 0, "precondition: the map stands in the data");
  assert.equal(ids[at - 1], "slopeAlp");
  assert.equal(ids[at - 2], "slopeGully2");
  assert.ok(ids.indexOf("forestLair") > at);
});

test("a map run with a lit furnace comes back from a save as it was", () => {
  const state = openedFor(60);
  const { at, minutesLeft } = state.run.furnace;
  assert.deepEqual(at, AT);
  assert.ok(minutesLeft > 0, "precondition: the furnace burns");
  const loaded = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, S)))),
  );
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.run, state.run);
});

test("a map run with a lit furnace caught up after the time away ends as the same run passed minute by minute", () => {
  // At 60 minutes the furnace burns; at 180 the four sticks are gone and it has burnt out.
  for (const [minutes, burns] of [
    [60, true],
    [180, false],
  ]) {
    const looping = withSaveTime(startLoop(ready(), IDS, S).state, S);
    const { run } = catchUp(looping, S + minutes * MIN).state.loops[1];
    const { run: open } = openedFor(minutes);
    assert.equal(open.minute, minutes, "precondition: the run goes on");
    assert.equal(open.furnace.minutesLeft > 0, burns, "precondition");
    assert.ok(open.minutesByAction.lightFurnace > 0, "precondition: lit");
    // What the manual run alone holds, such as the copy of its program, is left out.
    const shared = Object.fromEntries(
      Object.keys(run).map((key) => [key, open[key]]),
    );
    assert.deepEqual(run, shared);
  }
});

test("a saved furnace on another tile, with embers beside its fire or with impossible minutes is refused", () => {
  // invariant: save-version
  const open = savedGame(withSaveTime(openedFor(60), S));
  const looping = savedGame(
    catchUp(withSaveTime(startLoop(ready(), IDS, S).state, S), S + 60 * MIN)
      .state,
  );
  const burning = { at: AT, minutesLeft: 10, emberMinutesLeft: 0 };
  const cold = { at: AT, minutesLeft: 0, emberMinutesLeft: 0 };
  for (const [source, runOf] of [
    [open, (game) => game.run],
    [looping, (game) => game.loops[1].run],
  ]) {
    const loaded = (furnace) => {
      const document = JSON.parse(JSON.stringify(source));
      runOf(document.game).furnace = furnace;
      return loadSavedGame(document);
    };
    for (const furnace of [burning, cold, { ...cold, emberMinutesLeft: 60 }])
      assert.equal(loaded(furnace).ok, true, JSON.stringify(furnace));
    for (const furnace of [
      null,
      { ...burning, at: offsetToAxial(2, 1) },
      { ...burning, emberMinutesLeft: 1 },
      { ...burning, minutesLeft: -1 },
      { ...burning, minutesLeft: 1.5 },
      { ...burning, minutesLeft: "10" },
      { ...cold, emberMinutesLeft: -1 },
      { ...cold, emberMinutesLeft: 0.5 },
    ])
      assert.deepEqual(
        loaded(furnace),
        { ok: false, reason: "shape" },
        JSON.stringify(furnace),
      );
  }
});
