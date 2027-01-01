// The targets of the verbs that take an item: which items they take, how the program check refuses
// any other value, and how the repertoire holds an action with such a target, shown on „Wytwórz” and
// „Opatrz”; and for „Zjedz”, „Zasil” and „Zapal” their targets, their price and the piece their end
// uses. Expectations come from D-443 (the targets a verb takes follow from the properties of the
// items in the game's data, and „Nakarm” takes what those fed list too), D-363 and D-63 (the price
// of a verb is read from its target), D-126 (a rule whose target lies outside the repertoire is
// passed over), D-120 and D-193 (an action no character skill grows is open to every character and
// adds no practice) and D-289 (a thing on no map is no target of the actions that go to a thing of a
// map) in foundations/decisions.md; every expected value is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  itemTargets,
  resourceTargets,
  takesItem,
} from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { FED_GROUPS } from "../../dist/browser/sim/data/fed-people.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { practiced } from "../../dist/browser/sim/skills.js";
import {
  actionInRepertoire,
  outsideReason,
  programInRepertoire,
  repertoireOf,
  ruleInRepertoire,
} from "../../dist/browser/sim/understanding.js";

// The reach of a test that holds one knowledge: the repertoire, what the Understanding knows and what the archetype teaches alike.
function sameReach(repertoire) {
  return { repertoire, known: repertoire, taught: repertoire, suppressed: [] };
}
import {
  programFromRules,
  programRules,
  ruleActivity,
} from "./program-fixture.mjs";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const VERBS = ["craft", "tend"];
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const rule = (condition, action) => ({ condition, action });

/** The words and the revealing event every row laid on the data in these tests holds. */
const WORDS = {
  plural: { few: "x", many: "y" },
  icon: "bandage",
  revealedBy: { kind: "gathered", item: "moss" },
};
const RECIPE = { uses: [{ item: "moss", count: 1 }], minutes: 5 };
/** A second item with a recipe and a healing property: one the data of the game never hold. */
const SPLINT = {
  ...WORDS,
  name: "szyna",
  recipe: RECIPE,
  healing: { health: 10 },
};
/** An item with a recipe and no healing property, and one with a healing property and no recipe. */
const BOARD = { ...WORDS, name: "deska", recipe: RECIPE };
const SALVE = { ...WORDS, name: "maść", healing: { health: 10 } };

/** Runs `body` with the rows laid on the built `ITEMS`, and takes them off again after it. */
function withItems(rows, body) {
  for (const id of Object.keys(rows))
    assert.ok(
      !Object.hasOwn(ITEMS, id),
      `precondition: ${id} is no item of the data`,
    );
  Object.assign(ITEMS, rows);
  try {
    return body();
  } finally {
    for (const id of Object.keys(rows)) delete ITEMS[id];
  }
}

/** A game state with a character, outside a map run. */
function outside() {
  return createCharacter(withEdgeSolved(newGame()), "Ala").state;
}

