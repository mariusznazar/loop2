// The edits of the variables of a function (D-1200): what of the rules may be chosen, the choice and its
// taking back, the names, the deletion and the exchange of a plain thing or number for a variable.
import assert from "node:assert/strict";
import { test } from "node:test";
import { checkFunctionContent } from "../../dist/browser/sim/program-check.js";
import {
  choiceRefusal,
  groupContent,
  placesToChoose,
  variableDeleteRefusal,
  variableName,
  variablesAt,
  withChoiceTakenBack,
  withoutVariable,
  withPlainAt,
  withVariableAt,
  withVariableChosen,
  withVariableRenamed,
} from "../../dist/browser/sim/variable-edits.js";
import {
  all,
  ALWAYS,
  any,
  below,
  EXPLORE,
  functionOf,
  rule,
} from "./function-fixture.mjs";
import { frozen } from "./frozen.mjs";

const stock = (item, value) => ({ kind: "itemBelow", item, value });
const here = (resource, value) => ({ kind: "hereBelow", resource, value });
const eat = (item) => ({ kind: "eat", item });
const gather = (resource) => ({ kind: "gather", resource });
const drop = (item) => ({ kind: "drop", item });
const thing = (id, part) => ({ ...part, thingVariable: id });
const number = (id, part) => ({ ...part, numberVariable: id });
const thingVariable = (id, name, initial) => ({
  id,
  name,
  kind: "thing",
  initial,
});
const numberVariable = (id, name, condition, initial) => ({
  id,
  name,
  kind: "number",
  condition,
  initial,
});
const spot = (ruleId, at, of = "thing") => ({ ruleId, at, of });

/** The content of a function with `rules`, and with `variables` numbered below 10 where given. */
function content(rules, variables) {
  const { nextRuleId } = functionOf(1, "", rules);
  return frozen({
    rules,
    nextRuleId,
    ...(variables && { variables, nextVariableId: 10 }),
  });
}

/** `held`, once the check of a function has taken it as it stands. */
function taken(held, kind = "map") {
  assert.deepEqual(checkFunctionContent(held, null, held, kind), held);
  return held;
}

const BERRIES = content([
  rule(1, stock("berry", 3), gather("berry")),
  rule(2, all(here("berry", 3), any(stock("berry", 3), stock("stick", 3))), {
    kind: "explore",
  }),
  rule(3, { ...stock("berry", 3), opposite: true }, eat("berry")),
  rule(4, stock("berry", 2), drop("stick")),
]);

test("what may be chosen is each thing and number of the rules that stands plainly", () => {
  // decision: D-1200 "No spell, whole action, condition or slot of gear is a variable, and neither are the campfire, the furnace and those fed that the name of an action holds, such as „Zapal — ognisko”."
  // decision: D-1207 "What is already a variable of a finished function stands under its name and cannot be clicked, and a thing or a number that stands plainly makes a variable of its own, also where it equals the value of another."
  const held = content(
    [
      rule(1, { kind: "emptyPlace", place: "head" }, { kind: "lightCampfire" }),
      rule(2, below("satietyBelow", 30), { kind: "walkToWanderers" }),
      rule(3, { gone: "Dawny warunek" }, { gone: "Dawna czynność" }),
      rule(4, all(ALWAYS, any(thing(1, stock("berry", 3)), ALWAYS)), {
        kind: "spark",
      }),
      rule(5, number(2, stock("berry", 3)), thing(1, eat("berry"))),
      rule(6, ALWAYS, gather("berry")),
    ],
    [thingVariable(1, "a", "berry"), numberVariable(2, "b", "itemBelow", 3)],
  );
  assert.deepEqual(placesToChoose(held), [
    spot(2, [], "number"),
    spot(4, [1, 0], "number"),
    spot(5, []),
    spot(6, "action"),
  ]);
  assert.equal(choiceRefusal(held), null);
  const bare = content([rule(1, ALWAYS, EXPLORE)]);
  assert.equal(choiceRefusal(bare), "nothing");
  assert.throws(() => withVariableChosen(held, spot(1, "action")));
  assert.throws(() => withVariableChosen(held, spot(4, [1, 0])));
});

