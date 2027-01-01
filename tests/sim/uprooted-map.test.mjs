// Las — wykrot, the second map of the cook, which feeds a lynx and its kitten (D-1090): its data,
// written out here, the food it keeps out, the recipe its completion by hand alone brings, and a
// hungry kitten, which costs the count of those fed and not the map run.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
} from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_800_000;
const IDS = { mapId: "forestUprooted", characterId: 1 };
const DISH = "stew";
const SOLVED = ["forestEdge", "forest", "forestDeep", "forestPack"];

/** A cook's game with Las — wataha, the opener, solved and the recipe of the map not held. */
function ready() {
  const state = createCharacter(newKnowingGame(), "Ola", "cook").state;
  return {
    ...state,
    understanding: {
      ...state.understanding,
      items: state.understanding.items.filter((item) => item !== DISH),
    },
    solvedMaps: SOLVED,
  };
}

/** The map run one game minute short of both requirements. */
const oneShort = (run) => ({ ...run, streak: 359, fedStreak: 359 });

const precondition = () =>
  assert.ok("forestUprooted" in MAPS, "precondition: the map stands");

test("Las — wykrot feeds a lynx and its kitten on its middle tile and asks for 360 minutes of streak and of them fed, with no number of wolves", () => {
  // decision: D-24 "A map's data may hold those who are fed on it, with their one tile (D-1090), and the dish whose recipe the map gives (D-1006)."
  // decision: D-1330 "The solving of „Las — wataha” opens „Las — wykrot”, the cook's second map, and not that of „Las — rozstaje”, the cook's first."
  // decision: D-1330 "The goal of „Las — wykrot” asks for a streak and for those fed to stay fed (D-136) and names no number of attacks beaten, since the meat that feeds them comes from the wolves."
  // decision: D-1090 "Those fed are people or animals, and one set of rules holds for both: „Las — wykrot”, the cook's second map, feeds a lynx and its kitten by the rules of the wanderers of „Las — rozstaje”."
  precondition();
  // Where its things stand is judged by eye and held by no number.
  const map = structuredClone(MAPS.forestUprooted);
  delete map.layout;
  delete map.keepsOut;
  assert.deepEqual(map, {
    name: "Las — wykrot",
    region: "Las",
    kind: "lair",
    time: "morning",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -6,
    stepMinutes: 5,
    fed: { at: { col: 2, row: 2 }, people: ["lynx", "lynxKitten"] },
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
    teaches: DISH,
    measuredBy: "cook",
    foodFromChest: "none",
  });
});

test("Las — wykrot keeps out everything of the data that can be eaten, the carcasses and the meat, and nothing else", () => {
  // decision: D-1092 "The list of items such a map keeps out (D-187) names every such thing the game's data hold"
  precondition();
  const eaten = Object.keys(ITEMS).filter((id) => ITEMS[id].food);
  assert.ok(eaten.includes(DISH), "precondition: the data hold food");
  const keptOut = [...eaten, "wolfCarcass", "bearCarcass", "meat"];
  assert.deepEqual([...MAPS.forestUprooted.keepsOut].sort(), keptOut.sort());
});

test("the first completion of Las — wykrot by hand brings the recipe of the stew", () => {
  // decision: D-1006 "The recipe of „gulasz” is the one that „Las — wykrot” gives, at its first completion by hand."
  precondition();
  const sent = send(ready(), IDS, REAL_MS).state;
  assert.equal(sent.understanding.items.includes(DISH), false);
  const { state } = advanceMinutes({ ...sent, run: oneShort(sent.run) }, 1);
  assert.deepEqual(state.run.completion, { minute: 1 });
  assert.equal(state.understanding.items.includes(DISH), true);
});

test("a completion of Las — wykrot in an earning loop brings no recipe", () => {
  // decision: D-1006 "The recipe of „gulasz” is the one that „Las — wykrot” gives, at its first completion by hand."
  precondition();
  const start = completedByAll({
    ...ready(),
    solvedMaps: [...SOLVED, "forestUprooted"],
  });
  const looping = startLoop(start, IDS, REAL_MS).state;
  const loop = looping.loops[1];
  const short = {
    ...looping,
    loops: { 1: { ...loop, run: oneShort(loop.run) } },
  };
  const passed = advanceLoopRun(short, 1, 1).state;
  assert.deepEqual(passed.loops[1].run.completion, { minute: 1 });
  const taken = endLoopRun(passed, 1, REAL_MS).state;
  assert.equal(taken.understanding.items.includes(DISH), false);
});

test("a hungry kitten of Las — wykrot sets the count of those fed back to 0 and the map run goes on", () => {
  // decision: D-136 "That count falls to zero in a game minute after which one of them is hungry, while the map run goes on and the hungry one neither loses health nor leaves, and with every change or switch of the program that sets the streak to zero."
  precondition();
  const sent = send(ready(), IDS, REAL_MS).state;
  const run = {
    ...oneShort(sent.run),
    fed: [
      { satiety: 100, dish: null },
      { satiety: 30.2, dish: null },
    ],
  };
  const { state, events } = advanceMinutes({ ...sent, run }, 1);
  assert.deepEqual(
    events.filter(({ kind }) => kind === "fedHungry"),
    [{ kind: "fedHungry", minute: 1, person: "lynxKitten" }],
  );
  assert.equal(state.run.fedStreak, 0);
  assert.equal(state.run.streak, 360);
  assert.equal(state.run.completion, null);
  assert.equal(state.run.death, null);
  assert.equal(state.run.fed.length, 2);
  assert.equal(advanceMinutes(state, 1).state.run.minute, 2);
});
