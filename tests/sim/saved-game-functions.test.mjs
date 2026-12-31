// The player's functions in the saved game state (D-1140, D-164): the list of the game, the versions the
// copy of a map run and its base hold, and the numbers of their rules inside a use. The load reads each
// strictly (D-213) and takes every game state the game's own acts make (D-386).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  deleteFunction,
  editFunctionInCopy,
  makeFunction,
  makeFunctionInCopy,
  renameFunction,
} from "../../dist/browser/sim/function-acts.js";
import {
  advanceMinutes,
  end,
  send,
  setPaused,
  setProgram,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  checkFunctionContent,
  checkStoredFunctionContent,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  discardCopyChanges,
  editProgram,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import {
  all,
  ALWAYS,
  any,
  below,
  EXPLORE,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
  WANDER,
  withCondition,
} from "./function-fixture.mjs";
import { DOCUMENT } from "./saved-game-fixture.mjs";
import { completedByAll } from "./understanding-fixture.mjs";

const T = 1_760_000_000_000;
const SHAPE = { ok: false, reason: "shape" };
/** By hand: a rule of a function counts under -(user * 67 108 864 + inner). */
const BOUND = 67_108_864;
const inUse = (user, inner) => -(user * BOUND + inner);

/** What the load gives of `DOCUMENT` after `change` of its game. */
function loadedAfter(change) {
  const document = structuredClone(DOCUMENT);
  change(document.game);
  return loadSavedGame(document);
}

function assertRefusedEach(changes) {
  for (const [name, change] of Object.entries(changes))
    assert.deepEqual(loadedAfter(change), SHAPE, name);
}

/** The saved document of `state`, stamped, comes back as the paused state it was made of. */
function assertComesBack(state, message) {
  const held =
    state.run && !state.run.death && !state.run.completion
      ? setPaused(state, true).state
      : state;
  const stamped = withSaveTime(held, T);
  const text = JSON.stringify(savedGame(stamped));
  const loaded = loadSavedGame(JSON.parse(text));
  assert.equal(loaded.ok, true, message);
  assert.deepEqual(loaded.state, JSON.parse(JSON.stringify(stamped)), message);
  return loaded.state;
}

const EAT = { kind: "eat", item: "berry" };
const GATHER = { kind: "gather", resource: "stick" };
const HUNGRY = below("satietyBelow", 30);
const use = (id) => ({ use: id });
// The first rule never holds in the first minutes, and the second gathers or explores.
const WALK = functionOf(4, "Marsz", [
  rule(1, HUNGRY, EAT),
  rule(2, ALWAYS, EXPLORE),
]);
const FOOD = functionOf(5, "Jedzenie", [rule(1, HUNGRY, EAT)]);
const TWICE = programOf([rule(1, HUNGRY, use(4)), rule(2, ALWAYS, use(4))]);
const PLAIN = programOf([rule(1, ALWAYS, WANDER)]);
const LIST = [saved(1, "Las", TWICE), saved(2, "Spacer", PLAIN)];

/** Ala on a map run of the program 1, `minutes` game minutes in. */
function playing(minutes = 3, game = gameWith(LIST, [WALK, FOOD])) {
  const ids = { mapId: "forest", characterId: 1, programId: 1 };
  return advanceMinutes(send(game, ids, 1000).state, minutes).state;
}

test("the document with functions, two uses of one and a copy with its own versions loads into the game it holds and saves back", () => {
  // invariant: save-version
  const { functions, nextFunctionId, programs, run, ruleCounts } =
    DOCUMENT.game;
  assert.equal(functions.length, 2, "precondition");
  assert.equal(nextFunctionId, 8, "precondition");
  assert.deepEqual(
    programs[1].program.groups[1].rules
      .slice(1)
      .map(({ action }) => action.use),
    [2, 2],
    "precondition: two uses of one function",
  );
  assert.notDeepEqual(
    run.copy.functions[0],
    run.copy.baseFunctions[0],
    "precondition: a function changed in the map run",
  );
  assert.equal(ruleCounts[inUse(7, 1)], 2, "precondition");

  const loaded = loadSavedGame(structuredClone(DOCUMENT));

  assert.deepEqual(loaded, { ok: true, state: DOCUMENT.game });
  assert.deepEqual(savedGame(loaded.state), DOCUMENT);
});

/** The saved document of a map run of a game that never had a function. */
function documentWithoutFunctions() {
  const state = playing(3, gameWith([saved(1, "Spacer", PLAIN)]));
  const stamped = withSaveTime(setPaused(state, true).state, T);
  return JSON.parse(JSON.stringify(savedGame(stamped)));
}

test("a game that never had a function has a document with no key of functions", () => {
  // invariant: save-version
  const document = documentWithoutFunctions();
  const { game } = document;
  for (const [holder, key] of [
    [game, "functions"],
    [game, "nextFunctionId"],
    [game.run.copy, "functions"],
    [game.run.copy, "baseFunctions"],
  ])
    assert.equal(Object.hasOwn(holder, key), false, `precondition: ${key}`);
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: game,
  });
  // A copy holds functions, be they none, only in a game that has had one.
  Object.assign(document.game.run.copy, { functions: [], baseFunctions: [] });
  assert.deepEqual(loadSavedGame(document), SHAPE);
});

