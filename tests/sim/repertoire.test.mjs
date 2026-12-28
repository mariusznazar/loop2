// The Understanding of the game and the repertoire computed from it. Expectations come from D-118
// and D-119 (the Understanding is the player's, one for all characters), D-120 (what an archetype
// opens), D-126 and D-127 (a program rule or rule group outside the repertoire is passed over and
// stays).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  restart,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  actionInRepertoire,
  conditionInRepertoire,
  editorRepertoire,
  newUnderstanding,
  programInRepertoire,
  repertoireOf,
  ruleInRepertoire,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completeUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const MAP_ID = "forest";
const REAL_MS = 1760000000000;

const ALL_SKILLS = [
  "exploration",
  "smallItemGathering",
  "campfireCrafting",
  "eating",
  "flameSpell",
];
const ALL_ACTIONS = [
  "explore",
  "wander",
  "walkTo",
  "walkToCampfire",
  "gather",
  "craftCampfire",
  "lightCampfire",
  "lightItem",
  "feedCampfire",
  "eat",
];
const ALL_CONDITIONS = [
  "always",
  "hereBelow",
  "temperatureBelow",
  "satietyBelow",
  "itemBelow",
  "campfireLeftBelow",
  "awayFromCampfire",
];
const ALL_ITEMS = ["stick", "berry", "moss", "fiber", "campfire"];
const ALL_CREATURES = ["wolf"];
const FULL = completeUnderstanding({
  actions: ALL_ACTIONS,
  conditions: ALL_CONDITIONS,
  items: ALL_ITEMS,
  creatures: ALL_CREATURES,
});
// Skill -> the actions it grows (D-120).
const GROWN = {
  exploration: ["explore"],
  smallItemGathering: ["gather"],
  campfireCrafting: ["craftCampfire", "feedCampfire"],
  eating: ["eat"],
  flameSpell: ["lightCampfire", "lightItem"],
};
const OPEN_TO_ALL = ["wander", "walkTo", "walkToCampfire"];
/** The predispositions of the mage (D-120). */
const MAGE = ARCHETYPES.elementalMage.predispositions;

// D-118: „Zawsze”, „Eksploruj” and the archetype of the mage are all a new game knows (written out,
// not read from the data).
test("a new game's Understanding holds the condition Zawsze, the action Eksploruj and the archetype of the mage alone", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game"
  // decision: D-121 "The Understanding of a new game holds the action „Eksploruj”"
  const atStart = completeUnderstanding({
    actions: ["explore"],
    conditions: ["always"],
    archetypes: ["elementalMage"],
  });
  assert.deepEqual(newUnderstanding(), atStart);
  assert.deepEqual(newGame().understanding, atStart);
});

test("two new Understandings share no array, so a change of one reaches no other", () => {
  const first = newUnderstanding();
  first.conditions.push("hereBelow");
  first.actions.push("wander");
  assert.deepEqual(newUnderstanding().conditions, ["always"]);
  assert.deepEqual(newUnderstanding().actions, ["explore"]);
});

test("the mage, with all five skills, has the Understanding as its repertoire", () => {
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions"
  assert.deepEqual(repertoireOf(FULL, ALL_SKILLS), {
    ...FULL,
    predispositions: ALL_SKILLS,
    heldActions: ALL_ACTIONS,
  });
});

test("the repertoire keeps discovered creatures in their own list", () => {
  const understanding = completeUnderstanding({
    actions: ["kick"],
    conditions: ["always"],
    creatures: ["wolf"],
  });
  const repertoire = repertoireOf(understanding, []);
  assert.deepEqual(repertoire.creatures, ["wolf"]);
  assert.notEqual(repertoire.creatures, understanding.creatures);
  repertoire.creatures.length = 0;
  assert.deepEqual(understanding.creatures, ["wolf"]);
});

