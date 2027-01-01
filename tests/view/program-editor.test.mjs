// The pure rules of the program editor (D-288, D-306), tested without a browser. Importing the module
// must not touch the DOM. The rule list, the rule panel and the program panel draw them, and their
// cases stand in rule-editor.test.mjs and program-panel.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTION_GROUPS, ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CONDITION_GROUPS,
  CONDITIONS,
} from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  addGroup,
  renameGroup,
  removeGroup,
  dropRule,
  actionFieldValue,
  actionPriceText,
  actionTime,
  addRule,
  dropGroup,
  groupNumber,
  offeredItems,
  offeredResources,
  targetableResources,
  readNumberField,
  removeRule,
  ruleNumber,
  withActionItem,
  withActionKind,
  withActionResource,
} from "../../dist/browser/view/program-editor.js";
import {
  withConditionDirection,
  withConditionItem,
  withConditionKind,
  withConditionResource,
  withConditionValue,
} from "../../dist/browser/view/condition-edits.js";
import {
  actionSentence,
  conditionSentence,
  countText,
  groupSummary,
  ruleSentence,
} from "../../dist/browser/view/rule-sentence.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  conditionTargetPick,
  PICK_REASONS,
} from "../../dist/browser/view/rule-picks.js";
import { itemTargetTime } from "../../dist/browser/view/item-target-pick.js";
import {
  completeUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = {
  mapId: "forest",
  // The first character a new game creates takes the id 1.
  characterId: 1,
};
const LAS = ["stick", "berry", "moss", "fiber"];
const ALWAYS_EXPLORE = {
  id: 1,
  condition: { kind: "always" },
  action: { kind: "explore" },
};
const BELOW_WANDER = {
  id: 2,
  condition: { kind: "hereBelow", resource: "berry", value: 4 },
  action: { kind: "wander" },
};
const ALWAYS_WALK = {
  id: 3,
  condition: { kind: "always" },
  action: { kind: "walkTo", resource: "moss" },
};
const THREE = {
  groups: [
    {
      id: 1,
      name: "Program",
      condition: { kind: "always" },
      rules: [ALWAYS_EXPLORE, BELOW_WANDER, ALWAYS_WALK],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 4,
};
/** The actions on the campfire, the furnace and the backpack, in the order of the pick. */
const CAMPFIRE_AND_BACKPACK = [
  "craftCampfire",
  "lightCampfire",
  "lightItem",
  "flintCampfire",
  "flintItem",
  "lanternCampfire",
  "feedCampfire",
  "lightFurnace",
  "feedFurnace",
  "rekindleFurnace",
  "dismantleCampfire",
  "eat",
];
/** The actions of the campfire that name nothing; the three verbs with a target are not among them (D-443). */
const CAMPFIRE = ["craftCampfire", "lightCampfire"];

/** The numbers the conditions take, written out from D-376. */
const HERE_BELOW = { defaultValue: 1, min: 0, max: 50, step: 1 };
const TEMPERATURE = { defaultValue: 36.5, min: 30, max: 37, step: 0.1 };
// The items the editor is given, in the order it offers them: written out, so that a new item
// in the data changes none of these cases.
const ITEMS_LISTED = ["stick", "berry", "moss", "fiber", "bandage"];

/** A deep copy, to show that an edit leaves its input as it was. */
const copy = (value) => JSON.parse(JSON.stringify(value));

/** The program a game state holds: the copy during a map run, else the only program of the list. */
function heldProgram(state) {
  return state.run === null
    ? state.programs[0].program
    : state.run.copy.program;
}

// D-90 and D-93. Catches reused numbers, lost groups, insertion before removal and counts tied to
// position.
test("groups append with monotonic numbers through rename and deletion, including the last group", () => {
  // decision: D-90 "A program holds an ordered list of rule groups, and every program rule belongs to exactly one of those groups"
  const initial = newGame().programs[0].program;
  const added = addGroup(initial);
  assert.equal(added.groups.length, 2);
  assert.deepEqual(added.groups[1], {
    id: 2,
    name: "Grupa 2",
    condition: { kind: "always" },
    rules: [],
  });
  const renamed = renameGroup(added, 2, "Plan");
  assert.equal(renamed.groups[1].name, "Plan");
  assert.deepEqual(renamed.groups[0], initial.groups[0]);
  const populated = addRule(renamed, 2);
  assert.deepEqual(populated.groups[1].rules, [ALWAYS_EXPLORE]);
  const removed = removeGroup(populated, 2);
  assert.deepEqual(removed.groups, initial.groups);
  const empty = removeGroup(removed, 1);
  assert.deepEqual(empty.groups, []);
  const again = addGroup(empty);
  assert.equal(again.groups[0].name, "Grupa 3");
  assert.equal(again.groups[0].id, 3);
  assert.equal(again.nextRuleId, 2);
  for (const candidate of [added, renamed, populated, removed, empty, again]) {
    assert.deepEqual(
      heldProgram(setProgram(newGame(), candidate).state),
      candidate,
    );
  }
  assert.deepEqual(initial, newGame().programs[0].program);
});

test("group conditions offer the same kinds and editable fields while preserving rules and counts", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  // decision: D-151 "The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie przeciwnika” compares its opponent’s current health points, with strict less-than comparison in the direction „poniżej” and from the number up in „co najmniej”; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-93 "The count starts from zero at the start of each manual map run, a map run restart included, at a switch of the character to another program, and when the program rule's condition or action changes; it survives reordering the rule, moving it to another rule group, changing its group's condition or name, and a save of the copy"
  const state = {
    ...setProgram(newGame(), THREE).state,
    ruleCounts: { 1: 7, 2: 3, 3: 1 },
    countsProgram: 1,
  };
  for (const [kind, expected] of [
    ["hereBelow", { kind: "hereBelow", resource: "stick", value: 1 }],
    ["temperatureBelow", { kind: "temperatureBelow", value: 36.5 }],
    ["satietyBelow", { kind: "satietyBelow", value: 50 }],
    // D-376: „Energia natury poniżej” starts at 30.
    ["natureEnergyBelow", { kind: "natureEnergyBelow", value: 30 }],
    ["staminaBelow", { kind: "staminaBelow", value: 50 }],
    ["opponentPrepares", { kind: "opponentPrepares", move: "blow" }],
    ["itemBelow", { kind: "itemBelow", item: "stick", value: 8 }],
    ["campfireLeftBelow", { kind: "campfireLeftBelow", value: 20 }],
    ["healthBelow", { kind: "healthBelow", value: 50 }],
    ["opponentHealthBelow", { kind: "opponentHealthBelow", value: 10 }],
    ["awayFromCampfire", { kind: "awayFromCampfire" }],
  ]) {
    const changed = withConditionKind(THREE, 1, null, kind, LAS, ITEMS_LISTED);
    assert.ok(changed, kind);
    assert.deepEqual(changed.groups[0].condition, expected);
    assert.deepEqual(changed.groups[0].rules, THREE.groups[0].rules);
    assert.deepEqual(setProgram(state, changed).state.ruleCounts, {
      1: 7,
      2: 3,
      3: 1,
    });
    assert.deepEqual(
      withConditionKind(changed, 1, null, "always", LAS, ITEMS_LISTED).groups[0]
        .condition,
      { kind: "always" },
    );
  }
  const resource = withConditionKind(
    THREE,
    1,
    null,
    "hereBelow",
    LAS,
    ITEMS_LISTED,
  );
  assert.deepEqual(
    withConditionResource(resource, 1, null, "moss").groups[0].condition,
    { kind: "hereBelow", resource: "moss", value: 1 },
  );
  assert.deepEqual(
    withConditionValue(resource, 1, null, 9).groups[0].condition,
    { kind: "hereBelow", resource: "stick", value: 9 },
  );
  const item = withConditionKind(
    THREE,
    1,
    null,
    "itemBelow",
    LAS,
    ITEMS_LISTED,
  );
  assert.deepEqual(
    withConditionItem(item, 1, null, "berry").groups[0].condition,
    { kind: "itemBelow", item: "berry", value: 8 },
  );
  assert.equal(
    withConditionKind(THREE, 1, null, "always", LAS, ITEMS_LISTED),
    null,
  );
  assert.equal(withConditionValue(THREE, 1, null, 9), null);
});

test("native drop targets place a rule before the target after removal, or append to a group", () => {
  // decision: D-90 "A program holds an ordered list of rule groups, and every program rule belongs to exactly one of those groups"
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  const input = {
    ...THREE,
    groups: [
      ...THREE.groups,
      { id: 8, name: "Empty", condition: { kind: "always" }, rules: [] },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 9,
  };
  const snapshot = copy(input);
  for (const [label, id, groupId, beforeId, expected] of [
    ["downward", 1, 1, 3, [[2, 1, 3], []]],
    ["upward", 3, 1, 1, [[3, 1, 2], []]],
    ["append same group", 1, 1, undefined, [[2, 3, 1], []]],
    ["empty group", 2, 8, undefined, [[1, 3], [2]]],
  ]) {
    const moved = dropRule(input, id, groupId, beforeId);
    assert.ok(moved, label);
    assert.deepEqual(
      moved.groups.map((group) => group.rules.map((rule) => rule.id)),
      expected,
      label,
    );
    const state = {
      ...setProgram(newGame(), input).state,
      ruleCounts: { 1: 7, 2: 3, 3: 1 },
      countsProgram: 1,
    };
    const checked = setProgram(state, moved).state;
    assert.deepEqual(checked.ruleCounts, { 1: 7, 2: 3, 3: 1 });
    assert.deepEqual(heldProgram(checked), moved);
  }
  const transferred = dropRule(input, 2, 8);
  const back = dropRule(transferred, 2, 1, 3);
  assert.deepEqual(
    back.groups.map((group) => group.rules.map((rule) => rule.id)),
    [[1, 2, 3], []],
  );
  for (const args of [
    [1, 1, 1],
    [99, 1],
    [1, 99],
    [1, 1, 99],
    [1, 8, 2],
  ]) {
    assert.equal(dropRule(input, ...args), null, JSON.stringify(args));
  }
  assert.deepEqual(input, snapshot);
});

test("importing the editor touches no DOM: Node has no document and the import succeeded", () => {
  assert.equal(typeof globalThis.document, "undefined");
  assert.equal(typeof addRule, "function");
});

test("the number field: empty or not a number keeps the previous value and commits nothing", () => {
  for (const text of [
    "",
    "   ",
    "abc",
    "12abc",
    "Infinity",
    "-Infinity",
    "NaN",
  ]) {
    assert.deepEqual(
      readNumberField(text, 7, HERE_BELOW),
      { value: 7, commit: false },
      JSON.stringify(text),
    );
  }
});

test("the number field: a number is rounded to a whole number and committed when it differs", () => {
  assert.deepEqual(readNumberField("12", 1, HERE_BELOW), {
    value: 12,
    commit: true,
  });
  assert.deepEqual(readNumberField(" 12 ", 1, HERE_BELOW), {
    value: 12,
    commit: true,
  });
  assert.deepEqual(readNumberField("12.4", 1, HERE_BELOW), {
    value: 12,
    commit: true,
  });
  assert.deepEqual(readNumberField("12.5", 1, HERE_BELOW), {
    value: 13,
    commit: true,
  });
  assert.deepEqual(readNumberField("0", 1, HERE_BELOW), {
    value: 0,
    commit: true,
  });
});

test("the number field: a number is clamped to the data's range 0–50", () => {
  assert.equal(CONDITIONS.hereBelow.min, 0);
  assert.equal(CONDITIONS.hereBelow.max, 50);
  assert.deepEqual(readNumberField("51", 1, HERE_BELOW), {
    value: 50,
    commit: true,
  });
  assert.deepEqual(readNumberField("999", 1, HERE_BELOW), {
    value: 50,
    commit: true,
  });
  assert.deepEqual(readNumberField("-3", 1, HERE_BELOW), {
    value: 0,
    commit: true,
  });
  assert.deepEqual(readNumberField("-0.4", 1, HERE_BELOW), {
    value: 0,
    commit: true,
  });
  assert.ok(
    Object.is(readNumberField("-0.4", 1, HERE_BELOW).value, 0),
    "a rounded -0 is written back as 0",
  );
});

test("the number field: the same value after rounding or clamping is written back but not committed", () => {
  assert.deepEqual(readNumberField("12", 12, HERE_BELOW), {
    value: 12,
    commit: false,
  });
  assert.deepEqual(readNumberField("11.6", 12, HERE_BELOW), {
    value: 12,
    commit: false,
  });
  assert.deepEqual(readNumberField("80", 50, HERE_BELOW), {
    value: 50,
    commit: false,
  });
});

test("the number field: a temperature is rounded to the step of 0.1 and kept as the decimal the check keeps", () => {
  assert.deepEqual(readNumberField("36.57", 36.5, TEMPERATURE), {
    value: 36.6,
    commit: true,
  });
  assert.deepEqual(readNumberField("36.62", 36.5, TEMPERATURE), {
    value: 36.6,
    commit: true,
  });
  assert.deepEqual(readNumberField("35", 36.5, TEMPERATURE), {
    value: 35,
    commit: true,
  });
  assert.deepEqual(readNumberField("36.5", 36.5, TEMPERATURE), {
    value: 36.5,
    commit: false,
  });
  assert.deepEqual(readNumberField("36.53", 36.5, TEMPERATURE), {
    value: 36.5,
    commit: false,
  });
  const tenths = readNumberField("30.3", 36.5, TEMPERATURE).value;
  assert.equal(String(tenths), "30.3", "never 30.299999999999997");
});

test("the number field: a temperature is clamped to 30.0–37.0", () => {
  assert.deepEqual(readNumberField("29", 36.5, TEMPERATURE), {
    value: 30,
    commit: true,
  });
  assert.deepEqual(readNumberField("40", 36.5, TEMPERATURE), {
    value: 37,
    commit: true,
  });
  assert.deepEqual(readNumberField("-5", 30, TEMPERATURE), {
    value: 30,
    commit: false,
  });
});

test("„Dodaj regułę” appends a fresh „Zawsze → Eksploruj” to the named group", () => {
  // decision: D-124 "„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288)"
  assert.deepEqual(addRule(newGame().programs[0].program, 1).groups[0].rules, [
    ALWAYS_EXPLORE,
  ]);
  const before = copy(THREE);
  const added = addRule(THREE, 1);
  assert.deepEqual(added.groups[0].rules, [
    ALWAYS_EXPLORE,
    BELOW_WANDER,
    ALWAYS_WALK,
    { ...ALWAYS_EXPLORE, id: 4 },
  ]);
  assert.equal(added.nextRuleId, 5);
  assert.deepEqual(THREE, before);
});

test("„Usuń” removes the rule at its position without reassigning identities", () => {
  assert.deepEqual(removeRule(THREE, 1, 1).groups[0].rules, [
    ALWAYS_EXPLORE,
    ALWAYS_WALK,
  ]);
  assert.deepEqual(removeRule(THREE, 1, 2).groups[0].rules, [
    ALWAYS_EXPLORE,
    BELOW_WANDER,
  ]);
  const single = {
    ...THREE,
    groups: [{ ...THREE.groups[0], rules: [ALWAYS_WALK] }],
  };
  assert.deepEqual(removeRule(single, 1, 0).groups[0].rules, []);
  assert.equal(removeRule(single, 1, 0).nextRuleId, 4);
});

test("switching the condition to „Tu leży mniej niż” takes the map's first resource and the data's default N", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  assert.deepEqual(
    withConditionKind(THREE, 1, 0, "hereBelow", LAS, ITEMS_LISTED).groups[0]
      .rules[0],
    {
      id: 1,
      condition: { kind: "hereBelow", resource: "stick", value: 1 },
      action: { kind: "explore" },
    },
  );
  assert.deepEqual(
    withConditionKind(THREE, 1, 0, "hereBelow", ["moss", "stick"]).groups[0]
      .rules[0].condition,
    { kind: "hereBelow", resource: "moss", value: 1 },
  );
});

test("switching the condition to a new kind puts in the kind's default number, and Patyk for „Zapas poniżej”", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  const switched = (kind) =>
    withConditionKind(THREE, 1, 0, kind, LAS, ITEMS_LISTED).groups[0].rules[0]
      .condition;
  assert.deepEqual(switched("temperatureBelow"), {
    kind: "temperatureBelow",
    value: 36.5,
  });
  assert.deepEqual(switched("satietyBelow"), {
    kind: "satietyBelow",
    value: 50,
  });
  assert.deepEqual(switched("itemBelow"), {
    kind: "itemBelow",
    item: "stick",
    value: 8,
  });
  assert.deepEqual(switched("campfireLeftBelow"), {
    kind: "campfireLeftBelow",
    value: 20,
  });
  assert.deepEqual(switched("awayFromCampfire"), { kind: "awayFromCampfire" });
  assert.deepEqual(
    withConditionKind(THREE, 1, 0, "itemBelow", [], ITEMS_LISTED).groups[0]
      .rules[0].condition.kind,
    "itemBelow",
    "„Zapas poniżej” is bound to no map",
  );
  assert.deepEqual(
    withConditionKind(
      {
        ...THREE,
        groups: [
          {
            ...THREE.groups[0],
            rules: [
              { ...ALWAYS_EXPLORE, condition: switched("temperatureBelow") },
            ],
          },
        ],
      },
      1,
      0,
      "satietyBelow",
      LAS,
      ITEMS_LISTED,
    ).groups[0].rules[0].condition,
    { kind: "satietyBelow", value: 50 },
    "switching from one number kind to another puts in the new kind's default",
  );
});

test("„Zapas poniżej” offers every item of the data, and its item and number can be chosen", () => {
  let program = withConditionKind(THREE, 1, 1, "itemBelow", LAS, ITEMS_LISTED);
  for (const item of ITEMS_LISTED.slice(1)) {
    program = withConditionItem(program, 1, 1, item);
    assert.equal(program.groups[0].rules[1].condition.item, item);
  }
  const last = ITEMS_LISTED[ITEMS_LISTED.length - 1];
  assert.equal(withConditionItem(program, 1, 1, last), null);
  assert.equal(
    withConditionItem(THREE, 1, 1, last),
    null,
    "not „Zapas poniżej”",
  );
  assert.deepEqual(
    withConditionValue(program, 1, 1, 3).groups[0].rules[1].condition,
    {
      kind: "itemBelow",
      item: last,
      value: 3,
    },
  );
});

test("the number of the body's and the campfire's conditions can be chosen; „Ognisko tutaj” takes none", () => {
  const withKind = (kind) =>
    withConditionKind(THREE, 1, 0, kind, LAS, ITEMS_LISTED);
  assert.deepEqual(
    withConditionValue(withKind("temperatureBelow"), 1, 0, 35.2).groups[0]
      .rules[0].condition,
    { kind: "temperatureBelow", value: 35.2 },
  );
  assert.deepEqual(
    withConditionValue(withKind("campfireLeftBelow"), 1, 0, 5).groups[0]
      .rules[0].condition,
    { kind: "campfireLeftBelow", value: 5 },
  );
  assert.equal(withConditionValue(withKind("satietyBelow"), 1, 0, 50), null);
  assert.equal(withConditionValue(withKind("awayFromCampfire"), 1, 0, 5), null);
  assert.equal(withConditionValue(THREE, 1, 0, 5), null, "„Zawsze”");
});

test("switching the condition to „Zawsze” drops its resource and number; the same kind commits nothing", () => {
  assert.deepEqual(
    withConditionKind(THREE, 1, 1, "always", LAS, ITEMS_LISTED).groups[0]
      .rules[1],
    {
      id: 2,
      condition: { kind: "always" },
      action: { kind: "wander" },
    },
  );
  assert.equal(
    withConditionKind(THREE, 1, 1, "hereBelow", LAS, ITEMS_LISTED),
    null,
  );
  assert.equal(
    withConditionKind(THREE, 1, 0, "always", LAS, ITEMS_LISTED),
    null,
  );
});

test("switching the action to „Idź” takes the map's first resource; other kinds carry none", () => {
  assert.deepEqual(
    withActionKind(THREE, 1, 0, "walkTo", LAS).groups[0].rules[0],
    {
      id: 1,
      condition: { kind: "always" },
      action: { kind: "walkTo", resource: "stick" },
    },
  );
  assert.deepEqual(
    withActionKind(THREE, 1, 2, "wander", LAS).groups[0].rules[2].action,
    {
      kind: "wander",
    },
  );
  assert.deepEqual(
    withActionKind(THREE, 1, 2, "explore", LAS).groups[0].rules[2].action,
    {
      kind: "explore",
    },
  );
  assert.equal(withActionKind(THREE, 1, 2, "walkTo", LAS), null);
  assert.equal(withActionKind(THREE, 1, 0, "explore", LAS), null);
});

test("switching the action to „Zbierz” takes the map's first resource, and its resource can be chosen", () => {
  const gathering = withActionKind(THREE, 1, 0, "gather", LAS);
  assert.deepEqual(gathering.groups[0].rules[0], {
    id: 1,
    condition: { kind: "always" },
    action: { kind: "gather", resource: "stick" },
  });
  assert.deepEqual(
    withActionKind(THREE, 1, 2, "gather", ["berry", "stick"]).groups[0].rules[2]
      .action,
    { kind: "gather", resource: "berry" },
  );
  assert.deepEqual(
    withActionResource(gathering, 1, 0, "fiber").groups[0].rules[0].action,
    {
      kind: "gather",
      resource: "fiber",
    },
  );
  assert.equal(withActionResource(gathering, 1, 0, "stick"), null);
  assert.equal(withActionKind(gathering, 1, 0, "gather", LAS), null);
  assert.deepEqual(
    withActionKind(gathering, 1, 0, "wander", LAS).groups[0].rules[0].action,
    {
      kind: "wander",
    },
  );
  assert.equal(withActionKind(THREE, 1, 0, "gather", []), null);
});

test("„Idź — ognisko” and the actions of the campfire that name nothing are offered without a target", () => {
  for (const kind of ["walkToCampfire", ...CAMPFIRE]) {
    const switched = withActionKind(THREE, 1, 2, kind, LAS, ITEMS_LISTED);
    assert.deepEqual(switched.groups[0].rules[2], {
      id: 3,
      condition: { kind: "always" },
      action: { kind },
    });
    assert.equal(withActionResource(switched, 1, 2, "stick"), null, kind);
    assert.equal(
      withActionKind(switched, 1, 2, kind, LAS, ITEMS_LISTED),
      null,
      kind,
    );
    assert.deepEqual(
      withActionKind(THREE, 1, 0, kind, [], ITEMS_LISTED).groups[0].rules[0]
        .action,
      { kind },
      `${kind} needs no resource of the map`,
    );
  }
});

// decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
test("„Zjedz”, „Zasil” and „Zapal” are offered with one of their targets, and with none while the items offer none", () => {
  for (const [kind, item] of [
    ["eat", "berry"],
    ["feedCampfire", "stick"],
    ["lightItem", "stick"],
  ]) {
    assert.equal(
      withActionKind(THREE, 1, 0, kind, [], []),
      null,
      `${kind} with no target offered`,
    );
    assert.deepEqual(
      withActionKind(THREE, 1, 0, kind, [], [item]).groups[0].rules[0].action,
      { kind, item },
      kind,
    );
  }
});

test("choosing a resource or a number changes only that rule; the same choice commits nothing", () => {
  const before = copy(THREE);
  assert.deepEqual(
    withConditionResource(THREE, 1, 1, "fiber").groups[0].rules,
    [
      ALWAYS_EXPLORE,
      {
        ...BELOW_WANDER,
        condition: { kind: "hereBelow", resource: "fiber", value: 4 },
      },
      ALWAYS_WALK,
    ],
  );
  assert.deepEqual(
    withConditionValue(THREE, 1, 1, 12).groups[0].rules[1].condition,
    {
      kind: "hereBelow",
      resource: "berry",
      value: 12,
    },
  );
  assert.deepEqual(
    withActionResource(THREE, 1, 2, "stick").groups[0].rules[2].action,
    {
      kind: "walkTo",
      resource: "stick",
    },
  );
  assert.equal(withConditionResource(THREE, 1, 1, "berry"), null);
  assert.equal(withConditionValue(THREE, 1, 1, 4), null);
  assert.equal(withActionResource(THREE, 1, 2, "moss"), null);
  assert.deepEqual(THREE, before);
});

test("the resource lists offer the resources of every map before sending and the run's map's during a run, in order", () => {
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed, with its reason where one of those above fits and with none otherwise, and the player can change it"
  // D-289: with no map run every discovered target may be picked, whichever maps are open.
  const game = newKnowingGame();
  assert.deepEqual(game.solvedMaps, []);
  // The first map of the data that lays stone is Zbocze, so stone stands after the resources of Las, whose maps
  // come first in the data; the mushroom and the herb lie on Las — wataha, which stands before Zbocze in the
  // data, after the four of Las; the ore lies first on Zbocze — żleb, after them all.
  assert.deepEqual(offeredResources(game), [
    ...LAS,
    "mushroom",
    "herb",
    "stone",
    "ore",
  ]);
  const onLas = send(
    createCharacter(withEdgeSolved(game), "Ala").state,
    SENT,
    1760000000000,
  ).state;
  assert.deepEqual(offeredResources(onLas), LAS);
  const onEdge = send(
    createCharacter(newKnowingGame(), "Ala").state,
    { mapId: "forestEdge", characterId: 1 },
    1760000000000,
  ).state;
  assert.deepEqual(offeredResources(onEdge), ["stick", "berry"]);
  // Zbocze, opened by Las — głębiej, lists its stone first, as its resources stand in the data.
  const onSlope = send(
    createCharacter(
      {
        ...newKnowingGame(),
        solvedMaps: ["forestEdge", "forest", "forestDeep"],
      },
      "Ala",
    ).state,
    { mapId: "slope", characterId: 1 },
    1760000000000,
  ).state;
  assert.equal(
    onSlope.run.mapId,
    "slope",
    "precondition: the run is on Zbocze",
  );
  assert.deepEqual(offeredResources(onSlope), [
    "stone",
    "stick",
    "berry",
    "mushroom",
    "herb",
  ]);
});

// D-124, D-121. An Understanding named here: a new game holds the condition "Zawsze", the action
// "Eksploruj" and the archetype of the mage; the first chill adds "Wędruj" and "Temperatura poniżej"
// (written out here, not read from the data).
const AFTER_FIRST_CHILL = completeUnderstanding({
  actions: ["explore", "wander"],
  conditions: ["always", "temperatureBelow"],
});
const gameKnowing = (understanding) => ({ ...newGame(), understanding });

test("the offer is the repertoire: a new game offers „Eksploruj” and no resource and no item, the first chill adds „Wędruj”", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game"
  // decision: D-121 "The Understanding of a new game holds the action „Eksploruj”"
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const offered = (state) =>
    actionPickGroups(state, EXPLORE).flatMap((section) =>
      section.cells.map((cell) => cell.value),
    );
  const fresh = newGame();
  assert.deepEqual(offered(fresh), ["explore"]);
  assert.deepEqual(offeredResources(fresh), []);
  assert.deepEqual(offeredItems(fresh), []);
  assert.deepEqual(offered(gameKnowing(AFTER_FIRST_CHILL)), [
    "explore",
    "wander",
  ]);
});