test("the last function gone, the next number stays beside an empty list, and one without the other is refused", () => {
  // invariant: save-version
  const none = (game) => {
    game.programs = [game.programs[0]];
    game.campPrograms = {};
    game.functions = [];
  };
  const { state } = loadedAfter(none);
  assert.deepEqual([state.functions, state.nextFunctionId], [[], 8]);
  assertRefusedEach({
    "a list with no next number": (game) => {
      none(game);
      delete game.nextFunctionId;
    },
    "a next number with no list": (game) => {
      none(game);
      delete game.functions;
    },
    "no list and no next number beside a copy with functions": (game) => {
      none(game);
      delete game.functions;
      delete game.nextFunctionId;
    },
  });
});

test("a badly formed function of the player's list is refused as shape", () => {
  // invariant: save-version
  const edited = (change) => (game) => change(game.functions[0], game);
  assertRefusedEach({
    "two functions of one number": edited((_, game) => {
      game.functions.push(functionOf(2, "Druga", []));
    }),
    "a number at the next one": edited((held, game) => {
      game.nextFunctionId = 5;
    }),
    "a number that is no identity": edited((held) => (held.id = 0)),
    "two functions of one name, letter case aside": edited((_, game) => {
      game.functions[1].name = "JEDZENIE";
    }),
    "an empty name": edited((held) => (held.name = "")),
    "a name with white space around it": edited((held) => (held.name = " A")),
    "a kind that no program has": edited((held) => (held.kind = "town")),
    "no kind": edited((held) => delete held.kind),
    "a foreign key": edited((held) => (held.tripPlan = null)),
    "rules that are no list": edited((held) => (held.rules = {})),
    "a hole among the rules": edited((held) => (held.rules = new Array(1))),
    "a rule with a foreign key": edited((held) => (held.rules[0].x = 1)),
    "a rule numbered at the next rule number": edited((held) => {
      held.nextRuleId = 3;
    }),
    "two rules of one number": edited((held) => (held.rules[1].id = 1)),
    "a use of a function in a function": edited((held) => {
      held.rules[0].action = use(5);
    }),
    "a rule number too large to compose, in a function nothing uses": edited(
      (_, game) => {
        game.functions.push({
          ...functionOf(6, "Wielka", [rule(BOUND, ALWAYS, EXPLORE)]),
        });
      },
    ),
    "a camp function with an action of maps alone": edited((_, game) => {
      game.functions[1].rules[0].action = { kind: "wander" };
    }),
    "a list that is none": edited((_, game) => (game.functions = null)),
    "a next number that is no number": edited((_, game) => {
      game.nextFunctionId = "8";
    }),
  });
});

test("a function may be empty, hold gone elements and number its last rule one below the bound of composing", () => {
  // invariant: save-version
  const { ok } = loadedAfter((game) => {
    game.functions.push(functionOf(6, "Pusta", []));
    game.functions.push(
      functionOf(7, "Skraj", [rule(BOUND - 1, ALWAYS, { gone: "Skok" })]),
    );
  });
  assert.equal(ok, true);
});

