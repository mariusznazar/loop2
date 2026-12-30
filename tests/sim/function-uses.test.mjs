// The uses of a function with variables: the values a new one begins with and the uses in which a thing does
// not fit a rule.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newUse, unfitUses } from "../../dist/browser/sim/function-uses.js";
import { send } from "../../dist/browser/sim/game.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "./function-fixture.mjs";

const marked = (part) => ({ ...part, thingVariable: 1 });
const EAT = marked({ kind: "eat", item: "berry" });
const GATHER = marked({ kind: "gather", resource: "berry" });
const GONE = { gone: "Dawna rzecz" };

/** A function with one variable beginning with `initial`, held by the rules with `actions`. */
function held(initial, ...actions) {
  return {
    ...functionOf(
      1,
      "F",
      actions.map((action, at) => rule(at + 1, ALWAYS, action)),
    ),
    variables: [{ id: 1, name: "rzecz", kind: "thing", initial }],
    nextVariableId: 2,
  };
}

const begins = (used, items, run) => newUse(used, { items, run }).values[1];

test("a new use begins with the initial value, or the first fitting thing discovered in its place", () => {
  // decision: D-1201 "Where that thing no longer fits the rules of the function or the game no longer has it, the first fitting thing the player has discovered takes its place, and where none fits, the initial value stays."
  assert.equal(begins(held("berry", EAT), []), "berry");
  // A stick is not eaten, and it is the first of what is discovered.
  assert.equal(begins(held("stick", EAT), ["stick", "berry"]), "berry");
  assert.equal(begins(held("stick", EAT), ["stick", "moss"]), "stick");
  assert.deepEqual(begins(held(GONE, EAT), ["berry"]), "berry");
  assert.deepEqual(begins(held(GONE, EAT), []), GONE);
  assert.equal(begins(held("bandage", EXPLORE), ["stick"]), "bandage");

  const numbered = {
    ...functionOf(2, "L", []),
    variables: [
      { id: 3, name: "n", kind: "number", condition: "itemBelow", initial: 4 },
    ],
    nextVariableId: 4,
  };
  assert.deepEqual(newUse(numbered, { items: [] }), {
    use: 2,
    values: { 3: 4 },
  });
  assert.deepEqual(newUse(functionOf(3, "P", []), { items: [] }), { use: 3 });
});

test("in a map run no resource the map lacks takes the place of an initial value", () => {
  // decision: D-1201 "In a map run that choice passes by a thing the map lacks where a rule of the function asks the map for it."
  const program = programOf([rule(1, ALWAYS, EXPLORE)]);
  const { run } = send(
    gameWith([saved(1, "Las", program)]),
    { mapId: "forest", characterId: 1 },
    1000,
  ).state;
  const items = ["herb", "stick"];
  assert.equal(begins(held("bandage", GATHER), items), "stick");
  const lacking = begins(held("bandage", GATHER), ["herb"]);
  assert.equal(lacking, "herb", "precondition: the thing fits");
  assert.equal(begins(held("bandage", GATHER), ["herb"], run), "bandage");
  assert.equal(begins(held("bandage", GATHER), items, run), "stick");
});

test("the uses a thing does not fit are told with the program, the place, the rule and the reason", () => {
  // decision: D-1148 "The sentence „Używają jej: …” goes on with the uses in which a rule of the function will not work because a thing does not fit it (D-1202), such as „Nie zadziała: reguła 4 w programie Podstawowy mag (reguła 2.2) — patyk tu nie pasuje.”, and says nothing there of the map or of the character."
  const used = held("berry", GATHER, EXPLORE, EAT);
  const use = (thing) => ({ use: 1, values: { 1: thing } });
  const mage = saved(
    1,
    "Podstawowy mag",
    programOf(
      [rule(1, ALWAYS, use("berry"))],
      [
        rule(2, ALWAYS, { use: 9, values: { 1: "stick" } }),
        rule(3, ALWAYS, use("stick")),
        rule(4, ALWAYS, use("bandage")),
      ],
    ),
  );
  const other = saved(2, "Inny", programOf([rule(1, ALWAYS, use(GONE))]));
  const at = (ruleIndex, ruleNumber, reason) => ({
    program: mage,
    groupIndex: 1,
    ruleIndex,
    ruleNumber,
    reason,
  });
  assert.deepEqual(unfitUses([mage, other], used), [
    at(1, 3, "patyk tu nie pasuje"),
    at(2, 1, "opatrunek tu nie pasuje"),
    at(2, 3, "opatrunek tu nie pasuje"),
  ]);
});
