import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  hexDistance,
  neighbours,
  offsetToAxial,
  sameHex,
} from "../../dist/browser/sim/hex.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionFeasible } from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { withEdgeSolved } from "./understanding-fixture.mjs";

// The campfire, the burning stick and eating (D-26, D-63, D-68, D-69, D-71, D-72). Every number
// below is written out by hand from the numbers of D-387: crafting lasts 20 game minutes and uses
// 6 sticks, lighting a campfire 5 minutes and 2 sticks and gives it 60 minutes of burning,
// lighting a stick 5 minutes and the stick, which burns 3 minutes, feeding 5 minutes and one
// stick, which adds 20 minutes, eating 5 minutes and one berry, which gives 25 satiety, not above
// 100. In an air of 0 °C the body cools by 0.0004 × 20 + 0.00004 × 20² = 0.024 °C a
// minute; a burning campfire warms the character on its tile by 0.5 °C and a burning stick by
// 0.15 °C a minute.

const mapId = "forest";
/** Las with an air of 0 °C, at which the body cools by 0.024 °C a minute, whatever air its data gives. */
const forest = { ...MAPS[mapId], ambientTemperature: 0 };
// The first character a new game creates takes the id 1.
const characterId = 1;
const [stick, berry, moss] = forest.resources.map((resource) => resource.id);
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);

const ALWAYS = { kind: "always" };
const WANDER = { kind: "wander" };
const CRAFT = { kind: "craftCampfire" };
const LIGHT_CAMPFIRE = { kind: "lightCampfire" };
const LIGHT_ITEM = { kind: "lightItem", item: stick };
const FEED = { kind: "feedCampfire", item: stick };
const EAT = { kind: "eat", item: berry };
const TO_CAMPFIRE = { kind: "walkToCampfire" };
const NEW_ACTIONS = [CRAFT, LIGHT_CAMPFIRE, LIGHT_ITEM, FEED, EAT, TO_CAMPFIRE];
const rule = (condition, action) => ({ condition, action });
const IDLE = programFromRules();

const body = (temperature, satiety, health) => ({
  temperature,
  satiety,
  health,
});

/** A map run of Las at minute 0 with no program rules, with the given fields replaced. */
function handMade(fields = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId });
  return { ...run, ...fields };
}

/** The run with the character's tile revealed or not. */
function revealedHere(run, revealed) {
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed } : tile,
    ),
  };
}

/** A backpack holding the given pieces and nothing else. */
function backpackOf(run, pieces) {
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return { ...backpack, ...pieces };
}

function carrying(run, pieces) {
  return {
    ...run,
    character: { ...run.character, backpack: backpackOf(run, pieces) },
  };
}

/**
 * A revealed entrance, the given backpack and campfires, and a body at 5 °C, so that warmth shows
 * minute by minute, far below the cap of 37.0 °C.
 */
function at(pieces = {}, campfires = [], revealed = true) {
  return carrying(
    revealedHere(handMade({ campfires, body: body(5, 100, 100) }), revealed),
    pieces,
  );
}

