// The places of the view that read the rules of a function read them with the values of the use
// (D-1141, D-1147): the entries of the chronicle, the rules that never fired, „Teraz” and the lines of
// the card „Wyślij na wyprawę”. The states are made by the simulation from programs written out here,
// and an edit of the copy is written over them by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { expandedProgram } from "../../dist/browser/sim/program-functions.js";
import { unusableRules } from "../../dist/browser/sim/unusable-rules.js";
import { actEntries } from "../../dist/browser/view/chronicle-entries.js";
import { unfiredRules } from "../../dist/browser/view/end-window-lines.js";
import { nowRows } from "../../dist/browser/view/now-lines.js";
import { unusableLineText } from "../../dist/browser/view/unusable-rule-words.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  number,
  numberVariable,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";

const REAL_MS = 1760000000000;
const GATHER_BERRY = { kind: "gather", resource: "berry" };
const FEW_STICKS = { kind: "hereBelow", resource: "stick", value: 2 };

/** „Przerób” with no variable: it gathers berries where few sticks lie. */
const PLAIN = functionOf(5, "Przerób", [rule(1, FEW_STICKS, GATHER_BERRY)]);
/** The same with the resource and the number of the condition as variables. */
const VARIED = withVariables(
  functionOf(5, "Przerób", [
    rule(1, number(2, FEW_STICKS), thing(1, GATHER_BERRY)),
  ]),
  thingVariable(1, "berry", "surowiec"),
  numberVariable(2, "hereBelow", 2, "ile"),
);
const useWith = (resource, count = 2) => ({
  use: 5,
  values: { 1: resource, 2: count },
});