test("a chosen thing becomes the variable everywhere it stands plainly", () => {
  // decision: D-1207 "A chosen thing becomes the variable everywhere in the rules, and a chosen number wherever it stands in a condition of the same kind, about the same thing and with the same value."
  for (const at of [spot(1, "action"), spot(2, [1, 0])]) {
    const chosen = taken(withVariableChosen(BERRIES, at));
    assert.deepEqual(chosen, {
      rules: [
        rule(1, thing(1, stock("berry", 3)), thing(1, gather("berry"))),
        rule(
          2,
          all(
            thing(1, here("berry", 3)),
            any(thing(1, stock("berry", 3)), stock("stick", 3)),
          ),
          EXPLORE,
        ),
        rule(
          3,
          thing(1, { ...stock("berry", 3), opposite: true }),
          thing(1, eat("berry")),
        ),
        rule(4, thing(1, stock("berry", 2)), drop("stick")),
      ],
      nextRuleId: 5,
      variables: [thingVariable(1, "rzecz", "berry")],
      nextVariableId: 2,
    });
  }
});

test("a chosen number becomes the variable in the conditions of its kind, thing and value alone", () => {
  const chosen = taken(withVariableChosen(BERRIES, spot(1, [], "number")));
  assert.deepEqual(chosen.variables, [
    numberVariable(1, "liczba", "itemBelow", 3),
  ]);
  assert.deepEqual(
    chosen.rules.map(({ condition }) => condition),
    [
      number(1, stock("berry", 3)),
      all(
        here("berry", 3),
        any(number(1, stock("berry", 3)), stock("stick", 3)),
      ),
      number(1, { ...stock("berry", 3), opposite: true }),
      stock("berry", 2),
    ],
  );
});

test("two conditions with a variable for a thing are about one thing where it is one variable", () => {
  // The thing under a mark is the same in all four, so it tells nothing.
  const held = content(
    [
      rule(1, thing(1, stock("berry", 3)), EXPLORE),
      rule(2, thing(1, stock("berry", 3)), EXPLORE),
      rule(3, thing(2, stock("berry", 3)), EXPLORE),
      rule(4, stock("berry", 3), EXPLORE),
    ],
    [thingVariable(1, "a", "berry"), thingVariable(2, "b", "berry")],
  );
  const marks = (at) =>
    withVariableChosen(held, at).rules.map(
      ({ condition }) => condition.numberVariable,
    );
  const none = undefined;
  assert.deepEqual(marks(spot(1, [], "number")), [10, 10, none, none]);
  assert.deepEqual(marks(spot(4, [], "number")), [none, none, none, 10]);
});

test("two conditions with one variable are about one thing, whatever thing stands under each mark", () => {
  const held = content(
    [
      rule(1, thing(1, stock("berry", 3)), EXPLORE),
      rule(2, thing(1, stock("moss", 3)), EXPLORE),
    ],
    [thingVariable(1, "a", "berry")],
  );
  const { rules } = withVariableChosen(held, spot(1, [], "number"));
  assert.deepEqual(
    rules.map(({ condition }) => condition.numberVariable),
    [10, 10],
  );
});

test("a thing equal to the value of a variable makes a variable of its own", () => {
  const held = content(
    [rule(1, ALWAYS, thing(1, eat("berry"))), rule(2, ALWAYS, gather("berry"))],
    [thingVariable(1, "rzecz", "berry")],
  );
  const chosen = taken(withVariableChosen(held, spot(2, "action")));
  assert.deepEqual(chosen.variables, [
    thingVariable(1, "rzecz", "berry"),
    thingVariable(10, "rzecz (2)", "berry"),
  ]);
  assert.deepEqual(
    chosen.rules.map(({ action }) => action.thingVariable),
    [1, 10],
  );
  assert.throws(() => withVariableChosen(chosen, spot(1, "action")));
});

