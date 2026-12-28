// What the conditions of a program rule and of its group say of it before any map run: that they
// contradict each other, or that a „Wędruj” above always wins over it (D-305).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ruleConditionFault } from "../../dist/browser/sim/rule-conditions.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { all, any } from "./reference-programs.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const AWAY = { kind: "awayFromCampfire" };
const below = (kind, value) => ({ kind, value });
const hereBelow = (resource, value) => ({
  kind: "hereBelow",
  resource,
  value,
});
const stockBelow = (value, item = "stick") => ({
  kind: "itemBelow",
  item,
  value,
});
const atLeast = (value, item = "stick") => ({
  kind: "itemBelow",
  item,
  value,
  opposite: true,
});
const gone = { gone: "Dawny warunek" };

const WANDER = { kind: "wander" };
const GATHER = { kind: "gather", resource: "stick" };
const rule = (condition, action = GATHER) => ({ condition, action });
const wander = (condition) => rule(condition, WANDER);
const group = (condition, ...rules) => ({ condition, rules });

/** A program of the groups given, its rules numbered from 1 in the order they stand. */
function programOf(...groups) {
  let ruleId = 0;
  return {
    groups: groups.map((each, index) => ({
      id: index + 1,
      name: `Grupa ${index + 1}`,
      condition: each.condition,
      rules: each.rules.map((one) => ({ ...one, id: ++ruleId })),
    })),
    tripPlan: { take: [], bring: [] },
    nextGroupId: groups.length + 1,
    nextRuleId: ruleId + 1,
  };
}

const oneGroup = (...rules) => programOf(group(ALWAYS, ...rules));

/** The answer for the rule `ruleId`, in a game that knows everything but for `lacking`. */
function faultOf(program, ruleId, lacking = {}, skills = {}) {
  const state = newKnowingGame();
  for (const [list, names] of Object.entries(lacking))
    state.understanding[list] = state.understanding[list].filter(
      (name) => !names.includes(name),
    );
  const run = { mapId: "forestEdge", character: { id: 0, skills } };
  const reach = reachOf({ ...state, run });
  return ruleConditionFault(program, ruleId, reach, skills);
}

/** The branches that open „Rzuć”, „Kopnij w łapę” and „Czas do możliwej napaści”, bought. */
const OPENED = {
  oneHandedCombat: { practice: 0, ranks: { weaponThrow: 1 } },
  kicking: { practice: 0, ranks: { pawKick: 1 } },
  dodging: { practice: 0, ranks: { vigilance: 1 } },
};

const contradiction = (belowValue, belowPlace, atLeastValue, atLeastPlace) => ({
  kind: "contradictory",
  plain: { condition: stockBelow(belowValue), place: belowPlace },
  opposite: { condition: atLeast(atLeastValue), place: atLeastPlace },
});