test("a rule uses only a function that is there and of its program's kind", () => {
  // invariant: save-version
  // decision: D-1146 "Only programs of its kind use it"
  const mapUse = (game) => game.programs[1].program.groups[1].rules[1];
  const campUse = (game) => game.programs[3].program.groups[0].rules[5];
  assert.equal(campUse(DOCUMENT.game).action.use, 5, "precondition");
  // Each with the values its function asks, so that nothing but the function refuses it.
  const food = { use: 2, values: { 1: "berry", 2: 30 } };
  const fire = { use: 5, values: { 1: 90, 2: "firewood" } };
  assertRefusedEach({
    "a function that is not there": (game) => (mapUse(game).action.use = 3),
    "a camp function in a map program": (game) => {
      mapUse(game).action = fire;
    },
    "a map function in a camp program": (game) => {
      campUse(game).action = food;
    },
    "a number as text": (game) => (mapUse(game).action.use = "2"),
    "a use with a foreign key": (game) => (mapUse(game).action.kind = "eat"),
    "a use in the program of an earning loop": (game) => {
      game.loops[2].program.groups[1].rules[0].action = food;
    },
    "a using rule numbered too large to compose": (game) => {
      mapUse(game).id = BOUND;
      game.programs[1].program.nextRuleId = BOUND + 1;
    },
  });
});

test("a copy holds the functions it carries out and those of its base, each read as the player's are", () => {
  // invariant: save-version
  const copied = (change) => (game) => change(game.run.copy, game);
  assertRefusedEach({
    "functions with no functions of the base": copied((copy) => {
      delete copy.baseFunctions;
    }),
    "functions of the base with no functions": copied((copy) => {
      delete copy.functions;
    }),
    "a use of a function the copy lacks though the list has it": copied(
      (copy) => copy.functions.shift(),
    ),
    "a use in the base of a function the base lacks": copied((copy) => {
      copy.baseFunctions = [];
    }),
    "two functions of one number": copied((copy) => {
      copy.functions.push(functionOf(7, "Druga", []));
    }),
    "a number at the next one of the game": copied((copy) => {
      copy.functions[1].id = 8;
    }),
    "a camp function no rule uses": copied((copy) => {
      copy.functions[1].kind = "camp";
    }),
    "a function badly formed": copied((copy) => {
      copy.baseFunctions[0].rules[0].condition = { kind: "noSuchThing" };
    }),
  });
});

test("the counts and the faults stand beside the rules of a function in each of its uses, and beside no other", () => {
  // invariant: save-version
  const recounted = (change) => (game) => change(game.ruleCounts, game);
  assertRefusedEach({
    "a rule of a use without its count": recounted((counts) => {
      delete counts[inUse(8, 3)];
    }),
    "a count of the using rule itself": recounted((counts) => {
      counts[7] = 0;
    }),
    "a count of a rule the function lacks": recounted((counts) => {
      delete counts[inUse(8, 3)];
      counts[inUse(8, 2)] = 0;
    }),
    "a count in a rule that uses no function": recounted((counts) => {
      delete counts[inUse(8, 3)];
      counts[inUse(6, 3)] = 0;
    }),
    "a fault of a rule the function lacks": (game) => {
      game.ruleFaults.rules[inUse(8, 2)] = { reason: "covered", waitedMs: 1 };
    },
    "a fault of the using rule itself": (game) => {
      game.ruleFaults.rules[8] = { reason: "covered", waitedMs: 1 };
    },
  });
});

/** The puts of a rule's number into the places of the run going on that name one. */
const NAMING_RULES = {
  "the action under way": (run, id) => (run.current.activity.ruleId = id),
  "a turn of a fight": (run, id) => {
    run.lastCombat.result.exchanges[0].characterAction.ruleId = id;
  },
  "the starts of rules in a fight": (run, id) => {
    run.lastCombat.result.ruleStarts = { [id]: 1 };
  },
};