test("target lists follow the Understanding's items: resources of the shown map in the map's order, backpack items in the data's order, the campfire in neither", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const state = gameKnowing(
    completeUnderstanding({
      conditions: ["always"],
      items: ["moss", "campfire", "stick"],
    }),
  );
  assert.deepEqual(offeredResources(state), ["stick", "moss"]);
  assert.deepEqual(offeredItems(state), ["stick", "moss"]);
  const onlyCampfire = gameKnowing(
    completeUnderstanding({
      conditions: ["always"],
      items: ["campfire"],
    }),
  );
  assert.deepEqual(offeredResources(onlyCampfire), []);
  assert.deepEqual(offeredItems(onlyCampfire), []);
});

test("a condition switching to „Zapas poniżej” takes the first of the offered items where Patyk is not among them; with none offered nothing is committed", () => {
  assert.deepEqual(
    withConditionKind(THREE, 1, 0, "itemBelow", LAS, ["moss", "fiber"])
      .groups[0].rules[0].condition,
    { kind: "itemBelow", item: "moss", value: 8 },
  );
  assert.equal(withConditionKind(THREE, 1, 0, "itemBelow", LAS, []), null);
  assert.deepEqual(
    withConditionKind(THREE, 1, 0, "temperatureBelow", [], []).groups[0]
      .rules[0].condition,
    { kind: "temperatureBelow", value: 36.5 },
  );
});