// decision: D-305 "The explanation names one reason, the first that holds of these three: the conditions of the rule and of its rule group can never hold together;"
test("a stock below 4 and at least 6 pieces of one item contradict each other", async (t) => {
  const cases = [
    {
      name: "both in the rule",
      program: oneGroup(rule(all(stockBelow(4), atLeast(6)))),
      fault: contradiction(4, "rule", 6, "rule"),
    },
    {
      name: "the stock in the group, the count in the rule",
      program: programOf(group(stockBelow(4), rule(atLeast(6)))),
      fault: contradiction(4, "group", 6, "rule"),
    },
    {
      name: "the count in the group, the stock in the rule",
      program: programOf(group(atLeast(6), rule(stockBelow(4)))),
      fault: contradiction(4, "rule", 6, "group"),
    },
    {
      name: "as many as the stock stays below",
      program: oneGroup(rule(all(atLeast(4), stockBelow(4)))),
      fault: contradiction(4, "rule", 4, "rule"),
    },
    {
      name: "a pair of the rule before one across group and rule",
      program: programOf(
        group(stockBelow(3), rule(all(stockBelow(4), atLeast(6)))),
      ),
      fault: contradiction(4, "rule", 6, "rule"),
    },
    {
      name: "a pair of the group before one of the rule",
      program: programOf(
        group(
          all(stockBelow(3), atLeast(5)),
          rule(all(stockBelow(2), atLeast(2))),
        ),
      ),
      fault: contradiction(3, "group", 5, "group"),
    },
    {
      name: "every alternative of „którykolwiek”, the first one named",
      program: oneGroup(
        rule(
          any(all(stockBelow(4), atLeast(6)), all(stockBelow(2), atLeast(3))),
        ),
      ),
      fault: contradiction(4, "rule", 6, "rule"),
    },
    {
      name: "the other alternative held only by a number nothing is below",
      program: oneGroup(
        rule(all(any(stockBelow(0), stockBelow(4)), atLeast(6))),
      ),
      fault: contradiction(4, "rule", 6, "rule"),
    },
    {
      name: "one alternative of „którykolwiek” only",
      program: oneGroup(rule(any(all(stockBelow(4), atLeast(6)), AWAY))),
      fault: null,
    },
    {
      name: "a count one short of the stock",
      program: oneGroup(rule(all(stockBelow(7), atLeast(6)))),
      fault: null,
    },
    {
      name: "two different items",
      program: oneGroup(rule(all(stockBelow(4), atLeast(6, "berry")))),
      fault: null,
    },
  ];
  for (const { name, program, fault } of cases)
    await t.test(name, () => assert.deepEqual(faultOf(program, 1), fault));
});

test("a group that contradicts itself is the answer for each of its rules", () => {
  const program = programOf(
    group(
      all(stockBelow(4), atLeast(6)),
      rule(ALWAYS),
      rule(all(stockBelow(1), atLeast(2))),
    ),
  );
  const expected = contradiction(4, "group", 6, "group");
  assert.deepEqual(faultOf(program, 1), expected);
  assert.deepEqual(faultOf(program, 2), expected);
});

// decision: D-305 "The explanation names one reason, the first that holds of these three: the conditions of the rule and of its rule group can never hold together; one rule „Wędruj” above it, whose conditions hold whenever this rule's do, always wins, which is said of no rule that can start in combat;"
test("a „Wędruj” above covers a rule whose condition implies its own", async (t) => {
  const cases = [
    { name: "Zawsze over anything", above: ALWAYS, under: stockBelow(4) },
    {
      name: "a stock below 8 over below 4",
      above: stockBelow(8),
      under: stockBelow(4),
    },
    { name: "the same number", above: stockBelow(4), under: stockBelow(4) },
    {
      name: "at least 2 over at least 3",
      above: atLeast(2),
      under: atLeast(3),
    },
    { name: "the same part without a number", above: AWAY, under: AWAY },
    {
      name: "the same direction of „Piec tutaj”",
      above: { kind: "awayFromFurnace" },
      under: { kind: "awayFromFurnace" },
    },
    {
      name: "the same place of the gear",
      above: { kind: "emptyPlace", place: "pocket" },
      under: { kind: "emptyPlace", place: "pocket" },
    },
    {
      name: "every alternative below implies one above",
      above: any(stockBelow(8), AWAY),
      under: any(stockBelow(4), all(AWAY, atLeast(2))),
    },
    {
      name: "every part above is implied by one below",
      above: all(stockBelow(8), AWAY),
      under: all(AWAY, atLeast(2), stockBelow(5)),
    },
  ];
  for (const { name, above, under } of cases)
    await t.test(name, () =>
      assert.deepEqual(faultOf(oneGroup(wander(above), rule(under)), 2), {
        kind: "covered",
        by: 1,
      }),
    );
});

test("a „Wędruj” above with its group's condition covers a rule of a later group", () => {
  const program = programOf(
    group(stockBelow(8), wander(ALWAYS)),
    group(AWAY, rule(stockBelow(4))),
  );
  assert.deepEqual(faultOf(program, 2), { kind: "covered", by: 1 });
});

test("the first covering „Wędruj” from the top is named", () => {
  const program = oneGroup(
    wander(stockBelow(2)),
    wander(stockBelow(8)),
    wander(ALWAYS),
    rule(stockBelow(4)),
  );
  assert.deepEqual(faultOf(program, 4), { kind: "covered", by: 2 });
});

