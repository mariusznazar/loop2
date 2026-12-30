// What the first attack of a creature brings (D-143, D-121, D-128): the set of combat with any
// creature, each creature itself, and the bear its two spells. The lists are those of the task written
// out, in the order of the data.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  passRealTime,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  completeRevelation,
  completeUnderstanding,
} from "./understanding-fixture.mjs";

// A real generator state whose next draw is a hit of an attack, as in tests/sim/encounters.test.mjs.
const HIT = 35;

// The Understanding of a new game (D-118).
const START = completeUnderstanding({
  actions: ["explore"],
  conditions: ["always"],
});

const SET_ACTIONS = [
  "strike",
  "throwWeapon",
  "kick",
  "dodge",
  "spark",
  "gust",
  "gale",
  "equip",
];
const SET_CONDITIONS = [
  "staminaBelow",
  "healthBelow",
  "opponentHealthBelow",
  "opponentPrepares",
  "emptyPlace",
  "attackPossibleWithin",
];
const SET_TREES = [
  "oneHandedCombat",
  "kicking",
  "dodging",
  "sparkSpell",
  "gustSpell",
];
const SET = {
  actions: SET_ACTIONS,
  conditions: SET_CONDITIONS,
  trees: SET_TREES,
};

// What the first bear brings to one who knows nothing of the set.
const BEAR_WITH_SET = {
  actions: [
    "strike",
    "throwWeapon",
    "kick",
    "dodge",
    "spark",
    "gust",
    "gale",
    "ember",
    "frost",
    "equip",
  ],
  conditions: SET_CONDITIONS,
  trees: [...SET_TREES, "emberSpell", "frostSpell"],
  creatures: ["bear"],
};

/** Each map by its attacker: the maps the player has solved to reach it and its protected minutes. */
const MAPS_BY_CREATURE = {
  bear: { mapId: "wastelandDen", solved: ["wasteland"], cooldown: 50 },
  wolf: { mapId: "forestPack", solved: ["forestDeep"], cooldown: 90 },
  fox: { mapId: "forestDeep", solved: ["forest"], cooldown: 33 },
};

/** A manual map run one game minute before the first attack of `creature`. */
function beforeTheAttack(creature, understanding) {
  const { mapId, solved, cooldown } = MAPS_BY_CREATURE[creature];
  const created = createCharacter(
    { ...newGame(), solvedMaps: solved },
    "Ala",
  ).state;
  const state = send(created, { mapId, characterId: 1 }, 1000).state;
  return {
    ...state,
    understanding,
    run: {
      ...state.run,
      minute: cooldown,
      attackRandom: HIT,
      current: null,
    },
  };
}

/** The state after the minute of the first attack of `creature`, passed as the open game passes it. */
function attackedBy(creature, understanding) {
  const before = beforeTheAttack(creature, understanding);
  const after = passRealTime(before, 1000);
  assert.ok(
    after.events.some((event) => event.kind === "attacked"),
    "precondition: the minute holds an attack",
  );
  return { before, ...after };
}

test("the first attack of the bear, met before any wolf, brings the set of combat, the bear, „Żar” and „Szron” in its minute, stops the game before the first turn and writes no rule", () => {
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
  // decision: D-143 "It brings the action „Załóż” and the condition „Miejsce wyposażenia” into the Understanding with them."
  // decision: D-143 "The discovery leaves writing combat rules to the player; the game adds no rule at this attack"
  // decision: D-143 "The first attack of any creature brings the spells „Iskra” and „Podmuch” into the Understanding as well."
  // decision: D-143 "With them come „Rzuć” and the condition „Czas do możliwej napaści”, which branches of the trees that enter then open (D-195)."
  // decision: D-143 "The first attack of any creature brings the condition „Przeciwnik szykuje” (D-1242) into the Understanding as well."
  // decision: D-143 "The first attack of any creature brings the condition „Wytrzymałość” (D-151) into the Understanding too, to every character."
  // decision: D-121 "The first attack of the bear brings the bear and the spells „Żar” and „Szron”, beside what the first attack of any creature brings (D-143)."
  const { before, state } = attackedBy("bear", START);
  assert.deepEqual(state.discovery, completeRevelation(BEAR_WITH_SET));
  assert.equal(state.paused, true);
  assert.equal(state.run.minute, 51);
  assert.equal(state.run.lastCombat.result, null);
  assert.deepEqual(state.run.copy.program, before.run.copy.program);
});

test("after the bear the first attack of the wolf brings the wolf alone", () => {
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn"
  const known = attackedBy("bear", START).state.understanding;
  const { state } = attackedBy("wolf", known);
  assert.deepEqual(
    state.discovery,
    completeRevelation({ creatures: ["wolf"] }),
  );
  assert.equal(state.paused, true);
});

test("the first attack of the fox brings the set of combat and the fox to one who lacks the set", () => {
  // decision: D-143 "The first attack of any creature brings „Uderz”"
  const { state } = attackedBy("fox", START);
  assert.deepEqual(
    state.discovery,
    completeRevelation({ ...SET, creatures: ["fox"] }),
  );
});

test("the first attack of the fox brings the fox alone to one who holds the set", () => {
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox"
  const known = attackedBy("wolf", START).state.understanding;
  const { state } = attackedBy("fox", known);
  assert.deepEqual(state.discovery, completeRevelation({ creatures: ["fox"] }));
});

test("an attack of a known creature by one who holds the set stops nothing", () => {
  // decision: D-143 "The discovery leaves writing combat rules to the player; the game adds no rule at this attack, and later attacks of an already known creature leave time running unless the minute discovers something else"
  const known = attackedBy("bear", START).state.understanding;
  const { state, events } = attackedBy("bear", known);
  assert.ok(!events.some((event) => event.kind === "discovered"));
  assert.equal(state.paused, false);
  assert.equal(state.discovery, null);
});

test("an earning loop's map run attacked by the bear discovers nothing", () => {
  // decision: D-249 "A map run of an earning loop discovers nothing: the Understanding and the program stay as they stand, game time goes on, and the game writes no program rule at a discovery, and the player discovers what the character met in a manual map run"
  const created = createCharacter(
    setProgram(newGame(), programFromRules()).state,
    "Ala",
  ).state;
  const state = completedByAll({
    ...created,
    solvedMaps: ["wasteland", "wastelandDen"],
  });
  let loop = startLoop(
    state,
    { mapId: "wastelandDen", characterId: 1 },
    1000,
  ).state;
  let attacked = false;
  for (let minute = 0; minute < 400 && !attacked; minute++) {
    loop = advanceLoopRun(loop, 1, 1).state;
    attacked = loop.loops[1].run.activeCombat !== null;
  }
  assert.ok(attacked, "precondition: the earning loop's map run is attacked");
  assert.deepEqual(loop.understanding, state.understanding);
  assert.equal(loop.discovery, null);
  assert.equal(loop.paused, false);
});