test("the action under way, the turns of a fight and its starts name a rule by a plain or a composed number and by no other", () => {
  // decision: D-386 "The action under way, a turn of a fight and the starts of rules may name by its number a rule of a function in a use (D-1141) that the copy of the map run no longer holds, as after its deletion while its action goes on, and two functions of a copy may bear one name."
  // invariant: save-version
  for (const [place, put] of Object.entries(NAMING_RULES)) {
    const load = (id) => loadedAfter(({ run }) => put(run, id));
    // A rule of a use that the copy does not hold: the 9th of the use by rule 7.
    for (const id of [4, inUse(7, 1), inUse(8, 3), inUse(7, 9)])
      assert.equal(load(id).ok, true, `${place}: ${id}`);
    for (const id of [
      0,
      -1,
      -BOUND,
      inUse(7, 0),
      inUse(BOUND, 1),
      -1.5,
      -(2 ** 53),
    ])
      assert.deepEqual(load(id), SHAPE, `${place}: ${id}`);
  }
});

test("a composed number is refused in the map run of an earning loop and in a game that never had a function", () => {
  // invariant: save-version
  for (const [place, put] of Object.entries(NAMING_RULES)) {
    const inLoop = loadedAfter((game) => {
      const { run } = game.loops[2];
      const { activity, ...rest } = structuredClone(DOCUMENT.game.run.current);
      run.activeCombat = null;
      run.current = { ...rest, activity, startMinute: 40, endMinute: 50 };
      run.lastCombat = {
        ...structuredClone(DOCUMENT.game.run.lastCombat),
        attackMinute: 10,
        resolveMinute: 15,
      };
      put(run, 4);
    });
    assert.equal(inLoop.ok, true, `precondition: ${place} by a plain number`);
    const composed = structuredClone(inLoop.state);
    put(composed.loops[2].run, inUse(7, 1));
    assert.deepEqual(
      loadSavedGame({ version: SAVED_GAME_VERSION, game: composed }),
      SHAPE,
      place,
    );

    const without = documentWithoutFunctions();
    const { run } = without.game;
    const { activity } = structuredClone(DOCUMENT.game.run.current);
    run.activeCombat = null;
    run.current = {
      ...run.current,
      activity,
      startMinute: run.minute,
      endMinute: run.minute + 10,
      stepTo: null,
    };
    run.lastCombat = {
      ...structuredClone(DOCUMENT.game.run.lastCombat),
      attackMinute: 1,
      resolveMinute: 2,
    };
    put(without.game.run, 4);
    assert.equal(
      loadSavedGame(structuredClone(without)).ok,
      true,
      `precondition: ${place} by a plain number, with no function`,
    );
    put(without.game.run, inUse(7, 1));
    assert.deepEqual(loadSavedGame(without), SHAPE, place);
  }
});

test("a map run with a function changed and unsaved comes back from a save the same and goes on the same", () => {
  // invariant: save-version
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const changed = editFunctionInCopy(
    playing(),
    4,
    withCondition(WALK, 1, below("satietyBelow", 20)),
  ).state;
  const played = advanceMinutes(changed, 5).state;
  assert.equal(
    played.run.current.activity.ruleId,
    inUse(2, 2),
    "precondition: a rule of the function acts",
  );
  const back = assertComesBack(played);
  const [went, wentBack] = [played, back].map(
    (from) => advanceMinutes({ ...from, paused: false }, 30).state,
  );
  assert.deepEqual(wentBack.run, went.run);
  assert.deepEqual(wentBack.ruleCounts, went.ruleCounts);
  assert.deepEqual(discardCopyChanges(back).state.run.copy.functions, [WALK]);
});