test("a contradiction stands before covering", () => {
  const program = oneGroup(
    wander(ALWAYS),
    rule(all(stockBelow(4), atLeast(6))),
  );
  assert.equal(faultOf(program, 2).kind, "contradictory");
});

test("a rule is not covered where the rule above does not always win", async (t) => {
  const cases = [
    {
      name: "a narrower stock above",
      above: stockBelow(3),
      under: stockBelow(4),
    },
    { name: "a higher count above", above: atLeast(3), under: atLeast(2) },
    {
      name: "another item",
      above: stockBelow(8, "berry"),
      under: stockBelow(4),
    },
    {
      name: "another resource here",
      above: hereBelow("berry", 8),
      under: hereBelow("stick", 4),
    },
    {
      name: "another kind of the same number",
      above: below("satietyBelow", 8),
      under: below("healthBelow", 4),
    },
    {
      name: "a part above that nothing below gives",
      above: all(AWAY, stockBelow(8)),
      under: stockBelow(4),
    },
    {
      name: "one alternative below that implies none",
      above: stockBelow(8),
      under: any(stockBelow(4), AWAY),
    },
  ];
  for (const { name, above, under } of cases)
    await t.test(name, () =>
      assert.equal(faultOf(oneGroup(wander(above), rule(under)), 2), null),
    );
});

test("several rules together, another action and a „Wędruj” below cover nothing", () => {
  const split = oneGroup(
    wander(all(stockBelow(8), AWAY)),
    wander(atLeast(1)),
    rule(any(stockBelow(4), atLeast(1))),
  );
  assert.equal(faultOf(split, 3), null);
  const gathering = oneGroup(rule(ALWAYS), rule(stockBelow(4)));
  assert.equal(faultOf(gathering, 2), null);
  const underneath = oneGroup(rule(stockBelow(4)), wander(ALWAYS));
  assert.equal(faultOf(underneath, 1), null);
});

test("a rule that can start in combat is never covered, but can contradict itself", async (t) => {
  const actions = [
    { kind: "strike", item: "stick" },
    { kind: "kick" },
    { kind: "equip", item: "club" },
    { kind: "throwWeapon", item: "club" },
    { kind: "kickPaw" },
  ];
  for (const action of actions)
    await t.test(action.kind, () => {
      const covered = oneGroup(wander(ALWAYS), rule(ALWAYS, action));
      assert.equal(faultOf(covered, 2, {}, OPENED), null);
      const contradictory = oneGroup(
        rule(all(stockBelow(4), atLeast(6)), action),
      );
      const fault = faultOf(contradictory, 1, {}, OPENED);
      assert.equal(fault.kind, "contradictory");
    });
});

test("„Czas do możliwej napaści poniżej” is covered by the same condition of a higher number alone", () => {
  const within = (minutes) => below("attackPossibleWithin", minutes);
  const under = (above) => oneGroup(wander(within(above)), rule(within(20)));
  const covered = { kind: "covered", by: 1 };
  assert.deepEqual(faultOf(under(60), 2, {}, OPENED), covered);
  assert.equal(faultOf(under(10), 2, {}, OPENED), null);
});

// decision: D-305 "Where the game is not certain it shows no mark: where the missing pieces may come otherwise than by gathering, from crafting, „Przekuj — miecz”, „Rozbierz — ognisko”, „Przywołaj”, a creature of the map, a change of gear or the list „Zabierz”; where no rule of the program gathers the item; where the rule above needs something the character has not discovered or bought or the map suppresses (D-120); and at a condition no value fulfils, such as „Zapas poniżej 0”."
test("a number nothing is below switches the rule off, so there is no answer", async (t) => {
  const offs = [
    stockBelow(0),
    hereBelow("stick", 0),
    below("satietyBelow", 0),
    below("natureEnergyBelow", 0),
    below("healthBelow", 0),
    below("opponentHealthBelow", 0),
    below("campfireLeftBelow", 0),
    below("furnaceLeftBelow", 0),
  ];
  for (const off of offs)
    await t.test(off.kind, () => {
      const covered = oneGroup(wander(ALWAYS), rule(off));
      assert.equal(faultOf(covered, 2), null);
      const inGroup = programOf(
        group(off, rule(all(stockBelow(4), atLeast(6)))),
      );
      assert.equal(faultOf(inGroup, 1), null);
    });
});

