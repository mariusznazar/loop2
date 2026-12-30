// The functions of the programs in the simulation (D-1140, D-1141): a program that uses functions plays as
// the same program with their rules written in the place of each use, and what a use may name.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
  campMinuteStarts,
} from "../../dist/browser/sim/camp-minutes.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  thingsFitting,
  unfitRules,
  variablePlaces,
} from "../../dist/browser/sim/function-variables.js";
import {
  goneParts,
  groupHoldsGone,
} from "../../dist/browser/sim/gone-parts.js";
import {
  checkFunctionContent,
  checkProgram,
  checkStoredFunctionContent,
  checkStoredLoopProgram,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  expandedProgram,
  innerRuleId,
  innerRuleOf,
  plainProgram,
} from "../../dist/browser/sim/program-functions.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { unusableRules } from "../../dist/browser/sim/unusable-rules.js";
import { waitedThings } from "../../dist/browser/sim/waited-things.js";
import { ALWAYS, campEntry } from "./camp-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { programWithRules } from "./program-fixture.mjs";
import {
  completeUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const rule = (condition, action) => ({ condition, action });
const below = (kind, value) => ({ kind, value });
const stock = (item, value) => ({ kind: "itemBelow", item, value });
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const gather = (resource) => ({ kind: "gather", resource });
const walkTo = (resource) => ({ kind: "walkTo", resource });

/** A function numbered `id` whose rules are numbered from 1 in their order. */
function functionOf(id, rules, kind = "map") {
  return {
    id,
    name: `Funkcja ${id}`,
    kind,
    rules: rules.map((each, index) => ({ ...each, id: index + 1 })),
    nextRuleId: rules.length + 1,
  };
}

/** A game that knows everything, with one character, `program` as its first program and `functions`. */
function gameWith(program, functions, game = newKnowingGame()) {
  const state = createCharacter(withEdgeSolved(game), "Ala").state;
  const [first] = state.programs;
  return {
    ...state,
    programs: [{ ...first, program }],
    ...(functions && { functions, nextFunctionId: 100 }),
  };
}

/**
 * The course of `minutes` game minutes of a map run of `program`, minute by minute: the map run and the
 * counts, without the copy, and the events. `named` gives the number that stands for that of a rule.
 */
function course(game, { mapId, seedMs, minutes, named = (id) => id }) {
  const plain = ({ state, events }) => {
    const run = { ...state.run };
    delete run.copy;
    return JSON.parse(
      JSON.stringify({
        run,
        counts: Object.entries(state.ruleCounts)
          .map(([id, count]) => [named(Number(id)), count])
          .sort(([one], [other]) => one - other),
        understanding: state.understanding,
        marks: Object.entries(state.ruleFaults.rules)
          .map(([id, mark]) => [named(Number(id)), mark])
          .sort(([one], [other]) => one - other),
        events,
      }),
      (key, value) =>
        key === "ruleId"
          ? named(value)
          : key === "ruleStarts"
            ? Object.fromEntries(
                Object.entries(value).map(([id, count]) => [
                  named(Number(id)),
                  count,
                ]),
              )
            : value,
    );
  };
  let result = send(game, { mapId, characterId: 1 }, seedMs);
  const minuteByMinute = [plain(result)];
  for (let minute = 0; minute < minutes; minute += 1) {
    result = advanceMinutes(result.state, 1);
    minuteByMinute.push(plain(result));
  }
  return minuteByMinute;
}

/** `named` of `course` for composed numbers: `twins` gives the twin of rule `inner` used by `user`. */
const twinNumbers = (twins) => (id) => {
  const composed = innerRuleOf(id);
  if (composed === null) return twins[id];
  return twins[`${composed.user}/${composed.inner}`];
};

function assertSameCourse(withFunctions, twin, message) {
  for (const [minute, expected] of twin.entries())
    assert.deepEqual(withFunctions[minute], expected, `${message}, ${minute}`);
}

// Two uses of one function, one of them under a condition „którykolwiek”, and a function of fighting.
const FETCH = functionOf(4, [
  rule(stock("stick", 4), gather("stick")),
  rule(any(stock("stick", 30), below("satietyBelow", 90)), walkTo("berry")),
]);
const FIGHT = functionOf(7, [
  rule(below("opponentHealthBelow", 60), { kind: "strike", item: "club" }),
  rule(ALWAYS, { kind: "kick" }),
]);
const FUNCTIONS = [FETCH, FIGHT];
const GROUPED = {
  ...programWithRules([]),
  groups: [
    {
      id: 1,
      name: "Walka",
      condition: ALWAYS,
      rules: [
        { id: 1, ...rule(below("healthBelow", 101), { use: 7 }) },
        {
          id: 2,
          ...rule(any(stock("stick", 2), below("satietyBelow", 20)), {
            use: 4,
          }),
        },
      ],
    },
    {
      id: 2,
      name: "Reszta",
      condition: stock("stick", 40),
      rules: [
        { id: 4, ...rule(ALWAYS, { use: 4 }) },
        { id: 3, ...rule(ALWAYS, EXPLORE) },
        { id: 5, ...rule(ALWAYS, WANDER) },
      ],
    },
  ],
  nextGroupId: 3,
  nextRuleId: 6,
};
const TWIN = {
  ...GROUPED,
  groups: [
    {
      ...GROUPED.groups[0],
      rules: [
        {
          id: 1,
          condition: all(
            below("healthBelow", 101),
            below("opponentHealthBelow", 60),
          ),
          action: { kind: "strike", item: "club" },
        },
        {
          id: 2,
          condition: below("healthBelow", 101),
          action: { kind: "kick" },
        },
        {
          id: 3,
          condition: all(
            any(stock("stick", 2), below("satietyBelow", 20)),
            stock("stick", 4),
          ),
          action: gather("stick"),
        },
        {
          id: 4,
          condition: all(
            any(stock("stick", 2), below("satietyBelow", 20)),
            any(stock("stick", 30), below("satietyBelow", 90)),
          ),
          action: walkTo("berry"),
        },
      ],
    },
    {
      ...GROUPED.groups[1],
      rules: [
        { id: 6, condition: stock("stick", 4), action: gather("stick") },
        {
          id: 7,
          condition: any(stock("stick", 30), below("satietyBelow", 90)),
          action: walkTo("berry"),
        },
        { id: 5, condition: ALWAYS, action: EXPLORE },
        { id: 8, condition: ALWAYS, action: WANDER },
      ],
    },
  ],
  nextRuleId: 9,
};
const TWIN_NUMBERS = twinNumbers({
  "1/1": 1,
  "1/2": 2,
  "2/1": 3,
  "2/2": 4,
  3: 5,
  "4/1": 6,
  "4/2": 7,
  5: 8,
});

test("a program with functions gives on a map and in a fight the course of its unfolded twin", () => {
  // decision: D-23 "The action of a program rule may be a use of a function (D-1140), whose program rules then take the place of that rule in the order of choice (D-1141)."
  // invariant: program-functions-as-rules
  const started = new Set();
  const struck = new Set();
  for (const [mapId, seedMs, minutes] of [
    ["forest", 1000, 300],
    ["forest", 2000, 300],
    ["forestDeep", 1000, 500],
    ["forestDeep", 3000, 500],
  ]) {
    const solved = {
      ...newKnowingGame(),
      solvedMaps: ["forestEdge", "forest"],
    };
    const play = { mapId, seedMs, minutes };
    const twin = course(gameWith(TWIN, undefined, solved), play);
    const used = course(gameWith(GROUPED, FUNCTIONS, solved), {
      ...play,
      named: TWIN_NUMBERS,
    });
    assertSameCourse(used, twin, `${mapId}, ${seedMs}`);
    for (const { events } of used)
      for (const event of events) {
        if (event.kind === "activityStarted")
          started.add(event.activity.ruleId);
        if (event.kind === "combatExchange")
          struck.add(event.exchange.characterAction?.ruleId);
      }
  }
  // Precondition: both uses of the one function and the function of fighting were carried out.
  assert.deepEqual(
    [3, 4, 6, 7].filter((id) => started.has(id)),
    [3, 4, 6, 7],
  );
  assert.ok(struck.has(2), "no kick of the function in a fight");
});

/** A place under the mark of the variable `id`: a plain thing or number stands beside the mark. */
const thing = (id, part) => ({ ...part, thingVariable: id });
const number = (id, part) => ({ ...part, numberVariable: id });
const here = (resource, value) => ({ kind: "hereBelow", resource, value });

/** `held` with variables numbered from 1: a thing for a text, a number of a kind for a pair. */
function withVariables(held, ...initials) {
  return {
    ...held,
    variables: initials.map((initial, index) => ({
      id: index + 1,
      name: `zmienna ${index + 1}`,
      ...(Array.isArray(initial)
        ? { kind: "number", condition: initial[0], initial: initial[1] }
        : { kind: "thing", initial }),
    })),
    nextVariableId: initials.length + 1,
  };
}

// „Przerób” (a material, what is made of it, how much to gather), „Znajdź miejsce” with three things
// in one condition, and a blow with a weapon. What stands under a mark is never what a use hands in.
const REWORK = withVariables(
  functionOf(1, [
    rule(thing(1, number(3, stock("moss", 1))), thing(1, walkTo("moss"))),
    rule(
      thing(1, number(3, stock("moss", 1))),
      thing(1, { kind: "sense", resource: "moss" }),
    ),
    rule(thing(1, number(3, stock("moss", 1))), thing(1, gather("moss"))),
    rule(
      thing(2, stock("bandage", 1)),
      thing(2, { kind: "craft", item: "bandage" }),
    ),
  ]),
  "moss",
  "bandage",
  ["itemBelow", 1],
);
const FIND = withVariables(
  functionOf(2, [
    rule(
      any(
        thing(1, here("moss", 1)),
        all(thing(2, here("moss", 1)), thing(3, stock("moss", 9))),
      ),
      EXPLORE,
    ),
    rule(
      all(
        thing(1, here("moss", 1)),
        thing(2, here("moss", 1)),
        thing(3, here("moss", 1)),
      ),
      WANDER,
    ),
  ]),
  "moss",
  "moss",
  "moss",
);
const BLOW = withVariables(
  functionOf(3, [
    rule(
      number(2, below("opponentHealthBelow", 1)),
      thing(1, { kind: "strike", item: "spear" }),
    ),
  ]),
  "spear",
  ["opponentHealthBelow", 1],
);
const VARIED = programWithRules([
  rule(ALWAYS, { use: 3, values: { 1: "club", 2: 100 } }),
  rule(below("healthBelow", 101), { use: 3, values: { 1: "stick", 2: 70 } }),
  rule(ALWAYS, { kind: "kick" }),
  rule(ALWAYS, { use: 1, values: { 1: "berry", 2: "driedBerry", 3: 3 } }),
  rule(ALWAYS, { use: 1, values: { 1: "stick", 2: "firewood", 3: 2 } }),
  rule(ALWAYS, { use: 2, values: { 1: "stick", 2: "stick", 3: "berry" } }),
  rule(ALWAYS, EXPLORE),
  rule(ALWAYS, WANDER),
]);
const craft = (item) => ({ kind: "craft", item });
const sense = (resource) => ({ kind: "sense", resource });
const VARIED_TWIN = programWithRules([
  rule(below("opponentHealthBelow", 100), { kind: "strike", item: "club" }),
  rule(all(below("healthBelow", 101), below("opponentHealthBelow", 70)), {
    kind: "strike",
    item: "stick",
  }),
  rule(ALWAYS, { kind: "kick" }),
  rule(stock("berry", 3), walkTo("berry")),
  rule(stock("berry", 3), sense("berry")),
  rule(stock("berry", 3), gather("berry")),
  rule(stock("driedBerry", 1), craft("driedBerry")),
  rule(stock("stick", 2), walkTo("stick")),
  rule(stock("stick", 2), sense("stick")),
  rule(stock("stick", 2), gather("stick")),
  rule(stock("firewood", 1), craft("firewood")),
  rule(
    any(here("stick", 1), all(here("stick", 1), stock("berry", 9))),
    EXPLORE,
  ),
  rule(all(here("stick", 1), here("stick", 1), here("berry", 1)), WANDER),
  rule(ALWAYS, EXPLORE),
  rule(ALWAYS, WANDER),
]);
const VARIED_NUMBERS = twinNumbers({
  "1/1": 1,
  "2/1": 2,
  3: 3,
  "4/1": 4,
  "4/2": 5,
  "4/3": 6,
  "4/4": 7,
  "5/1": 8,
  "5/2": 9,
  "5/3": 10,
  "5/4": 11,
  "6/1": 12,
  "6/2": 13,
  7: 14,
  8: 15,
});

test("functions with variables give on a map and in a fight the course of the rules with the values written in", () => {
  // decision: D-1141 "Each use holds values of its own, also beside another use in the same program, and one use may hold the same thing in two variables."
  // invariant: program-functions-as-rules
  const started = new Set();
  const struck = new Set();
  for (const [mapId, seedMs, minutes] of [
    ["forest", 1000, 300],
    ["forest", 2000, 300],
    ["forestDeep", 1000, 500],
    ["forestDeep", 3000, 500],
  ]) {
    const solved = {
      ...newKnowingGame(),
      solvedMaps: ["forestEdge", "forest"],
    };
    const play = { mapId, seedMs, minutes };
    const twin = course(gameWith(VARIED_TWIN, undefined, solved), play);
    const used = course(gameWith(VARIED, [REWORK, FIND, BLOW], solved), {
      ...play,
      named: VARIED_NUMBERS,
    });
    assertSameCourse(used, twin, `${mapId}, ${seedMs}`);
    for (const { events } of twin)
      for (const event of events) {
        if (event.kind === "activityStarted")
          started.add(event.activity.ruleId);
        if (event.kind === "combatExchange")
          struck.add(event.exchange.characterAction?.ruleId);
      }
  }
  // Precondition: both uses of „Przerób” gathered and made, and both conditions of „Znajdź miejsce” held.
  assert.deepEqual(
    [6, 7, 10, 11, 12, 13].filter((id) => !started.has(id)),
    [],
  );
  assert.ok(struck.has(2), "no blow of a function in a fight");
});

const CAMP_EAT = functionOf(
  3,
  [
    rule(ALWAYS, { kind: "eat", item: "driedBerry" }),
    rule(below("satietyBelow", 80), { kind: "eat", item: "berry" }),
  ],
  "camp",
);
const CAMP_WORK = functionOf(
  5,
  [
    rule(below("campfireLeftBelow", 1), { kind: "lightCampfire" }),
    rule(ALWAYS, { kind: "feedCampfire", item: "stick" }),
    rule(stock("rope", 2), { kind: "craft", item: "rope" }),
  ],
  "camp",
);
const CAMP_PROGRAM = programWithRules([
  rule(below("satietyBelow", 90), { use: 3 }),
  rule(any(stock("rope", 1), below("campfireLeftBelow", 30)), { use: 5 }),
  rule(ALWAYS, { kind: "craft", item: "rope" }),
]);
const CAMP_TWIN = programWithRules([
  rule(below("satietyBelow", 90), { kind: "eat", item: "driedBerry" }),
  rule(all(below("satietyBelow", 90), below("satietyBelow", 80)), {
    kind: "eat",
    item: "berry",
  }),
  rule(
    all(
      any(stock("rope", 1), below("campfireLeftBelow", 30)),
      below("campfireLeftBelow", 1),
    ),
    { kind: "lightCampfire" },
  ),
  rule(any(stock("rope", 1), below("campfireLeftBelow", 30)), {
    kind: "feedCampfire",
    item: "stick",
  }),
  rule(
    all(
      any(stock("rope", 1), below("campfireLeftBelow", 30)),
      stock("rope", 2),
    ),
    { kind: "craft", item: "rope" },
  ),
  rule(ALWAYS, { kind: "craft", item: "rope" }),
]);

/** A game with one character at the camp working by `program`, the chest holding `pieces`. */
function campGame(program, functions, pieces, archetypeId = "elementalMage") {
  const state = gameWith(programWithRules([]), functions);
  const [character] = state.team.characters;
  return {
    ...state,
    programs: [
      ...state.programs,
      { id: 2, name: "Obóz", kind: "camp", program, contentRevision: 0 },
    ],
    nextProgramId: 3,
    campPrograms: { 1: 2 },
    team: {
      ...state.team,
      characters: [{ ...character, archetypeId }],
      chest: { pieces },
      chestPieces: [],
    },
    camp: {
      ...state.camp,
      // The mage lights the campfire, and a craftsman finds it burning.
      campfireMinutes: archetypeId === "elementalMage" ? 0 : 20,
      characters: { 1: campEntry({ satiety: 88 }) },
    },
  };
}

/** The game after one minute of the camp. */
const campMinute = (state) =>
  campFrameState(
    campCharacterMinute(campMinuteStarts(campFrame(state)), 0, true),
  );

test("a camp program with functions gives the course of its unfolded twin", () => {
  // invariant: program-functions-as-rules
  const pieces = { berry: 3, driedBerry: 1, stick: 20, fiber: 20 };
  const kinds = new Set();
  for (const archetypeId of ["elementalMage", "craftsman"]) {
    let used = campGame(
      CAMP_PROGRAM,
      [CAMP_EAT, CAMP_WORK],
      pieces,
      archetypeId,
    );
    let twin = campGame(CAMP_TWIN, undefined, pieces, archetypeId);
    for (let minute = 0; minute < 600; minute += 1) {
      used = campMinute(used);
      twin = campMinute(twin);
      assert.deepEqual(used.camp, twin.camp, `${archetypeId}, ${minute}`);
      assert.deepEqual(used.team, twin.team, `${archetypeId}, ${minute}`);
      const { current } = used.camp.characters[1];
      if (current) kinds.add(current.action.kind);
    }
  }
  // Precondition: a rule of each function was carried out.
  for (const kind of ["eat", "lightCampfire", "craft"])
    assert.ok(kinds.has(kind), kind);
});

test("a camp program with variables gives the course of the rules with the values written in", () => {
  // invariant: program-functions-as-rules
  const eat = (item) => ({ kind: "eat", item });
  const feed = (item) => ({ kind: "feedCampfire", item });
  const working = withVariables(
    functionOf(
      4,
      [
        rule(number(2, below("satietyBelow", 1)), thing(1, eat("mushroom"))),
        rule(
          any(
            number(5, below("campfireLeftBelow", 1)),
            below("satietyBelow", 1),
          ),
          thing(3, feed("stick")),
        ),
        rule(
          all(thing(4, stock("torch", 3)), below("satietyBelow", 101)),
          thing(4, craft("torch")),
        ),
      ],
      "camp",
    ),
    "mushroom",
    ["satietyBelow", 1],
    "stick",
    "torch",
    ["campfireLeftBelow", 1],
  );
  const program = programWithRules([
    // Nothing of this use fits at the camp, where no furnace makes the sword.
    rule(ALWAYS, {
      use: 4,
      values: { 1: "stick", 2: 100, 3: "rope", 4: "sword", 5: 1440 },
    }),
    rule(ALWAYS, {
      use: 4,
      values: { 1: "berry", 2: 80, 3: "stick", 4: "rope", 5: 20 },
    }),
    rule(below("satietyBelow", 95), {
      use: 4,
      values: { 1: "driedBerry", 2: 90, 3: "firewood", 4: "firewood", 5: 40 },
    }),
  ]);
  const hungry = below("satietyBelow", 95);
  const written = programWithRules([
    rule(below("satietyBelow", 80), eat("berry")),
    rule(
      any(below("campfireLeftBelow", 20), below("satietyBelow", 1)),
      feed("stick"),
    ),
    rule(all(stock("rope", 3), below("satietyBelow", 101)), craft("rope")),
    rule(all(hungry, below("satietyBelow", 90)), eat("driedBerry")),
    rule(
      all(
        hungry,
        any(below("campfireLeftBelow", 40), below("satietyBelow", 1)),
      ),
      feed("firewood"),
    ),
    rule(
      all(hungry, stock("firewood", 3), below("satietyBelow", 101)),
      craft("firewood"),
    ),
  ]);
  const pieces = { berry: 3, driedBerry: 2, stick: 20, fiber: 20 };
  const done = new Set();
  let used = campGame(program, [working], pieces, "craftsman");
  let twin = campGame(written, undefined, pieces, "craftsman");
  for (let minute = 0; minute < 600; minute += 1) {
    used = campMinute(used);
    twin = campMinute(twin);
    assert.deepEqual(used.camp, twin.camp, `${minute}`);
    assert.deepEqual(used.team, twin.team, `${minute}`);
    const { current } = twin.camp.characters[1];
    if (current) done.add(`${current.action.kind} ${current.action.item}`);
  }
  // Precondition: each use ate, fed the campfire and made its own thing.
  assert.deepEqual([...done].sort(), [
    "craft firewood",
    "craft rope",
    "eat berry",
    "eat driedBerry",
    "feedCampfire firewood",
    "feedCampfire stick",
  ]);
});

test("a filled rule is, data for data, the rule written by hand", () => {
  // invariant: program-functions-as-rules
  const lying = { ...here("moss", 1), opposite: true };
  const held = withVariables(
    functionOf(1, [
      rule(thing(1, number(2, lying)), thing(1, gather("moss"))),
      rule(stock("rope", 2), WANDER),
    ]),
    "moss",
    ["hereBelow", 1],
  );
  const filled = (action) => {
    const program = programWithRules([rule(ALWAYS, action)]);
    const [{ rules }] = expandedProgram(program, [held]).groups;
    return rules.map(({ condition, action: own }) => [condition, own]);
  };
  const written = (resource, value) => [
    [{ kind: "hereBelow", resource, value, opposite: true }, gather(resource)],
    [{ kind: "itemBelow", item: "rope", value: 2 }, { kind: "wander" }],
  ];
  assert.deepEqual(
    filled({ use: 1, values: { 1: "herb", 2: 3 } }),
    written("herb", 3),
  );
  assert.deepEqual(filled({ use: 1 }), written("moss", 1), "no value held");
  // The counts of the rules are kept by their text, so the order of the keys counts too.
  assert.equal(
    JSON.stringify(filled({ use: 1, values: { 1: "herb", 2: 3 } })),
    JSON.stringify(written("herb", 3)),
  );
});

// Each rule holds the thing of variable 1, the last one that of variable 2.
const PICKY = withVariables(
  functionOf(1, [
    rule(ALWAYS, thing(1, { kind: "eat", item: "berry" })),
    rule(any(thing(1, here("berry", 1)), ALWAYS), WANDER),
    rule(ALWAYS, thing(1, { kind: "drop", item: "berry" })),
    rule(ALWAYS, thing(2, sense("berry"))),
  ]),
  "berry",
  "berry",
);
const inner = (id) => innerRuleId({ user: 1, inner: id });

/** A map run of a program with one use of `held` with `values` and „Eksploruj” under it. */
function sentWith(values, held = PICKY) {
  const program = programWithRules([
    rule(ALWAYS, { use: 1, values }),
    rule(ALWAYS, EXPLORE),
  ]);
  const game = gameWith(program, [held]);
  return send(game, { mapId: "forest", characterId: 1 }, 1000).state;
}

test("a thing that does not fit a rule costs that rule alone, with its reason", () => {
  // decision: D-1202 "Where the thing a use of a function holds does not fit a rule of the function, that rule alone is passed over in that use, with the reason „{rzecz} tu nie pasuje” (D-310), and the value stays until the player changes it."
  // decision: D-126 "So is, in one use alone, a rule of the function into which that use puts a thing that does not fit it (D-1202)."
  const reasons = (values) => {
    const { rules } = ruleSigns(sentWith(values)).judgement;
    return [1, 2, 3, 4].map((id) => rules[inner(id)].reason);
  };
  const stick = reasons({ 1: "stick", 2: "stick" });
  assert.equal(stick[0], "patyk tu nie pasuje");
  assert.ok(!stick.slice(1).some((reason) => reason?.includes("nie pasuje")));
  // „którykolwiek” does not save the rule: a part of it that holds is not enough.
  assert.deepEqual(reasons({ 1: "rope", 2: "stick" }).slice(0, 2), [
    "sznur tu nie pasuje",
    "sznur tu nie pasuje",
  ]);

  // „Wędruj” of the second rule acts under a thing that fits it, and is passed over under the other.
  const doing = (values) =>
    advanceMinutes(sentWith(values), 60).state.run.minutesByAction;
  assert.ok(doing({ 1: "stick", 2: "stick" }).wander > 0);
  assert.equal(doing({ 1: "rope", 2: "stick" }).wander, 0);
  assert.ok(doing({ 1: "rope", 2: "stick" }).sense > 0);
});

test("a use with a thing that does not fit gives the course of the program without that rule", () => {
  // invariant: program-functions-as-rules
  const eating = withVariables(
    functionOf(1, [
      rule(below("satietyBelow", 101), thing(1, { kind: "eat", item: "moss" })),
      rule(thing(1, stock("moss", 5)), thing(1, gather("moss"))),
      rule(thing(1, stock("moss", 5)), thing(1, walkTo("moss"))),
    ]),
    "moss",
  );
  const play = { mapId: "forest", seedMs: 1000, minutes: 200 };
  const program = programWithRules([
    rule(ALWAYS, { use: 1, values: { 1: "stick" } }),
    rule(ALWAYS, EXPLORE),
    rule(ALWAYS, WANDER),
  ]);
  const twin = programWithRules([
    rule(stock("stick", 5), gather("stick")),
    rule(stock("stick", 5), walkTo("stick")),
    rule(ALWAYS, EXPLORE),
    rule(ALWAYS, WANDER),
  ]);
  const named = twinNumbers({ "1/1": 9, "1/2": 1, "1/3": 2, 2: 3, 3: 4 });
  const used = course(gameWith(program, [eating]), { ...play, named });
  for (const minute of used)
    assert.deepEqual(
      minute.counts.pop(),
      [9, 0],
      "the rule passed over started",
    );
  assertSameCourse(used, course(gameWith(twin), play), "forest");
});

test("a thing the game no longer has costs only the rules it stands in", () => {
  // decision: D-547 "In that use only the rules of the function in which the thing stands are passed over, not the rule that uses the function."
  const state = sentWith({ 1: { gone: "Bukłak" }, 2: "stick" });
  const { rules } = ruleSigns(state).judgement;
  const gone = "nie działa w tej wersji: Bukłak";
  assert.deepEqual(
    [1, 2, 3].map((id) => rules[inner(id)]),
    [1, 2, 3].map(() => ({ bar: "blocked", reason: gone })),
  );
  assert.notEqual(rules[inner(4)].reason, gone);
  assert.ok(advanceMinutes(state, 60).state.run.minutesByAction.sense > 0);
});

test("a gone thing gives the reason of a rule before one that does not fit", () => {
  // decision: D-310 "A rule with an element that does not work in this version (D-547) in its action or anywhere in its condition names the reason „nie działa w tej wersji: {name}”, before every other reason of this decision."
  const both = withVariables(
    functionOf(1, [
      rule(thing(1, here("moss", 1)), thing(2, { kind: "eat", item: "berry" })),
    ]),
    "moss",
    "berry",
  );
  const values = { 1: "rope", 2: { gone: "Bukłak" } };
  const state = sentWith(values, both);
  const reason = "nie działa w tej wersji: Bukłak";
  assert.equal(ruleSigns(state).judgement.rules[inner(1)].reason, reason);
  assert.deepEqual(unfitRules(both, { use: 1, values }), [
    { ruleId: 1, reason },
  ]);
  const { copy } = state.run;
  const [mage] = state.team.characters;
  const { lines } = unusableRules(
    state.understanding,
    mage,
    expandedProgram(copy.program, copy.functions),
    "forest",
  );
  assert.deepEqual(
    lines.map((line) => line.reason),
    [reason],
  );
});

test("a thing that does not fit is no element gone from the game and enters no stored program", () => {
  const values = { 1: "rope", 2: "stick" };
  const program = programWithRules([rule(ALWAYS, { use: 1, values })]);
  const expanded = expandedProgram(program, [PICKY]);
  assert.deepEqual(goneParts(expanded), {
    actions: [],
    conditions: [],
    take: [],
    bring: [],
  });
  assert.equal(groupHoldsGone(expanded.groups[0]), false);

  const plain = plainProgram(program, [PICKY]);
  assert.deepEqual(
    plain.groups[0].rules.map(({ id, action }) => [id, action]),
    [
      [2, { kind: "drop", item: "rope" }],
      [3, sense("stick")],
    ],
  );
  assert.equal(plain.nextRuleId, 4);
  assert.deepEqual(checkStoredLoopProgram(plain), plain);
});

test("the rules a value does not fit stand from the top with their numbers and reasons", () => {
  const unfit = (values) => unfitRules(PICKY, { use: 1, values });
  assert.deepEqual(unfit({ 1: "berry", 2: "berry" }), []);
  assert.deepEqual(unfit({ 1: "rope", 2: "club" }), [
    { ruleId: 1, reason: "sznur tu nie pasuje" },
    { ruleId: 2, reason: "sznur tu nie pasuje" },
    { ruleId: 4, reason: "tłuk tu nie pasuje" },
  ]);
});

test("the things of a variable are those that fit every place it stands in", () => {
  // decision: D-1206 "For a thing the pick shows only the things the player has discovered that fit every place where the variable stands in the rules of the function, and every discovered thing where it stands in none; a value the use already holds stays, also where it does not fit."
  // decision: D-992 "Its variables (D-1200) take only the things and numbers that these take in a camp program."
  const fitting = (kind, ...rules) =>
    thingsFitting(functionOf(1, rules, kind), 1);
  const eating = rule(ALWAYS, thing(1, { kind: "eat", item: "berry" }));
  const gathering = rule(ALWAYS, thing(1, gather("berry")));
  const making = rule(ALWAYS, thing(1, craft("rope")));
  const anything = fitting("map", rule(ALWAYS, WANDER));
  assert.ok(["sword", "berry", "lantern"].every((id) => anything.includes(id)));
  assert.deepEqual(fitting("map", eating, gathering), ["berry", "mushroom"]);
  assert.deepEqual(
    fitting(
      "map",
      eating,
      rule(any(ALWAYS, thing(1, here("moss", 1))), WANDER),
    ),
    ["berry", "mushroom"],
  );
  assert.deepEqual(
    fitting("map", rule(ALWAYS, thing(1, { kind: "chip", resource: "ore" }))),
    ["ore"],
  );
  assert.ok(
    fitting("map", rule(ALWAYS, thing(1, walkTo("moss")))).includes("ore"),
  );
  // The camp has no furnace, at which the sword is made.
  assert.ok(fitting("map", making).includes("sword"));
  assert.ok(!fitting("camp", making).includes("sword"));
  assert.ok(fitting("camp", making).includes("rope"));
  assert.deepEqual(fitting("map", eating, making), ["driedBerry"]);
});

test("the places of a variable stand in reading order, at any depth of a condition", () => {
  const places = (id) =>
    variablePlaces(FIND.rules, id).map(({ ruleId, of }) => [ruleId, of]);
  assert.deepEqual(places(3), [
    [1, "condition"],
    [2, "condition"],
  ]);
  const amounts = variablePlaces(REWORK.rules, 3);
  assert.deepEqual(
    amounts.map(({ ruleId, of }) => [ruleId, of]),
    [
      [1, "condition"],
      [2, "condition"],
      [3, "condition"],
    ],
  );
  assert.deepEqual(
    variablePlaces(REWORK.rules, 2).map(({ ruleId, of }) => [ruleId, of]),
    [
      [4, "condition"],
      [4, "action"],
    ],
  );
});

test("a saved change of a function acts at the camp at the next choice", () => {
  // decision: D-164 "A function added to a program during a map run enters at the version saved at the moment it was added, and a saved change of a function takes effect as a saved change of a program does, touching no map run going on and no earning loop, and at the camp at once."
  const eat = (item) =>
    functionOf(3, [rule(ALWAYS, { kind: "eat", item })], "camp");
  const program = programWithRules([rule(ALWAYS, { use: 3 })]);
  const state = campGame(program, [eat("berry")], { driedBerry: 1, berry: 1 });

  const started = (game) => campMinute(game).camp.characters[1].current?.action;

  assert.deepEqual(started(state), { kind: "eat", item: "berry" });
  assert.deepEqual(started({ ...state, functions: [eat("driedBerry")] }), {
    kind: "eat",
    item: "driedBerry",
  });
});

test("a program with no use of a function comes back as the same object", () => {
  // invariant: program-functions-as-rules
  assert.equal(expandedProgram(TWIN, FUNCTIONS), TWIN);
  assert.equal(expandedProgram(TWIN, undefined), TWIN);
});

test("each rule of a function stands in the place of the use under both conditions", () => {
  // decision: D-1143 "„Rozwiń na reguły”, in the editing of a rule with a function on Programy and on the screen of a map run, puts in place of that one use plain program rules, one for each rule of the function, each with the condition of the old rule joined by „i” with its own, a „którykolwiek” condition going into the joint in a bracket and „Zawsze” left out only where it is a whole condition."
  const [cold, hungry, sticks] = [
    below("temperatureBelow", 36),
    below("satietyBelow", 30),
    stock("stick", 3),
  ];
  const gone = { gone: "Dawny warunek" };
  const cases = [
    ["one and one", cold, hungry, all(cold, hungry)],
    ["„Zawsze” of the use", ALWAYS, hungry, hungry],
    ["„Zawsze” of the function", cold, ALWAYS, cold],
    ["„Zawsze” of both", ALWAYS, ALWAYS, ALWAYS],
    [
      "„Zawsze” in a list",
      all(ALWAYS, cold),
      hungry,
      all(ALWAYS, cold, hungry),
    ],
    [
      "lists of „i”",
      all(cold, sticks),
      all(hungry, cold),
      all(cold, sticks, hungry, cold),
    ],
    [
      "a bracket of the use",
      any(cold, sticks),
      hungry,
      all(any(cold, sticks), hungry),
    ],
    [
      "a bracket of the function",
      cold,
      any(hungry, sticks),
      all(cold, any(hungry, sticks)),
    ],
    [
      "a bracket under „Zawsze”",
      ALWAYS,
      any(hungry, sticks),
      any(hungry, sticks),
    ],
    ["an element gone from the data", gone, hungry, all(gone, hungry)],
  ];
  for (const [name, using, own, joined] of cases) {
    const program = programWithRules([
      rule(ALWAYS, EXPLORE),
      rule(using, { use: 1 }),
      rule(ALWAYS, WANDER),
    ]);
    const functions = [functionOf(1, [rule(own, gather("stick"))])];

    const [{ rules }] = expandedProgram(program, functions).groups;

    assert.deepEqual(
      rules.map(({ condition, action }) => [condition, action]),
      [
        [ALWAYS, EXPLORE],
        [joined, gather("stick")],
        [ALWAYS, WANDER],
      ],
      name,
    );
  }
});

test("an empty function and one that is not there leave the rest of the program", () => {
  // decision: D-1140 "It may be empty."
  // decision: D-1148 "A function may be left empty, and a program then passes it over"
  const program = programWithRules([
    rule(ALWAYS, { use: 1 }),
    rule(ALWAYS, { use: 2 }),
    rule(ALWAYS, WANDER),
  ]);
  const [{ rules }] = expandedProgram(program, [functionOf(1, [])]).groups;
  assert.deepEqual(rules, [{ id: 3, condition: ALWAYS, action: WANDER }]);
});

test("the number of a rule inside a use meets no other and is read back", () => {
  const most = 2 ** 26 - 1;
  const pairs = [1, 2, 3, most - 1, most].flatMap((user) =>
    [1, 2, 3, most - 1, most].map((inner) => ({ user, inner })),
  );
  const ids = pairs.map(innerRuleId);
  assert.equal(new Set(ids).size, 25);
  assert.ok(ids.every((id) => Number.isSafeInteger(id) && id < 0));
  assert.deepEqual(ids.map(innerRuleOf), pairs);
  assert.equal(innerRuleOf(1), null);
});

test("the program check takes a use of a function of the program's kind, from its number and its values alone", () => {
  const program = programWithRules([rule(ALWAYS, { use: 4, more: 1 })]);
  for (const check of [
    () => checkProgram(program, null, null, "map", FUNCTIONS),
    () => checkStoredProgram(program, "map", FUNCTIONS),
  ])
    assert.deepEqual(check().groups[0].rules[0].action, { use: 4 });
  assert.deepEqual(
    checkProgram(CAMP_PROGRAM, null, null, "camp", [CAMP_EAT, CAMP_WORK]),
    CAMP_PROGRAM,
  );
});

test("the program check refuses a use of a function it cannot carry out", () => {
  // decision: D-1146 "Only programs of its kind use it"
  // decision: D-991 "A function has a kind as a program has (D-1146), and only programs of its kind use it."
  const using = (use, id = 1) => ({
    ...programWithRules([rule(ALWAYS, { use })]),
    groups: [
      {
        id: 1,
        name: "",
        condition: ALWAYS,
        rules: [{ id, condition: ALWAYS, action: { use } }],
      },
    ],
    nextRuleId: id + 1,
  });
  const high = { ...FETCH, nextRuleId: 2 ** 26 + 1 };
  high.rules = [{ ...FETCH.rules[0], id: 2 ** 26 }];
  const cases = [
    ["not there", using(5), "map", FUNCTIONS],
    ["none at all", using(4), "map", undefined],
    ["of a camp program", using(3), "map", [CAMP_EAT]],
    ["of a map program", using(4), "camp", FUNCTIONS],
    ...["4", null, undefined, 4.5, NaN, [4], { id: 4 }].map((use) => [
      `a value ${JSON.stringify(use)}`,
      using(use),
      "map",
      FUNCTIONS,
    ]),
    ["a using rule too high", using(4, 2 ** 26), "map", FUNCTIONS],
    ["a rule of the function too high", using(4), "map", [high]],
  ];
  // Precondition: the numbers just below the bound compose, so the bound alone refuses.
  assert.ok(checkProgram(using(4, 2 ** 26 - 1), null, null, "map", FUNCTIONS));
  for (const [name, program, kind, functions] of cases) {
    assert.throws(
      () => checkProgram(program, null, null, kind, functions),
      ProgramCheckError,
      name,
    );
    assert.throws(
      () => checkStoredProgram(program, kind, functions),
      ProgramCheckError,
      `stored: ${name}`,
    );
  }
});

test("the check of a function refuses a use in it and what its kind does not hold", () => {
  // decision: D-1140 "A function is a named, ordered list of plain program rules, shared by all characters as the programs are (D-164), with no condition of its own, no rule group in it and no use of another function."
  // decision: D-992 "A function of the kind „obóz” (D-1146) holds only these actions and conditions."
  const content = (...rules) => {
    const made = functionOf(1, rules);
    return { rules: made.rules, nextRuleId: made.nextRuleId };
  };
  const checks = [
    (value, kind) => checkFunctionContent(value, null, null, kind),
    checkStoredFunctionContent,
  ];
  const eating = content(
    rule(below("satietyBelow", 30), { kind: "eat", item: "berry" }),
  );
  const wandering = content(rule(ALWAYS, WANDER));
  const lying = content(
    rule(
      { kind: "hereBelow", resource: "stick", value: 1 },
      { kind: "eat", item: "berry" },
    ),
  );
  for (const check of checks) {
    for (const kind of ["map", "camp"]) {
      assert.deepEqual(check(eating, kind), eating);
      assert.deepEqual(check(content(), kind), content());
      for (const refused of [
        content(rule(ALWAYS, { use: 1 })),
        { ...eating, nextRuleId: 1 },
        { nextRuleId: 1 },
        null,
      ])
        assert.throws(() => check(refused, kind), ProgramCheckError);
    }
    for (const mapOnly of [wandering, lying]) {
      assert.deepEqual(check(mapOnly, "map"), mapOnly);
      assert.throws(() => check(mapOnly, "camp"), ProgramCheckError);
    }
  }
});

test("a map run keeps the functions it started with, and a restart takes them again", () => {
  // decision: D-164 "A map run and an earning loop take with the program the functions it uses"
  const program = programWithRules([rule(ALWAYS, { use: 4 })]);
  const wandering = functionOf(4, [rule(ALWAYS, WANDER)]);
  const unused = functionOf(9, [rule(ALWAYS, EXPLORE)]);
  const game = gameWith(program, [unused, wandering]);
  const sent = send(game, { mapId: "forest", characterId: 1 }, 1000).state;
  assert.deepEqual(sent.run.copy.functions, [wandering]);
  assert.deepEqual(sent.run.copy.baseFunctions, [wandering]);

  const changed = {
    ...sent,
    functions: [unused, functionOf(4, [rule(ALWAYS, EXPLORE)])],
  };
  const doing = (state) => advanceMinutes(state, 30).state.run.minutesByAction;

  assert.ok(doing(changed).wander > 0);
  assert.equal(doing(changed).explore, 0);
  const again = restart(changed).state;
  assert.deepEqual(again.run.copy, sent.run.copy);
  assert.ok(doing(again).wander > 0);
  const next = send(end(changed).state, { mapId: "forest", characterId: 1 }, 1);
  assert.ok(doing(next.state).explore > 0);
});

test("an edit of the copy keeps a use of its functions and takes no other", () => {
  const using = (use) => programWithRules([rule(ALWAYS, { use })]);
  const sent = send(
    gameWith(using(4), FUNCTIONS),
    { mapId: "forest", characterId: 1 },
    1000,
  ).state;
  const edited = programWithRules([
    rule(stock("stick", 1), { use: 4 }),
    rule(ALWAYS, WANDER),
  ]);
  const { copy } = setProgram(sent, edited).state.run;
  assert.deepEqual(copy.program, edited);
  assert.deepEqual(copy.functions, [FETCH]);
  assert.throws(() => setProgram(sent, using(99)), ProgramCheckError);
});

test("the copy of a program with no function holds no field of functions", () => {
  const game = gameWith(programWithRules([rule(ALWAYS, WANDER)]), FUNCTIONS);
  const { copy } = send(game, { mapId: "forest", characterId: 1 }, 1000).state
    .run;
  assert.ok(!("functions" in copy) && !("baseFunctions" in copy));
});

test("a rule of a function outside the repertoire, or of a thing the map lacks, is passed over alone", () => {
  // decision: D-126 "A program rule of a function is passed over in the same way and stays in the function."
  // The mage does not cook, and no stone lies on Las.
  const helper = functionOf(2, [
    rule(ALWAYS, { kind: "cookDish", item: "berrySoup" }),
    rule(ALWAYS, walkTo("stone")),
    rule(ALWAYS, WANDER),
  ]);
  const game = gameWith(
    programWithRules([rule(ALWAYS, { use: 2 }), rule(ALWAYS, EXPLORE)]),
    [helper],
  );
  const sent = send(game, { mapId: "forest", characterId: 1 }, 1000).state;
  const { ruleCounts, run } = advanceMinutes(sent, 60).state;
  assert.ok(run.minutesByAction.wander > 0);
  assert.equal(run.minutesByAction.explore, 0);
  assert.deepEqual(
    [1, 2].map((inner) => ruleCounts[innerRuleId({ user: 1, inner })]),
    [0, 0],
  );
});

test("the counts stand apart for each use, and stay beside the program after the end", () => {
  // decision: D-92 "Where the start of an action comes from a program rule of a function, the firing counts for that rule in the use through which the program took it."
  const program = programWithRules([
    rule(stock("stick", 1), { use: 4 }),
    rule(ALWAYS, { use: 4 }),
  ]);
  const gathering = functionOf(4, [
    rule(ALWAYS, gather("stick")),
    rule(ALWAYS, walkTo("stick")),
    rule(ALWAYS, EXPLORE),
  ]);
  const sent = send(
    gameWith(program, [gathering]),
    { mapId: "forest", characterId: 1 },
    1000,
  ).state;
  const { state } = advanceMinutes(sent, 200);
  const [first, second] = [1, 2].map(
    (user) => state.ruleCounts[innerRuleId({ user, inner: 1 })],
  );
  assert.equal(first, 1);
  assert.ok(second > 0);
  assert.equal(Object.keys(state.ruleCounts).length, 6);

  const ended = end(state).state;
  assert.deepEqual(ended.ruleCounts, state.ruleCounts);

  // The condition of the first use changes, so its counts alone start anew.
  const edited = structuredClone(program);
  edited.groups[0].rules[0].condition = stock("stick", 2);
  const { ruleCounts } = setProgram(ended, edited).state;
  assert.equal(ruleCounts[innerRuleId({ user: 1, inner: 1 })], 0);
  assert.equal(ruleCounts[innerRuleId({ user: 2, inner: 1 })], second);
});

test("the first chill reads the rules of a function and keeps their counts", () => {
  const understanding = completeUnderstanding({
    actions: ["explore", "wander"],
    conditions: ["always"],
  });
  const knowsCold = (state) =>
    state.understanding.conditions.includes("temperatureBelow");
  const chilled = (action) => {
    const program = programWithRules([rule(ALWAYS, { use: 2 })]);
    const game = gameWith(program, [functionOf(2, [rule(ALWAYS, action)])], {
      ...newKnowingGame(),
      understanding,
    });
    let { state } = send(game, { mapId: "forest", characterId: 1 }, 1000);
    for (let minute = 0; minute < 400 && !knowsCold(state); minute += 1)
      ({ state } = advanceMinutes(state, 1));
    assert.ok(knowsCold(state), "precondition");
    return state;
  };
  const inner = innerRuleId({ user: 1, inner: 1 });

  const wandered = chilled(WANDER);
  assert.equal(wandered.run.copy.program.groups[0].rules.length, 2);
  assert.ok(wandered.ruleCounts[inner] > 0);
  assert.equal(chilled(EXPLORE).run.copy.program.groups[0].rules.length, 1);
});

test("a waiting loop is told of what a function of a camp program makes", () => {
  // decision: D-1141 "Whatever the game reads from the program rules of a program, it reads from the rules of the functions the program uses too, such as a judging, the sentences of the card that sends a character on the rules it will not carry out and the things an earning loop waits for."
  const making = functionOf(
    6,
    [rule(ALWAYS, { kind: "craft", item: "rope" })],
    "camp",
  );
  const state = campGame(
    programWithRules([rule(ALWAYS, { use: 6 })]),
    [making],
    {},
    "craftsman",
  );
  const program = {
    ...programWithRules([]),
    tripPlan: {
      take: [{ item: "rope", count: 1 }],
      bring: [],
      waitForAll: true,
    },
  };
  const waiting = { mapId: "forest", seed: 1, sinceMs: 0 };
  const looped = { ...state, loops: { 1: { run: null, waiting, program } } };
  assert.deepEqual(
    waitedThings(looped, 1).map(({ item, makers }) => [item, makers.length]),
    [["rope", 1]],
  );
});

test("a program is expanded without a change of what it is given", () => {
  for (const [given, held] of [
    [GROUPED, FUNCTIONS],
    [VARIED, [REWORK, FIND, BLOW]],
  ]) {
    const program = frozen(structuredClone(given));
    const functions = frozen(structuredClone(held));
    expandedProgram(program, functions);
    assert.deepEqual([program, functions], [given, held]);
  }
});
