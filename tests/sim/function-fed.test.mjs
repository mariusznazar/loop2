// The walk to those fed, the feeding and „Sytość podopiecznych” (D-1090) inside a function (D-1140):
// they act in a map function, a camp function takes none of them (D-992), and a change of a function
// in the map run sets the count of those fed to zero (D-131).
import assert from "node:assert/strict";
import { test } from "node:test";
import { editFunctionInCopy } from "../../dist/browser/sim/function-acts.js";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import {
  checkFunctionContent,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
  WANDER,
} from "./function-fixture.mjs";
import { withLaidMap } from "./laid-map.mjs";

const TO_WANDERERS = { kind: "walkToWanderers" };
const FEED = { kind: "feed", item: "berry" };
/** „Sytość podopiecznych co najmniej 50”, which holds while nobody there is hungry. */
const NOT_HUNGRY = { kind: "fedSatietyBelow", value: 50, opposite: true };
const FED = { at: { col: 3, row: 3 }, people: ["oldMan", "girl"] };

const sentWith = (held) =>
  send(
    gameWith(
      [saved(1, "A", programOf([rule(1, ALWAYS, { use: held.id })]))],
      [held],
    ),
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;

test("the walk to those fed acts from inside a map function under their satiety", () =>
  withLaidMap("forest", { fed: FED }, () => {
    const held = functionOf(5, "Karmienie", [
      rule(1, NOT_HUNGRY, TO_WANDERERS),
    ]);
    const { run } = advanceMinutes(sentWith(held), 2).state;
    assert.deepEqual(run.current.activity, {
      kind: "rule",
      ruleId: innerRuleId({ user: 1, inner: 1 }),
      action: TO_WANDERERS,
    });
  }));

test("a camp function takes neither the walk to those fed, the feeding nor their satiety", () => {
  const content = (condition, action) => ({
    rules: [rule(1, condition, action)],
    nextRuleId: 2,
  });
  for (const refused of [
    content(ALWAYS, TO_WANDERERS),
    content(ALWAYS, FEED),
    content(NOT_HUNGRY, { kind: "eat", item: "berry" }),
  ]) {
    assert.throws(
      () => checkFunctionContent(refused, null, null, "camp"),
      ProgramCheckError,
    );
    checkFunctionContent(refused, null, null, "map");
  }
});

test("a change of a function in the map run sets the count of those fed to zero", () =>
  withLaidMap("forest", { fed: FED }, () => {
    const held = functionOf(5, "Karmienie", [rule(1, ALWAYS, EXPLORE)]);
    const sent = sentWith(held);
    const fed = { ...sent, run: { ...sent.run, fedStreak: 9 } };
    const edited = editFunctionInCopy(fed, 5, {
      rules: [rule(1, ALWAYS, WANDER)],
      nextRuleId: 2,
    }).state;
    assert.equal(edited.run.fedStreak, 0);
  }));