/** The same game with the character sent to Las, so that a map run holds the program. */
function inRun() {
  return send(
    { ...outside(), understanding: fullUnderstanding() },
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

const WHERES = [
  ["outside a map run", outside],
  ["during a map run", inRun],
];

/** The program `setProgram` holds after taking `program` in. */
function held(state, program) {
  const after = setProgram(state, program).state;
  return after.run ? after.run.copy.program : after.programs[0].program;
}

/** Whether a refusal's message must name the value: a text with something in it or a number. */
const namedInRefusal = (value) =>
  (typeof value === "string" && value !== "") || typeof value === "number";

test("the targets follow the data: the bandage is a target of both verbs and moss of neither", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  for (const verb of VERBS) {
    assert.equal(takesItem(verb), true, verb);
    const targets = itemTargets(verb);
    assert.ok(targets.includes("bandage"), `${verb} takes the bandage`);
    for (const resource of ["moss", "stick", "berry", "fiber"])
      assert.ok(!targets.includes(resource), `${verb} takes no ${resource}`);
  }
});

// Catches „Nakarm” that offers a thing fewer or more, or in another order.
test("„Nakarm” takes the food of a character and what those fed list, in the order of the data", () => {
  // decision: D-1091 "The data of those fed say what they eat and how much satiety a portion of each thing gives them"
  assert.deepEqual(itemTargets("feed"), [
    "berry",
    "driedBerry",
    "mushroom",
    "berrySoup",
    "mossBrew",
    "mushroomsWithBerries",
    "stew",
    "pemmican",
    "herbBroth",
    "meat",
    "driedMeat",
  ]);
});

// Catches a second place that says what those fed eat, so that a thing on a list alone is not offered.
test("a thing put on the list of a group of those fed becomes a target of „Nakarm” with no other change", () => {
  // decision: D-1091 "The data of those fed say what they eat and how much satiety a portion of each thing gives them"
  // decision: D-443 "A thing on such a list needs no property on its row to be a target of „Nakarm”."
  const { eats } = FED_GROUPS.lynxes;
  assert.ok(!itemTargets("feed").includes("stick"), "precondition");
  eats.stick = 5;
  try {
    assert.equal(itemTargets("feed")[0], "stick");
    assert.ok(!itemTargets("eat").includes("stick"));
  } finally {
    delete eats.stick;
  }
});

test("a kind that takes no item has no target", () => {
  // decision: D-443 "An action on the campfire keeps a kind of its own, since the campfire is no item of the data, and so does an action with no target, such as „Eksploruj” and „Kopnij”."
  for (const kind of [
    "explore",
    "walkTo",
    "gather",
    "patrol",
    "craftCampfire",
    "lightCampfire",
    "kick",
  ]) {
    assert.equal(takesItem(kind), false, kind);
    assert.deepEqual(itemTargets(kind), [], kind);
  }
});

test("a second item with a recipe and a healing property becomes a target of both verbs with no change of code, and never stands in the game's data", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const before = Object.keys(ITEMS);
  assert.ok(
    !before.includes("splint"),
    "precondition: the data hold no splint",
  );
  const bandageOnly = {
    craft: itemTargets("craft"),
    tend: itemTargets("tend"),
  };
  withItems({ splint: SPLINT }, () => {
    for (const verb of VERBS) {
      assert.deepEqual(
        itemTargets(verb),
        [...bandageOnly[verb], "splint"],
        `${verb}: the item joins the targets in the data's order`,
      );
      assert.ok(!itemTargets(verb).includes("moss"), `${verb} takes no moss`);
    }
    for (const [where, state] of WHERES) {
      for (const verb of VERBS) {
        const action = { kind: verb, item: "splint" };
        assert.deepEqual(
          programRules(held(state(), programFromRules(rule(ALWAYS, action))))[0]
            .action,
          action,
          `${verb} on the new item is taken in ${where}`,
        );
      }
    }
    const understanding = fullUnderstanding();
    const repertoire = repertoireOf(
      { ...understanding, items: [...understanding.items, "splint"] },
      [],
    );
    for (const verb of VERBS)
      assert.equal(
        actionInRepertoire(repertoire, { kind: verb, item: "splint" }),
        true,
        `${verb} on the new item lies in a repertoire that holds the item`,
      );
  });
  assert.deepEqual(Object.keys(ITEMS), before, "the data are as they were");
  for (const verb of VERBS)
    assert.deepEqual(itemTargets(verb), bandageOnly[verb], verb);
  for (const [where, state] of WHERES) {
    for (const verb of VERBS)
      assert.throws(
        () =>
          setProgram(
            state(),
            programFromRules(rule(ALWAYS, { kind: verb, item: "splint" })),
          ),
        ProgramCheckError,
        `${verb} on the item that is gone is refused ${where}`,
      );
  }
});

test("an item with a recipe alone is a target of „Wytwórz” only, and one with a healing property alone of „Opatrz” only", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  withItems({ board: BOARD, salve: SALVE }, () => {
    assert.ok(itemTargets("craft").includes("board"));
    assert.ok(!itemTargets("craft").includes("salve"));
    assert.ok(itemTargets("tend").includes("salve"));
    assert.ok(!itemTargets("tend").includes("board"));
    for (const [where, state] of WHERES) {
      for (const [verb, item] of [
        ["craft", "salve"],
        ["tend", "board"],
      ])
        assert.throws(
          () =>
            setProgram(
              state(),
              programFromRules(rule(ALWAYS, { kind: verb, item })),
            ),
          ProgramCheckError,
          `${verb} on ${item} is refused ${where}`,
        );
    }
  });
});

test("the check takes either verb with the bandage and builds the action from its kind and its item alone", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  for (const [where, state] of WHERES) {
    for (const verb of VERBS) {
      const offered = rule(ALWAYS, {
        kind: verb,
        item: "bandage",
        at: { q: 1, r: 1 },
        count: 3,
      });
      assert.deepEqual(
        programRules(held(state(), programFromRules(offered)))[0].action,
        { kind: verb, item: "bandage" },
        `${verb} ${where}`,
      );
    }
  }
});

