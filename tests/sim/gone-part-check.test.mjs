// The check of a program and the strict load of a saved game state, on gone parts (D-547): the load
// takes a well-formed one in a program and nowhere else, and an edit keeps the ones it found but
// adds, doubles and renames none.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import {
  checkAction,
  checkJoinedCondition,
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const GONE_ACTION = { gone: "Wytwórz — tłuk" };
const GONE_CONDITION = { gone: "Zapas poniżej 8 szt. · tłuk" };
const GONE_OTHER = { gone: "Stary warunek" };
const GONE_ENTRY = { gone: "tłuk", count: 2 };
const all = (...parts) => ({ connective: "all", parts });

const rule = (id, condition = ALWAYS, action = EXPLORE) => ({
  id,
  condition,
  action,
});

const program = ({
  rules = [rule(1)],
  condition = ALWAYS,
  take = [],
  bring = [],
} = {}) => ({
  tripPlan: { take, bring },
  groups: [{ id: 1, name: "Program", condition, rules }],
  nextGroupId: 2,
  nextRuleId: 10,
});

/** The saved document of a new game whose one program is `held`. */
function documentWith(held) {
  const document = savedGame(withSaveTime(newGame(), 1_760_000_000_000));
  document.game.programs[0].program = structuredClone(held);
  return document;
}

test("a document whose program holds a gone action loads as it stands", () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”."
  const document = documentWith(
    program({ rules: [rule(1, ALWAYS, GONE_ACTION)] }),
  );
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
});

test("a gone part in a condition, a part of a list, a list and both trip lists loads as it stands, a name of 100 characters included", () => {
  // decision: D-547 "The name is what the player read of the element — its label, its number and its target, a piece the data no longer hold by its former name (D-549) — and is not empty and at most 100 characters long."
  const document = documentWith(
    program({
      condition: GONE_CONDITION,
      rules: [
        rule(1, all(ALWAYS, GONE_CONDITION), { gone: "a".repeat(100) }),
        rule(2, all(GONE_OTHER)),
      ],
      take: [GONE_ENTRY, { item: "stick", count: 1 }],
      bring: [GONE_ENTRY, { gone: "krzemień", count: 1 }],
    }),
  );
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
});

const BADLY_FORMED = {
  "an empty name": program({ rules: [rule(1, ALWAYS, { gone: "" })] }),
  "a name of spaces": program({ rules: [rule(1, { gone: "  " })] }),
  "a name of 101 characters": program({
    rules: [rule(1, ALWAYS, { gone: "a".repeat(101) })],
  }),
  "a name that is no text": program({ condition: { gone: 7 } }),
  "an action with a field beside its name": program({
    rules: [rule(1, ALWAYS, { ...GONE_ACTION, item: "stick" })],
  }),
  "a condition with a kind beside its name": program({
    condition: { ...GONE_CONDITION, kind: "always" },
  }),
  "an action with a count": program({
    rules: [rule(1, ALWAYS, { ...GONE_ACTION, count: 1 })],
  }),
  "a trip position with no count": program({ take: [{ gone: "tłuk" }] }),
  "a trip position with a count of 0": program({
    bring: [{ gone: "tłuk", count: 0 }],
  }),
  "a trip position with an item beside its name": program({
    take: [{ ...GONE_ENTRY, item: "stick" }],
  }),
  "one name twice on a trip list": program({
    take: [GONE_ENTRY, { gone: "tłuk", count: 5 }],
  }),
};

test("the load refuses a badly formed gone part as shape", () => {
  // decision: D-547 "The name is what the player read of the element — its label, its number and its target, a piece the data no longer hold by its former name (D-549) — and is not empty and at most 100 characters long."
  for (const [name, held] of Object.entries(BADLY_FORMED))
    assert.deepEqual(
      loadSavedGame(documentWith(held)),
      { ok: false, reason: "shape" },
      name,
    );
});

/** A new game with Ala sent to Las, as the game saves it. */
function sentDocument() {
  const created = createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
  const { state } = send(
    created.state,
    { mapId: "forest", characterId: 1 },
    23,
  );
  return savedGame(withSaveTime(state, 1_760_000_000_000));
}