test("an action goes on after the rule of the function that began it is gone, and such a game comes back", () => {
  // decision: D-386 "The action under way, a turn of a fight and the starts of rules may name by its number a rule of a function in a use (D-1141) that the copy of the map run no longer holds, as after its deletion while its action goes on, and two functions of a copy may bear one name."
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const slow = functionOf(4, "Zbiór", [rule(1, ALWAYS, GATHER)]);
  const fight = functionOf(5, "Walka", [rule(1, ALWAYS, EXPLORE)]);
  const game = gameWith(
    [saved(1, "Las", programOf([rule(1, ALWAYS, use(5))])), LIST[1]],
    [slow, fight],
  );
  const started = playing(0, game);
  assert.equal(
    started.run.current.activity.ruleId,
    inUse(1, 1),
    "precondition",
  );
  const without = editFunctionInCopy(started, 5, {
    rules: [],
    nextRuleId: 2,
  }).state;
  for (const [name, state] of Object.entries({
    "the rule deleted from the function": without,
    "the use deleted": setProgram(started, PLAIN).state,
    "another program": switchProgram(started, 2).state,
  })) {
    assert.deepEqual(state.run.current, started.run.current, name);
    assertComesBack(state, name);
  }
});

test("the game states the acts on functions make come back from their saves", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const none = gameWith([saved(1, "Las", PLAIN), LIST[1]]);
  assertComesBack(none, "a game that never had a function");
  const made = makeFunctionInCopy(playing(3, none), 1).state;
  assert.deepEqual(made.functions, [], "precondition");
  assertComesBack(made, "a function made in the map run");
  assertComesBack(discardCopyChanges(made).state, "the function discarded");
  const kept = saveCopyIntoProgram(made).state;
  assertComesBack(kept, "the function saved into the program");
  assertComesBack(
    saveCopyAsNewProgram(made, "Nowy").state,
    "the function saved with a new program",
  );
  assertComesBack(
    end(kept).state,
    "the counts beside the program after the run",
  );
  assertComesBack(
    editProgram(end(kept).state, 1, PLAIN).state,
    "the use taken out of the program counted",
  );

  const onList = makeFunction(none, 1, 1).state;
  assertComesBack(onList, "a function made on Programy");
  const unused = editProgram(onList, 1, PLAIN).state;
  const [{ id }] = unused.functions;
  assertComesBack(
    deleteFunction(unused, id).state,
    "the last function deleted",
  );

  const scope = {
    programs: true,
    discoveries: false,
    maps: false,
    chest: false,
    characters: false,
  };
  const reset = resetByScope(playing(), scope, T).state;
  assert.deepEqual(reset.functions, [], "precondition");
  assertComesBack(reset, "a reset of the programs beside a map run");
});

test("a copy holds two functions of one name where the list gave the name to another one meanwhile", () => {
  // decision: D-386 "The action under way, a turn of a fight and the starts of rules may name by its number a rule of a function in a use (D-1141) that the copy of the map run no longer holds, as after its deletion while its action goes on, and two functions of a copy may bear one name."
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const renamed = renameFunction(playing(), 4, "Dawny marsz").state;
  const taken = renameFunction(renamed, 5, "Marsz").state;
  const both = setProgram(
    taken,
    programOf([rule(1, HUNGRY, use(4)), rule(2, ALWAYS, use(5))]),
  ).state;
  assert.deepEqual(
    both.run.copy.functions.map(({ name }) => name),
    ["Marsz", "Marsz"],
    "precondition",
  );
  assertComesBack(both);
});

/** `lists` lists „którykolwiek” one within another, with the hunger inside. */
function deep(lists) {
  let condition = any(HUNGRY, HUNGRY);
  for (let depth = 1; depth < lists; depth += 1)
    condition = any(condition, HUNGRY);
  return condition;
}