test("the check refuses either verb with a target the data do not give it, and names the value", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const refused = [
    "moss",
    "stick",
    "berry",
    "fiber",
    "unobtainium",
    "Bandage",
    "bandage ",
    "",
    "toString",
    "constructor",
    "__proto__",
    "hasOwnProperty",
    "0",
    0,
    1,
    null,
    true,
    ["bandage"],
    { toString: 1, valueOf: 1 },
    undefined,
  ];
  for (const [where, state] of WHERES) {
    const game = state();
    for (const verb of VERBS) {
      for (const item of refused) {
        const action =
          item === undefined ? { kind: verb } : { kind: verb, item };
        assert.throws(
          () => setProgram(game, programFromRules(rule(ALWAYS, action))),
          (error) =>
            error instanceof ProgramCheckError &&
            (!namedInRefusal(item) || error.message.includes(String(item))),
          `${verb} with ${JSON.stringify(item)} ${where}`,
        );
      }
    }
  }
});

test("the check refuses a verb with a target in a rule among valid rules and leaves the program the game held", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  for (const [where, state] of WHERES) {
    const game = state();
    const before = held(game, programFromRules(rule(ALWAYS, EXPLORE)));
    const bad = programFromRules(
      rule(ALWAYS, EXPLORE),
      rule(ALWAYS, { kind: "tend", item: "moss" }),
      rule(ALWAYS, EXPLORE),
    );
    assert.throws(() => setProgram(game, bad), ProgramCheckError, where);
    assert.deepEqual(
      held(game, programFromRules(rule(ALWAYS, EXPLORE))),
      before,
      where,
    );
  }
});

test("the bandage is never accepted as the resource of „Idź”, „Zbierz”, „Obchód” or „Tu leży”, in a map run or outside one", () => {
  // decision: D-289 "A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży” or „Wyczuj”, in a map run or outside one."
  for (const map of Object.values(MAPS))
    assert.ok(
      !map.resources.some((resource) => resource.id === "bandage"),
      "precondition: no map lays the bandage",
    );
  const bandage = (kind) => ({ kind, resource: "bandage" });
  const offers = {
    Idź: programFromRules(rule(ALWAYS, bandage("walkTo"))),
    Zbierz: programFromRules(rule(ALWAYS, bandage("gather"))),
    Obchód: programFromRules(rule(ALWAYS, bandage("patrol"))),
    "Tu leży on a rule": programFromRules(
      rule({ ...bandage("hereBelow"), value: 3 }, EXPLORE),
    ),
    "Tu leży on a group": {
      ...programFromRules(),
      groups: [
        {
          id: 1,
          name: "Grupa",
          condition: { ...bandage("hereBelow"), value: 3 },
          rules: [],
        },
      ],
    },
  };
  for (const [where, state] of WHERES) {
    const game = state();
    for (const [label, program] of Object.entries(offers))
      assert.throws(
        () => setProgram(game, program),
        ProgramCheckError,
        `${label} ${where}`,
      );
    // The control: the same place of the item names the bandage, so the refusal is no blanket one.
    const stock = programFromRules(
      rule({ kind: "itemBelow", item: "bandage", value: 3 }, EXPLORE),
    );
    assert.deepEqual(held(game, stock), stock, `Zapas poniżej ${where}`);
  }
});

/**
 * A repertoire of a character whose predispositions hold the skills of these tests, the tree of
 * tending among them (D-120), of an Understanding that holds `items` and every action.
 */
function repertoireWith(items) {
  return repertoireOf({ ...fullUnderstanding(), items }, [
    "exploration",
    "smallItemGathering",
    "campfireCrafting",
    "eating",
    "flameSpell",
    "tending",
  ]);
}

test("an action with an item target lies in the repertoire where its kind and its item lie there", () => {
  // decision: D-126 "The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule, as over a program rule whose action cannot be carried out in that game minute, and the program rule stays in the program."
  const items = fullUnderstanding().items;
  const known = repertoireWith(items);
  const withoutBandage = repertoireWith(items.filter((id) => id !== "bandage"));
  const withoutVerbs = {
    ...known,
    actions: known.actions.filter((kind) => !VERBS.includes(kind)),
  };
  for (const verb of VERBS) {
    const action = { kind: verb, item: "bandage" };
    assert.equal(actionInRepertoire(known, action), true, `${verb} known`);
    assert.equal(
      actionInRepertoire(withoutBandage, action),
      false,
      `${verb}, its item unknown`,
    );
    assert.equal(
      actionInRepertoire(withoutVerbs, action),
      false,
      `${verb}, its kind unknown`,
    );
    assert.equal(
      ruleInRepertoire(withoutBandage, { id: 1, condition: ALWAYS, action }),
      false,
    );
  }
});

