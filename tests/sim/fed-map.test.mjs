// Las — rozstaje, the first map of the game with those fed (D-1090): its data, written out here, the
// food it keeps out, the recipe its first completion by hand brings, a loop that feeds them caught up
// after the time away, and the other maps' starts, which the map leaves as they were.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { composeMaps, MAPS, ROWS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { catchUp, startLoop } from "../../dist/browser/sim/loop.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

/** One real minute in ms, which is one game minute of an earning loop (D-239). */
const MIN = 60_000;
const S = 1_760_000_800_000;
const IDS = { mapId: "forestCrossroads", characterId: 1 };
const DISH = "mushroomsWithBerries";

/** Eats and feeds those fed from the berries of the map, and waits by them with a few in the backpack. */
const CARING = programFromRules(
  {
    condition: { kind: "satietyBelow", value: 60 },
    action: { kind: "eat", item: "berry" },
  },
  {
    condition: { kind: "fedSatietyBelow", value: 70 },
    action: { kind: "feed", item: "berry" },
  },
  {
    condition: { kind: "itemBelow", item: "berry", value: 4 },
    action: { kind: "walkTo", resource: "berry" },
  },
  {
    condition: { kind: "itemBelow", item: "berry", value: 4 },
    action: { kind: "gather", resource: "berry" },
  },
  {
    condition: { kind: "itemBelow", item: "berry", value: 4 },
    action: { kind: "explore" },
  },
  { condition: { kind: "always" }, action: { kind: "walkToWanderers" } },
);

/**
 * A cook's game in which Las — głębiej, the map that opens Las — rozstaje, is solved and the recipe
 * the latter gives is not held.
 */
function ready() {
  let state = setProgram(newKnowingGame(), CARING).state;
  state = createCharacter(state, "Ola", "cook").state;
  return {
    ...state,
    understanding: {
      ...state.understanding,
      items: state.understanding.items.filter((item) => item !== DISH),
    },
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  };
}

const precondition = () =>
  assert.ok("forestCrossroads" in MAPS, "precondition: the map stands");

test("Las — rozstaje feeds the old man and the girl on its middle tile and asks for 240 minutes of streak and of them fed", () => {
  // decision: D-24 "A map's data may hold those who are fed on it, with their one tile (D-1090), and the dish whose recipe the map gives (D-1006)."
  // decision: D-1090 "Those whom the character feeds on a map stand on one fixed tile of it, which the map's data give together with who they are, the same in every map run, and they are fed on that tile alone."
  precondition();
  // Where its things stand is judged by eye and held by no number.
  const map = structuredClone(MAPS.forestCrossroads);
  delete map.layout;
  delete map.keepsOut;
  assert.deepEqual(map, {
    name: "Las — rozstaje",
    region: "Las",
    kind: "forest",
    time: "afternoon",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -5,
    stepMinutes: 5,
    fed: { at: { col: 2, row: 2 }, people: ["oldMan", "girl"] },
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
    teaches: DISH,
    measuredBy: "cook",
    foodFromChest: "none",
  });
});

test("Las — rozstaje stands right after Zbocze III and before Zbocze — chata", () => {
  // decision: D-466 "Las — rozstaje, which Las — głębiej opens, stands right after Zbocze III, the last of the line of rungs that grows from Zbocze, the map Las — głębiej opened before it, and before Las — polana."
  // decision: D-1351 "In the order of the game maps' data „Zbocze — chata” stands right after „Las — rozstaje”"
  precondition();
  const ids = Object.keys(MAPS);
  const at = ids.indexOf("forestCrossroads");
  assert.equal(ids[at - 1], "slope3");
  assert.equal(ids[at + 1], "slopeHut");
});

test("Las — rozstaje keeps out everything of the data that can be eaten, the carcasses and the meat", () => {
  // decision: D-1092 "The list of items such a map keeps out (D-187) names every such thing the game's data hold"
  precondition();
  const eaten = Object.keys(ITEMS).filter((id) => ITEMS[id].food);
  assert.ok(eaten.includes(DISH), "precondition: the data hold food");
  const keptOut = [...eaten, "wolfCarcass", "bearCarcass", "meat"];
  assert.deepEqual([...MAPS.forestCrossroads.keepsOut].sort(), keptOut.sort());
});