test("the program of a loop started with a function holds a condition one joining deeper, and nothing else does", () => {
  // invariant: save-version
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const deepest = functionOf(4, "Głęboka", [
    rule(1, deep(100), EAT),
    rule(2, ALWAYS, EXPLORE),
  ]);
  const program = programOf([
    rule(1, HUNGRY, use(4)),
    rule(2, ALWAYS, EXPLORE),
  ]);
  const game = completedByAll({
    ...gameWith([saved(1, "Las", program)], [deepest]),
    solvedMaps: ["forestEdge", "forest"],
  });
  const looping = startLoop(
    game,
    { mapId: "forest", characterId: 1, programId: 1 },
    T,
  ).state;
  const back = assertComesBack(looping);
  assert.deepEqual(
    back.loops[1].program.groups[0].rules[0].condition,
    all(HUNGRY, deep(100)),
    "101 lists one within another",
  );

  const condition = (pick, lists) =>
    loadedAfter((held) => (pick(held).condition = deep(lists)));
  const inLoop = (held) => held.loops[2].program.groups[0].rules[0];
  assert.equal(condition(inLoop, 101).ok, true);
  assert.deepEqual(condition(inLoop, 102), SHAPE);
  for (const pick of [
    (held) => held.programs[1].program.groups[0].rules[0],
    (held) => held.functions[0].rules[0],
    (held) => held.run.copy.program.groups[0].rules[0],
    (held) => held.run.copy.functions[0].rules[0],
  ]) {
    assert.equal(condition(pick, 100).ok, true);
    assert.deepEqual(condition(pick, 101), SHAPE);
  }
});

test("the content of a function with a rule number too large to compose is refused, stored and edited alike", () => {
  const content = (id) => ({
    rules: [rule(id, ALWAYS, EXPLORE)],
    nextRuleId: id + 1,
  });
  for (const check of [
    (value) => checkFunctionContent(value, null, null, "map"),
    (value) => checkStoredFunctionContent(value, "map"),
  ]) {
    assert.deepEqual(check(content(BOUND - 1)), content(BOUND - 1));
    assert.throws(() => check(content(BOUND)), ProgramCheckError);
  }
});

test("a map run ended under a function comes back with its counts and faults", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const starving = gameWith(
    [saved(1, "Las", programOf([rule(1, ALWAYS, use(4))]))],
    [
      functionOf(4, "Marsz", [
        rule(1, ALWAYS, WANDER),
        rule(2, ALWAYS, EXPLORE),
      ]),
    ],
  );
  let { state } = send(
    starving,
    { mapId: "forest", characterId: 1, programId: 1 },
    1000,
  );
  for (let step = 0; step < 500 && !state.run.death; step += 1)
    state = advanceMinutes({ ...state, paused: false }, 60).state;
  assert.ok(state.run.death, "precondition: the map run ended in a death");
  state = settleDeath(state, T).state;
  assert.ok(
    Object.keys(state.ruleFaults.rules).includes(String(inUse(1, 2))),
    "precondition: a fault of a rule of the function",
  );
  assertComesBack(state);
});

const itemBelow = (item, value) => ({ kind: "itemBelow", item, value });

/** A function that gathers its thing while the stock of berries is below its number. */
const GATHERING = {
  ...functionOf(4, "Zbiory", [
    rule(
      1,
      { ...itemBelow("berry", 1), numberVariable: 2 },
      { ...GATHER, thingVariable: 1 },
    ),
  ]),
  variables: [
    { id: 1, name: "rzecz", kind: "thing", initial: "berry" },
    {
      id: 2,
      name: "liczba",
      kind: "number",
      condition: "itemBelow",
      initial: 3,
    },
  ],
  nextVariableId: 3,
};
const gathering = (thing, number) => ({
  use: 4,
  values: { 1: thing, 2: number },
});

/** A game whose program uses the gathering function once for each of `uses`. */
function gatheringGame(uses, held = GATHERING) {
  const rules = uses.map((each, at) => rule(at + 1, ALWAYS, each));
  rules.push(rule(uses.length + 1, ALWAYS, EXPLORE));
  return completedByAll({
    ...gameWith([saved(1, "Las", programOf(rules))], [held]),
    solvedMaps: ["forestEdge", "forest"],
  });
}