test("„Zapas poniżej” starts with Patyk wherever Patyk stands among the offered items, and with the first offered item where Patyk is not offered", () => {
  // decision: D-423 "A new condition „Zapas” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item"
  const startedWith = (items) =>
    withConditionKind(THREE, 1, 0, "itemBelow", LAS, items).groups[0].rules[0]
      .condition.item;
  assert.equal(startedWith(["stick", "berry", "moss", "fiber"]), "stick");
  // An item that stands before Patyk in the data's order takes nothing from it.
  assert.equal(startedWith(["fiber", "stick", "berry"]), "stick");
  assert.equal(startedWith(["moss", "berry", "stick"]), "stick");
  // Without Patyk the first offered item is taken, whichever it is.
  assert.equal(startedWith(["berry", "moss"]), "berry");
  assert.equal(startedWith(["fiber", "moss"]), "fiber");
});

test("every program the editor builds passes setProgram, before sending and during a run", () => {
  const conditionKinds = Object.keys(CONDITIONS);
  const actionKinds = Object.keys(ACTIONS);
  assert.deepEqual(conditionKinds, [
    "always",
    "hereBelow",
    "temperatureBelow",
    "satietyBelow",
    "fedSatietyBelow",
    "natureEnergyBelow",
    "staminaBelow",
    "itemBelow",
    "backpackRoomBelow",
    "campfireLeftBelow",
    "healthBelow",
    "opponentHealthBelow",
    "opponentPrepares",
    "awayFromCampfire",
    "furnaceLeftBelow",
    "awayFromFurnace",
    "campDistanceBelow",
    "farthestBelow",
    "inLand",
    "emptyPlace",
    "dishBelow",
    "attackPossibleWithin",
  ]);
  assert.deepEqual(actionKinds, [
    "explore",
    "wander",
    "walkTo",
    "walkToCampfire",
    "walkToFurnace",
    "walkToWanderers",
    "walkToCamp",
    "gather",
    "patrol",
    "chip",
    "split",
    "drop",
    ...CAMPFIRE_AND_BACKPACK,
    "cookDish",
    "cookPot",
    "dress",
    "feed",
    "strike",
    "throwWeapon",
    "kick",
    "dodge",
    "spark",
    "gust",
    "gale",
    "ember",
    "frost",
    "pressure",
    "tend",
    "equip",
    "craft",
    "repair",
    "sharpen",
    "patch",
    "reforge",
    "wrap",
    "sense",
    "summon",
    "renew",
    "greatRenewal",
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
  ]);

  // Every pair of kinds, every resource of `resources` and item in every slot, and the number at its
  // ends, off its step and outside them.
  const programsBuiltWith = (resources) => {
    let program = newGame().programs[0].program;
    const built = [];
    const keep = (next) => {
      if (next) {
        program = next;
        built.push(next);
      }
    };
    for (const conditionKind of conditionKinds) {
      for (const actionKind of actionKinds) {
        keep(addRule(program, 1));
        const last = program.groups[0].rules.length - 1;
        keep(
          withConditionKind(
            program,
            1,
            last,
            conditionKind,
            resources,
            ITEMS_LISTED,
          ),
        );
        keep(
          withActionKind(program, 1, last, actionKind, resources, ITEMS_LISTED),
        );
        if (
          actionKind === "craft" ||
          actionKind === "tend" ||
          actionKind === "renew" ||
          actionKind.startsWith("enchant")
        )
          for (const item of ITEMS_LISTED)
            keep(withActionItem(program, 1, last, item));
        if (conditionKind === "hereBelow")
          for (const resource of resources)
            keep(withConditionResource(program, 1, last, resource));
        if (
          actionKind === "walkTo" ||
          actionKind === "gather" ||
          actionKind === "patrol" ||
          actionKind === "sense"
        )
          // The pick of an action offers its own targets alone: „Zbierz” does not offer the ore.
          for (const resource of targetableResources(actionKind, resources))
            keep(withActionResource(program, 1, last, resource));
        // „Zapas” takes its item and its number in „co najmniej” as well.
        const directions =
          conditionKind === "itemBelow" ? [false, true] : [false];
        const def = CONDITIONS[conditionKind];
        for (const opposite of directions) {
          keep(withConditionDirection(program, 1, last, opposite));
          if (conditionKind === "itemBelow")
            for (const item of ITEMS_LISTED)
              keep(withConditionItem(program, 1, last, item));
          if (def.step === undefined) continue;
          for (const text of [
            String(def.min),
            String(def.max),
            String(def.min - 5),
            String(def.max + 27),
            String(def.min + def.step * 3.7),
            String(def.min + def.step * 6),
            "x",
          ]) {
            const field = readNumberField(
              text,
              program.groups[0].rules[last].condition.value,
              def,
            );
            if (field.commit)
              keep(withConditionValue(program, 1, last, field.value));
          }
        }
      }
    }
    keep(removeRule(program, 1, 2));
    keep(removeRule(program, 1, 0));
    assert.ok(built.length > 30, `only ${built.length} programs built`);
    return built;
  };

  // Before sending the editor offers the resources of every map; during a run, those of its map alone
  // (D-289), so the stone of Zbocze is offered before sending and not on Las.
  const beforeResources = offeredResources(newKnowingGame());
  const duringResources = offeredResources(
    send(
      createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
      SENT,
      1760000000000,
    ).state,
  );
  assert.ok(beforeResources.includes("stone"), "precondition: stone offered");
  assert.ok(!duringResources.includes("stone"), "precondition: not on Las");

  const before = newGame();
  const during = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    1760000000000,
  ).state;
  const builtDuring = programsBuiltWith(duringResources);
  for (const candidate of builtDuring) {
    for (const state of [before, during]) {
      const result = setProgram(state, candidate);
      assert.deepEqual(heldProgram(result.state), candidate);
    }
  }
  for (const candidate of programsBuiltWith(beforeResources)) {
    const result = setProgram(before, candidate);
    assert.deepEqual(heldProgram(result.state), candidate);
  }
});

