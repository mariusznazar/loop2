// The program rules a character will not carry out on a map (D-1020), counted before the entry: which rules
// count, the reason of each beside the one its map run gives, the part of a rule a line names, a line that
// repeats, a rule group, and the lightings that stand in for one another. The words of a line are
// tests/view/unusable-rules-card.test.mjs's.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { unusableRules } from "../../dist/browser/sim/unusable-rules.js";
import { frozen } from "./frozen.mjs";
import { withLaidMap } from "./laid-map.mjs";
import {
  all,
  always,
  any,
  craft,
  explore,
  flintFire,
  gather,
  itemBelow,
  lightFire,
  lightItem,
  REFERENCE_PROGRAMS,
  spark,
  temperatureBelow,
  wrap,
} from "./reference-programs.mjs";
import { completedByAll, fullUnderstanding } from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_000_000;
const MAGE = "elementalMage";
const CRAFTSMAN = "craftsman";
const COOK = "cook";
const lanternFire = { kind: "lanternCampfire" };
const flintItem = { kind: "flintItem", item: "stick" };
const patrol = { kind: "patrol", resource: "stick" };
const GONE_ACTION = { gone: "Rzuć kamieniem" };
const GONE_CONDITION = { gone: "Pora dnia" };
// A condition and an action of a branch, which a new character has not bought: „Czujność” and „Obchód”.
const vigilance = { kind: "attackPossibleWithin", value: 40 };
const NOT_BOUGHT = "gałąź niewykupiona";
const SUPPRESSED = "wygaszone na tej mapie";
const MAGE_DOES = "robi to mag";

/** A program of the rule groups given as `[name, condition, ...rules]`, a rule as `[condition, action]`. */
function programOf(...groups) {
  let id = 0;
  return frozen({
    tripPlan: { take: [], bring: [] },
    groups: groups.map(([name, condition, ...rules], index) => ({
      id: index + 1,
      name,
      condition,
      rules: rules.map(([when, action]) => ({
        id: (id += 1),
        condition: when,
        action,
      })),
    })),
    nextGroupId: groups.length + 1,
    nextRuleId: 1000,
  });
}

/** A program of one rule group under „Zawsze” holding `rules`. */
const rulesOf = (...rules) => programOf(["Grupa 1", always, ...rules]);

/** The rules a new character of `archetype` will not carry out, on Las unless said otherwise. */
const unusableOf = (
  archetypeId,
  program,
  { understanding = fullUnderstanding(), mapId = "forest", skills = {} } = {},
) =>
  unusableRules(
    frozen(understanding),
    frozen({ archetypeId, skills }),
    program,
    mapId,
  );

/** The one line about a rule „Zawsze → `action`” of a program that holds `others` too. */
function lineOf(archetypeId, action, options, ...others) {
  const found = unusableOf(
    archetypeId,
    rulesOf([always, action], ...others.map((other) => [always, other])),
    options,
  );
  return found.lines[0];
}

const LASTING =
  /^(nie działa w tej wersji: |jeszcze nieodkryte: |robi to |gałąź niewykupiona$|wygaszone na tej mapie$)/;

/** The reasons the map run of `archetypeId` on `mapId` shows at each rule of `program` as it starts, those that last alone. */
function reasonsInRun(archetypeId, program, mapId, understanding) {
  let state = {
    ...newGame(),
    understanding,
    solvedMaps: Object.keys(MAPS),
  };
  // Laid straight into the list: an edit refuses a gone part, which only a carried save brings.
  state.programs = [{ ...state.programs[0], program }];
  state = createCharacter(state, "Ala", archetypeId).state;
  const sent = send(state, { mapId, characterId: 1 }, REAL_MS).state;
  const { rules } = ruleSigns(sent).judgement;
  return program.groups[0].rules.map(({ id }) => {
    const { reason } = rules[id];
    return reason !== null && LASTING.test(reason) ? reason : null;
  });
}