/** A map run of a program whose one rule is `action`, with the function `held` in the copy. */
function sent(held, action) {
  const game = gameWith(
    [saved(1, "A", programOf([rule(1, ALWAYS, action)]))],
    [held],
  );
  return send(game, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

/** `state` with the rules of the one group of the copy and the functions of the copy replaced. */
function edited(state, rules, functions) {
  const { copy } = state.run;
  const [group] = copy.program.groups;
  const program = { ...copy.program, groups: [{ ...group, rules }] };
  return {
    ...state,
    run: { ...state.run, copy: { ...copy, program, functions } },
  };
}

const entries = (before, after) =>
  actEntries({ kind: "edit", move: null }, before, after).map(
    (each) => each.text,
  );

// Catches a rule read by the name of the function alone, so that the two sentences are one text, and
// an entry of the function's rule for a change of a value of its use.
test("a changed value of a use gives one entry of the rule, with the values before and after", () => {
  // decision: D-1147 "On Programy as in a map run, the row of a rule with a function shows the values of the use right after the name"
  const before = sent(VARIED, useWith("berry"));
  const after = edited(
    before,
    [rule(1, ALWAYS, useWith("stick", 3))],
    [VARIED],
  );
  assert.deepEqual(entries(before, after), [
    "Zmieniono regułę 1.1: „Zawsze → Przerób — Jagoda · 2 szt.” na „Zawsze → Przerób — Patyk · 3 szt.”",
  ]);
});

// Catches an entry for a change after which the function's rules act as before.
test("variables added to a function, or one named, give no entry", () => {
  const before = sent(PLAIN, { use: 5 });
  const after = edited(before, [rule(1, ALWAYS, useWith("berry"))], [VARIED]);
  assert.deepEqual(entries(before, after), []);

  const named = {
    ...VARIED,
    variables: VARIED.variables.map((each) => ({ ...each, name: "co" })),
  };
  assert.deepEqual(
    entries(after, edited(after, [rule(1, ALWAYS, useWith("berry"))], [named])),
    [],
  );
});

// Catches the sentences of a changed function read with the things the function holds.
test("a changed rule of a function is read as the first use of it fills it", () => {
  // decision: D-292 "A change of a rule of a function that the program uses several times stands in the chronicle as one entry, with the number of the first use in which the change shows."
  const before = sent(VARIED, useWith("stick", 3));
  const changed = {
    ...VARIED,
    rules: [rule(1, ALWAYS, thing(1, GATHER_BERRY))],
  };
  const after = edited(
    before,
    [rule(1, ALWAYS, useWith("stick", 3))],
    [changed],
  );
  assert.deepEqual(entries(before, after), [
    "Zmieniono regułę 1.1.1: „Tu leży mniej niż 3 szt. · Patyk → Zbierz — Patyk” na „Zawsze → Zbierz — Patyk”",
  ]);
});

// Catches a change compared with the values of the first use alone, which reads there as before.
test("a change of a function that shows only in its second use is read as that use fills it", () => {
  // decision: D-292 "A change of a rule of a function that the program uses several times stands in the chronicle as one entry, with the number of the first use in which the change shows."
  const uses = (...things) =>
    things.map((each, at) => rule(at + 1, ALWAYS, useWith(each)));
  const plain = { ...VARIED, rules: [rule(1, FEW_STICKS, GATHER_BERRY)] };
  const changedIn = (...things) => {
    const before = edited(sent(VARIED, useWith("berry")), uses(...things), [
      VARIED,
    ]);
    return entries(before, edited(before, uses(...things), [plain]));
  };
  const read = (number) => [
    `Zmieniono regułę ${number}: „Tu leży mniej niż 2 szt. · Patyk → Zbierz — Patyk” na „Tu leży mniej niż 2 szt. · Patyk → Zbierz — Jagoda”`,
  ];
  assert.deepEqual(changedIn("berry", "stick"), read("1.2.1"));
  assert.deepEqual(changedIn("stick", "stick"), read("1.1.1"));
  assert.deepEqual(changedIn("berry", "berry"), []);
});

// Catches a removed use named from the functions of the copy after the act, which no longer hold it.
test("a removed rule with a function gives its name and values", () => {
  const before = sent(VARIED, useWith("stick"));
  assert.deepEqual(entries(before, edited(before, [], [])), [
    "Usunięto regułę 1.1: Zawsze → Przerób — Patyk · 2 szt.",
  ]);
});

test("a rule of a function that never fired is read with the values of its use", () => {
  // decision: D-1141 "Whatever the game reads from the program rules of a program, it reads from the rules of the functions the program uses too"
  const state = sent(VARIED, useWith("stick", 3));
  assert.deepEqual(unfiredRules(state), [
    {
      number: "1.1.1",
      text: "Tu leży mniej niż 3 szt. · Patyk → Zbierz — Patyk",
    },
  ]);
});

test("a use of an empty function that never fired stands with its values", () => {
  const state = sent({ ...VARIED, rules: [] }, useWith("stick", 3));
  assert.deepEqual(unfiredRules(state), [
    { number: "1.1", text: "Zawsze → Przerób — Patyk · 3 szt." },
  ]);
});

test("„Teraz” gives the action of a rule of a function with the value of the use", () => {
  const state = sent(VARIED, useWith("stick", 3));
  const expanded = expandedProgram(state.run.copy.program, [VARIED]);
  const [filled] = expanded.groups[0].rules;
  const rows = nowRows(
    {
      now: {
        kind: "action",
        action: filled.action,
        ruleId: filled.id,
        minutesLeft: 1,
        minutes: 1,
      },
      next: { kind: "none" },
    },
    state.run.copy.program,
    false,
    { gender: "feminine" },
    [VARIED],
  );
  assert.equal(rows.now.text, "Zbierz — Patyk");
});

// Catches the thing of a misfit part said twice, „patyk — patyk tu nie pasuje”.
test("the line of the send card says once that a value does not fit, and reads a value that does", () => {
  // decision: D-1202 "Where the thing a use of a function holds does not fit a rule of the function, that rule alone is passed over in that use"
  const eat = functionOf(6, "Posiłek", [
    rule(1, ALWAYS, thing(1, { kind: "eat", item: "berry" })),
    rule(2, ALWAYS, thing(2, { kind: "patrol", resource: "berry" })),
  ]);
  const held = withVariables(
    eat,
    thingVariable(1, "berry", "jadło"),
    thingVariable(2, "berry", "cel"),
  );
  const state = gameWith(
    [
      saved(
        1,
        "A",
        programOf([
          rule(1, ALWAYS, { use: 6, values: { 1: "stick", 2: "stick" } }),
          rule(2, ALWAYS, EXPLORE),
        ]),
      ),
    ],
    [held],
  );
  const program = expandedProgram(state.programs[0].program, [held]);
  const [character] = state.team.characters;
  const { lines } = unusableRules(
    state.understanding,
    character,
    program,
    "forest",
  );
  assert.deepEqual(lines.map(unusableLineText), [
    "patyk tu nie pasuje",
    "Obchód — Patyk — gałąź niewykupiona",
  ]);
});