/** The run at a free minute: its current activity is a wait ending at the next minute. */
function freeNextMinute(run) {
  return {
    ...run,
    current: {
      activity: { kind: "wait" },
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

/** The run with `action` as its current activity, ending in the next minute. */
function endingNext(run, action) {
  return {
    ...run,
    current: {
      activity: ruleActivity(action),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

/** The run after `minutes` game minutes, each one step, with `stepProgram`. */
function after(run, minutes, stepProgram = IDLE) {
  let current = run;
  for (let i = 0; i < minutes; i += 1)
    current = stepMinute(current, forest, stepProgram).run;
  return current;
}

/** The minutes, from `run.minute + 1` on, in which the body warmed rather than cooled. */
function warmMinutes(run, minutes) {
  const warm = [];
  let current = run;
  for (let i = 0; i < minutes; i += 1) {
    const next = stepMinute(current, forest, IDLE).run;
    if (next.body.temperature > current.body.temperature)
      warm.push(next.minute);
    current = next;
  }
  return warm;
}

const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** A campfire on the given tile with no embers and none used, unless its embers are given (D-1024). */
const fire = (at, minutesLeft) => ({
  at,
  minutesLeft,
  emberMinutesLeft: 0,
  embersUsed: false,
});

/** A campfire on the entrance; its embers are none unless given, and unused (D-1024). */
const burning = (minutesLeft, emberMinutesLeft = 0, embersUsed = false) => [
  { at: entrance, minutesLeft, emberMinutesLeft, embersUsed },
];

test("the six actions are on the closed list with their labels and minutes", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  // decision: D-63 "A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk: the actions „Zapal — ognisko” and „Zapal — {rzecz}”"
  const listed = Object.fromEntries(
    NEW_ACTIONS.map(({ kind }) => [
      kind,
      [ACTIONS[kind]?.label, ACTIONS[kind]?.minutes],
    ]),
  );
  assert.deepEqual(listed, {
    craftCampfire: ["Wytwórz — ognisko", 20],
    lightCampfire: ["Zapal — ognisko", 5],
    lightItem: ["Zapal", 5],
    feedCampfire: ["Zasil", 5],
    eat: ["Zjedz", { fromTarget: "food" }],
    walkToCampfire: ["Idź — ognisko", null],
  });
  for (const { kind } of NEW_ACTIONS)
    assert.ok(ACTIONS[kind].status.length > 0, `${kind} has a status text`);
});

test("„Wytwórz — ognisko” is feasible on a revealed tile without a campfire, with 6 sticks", () => {
  // decision: D-26 "A tile holds at most one campfire, which warms only that tile"
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-72 "A character crafts a campfire and lights a stick on a revealed tile"
  assert.equal(actionFeasible(at({ [stick]: 6 }), CRAFT), true);
  assert.equal(actionFeasible(at({ [stick]: 9 }), CRAFT), true);
  assert.equal(
    actionFeasible(at({ [stick]: 5, [berry]: 4 }), CRAFT),
    false,
    "5 sticks",
  );
  assert.equal(
    actionFeasible(at({ [stick]: 6 }, [], false), CRAFT),
    false,
    "a tile not revealed",
  );
  for (const minutesLeft of [0, 30]) {
    assert.equal(
      actionFeasible(at({ [stick]: 6 }, burning(minutesLeft)), CRAFT),
      false,
      `a campfire with ${minutesLeft} minutes already stands here`,
    );
  }
  const away = neighbours(handMade().tiles, entrance)[0].at;
  assert.equal(
    actionFeasible(at({ [stick]: 6 }, [{ at: away, minutesLeft: 0 }]), CRAFT),
    true,
    "a campfire on another tile",
  );
});

test("„Zapal — ognisko” is feasible at a campfire here that is not burning, with 2 sticks", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-68 "A campfire that burns out stays on its tile, extinguished, and can be lit again"
  assert.equal(
    actionFeasible(at({ [stick]: 2 }, burning(0)), LIGHT_CAMPFIRE),
    true,
  );
  assert.equal(
    actionFeasible(at({ [stick]: 1 }, burning(0)), LIGHT_CAMPFIRE),
    false,
    "1 stick",
  );
  assert.equal(
    actionFeasible(at({ [stick]: 2 }, burning(12)), LIGHT_CAMPFIRE),
    false,
    "already burning",
  );
  assert.equal(
    actionFeasible(at({ [stick]: 2 }), LIGHT_CAMPFIRE),
    false,
    "no campfire",
  );
  const away = neighbours(handMade().tiles, entrance)[0].at;
  assert.equal(
    actionFeasible(
      at({ [stick]: 2 }, [{ at: away, minutesLeft: 0 }]),
      LIGHT_CAMPFIRE,
    ),
    false,
    "a campfire on another tile",
  );
});

test("„Zapal — Patyk” is feasible on a revealed tile with a stick, and nowhere else", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-72 "A character crafts a campfire and lights a stick on a revealed tile"
  assert.equal(actionFeasible(at({ [stick]: 1 }), LIGHT_ITEM), true);
  assert.equal(
    actionFeasible(at({ [stick]: 1 }, burning(30)), LIGHT_ITEM),
    true,
    "beside a campfire too",
  );
  assert.equal(
    actionFeasible(at({ [stick]: 1 }, [], false), LIGHT_ITEM),
    false,
    "a tile not revealed",
  );
  assert.equal(
    actionFeasible(at({ [berry]: 3, [moss]: 2 }), LIGHT_ITEM),
    false,
    "nothing that can be lit",
  );
});

test("„Zasil — Patyk” is feasible at a burning campfire here, with a piece of fuel", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-69 "Each feeding of a campfire burning at the feeding's start adds, at the feeding's end, its minutes of burning"
  assert.equal(actionFeasible(at({ [stick]: 1 }, burning(1)), FEED), true);
  assert.equal(
    actionFeasible(at({ [stick]: 1 }, burning(0)), FEED),
    false,
    "extinguished",
  );
  assert.equal(
    actionFeasible(at({ [berry]: 2 }, burning(30)), FEED),
    false,
    "no fuel",
  );
  assert.equal(actionFeasible(at({ [stick]: 1 }), FEED), false, "no campfire");
  const away = neighbours(handMade().tiles, entrance)[0].at;
  assert.equal(
    actionFeasible(at({ [stick]: 1 }, [{ at: away, minutesLeft: 30 }]), FEED),
    false,
    "a campfire on another tile",
  );
});

test("„Zjedz — Jagoda” is feasible with a piece of food, and not without", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  assert.equal(actionFeasible(at({ [berry]: 1 }), EAT), true);
  assert.equal(
    actionFeasible(at({ [berry]: 1 }, [], false), EAT),
    true,
    "on a tile not revealed too",
  );
  assert.equal(actionFeasible(at({ [stick]: 5 }), EAT), false);
  assert.equal(actionFeasible(at(), EAT), false);
});

test("each action lasts its minutes and takes nothing from the backpack at its start", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  const cases = [
    [CRAFT, at({ [stick]: 6 }), 20],
    [LIGHT_CAMPFIRE, at({ [stick]: 2 }, burning(0)), 5],
    [LIGHT_ITEM, at({ [stick]: 1 }), 5],
    [FEED, at({ [stick]: 1 }, burning(30)), 5],
    [EAT, at({ [berry]: 1 }), 5],
  ];
  for (const [action, run, minutes] of cases) {
    const begun = stepMinute(
      freeNextMinute(run),
      forest,
      programFromRules(rule(ALWAYS, action)),
    ).run;
    assert.deepEqual(begun.current.activity.action, action, action.kind);
    assert.equal(begun.current.startMinute, 1, action.kind);
    assert.equal(begun.current.endMinute, 1 + minutes, action.kind);
    assert.equal(begun.current.stepTo, null, action.kind);
    assert.deepEqual(
      begun.character.backpack,
      run.character.backpack,
      action.kind,
    );
  }
});