test("a switched off „Wędruj” covers nothing, and a temperature has no lowest number", () => {
  const off = oneGroup(wander(stockBelow(0)), rule(ALWAYS));
  assert.equal(faultOf(off, 2), null);
  const cold = oneGroup(wander(ALWAYS), rule(below("temperatureBelow", 30)));
  assert.deepEqual(faultOf(cold, 2), { kind: "covered", by: 1 });
});

test("a rule above that the character cannot carry out covers nothing", async (t) => {
  const satiety = below("satietyBelow", 50);
  const cases = [
    {
      name: "an action not discovered",
      program: oneGroup(wander(ALWAYS), rule(ALWAYS)),
      lacking: { actions: ["wander"] },
    },
    {
      name: "a condition not discovered",
      program: oneGroup(wander(any(ALWAYS, satiety)), rule(ALWAYS)),
      lacking: { conditions: ["satietyBelow"] },
    },
    {
      name: "a condition of its group not discovered",
      program: programOf(
        group(any(ALWAYS, satiety), wander(ALWAYS)),
        group(ALWAYS, rule(ALWAYS)),
      ),
      lacking: { conditions: ["satietyBelow"] },
    },
    {
      name: "a gone part in its condition",
      program: oneGroup(wander(any(ALWAYS, gone)), rule(ALWAYS)),
    },
    {
      name: "a gone part in its group",
      program: programOf(
        group(any(ALWAYS, gone), wander(ALWAYS)),
        group(ALWAYS, rule(ALWAYS)),
      ),
    },
  ];
  for (const { name, program, lacking } of cases)
    await t.test(name, () => assert.equal(faultOf(program, 2, lacking), null));
});

test("a rule that names a reason of its own gets no answer", async (t) => {
  const never = all(stockBelow(4), atLeast(6));
  const cases = [
    {
      name: "an action not discovered",
      program: oneGroup(rule(never)),
      lacking: { actions: ["gather"] },
    },
    {
      name: "a branch not bought",
      program: oneGroup(rule(never, { kind: "patrol", resource: "stick" })),
    },
    {
      name: "a gone action",
      program: oneGroup(rule(never, { gone: "Dawna czynność" })),
    },
    {
      name: "a gone part of its condition",
      program: oneGroup(rule(all(stockBelow(4), atLeast(6), gone))),
    },
    {
      name: "a gone part in its group",
      program: programOf(group(any(ALWAYS, gone), rule(never))),
    },
    {
      name: "a condition of its group not discovered",
      program: programOf(
        group(any(ALWAYS, below("satietyBelow", 50)), rule(never)),
      ),
      lacking: { conditions: ["satietyBelow"] },
    },
  ];
  for (const { name, program, lacking } of cases)
    await t.test(name, () => assert.equal(faultOf(program, 1, lacking), null));
});

test("a condition of more than 256 alternatives gets no answer", () => {
  const either = any(stockBelow(4), stockBelow(3));
  const times = (count) => Array(count).fill(either);
  const program = (lists) => oneGroup(rule(all(...times(lists), atLeast(6))));
  assert.equal(faultOf(program(8), 1).kind, "contradictory");
  assert.equal(faultOf(program(9), 1), null);
  const acrossGroup = programOf(
    group(all(...times(5)), rule(all(...times(4), atLeast(6)))),
  );
  assert.equal(faultOf(acrossGroup, 1), null);
});

test("a „Wędruj” of more than 256 alternatives covers nothing", () => {
  const either = any(AWAY, ALWAYS);
  const program = oneGroup(wander(all(...Array(9).fill(either))), rule(ALWAYS));
  assert.equal(faultOf(program, 2), null);
});
