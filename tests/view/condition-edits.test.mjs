// The edits of a condition of several (D-491), tested without a browser: „+ warunek”, „+ nawias”,
// „W nawias”, the arrows and the deletion of a row, the deletion of a bracket, the switch and the
// edits of one row by its address, and the sentence of the chronicle and of the end window after
// them. A row is addressed by its group, its rule (null for the group's own condition) and its
// path: the index of the part at each list from the top down. Every result is handed to `setProgram`,
// which must store it as it stands; the depth of 100 lists is written out.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  withConditionBracket,
  withConditionConnective,
  withConditionItem,
  withConditionKind,
  withConditionPlace,
  withConditionResource,
  withConditionRow,
  withConditionRowMoved,
  withConditionValue,
  withConditionWrapped,
  withoutConditionBracket,
  withoutConditionRow,
} from "../../dist/browser/view/condition-edits.js";
import { copyChangeTexts } from "../../dist/browser/view/chronicle-entries.js";
import { unfiredRules } from "../../dist/browser/view/end-window-lines.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const STICK = { kind: "itemAtLeast", item: "stick", value: 5 };
const BERRY = { kind: "itemAtLeast", item: "berry", value: 2 };
const COLD = { kind: "temperatureBelow", value: 36 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const EXPLORE = { kind: "explore" };

/** A program of one group „Program” with one rule „{condition} → Eksploruj”. */
function programOf(condition, groupCondition = ALWAYS) {
  const program = programFromRules({ condition, action: EXPLORE });
  return {
    ...program,
    groups: [{ ...program.groups[0], condition: groupCondition }],
  };
}

/** A game with a manual map run on the first map, which the edits go to. */
const RUNNING = (() => {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(),
  ).state;
  return send(
    createCharacter(program, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_000_000,
  ).state;
})();

/** The conditions of a program as text, which shows the order of their keys too. */
function conditions(program) {
  return JSON.stringify(
    program.groups.map((group) => [
      group.condition,
      group.rules.map((each) => each.condition),
    ]),
  );
}

/**
 * The program as the map run stores it after the check, which must be the edit's own result, the
 * keys of its conditions in their order included.
 */
function stored(program) {
  assert.notEqual(program, null, "the edit changes something");
  const copy = setProgram(RUNNING, program).state.run.copy.program;
  assert.deepEqual(copy, program);
  assert.equal(conditions(copy), conditions(program));
  return program;
}

/** The condition of the only rule of the edit's result, after the check. */
function rule(program) {
  return stored(program).groups[0].rules[0].condition;
}

/** The result of `edit` on the rule of a program whose rule has `condition`. */
function onRule(condition, edit, ...rest) {
  return edit(programOf(condition), 1, 0, ...rest);
}

/** Lists one within another, `depth` of them, the innermost holding two conditions. */
function nested(depth) {
  let list = any(STICK, BERRY);
  for (let level = 1; level < depth; level += 1) list = all(list);
  return list;
}

/** The path to the innermost list of `nested(depth)`. */
const innermost = (depth) => Array(depth - 1).fill(0);

test("„+ warunek” appends a row „Zawsze” to the list it stands under", () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  assert.deepEqual(
    rule(onRule(any(STICK, BERRY), withConditionRow, [])),
    any(STICK, BERRY, ALWAYS),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY, COLD)), withConditionRow, [1])),
    all(STICK, any(BERRY, COLD, ALWAYS)),
  );
  // The one row of a condition becomes the first of a list „wszystkie”.
  assert.deepEqual(
    rule(onRule(STICK, withConditionRow, [])),
    all(STICK, ALWAYS),
  );
});

test("„+ warunek” changes nothing at a row of a list and at an address that names nothing", () => {
  assert.equal(onRule(all(STICK, BERRY), withConditionRow, [0]), null);
  assert.equal(onRule(all(STICK, BERRY), withConditionRow, [5]), null);
  assert.equal(onRule(STICK, withConditionRow, [0]), null);
  assert.equal(withConditionRow(programOf(STICK), 1, 3, []), null);
  assert.equal(withConditionRow(programOf(STICK), 9, 0, []), null);
});