test("functions with variables and filled uses come back from the list, the copy of a map run and its base", () => {
  // invariant: save-version
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const uses = [gathering("stick", 5), gathering("berry", 3)];
  const played = playing(3, gatheringGame(uses));
  const changed = editFunctionInCopy(played, 4, {
    ...GATHERING,
    variables: [
      { ...GATHERING.variables[0], initial: "stick" },
      GATHERING.variables[1],
    ],
  }).state;
  assert.notDeepEqual(
    changed.run.copy.functions,
    changed.run.copy.baseFunctions,
    "precondition",
  );
  const back = assertComesBack(changed);
  assert.deepEqual(
    back.run.copy.program.groups[0].rules[0].action,
    gathering("stick", 5),
  );
  assert.deepEqual(back.functions, [GATHERING]);

  // A function that lost its last variable keeps the counter, and its use an empty list of values.
  const emptied = {
    ...functionOf(4, "Zbiory", [rule(1, ALWAYS, GATHER)]),
    variables: [],
    nextVariableId: 3,
  };
  for (const use of [{ use: 4, values: {} }, { use: 4 }])
    assertComesBack(gatheringGame([use], emptied));
  // Nothing limits the length of a name (D-1200).
  const [thing, number] = GATHERING.variables;
  const long = { ...thing, name: "a".repeat(100_000) };
  assertComesBack(
    gatheringGame(uses, { ...GATHERING, variables: [long, number] }),
  );
});

test("a loop comes back with the rules filled, one of a gone value among them and none of a thing that does not fit", () => {
  // invariant: save-version
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make"
  const uses = [
    gathering("stick", 5),
    gathering({ gone: "Tłuk" }, 5),
    gathering("rope", 5),
  ];
  const looping = startLoop(
    gatheringGame(uses),
    { mapId: "forest", characterId: 1, programId: 1 },
    T,
  ).state;
  const back = assertComesBack(looping);
  assert.deepEqual(
    back.loops[1].program.groups[0].rules.map(({ action }) => action),
    [GATHER, { gone: "Tłuk" }, EXPLORE],
  );
});

test("a saved game with ill-formed variables or values is refused whole, throwing nothing", () => {
  // invariant: saved-game-reader
  // invariant: save-version
  const state = playing(3, gatheringGame([gathering("stick", 5)]));
  const document = savedGame(withSaveTime(setPaused(state, true).state, T));
  const text = JSON.stringify(document);
  assert.equal(loadSavedGame(JSON.parse(text)).ok, true, "precondition");
  const places = {
    "the list": (game) => [game.functions[0], game.programs[0].program],
    "the copy": ({ run }) => [run.copy.functions[0], run.copy.program],
    "the base": ({ run }) => [run.copy.baseFunctions[0], run.copy.base],
  };
  const action = (program) => program.groups[0].rules[0].action;
  const cases = {
    "variables with no next number": (held) => delete held.nextVariableId,
    "a next number with no variables": (held) => delete held.variables,
    "variables that are none": (held) => (held.variables = null),
    "eleven variables": (held, program) => {
      for (let id = 3; id <= 11; id += 1) {
        const name = `rzecz (${id})`;
        held.variables.push({ ...held.variables[0], id, name });
        action(program).values[id] = "stick";
      }
      held.nextVariableId = 12;
    },
    "two variables of one name": (held) => (held.variables[1].name = "Rzecz"),
    "a huge number of a variable": (held) => (held.variables[1].id = 1e300),
    "a kind of a prototype key": (held) =>
      (held.variables[0].kind = "constructor"),
    "a mark without its variable": (held, program) => {
      held.variables.pop();
      delete action(program).values[2];
    },
    "a use without its values": (_, program) => delete action(program).values,
    "a value missing": (_, program) => delete action(program).values[1],
    "a value of no variable": (_, program) => (action(program).values[3] = 1),
    "a value of a prototype key": (_, program) =>
      (action(program).values[1] = "toString"),
    "a key of the values that is a prototype's": (_, program) =>
      (action(program).values = JSON.parse('{ "1": "stick", "__proto__": 5 }')),
    "a number that is an object": (_, program) =>
      (action(program).values[2] = [{ toString: 1 }]),
    "a gone value with a foreign key": (_, program) =>
      (action(program).values[1] = { gone: "Tłuk", misfit: true }),
  };
  for (const [place, pick] of Object.entries(places))
    for (const [name, change] of Object.entries(cases)) {
      const crafted = JSON.parse(text);
      change(...pick(crafted.game));
      assert.deepEqual(loadSavedGame(crafted), SHAPE, `${place}: ${name}`);
    }
});
