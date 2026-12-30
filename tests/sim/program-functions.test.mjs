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
  checkFunctionContent,
  checkProgram,
  checkStoredFunctionContent,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  expandedProgram,
  innerRuleId,
  innerRuleOf,
} from "../../dist/browser/sim/program-functions.js";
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

test("the program check takes a use of a function of the program's kind, from its number alone", () => {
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
  const program = frozen(structuredClone(GROUPED));
  const functions = frozen(structuredClone(FUNCTIONS));
  expandedProgram(program, functions);
  assert.deepEqual([program, functions], [GROUPED, FUNCTIONS]);
});