test("the reason of a rule whose item target lies outside the repertoire names the item by its row", () => {
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name, such as „tu nie leży mech”, „brakuje 4 × patyk”, „brakuje 1 × jagoda” and „brak energii natury: 7 z 10”, and the reason of a rule outside the repertoire is „gałąź niewykupiona”, as of a greyed cell of the rule panel, or „jeszcze nieodkryte: {name}”"
  const items = fullUnderstanding().items;
  const withoutBandage = repertoireWith(items.filter((id) => id !== "bandage"));
  for (const verb of VERBS)
    assert.equal(
      outsideReason(sameReach(withoutBandage), {
        id: 1,
        condition: ALWAYS,
        action: { kind: verb, item: "bandage" },
      }),
      "jeszcze nieodkryte: opatrunek",
      verb,
    );
  withItems({ splint: SPLINT }, () => {
    const known = repertoireWith(items);
    for (const verb of VERBS)
      assert.equal(
        outsideReason(sameReach(known), {
          id: 1,
          condition: ALWAYS,
          action: { kind: verb, item: "splint" },
        }),
        "jeszcze nieodkryte: szyna",
        `${verb}: the name stands in the row of the item`,
      );
  });
});

test("both verb pairs with the bandage are grown by the tree of tending: open only where it is a predisposition, and each adds one practice to it", () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect"
  const understanding = fullUnderstanding();
  const none = repertoireOf(understanding, []);
  const tending = repertoireOf(understanding, ["tending"]);
  for (const verb of VERBS) {
    assert.equal(
      none.actions.includes(verb),
      false,
      `${verb} is closed with no predisposition`,
    );
    assert.equal(
      actionInRepertoire(none, { kind: verb, item: "bandage" }),
      false,
      `${verb} with no predisposition`,
    );
    assert.equal(
      actionInRepertoire(tending, { kind: verb, item: "bandage" }),
      true,
      verb,
    );
    assert.deepEqual(
      practiced({ exploration: 4 }, verb, "bandage"),
      { exploration: 4, tending: 1 },
      `${verb} adds one practice of tending`,
    );
  }
});

/** A skill laid in the data that grows „Wytwórz” with the splint alone: a second skill of the verb. */
const PROBE = {
  name: "Probe",
  grownBy: [{ action: "craft", item: "splint" }],
  thresholds: [1],
};

/** Runs `body` with the rows laid on the built `ITEMS` and the skill probe on `SKILLS`, and takes them off again. */
function withProbe(rows, body) {
  assert.ok(!Object.hasOwn(SKILLS, "probe"), "precondition: no skill probe");
  SKILLS.probe = PROBE;
  try {
    return withItems(rows, body);
  } finally {
    delete SKILLS.probe;
  }
}

/** The predispositions of the mage of the data less the tree of tending, which grows „Wytwórz — Opatrunek”. */
const WITHOUT_TENDING = ARCHETYPES.elementalMage.predispositions.filter(
  (skill) => skill !== "tending",
);

const CRAFT_BANDAGE = { kind: "craft", item: "bandage" };

// Each case keeps the kind „Wytwórz” open through a second item with a recipe, laid in the data,
// for a character whose predispositions lack the tree of tending.
const SECOND_RECIPE = [
  {
    name: "an item with a recipe that no skill grows",
    lay: (body) => withItems({ board: BOARD }, body),
    other: "board",
    predispositions: WITHOUT_TENDING,
  },
  {
    name: "an item with a recipe grown by another skill among the predispositions",
    lay: (body) => withProbe({ splint: SPLINT }, body),
    other: "splint",
    predispositions: [...WITHOUT_TENDING, "probe"],
  },
];