test("the repertoire of the mage keeps the order of the Understanding", () => {
  const understanding = completeUnderstanding({
    actions: ["eat", "walkTo", "explore"],
    conditions: ["satietyBelow", "always"],
    items: ["campfire", "berry"],
  });
  assert.deepEqual(repertoireOf(understanding, ALL_SKILLS), {
    ...understanding,
    predispositions: ALL_SKILLS,
    heldActions: understanding.actions,
  });
});

for (const skill of ALL_SKILLS) {
  test(`without the skill ${skill} the actions it grows leave the repertoire, the rest stays`, () => {
    // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions"
    // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
    // decision: D-120 "An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items"
    const predispositions = ALL_SKILLS.filter((each) => each !== skill);
    const repertoire = repertoireOf(FULL, predispositions);
    assert.deepEqual(
      repertoire.actions,
      ALL_ACTIONS.filter((action) => !GROWN[skill].includes(action)),
    );
    assert.deepEqual(repertoire.conditions, ALL_CONDITIONS);
    assert.deepEqual(repertoire.items, ALL_ITEMS);
  });
}

test("with no predisposition only the actions no skill grows stay, and conditions and items stay", () => {
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions"
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  // decision: D-120 "An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items"
  const repertoire = repertoireOf(FULL, []);
  assert.deepEqual(repertoire.actions, OPEN_TO_ALL);
  assert.deepEqual(repertoire.conditions, ALL_CONDITIONS);
  assert.deepEqual(repertoire.items, ALL_ITEMS);
});

test("an action is in the repertoire only where the Understanding holds it", () => {
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions"
  const understanding = completeUnderstanding({
    actions: ["wander", "gather"],
  });
  assert.deepEqual(repertoireOf(understanding, ALL_SKILLS).actions, [
    "wander",
    "gather",
  ]);
  assert.deepEqual(repertoireOf(understanding, ["exploration"]).actions, [
    "wander",
  ]);
});

test("computing a repertoire changes neither argument and shares no array with the Understanding", () => {
  const understanding = completeUnderstanding({
    actions: ["explore", "eat"],
    conditions: ["always"],
    items: ["stick"],
  });
  const predispositions = ["exploration"];
  const repertoire = repertoireOf(understanding, predispositions);
  assert.deepEqual(
    understanding,
    completeUnderstanding({
      actions: ["explore", "eat"],
      conditions: ["always"],
      items: ["stick"],
    }),
  );
  assert.deepEqual(predispositions, ["exploration"]);
  repertoire.conditions.push("hereBelow");
  repertoire.items.push("moss");
  assert.deepEqual(understanding.conditions, ["always"]);
  assert.deepEqual(understanding.items, ["stick"]);
});

const SMALL = {
  ...completeUnderstanding({
    actions: ["explore", "walkTo", "gather", "wander", "eat"],
    conditions: ["always", "hereBelow", "itemBelow", "temperatureBelow"],
    items: ["stick", "campfire"],
  }),
  predispositions: ALL_SKILLS,
};

function rule(id, condition, action) {
  return { id, condition, action };
}

test("a condition outside the repertoire puts its rule outside it", () => {
  const outside = rule(
    1,
    { kind: "satietyBelow", value: 50 },
    { kind: "explore" },
  );
  assert.equal(conditionInRepertoire(SMALL, outside.condition), false);
  assert.equal(ruleInRepertoire(SMALL, outside), false);
});

test("an action outside the repertoire puts its rule outside it", () => {
  const outside = rule(1, { kind: "always" }, { kind: "craftCampfire" });
  assert.equal(actionInRepertoire(SMALL, outside.action), false);
  assert.equal(ruleInRepertoire(SMALL, outside), false);
});

test("a rule whose condition, action and targets lie in the repertoire lies in it", () => {
  for (const inside of [
    rule(1, { kind: "always" }, { kind: "explore" }),
    rule(
      2,
      { kind: "hereBelow", resource: "stick", value: 1 },
      { kind: "walkTo", resource: "stick" },
    ),
    rule(
      3,
      { kind: "itemBelow", item: "stick", value: 8 },
      { kind: "gather", resource: "stick" },
    ),
    rule(4, { kind: "temperatureBelow", value: 36 }, { kind: "eat" }),
  ]) {
    assert.equal(ruleInRepertoire(SMALL, inside), true, `rule ${inside.id}`);
  }
});