test("„+ nawias” appends a bracket of one row „Zawsze” with the other connective than its list's", () => {
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY), withConditionBracket, [])),
    all(STICK, BERRY, any(ALWAYS)),
  );
  assert.deepEqual(
    rule(onRule(any(STICK, BERRY), withConditionBracket, [])),
    any(STICK, BERRY, all(ALWAYS)),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY, COLD)), withConditionBracket, [1])),
    all(STICK, any(BERRY, COLD, all(ALWAYS))),
  );
  // A condition of one row counts as a list „wszystkie”.
  assert.deepEqual(
    rule(onRule(STICK, withConditionBracket, [])),
    all(STICK, any(ALWAYS)),
  );
  assert.equal(onRule(all(STICK, BERRY), withConditionBracket, [0]), null);
});

test("„W nawias” at a row puts it into a bracket of that row alone, with the other connective", () => {
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY), withConditionWrapped, [1])),
    all(STICK, any(BERRY)),
  );
  assert.deepEqual(
    rule(onRule(any(STICK, BERRY), withConditionWrapped, [0])),
    any(all(STICK), BERRY),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY)), withConditionWrapped, [1, 0])),
    all(STICK, any(all(BERRY))),
  );
  assert.deepEqual(
    rule(onRule(STICK, withConditionWrapped, [])),
    all(any(STICK)),
  );
  assert.equal(onRule(all(STICK, BERRY), withConditionWrapped, [2]), null);
});

test("„W nawias” at a list of two parts or more takes it into a new list of the other connective", () => {
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY), withConditionWrapped, [])),
    any(all(STICK, BERRY)),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY, COLD)), withConditionWrapped, [1])),
    all(STICK, all(any(BERRY, COLD))),
  );
  assert.equal(onRule(all(STICK, any(BERRY)), withConditionWrapped, [1]), null);
  assert.equal(onRule(any(all(STICK, BERRY)), withConditionWrapped, []), null);
});

test("an arrow moves a row one place within its list, past a bracket whole", () => {
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY, COLD), withConditionRowMoved, [1], -1)),
    all(BERRY, STICK, COLD),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY, COLD), withConditionRowMoved, [1], 1)),
    all(STICK, COLD, BERRY),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY, COLD)), withConditionRowMoved, [0], 1)),
    all(any(BERRY, COLD), STICK),
  );
  assert.deepEqual(
    rule(onRule(all(any(BERRY, COLD), STICK), withConditionRowMoved, [1], -1)),
    all(STICK, any(BERRY, COLD)),
  );
  assert.deepEqual(
    rule(
      onRule(all(STICK, any(BERRY, COLD)), withConditionRowMoved, [1, 1], -1),
    ),
    all(STICK, any(COLD, BERRY)),
  );
});

test("an arrow changes nothing at the ends of its list, on a bracket, on one row and between two equal rows", () => {
  const nestedList = all(STICK, any(BERRY, COLD), HUNGRY);
  assert.equal(onRule(nestedList, withConditionRowMoved, [0], -1), null);
  assert.equal(onRule(nestedList, withConditionRowMoved, [2], 1), null);
  // At the end of a bracket the arrow does not leave it.
  assert.equal(onRule(nestedList, withConditionRowMoved, [1, 0], -1), null);
  assert.equal(onRule(nestedList, withConditionRowMoved, [1, 1], 1), null);
  assert.equal(onRule(nestedList, withConditionRowMoved, [1], -1), null);
  assert.equal(onRule(nestedList, withConditionRowMoved, [3], -1), null);
  assert.equal(onRule(STICK, withConditionRowMoved, [], 1), null);
  assert.equal(onRule(all(STICK, STICK), withConditionRowMoved, [0], 1), null);
});

test("„Usuń” takes a row out, and an emptied bracket goes with it", () => {
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY, COLD), withoutConditionRow, [1])),
    all(STICK, COLD),
  );
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY, COLD)), withoutConditionRow, [1, 0])),
    all(STICK, any(COLD)),
  );
  assert.deepEqual(
    rule(
      onRule(all(STICK, COLD, any(all(BERRY))), withoutConditionRow, [2, 0, 0]),
    ),
    all(STICK, COLD),
  );
});

