// „Idź” with one to three things (D-1230): where it leads and what it says where it does not start, what
// the check of a program takes, what the values of a use make of it, and its things in the edits of the
// variables of a function. That each walk to several things heads for the nearest tile with all of them, and
// starts nowhere else, `walk-target.test.mjs` and `walk-feasibility.test.mjs` hold on whole map runs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { filledRule } from "../../dist/browser/sim/function-variables.js";
import {
  checkFunctionContent,
  checkProgram,
  checkStoredFunctionContent,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { unfoldUse } from "../../dist/browser/sim/function-acts.js";
import {
  itemTargets,
  resourceTargets,
} from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  placesToChoose,
  variablesAt,
  withChoiceTakenBack,
  withNextThing,
  withPlainAt,
  withVariableAt,
  withVariableChosen,
} from "../../dist/browser/sim/variable-edits.js";
import {
  outsideReason,
  reachOf,
} from "../../dist/browser/sim/understanding.js";
import {
  actionsOf,
  ALWAYS,
  assertLoadsBack,
  EXPLORE,
  functionOf,
  gameWith,
  listed,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "./function-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { assertSameCourse, course, twinNumbers } from "./program-course.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

/** „Idź” to `things`, each an identifier or, marked by a variable, an object. */
function walk(...things) {
  const [first, ...besides] = things.map((each) =>
    typeof each === "string" ? { resource: each } : each,
  );
  return {
    kind: "walkTo",
    ...first,
    ...(besides.length > 0 && { besides }),
  };
}
const mark = (id, resource = "stick") => ({ resource, thingVariable: id });
const FOREST = { mapId: "forest", characterId: 1, programId: 1 };

/** A map run of `action` alone, on revealed tiles that hold what `stocks` gives by the steps to the right. */
function runOf(action, stocks) {
  const game = gameWith([
    saved(1, "Las", programOf([rule(1, ALWAYS, action)])),
  ]);
  const { state } = send(game, FOREST, 1000);
  const [q, r] = [0, 0];
  const tiles = state.run.tiles.map((tile) => ({
    ...tile,
    revealed: true,
    stepMinutes: 5,
    stock:
      tile.at.r === r && Object.hasOwn(stocks, tile.at.q)
        ? stocks[tile.at.q]
        : {},
  }));
  const character = { ...state.run.character, at: { q, r } };
  return {
    ...state,
    run: {
      ...state.run,
      tiles,
      character,
      // It waits one minute, after which the program picks on these tiles.
      current: {
        activity: { kind: "wait" },
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
    },
  };
}

test("„Idź — Patyk i Jagoda” passes the near tile with a stick and the near one with a berry, goes to the farther one with both and starts no more there", () => {
  // invariant: walk-target
  // invariant: walk-feasibility
  // decision: D-1230 "„Idź” takes one to three things and leads to the nearest known tile, by game minutes of walking, on which at least one piece of each of them lies."
  // decision: D-1230 "The order of the things changes nothing of where it leads."
  const both = walk("stick", "berry");
  const stocks = {
    0: { stick: 2 },
    1: { berry: 2 },
    3: { stick: 1, berry: 1 },
  };
  const start = runOf(both, stocks);
  assert.equal(
    start.run.tiles.some(({ at }) => at.q === 3 && at.r === 0),
    true,
  );
  let state = start;
  const stood = [];
  for (let minute = 0; minute < 60; minute += 1) {
    state = advanceMinutes(state, 1).state;
    stood.push(state.run.character.at.q);
    assert.equal(state.run.character.at.r, 0, "no step aside");
  }
  assert.deepEqual([...new Set(stood)], [0, 1, 2, 3]);
  assert.equal(state.run.character.at.q, 3);
  assert.deepEqual(state.run.current.activity, { kind: "wait" });
  assert.equal(actionRefusal(state.run, both), "patyk i jagoda leżą już tutaj");
  // In the other order it heads for the same tile.
  const turned = runOf(walk("berry", "stick"), stocks);
  const other = advanceMinutes(turned, 60).state;
  assert.equal(other.run.character.at.q, 3);
});

test("„Idź” names all its things in the reason it does not start for, and one thing as before", () => {
  // decision: D-310 "The reason of „Idź” with several things names them all: „nie znasz miejsca, gdzie leżą patyk i jagoda” and „patyk i jagoda leżą już tutaj”."
  const apart = { 0: { stick: 1 }, 1: { berry: 1 }, 2: { moss: 1 } };
  const all = { 0: { stick: 1, berry: 1, moss: 1 } };
  for (const [things, stocks, reason] of [
    [["stick"], {}, "nie znasz miejsca, gdzie leży patyk"],
    [["stick"], apart, "patyk leży już tutaj"],
    [["stick", "berry"], apart, "nie znasz miejsca, gdzie leżą patyk i jagoda"],
    [["berry", "stick"], all, "jagoda i patyk leżą już tutaj"],
    [
      ["stick", "berry", "moss"],
      apart,
      "nie znasz miejsca, gdzie leżą patyk, jagoda i mech",
    ],
    [["stick", "berry", "moss"], all, "patyk, jagoda i mech leżą już tutaj"],
    [["moss"], apart, null],
  ]) {
    const { run } = runOf(EXPLORE, stocks);
    assert.equal(actionRefusal(run, walk(...things)), reason);
  }
});

const inProgram = (action) => programOf([rule(1, ALWAYS, action)]);
/** The content of a function with `actions`, each in a rule of its own, and the variables a and b. */
const inFunction = (...actions) => ({
  rules: actions.map((action, at) => rule(at + 1, ALWAYS, action)),
  nextRuleId: actions.length + 1,
  variables: [thingVariable(1, "stick", "a"), thingVariable(2, "berry", "b")],
  nextVariableId: 3,
});

const TAKEN = [
  walk("stick"),
  walk("stick", "berry"),
  walk("moss", "berry", "stick"),
];
const REFUSED = {
  "an empty list": { ...walk("stick"), besides: [] },
  "four things": walk("stick", "berry", "moss", "fiber"),
  "a repeat of the first": walk("stick", "stick"),
  "a repeat of the second": walk("stick", "berry", "berry"),
  "an unknown thing": walk("stick", "gold"),
  "a thing that lies on no map": walk("stick", "bandage"),
  "a name of an object's own": walk("stick", "constructor"),
  "no list": {
    ...walk("stick"),
    besides: { 0: { resource: "berry" }, length: 1 },
  },
  "a text": { ...walk("stick"), besides: "berry" },
  "a hole": { ...walk("stick"), besides: Array(1) },
  "a bare thing": { ...walk("stick"), besides: ["berry"] },
  "nothing in the list": { ...walk("stick"), besides: [null] },
  "a list in the list": { ...walk("stick"), besides: [["berry"]] },
  "a number": walk("stick", { resource: 1 }),
  "no first thing": { kind: "walkTo", besides: [{ resource: "berry" }] },
  "a mark": walk("stick", mark(1, "berry")),
};

/** What the load makes of a saved game that holds `program`. */
function loadOf(program) {
  const game = gameWith([saved(1, "Las", program)]);
  // A document with no time of its save is refused whatever it holds.
  return loadSavedGame(savedGame(withSaveTime(game, 1_760_000_000_000)));
}

test("a program takes „Idź” with one to three different things and no other list of them", () => {
  // invariant: save-version
  // decision: D-1230 "„Idź” takes one to three things and leads to the nearest known tile, by game minutes of walking, on which at least one piece of each of them lies."
  for (const action of TAKEN)
    for (const check of [
      (held) => checkProgram(held, null),
      checkStoredProgram,
    ])
      assert.deepEqual(check(inProgram(action)), inProgram(action));
  assertLoadsBack(gameWith([saved(1, "Las", inProgram(TAKEN[2]))]));
  for (const [name, action] of Object.entries(REFUSED)) {
    const held = inProgram(action);
    assert.throws(() => checkProgram(held, null), ProgramCheckError, name);
    assert.throws(() => checkStoredProgram(held), ProgramCheckError, name);
    assert.deepEqual(loadOf(held), { ok: false, reason: "shape" }, name);
  }
  // What the check would drop is refused in a document too.
  const extra = walk("stick", { resource: "berry", count: 2 });
  assert.deepEqual(loadOf(inProgram(extra)), { ok: false, reason: "shape" });
});

test("no other action takes a second thing: the check drops it and a saved game with it is refused", () => {
  // decision: D-1231 "„Wyczuj” and every other action with a target take one."
  const besides = [{ resource: "berry" }];
  const seen = [];
  for (const kind of Object.keys(ACTIONS)) {
    if (kind === "walkTo") continue;
    const [item] = itemTargets(kind);
    // „Wyczuj” takes any resource, so its row names none; an action with no target drops it.
    const [resource = "stick"] = resourceTargets(kind);
    const one = checkProgram(
      inProgram({ kind, ...(item === undefined ? { resource } : { item }) }),
      null,
    );
    const [action] = actionsOf(one);
    if (Object.keys(action).length > 1) seen.push(kind);
    const several = inProgram({ ...action, besides });
    assert.deepEqual(checkProgram(several, null), one, kind);
    assert.equal(loadOf(one).ok, true, kind);
    assert.deepEqual(loadOf(several), { ok: false, reason: "shape" }, kind);
  }
  for (const kind of ["sense", "gather", "patrol", "eat", "craft"])
    assert.ok(seen.includes(kind), `precondition: ${kind} takes a target`);
});

test("the activity of a saved map run takes several things, and no mark and no repeat among them", () => {
  // invariant: save-version
  const state = advanceMinutes(
    runOf(walk("stick", "berry"), { 3: { stick: 1, berry: 1 } }),
    2,
  ).state;
  assert.deepEqual(
    state.run.current.activity.action,
    walk("stick", "berry"),
    "precondition",
  );
  assertLoadsBack(state);
  const paused = { ...state, paused: true };
  for (const besides of [[], [{ resource: "stick" }], [mark(1, "berry")]]) {
    const document = savedGame(withSaveTime(paused, 1_760_000_000_000));
    document.game.run.current.activity.action.besides = besides;
    assert.equal(loadSavedGame(document).ok, false, JSON.stringify(besides));
  }
});

test("in a map run an edit adds no thing the map lacks, and keeps one the rule had", () => {
  // decision: D-990 "While the game holds a map run, the check of an edit of the copy takes a resource that the map of the map run lacks only in a condition or an action of the kind in which the copy before the edit already names it, and refuses it anywhere else."
  const { run } = send(
    gameWith([saved(1, "Las", inProgram(EXPLORE))]),
    FOREST,
    1,
  ).state;
  const strange = inProgram(walk("stick", "ore"));
  assert.throws(() => checkProgram(strange, run), ProgramCheckError);
  const other = inProgram(walk("ore", "berry"));
  assert.deepEqual(checkProgram(other, run, strange), other);
});

test("in a function a variable stands in each field of „Idź” beside plain things, each once", () => {
  // decision: D-1141 "In a function each thing of „Idź” may be a variable, beside plain things and other variables, and one „Idź” holds a variable once."
  for (const action of [
    walk(mark(1), "berry"),
    walk("berry", mark(1), mark(2)),
    // What is under a mark is no thing of the walk, so it may repeat one.
    walk(mark(1), "stick"),
    walk("stick", mark(1, "stick"), mark(2, "stick")),
  ]) {
    const held = inFunction(action);
    assert.deepEqual(checkFunctionContent(held, null, null, "map"), held);
    assert.deepEqual(checkStoredFunctionContent(held, "map"), held);
  }
  for (const action of [
    walk(mark(1), mark(1, "berry")),
    walk("moss", mark(1), mark(1, "berry")),
    walk("moss", mark(7)),
    walk("moss", mark("1")),
    walk("moss", mark(null)),
    walk("berry", mark(1), mark(2), "moss"),
  ])
    assert.throws(
      () => checkStoredFunctionContent(inFunction(action), "map"),
      ProgramCheckError,
      JSON.stringify(action),
    );
  const number = {
    ...inFunction(walk("moss", mark(1))),
    variables: [
      { id: 1, name: "a", kind: "number", condition: "itemBelow", initial: 1 },
    ],
  };
  assert.throws(
    () => checkStoredFunctionContent(number, "map"),
    ProgramCheckError,
  );
});

const GO = withVariables(
  functionOf(1, "Miejsce", [
    rule(1, ALWAYS, walk(mark(1), "moss", mark(2, "berry"))),
  ]),
  thingVariable(1, "stick"),
  thingVariable(2, "berry"),
);
const use = (one, two) => ({ use: 1, values: { 1: one, 2: two } });

test("a thing that stands twice in „Idź” after the values are written in counts once, also in the rules a use unfolds into", () => {
  // decision: D-1141 "A thing that after the values are written in stands twice in one „Idź”, one of them plain or both from variables, counts once and stands once in its row."
  const filled = (one, two) =>
    filledRule(GO.rules[0], GO, use(one, two)).action;
  assert.deepEqual(filled("stick", "berry"), walk("stick", "moss", "berry"));
  assert.deepEqual(filled("moss", "berry"), walk("moss", "berry"));
  assert.deepEqual(filled("stick", "moss"), walk("stick", "moss"));
  assert.deepEqual(filled("berry", "berry"), walk("berry", "moss"));
  assert.deepEqual(filled("moss", "moss"), walk("moss"));

  const program = programOf([rule(1, ALWAYS, use("berry", "berry"))]);
  const { state } = unfoldUse(gameWith([saved(1, "Las", program)], [GO]), 1, 1);
  assert.deepEqual(actionsOf(listed(state, 1).program), [
    walk("berry", "moss"),
  ]);
});

test("a value that is gone or fits no walk costs the rule in that use, the gone one named first", () => {
  // decision: D-547 "In that use only the rules of the function in which the thing stands are passed over, not the rule that uses the function."
  const filled = (one, two) =>
    filledRule(GO.rules[0], GO, use(one, two)).action;
  assert.deepEqual(filled("stick", { gone: "tłuk" }), { gone: "tłuk" });
  assert.deepEqual(filled("bandage", { gone: "tłuk" }), { gone: "tłuk" });
  assert.deepEqual(filled("stick", "bandage"), {
    gone: "opatrunek",
    misfit: true,
  });
});

test("a function whose „Idź” has two variables plays as the plain rules with those things", () => {
  // decision: D-1141 "In a function each thing of „Idź” may be a variable, beside plain things and other variables, and one „Idź” holds a variable once."
  const gather = (resource) => ({ kind: "gather", resource });
  const find = withVariables(
    functionOf(1, "Miejsce", [
      rule(1, ALWAYS, walk(mark(1), mark(2))),
      rule(2, ALWAYS, thing(1, gather("stick"))),
    ]),
    thingVariable(1, "stick"),
    thingVariable(2, "stick"),
  );
  for (const [one, two] of [
    ["stick", "berry"],
    ["berry", "moss"],
    ["berry", "berry"],
  ]) {
    let walked = 0;
    const last = [EXPLORE, { kind: "wander" }];
    const program = programOf([
      rule(1, ALWAYS, use(one, two)),
      ...last.map((action, at) => rule(at + 2, ALWAYS, action)),
    ]);
    const twin = programOf([
      rule(1, ALWAYS, one === two ? walk(one) : walk(one, two)),
      rule(2, ALWAYS, gather(one)),
      ...last.map((action, at) => rule(at + 3, ALWAYS, action)),
    ]);
    for (const seedMs of [1000, 2000, 3000]) {
      const asked = { mapId: "forest", seedMs, minutes: 240 };
      const plain = course(gameWith([saved(1, "Las", twin)]), asked);
      walked += plain.at(-1).run.minutesByAction.walkTo;
      const used = course(gameWith([saved(1, "Las", program)], [find]), {
        ...asked,
        named: twinNumbers({ "1/1": 1, "1/2": 2, 2: 3, 3: 4 }),
      });
      assertSameCourse(used, plain, `${one} ${two} ${seedMs}`);
    }
    assert.ok(walked > 0, `precondition: ${one} ${two}`);
  }
});

test("a rule lies outside what the player discovered for each thing of its „Idź”", () => {
  const { state } = createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
  const understanding = {
    ...state.understanding,
    items: state.understanding.items.filter((id) => id !== "moss"),
  };
  const reasonOf = (action) =>
    outsideReason(
      reachOf({ ...state, understanding }),
      rule(1, ALWAYS, action),
    );
  assert.equal(reasonOf(walk("stick", "berry")), null);
  for (const action of [walk("moss", "stick"), walk("stick", "berry", "moss")])
    assert.equal(reasonOf(action), "jeszcze nieodkryte: mech");
});

const spot = (nth, ruleId = 1) => ({
  ruleId,
  at: "action",
  of: "thing",
  ...(nth > 0 && { nth }),
});

test("each thing of „Idź” is chosen for a variable on its own, and the choice taken back gives it back", () => {
  // decision: D-1207 "A chosen thing becomes the variable everywhere in the rules, and a chosen number wherever it stands in a condition of the same kind, about the same thing and with the same value."
  const before = frozen({
    rules: [
      rule(1, ALWAYS, walk("stick", "berry", "moss")),
      rule(2, ALWAYS, walk("berry")),
    ],
    nextRuleId: 3,
  });
  assert.deepEqual(placesToChoose(before), [
    spot(0),
    spot(1),
    spot(2),
    spot(0, 2),
  ]);
  const chosen = withVariableChosen(before, spot(1));
  assert.deepEqual(chosen.variables, [thingVariable(1, "berry", "rzecz")]);
  assert.deepEqual(
    chosen.rules.map(({ action }) => action),
    [walk("stick", mark(1, "berry"), "moss"), walk(mark(1, "berry"))],
  );
  const second = withVariableChosen(chosen, spot(0));
  assert.deepEqual(
    second.rules[0].action,
    walk(mark(2, "stick"), mark(1, "berry"), "moss"),
  );
  assert.deepEqual(withChoiceTakenBack(second, 2, before).rules, chosen.rules);
  assert.equal(withChoiceTakenBack(chosen, 1, before), before);
});

test("a variable and a plain thing take one field of „Idź”, the next one too, and a variable stands in it once", () => {
  // decision: D-1141 "In a function each thing of „Idź” may be a variable, beside plain things and other variables, and one „Idź” holds a variable once."
  const held = frozen({
    kind: "map",
    ...inFunction(walk("moss", mark(1))),
  });
  const offered = (rules, nth) =>
    variablesAt({ ...held, rules }, spot(nth)).map(
      ({ variable, fits, standsBeside }) => [variable.id, fits, standsBeside],
    );
  assert.deepEqual(offered(held.rules, 0), [
    [1, false, true],
    [2, true, undefined],
  ]);
  assert.deepEqual(offered(held.rules, 1), [
    [1, true, undefined],
    [2, true, undefined],
  ]);
  assert.throws(() => withVariableAt(held, spot(0), 1));
  assert.deepEqual(
    withVariableAt(held, spot(0), 2).rules[0].action,
    walk(mark(2, "moss"), mark(1)),
  );
  assert.deepEqual(
    withPlainAt(held, spot(1), "fiber").rules[0].action,
    walk("moss", "fiber"),
  );
  // The empty field after the last thing takes a variable or a plain thing.
  const more = { ...held, rules: withNextThing(held.rules, spot(2)) };
  const filled = withVariableAt(more, spot(2), 2);
  assert.deepEqual(
    filled.rules[0].action,
    walk("moss", mark(1), mark(2, "moss")),
  );
  checkFunctionContent(filled, null, null, "map");
  assert.deepEqual(
    withPlainAt(more, spot(2), "fiber").rules[0].action,
    walk("moss", mark(1), "fiber"),
  );
  assert.deepEqual(withNextThing(held.rules, spot(1)), held.rules);
});

/** The programs and the functions the reader gives of a document of an older version with `action`. */
function carriedWith(action, content = inFunction(action)) {
  const game = gameWith(
    [
      saved(1, "Las", inProgram(action)),
      saved(2, "Funkcje", programOf([rule(1, ALWAYS, use("stick", "berry"))])),
    ],
    [{ ...content, id: 1, name: "Miejsce", kind: "map" }],
  );
  const document = structuredClone({ ...savedGame(game), version: 45 });
  const { kind, state } = carriedSave(document, 1_760_000_100_000);
  assert.equal(kind, "carried");
  return {
    inProgram: actionsOf(state.programs[0].program)[0],
    inFunction: state.functions[0].rules[0].action,
  };
}

test("the reader of an older save keeps „Idź” with its things, and one that lost a thing stands whole as a gone action", () => {
  // invariant: saved-game-reader
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version"
  for (const action of TAKEN)
    assert.deepEqual(carriedWith(action), {
      inProgram: action,
      inFunction: action,
    });
  const gone = {
    [`Idź — Patyk i Tłuk`]: walk("stick", "tłuk"),
    "Idź — Patyk, Jagoda, Mech i Włókno": walk(
      "stick",
      "berry",
      "moss",
      "fiber",
    ),
    "Idź — Patyk": { ...walk("stick"), besides: "berry" },
  };
  for (const [name, action] of Object.entries(gone)) {
    const { inProgram: read } = carriedWith(action);
    assert.ok("gone" in read, name);
    assert.equal(read.gone.toLowerCase(), name.toLowerCase());
  }
  // A thing that repeats another, as after two former names of one thing, stands once.
  assert.deepEqual(
    carriedWith(walk("stick", "berry", "stick")).inProgram,
    walk("stick", "berry"),
  );
});

test("the reader keeps the marks of each field of „Idź” and a lost mark leaves its thing, once", () => {
  // invariant: saved-game-reader
  // decision: D-1209 "A thing the game no longer has stays as an element that does not work in this version (D-547), a value that is missing or cannot be read gives way to the initial value, and a variable that cannot be read goes alone, the rules that held it keeping a plain thing or number."
  const of = (action) => carriedWith(action).inFunction;
  const marked = walk(mark(1), "moss", mark(2, "berry"));
  assert.deepEqual(of(marked), marked);
  assert.deepEqual(of(walk("moss", mark(9, "berry"))), walk("moss", "berry"));
  assert.deepEqual(of(walk("moss", mark(9, "moss"))), walk("moss"));
  // Under a good mark a thing the game no longer has costs nothing.
  const [, beside] = [of(walk("moss", mark(1, "tłuk")))].flatMap((action) => [
    action,
    action.besides[0],
  ]);
  assert.equal(beside.thingVariable, 1);
  assert.equal(beside.resource, "stick");
});