test("a target outside the items of the repertoire puts the condition or the action outside it", () => {
  assert.equal(
    conditionInRepertoire(SMALL, {
      kind: "hereBelow",
      resource: "berry",
      value: 1,
    }),
    false,
  );
  assert.equal(
    conditionInRepertoire(SMALL, { kind: "itemBelow", item: "moss", value: 1 }),
    false,
  );
  assert.equal(
    actionInRepertoire(SMALL, { kind: "walkTo", resource: "berry" }),
    false,
  );
  assert.equal(
    actionInRepertoire(SMALL, { kind: "gather", resource: "fiber" }),
    false,
  );
});

test("targets follow the items of the Understanding: the same rule moves in as its item enters", () => {
  const berries = rule(
    1,
    { kind: "always" },
    { kind: "gather", resource: "berry" },
  );
  assert.equal(ruleInRepertoire(SMALL, berries), false);
  const grown = repertoireOf(
    { ...SMALL, items: [...SMALL.items, "berry"] },
    ALL_SKILLS,
  );
  assert.equal(ruleInRepertoire(grown, berries), true);
});

test("an action and a condition that name no target need no item", () => {
  const bare = {
    actions: ["explore"],
    conditions: ["always"],
    items: [],
    trees: [],
    creatures: [],
    predispositions: ["exploration"],
  };
  assert.equal(actionInRepertoire(bare, { kind: "explore" }), true);
  assert.equal(conditionInRepertoire(bare, { kind: "always" }), true);
});

test("a rule „Obchód” on a thing not discovered yet stands outside the repertoire, and inside it once the thing is discovered", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  const patrol = rule(
    1,
    { kind: "always" },
    { kind: "patrol", resource: "stone" },
  );
  // „Obchód” is the action of a branch of „Zbieranie małych przedmiotów”, so the character has bought it.
  const bought = { smallItemGathering: { practice: 30, ranks: { patrol: 1 } } };
  const understanding = completeUnderstanding({
    actions: ["explore", "patrol"],
    conditions: ["always"],
    items: ["stick"],
    trees: ["smallItemGathering"],
  });
  assert.equal(
    ruleInRepertoire(repertoireOf(understanding, ALL_SKILLS, bought), patrol),
    false,
    "stone not discovered",
  );
  const discovered = { ...understanding, items: ["stick", "stone"] };
  assert.equal(
    ruleInRepertoire(repertoireOf(discovered, ALL_SKILLS, bought), patrol),
    true,
    "stone discovered",
  );
});

test("Wytwórz and Opatrz with the bandage leave the repertoire without the tree's predisposition, and return with it", () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  const understanding = completeUnderstanding({
    actions: ["explore", "craft", "tend"],
    conditions: ["always"],
    items: ["bandage"],
    trees: ["tending"],
  });
  const predispositions = ARCHETYPES.elementalMage.predispositions;
  // „Wytwórz” is grown by the tree of tending with the bandage, by „Wytwarzanie ogniska” with the firewood
  // and the torch, and by „Jedzenie” with the dried berry (task point 10), so it leaves with those three
  // trees. The mage holds none of the trees of making of the craftsman (D-479), so they stay out of it.
  const without = predispositions.filter(
    (skill) =>
      skill !== "tending" && skill !== "campfireCrafting" && skill !== "eating",
  );
  // „Wytwórz — Latarenka” is grown by „Rzucanie czaru Płomyk” (D-479), which the mage keeps, so „Wytwórz”
  // stays in the repertoire through the lantern alone, a target the Understanding does not hold here.
  // The repertoire keeps every action the Understanding holds in `heldActions`, the three that the
  // lost trees take away included (D-310); only `actions` narrows.
  assert.deepEqual(repertoireOf(understanding, without), {
    ...completeUnderstanding({
      actions: ["explore", "craft"],
      conditions: ["always"],
      items: ["bandage"],
    }),
    predispositions: without,
    heldActions: ["explore", "craft", "tend"],
  });
  assert.deepEqual(repertoireOf(understanding, predispositions), {
    ...understanding,
    predispositions,
    heldActions: understanding.actions,
  });
});