for (const { name, lay, other, predispositions } of SECOND_RECIPE) {
  test(`with ${name}, „Wytwórz — Opatrunek” lies outside the repertoire of a character without the tree of tending, and „Wytwórz” with the other item inside it`, () => {
    // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
    // decision: D-126 "The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule"
    // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name, such as „tu nie leży mech”, „brakuje 4 × patyk”, „brakuje 1 × jagoda” and „brak energii natury: 7 z 10”, and the reason of a rule outside the repertoire is „gałąź niewykupiona”, as of a greyed cell of the rule panel, or „jeszcze nieodkryte: {name}”"
    lay(() => {
      const repertoire = repertoireOf(fullUnderstanding(), predispositions);
      const craftOther = { kind: "craft", item: other };
      assert.ok(
        repertoire.actions.includes("craft"),
        "precondition: the kind „Wytwórz” stays open through the other item",
      );
      assert.equal(actionInRepertoire(repertoire, CRAFT_BANDAGE), false);
      assert.equal(actionInRepertoire(repertoire, craftOther), true);
      const program = programFromRules(
        rule(ALWAYS, CRAFT_BANDAGE),
        rule(ALWAYS, craftOther),
      );
      assert.deepEqual(
        programRules(programInRepertoire(program, repertoire)).map(
          (each) => each.id,
        ),
        [2],
        "the rule with the bandage is passed over, the other kept",
      );
      const [bandageRule, otherRule] = programRules(program);
      // The bandage is held by the Understanding, and the mage teaches it through the tree of tending, so
      // the reason names the mage, not „jeszcze nieodkryte” (D-310).
      assert.equal(
        outsideReason(sameReach(repertoire), bandageRule),
        "robi to mag",
      );
      assert.equal(outsideReason(sameReach(repertoire), otherRule), null);
    });
  });
}

test("with the tree of tending and without the skill of a second recipe item, „Wytwórz — Opatrunek” lies inside the repertoire and „Wytwórz” with the other item outside it", () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype"
  withProbe({ splint: SPLINT }, () => {
    const repertoire = repertoireOf(fullUnderstanding(), [
      ...WITHOUT_TENDING,
      "tending",
    ]);
    assert.equal(actionInRepertoire(repertoire, CRAFT_BANDAGE), true);
    assert.equal(
      actionInRepertoire(repertoire, { kind: "craft", item: "splint" }),
      false,
    );
  });
});

/** The pieces of one making of the bandage, as the data hold them (D-82): the chest and the trip plan carry them. */
const BANDAGE_USES = ITEMS.bandage.recipe.uses;
const BANDAGE_PIECES = Object.fromEntries(
  BANDAGE_USES.map(({ item, count }) => [item, count]),
);

/** A game sent to Las with the pieces of one making of the bandage in the backpack and `rules` as the program. */
function sentWithMoss(understanding, ...rules) {
  const created = createCharacter(
    { ...withEdgeSolved(newGame()), understanding },
    "Ala",
  ).state;
  const state = {
    ...created,
    team: { ...created.team, chest: { pieces: { ...BANDAGE_PIECES } } },
  };
  const program = {
    ...programFromRules(...rules),
    tripPlan: { take: BANDAGE_USES.map((use) => ({ ...use })), bring: [] },
  };
  return send(
    setProgram(state, program).state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

test("a rule whose item target lies outside the repertoire is passed over, and the program keeps it", () => {
  // decision: D-126 "The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule, as over a program rule whose action cannot be carried out in that game minute, and the program rule stays in the program."
  const craft = rule(ALWAYS, { kind: "craft", item: "bandage" });
  const full = fullUnderstanding();
  const known = sentWithMoss(full, craft, rule(ALWAYS, EXPLORE));
  assert.deepEqual(
    Object.fromEntries(
      Object.keys(BANDAGE_PIECES).map((item) => [
        item,
        known.run.character.backpack[item],
      ]),
    ),
    BANDAGE_PIECES,
    "precondition: the pieces are carried",
  );
  assert.equal(
    known.run.current.activity.ruleId,
    1,
    "the item known: the character carries out the first rule",
  );
  const passed = sentWithMoss(
    { ...full, items: full.items.filter((id) => id !== "bandage") },
    craft,
    rule(ALWAYS, EXPLORE),
  );
  assert.equal(passed.run.current.activity.ruleId, 2);
  assert.deepEqual(passed.run.copy.program, {
    ...programFromRules(craft, rule(ALWAYS, EXPLORE)),
    tripPlan: { take: BANDAGE_USES, bring: [] },
  });
  assert.deepEqual(passed.ruleCounts, { 1: 0, 2: 1 });
  const reduced = programInRepertoire(
    passed.run.copy.program,
    repertoireWith(full.items.filter((id) => id !== "bandage")),
  );
  assert.deepEqual(
    programRules(reduced).map((each) => each.id),
    [2],
  );
});

/** A second food, fuel and thing to light, each with that one property: none the data of the game hold. */
const MEAL = { ...WORDS, name: "strawa", food: { satiety: 40 } };
const LOG = { ...WORDS, name: "kłoda", fuel: { burnMinutes: 45 } };
const WICK = {
  ...WORDS,
  name: "knot",
  lightable: { burnMinutes: 9, warmth: 0.15 },
};
const USES = { probeMeal: MEAL, probeLog: LOG, probeWick: WICK };

/** Each of the three verbs, the item laid for it and items of the data that lack its property. */
const USE_VERBS = [
  { verb: "eat", laid: "probeMeal", held: "berry", others: ["stick", "moss"] },
  {
    verb: "feedCampfire",
    laid: "probeLog",
    held: "stick",
    others: ["berry", "moss"],
  },
  {
    verb: "lightItem",
    laid: "probeWick",
    held: "stick",
    others: ["berry", "moss"],
  },
];

test("the targets of „Zjedz”, „Zasil” and „Zapal” follow the food, fuel and lightable properties of the data, an item laid with one of them becoming a target of that verb alone", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  // decision: D-63 "A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk: the actions „Zapal — ognisko” and „Zapal — {rzecz}”, whose targets are the things to light of the game's data"
  for (const { verb, held, others } of USE_VERBS) {
    assert.equal(takesItem(verb), true, verb);
    assert.ok(itemTargets(verb).includes(held), `${verb} takes the ${held}`);
    for (const other of others)
      assert.ok(
        !itemTargets(verb).includes(other),
        `${verb} takes no ${other}`,
      );
  }
  withItems(USES, () => {
    for (const { verb, laid } of USE_VERBS)
      assert.deepEqual(
        itemTargets(verb).filter((id) => Object.hasOwn(USES, id)),
        [laid],
        verb,
      );
  });
});

test("the check takes „Zjedz”, „Zasil” and „Zapal” with a target of its property, built from kind and item alone, and refuses each with another item or none", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const checked = (action) =>
    checkProgram(programFromRules(rule(ALWAYS, action)), null);
  withItems(USES, () => {
    for (const { verb, laid, held, others } of USE_VERBS) {
      for (const item of [held, laid])
        assert.deepEqual(
          programRules(checked({ kind: verb, item, count: 3 }))[0].action,
          { kind: verb, item },
          `${verb} with ${item}`,
        );
      const lacking = Object.keys(USES).filter((id) => id !== laid);
      for (const item of [...others, ...lacking, "unobtainium", "toString"])
        assert.throws(
          () => checked({ kind: verb, item }),
          (error) =>
            error instanceof ProgramCheckError && error.message.includes(item),
          `${verb} with ${item}`,
        );
      assert.throws(() => checked({ kind: verb }), ProgramCheckError, verb);
    }
  });
});