test("a list at the top left with one condition of the closed list leaves it standing alone", () => {
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY), withoutConditionRow, [1])),
    STICK,
  );
  assert.deepEqual(
    rule(onRule(any(STICK, all(BERRY)), withoutConditionRow, [1, 0])),
    STICK,
  );
  // A list left with one part that is a bracket stays a list.
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY)), withoutConditionRow, [0])),
    all(any(BERRY)),
  );
});

test("„Usuń” never leaves a condition empty and changes nothing at a list", () => {
  assert.equal(onRule(STICK, withoutConditionRow, []), null);
  assert.equal(onRule(all(any(STICK)), withoutConditionRow, [0, 0]), null);
  assert.equal(
    onRule(any(all(any(STICK))), withoutConditionRow, [0, 0, 0]),
    null,
  );
  assert.equal(onRule(all(STICK, any(BERRY)), withoutConditionRow, [1]), null);
  assert.equal(onRule(all(STICK, BERRY), withoutConditionRow, []), null);
  assert.equal(onRule(all(STICK, BERRY), withoutConditionRow, [4]), null);
});

test("„Usuń nawias” takes a bracket out with what it holds", () => {
  assert.deepEqual(
    rule(onRule(all(STICK, any(BERRY, COLD)), withoutConditionBracket, [1])),
    STICK,
  );
  assert.deepEqual(
    rule(
      onRule(
        any(all(STICK, BERRY), COLD, HUNGRY),
        withoutConditionBracket,
        [0],
      ),
    ),
    any(COLD, HUNGRY),
  );
  // A bracket whose last part goes goes with it.
  assert.deepEqual(
    rule(
      onRule(
        all(STICK, COLD, any(all(BERRY))),
        withoutConditionBracket,
        [2, 0],
      ),
    ),
    all(STICK, COLD),
  );
});

test("„Usuń nawias” changes nothing at the whole condition, at a row and at an address that names nothing", () => {
  assert.equal(onRule(all(STICK, BERRY), withoutConditionBracket, []), null);
  assert.equal(onRule(all(STICK, BERRY), withoutConditionBracket, [0]), null);
  assert.equal(onRule(all(STICK, BERRY), withoutConditionBracket, [2]), null);
  assert.equal(onRule(all(any(STICK)), withoutConditionBracket, [0, 0]), null);
});

// Breaks: „Usuń nawias” left off, or deleting the rows, at a bracket that holds the whole condition;
// the rows given the connective of the list around the bracket rather than the bracket's own; more
// than the one pair of parentheses taken off; a bracket beside other parts losing only its
// parentheses rather than going with what it holds.
test("„Usuń nawias” of a bracket holding the whole condition takes off only its parentheses, its rows keeping the bracket's connective", () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again, and „Usuń nawias” of a bracket holding the whole condition takes off only its parentheses."
  // „W nawias” of the one row undone: the row alone again.
  assert.deepEqual(
    rule(onRule(all(any(STICK)), withoutConditionBracket, [0])),
    STICK,
  );
  // „W nawias” of the whole condition undone: „Patyk i Jagoda” again.
  assert.deepEqual(
    rule(onRule(any(all(STICK, BERRY)), withoutConditionBracket, [0])),
    all(STICK, BERRY),
  );
  // A bracket in the bracket stays.
  assert.deepEqual(
    rule(
      onRule(any(all(STICK, any(BERRY, COLD))), withoutConditionBracket, [0]),
    ),
    all(STICK, any(BERRY, COLD)),
  );
  // Of two brackets one within the other, each holding the whole condition, only the one pressed.
  assert.deepEqual(
    rule(onRule(all(any(all(STICK, BERRY))), withoutConditionBracket, [0])),
    any(all(STICK, BERRY)),
  );
  assert.deepEqual(
    rule(onRule(all(any(all(STICK, BERRY))), withoutConditionBracket, [0, 0])),
    all(all(STICK, BERRY)),
  );
  // The condition of a group too.
  assert.deepEqual(
    stored(
      withoutConditionBracket(
        programOf(ALWAYS, any(all(COLD, HUNGRY))),
        1,
        null,
        [0],
      ),
    ).groups[0].condition,
    all(COLD, HUNGRY),
  );
});