// D-90: edits target a group identity, never its position.
test("rule edits preserve other groups, group boundaries and identities", () => {
  // decision: D-90 "A program holds an ordered list of rule groups, and every program rule belongs to exactly one of those groups"
  // decision: D-124 "„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288)"
  const first = {
    id: 8,
    name: "First",
    condition: { kind: "always" },
    rules: [ALWAYS_EXPLORE],
  };
  const second = {
    id: 3,
    name: "Second",
    condition: { kind: "hereBelow", resource: "stick", value: 2 },
    rules: [BELOW_WANDER, ALWAYS_WALK],
  };
  const input = {
    tripPlan: { take: [], bring: [] },
    groups: [first, second],
    nextGroupId: 9,
    nextRuleId: 11,
  };
  const before = copy(input);
  const added = addRule(input, 3);
  assert.deepEqual(added.groups[0], first);
  assert.equal(added.groups[1].id, 3);
  assert.equal(added.groups[1].name, "Second");
  assert.deepEqual(added.groups[1].condition, second.condition);
  assert.deepEqual(added.groups[1].rules, [
    BELOW_WANDER,
    ALWAYS_WALK,
    { id: 11, condition: { kind: "always" }, action: { kind: "explore" } },
  ]);
  assert.equal(added.nextRuleId, 12);
  assert.equal(added.nextGroupId, 9);
  const changed = withConditionValue(input, 3, 0, 9);
  assert.deepEqual(changed.groups[0], first);
  assert.equal(changed.groups[1].rules[0].id, 2);
  assert.equal(changed.groups[1].rules[0].condition.value, 9);
  assert.deepEqual(changed.groups[1].rules[1], ALWAYS_WALK);
  const removed = removeRule(input, 3, 0);
  assert.deepEqual(removed.groups[0], first);
  assert.deepEqual(removed.groups[1].rules, [ALWAYS_WALK]);
  assert.equal(
    addRule(removed, 3).groups[1].rules[1].id,
    11,
    "deletion does not reuse a rule identity",
  );
  assert.deepEqual(input, before);
  for (const candidate of [added, changed, removed]) {
    assert.deepEqual(
      heldProgram(setProgram(newGame(), candidate).state),
      candidate,
    );
  }
});

// D-289 and D-290: what the pick of the rule panel offers.

const NOT_BOUGHT = "gałąź niewykupiona";
const NO_RUN = "wybierzesz w przejściu postaci, która ją kupiła";
const NO_TARGET = "nie znasz jeszcze celu";
const NOT_ON_MAP = "nie ma go na tej mapie";
const EXPLORE = { kind: "explore" };
const ALWAYS = { kind: "always" };

/** A game in a map run whose Understanding holds everything and whose character bought no branch. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    SENT,
    1760000000000,
  ).state;
}

/** The state with the character of the map run holding the given purchased branches. */
function withBought(state, ...branches) {
  const ranks = Object.fromEntries(branches.map((branch) => [branch, 1]));
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        skills: {
          smallItemGathering: { practice: 0, ranks },
          campfireCrafting: { practice: 0, ranks },
        },
      },
    },
  };
}

/** The state with the character of the map run holding exactly the given ranks, `{ skill: { branch: rank } }`. */
function withRanks(state, ranksBySkill) {
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        skills: Object.fromEntries(
          Object.entries(ranksBySkill).map(([skill, ranks]) => [
            skill,
            { practice: 0, ranks },
          ]),
        ),
      },
    },
  };
}

/** The state with its Understanding replaced by the given parts of it. */
function knowing(state, understanding) {
  return {
    ...state,
    understanding: { ...state.understanding, ...understanding },
  };
}

/** The cells of the second step of an action's pick, or null where the action names no target (D-306). */
function targetCells(state, held) {
  const step = actionTargetStep(state, held);
  return step.takesTarget ? step.cells : null;
}

/** Every cell of a pick, flat, by its value. */
function cellsOf(sections) {
  return Object.fromEntries(
    sections.flatMap((section) =>
      section.cells.map((cell) => [cell.value, cell]),
    ),
  );
}

test("the actions of the pick stand in seven named groups, in the order of D-290, the combat ones picked outside combat", () => {
  // decision: D-282 "Each column of a screen is an area of its own that a narrower layout can rearrange, Siedziba holds the team in a tab of its own, „Drużyna”, beside which a further section of Siedziba takes a tab of its own, and the rule panel offers its pick in steps, the action first and its target after it"
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed, with its reason where one of those above fits and with none otherwise, and the player can change it"
  // decision: D-290 "The pick of an action sets the actions in seven named groups"
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions; the pick of its target shows at each target the price of the action with that target, in brackets after the target's name"
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  // decision: D-1111 "The price of „Rozpal latarenką — ognisko” names after its sticks the use of the lantern"
  // decision: D-290 "„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren."
  // decision: D-290 "„Ugotuj” and „Ugotuj w garnku” stand in this order right after „Zjedz” in Żywność, and the condition „Działanie potrawy” right after „Miejsce wyposażenia” in Ciało."
  // decision: D-290 "„Idź — podopieczni” stands right after „Idź — piec” in Ruch, „Opraw” and „Nakarm” in this order right after „Ugotuj w garnku” in Żywność, and the condition „Sytość podopiecznych” right after „Sytość” in Ciało."
  const sections = actionPickGroups(newKnowingGame(), EXPLORE);
  assert.deepEqual(
    sections.map((section) => [
      section.label,
      section.cells.map((cell) => cell.label),
    ]),
    [
      [
        "Ruch",
        [
          "Eksploruj",
          "Wędruj",
          "Idź",
          "Idź — ognisko",
          "Idź — piec",
          "Idź — podopieczni",
          "Idź — obóz",
        ],
      ],
      ["Zbieranie", ["Zbierz", "Obchód", "Odłup", "Rozłup", "Wyrzuć"]],
      [
        "Ogień",
        [
          "Wytwórz — ognisko (6 patyków)",
          "Zapal — ognisko (2 patyki, 10 energii natury)",
          "Zapal",
          "Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)",
          "Skrzesaj",
          "Rozpal latarenką — ognisko (2 patyki, 1 użycie latarenki)",
          "Zasil",
          "Rozpal — piec (2 patyki, 1 użycie krzesiwa)",
          "Dołóż do pieca",
          "Rozdmuchaj — piec (2 patyki)",
          "Rozbierz — ognisko",
        ],
      ],
      ["Żywność", ["Zjedz", "Ugotuj", "Ugotuj w garnku", "Opraw", "Nakarm"]],
      [
        "Walka",
        [
          "Uderz",
          "Rzuć",
          "Kopnij",
          "Odskocz",
          "Iskra (10 energii natury)",
          "Podmuch (20 energii natury)",
          "Zawierucha (30 energii natury)",
          "Żar (15 energii natury)",
          "Szron (25 energii natury)",
          "Ucisk",
          "Opatrz",
          "Załóż",
        ],
      ],
      ["Wytwarzanie", ["Wytwórz", "Napraw", "Naostrz", "Załataj", "Przekuj"]],
      [
        "Czary",
        [
          "Otul (25 energii natury)",
          "Wyczuj (10 energii natury)",
          "Przywołaj (35 energii natury)",
          "Odnów (15 energii natury)",
          "Wielka odnowa (30 energii natury)",
          "Zaklnij płomykiem (1 kieł wilka, 40 energii natury)",
          "Zaklnij żarem (1 kieł wilka, 40 energii natury)",
          "Zaklnij szronem (1 kieł wilka, 40 energii natury)",
          "Zaklnij ciepłem (1 kieł wilka, 40 energii natury)",
        ],
      ],
    ],
  );
  const cells = cellsOf(sections);
  for (const kind of [
    "strike",
    "kick",
    "dodge",
    "gather",
    "eat",
    "tend",
    "craft",
  ])
    assert.equal(cells[kind].greyed, false, kind);
  // The cell names the verb „Uderz”; its row names the verb with the stick as its target.
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife"
  assert.equal(
    actionSentence({ kind: "strike", item: "stick" }),
    "Uderz — Patyk",
  );
});

test("the conditions of the pick stand in four named groups, in the order of D-290", () => {
  // decision: D-290 "„Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” stand in this order right after „Piec tutaj” at the end of Teren."
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika."
  // decision: D-290 "„Ugotuj” and „Ugotuj w garnku” stand in this order right after „Zjedz” in Żywność, and the condition „Działanie potrawy” right after „Miejsce wyposażenia” in Ciało."
  // decision: D-376 "Every character has „Działanie potrawy”: 0 to 240 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  // decision: D-290 "„Rozbierz — ognisko” stands last in Ogień, „Rzuć” right after „Uderz” in Walka, „Przywołaj” right after „Wyczuj” and „Wielka odnowa” right after „Odnów” in Czary, and the condition „Czas do możliwej napaści” last in Inne."
  // decision: D-290 "„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren."
  // decision: D-290 "„Przeciwnik szykuje” stands right after „Zdrowie przeciwnika” in Inne. „Wytrzymałość” stands right after „Energia natury” in Ciało."
  const groups = conditionPickGroups(newKnowingGame(), ALWAYS);
  assert.deepEqual(
    groups.map((group) => [group.label, group.cells.map((cell) => cell.label)]),
    [
      [
        "Ciało",
        [
          "Temperatura",
          "Sytość",
          "Sytość podopiecznych",
          "Zdrowie",
          "Energia natury",
          "Wytrzymałość",
          "Miejsce wyposażenia",
          "Działanie potrawy",
        ],
      ],
      ["Plecak", ["Zapas", "Wolne miejsca w plecaku"]],
      [
        "Teren",
        [
          "Tu leży",
          "Czas palenia ogniska",
          "Ognisko tutaj",
          "Czas palenia pieca",
          "Piec tutaj",
          "Odległość od obozu",
          "Najdalej w tej podróży",
          "Jestem w",
        ],
      ],
      [
        "Inne",
        [
          "Zawsze",
          "Zdrowie przeciwnika",
          "Przeciwnik szykuje",
          "Czas do możliwej napaści",
        ],
      ],
    ],
  );
  assert.deepEqual(
    groups.map((group) => group.shown),
    [false, false, false, true],
  );
});