// Breaks: a card that judges by another set of skills, map or Understanding than the map run, or that names a lack
// that passes; the rules are the actions of every
// reference program, for each archetype, each judged alone.
test("the reason of each rule is the one the map run of the same character, program and map gives, and no other rule counts", () => {
  // decision: D-1020 "The reason stands in the same words, and by the same order of causes, as at the rule in the map run (D-310)"
  const seen = new Set();
  const actions = new Map();
  for (const { groups } of Object.values(REFERENCE_PROGRAMS))
    for (const { rules } of groups)
      for (const { action } of rules)
        actions.set(JSON.stringify(action), [always, action]);
  const rules = [
    ...actions.values(),
    [any(always, vigilance), patrol],
    [vigilance, explore],
    [GONE_CONDITION, spark],
    [always, GONE_ACTION],
  ];
  const program = rulesOf(...rules);
  const full = fullUnderstanding();
  const few = { ...full, actions: ["explore", "spark"], items: ["stick"] };
  for (const [understanding, mapId] of [
    [full, "forest"],
    [full, "deadZone"],
    [few, "forest"],
  ])
    for (const archetypeId of Object.keys(ARCHETYPES)) {
      const options = { understanding, mapId };
      const inRun = reasonsInRun(archetypeId, program, mapId, understanding);
      const found = unusableOf(archetypeId, program, options);
      assert.equal(found.total, rules.length);
      assert.equal(found.count, inRun.filter((each) => each !== null).length);
      rules.forEach((rule, index) => {
        const alone = unusableOf(archetypeId, rulesOf(rule), options);
        assert.equal(
          alone === null ? null : alone.lines[0].reason,
          inRun[index],
          `${archetypeId} on ${mapId}: ${JSON.stringify(rule)}`,
        );
        if (inRun[index] !== null) seen.add(inRun[index].split(":")[0]);
      });
    }
  assert.deepEqual([...seen].sort(), [
    NOT_BOUGHT,
    "jeszcze nieodkryte",
    "nie działa w tej wersji",
    "robi to kucharz",
    MAGE_DOES,
    "robi to rzemieślnik",
    SUPPRESSED,
  ]);
});

// Breaks: a line for a rule that only waits, as for a stick, nature energy or its condition.
test("A lack that can pass adds nothing: a program the character can carry out gives null", () => {
  // decision: D-1020 "A lack that can pass — of an item, of energy, or a condition that does not hold — adds nothing"
  const program = rulesOf(
    [always, lightFire],
    [temperatureBelow(1), wrap],
    [itemBelow("stick", 0), gather("stick")],
  );
  assert.equal(unusableOf(MAGE, program), null);
  assert.equal(unusableOf(MAGE, programOf(["Grupa 1", always])), null);
});

test("the lines stand in the order of the program, an action with the same target and reason once, and the count counts every rule", () => {
  const found = unusableOf(
    CRAFTSMAN,
    rulesOf(
      [always, wrap],
      [always, explore],
      [temperatureBelow(36), spark],
      [temperatureBelow(35), wrap],
    ),
  );
  assert.deepEqual(found, {
    count: 3,
    total: 4,
    lines: [
      { of: "action", action: wrap, reason: MAGE_DOES, substitutes: [] },
      { of: "action", action: spark, reason: MAGE_DOES, substitutes: [] },
    ],
  });
});

// Breaks: a line that names the action where its condition is what the character lacks, that quotes a whole condition of
// several for its one part, or that names the condition where the action lacks the same.
test("a line names the action or the part of the condition its reason concerns, and the action where both have the reason", () => {
  // decision: D-1020 "Each line names what its reason concerns: the action with its target, or, of a condition of several, the part the character cannot use"
  const part = vigilance;
  const joined = all(always, any(temperatureBelow(36), part));
  const lineOfRule = (condition, action) => {
    const { lines } = unusableOf(MAGE, rulesOf([condition, action]));
    assert.equal(lines.length, 1);
    const [{ of, action: named, condition: cause, reason }] = lines;
    return [of, named ?? cause, reason];
  };
  assert.deepEqual(lineOfRule(joined, explore), [
    "condition",
    part,
    NOT_BOUGHT,
  ]);
  assert.deepEqual(lineOfRule(joined, patrol), ["action", patrol, NOT_BOUGHT]);
  assert.deepEqual(lineOfRule(joined, craft("spear")), [
    "action",
    craft("spear"),
    "robi to rzemieślnik",
  ]);
  assert.deepEqual(lineOfRule(any(always, GONE_CONDITION), patrol), [
    "condition",
    GONE_CONDITION,
    "nie działa w tej wersji: Pora dnia",
  ]);
  assert.deepEqual(lineOfRule(always, GONE_ACTION), [
    "action",
    GONE_ACTION,
    "nie działa w tej wersji: Rzuć kamieniem",
  ]);
});