test("crafting puts an unlit campfire on the tile at its end and uses 6 sticks", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  const run = after(endingNext(at({ [stick]: 8, [berry]: 1 }), CRAFT), 1);
  assert.deepEqual(run.campfires, burning(0));
  assert.deepEqual(
    run.character.backpack,
    backpackOf(run, { [stick]: 2, [berry]: 1 }),
  );
  assert.equal(run.body.temperature, 4.976, "an unlit campfire warms nothing");
  assert.equal(after(run, 1).body.temperature, 4.952);
});

test("a campfire lit in minute m warms from minute m + 1 for 60 minutes and uses 2 sticks", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  // decision: D-68 "A campfire that burns out stays on its tile, extinguished"
  const lit = after(
    endingNext(at({ [stick]: 3 }, burning(0)), LIGHT_CAMPFIRE),
    1,
  );
  assert.equal(lit.minute, 1);
  assert.deepEqual(lit.campfires, burning(60));
  assert.deepEqual(lit.character.backpack, backpackOf(lit, { [stick]: 1 }));
  assert.equal(lit.body.temperature, 4.976, "minute 1 only cools");
  assert.deepEqual(warmMinutes(lit, 70), range(2, 61));
  const at61 = after(lit, 60);
  assert.equal(at61.body.temperature, 33.536);
  assert.deepEqual(at61.campfires, burning(0, 60));
});

test("lighting and feeding land on the campfire of the character's tile alone", () => {
  // decision: D-69 "Each feeding of a campfire burning at the feeding's start adds, at the feeding's end, its minutes of burning"
  const away = neighbours(handMade().tiles, entrance)[0].at;
  const lit = after(
    endingNext(
      at({ [stick]: 2 }, [fire(away, 0), fire(entrance, 0)]),
      LIGHT_CAMPFIRE,
    ),
    1,
  );
  assert.deepEqual(lit.campfires, [fire(away, 0), fire(entrance, 60)]);
  const fed = after(
    endingNext(at({ [stick]: 1 }, [fire(entrance, 10), fire(away, 10)]), FEED),
    1,
  );
  assert.deepEqual(fed.campfires, [fire(entrance, 29), fire(away, 9)]);
});

test("a stick lit in minute m burns on the tile, warms in minutes m + 1 to m + 3 and is used", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  const lit = after(endingNext(at({ [stick]: 2 }), LIGHT_ITEM), 1);
  assert.deepEqual(lit.burningItems, [
    { item: stick, at: entrance, minutesLeft: 3 },
  ]);
  assert.deepEqual(lit.character.backpack, backpackOf(lit, { [stick]: 1 }));
  assert.deepEqual(warmMinutes(lit, 10), [2, 3, 4]);
  assert.deepEqual(after(lit, 3).burningItems, []);
});