test("the eleventh variable is refused", () => {
  // decision: D-1207 "At ten variables no other place can be chosen, and a sentence says why."
  const rules = Array.from({ length: 11 }, (_, at) =>
    rule(at + 1, below("satietyBelow", at + 1), EXPLORE),
  );
  let held = content(rules);
  for (let at = 1; at <= 10; at += 1) {
    assert.equal(choiceRefusal(held), null);
    held = withVariableChosen(held, spot(at, [], "number"));
  }
  assert.equal(taken(held).variables.length, 10);
  assert.equal(choiceRefusal(held), "tooMany");
  assert.throws(() => withVariableChosen(held, spot(11, [], "number")));
});

test("a choice taken back leaves the other choices, and the last one the content it began on", () => {
  const first = withVariableChosen(BERRIES, spot(1, "action"));
  const both = withVariableChosen(first, spot(1, [], "number"));
  assert.deepEqual(withChoiceTakenBack(both, 2, BERRIES), {
    ...first,
    nextVariableId: 3,
  });
  const numbered = taken(withChoiceTakenBack(both, 1, BERRIES));
  assert.deepEqual(numbered.rules[0], {
    ...BERRIES.rules[0],
    condition: number(2, stock("berry", 3)),
  });
  assert.deepEqual(withChoiceTakenBack(numbered, 2, BERRIES), BERRIES);
  const twoThings = withVariableChosen(first, spot(4, "action"));
  const sticks = taken(withChoiceTakenBack(twoThings, 1, BERRIES));
  assert.deepEqual(sticks.rules[0], BERRIES.rules[0]);
  assert.deepEqual(sticks.rules[3], {
    ...BERRIES.rules[3],
    action: thing(2, drop("stick")),
  });

  const finished = content(
    [rule(1, thing(1, stock("berry", 3)), gather("stick"))],
    [thingVariable(1, "a", "berry")],
  );
  const added = withVariableChosen(finished, spot(1, "action"));
  assert.deepEqual(withChoiceTakenBack(added, 10, finished), finished);
  assert.throws(() => withChoiceTakenBack(added, 1, finished));
});

test("the name suggested is the first free one, and a typed one is trimmed, not empty and not taken", () => {
  // decision: D-1200 "The game suggests „rzecz” or „liczba”, with the first free „(n)” where the name is taken, and the player may change it."
  const held = content(
    [rule(1, stock("berry", 3), gather("stick"))],
    [thingVariable(1, "RZECZ", "moss"), thingVariable(2, "rzecz (2)", "moss")],
  );
  const chosen = withVariableChosen(held, spot(1, "action"));
  assert.equal(chosen.variables[2].name, "rzecz (3)");
  const numbered = withVariableChosen(held, spot(1, [], "number"));
  assert.equal(numbered.variables[2].name, "liczba");

  assert.deepEqual(variableName(held, 1, "  Rzecz (2) "), {
    ok: false,
    reason: "taken",
  });
  assert.deepEqual(variableName(held, 1, "   "), {
    ok: false,
    reason: "empty",
  });
  const renamed = taken(withVariableRenamed(held, 1, "  rzecz "));
  assert.deepEqual(renamed, {
    ...held,
    variables: [{ ...held.variables[0], name: "rzecz" }, held.variables[1]],
  });
  assert.throws(() => withVariableRenamed(held, 1, "rzecz (2)"));
  assert.throws(() => withVariableRenamed(held, 7, "inna"));
});

test("a variable a rule holds is not deleted, and the number of a deleted one is not given again", () => {
  // decision: D-1204 "A variable is deleted only where no rule of the function holds it; otherwise „Usuń” stands off, with a sentence why."
  const held = content(
    [rule(1, any(ALWAYS, number(2, stock("berry", 3))), gather("stick"))],
    [thingVariable(1, "a", "moss"), numberVariable(2, "b", "itemBelow", 3)],
  );
  assert.equal(variableDeleteRefusal(held, 2), "used");
  assert.throws(() => withoutVariable(held, 2));
  assert.equal(variableDeleteRefusal(held, 1), null);
  const left = taken(withoutVariable(held, 1));
  assert.deepEqual(left, { ...held, variables: [held.variables[1]] });
  assert.equal(withVariableChosen(left, spot(1, "action")).variables[1].id, 10);
  assert.throws(() => withoutVariable(left, 1));
});