test("„Zjedz”, „Zasil” and „Zapal” cost one piece of their target, „Zapal” 10 nature energy with it, and the verb with no target nothing", () => {
  // decision: D-363 "So are „Zjedz”, „Zasil” and „Zapal” with an item as the target, the price of each target being one piece of it, with the nature energy for „Zapal”"
  withItems(USES, () => {
    for (const [verb, item, natureEnergy] of [
      ["eat", "probeMeal", 0],
      ["feedCampfire", "probeLog", 0],
      ["lightItem", "probeWick", 10],
    ]) {
      assert.deepEqual(
        actionPrice(verb, {}, item),
        { pieces: [{ item, count: 1 }], natureEnergy },
        verb,
      );
      assert.deepEqual(
        actionPrice(verb, {}),
        { pieces: [], natureEnergy: 0 },
        `${verb} with no target`,
      );
    }
  });
});

// Catches a price read from any item given, so that a caller prices an action the check of a program
// refuses: „Zjedz” with the moss costing a piece of moss, or „Zapal” with it costing nature energy.
test("a verb with a target given an item it does not take is priced as the bare verb, with no piece and no nature energy", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  for (const verb of ["eat", "feedCampfire", "lightItem", "tend", "pressure"])
    assert.deepEqual(
      actionPrice(verb, {}, "moss"),
      { pieces: [], natureEnergy: 0 },
      verb,
    );
});

/**
 * The map run of Las after the game minute in which `action` ends: the backpack holds `pieces` and
 * nothing else, a campfire with 30 minutes left stands on the character's tile, and the body stands
 * at a satiety of 50, which falls to 49.4 in the minute and gives no nature energy back from 50.
 */