test("the switch gives a list of two parts or more its other connective", () => {
  assert.deepEqual(
    rule(onRule(all(STICK, BERRY), withConditionConnective, [], "any")),
    any(STICK, BERRY),
  );
  assert.deepEqual(
    rule(
      onRule(all(STICK, any(BERRY, COLD)), withConditionConnective, [1], "all"),
    ),
    all(STICK, all(BERRY, COLD)),
  );
});

test("the switch changes nothing for the connective that stands, a list of one part, a row and an address that names nothing", () => {
  const condition = all(STICK, any(BERRY));
  assert.equal(onRule(condition, withConditionConnective, [], "all"), null);
  assert.equal(onRule(condition, withConditionConnective, [1], "all"), null);
  assert.equal(onRule(condition, withConditionConnective, [0], "any"), null);
  assert.equal(
    onRule(any(all(STICK, BERRY)), withConditionConnective, [], "all"),
    null,
  );
  assert.equal(onRule(STICK, withConditionConnective, [], "any"), null);
  assert.equal(onRule(condition, withConditionConnective, [7], "any"), null);
});

test("an edit that would stand more than 100 lists deep changes nothing", () => {
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  const deepest = innermost(100);
  // A row more in the innermost list adds no depth.
  rule(onRule(nested(100), withConditionRow, deepest));
  assert.equal(onRule(nested(100), withConditionBracket, deepest), null);
  assert.equal(
    onRule(nested(100), withConditionWrapped, [...deepest, 0]),
    null,
  );
  assert.equal(onRule(nested(100), withConditionWrapped, deepest), null);
  const wide = all(nested(99), STICK);
  assert.equal(onRule(wide, withConditionWrapped, []), null);
  // One list fewer, and the same edits stand.
  const below = innermost(99);
  rule(onRule(nested(99), withConditionBracket, below));
  rule(onRule(nested(99), withConditionWrapped, [...below, 0]));
  rule(onRule(nested(99), withConditionWrapped, below));
});

test("the condition of a group is edited by the same address with no rule", () => {
  const program = programOf(STICK, any(COLD, HUNGRY));
  assert.deepEqual(
    stored(withConditionRow(program, 1, null, [])).groups[0].condition,
    any(COLD, HUNGRY, ALWAYS),
  );
  assert.deepEqual(
    stored(withoutConditionRow(program, 1, null, [0])).groups[0].condition,
    HUNGRY,
  );
  const changed = stored(withConditionValue(program, 1, null, 30, [1]));
  assert.deepEqual(
    changed.groups[0].condition,
    any(COLD, { ...HUNGRY, value: 30 }),
  );
  assert.deepEqual(changed.groups[0].rules[0].condition, STICK);
});

test("the kind, the number and the target of one row of a list change that row alone", () => {
  const condition = all(STICK, any(BERRY, COLD));
  const edit = (change) => rule(change(programOf(condition), 1, 0));
  assert.deepEqual(
    edit((program, group, index) =>
      withConditionKind(program, group, index, "always", [], [], [1, 1]),
    ),
    all(STICK, any(BERRY, ALWAYS)),
  );
  assert.deepEqual(
    edit((program, group, index) =>
      withConditionValue(program, group, index, 7, [0]),
    ),
    all({ ...STICK, value: 7 }, any(BERRY, COLD)),
  );
  assert.deepEqual(
    edit((program, group, index) =>
      withConditionItem(program, group, index, "moss", [1, 0]),
    ),
    all(STICK, any({ ...BERRY, item: "moss" }, COLD)),
  );
  const here = { kind: "hereBelow", resource: "stick", value: 3 };
  assert.deepEqual(
    rule(onRule(all(STICK, here), withConditionResource, "moss", [1])),
    all(STICK, { ...here, resource: "moss" }),
  );
  const empty = { kind: "emptyPlace", place: "mainHand" };
  assert.deepEqual(
    rule(onRule(any(empty, STICK), withConditionPlace, "pocket", [0])),
    any({ ...empty, place: "pocket" }, STICK),
  );
});