test("feeding a burning campfire adds 20 minutes, without a cap, and uses one stick", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  // decision: D-69 "Each feeding of a campfire burning at the feeding's start adds, at the feeding's end, its minutes of burning"
  for (const [left, expected] of [
    [150, 169],
    [1000, 1019],
  ]) {
    const fed = after(endingNext(at({ [stick]: 2 }, burning(left)), FEED), 1);
    assert.deepEqual(fed.campfires, burning(expected), `${left} minutes left`);
    assert.deepEqual(fed.character.backpack, backpackOf(fed, { [stick]: 1 }));
  }
});

test("a feeding during which the campfire burns out makes it burn 20 minutes again", () => {
  // decision: D-69 "Each feeding of a campfire burning at the feeding's start adds, at the feeding's end, its minutes of burning"
  // decision: D-68 "A campfire that burns out stays on its tile, extinguished"
  // Minute 1: the campfire drops to 3 and the feeding starts; minutes 2–4 burn it out; minute 6
  // ends the feeding on the extinguished campfire.
  const start = freeNextMinute(at({ [stick]: 1 }, burning(4)));
  const feeding = programFromRules(rule(ALWAYS, FEED));
  const at1 = after(start, 1, feeding);
  assert.deepEqual(at1.current.activity.action, FEED);
  assert.equal(at1.current.endMinute, 6);
  const at5 = after(at1, 4, feeding);
  // Minute 4 puts it out with 60 embers; minute 5 leaves 59 of them.
  assert.deepEqual(at5.campfires, burning(0, 59));
  const at6 = after(at5, 1, feeding);
  assert.deepEqual(at6.campfires, burning(20));
  assert.deepEqual(at6.character.backpack, backpackOf(at6, {}));
  assert.deepEqual(warmMinutes(at6, 30), range(7, 26));
});

test("eating adds 25 satiety at its end, not above 100, and uses a berry", () => {
  // decision: D-59 "Warming raises a character's body temperature up to its starting body temperature, and eating raises its satiety up to its starting satiety"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  for (const [satiety, expected] of [
    [50, 74.4],
    [76, 100],
    [90, 100],
  ]) {
    const run = endingNext(
      { ...at({ [berry]: 2, [stick]: 1 }), body: body(36, satiety, 100) },
      EAT,
    );
    const eaten = after(run, 1);
    assert.equal(eaten.body.satiety, expected, `satiety ${satiety}`);
    assert.deepEqual(
      eaten.character.backpack,
      backpackOf(eaten, { [berry]: 1, [stick]: 1 }),
    );
  }
});

test("„Idź — ognisko” takes one move toward the nearest campfire, in the minutes of the tile it enters", () => {
  // decision: D-26 "A program points at a thing of the world only as the nearest known one of its kind, counted in game minutes of walking"
  const near = neighbours(handMade().tiles, entrance)[0];
  const far = offsetToAxial(3, 3);
  assert.equal(hexDistance(far, entrance), 3);
  const run = freeNextMinute(at({}, [fire(far, 0), fire(near.at, 0)]));
  const next = stepMinute(
    run,
    forest,
    programFromRules(rule(ALWAYS, TO_CAMPFIRE)),
  ).run;
  assert.deepEqual(next.current.activity.action, TO_CAMPFIRE);
  assert.equal(next.current.startMinute, 1);
  assert.equal(next.current.endMinute, 1 + near.stepMinutes);
  assert.deepEqual(next.current.stepTo, near.at);
  const arrived = after(next, near.stepMinutes);
  assert.deepEqual(arrived.character.at, near.at);
});

test("„Idź — ognisko” walks to a far campfire step by step and stays there", () => {
  // decision: D-25 "A move onto a neighbouring tile is an ordinary action of the character, after which the program picks a program rule anew, as after any action of the character"
  // decision: D-26 "An action of the character that goes to a thing of the world can be carried out where a thing of its kind is known and the character does not stand on one, and nowhere else"
  const far = offsetToAxial(3, 3);
  const walking = programFromRules(rule(ALWAYS, TO_CAMPFIRE));
  let run = freeNextMinute(at({}, [{ at: far, minutesLeft: 30 }]));
  const distances = [];
  for (let i = 0; i < 40; i += 1) {
    const next = stepMinute(run, forest, walking).run;
    if (!sameHex(next.character.at, run.character.at))
      distances.push(hexDistance(next.character.at, far));
    run = next;
  }
  assert.deepEqual(distances, [2, 1, 0]);
  assert.deepEqual(run.character.at, far);
  assert.equal(run.current.activity.kind, "wait");
});