function ended(action, pieces) {
  const { run } = newMapRun(MAPS.forest, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  });
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  const before = {
    ...run,
    character: { ...run.character, backpack: { ...empty, ...pieces } },
    body: { temperature: 36, satiety: 50, health: 100 },
    natureEnergy: 50,
    campfires: [{ at: { ...run.character.at }, minutesLeft: 30 }],
    current: {
      activity: ruleActivity(action),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  const after = stepMinute(before, MAPS.forest, programFromRules()).run;
  return {
    backpack: Object.fromEntries(
      Object.keys(pieces).map((id) => [id, after.character.backpack[id]]),
    ),
    satiety: after.body.satiety,
    campfire: after.campfires[0].minutesLeft,
    burning: after.burningItems.map(({ item, minutesLeft }) => ({
      item,
      minutesLeft,
    })),
    natureEnergy: after.natureEnergy,
  };
}

/** What the minute leaves where nothing but the world and the body acts in it. */
const UNTOUCHED = {
  satiety: 49.4,
  campfire: 29,
  burning: [],
  natureEnergy: 50,
};

/** The berry and the stick, which stand first in the data among the food, the fuel and the things to light. */
const CARRIED = { berry: 2, stick: 2 };

test("the end of „Zjedz”, „Zasil” and „Zapal” uses one piece of its target, though another thing of the same use is carried", () => {
  // decision: D-63 "A mage lights a campfire and a thing to light, such as a stick, with the spell Płomyk: the actions „Zapal — ognisko” and „Zapal — {rzecz}”, whose targets are the things to light of the game's data, ordinary actions of the character carried out outside combat, whose price is the pieces they use, the sticks of a campfire or the piece of the target, and nature energy"
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place"
  // decision: D-363 "So are „Zjedz”, „Zasil” and „Zapal” with an item as the target, the price of each target being one piece of it, with the nature energy for „Zapal”"
  withItems(USES, () => {
    assert.deepEqual(
      ended({ kind: "eat", item: "probeMeal" }, { ...CARRIED, probeMeal: 2 }),
      {
        ...UNTOUCHED,
        backpack: { ...CARRIED, probeMeal: 1 },
        satiety: 89.4,
      },
    );
    assert.deepEqual(
      ended(
        { kind: "feedCampfire", item: "probeLog" },
        { ...CARRIED, probeLog: 1 },
      ),
      { ...UNTOUCHED, backpack: { ...CARRIED, probeLog: 0 }, campfire: 74 },
    );
    assert.deepEqual(
      ended(
        { kind: "lightItem", item: "probeWick" },
        { ...CARRIED, probeWick: 1 },
      ),
      {
        ...UNTOUCHED,
        backpack: { ...CARRIED, probeWick: 0 },
        burning: [{ item: "probeWick", minutesLeft: 9 }],
        natureEnergy: 40,
      },
    );
  });
});

test("„Zjedz”, „Zasil” and „Zapal” whose target is no longer in the backpack at their end take and give nothing, though another thing of the same use is carried", () => {
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes"
  withItems(USES, () => {
    for (const { verb, laid } of USE_VERBS)
      assert.deepEqual(
        ended({ kind: verb, item: laid }, { ...CARRIED, [laid]: 0 }),
        { ...UNTOUCHED, backpack: { ...CARRIED, [laid]: 0 } },
        verb,
      );
  });
});

/** Runs `body` with the rows laid on the built `ACTIONS`, and takes them off again after it. */
function withActions(rows, body) {
  for (const id of Object.keys(rows))
    assert.ok(
      !Object.hasOwn(ACTIONS, id),
      `precondition: ${id} is no action of the data`,
    );
  Object.assign(ACTIONS, rows);
  try {
    return body();
  } finally {
    for (const id of Object.keys(rows)) delete ACTIONS[id];
  }
}

test("an action whose row keeps its item targets to the items kept piece by piece takes the weapons kept in pieces and no weapon counted by number", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  withActions(
    {
      probeCut: { itemTargets: { property: "weapon", keptPieceByPiece: true } },
    },
    () => {
      // The weapons of the data kept in pieces, in the data's order: the club, the stone knife, the spear, the fang knife and the sword.
      assert.deepEqual(itemTargets("probeCut"), [
        "club",
        "stoneKnife",
        "spear",
        "fangKnife",
        "sword",
      ]);
      assert.equal(
        itemTargets("probeCut").includes("stick"),
        false,
        "the stick is counted by number",
      );
    },
  );
});

test("an action whose row takes its resource targets only as food takes the berry and the mushroom of the maps and no stick, and one without the mark takes the stick", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  withActions(
    {
      probeEat: { resourceTargets: { food: true } },
      probeTake: { resourceTargets: {} },
    },
    () => {
      assert.deepEqual(resourceTargets("probeEat"), ["berry", "mushroom"]);
      assert.ok(
        resourceTargets("probeTake").includes("stick"),
        "the stick lies on the maps and takes no food mark",
      );
    },
  );
  assert.deepEqual(
    resourceTargets("explore"),
    [],
    "an action that takes no resource has none",
  );
});