test("a group holds only what the Understanding holds: a new game's condition pick is „Zawsze” alone", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game"
  // decision: D-121 "The Understanding of a new game holds the action „Eksploruj”"
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const groups = conditionPickGroups(newGame(), ALWAYS);
  assert.deepEqual(
    groups.map((group) => group.cells.map((cell) => cell.label)),
    [[], [], [], ["Zawsze"]],
  );
  // D-118: the action pick of a new game holds „Eksploruj” alone, which it knows from the start.
  assert.deepEqual(
    actionPickGroups(newGame(), EXPLORE).flatMap((section) =>
      section.cells.map((cell) => cell.value),
    ),
    ["explore"],
  );
});

test("every action names one of the seven groups and every condition one of the four named groups of the data", () => {
  for (const [kind, def] of Object.entries(ACTIONS))
    assert.ok(def.group in ACTION_GROUPS, `action ${kind}`);
  for (const [kind, def] of Object.entries(CONDITIONS))
    assert.ok(def.group in CONDITION_GROUPS, `condition ${kind}`);
});

test("a branch action known and not bought stands greyed: „gałąź niewykupiona” in a map run, „wybierzesz w przejściu…” with none", () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch"
  // decision: D-196 "During a map run, a manual map run that waits in a pause and one that has ended and waits for „Restart” or „Zakończ” included, both the copy editor and the saved-program editor of Programy use the repertoire of the map run's character, including the branches it had bought at the start of that map run"
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const during = cellsOf(actionPickGroups(runningGame(), EXPLORE));
  assert.equal(during.patrol.greyed, true);
  assert.equal(during.patrol.reason, NOT_BOUGHT);
  assert.equal(during.gather.greyed, false);
  assert.equal(during.gather.reason, null);
  const outside = cellsOf(actionPickGroups(newKnowingGame(), EXPLORE));
  assert.equal(outside.patrol.greyed, true);
  assert.equal(outside.patrol.reason, NO_RUN);
  const bought = cellsOf(
    actionPickGroups(withBought(runningGame(), "patrol"), EXPLORE),
  );
  assert.equal(bought.patrol.greyed, false);
  assert.equal(PICK_REASONS.branchNotBought, NOT_BOUGHT);
  assert.equal(PICK_REASONS.branchWithoutRun, NO_RUN);
});

test("„Idź”, „Zbierz”, „Obchód”, „Tu leży” and „Zapas” with no target to name stand greyed: „nie znasz jeszcze celu”", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const bare = withBought(knowing(runningGame(), { items: [] }), "patrol");
  const actions = cellsOf(actionPickGroups(bare, EXPLORE));
  for (const kind of ["walkTo", "gather", "patrol"]) {
    assert.equal(actions[kind].greyed, true, kind);
    assert.equal(actions[kind].reason, NO_TARGET, kind);
  }
  for (const kind of ["explore", "wander", "walkToCampfire", "kick"]) {
    assert.equal(actions[kind].greyed, false, kind);
  }
  // „Zjedz” takes a food as its target, and no food is known here (D-443), as „Zbierz” takes none.
  assert.equal(actions.eat.greyed, true);
  assert.equal(actions.eat.reason, NO_TARGET);
  const conditions = cellsOf(conditionPickGroups(bare, ALWAYS));
  for (const kind of ["hereBelow", "itemBelow"]) {
    assert.equal(conditions[kind].greyed, true, kind);
    assert.equal(conditions[kind].reason, NO_TARGET, kind);
  }
  assert.equal(conditions.temperatureBelow.greyed, false);
  // Outside a map run the same: nothing known to point at.
  const outside = knowing(newKnowingGame(), { items: [] });
  assert.equal(
    cellsOf(actionPickGroups(outside, EXPLORE)).gather.reason,
    NO_TARGET,
  );
  // One known item is a target: both stand open again.
  const one = knowing(newKnowingGame(), { items: ["stick"] });
  assert.equal(cellsOf(actionPickGroups(one, EXPLORE)).gather.greyed, false);
  assert.equal(
    cellsOf(conditionPickGroups(one, ALWAYS)).itemBelow.greyed,
    false,
  );
});

test("„Wytwórz” and „Opatrz” stand greyed „nie znasz jeszcze celu” until the Understanding holds an item each takes as its target", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const reasons = (state) =>
    Object.fromEntries(
      ["craft", "tend"].map((kind) => {
        const cell = cellsOf(actionPickGroups(state, EXPLORE))[kind];
        return [kind, [cell.greyed, cell.reason]];
      }),
    );
  const greyed = [true, NO_TARGET];
  const open = [false, null];
  assert.deepEqual(reasons(knowing(newKnowingGame(), { items: [] })), {
    craft: greyed,
    tend: greyed,
  });
  // Moss holds neither a recipe nor a healing property, so it is a target of neither verb.
  assert.deepEqual(
    reasons(knowing(newKnowingGame(), { items: ["stick", "berry", "moss"] })),
    { craft: greyed, tend: greyed },
  );
  assert.deepEqual(reasons(knowing(newKnowingGame(), { items: ["bandage"] })), {
    craft: open,
    tend: open,
  });
  assert.deepEqual(reasons(knowing(runningGame(), { items: [] })), {
    craft: greyed,
    tend: greyed,
  });
  assert.deepEqual(reasons(runningGame()), { craft: open, tend: open });
  // A verb stays picked and greyed with no reason made up where the Understanding lacks the verb.
  const lacking = knowing(newKnowingGame(), {
    actions: ["explore"],
    items: ["bandage"],
  });
  const held = cellsOf(
    actionPickGroups(lacking, { kind: "tend", item: "bandage" }),
  );
  assert.deepEqual(
    [held.tend.chosen, held.tend.greyed, held.tend.reason],
    [true, true, null],
  );
});

test("a known resource the map of the map run lacks stands greyed: „nie ma go na tej mapie”; with no map run every known resource may be picked", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed, with its reason where one of those above fits and with none otherwise, and the player can change it"
  const map = MAPS[SENT.mapId];
  const resources = map.resources;
  map.resources = resources.filter((resource) => resource.id !== "fiber");
  try {
    const during = runningGame();
    const gather = targetCells(during, {
      kind: "gather",
      resource: "stick",
    });
    assert.deepEqual(
      gather.map((cell) => [cell.label, cell.greyed, cell.reason]),
      [
        ["Patyk", false, null],
        ["Jagoda", false, null],
        ["Mech", false, null],
        ["Włókno", true, NOT_ON_MAP],
        ["Kamień", true, NOT_ON_MAP],
        ["Grzyb", true, NOT_ON_MAP],
        ["Zioło", true, NOT_ON_MAP],
      ],
    );
    const here = conditionTargetPick(during, {
      kind: "hereBelow",
      resource: "fiber",
      value: 1,
    });
    assert.deepEqual(
      here.map((cell) => [cell.label, cell.chosen, cell.greyed, cell.reason]),
      [
        ["Patyk", false, false, null],
        ["Jagoda", false, false, null],
        ["Mech", false, false, null],
        ["Włókno", true, true, NOT_ON_MAP],
        ["Kamień", false, true, NOT_ON_MAP],
        ["Grzyb", false, true, NOT_ON_MAP],
        ["Zioło", false, true, NOT_ON_MAP],
        ["Ruda", false, true, NOT_ON_MAP],
      ],
    );
    // „Zapas poniżej” stays bound to no map: the backpack can be filled elsewhere.
    const stock = conditionTargetPick(during, {
      kind: "itemBelow",
      item: "stick",
      value: 8,
    });
    assert.deepEqual(
      stock.map((cell) => [cell.label, cell.greyed, cell.reason]),
      [
        ["Patyk", false, null],
        ["Jagoda", false, null],
        ["Mech", false, null],
        ["Włókno", false, null],
        ["Kamień", false, null],
        ["Sznur", false, null],
        ["Tłuk", false, null],
        ["Opatrunek", false, null],
        ["Suszona jagoda", false, null],
        ["Grzyb", false, null],
        ["Zupa jagodowa", false, null],
        ["Gorący wywar z mchu", false, null],
        ["Grzyby z jagodami", false, null],
        ["Gulasz", false, null],
        ["Pemikan", false, null],
        ["Polewka ziołowa", false, null],
        ["Szczapa", false, null],
        ["Pochodnia", false, null],
        ["Zioło", false, null],
        ["Okład z ziół", false, null],
        ["Skóra wilka", false, null],
        ["Kieł wilka", false, null],
        ["Futro niedźwiedzia", false, null],
        ["Tusza wilka", false, null],
        ["Tusza niedźwiedzia", false, null],
        ["Mięso", false, null],
        ["Suszone mięso", false, null],
        ["Kamienny nóż", false, null],
        ["Włócznia", false, null],
        ["Nóż z kła", false, null],
        ["Miecz", false, null],
        ["Czapka z włókna", false, null],
        ["Kaftan z włókna", false, null],
        ["Nogawice z włókna", false, null],
        ["Kaftan ze skóry", false, null],
        ["Kaftan z futra", false, null],
        ["Tarcza ze skóry", false, null],
        ["Napierśnik", false, null],
        ["Toporek", false, null],
        ["Krzesiwo", false, null],
        ["Latarenka", false, null],
        ["Ruda", false, null],
        ["Kilof", false, null],
        ["Żelazny kilof", false, null],
        ["Osełka", false, null],
        ["Nosidło ze skóry", false, null],
      ],
    );
    const outside = targetCells(newKnowingGame(), {
      kind: "gather",
      resource: "stick",
    });
    assert.deepEqual(
      outside.map((cell) => [cell.label, cell.greyed]),
      [
        ["Patyk", false],
        ["Jagoda", false],
        ["Mech", false],
        ["Włókno", false],
        ["Kamień", false],
        ["Grzyb", false],
        ["Zioło", false],
      ],
    );
  } finally {
    map.resources = resources;
  }
});

test("a target is picked from the resources of the Understanding alone, and an action with no target has no target field", () => {
  // decision: D-282 "Each column of a screen is an area of its own that a narrower layout can rearrange, Siedziba holds the team in a tab of its own, „Drużyna”, beside which a further section of Siedziba takes a tab of its own, and the rule panel offers its pick in steps, the action first and its target after it"
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const state = knowing(newKnowingGame(), {
    items: ["berry", "stick"],
  });
  assert.deepEqual(
    targetCells(state, { kind: "gather", resource: "berry" }).map((cell) => [
      cell.label,
      cell.chosen,
    ]),
    [
      ["Patyk", false],
      ["Jagoda", true],
    ],
  );
  // decision: D-1242 "The condition „Przeciwnik szykuje” asks for the kind of the blow the creature announced in the round, an ordinary blow or a strong blow, or for „obronę”"
  assert.deepEqual(
    conditionTargetPick(state, {
      kind: "opponentPrepares",
      move: "strongBlow",
    }).map((cell) => [cell.label, cell.chosen, cell.greyed]),
    [
      ["zwykły cios", false, false],
      ["mocny cios", true, false],
      ["obronę", false, false],
    ],
  );
  assert.equal(targetCells(state, EXPLORE), null);
  assert.equal(targetCells(state, { kind: "kick" }), null);
  assert.equal(conditionTargetPick(state, ALWAYS), null);
  assert.equal(
    conditionTargetPick(state, { kind: "healthBelow", value: 5 }),
    null,
  );
});