test("„Idź — ognisko” cannot be carried out where there is no campfire or on a campfire's tile", () => {
  // decision: D-26 "An action of the character that goes to a thing of the world can be carried out where a thing of its kind is known and the character does not stand on one, and nowhere else"
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  const away = neighbours(handMade().tiles, entrance)[0].at;
  assert.equal(actionFeasible(at(), TO_CAMPFIRE), false, "none");
  for (const minutesLeft of [0, 30]) {
    assert.equal(
      actionFeasible(at({}, [{ at: away, minutesLeft }]), TO_CAMPFIRE),
      true,
      `a campfire with ${minutesLeft} minutes on another tile`,
    );
    assert.equal(
      actionFeasible(
        at({}, [
          { at: away, minutesLeft: 30 },
          { at: entrance, minutesLeft },
        ]),
        TO_CAMPFIRE,
      ),
      false,
      `standing on a campfire with ${minutesLeft} minutes`,
    );
  }
});

test("„Idź — ognisko” is passed over on a campfire's tile, and the next program rule is picked", () => {
  // decision: D-26 "An action of the character that goes to a thing of the world can be carried out where a thing of its kind is known and the character does not stand on one, and nowhere else"
  const away = neighbours(handMade().tiles, entrance)[0].at;
  const run = freeNextMinute(at({}, [fire(entrance, 0), fire(away, 0)]));
  const next = stepMinute(
    run,
    forest,
    programFromRules(rule(ALWAYS, TO_CAMPFIRE), rule(ALWAYS, WANDER)),
  ).run;
  assert.deepEqual(next.current.activity.action, WANDER);
});

test("the action ending in the minute of death takes no effect", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // Health 0.35 and chilled: the minute's body kills the character before the berry lands.
  const run = endingNext(
    { ...at({ [berry]: 1 }), body: body(34, 50, 0.35) },
    EAT,
  );
  const dead = after(run, 1);
  assert.deepEqual(dead.death, { minute: 1, cause: "cold" });
  assert.equal(dead.body.satiety, 49.4);
  assert.deepEqual(dead.character.backpack, run.character.backpack);
});

/** The program a game state holds: the copy during a map run, else the only program of the list. */
function heldProgram(state) {
  return state.run === null
    ? state.programs[0].program
    : state.run.copy.program;
}

test("the program check takes the six actions before sending and during a map run", () => {
  // decision: D-23 "Which piece of an item an action uses — which of the sticks of the backpack goes into a campfire — the simulation chooses, not the program"
  const rules = NEW_ACTIONS.map((action) => rule(ALWAYS, action));
  const during = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId, characterId },
    1760000000000,
  ).state;
  for (const state of [newGame(), during]) {
    const input = programFromRules(...rules);
    assert.deepEqual(heldProgram(setProgram(state, input).state), input);
  }
  // A lighting of a campfire takes no item, so the stick named beside it is dropped.
  const withField = setProgram(
    newGame(),
    programFromRules(rule(ALWAYS, { ...LIGHT_CAMPFIRE, item: stick })),
  );
  assert.deepEqual(
    heldProgram(withField.state),
    programFromRules(rule(ALWAYS, LIGHT_CAMPFIRE)),
  );
});

// The spell Płomyk: „Zapal — ognisko” and „Zapal — Patyk” paid with nature energy besides their
// sticks (D-63, D-71, D-175, D-176, D-177, D-377). Every number is written out by hand: each
// lighting costs 10 nature energy, a campfire and a stick alike; energy equal to the price is
// enough; the energy is taken when the lighting finishes, together with its sticks; a game minute
// whose satiety after its fall of 0.6 is 60 or above gives back 0.5 energy, not above the cap of
// 100, in the body's step, before the finishing action takes effect.

/** The run with the given nature energy and a body at 5 °C of the given satiety. */
function withEnergy(run, natureEnergy, satiety = 100) {
  return { ...run, natureEnergy, body: body(5, satiety, 100) };
}

test("Płomyk can be cast with nature energy reaching its price of 10, and not with less", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price"
  // decision: D-175 "Each spell costs the mage nature energy, which comes back by itself only while the mage is well fed; empty nature energy closes the spells"
  const cases = [
    [LIGHT_CAMPFIRE, at({ [stick]: 2 }, burning(0))],
    [LIGHT_ITEM, at({ [stick]: 1 })],
  ];
  for (const [action, run] of cases) {
    for (const [energy, feasible] of [
      [100, true],
      [10, true],
      [9.5, false],
      [0, false],
    ])
      assert.equal(
        actionFeasible(withEnergy(run, energy), action),
        feasible,
        `${action.kind} with ${energy}`,
      );
  }
  // An action that is no spell needs no nature energy.
  for (const [action, run] of [
    [CRAFT, at({ [stick]: 6 })],
    [FEED, at({ [stick]: 1 }, burning(30))],
    [EAT, at({ [berry]: 1 })],
  ])
    assert.equal(actionFeasible(withEnergy(run, 0), action), true, action.kind);
});