test("a place takes the things, or the numbers of its kind of condition, that something can fill", () => {
  // decision: D-1203 "A variable that no thing would then fit in all the rules that hold it stands greyed with „żadna rzecz nie pasuje do wszystkich reguł z tą zmienną”."
  // decision: D-1205 "A variable that is a number belongs to one kind of condition, such as „Zapas”, and has the unit, the range and the step of that kind (D-376); it stands in no condition of another kind."
  const held = {
    kind: "map",
    ...content(
      [
        rule(1, ALWAYS, thing(1, { kind: "equip", item: "bandage" })),
        rule(2, stock("berry", 4), eat("berry")),
        rule(3, here("berry", 4), EXPLORE),
      ],
      [
        thingVariable(1, "a", "bandage"),
        thingVariable(2, "b", "moss"),
        numberVariable(3, "c", "itemBelow", 9),
        numberVariable(4, "d", "hereBelow", 8),
      ],
    ),
  };
  const offered = (at) =>
    variablesAt(held, at).map(({ variable, fits }) => [variable.id, fits]);
  assert.deepEqual(offered(spot(2, "action")), [
    [1, false],
    [2, true],
  ]);
  assert.deepEqual(offered(spot(2, [])), [
    [1, true],
    [2, true],
  ]);
  // A stick is put on and lies on a tile, but is not eaten.
  assert.deepEqual(offered(spot(3, [])), [
    [1, true],
    [2, true],
  ]);
  assert.deepEqual(offered(spot(2, [], "number")), [[3, true]]);
  assert.deepEqual(offered(spot(3, [], "number")), [[4, true]]);
  assert.throws(() => withVariableAt(held, spot(2, "action"), 1));
  assert.throws(() => withVariableAt(held, spot(3, [], "number"), 3));

  const exchanged = withVariableAt(held, spot(2, "action"), 2);
  assert.deepEqual(exchanged.rules, [
    held.rules[0],
    rule(2, stock("berry", 4), thing(2, eat("berry"))),
    held.rules[2],
  ]);
});

test("a plain thing or number takes the place of a variable there alone", () => {
  const variables = [
    thingVariable(1, "a", "berry"),
    numberVariable(2, "b", "itemBelow", 3),
  ];
  const condition = thing(1, number(2, stock("berry", 3)));
  const held = content(
    [
      rule(1, condition, thing(1, gather("berry"))),
      rule(2, condition, EXPLORE),
    ],
    variables,
  );
  const asked = taken(withPlainAt(held, spot(1, []), "bandage"));
  assert.deepEqual(asked.rules, [
    rule(1, number(2, stock("bandage", 3)), thing(1, gather("berry"))),
    held.rules[1],
  ]);
  assert.deepEqual(asked.variables, variables);
  const counted = taken(withPlainAt(held, spot(2, [], "number"), 7));
  assert.deepEqual(counted.rules[1].condition, thing(1, stock("berry", 7)));
  const gathered = taken(withPlainAt(held, spot(1, "action"), "stick"));
  assert.deepEqual(gathered.rules[0].action, gather("stick"));
});

test("the content of a rule group numbers its rules from one", () => {
  const group = {
    id: 4,
    name: "G",
    condition: stock("moss", 1),
    rules: [rule(9, ALWAYS, eat("berry")), rule(3, ALWAYS, EXPLORE)],
  };
  assert.deepEqual(groupContent(group), {
    rules: [rule(1, ALWAYS, eat("berry")), rule(2, ALWAYS, EXPLORE)],
    nextRuleId: 3,
  });
});