test("an edit of one row changes nothing at a list, at its own value and at an address that names nothing", () => {
  const condition = all(STICK, any(BERRY));
  assert.equal(
    onRule(condition, withConditionValue, 7),
    null,
    "the whole list",
  );
  assert.equal(
    onRule(condition, withConditionValue, 7, [1]),
    null,
    "a bracket",
  );
  assert.equal(onRule(condition, withConditionValue, 5, [0]), null);
  assert.equal(onRule(condition, withConditionValue, 7, [3]), null);
  assert.equal(onRule(condition, withConditionItem, "stick", [0]), null);
  assert.equal(
    onRule(condition, withConditionKind, "itemAtLeast", [], ["stick"], [0]),
    null,
  );
});

// Catches an entry of the chronicle that drops a condition, a word of a connective or the
// parentheses of a bracket, or that gives none for an edit that changes a row's place.
test("the chronicle gives an edited condition of several in one string, with its words and brackets", () => {
  // decision: D-288 "The sentence at the top of the editing and the chronicle give it in the same form."
  const before = programOf(STICK);
  assert.deepEqual(
    copyChangeTexts(before, stored(withConditionRow(before, 1, 0, [])), null),
    [
      "Zmieniono regułę 1.1: „Mam co najmniej 5 szt. · Patyk → Eksploruj” na „Mam co najmniej 5 szt. · Patyk i Zawsze → Eksploruj”",
    ],
  );
  const joined = programOf(all(STICK, any(COLD, HUNGRY)));
  assert.deepEqual(
    copyChangeTexts(
      joined,
      stored(withConditionRowMoved(joined, 1, 0, [1, 0], 1)),
      null,
    ),
    [
      "Zmieniono regułę 1.1: „Mam co najmniej 5 szt. · Patyk i (Temperatura poniżej 36 °C lub Sytość poniżej 40 %) → Eksploruj” na „Mam co najmniej 5 szt. · Patyk i (Sytość poniżej 40 % lub Temperatura poniżej 36 °C) → Eksploruj”",
    ],
  );
  const grouped = programOf(STICK, any(COLD, HUNGRY));
  assert.deepEqual(
    copyChangeTexts(
      grouped,
      stored(withConditionConnective(grouped, 1, null, [], "all")),
      null,
    ),
    ["Zmieniono grupę „Program”"],
  );
});

test("a rule that did not fire stands in the end window with its condition of several in one string", () => {
  const program = stored(
    withConditionBracket(programOf(all(STICK, BERRY)), 1, 0, []),
  );
  const run = setProgram(RUNNING, program).state;
  assert.deepEqual(unfiredRules(run), [
    {
      number: "1.1",
      text: "Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda i (Zawsze) → Eksploruj",
    },
  ]);
});

// A row moved within its list leaves the rule acting as before, and is a change of it all the same.
test("a move of a row sets the streak and the count of its rule to zero", () => {
  // decision: D-131 "Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets the streak and the number of beaten attacks of the map run in progress to zero"
  const base = setProgram(RUNNING, programOf(all(STICK, BERRY))).state;
  const played = {
    ...base,
    ruleCounts: { 1: 4 },
    run: { ...base.run, streak: 3, defeatedAttacks: 2 },
  };
  const next = withConditionRowMoved(played.run.copy.program, 1, 0, [0], 1);
  const after = setProgram(played, stored(next)).state;
  assert.deepEqual(after.ruleCounts, { 1: 0 });
  assert.equal(after.run.streak, 0);
  assert.equal(after.run.defeatedAttacks, 0);
});

test("a rule switched to the condition starts with 40, and it stands last in „Inne”", () => {
  const program = programFromRules({
    condition: ALWAYS,
    action: { kind: "wander" },
  });
  const [group] = program.groups;
  const changed = withConditionKind(
    program,
    group.id,
    0,
    "attackPossibleWithin",
    [],
    [],
  );
  assert.deepEqual(changed.groups[0].rules[0].condition, {
    kind: "attackPossibleWithin",
    value: 40,
  });
  const other = Object.entries(CONDITIONS)
    .filter(([, def]) => def.group === "other")
    .sort(([, a], [, b]) => a.place - b.place)
    .map(([id]) => id);
  assert.equal(other.at(-1), "attackPossibleWithin");
});