/** Runs `body` with each table's rows laid on the built table, and takes them off again after it. */
function withLayers(layers, body) {
  for (const [table, rows] of layers)
    for (const id of Object.keys(rows))
      assert.ok(
        !Object.hasOwn(table, id),
        `precondition: ${id} is no row of the data`,
      );
  for (const [table, rows] of layers) Object.assign(table, rows);
  try {
    return body();
  } finally {
    for (const [table, rows] of layers)
      for (const id of Object.keys(rows)) delete table[id];
  }
}

/** A weapon kept piece by piece, and a food on a map of its own: neither the game's data hold. */
const KNUCKLE = {
  ...WORDS,
  name: "kość",
  weapon: { damage: 8, blows: 10 },
  keeping: "piece-by-piece",
};
const NUT = { ...WORDS, name: "orzech", food: { satiety: 20 } };
const NUT_RESOURCE = {
  name: "orzech",
  gender: "masculine",
  accusative: "orzecha",
  instrumental: "orzechem",
  plural: { few: "orzechy", many: "orzechów" },
  icon: "mushroom",
  description: "Orzech z krzaka.",
};
const GROVE = { resources: [{ id: "probeNut", density: 1, stock: 3 }] };

test("a weapon kept piece by piece laid over the data becomes a target of „Rzuć”, and a weapon counted by number does not", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  // decision: D-774 "„Rzuć — {broń}”, an action of combat that the bought branch „Rzut bronią” opens, throws a weapon kept piece by piece, the club, the stone knife, the fang knife or the spear, and never the stick, which is counted in pieces"
  assert.deepEqual(itemTargets("throwWeapon"), [
    "club",
    "stoneKnife",
    "spear",
    "fangKnife",
    "sword",
  ]);
  withLayers([[ITEMS, { probeKnuckle: KNUCKLE }]], () => {
    assert.deepEqual(itemTargets("throwWeapon"), [
      "club",
      "stoneKnife",
      "spear",
      "fangKnife",
      "sword",
      "probeKnuckle",
    ]);
    assert.equal(
      itemTargets("throwWeapon").includes("stick"),
      false,
      "the stick is counted in pieces",
    );
    const checked = (action) =>
      checkProgram(programFromRules(rule(ALWAYS, action)), null);
    assert.deepEqual(
      programRules(checked({ kind: "throwWeapon", item: "probeKnuckle" }))[0]
        .action,
      { kind: "throwWeapon", item: "probeKnuckle" },
    );
    for (const item of ["stick", "berry", "probeNut", "unobtainium"])
      assert.throws(
        () => checked({ kind: "throwWeapon", item }),
        (error) =>
          error instanceof ProgramCheckError && error.message.includes(item),
        `throwWeapon with ${item}`,
      );
  });
  assert.deepEqual(itemTargets("throwWeapon"), [
    "club",
    "stoneKnife",
    "spear",
    "fangKnife",
    "sword",
  ]);
});

test("a food laid on a map of its own becomes a target of „Przywołaj” after the berry and the mushroom, and a thing that is no food does not", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  // decision: D-775 "„Przywołaj — {jedzenie}”, a spell outside combat that the bought branch „Przywołanie” opens, brings into the backpack one piece of a food that lies on the map, the berry or the mushroom, and never a stick, a stone or another thing that is no food"
  assert.deepEqual(resourceTargets("summon"), ["berry", "mushroom"]);
  withLayers(
    [
      [ITEMS, { probeNut: NUT }],
      [RESOURCES, { probeNut: NUT_RESOURCE }],
      [MAPS, { probeGrove: GROVE }],
    ],
    () => {
      assert.deepEqual(resourceTargets("summon"), [
        "berry",
        "mushroom",
        "probeNut",
      ]);
      const checked = (action) =>
        checkProgram(programFromRules(rule(ALWAYS, action)), null);
      assert.deepEqual(
        programRules(checked({ kind: "summon", resource: "probeNut" }))[0]
          .action,
        { kind: "summon", resource: "probeNut" },
      );
      for (const resource of ["stick", "stone", "probeKnuckle", "unobtainium"])
        assert.throws(
          () => checked({ kind: "summon", resource }),
          (error) =>
            error instanceof ProgramCheckError &&
            error.message.includes(resource),
          `summon with ${resource}`,
        );
    },
  );
  assert.deepEqual(resourceTargets("summon"), ["berry", "mushroom"]);
});