// Breaks: a reason taken from the first part as the row reads, whatever its cause, and one of two gone parts taken from the
// action.
test("of several causes the first in their order is given, wherever it stands, and of two gone parts the condition's", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  // decision: D-310 "Where it holds several, the first in reading order, the condition before the action, gives the name."
  const understanding = {
    ...fullUnderstanding(),
    items: fullUnderstanding().items.filter((item) => item !== "moss"),
  };
  const undiscovered = itemBelow("moss", 1);
  const reasonOf = (condition, action) =>
    unusableOf(MAGE, rulesOf([condition, action]), { understanding }).lines.map(
      ({ of, reason }) => [of, reason],
    );
  assert.deepEqual(reasonOf(all(vigilance, undiscovered), explore), [
    ["condition", "jeszcze nieodkryte: mech"],
  ]);
  assert.deepEqual(reasonOf(any(undiscovered, GONE_CONDITION), explore), [
    ["condition", "nie działa w tej wersji: Pora dnia"],
  ]);
  assert.deepEqual(reasonOf(GONE_CONDITION, GONE_ACTION), [
    ["condition", "nie działa w tej wersji: Pora dnia"],
  ]);
});

// Breaks: a rule group outside the skills whose rules each get a line, or do not count.
test("a rule group whose condition the character cannot use has one line, and all its rules count", () => {
  // decision: D-1020 "A rule group whose condition the character cannot use has one line, and each of its rules counts"
  const found = unusableOf(
    CRAFTSMAN,
    programOf(
      ["Walka", vigilance, [always, explore], [always, wrap]],
      ["Pusta", vigilance],
      ["Reszta", always, [always, explore]],
    ),
  );
  assert.deepEqual(found, {
    count: 2,
    total: 3,
    lines: [{ of: "group", name: "Walka", reason: NOT_BOUGHT }],
  });
});

// Breaks: two rule groups the player gave one name, whose equal lines stand twice.
test("two rule groups with the same name and reason have one line, and the rules of both count", () => {
  // decision: D-1020 "The lines stand in the order of the program, a line that repeats another once, while the sentence counts every rule."
  const found = unusableOf(
    MAGE,
    programOf(
      ["Walka", vigilance, [always, explore]],
      ["Walka", vigilance, [always, explore]],
      ["Obrona", vigilance, [always, explore]],
    ),
  );
  assert.deepEqual(found, {
    count: 3,
    total: 3,
    lines: [
      { of: "group", name: "Walka", reason: NOT_BOUGHT },
      { of: "group", name: "Obrona", reason: NOT_BOUGHT },
    ],
  });
});

const BY_FLINT = (action) => ({ action, needs: "flint" });
const BY_LANTERN = { action: lanternFire, needs: "lantern" };
const BY_SPELL = (action) => ({ action, needs: null });

// The table of the lightings: each rule with each archetype that does not do it, and what stands in for it.
const LIGHTINGS = [
  [lightFire, CRAFTSMAN, [BY_FLINT(flintFire), BY_LANTERN]],
  [lightFire, COOK, [BY_LANTERN]],
  [lightItem, CRAFTSMAN, [BY_FLINT(flintItem)]],
  [lightItem, COOK, []],
  [flintFire, MAGE, [BY_SPELL(lightFire)]],
  [flintFire, COOK, [BY_LANTERN]],
  [flintItem, MAGE, [BY_SPELL(lightItem)]],
  [flintItem, COOK, []],
  [lanternFire, MAGE, [BY_SPELL(lightFire)]],
];

test("a lighting another archetype does stands with the lightings the character does, in the order of the data, and no other action has one", () => {
  // decision: D-1020 "A lighting of a campfire or of an item that another archetype does stands with the lightings the character does in its place"
  for (const [action, archetype, expected] of LIGHTINGS)
    assert.deepEqual(
      lineOf(archetype, action).substitutes,
      expected,
      `${action.kind} of ${archetype}`,
    );
  assert.deepEqual(lineOf(CRAFTSMAN, wrap).substitutes, []);
  assert.deepEqual(lineOf(MAGE, craft("spear")).substitutes, []);
});