test("with too little nature energy the program passes over a „Zapal” rule to the next one", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one"
  const program = programFromRules(
    rule(ALWAYS, LIGHT_ITEM),
    rule(ALWAYS, WANDER),
  );
  const short = stepMinute(
    freeNextMinute(withEnergy(at({ [stick]: 1 }), 5, 50)),
    forest,
    program,
  ).run;
  assert.deepEqual(short.current.activity, {
    kind: "rule",
    ruleId: 2,
    action: WANDER,
  });
  const enough = stepMinute(
    freeNextMinute(withEnergy(at({ [stick]: 1 }), 10, 50)),
    forest,
    program,
  ).run;
  assert.deepEqual(enough.current.activity, {
    kind: "rule",
    ruleId: 1,
    action: LIGHT_ITEM,
  });
});

test("a finished lighting takes its sticks and 10 nature energy together, a campfire and a stick alike", () => {
  // decision: D-63 "A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk"
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes"
  // decision: D-175 "Each spell costs the mage nature energy"
  // Satiety 50 falls to 49.4, below 60: no energy comes back in the minute.
  const campfire = after(
    endingNext(
      withEnergy(at({ [stick]: 3 }, burning(0)), 50, 50),
      LIGHT_CAMPFIRE,
    ),
    1,
  );
  assert.deepEqual(campfire.campfires, burning(60));
  assert.deepEqual(
    campfire.character.backpack,
    backpackOf(campfire, { [stick]: 1 }),
  );
  assert.equal(campfire.natureEnergy, 40);
  const lit = after(
    endingNext(withEnergy(at({ [stick]: 2 }), 50, 50), LIGHT_ITEM),
    1,
  );
  assert.equal(lit.burningItems.length, 1);
  assert.deepEqual(lit.character.backpack, backpackOf(lit, { [stick]: 1 }));
  assert.equal(lit.natureEnergy, 40);
});

test("the energy of a lighting is taken when it finishes, not while it goes on", () => {
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes"
  const program = programFromRules(rule(ALWAYS, LIGHT_ITEM));
  let run = freeNextMinute(withEnergy(at({ [stick]: 1 }), 50, 50));
  const energies = [];
  for (let minute = 1; minute <= 6; minute += 1) {
    run = stepMinute(run, forest, program).run;
    energies.push(run.natureEnergy);
  }
  // Picked in minute 1, it lasts 5 minutes and finishes in minute 6.
  assert.deepEqual(energies, [50, 50, 50, 50, 50, 40]);
});

test("a mage with full nature energy who finishes a lighting has 90 after that minute", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-377 "In a game minute outside combat in which the mage's satiety, taken after its fall in that minute, is at least 60, the mage's nature energy comes back by 0.5, up to its cap"
  // D-71: the minute's 0.5 comes back before the lighting takes effect, so it is lost at the cap.
  const full = after(
    endingNext(withEnergy(at({ [stick]: 1 }), 100), LIGHT_ITEM),
    1,
  );
  assert.equal(full.natureEnergy, 90);
  const half = after(
    endingNext(withEnergy(at({ [stick]: 1 }), 50), LIGHT_ITEM),
    1,
  );
  assert.equal(half.natureEnergy, 40.5);
});

test("a lighting that takes no hold takes no nature energy", () => {
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes"
  const noStick = after(endingNext(withEnergy(at(), 50, 50), LIGHT_ITEM), 1);
  assert.equal(noStick.burningItems.length, 0);
  assert.equal(noStick.natureEnergy, 50);
  const alreadyBurning = after(
    endingNext(
      withEnergy(at({ [stick]: 2 }, burning(30)), 50, 50),
      LIGHT_CAMPFIRE,
    ),
    1,
  );
  assert.deepEqual(alreadyBurning.campfires, burning(29));
  assert.equal(alreadyBurning.natureEnergy, 50);
});

// Catches a lighting that lands with fewer sticks than it uses, or a feeding that lands with no
// campfire on the tile, and takes its sticks, its energy or a practice all the same. The game's own
// picks never start them so, but a saved game state the load admits can hold them under way (D-213).
test("a lighting short of its two sticks and a feeding with no campfire on the tile land with no effect, taking nothing and giving no practice", () => {
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const shortLight = endingNext(
    withEnergy(at({ [stick]: 1 }, burning(0)), 50, 50),
    LIGHT_CAMPFIRE,
  );
  const unlit = after(shortLight, 1);
  assert.deepEqual(unlit.campfires, burning(0));
  assert.deepEqual(unlit.character.backpack, backpackOf(unlit, { [stick]: 1 }));
  assert.equal(unlit.natureEnergy, 50);
  assert.deepEqual(unlit.practice, shortLight.practice);

  const noCampfire = endingNext(at({ [stick]: 1 }), FEED);
  const unfed = after(noCampfire, 1);
  assert.deepEqual(unfed.campfires, []);
  assert.deepEqual(unfed.character.backpack, backpackOf(unfed, { [stick]: 1 }));
  assert.deepEqual(unfed.practice, noCampfire.practice);
});