test("without the tree of tending alone, Opatrz leaves the repertoire and Wytwórz stays through the tree of the campfire, while Wytwórz with the rope stays out for want of the tree of tools", () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  // decision: D-479 "The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage."
  const understanding = completeUnderstanding({
    actions: ["explore", "craft", "tend"],
    conditions: ["always"],
    items: ["bandage", "rope"],
    trees: ["tending", "toolCrafting"],
  });
  const without = ARCHETYPES.elementalMage.predispositions.filter(
    (skill) => skill !== "tending",
  );
  assert.deepEqual(repertoireOf(understanding, without).actions, [
    "explore",
    "craft",
  ]);
  assert.equal(
    actionInRepertoire(repertoireOf(understanding, without), {
      kind: "craft",
      item: "rope",
    }),
    false,
    "the rope's pair is grown by the tree of tools, which the mage lacks",
  );
});

test("the reduced program keeps identities and order and drops exactly the rules and groups outside the repertoire", () => {
  const program = {
    groups: [
      {
        id: 7,
        name: "Pierwsza",
        condition: { kind: "always" },
        rules: [
          rule(11, { kind: "always" }, { kind: "explore" }),
          rule(12, { kind: "always" }, { kind: "craftCampfire" }),
          rule(
            13,
            { kind: "hereBelow", resource: "stick", value: 2 },
            { kind: "gather", resource: "stick" },
          ),
          rule(14, { kind: "satietyBelow", value: 40 }, { kind: "eat" }),
          rule(15, { kind: "always" }, { kind: "walkTo", resource: "moss" }),
        ],
      },
      {
        id: 8,
        name: "Druga",
        condition: { kind: "satietyBelow", value: 30 },
        rules: [rule(21, { kind: "always" }, { kind: "explore" })],
      },
      {
        id: 9,
        name: "Trzecia",
        condition: { kind: "temperatureBelow", value: 36 },
        rules: [],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 10,
    nextRuleId: 22,
  };
  const before = structuredClone(program);
  assert.deepEqual(programInRepertoire(program, SMALL), {
    groups: [
      {
        id: 7,
        name: "Pierwsza",
        condition: { kind: "always" },
        rules: [
          rule(11, { kind: "always" }, { kind: "explore" }),
          rule(
            13,
            { kind: "hereBelow", resource: "stick", value: 2 },
            { kind: "gather", resource: "stick" },
          ),
        ],
      },
      {
        id: 9,
        name: "Trzecia",
        condition: { kind: "temperatureBelow", value: 36 },
        rules: [],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 10,
    nextRuleId: 22,
  });
  assert.deepEqual(program, before);
});

test("a program wholly inside the repertoire is reduced to an equal one", () => {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  assert.deepEqual(programInRepertoire(program, SMALL), program);
});

function sent() {
  let state = setProgram(
    withEdgeSolved(newGame()),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "wander" },
    }),
  ).state;
  state = createCharacter(state, "Ala").state;
  return send(state, { mapId: MAP_ID, characterId: 1 }, REAL_MS).state;
}

test("the editor shows the repertoire of the mage through the Understanding, outside a map run and in a map run", () => {
  // decision: D-196 "Outside a map run the program editor offers the repertoire computed from the Understanding through the predispositions of every archetype the Understanding holds, all of them together; bought branches contribute no actions to that editor's offer"
  const understanding = completeUnderstanding({
    actions: ["explore", "wander", "eat"],
    conditions: ["always"],
    items: ["stick"],
  });
  const hq = {
    ...createCharacter(newGame(), "Ala").state,
    understanding,
  };
  const mage = {
    ...understanding,
    predispositions: MAGE,
    heldActions: understanding.actions,
  };
  assert.deepEqual(editorRepertoire(hq), mage);
  assert.deepEqual(editorRepertoire(newGame()).actions, ["explore"]);
  const running = { ...sent(), understanding };
  assert.deepEqual(editorRepertoire(running), mage);
});

test("a map run of a character the team does not list falls back to the default archetype", () => {
  const state = sent();
  const stray = {
    ...state,
    team: { ...state.team, characters: [] },
    understanding: FULL,
  };
  assert.deepEqual(editorRepertoire(stray), {
    ...FULL,
    predispositions: MAGE,
    heldActions: ALL_ACTIONS,
  });
});

test("creating, sending, restarting, pausing, changing the program and ending leave the Understanding as it is", () => {
  // decision: D-119 "The Understanding belongs to the player"
  const understanding = completeUnderstanding({
    actions: ["explore", "walkTo"],
    conditions: ["always", "hereBelow"],
    items: ["stick", "campfire"],
  });
  const expected = structuredClone(understanding);
  let state = { ...withEdgeSolved(newGame()), understanding };
  const steps = [
    (s) => createCharacter(s, "Ala"),
    (s) =>
      setProgram(
        s,
        programFromRules({
          condition: { kind: "always" },
          action: { kind: "wander" },
        }),
      ),
    (s) => send(s, { mapId: MAP_ID, characterId: 1 }, REAL_MS),
    (s) => setPaused(s, true),
    (s) => setPaused(s, false),
    (s) => restart(s),
    (s) => end(s),
  ];
  for (const [index, step] of steps.entries()) {
    state = step(state).state;
    assert.deepEqual(state.understanding, expected, `after step ${index}`);
  }
});

test("a character's death leaves the Understanding as it is", () => {
  // decision: D-119 "The Understanding belongs to the player"
  // The Understanding already holds what the first chill reveals, so the chill on the way to
  // death discovers nothing and only death could change it.
  const understanding = completeUnderstanding({
    actions: ["wander", "explore", "wrap"],
    conditions: ["always", "temperatureBelow"],
    trees: ["wrapSpell"],
  });
  const state = advanceMinutes({ ...sent(), understanding }, 3000).state;
  assert.ok(state.run.death, "the character died");
  assert.deepEqual(state.understanding, understanding);
});

// A sent mage whose Understanding is `understanding`, running `rules` as the program.
function sentWith(understanding, ...rules) {
  const state = createCharacter(
    { ...withEdgeSolved(newGame()), understanding },
    "Ala",
  ).state;
  const programmed = setProgram(state, programFromRules(...rules)).state;
  return send(programmed, { mapId: MAP_ID, characterId: 1 }, REAL_MS).state;
}

const WITHOUT_EXPLORE = {
  ...FULL,
  actions: ALL_ACTIONS.filter((kind) => kind !== "explore"),
};
const EXPLORE_RULE = {
  condition: { kind: "always" },
  action: { kind: "explore" },
};
const WANDER_RULE = {
  condition: { kind: "always" },
  action: { kind: "wander" },
};

test("a sent mage whose Understanding lacks Eksploruj passes over its rule and carries out the next one, the rule staying in the program with its count", () => {
  const state = sentWith(WITHOUT_EXPLORE, EXPLORE_RULE, WANDER_RULE);
  assert.deepEqual(state.run.current.activity, {
    kind: "rule",
    ruleId: 2,
    action: { kind: "wander" },
  });
  assert.deepEqual(
    state.run.copy.program,
    programFromRules(EXPLORE_RULE, WANDER_RULE),
  );
  assert.deepEqual(state.ruleCounts, { 1: 0, 2: 1 });
});

test("the same program with the action known carries out the first rule", () => {
  const state = sentWith(FULL, EXPLORE_RULE, WANDER_RULE);
  assert.deepEqual(state.run.current.activity, {
    kind: "rule",
    ruleId: 1,
    action: { kind: "explore" },
  });
  assert.deepEqual(state.ruleCounts, { 1: 1, 2: 0 });
});

test("a rule whose condition lies outside the repertoire is passed over at the start of the map run", () => {
  const stickBelow = {
    condition: { kind: "itemBelow", item: "stick", value: 5 },
    action: { kind: "wander" },
  };
  const known = sentWith(FULL, stickBelow, EXPLORE_RULE);
  assert.equal(known.run.current.activity.ruleId, 1, "the condition holds");
  const noCondition = sentWith(
    { ...FULL, conditions: ["always"] },
    stickBelow,
    EXPLORE_RULE,
  );
  assert.equal(noCondition.run.current.activity.ruleId, 2);
  assert.deepEqual(noCondition.ruleCounts, { 1: 0, 2: 1 });
});

test("a rule whose target lies outside the repertoire is passed over at the start of the map run", () => {
  const stickBelow = {
    condition: { kind: "itemBelow", item: "stick", value: 5 },
    action: { kind: "wander" },
  };
  const state = sentWith(
    { ...FULL, items: ALL_ITEMS.filter((item) => item !== "stick") },
    stickBelow,
    EXPLORE_RULE,
  );
  assert.equal(state.run.current.activity.ruleId, 2);
  assert.deepEqual(
    state.run.copy.program,
    programFromRules(stickBelow, EXPLORE_RULE),
  );
});

test("a rule outside the repertoire is passed over in each game minute of the map run, and no count of it grows", () => {
  const state = sentWith(WITHOUT_EXPLORE, EXPLORE_RULE, WANDER_RULE);
  // 80 minutes stay before the first chill at minute 84, which would discover Eksploruj.
  const later = advanceMinutes(state, 80).state;
  const started = later.ruleCounts;
  assert.equal(started[1], 0);
  assert.ok(started[2] > 1, "the rule it knows is carried out again and again");
});

test("an action leaving the Understanding in the middle of a map run is passed over when the character next picks", () => {
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions and the branches the character has bought, and is never saved"
  const state = sentWith(FULL, WANDER_RULE, EXPLORE_RULE);
  assert.equal(state.run.current.activity.ruleId, 1);
  const end = state.run.current.endMinute;
  const withoutWander = {
    ...state,
    understanding: {
      ...FULL,
      actions: ALL_ACTIONS.filter((kind) => kind !== "wander"),
    },
  };
  const before = advanceMinutes(withoutWander, end - 1).state;
  assert.equal(before.run.current.activity.ruleId, 1, "wandering goes on");
  const after = advanceMinutes(before, 1).state;
  assert.equal(after.run.minute, end);
  assert.equal(after.run.current.activity.ruleId, 2);
  assert.deepEqual(after.ruleCounts, { 1: 1, 2: 1 });
});

test("a group whose condition lies outside the repertoire is passed over with its rules, and stays in the program", () => {
  const program = {
    groups: [
      {
        id: 1,
        name: "Stock",
        condition: { kind: "itemBelow", item: "stick", value: 5 },
        rules: [{ id: 1, ...WANDER_RULE }],
      },
      {
        id: 2,
        name: "Rest",
        condition: { kind: "always" },
        rules: [{ id: 2, ...EXPLORE_RULE }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 3,
  };
  const run = (understanding) => {
    const created = createCharacter(
      { ...withEdgeSolved(newGame()), understanding },
      "Ala",
    );
    const programmed = setProgram(created.state, program).state;
    return send(programmed, { mapId: MAP_ID, characterId: 1 }, REAL_MS).state;
  };
  assert.equal(run(FULL).run.current.activity.ruleId, 1);
  const passed = run({ ...FULL, conditions: ["always"] });
  assert.equal(passed.run.current.activity.ruleId, 2);
  assert.deepEqual(passed.run.copy.program, program);
  assert.deepEqual(passed.ruleCounts, { 1: 0, 2: 1 });
});