const BANDAGE_RECIPE = ITEMS.bandage.recipe;
/** What the price of „Wytwórz — Opatrunek” says, by shape: the count of the recipe's moss and a form of its name. */
const BANDAGE_PRICE = new RegExp(
  `^${BANDAGE_RECIPE.uses[0].count} (mech|mchy|mchów)$`,
);

test("the pick of the target of „Wytwórz” and „Opatrz” holds the bandage by its name with its price in brackets, and no resource", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  const state = newKnowingGame();
  // The rope and the club hold a recipe of their own in the data, so they are targets of „Wytwórz” too,
  // and so are the four made items of the catalog; the list stands in the order of the data, the hide
  // carrier last (D-478, D-479).
  const crafting = targetCells(state, { kind: "craft", item: "bandage" });
  assert.deepEqual(
    crafting.map((cell) => [cell.value, cell.chosen, cell.greyed, cell.reason]),
    [
      ["rope", false, false, null],
      ["club", false, false, null],
      ["bandage", true, false, null],
      ["driedBerry", false, false, null],
      ["firewood", false, false, null],
      ["torch", false, false, null],
      ["poultice", false, false, null],
      ["driedMeat", false, false, null],
      ["stoneKnife", false, false, null],
      ["spear", false, false, null],
      ["fangKnife", false, false, null],
      ["sword", false, false, null],
      ["fiberCap", false, false, null],
      ["fiberTunic", false, false, null],
      ["fiberLeggings", false, false, null],
      ["leatherTunic", false, false, null],
      ["furTunic", false, false, null],
      ["hideShield", false, false, null],
      ["breastplate", false, false, null],
      ["stoneHatchet", false, false, null],
      ["flint", false, false, null],
      ["lantern", false, false, null],
      ["pickaxe", false, false, null],
      ["ironPickaxe", false, false, null],
      ["whetstone", false, false, null],
      ["hideCarrier", false, false, null],
    ],
  );
  const bandageCell = crafting.find((cell) => cell.value === "bandage");
  const named = /^Opatrunek \((.*)\)$/.exec(bandageCell.label);
  assert.ok(named, bandageCell.label);
  assert.match(named[1], BANDAGE_PRICE);
  assert.deepEqual(
    targetCells(state, { kind: "tend", item: "bandage" }).map((cell) => [
      cell.label,
      cell.chosen,
    ]),
    [
      ["Opatrunek (1 opatrunek)", true],
      ["Okład z ziół (1 okład z ziół)", false],
    ],
  );
  // The time of a making stands beside each target; the minutes of „Opatrz” are its own.
  assert.equal(
    itemTargetTime(state, "craft", "bandage"),
    `${BANDAGE_RECIPE.minutes} min`,
  );
  assert.equal(itemTargetTime(state, "tend", "bandage"), null);
  // A target the Understanding does not hold stands out of the pick, but a held one stays, greyed.
  const unknown = knowing(state, { items: ["stick"] });
  assert.deepEqual(
    targetCells(unknown, { kind: "tend", item: "bandage" }).map((cell) => [
      cell.value,
      cell.chosen,
      cell.greyed,
      cell.reason,
    ]),
    [["bandage", true, true, null]],
  );
  // The bandage is no target of a verb that names a resource, and a verb with no target has no pick.
  for (const kind of ["gather", "walkTo", "patrol"])
    assert.equal(
      targetCells(state, { kind, resource: "stick" }).some(
        (cell) => cell.value === "bandage",
      ),
      false,
      kind,
    );
});

test("the time of one making comes from the recipe of its target, the minutes of „Opatrz” are its own, and neither verb has a price or a time of the bare verb", () => {
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat, for a movement during a map run the time of a step on that map, and nothing for a movement outside a map run"
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  const outside = newKnowingGame();
  const during = runningGame();
  for (const state of [outside, during]) {
    assert.equal(actionTime(state, "craft"), null, "the bare „Wytwórz”");
    assert.equal(
      actionTime(state, "craft", "bandage"),
      `${BANDAGE_RECIPE.minutes} min`,
    );
    assert.equal(actionTime(state, "tend"), `${ACTIONS.tend.minutes} min`);
    assert.equal(
      actionTime(state, "tend", "bandage"),
      `${ACTIONS.tend.minutes} min`,
    );
    assert.equal(actionPriceText(state, "craft"), null);
    assert.equal(actionPriceText(state, "tend"), null);
    assert.match(actionPriceText(state, "craft", "bandage"), BANDAGE_PRICE);
    assert.equal(actionPriceText(state, "tend", "bandage"), "1 opatrunek");
  }
  // A target a verb does not take adds nothing to an action that names none.
  assert.equal(actionTime(outside, "gather", "bandage"), "10 min");
  // „Zjedz” with no target has no price; with its target, the price is one piece of it (D-363).
  assert.equal(actionPriceText(outside, "eat"), null);
  assert.equal(actionPriceText(outside, "eat", "berry"), "1 jagoda");
});

/** A map run of a new craftsman, with the given ranks of its trees of making, `{ tree: { branch: rank } }`. */
function craftingRun(ranksByTree) {
  const during = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala", "craftsman").state,
    SENT,
    1760000000000,
  ).state;
  return {
    ...during,
    run: {
      ...during.run,
      character: {
        ...during.run.character,
        skills: Object.fromEntries(
          Object.entries(ranksByTree).map(([tree, ranks]) => [
            tree,
            { practice: 35, ranks },
          ]),
        ),
      },
    },
  };
}

// Catches the time of a making shown for a character with „Sprawne ręce” as the unshortened time of
// the recipe, while the simulation makes the rope and the club sooner.
test("during a map run the time of a making follows „Sprawne ręce” of the tree the item belongs to: the club by the weapons' tree, the rope by the tools' tree, the bandage by none", () => {
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat, for a movement during a map run the time of a step on that map, and nothing for a movement outside a map run"
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  const both = craftingRun({
    weaponCrafting: { weaponNimbleHands: 2 },
    toolCrafting: { toolNimbleHands: 2 },
  });
  assert.deepEqual(
    ["rope", "club", "bandage"].map((item) => [
      itemTargetTime(both, "craft", item),
      actionTime(both, "craft", item),
    ]),
    [
      ["6 min", "6 min"],
      ["11 min", "11 min"],
      ["10 min", "10 min"],
    ],
  );
  // The branch of the weapons' tree alone takes nothing off the rope, which the tools' tree makes.
  const weaponsOnly = craftingRun({
    weaponCrafting: { weaponNimbleHands: 2 },
  });
  assert.equal(itemTargetTime(weaponsOnly, "craft", "rope"), "10 min");
  assert.equal(itemTargetTime(weaponsOnly, "craft", "club"), "11 min");
});

test("the sentence of a rule's row names the verb and its target, with no price and no time", () => {
  // decision: D-288 "A rule's row reads as a sentence"
  assert.equal(
    actionSentence({ kind: "craft", item: "bandage" }),
    "Wytwórz — Opatrunek",
  );
  assert.equal(
    actionSentence({ kind: "tend", item: "bandage" }),
    "Opatrz — Opatrunek",
  );
  assert.deepEqual(
    ruleSentence({
      id: 1,
      condition: { kind: "healthBelow", value: 40 },
      action: { kind: "tend", item: "bandage" },
    }),
    { condition: "Zdrowie poniżej 40 pkt", action: "Opatrz — Opatrunek" },
  );
});

test("the action field shows the verb, its target and its price; an action with no target shows its cell", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  const state = newKnowingGame();
  const crafting = actionFieldValue(state, { kind: "craft", item: "bandage" });
  const named = /^Wytwórz — Opatrunek \((.*)\)$/.exec(crafting);
  assert.ok(named, crafting);
  assert.match(named[1], BANDAGE_PRICE);
  assert.equal(
    actionFieldValue(state, { kind: "tend", item: "bandage" }),
    "Opatrz — Opatrunek (1 opatrunek)",
  );
  assert.equal(actionFieldValue(state, { kind: "kick" }), "Kopnij");
  assert.equal(
    actionFieldValue(state, { kind: "gather", resource: "stick" }),
    "Zbierz",
  );
  assert.equal(
    actionFieldValue(state, { kind: "craftCampfire" }),
    "Wytwórz — ognisko (6 patyków)",
  );
});

test("picking the verb takes the first known target, picking a target changes the rule", () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing"
  const known = ["stick", "berry", "moss", "fiber", "bandage"];
  for (const kind of ["craft", "tend"]) {
    const picked = withActionKind(THREE, 1, 0, kind, LAS, known);
    assert.deepEqual(
      picked.groups[0].rules[0],
      { id: 1, condition: ALWAYS, action: { kind, item: "bandage" } },
      kind,
    );
    // The same kind commits nothing, and a rule of another kind names no item to change.
    assert.equal(withActionKind(picked, 1, 0, kind, LAS, known), null, kind);
    assert.equal(withActionItem(THREE, 1, 0, "bandage"), null);
    assert.equal(withActionItem(picked, 1, 0, "bandage"), null, kind);
    // Without a known target of the verb nothing is committed; moss is a target of neither verb.
    assert.equal(withActionKind(THREE, 1, 0, kind, LAS, []), null, kind);
    assert.equal(
      withActionKind(THREE, 1, 0, kind, LAS, ["stick", "moss"]),
      null,
      kind,
    );
    assert.equal(withActionItem(picked, 1, 0, "moss"), null, kind);
  }
  // From one verb with an item target to the other, and away from it, the target goes with the kind.
  const crafting = withActionKind(THREE, 1, 0, "craft", LAS, known);
  assert.deepEqual(
    withActionKind(crafting, 1, 0, "tend", LAS, known).groups[0].rules[0]
      .action,
    { kind: "tend", item: "bandage" },
  );
  assert.deepEqual(
    withActionKind(crafting, 1, 0, "kick", LAS, known).groups[0].rules[0]
      .action,
    { kind: "kick" },
  );
  assert.equal(withActionResource(crafting, 1, 0, "stick"), null);
});

/**
 * Runs `check` with a second item laid over the built `ITEMS`, whose row holds a recipe and a healing
 * property, and takes it away after, whatever `check` does: no data of the game holds it.
 */
function withSplint(check) {
  ITEMS.splint = {
    name: "szyna",
    plural: { few: "szyny", many: "szyn" },
    icon: "bandage",
    revealedBy: { kind: "gathered", item: "stick" },
    recipe: { uses: [{ item: "stick", count: 3 }], minutes: 15 },
    healing: { health: 10 },
  };
  try {
    check();
  } finally {
    delete ITEMS.splint;
  }
}