test("a map that asks for those fed and lets all food come from the chest is refused", () => {
  // decision: D-1092 "Nothing that can be eaten, neither a food nor a dish, and no carcass and no meat goes from the chest into a map run on a map that asks in its solving condition for those on it to stay fed (D-136)."
  assert.throws(
    () =>
      composeMaps({
        trial: { ...ROWS.forestCrossroads, foodFromChest: undefined },
      }),
    /trial .*food/,
  );
});

test("a map that asks for those fed may let the dishes in, and no other food, carcass or meat", () => {
  const { trial } = composeMaps({
    trial: { ...ROWS.forestCrossroads, foodFromChest: "dishesOnly" },
  });
  const otherFood = Object.keys(ITEMS).filter(
    (id) => ITEMS[id].food && !ITEMS[id].dish,
  );
  for (const id of ["berry", "driedBerry", "mushroom", "driedMeat"])
    assert.ok(otherFood.includes(id), `precondition: ${id} is food`);
  assert.deepEqual(
    [...trial.keepsOut].sort(),
    [...otherFood, "wolfCarcass", "bearCarcass", "meat"].sort(),
  );
});

test("a map that keeps a resource off the tile of those fed and has none to feed is refused", () => {
  assert.throws(
    () =>
      composeMaps({
        trial: {
          ...ROWS.forestCrossroads,
          fed: undefined,
          solving: { streak: 240 },
          // One resource with the mark is enough.
          resources: [
            { id: "stick", density: 1, stock: 1 },
            { id: "berry", density: 1, stock: 1, offFedTile: true },
          ],
        },
      }),
    /trial .*feed/,
  );
});

test("the first completion of Las — rozstaje by hand brings the recipe of mushrooms with berries", () => {
  // decision: D-1006 "The first completion of a map of the cook brings the recipe that the map's data name into the Understanding"
  precondition();
  const sent = send(ready(), IDS, S).state;
  assert.equal(sent.understanding.items.includes(DISH), false);
  // One minute short of both requirements.
  const near = { ...sent, run: { ...sent.run, streak: 239, fedStreak: 239 } };
  const { state } = advanceMinutes(near, 1);
  assert.deepEqual(state.run.completion, { minute: 1 });
  assert.equal(state.understanding.items.includes(DISH), true);
});

test("a map run of Las — rozstaje and a loop of it caught up after the time away end the same", () => {
  precondition();
  const start = completedByAll({
    ...ready(),
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestCrossroads"],
  });
  for (const minutes of [100, 200]) {
    let open = send(start, IDS, S).state;
    for (let minute = 0; minute < minutes; minute += 1)
      open = advanceMinutes(open, 1).state;
    const looping = withSaveTime(startLoop(start, IDS, S).state, S);
    const { run } = catchUp(looping, S + minutes * MIN).state.loops[1];
    assert.equal(open.run.minute, minutes, "precondition: the run goes on");
    assert.ok(open.run.minutesByAction.feed > 0, "precondition: fed");
    // What the manual run alone holds, such as the copy of its program, is left out.
    const shared = Object.fromEntries(
      Object.keys(run).map((key) => [key, open.run[key]]),
    );
    assert.deepEqual(run, shared);
  }
});

test("a map run on every other map starts from the same seed and tiles as without Las — rozstaje", () => {
  precondition();
  const others = Object.keys(MAPS).filter((id) => id !== "forestCrossroads");
  const starts = () =>
    others.map((mapId) => {
      const game = createCharacter(newKnowingGame(), "Ala").state;
      const { run } = send(
        // Las — rozstaje counts as solved both times, so that the map it opens is open.
        { ...game, solvedMaps: [...others, "forestCrossroads"] },
        { mapId, characterId: 1 },
        S,
      ).state;
      return [mapId, run.seed, run.tiles];
    });
  const withMap = starts();
  const row = MAPS.forestCrossroads;
  delete MAPS.forestCrossroads;
  try {
    assert.deepEqual(withMap, starts());
  } finally {
    MAPS.forestCrossroads = row;
  }
});