test("the load refuses a gone part anywhere but in a program", () => {
  // decision: D-547 "Only the reader of D-206 makes such an element."
  const outside = {
    "the action going on": (game) => {
      game.run.current.activity = {
        kind: "rule",
        ruleId: 1,
        action: GONE_ACTION,
      };
    },
    "the frozen bring plan": (game) => game.run.bringPlan.push(GONE_ENTRY),
    "what the character entered with": (game) =>
      game.run.enteredWith.push(GONE_ENTRY),
    "the Understanding": (game) => game.understanding.actions.push(GONE_ACTION),
  };
  assert.equal(loadSavedGame(sentDocument()).ok, true, "precondition");
  for (const [name, put] of Object.entries(outside)) {
    const document = sentDocument();
    put(document.game);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: false, reason: "shape" },
      name,
    );
  }
});

const HELD = program({
  condition: GONE_OTHER,
  rules: [rule(1, GONE_CONDITION, GONE_ACTION), rule(2)],
  take: [GONE_ENTRY],
  bring: [{ gone: "krzemień", count: 4 }],
});

const edit = (change) => {
  const next = structuredClone(HELD);
  change(next.groups[0], next.tripPlan);
  return next;
};

const KEPT = {
  "nothing changed": () => {},
  "a rule moved": (group) => group.rules.reverse(),
  "a row moved to another rule": (group) => {
    group.rules[1].condition = group.rules[0].condition;
    group.rules[0].condition = ALWAYS;
  },
  "a row wrapped in a bracket": (group) => {
    group.rules[0].condition = all(ALWAYS, all(GONE_CONDITION, ALWAYS));
  },
  "the condition of a group moved into a rule": (group) => {
    group.rules[1].condition = group.condition;
    group.condition = ALWAYS;
  },
  "the count of a gone position changed": (group, plan) => {
    plan.take[0].count = 1;
  },
  "a gone part removed": (group, plan) => {
    group.rules[0].action = EXPLORE;
    plan.bring.pop();
  },
};

test("an edit that moves, wraps, removes or changes the count of a gone part passes the check", () => {
  // decision: D-547 "The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name."
  for (const [name, change] of Object.entries(KEPT)) {
    const next = edit(change);
    assert.deepEqual(checkProgram(next, null, HELD), next, name);
  }
});

const REFUSED = {
  "a new action": (group) => {
    group.rules[1].action = { gone: "Zjedz — tłuk" };
  },
  "a doubled action": (group) => {
    group.rules[1].action = GONE_ACTION;
  },
  "a doubled rule condition": (group) => {
    group.rules[1].condition = GONE_CONDITION;
  },
  "a renamed condition": (group) => {
    group.rules[0].condition = { gone: "Inny warunek" };
  },
  "the name of an action in a condition": (group) => {
    group.rules[1].condition = GONE_ACTION;
  },
  "the name of a condition as an action": (group) => {
    group.rules[1].action = GONE_CONDITION;
  },
  "a position of „Zabierz” moved to „Wynieś”": (group, plan) => {
    plan.bring.push(plan.take.pop());
  },
  "a position of „Wynieś” moved to „Zabierz”": (group, plan) => {
    plan.take.push(plan.bring.pop());
  },
};

test("an edit that adds, doubles or renames a gone part is refused", () => {
  // decision: D-547 "The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name."
  for (const [name, change] of Object.entries(REFUSED))
    assert.throws(
      () => checkProgram(edit(change), null, HELD),
      ProgramCheckError,
      name,
    );
  // With no program before the edit, every gone part is a new one.
  assert.throws(() => checkProgram(HELD, null), ProgramCheckError);
});

test("the check of one condition or one action alone takes no gone part", () => {
  for (const condition of [GONE_CONDITION, all(ALWAYS, GONE_CONDITION)])
    assert.throws(
      () => checkJoinedCondition(condition, null),
      ProgramCheckError,
    );
  assert.throws(() => checkAction(GONE_ACTION, new Set()), ProgramCheckError);
});

test("the game saves an edit of a program that holds a gone part, and of a run's copy that does", () => {
  // decision: D-547 "The rest of the program works, and the program can be sent, put into a loop, copied and edited as any other."
  const next = edit((group) => group.rules.reverse());
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const held = {
    ...created,
    programs: [{ ...created.programs[0], program: structuredClone(HELD) }],
  };
  const edited = editProgram(held, held.programs[0].id, next).state;
  assert.deepEqual(edited.programs[0].program, next);

  const sent = send(held, { mapId: "forest", characterId: 1 }, 23).state;
  assert.deepEqual(setProgram(sent, next).state.run.copy.program, next);
});