test("a second item with a recipe and a healing property becomes a target of both verbs in the editor, and moss of neither, by a change of the data alone", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  withSplint(() => {
    const state = newKnowingGame();
    const craft = targetCells(state, { kind: "craft", item: "splint" });
    assert.deepEqual(
      craft.map((cell) => [cell.value, cell.chosen, cell.greyed]),
      [
        ["rope", false, false],
        ["club", false, false],
        ["bandage", false, false],
        ["driedBerry", false, false],
        ["firewood", false, false],
        ["torch", false, false],
        ["poultice", false, false],
        ["driedMeat", false, false],
        ["stoneKnife", false, false],
        ["spear", false, false],
        ["fangKnife", false, false],
        ["sword", false, false],
        ["fiberCap", false, false],
        ["fiberTunic", false, false],
        ["fiberLeggings", false, false],
        ["leatherTunic", false, false],
        ["furTunic", false, false],
        ["hideShield", false, false],
        ["breastplate", false, false],
        ["stoneHatchet", false, false],
        ["flint", false, false],
        ["lantern", false, false],
        ["pickaxe", false, false],
        ["ironPickaxe", false, false],
        ["whetstone", false, false],
        ["hideCarrier", false, false],
        ["splint", true, false],
      ],
    );
    assert.equal(
      craft.find((cell) => cell.value === "splint").label,
      "Szyna (3 patyki)",
    );
    const tend = targetCells(state, { kind: "tend", item: "splint" });
    assert.deepEqual(
      tend.map((cell) => [cell.value, cell.label]),
      [
        ["bandage", "Opatrunek (1 opatrunek)"],
        ["poultice", "Okład z ziół (1 okład z ziół)"],
        ["splint", "Szyna (1 szyna)"],
      ],
    );
    // The verbs' cells stay open, and the verb takes the first of its known targets in the data's order.
    const cells = cellsOf(actionPickGroups(state, EXPLORE));
    assert.deepEqual([cells.craft.greyed, cells.tend.greyed], [false, false]);
    const only = ["moss", "splint"];
    for (const kind of ["craft", "tend"]) {
      assert.deepEqual(
        withActionKind(THREE, 1, 0, kind, LAS, only).groups[0].rules[0].action,
        { kind, item: "splint" },
        kind,
      );
      const picked = withActionKind(THREE, 1, 0, kind, LAS, [
        "moss",
        "splint",
        "bandage",
      ]);
      assert.deepEqual(
        picked.groups[0].rules[0].action,
        { kind, item: "bandage" },
        `${kind} takes the first known target in the data's order`,
      );
      assert.deepEqual(
        withActionItem(picked, 1, 0, "splint").groups[0].rules[0].action,
        { kind, item: "splint" },
        kind,
      );
      assert.equal(withActionItem(picked, 1, 0, "bandage"), null, kind);
      assert.equal(withActionItem(picked, 1, 0, "moss"), null, kind);
    }
    // Its words, price and time come from its row.
    const rule = { kind: "craft", item: "splint" };
    assert.equal(actionSentence(rule), "Wytwórz — Szyna");
    assert.equal(actionFieldValue(state, rule), "Wytwórz — Szyna (3 patyki)");
    assert.equal(
      actionFieldValue(state, { kind: "tend", item: "splint" }),
      "Opatrz — Szyna (1 szyna)",
    );
    assert.equal(itemTargetTime(state, "craft", "splint"), "15 min");
    assert.equal(actionTime(state, "craft", "splint"), "15 min");
    assert.equal(actionPriceText(state, "craft", "splint"), "3 patyki");
    // Moss is a target of neither verb, with the second item among the items too.
    for (const kind of ["craft", "tend"])
      assert.equal(
        targetCells(state, { kind, item: "splint" }).some(
          (cell) => cell.value === "moss",
        ),
        false,
        kind,
      );
  });
  // Taken away, it stands in no pick: the targets follow the data, the rope and the club among them.
  assert.equal("splint" in ITEMS, false);
  assert.deepEqual(
    targetCells(newKnowingGame(), { kind: "craft", item: "bandage" }).map(
      (cell) => cell.value,
    ),
    [
      "rope",
      "club",
      "bandage",
      "driedBerry",
      "firewood",
      "torch",
      "poultice",
      "driedMeat",
      "stoneKnife",
      "spear",
      "fangKnife",
      "sword",
      "fiberCap",
      "fiberTunic",
      "fiberLeggings",
      "leatherTunic",
      "furTunic",
      "hideShield",
      "breastplate",
      "stoneHatchet",
      "flint",
      "lantern",
      "pickaxe",
      "ironPickaxe",
      "whetstone",
      "hideCarrier",
    ],
  );
});

test("a value the rule holds outside the pick stands chosen and greyed: with its reason where one fits, with none where none does", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed, with its reason where one of those above fits and with none otherwise, and the player can change it"
  // Fits „nie ma go na tej mapie”: shown above. Fits „gałąź niewykupiona”: a held „Obchód”.
  const held = actionPickGroups(runningGame(), {
    kind: "patrol",
    resource: "stick",
  });
  const patrol = cellsOf(held).patrol;
  assert.deepEqual(
    [patrol.chosen, patrol.greyed, patrol.reason],
    [true, true, NOT_BOUGHT],
  );
  // No reason fits what the Understanding does not hold: the cell is shown, picked and greyed, with
  // no reason made up (D-289).
  const unknown = knowing(newKnowingGame(), {
    actions: ["explore"],
    conditions: ["always"],
    items: ["stick"],
  });
  const kick = cellsOf(actionPickGroups(unknown, { kind: "kick" })).kick;
  assert.deepEqual([kick.chosen, kick.greyed, kick.reason], [true, true, null]);
  const group = actionPickGroups(unknown, { kind: "kick" }).find((section) =>
    section.cells.some((cell) => cell.value === "kick"),
  );
  assert.equal(group.label, "Walka");
  const condition = cellsOf(
    conditionPickGroups(unknown, { kind: "healthBelow", value: 5 }),
  ).healthBelow;
  assert.deepEqual(
    [condition.chosen, condition.greyed, condition.reason],
    [true, true, null],
  );
  const item = conditionTargetPick(unknown, {
    kind: "itemBelow",
    item: "berry",
    value: 8,
  }).find((cell) => cell.value === "berry");
  assert.deepEqual([item.chosen, item.greyed, item.reason], [true, true, null]);
  // What is not held stays out of the pick.
  assert.deepEqual(Object.keys(cellsOf(actionPickGroups(unknown, EXPLORE))), [
    "explore",
  ]);
});

test("the offer follows the character of the map run: a bought branch opens its action in the pick", () => {
  // decision: D-196 "During a map run, a manual map run that waits in a pause and one that has ended and waits for „Restart” or „Zakończ” included, both the copy editor and the saved-program editor of Programy use the repertoire of the map run's character, including the branches it had bought at the start of that map run"
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const state = withBought(runningGame(), "patrol");
  assert.equal(cellsOf(actionPickGroups(state, EXPLORE)).patrol.greyed, false);
  assert.equal(
    cellsOf(actionPickGroups(runningGame(), EXPLORE)).patrol.greyed,
    true,
  );
});

test("a „Obchód” with no target to name and its branch bought stands greyed „nie znasz jeszcze celu”", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const state = withBought(knowing(runningGame(), { items: [] }), "patrol");
  const patrol = cellsOf(actionPickGroups(state, EXPLORE)).patrol;
  assert.deepEqual([patrol.greyed, patrol.reason], [true, NO_TARGET]);
});

test("the time of one execution: minutes from the data, „tura” in combat, a movement's step in a map run and nothing outside one", () => {
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat, for a movement during a map run the time of a step on that map, and nothing for a movement outside a map run"
  const outside = newKnowingGame();
  assert.equal(actionTime(outside, "explore"), "20 min");
  assert.equal(actionTime(outside, "gather"), "10 min");
  assert.equal(actionTime(outside, "patrol"), "40 min");
  assert.equal(actionTime(outside, "craftCampfire"), "20 min");
  assert.equal(actionTime(outside, "lightCampfire"), "5 min");
  for (const kind of ["kick", "dodge", "strike"])
    assert.equal(actionTime(outside, kind), "tura", kind);
  for (const kind of ["wander", "walkTo", "walkToCampfire"])
    assert.equal(actionTime(outside, kind), null, kind);
  const during = runningGame();
  assert.equal(actionTime(during, "gather"), "10 min");
  assert.equal(actionTime(during, "kick"), "tura");
  // The step of the first map is 5 minutes.
  for (const kind of ["wander", "walkTo", "walkToCampfire"])
    assert.equal(actionTime(during, kind), "5 min", kind);
  // The branch „Zgrabna konstrukcja” takes 5 minutes off crafting a campfire: 20 − 5.
  const bought = withBought(during, "neatConstruction");
  assert.equal(actionTime(bought, "craftCampfire"), "15 min");
  assert.equal(actionTime(bought, "gather"), "10 min");
});

// The prices below (D-363) are written out by hand from D-387 and D-177: crafting a campfire uses 6
// sticks, lighting it 2 sticks and 10 nature energy, lighting a stick 1 stick and 10, feeding 1
// stick, eating 1 berry.
test("the price of an action: the pieces it uses up, then nature energy, each name in the form its count takes", () => {
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  const outside = newKnowingGame();
  assert.equal(actionPriceText(outside, "craftCampfire"), "6 patyków");
  assert.equal(
    actionPriceText(outside, "lightCampfire"),
    "2 patyki, 10 energii natury",
  );
  assert.equal(
    actionPriceText(outside, "lightItem", "stick"),
    "1 patyk, 10 energii natury",
  );
  assert.equal(actionPriceText(outside, "feedCampfire", "stick"), "1 patyk");
  assert.equal(actionPriceText(outside, "eat", "berry"), "1 jagoda");
  // The three verbs with a target have no price at the verb itself (D-363).
  for (const kind of ["lightItem", "feedCampfire", "eat"])
    assert.equal(actionPriceText(outside, kind), null, kind);
});

test("an action that uses up nothing has no price: a strike leaves its stick in the backpack, and walking, gathering and combat take nothing", () => {
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  const outside = newKnowingGame();
  for (const kind of [
    "explore",
    "wander",
    "walkTo",
    "walkToCampfire",
    "gather",
    "patrol",
    "kick",
    "dodge",
  ])
    assert.equal(actionPriceText(outside, kind), null, kind);
  assert.equal(actionPriceText(outside, "strike", "stick"), null);
});

test("the price follows the character of the map run: „Czysty płomień” lights a campfire for nature energy alone, and outside a map run the price is the data's", () => {
  // decision: D-363 "During a map run the price follows the character of the map run, as the time does (D-293)"
  const during = runningGame();
  assert.equal(
    actionPriceText(during, "lightCampfire"),
    "2 patyki, 10 energii natury",
    "a character that bought nothing",
  );
  const clean = withRanks(during, { flameSpell: { cleanFlame: 1 } });
  assert.equal(actionPriceText(clean, "lightCampfire"), "10 energii natury");
  assert.equal(
    actionPriceText(clean, "lightItem", "stick"),
    "1 patyk, 10 energii natury",
    "lighting a stick is no part of the branch",
  );
  assert.equal(actionPriceText(clean, "craftCampfire"), "6 patyków");
  assert.equal(
    actionPriceText(newKnowingGame(), "lightCampfire"),
    "2 patyki, 10 energii natury",
  );
});