test("empty nature energy takes no health", () => {
  // decision: D-175 "Each spell costs the mage nature energy, which comes back by itself only while the mage is well fed; empty nature energy closes the spells and takes no health"
  // Warm at 37 °C and fed: health comes back by 0.05, whatever the energy.
  const run = { ...handMade({ body: body(37, 100, 50) }), natureEnergy: 0 };
  const next = after(run, 1);
  assert.equal(next.body.health, 50.05);
  assert.equal(next.death, null);
});

// The price of an action (D-63, D-145, D-175, D-363): what the editor shows is what the simulation
// takes. The expected prices are written out by hand from D-387 and D-177: crafting 6 sticks,
// lighting a campfire 2 sticks and 10 nature energy, lighting a stick 1 stick and 10, feeding 1
// stick, eating 1 berry; „Czysty płomień” takes the 2 sticks off lighting.
const CLEAN_FLAME = { flameSpell: { practice: 0, ranks: { cleanFlame: 1 } } };

test("the price of an action names the pieces it uses up and the nature energy it takes, nothing for what takes none", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks"
  // decision: D-63 "A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk"
  // decision: D-63 "With the bought branch „Czysty płomień”, „Zapal — ognisko” requires and consumes no sticks and costs the nature energy of ordinary lighting"
  // decision: D-175 "Each spell costs the mage nature energy"
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  const price = (kind, skills = {}, item = undefined) =>
    actionPrice(kind, skills, item);
  assert.deepEqual(price("craftCampfire"), {
    pieces: [{ item: "stick", count: 6 }],
    natureEnergy: 0,
  });
  assert.deepEqual(price("lightCampfire"), {
    pieces: [{ item: "stick", count: 2 }],
    natureEnergy: 10,
  });
  assert.deepEqual(price("lightItem", {}, "stick"), {
    pieces: [{ item: "stick", count: 1 }],
    natureEnergy: 10,
  });
  assert.deepEqual(price("feedCampfire", {}, "stick"), {
    pieces: [{ item: "stick", count: 1 }],
    natureEnergy: 0,
  });
  assert.deepEqual(price("eat", {}, "berry"), {
    pieces: [{ item: "berry", count: 1 }],
    natureEnergy: 0,
  });
  for (const kind of ["gather", "kick", "walkTo", "explore"])
    assert.deepEqual(price(kind), { pieces: [], natureEnergy: 0 }, kind);
  // The strike names its weapon as its target and uses up no piece of it: its wear is no price (D-145).
  assert.deepEqual(price("strike", {}, "stick"), {
    pieces: [],
    natureEnergy: 0,
  });
  // „Czysty płomień” (D-63): no sticks for lighting a campfire, the same nature energy.
  assert.deepEqual(price("lightCampfire", CLEAN_FLAME), {
    pieces: [],
    natureEnergy: 10,
  });
  assert.deepEqual(price("craftCampfire", CLEAN_FLAME).pieces, [
    { item: "stick", count: 6 },
  ]);
});

test("a finished action takes from the backpack and from the nature energy exactly its price, with and without „Czysty płomień”", () => {
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes"
  // decision: D-63 "With the bought branch „Czysty płomień”, „Zapal — ognisko” requires and consumes no sticks"
  const rich = { [stick]: 10, [berry]: 5 };
  const cases = [
    [CRAFT, at(rich), {}],
    [LIGHT_CAMPFIRE, at(rich, burning(0)), {}],
    [LIGHT_CAMPFIRE, at(rich, burning(0)), CLEAN_FLAME],
    [LIGHT_ITEM, at(rich), {}],
    [FEED, at(rich, burning(30)), {}],
    [EAT, at(rich), {}],
  ];
  for (const [action, start, skills] of cases) {
    const before = withEnergy(
      { ...start, character: { ...start.character, skills } },
      50,
      50,
    );
    const done = after(endingNext(before, action), 1);
    const price = actionPrice(action.kind, skills, action.item);
    const expected = { ...before.character.backpack };
    for (const { item, count } of price.pieces) expected[item] -= count;
    const label = `${action.kind} ${JSON.stringify(skills)}`;
    assert.deepEqual(done.character.backpack, expected, label);
    // Satiety 50 falls to 49.4, below 60: no energy comes back in the minute.
    assert.equal(done.natureEnergy, 50 - price.natureEnergy, label);
  }
});