test("a lighting stands in also where the player has not discovered it, and only for the reason „robi to …”", () => {
  const understanding = {
    ...newUnderstanding(),
    actions: ["explore", "lightCampfire"],
  };
  assert.deepEqual(lineOf(CRAFTSMAN, lightFire, { understanding }), {
    of: "action",
    action: lightFire,
    reason: MAGE_DOES,
    substitutes: [BY_FLINT(flintFire), BY_LANTERN],
  });
  const undiscovered = lineOf(CRAFTSMAN, lightFire, {
    understanding: newUnderstanding(),
  });
  assert.match(undiscovered.reason, /^jeszcze nieodkryte: /);
  assert.deepEqual(undiscovered.substitutes, []);
});

// Breaks: advice to add what the program already does, or none where the rule it holds cannot be carried out or lights
// another thing.
test("no lighting stands in where the program holds a rule with one the character can carry out", () => {
  // decision: D-1020 "No such lighting stands where the program already holds a rule with one of them that the character can carry out"
  assert.deepEqual(
    lineOf(CRAFTSMAN, lightFire, {}, lanternFire).substitutes,
    [],
  );
  assert.deepEqual(lineOf(CRAFTSMAN, lightItem, {}, flintItem).substitutes, []);
  assert.deepEqual(lineOf(CRAFTSMAN, lightItem, {}, flintFire).substitutes, [
    BY_FLINT(flintItem),
  ]);
  // In a rule group the character cannot use the rule is not carried out.
  const inWalka = unusableOf(
    COOK,
    programOf(
      ["Grupa 1", always, [always, lightFire]],
      ["Walka", vigilance, [always, lanternFire]],
    ),
  );
  assert.deepEqual(inWalka.lines[0].substitutes, [BY_LANTERN]);
});

test("a lighting whose item the map does not let in, or that the map suppresses, does not stand in", () => {
  // decision: D-1020 "No such lighting stands where the program already holds a rule with one of them that the character can carry out, and one the map suppresses or whose item cannot be brought in does not stand"
  const lair = { mapId: "forestLair" };
  assert.deepEqual(lineOf(CRAFTSMAN, lightFire, lair).substitutes, []);
  assert.deepEqual(lineOf(MAGE, flintFire, lair).substitutes, [
    BY_SPELL(lightFire),
  ]);
  withLaidMap("forest", { keepsOut: ["flint"] }, () =>
    assert.deepEqual(lineOf(CRAFTSMAN, lightFire).substitutes, [BY_LANTERN]),
  );
  withLaidMap("forest", { keepsOut: ["lantern"] }, () =>
    assert.deepEqual(lineOf(COOK, lightFire), {
      of: "action",
      action: lightFire,
      reason: MAGE_DOES,
      substitutes: [],
    }),
  );
  // Martwa strefa suppresses the spells, so the mage lights nothing there.
  assert.deepEqual(lineOf(MAGE, flintFire, { mapId: "deadZone" }), {
    of: "action",
    action: flintFire,
    reason: "robi to rzemieślnik",
    substitutes: [],
  });
});

test("a program with rules the character will not carry out enters a map, is judged and runs in a loop", () => {
  const program = rulesOf(
    [always, lightFire],
    [always, wrap],
    [always, explore],
  );
  let state = {
    ...newGame(),
    understanding: fullUnderstanding(),
    solvedMaps: ["forestEdge", "forest"],
  };
  state = setProgram(state, structuredClone(program)).state;
  state = completedByAll(createCharacter(state, "Ala", CRAFTSMAN).state);
  assert.equal(unusableOf(CRAFTSMAN, program).count, 2);
  const ids = { mapId: "forest", characterId: 1 };
  assert.notEqual(send(state, ids, REAL_MS).state.run, null);
  assert.notEqual(startLoop(state, ids, REAL_MS).state.loops[1], undefined);
  assert.equal(
    judgeOnSeeds(state, { ...ids, programId: state.programs[0].id }).results
      .length,
    12,
  );
});