test("the pick of the target of „Zjedz”, „Zasil” and „Zapal” names each target with its price, and the verb names none", () => {
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions; the pick of its target shows at each target the price of the action with that target, in brackets after the target's name"
  // decision: D-363 "So are „Zjedz”, „Zasil” and „Zapal” with an item as the target, the price of each target being one piece of it, with the nature energy for „Zapal”, such as „Zjedz — Jagoda (1 jagoda)”, „Zasil — Patyk (1 patyk)” and „Zapal — Patyk (1 patyk, 10 energii natury)”"
  const outside = newKnowingGame();
  assert.deepEqual(
    targetCells(outside, { kind: "eat" }).map((cell) => [
      cell.label,
      cell.chosen,
    ]),
    [
      ["Jagoda (1 jagoda)", false],
      ["Suszona jagoda (1 suszona jagoda)", false],
      ["Grzyb (1 grzyb)", false],
      ["Zupa jagodowa (1 zupa jagodowa)", false],
      ["Gorący wywar z mchu (1 gorący wywar z mchu)", false],
      ["Grzyby z jagodami (1 porcja grzybów z jagodami)", false],
      ["Gulasz (1 gulasz)", false],
      ["Pemikan (1 pemikan)", false],
      ["Polewka ziołowa (1 polewka ziołowa)", false],
      ["Suszone mięso (1 suszone mięso)", false],
    ],
  );
  assert.deepEqual(
    targetCells(outside, { kind: "feedCampfire" }).map((cell) => [
      cell.label,
      cell.chosen,
    ]),
    [
      ["Patyk (1 patyk)", false],
      ["Szczapa (1 szczapa)", false],
    ],
  );
  assert.deepEqual(
    targetCells(outside, { kind: "lightItem" }).map((cell) => [
      cell.label,
      cell.chosen,
    ]),
    [
      ["Patyk (1 patyk, 10 energii natury)", false],
      ["Pochodnia (1 pochodnia, 10 energii natury)", false],
    ],
  );
  assert.deepEqual(
    targetCells(outside, { kind: "eat", item: "berry" }).map((cell) => [
      cell.label,
      cell.chosen,
    ]),
    [
      ["Jagoda (1 jagoda)", true],
      ["Suszona jagoda (1 suszona jagoda)", false],
      ["Grzyb (1 grzyb)", false],
      ["Zupa jagodowa (1 zupa jagodowa)", false],
      ["Gorący wywar z mchu (1 gorący wywar z mchu)", false],
      ["Grzyby z jagodami (1 porcja grzybów z jagodami)", false],
      ["Gulasz (1 gulasz)", false],
      ["Pemikan (1 pemikan)", false],
      ["Polewka ziołowa (1 polewka ziołowa)", false],
      ["Suszone mięso (1 suszone mięso)", false],
    ],
  );
});

test("every resource of the data has the forms of its name that its count takes in a price", () => {
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  const forms = {
    stick: ["patyk", "patyki", "patyków"],
    berry: ["jagoda", "jagody", "jagód"],
    moss: ["mech", "mchy", "mchów"],
    fiber: ["włókno", "włókna", "włókien"],
    stone: ["kamień", "kamienie", "kamieni"],
    mushroom: ["grzyb", "grzyby", "grzybów"],
    herb: ["zioło", "zioła", "ziół"],
    ore: ["ruda", "rudy", "rud"],
  };
  assert.deepEqual(Object.keys(RESOURCES), Object.keys(forms));
  for (const [id, [one, few, many]] of Object.entries(forms)) {
    assert.equal(RESOURCES[id].name, one, id);
    assert.deepEqual(RESOURCES[id].plural, { few, many }, id);
  }
});

test("a cell of the action pick carries its price in brackets after its name, a greyed cell too, and the sentence of a rule's row never does", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-363 "During a map run the price follows the character of the map run, as the time does (D-293)"
  const cells = cellsOf(actionPickGroups(newKnowingGame(), EXPLORE));
  assert.equal(cells.craftCampfire.label, "Wytwórz — ognisko (6 patyków)");
  assert.equal(cells.gather.label, "Zbierz");
  // A held action the Understanding does not hold stands chosen and greyed, with its price.
  const held = cellsOf(actionPickGroups(newGame(), { kind: "craftCampfire" }));
  assert.equal(held.craftCampfire.greyed, true);
  assert.equal(held.craftCampfire.chosen, true);
  assert.equal(held.craftCampfire.label, "Wytwórz — ognisko (6 patyków)");
  assert.equal(actionSentence({ kind: "craftCampfire" }), "Wytwórz — ognisko");
  // In the map run of a character with „Czysty płomień” the cell follows its price.
  const clean = withRanks(runningGame(), { flameSpell: { cleanFlame: 1 } });
  assert.equal(
    cellsOf(actionPickGroups(clean, { kind: "lightCampfire" })).lightCampfire
      .label,
    "Zapal — ognisko (10 energii natury)",
  );
});

test("a rule is numbered by its group and its place in it, a group by its place in the program", () => {
  // decision: D-292 "In the program editor each rule group bears its number in the program, such as „2”, and each program rule the number of its group and its own number in that group, such as „2.1”"
  assert.equal(groupNumber(0), "1");
  assert.equal(groupNumber(1), "2");
  assert.equal(ruleNumber(0, 0), "1.1");
  assert.equal(ruleNumber(1, 0), "2.1");
  assert.equal(ruleNumber(1, 2), "2.3");
});

test("a row reads as a sentence: the condition with its number and target, then the action with its target", () => {
  // decision: D-288 "A rule's row reads as a sentence"
  const rule = {
    id: 1,
    condition: { kind: "itemBelow", item: "stick", value: 8 },
    action: { kind: "gather", resource: "stick" },
  };
  assert.deepEqual(ruleSentence(rule), {
    condition: "Zapas poniżej 8 szt. · Patyk",
    action: "Zbierz — Patyk",
  });
  assert.deepEqual(
    ruleSentence({ id: 2, condition: ALWAYS, action: EXPLORE }),
    {
      condition: "Zawsze",
      action: "Eksploruj",
    },
  );
  assert.equal(
    conditionSentence({ kind: "hereBelow", resource: "berry", value: 4 }),
    "Tu leży mniej niż 4 szt. · Jagoda",
  );
  assert.equal(
    conditionSentence({ kind: "campfireLeftBelow", value: 20 }),
    "Czas palenia ogniska poniżej 20 min",
  );
  assert.equal(
    conditionSentence({ kind: "satietyBelow", value: 40 }),
    "Sytość poniżej 40 %",
  );
  assert.equal(
    conditionSentence({ kind: "healthBelow", value: 8 }),
    "Zdrowie poniżej 8 pkt",
  );
  assert.equal(
    conditionSentence({ kind: "awayFromCampfire" }),
    "Ognisko tutaj: nie ma",
  );
  assert.equal(actionSentence({ kind: "kick" }), "Kopnij");
  assert.equal(
    actionSentence({ kind: "walkTo", resource: "moss" }),
    "Idź — Mech",
  );
});

// Catches a number with a fraction that the sentence writes with a dot, as JavaScript prints it, where
// the body row of the same screen writes „36,5 °C”, with a decimal comma. The row, the group's header
// and the end-of-run window and the chronicle that read them all take the sentence from these functions.
// decision: D-57 "A character's warmth is its body temperature in degrees Celsius, counted with tenths and written with a decimal comma, as „36,5 °C”."
test("a number with a fraction stands in the sentence of a rule and of a group with a decimal comma, a whole one without it", () => {
  const chilly = { kind: "temperatureBelow", value: 36.5 };
  assert.equal(conditionSentence(chilly), "Temperatura poniżej 36,5 °C");
  assert.equal(
    conditionSentence({ kind: "temperatureBelow", value: 30.1 }),
    "Temperatura poniżej 30,1 °C",
  );
  assert.equal(
    conditionSentence({ kind: "temperatureBelow", value: 36 }),
    "Temperatura poniżej 36 °C",
  );
  assert.deepEqual(
    ruleSentence({ id: 1, condition: chilly, action: EXPLORE }),
    {
      condition: "Temperatura poniżej 36,5 °C",
      action: "Eksploruj",
    },
  );
  const group = { id: 1, name: "Ogień", condition: chilly, rules: [] };
  assert.equal(
    groupSummary(group, null).condition,
    "Temperatura poniżej 36,5 °C",
  );
});

test("a group's summary: its name, condition, number of rules and the sum of their counts where counts stand", () => {
  // decision: D-93 "On Programy and on the screen of a map run the list of rules stands under the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”, and during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×”"
  const group = {
    id: 2,
    name: "Ogień",
    condition: { kind: "temperatureBelow", value: 35 },
    rules: [ALWAYS_EXPLORE, BELOW_WANDER, ALWAYS_WALK],
  };
  assert.deepEqual(groupSummary(group, { 1: 3, 3: 18 }), {
    name: "Ogień",
    condition: "Temperatura poniżej 35 °C",
    ruleCount: 3,
    executed: 21,
  });
  assert.equal(groupSummary(group, null).executed, null);
  assert.equal(groupSummary(group, {}).executed, 0);
  assert.equal(groupSummary({ ...group, rules: [] }, { 1: 3 }).executed, 0);
  assert.equal(countText(21), "Wykonano 21×");
  assert.equal(countText(0), "Wykonano 0×");
});

test("a rule group is dropped before another group or at the end, and a drop that changes nothing commits nothing", () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  const group = (id) => ({ id, name: `G${id}`, condition: ALWAYS, rules: [] });
  const program = {
    ...THREE,
    groups: [group(1), group(2), group(3)],
    nextGroupId: 4,
  };
  const order = (result) => result.groups.map((each) => each.id);
  const before = copy(program);
  assert.deepEqual(order(dropGroup(program, 3, 1)), [3, 1, 2]);
  assert.deepEqual(order(dropGroup(program, 1, 3)), [2, 1, 3]);
  assert.deepEqual(order(dropGroup(program, 1)), [2, 3, 1]);
  assert.deepEqual(order(dropGroup(program, 3, 2)), [1, 3, 2]);
  assert.equal(dropGroup(program, 2, 2), null);
  assert.equal(dropGroup(program, 2, 3), null, "before its own next neighbour");
  assert.equal(dropGroup(program, 3), null, "at the end from the end");
  assert.equal(dropGroup(program, 9, 1), null);
  assert.equal(dropGroup(program, 1, 9), null);
  assert.deepEqual(program, before);
  // A group keeps its rules, condition, name and the program's counters.
  const moved = dropGroup(
    {
      ...program,
      groups: [{ ...group(1), rules: [ALWAYS_EXPLORE] }, group(2)],
    },
    1,
  );
  assert.deepEqual(moved.groups[1].rules, [ALWAYS_EXPLORE]);
  assert.equal(moved.nextGroupId, 4);
});

test("a rule dropped on a folded group, which shows no rule to go before, lands at the group's end", () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  // decision: D-295 "A folded rule group shows its name, its condition and the number of its program rules, and a program rule dropped on it lands at its end"
  const program = {
    ...THREE,
    groups: [
      { id: 1, name: "A", condition: ALWAYS, rules: [ALWAYS_EXPLORE] },
      {
        id: 2,
        name: "B",
        condition: ALWAYS,
        rules: [BELOW_WANDER, ALWAYS_WALK],
      },
    ],
    nextGroupId: 3,
  };
  const dropped = dropRule(program, 1, 2);
  assert.deepEqual(
    dropped.groups.map((group) => group.rules.map((rule) => rule.id)),
    [[], [2, 3, 1]],
  );
});