// A campfire going out is an event of the simulation (D-344, D-348): one `campfireExtinguished` for
// each campfire whose minutes of burning fall from above zero to zero in the world's step of a
// minute, with the game minute and the campfire's tile. The minute of a death gives none, the
// world not passing in it (D-71).

const EXTINGUISHED = "campfireExtinguished";

/** The events of the kind `campfireExtinguished` in `events`. */
const extinguishedIn = (events) =>
  events.filter((event) => event.kind === EXTINGUISHED);

/** The run after `minutes` game minutes, one step each, with the events of all those steps. */
function stepsWithEvents(run, minutes, stepProgram = IDLE) {
  const events = [];
  let current = run;
  for (let i = 0; i < minutes; i += 1) {
    const step = stepMinute(current, forest, stepProgram);
    events.push(...step.events);
    current = step.run;
  }
  return { run: current, events };
}

test("a campfire gives its event in the game minute its last minute of burning passes, on its tile", () => {
  // decision: D-68 "A campfire that burns out stays on its tile, extinguished"
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  // Burning 3 minutes: minutes 1 and 2 leave 2 and then 1; minute 3 passes the last one.
  const start = freeNextMinute(handMade({ campfires: burning(3) }));
  const { run, events } = stepsWithEvents(start, 3);
  assert.deepEqual(run.campfires, burning(0, 60));
  assert.deepEqual(extinguishedIn(events), [
    { kind: EXTINGUISHED, minute: 3, at: entrance },
  ]);
});

test("a campfire going out in a minute of an encounter gives its event too", () => {
  // decision: D-71 "In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew"
  // decision: D-141 "During M+1 through M+5 the needs, automatic health recovery, the return of nature energy and Otulina stand still, burning and resource renewal continue and the streak grows; the turns change health in M+5"
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  const fighting = {
    ...handMade({ campfires: burning(1) }),
    current: null,
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
  };
  const { run, events } = stepsWithEvents(fighting, 1);
  assert.equal(run.minute, 1);
  assert.deepEqual(extinguishedIn(events), [
    { kind: EXTINGUISHED, minute: 1, at: entrance },
  ]);
});

test("a campfire crafted unlit, or one already at zero, gives no event", () => {
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  const crafted = after(endingNext(at({ [stick]: 8 }), CRAFT), 1);
  assert.deepEqual(crafted.campfires, burning(0));
  const crafting = stepsWithEvents(freeNextMinute(crafted), 3);
  assert.deepEqual(extinguishedIn(crafting.events), []);
  const atZero = stepsWithEvents(
    freeNextMinute(handMade({ campfires: burning(0) })),
    3,
  );
  assert.deepEqual(extinguishedIn(atZero.events), []);
});

test("the minute of a death gives no event, and the campfire keeps its minutes", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  // Health 0.1 is gone in minute 1 of chill: the death comes before the world passes.
  const dying = handMade({ campfires: burning(1), body: body(34, 50, 0.1) });
  const { run, events } = stepsWithEvents(freeNextMinute(dying), 1);
  assert.deepEqual(run.death, { minute: 1, cause: "cold" });
  assert.deepEqual(extinguishedIn(events), []);
  assert.deepEqual(run.campfires, burning(1));
});

test("each campfire that goes out gives its own event, and one still burning gives none", () => {
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  const away = neighbours(handMade().tiles, entrance)[0].at;
  const far = offsetToAxial(3, 3);
  const run = freeNextMinute(
    handMade({
      campfires: [
        { at: entrance, minutesLeft: 1 },
        { at: away, minutesLeft: 1 },
        { at: far, minutesLeft: 5 },
      ],
    }),
  );
  const { events } = stepsWithEvents(run, 1);
  assert.deepEqual(extinguishedIn(events), [
    { kind: EXTINGUISHED, minute: 1, at: entrance },
    { kind: EXTINGUISHED, minute: 1, at: away },
  ]);
});

test("a campfire going out while an activity goes on gives its event, and the activity's end no event", () => {
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  // A wait running to minute 5 with the campfire's last minute at minute 1: no activity ends in it.
  const running = {
    ...handMade({ campfires: burning(1) }),
    current: {
      activity: { kind: "wait" },
      startMinute: 0,
      endMinute: 5,
      stepTo: null,
    },
  };
  const { run, events } = stepsWithEvents(running, 1);
  assert.equal(run.current.endMinute, 5);
  assert.deepEqual(extinguishedIn(events), [
    { kind: EXTINGUISHED, minute: 1, at: entrance },
  ]);
  assert.deepEqual(
    events.filter((event) => event.kind === "activityFinished"),
    [],
  );
});
