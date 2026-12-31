// Why the open rule cannot start, under its sentence in the editing of the copy of a map run (D-1371), on
// jsdom through tests/view/page-document.mjs. That the reason fits its place, so that nothing under it
// moves, is read in the browser (tests/browser/rule-row-heights.test.mjs).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";
import { wired } from "./function-panel.mjs";

const REAL_MS = 1760000000000;
const SENT = { mapId: "forest", characterId: 1 };
/** The mage starts with an empty backpack, so it cannot eat. */
const EAT = { kind: "eat", item: "berry" };
const LACKING = "brakuje 1 × jagoda";
const MEAL = functionOf(5, "Jedz", [rule(1, ALWAYS, EAT)]);
const inner = (user, own) => innerRuleId({ user, inner: own });

/** The game whose program holds `rules`, sent to a map with `functions`. */
const sent = (functions, ...rules) =>
  send(gameWith([saved(1, "A", programOf(rules))], functions), SENT, REAL_MS)
    .state;

/** What the place of the reason holds in the editing of the row `id`; null where there is no such place. */
async function reasonIn(root, id) {
  await inAct(() => press(root.querySelector(`[data-rule="${id}"]`)));
  const sentence = root.querySelector(".rule-panel-sentence");
  assert.ok(sentence, "precondition: the editing stands");
  const place = root.querySelector(".rule-panel-reason");
  if (place !== null)
    assert.equal(sentence.nextElementSibling === place, true, "its place");
  return place?.textContent ?? null;
}

test("the editing of a rule of the copy gives the reason the rule cannot start", async () =>
  withPage(async (page) => {
    // decision: D-288 "The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, under it, in the copy, what stops it (D-1371), then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small `accent` heading, and at its bottom „Usuń regułę”, „Kopiuj regułę” (D-987) and the main button „Gotowe” (D-306); that of a rule group holds its name and condition in the same form (D-296)."
    // decision: D-1371 "The editing of a rule of the copy shows the whole reason in `warning` under the sentence of the rule (D-288), in a place that has room for the longest reason of the game and stays, empty, where the rule names none."
    const state = sent([], rule(1, ALWAYS, EAT), rule(2, ALWAYS, EXPLORE));
    const { root } = await wired(page, state, "run");
    assert.equal(await reasonIn(root, 1), LACKING);
  }));

// Breaks: the place left out where nothing stops the rule, so that the fields jump once something does.
test("the place of the reason stands empty in the editing of a rule nothing stops", async () =>
  withPage(async (page) => {
    // decision: D-1371 "The editing of a rule of the copy shows the whole reason in `warning` under the sentence of the rule (D-288), in a place that has room for the longest reason of the game and stays, empty, where the rule names none."
    const { root } = await wired(
      page,
      sent([], rule(1, ALWAYS, EXPLORE)),
      "run",
    );
    assert.equal(await reasonIn(root, 1), "");
  }));

test("the editing of a use of a function gives the reason of its folded row", async () =>
  withPage(async (page) => {
    const state = sent([MEAL], rule(1, ALWAYS, { use: 5 }));
    const { root } = await wired(page, state, "run");
    assert.equal(await reasonIn(root, 1), LACKING);
  }));

// Breaks: a rule of a function read under its own number, or without the values of the use it is opened
// from, where the thing of the use does not fit it.
for (const [own, reason] of [
  [1, "opatrunek tu nie pasuje"],
  [2, LACKING],
])
  test(`the editing of rule ${own} of an unfolded function gives its reason in that use`, async () =>
    withPage(async (page) => {
      const gathering = withVariables(
        functionOf(6, "Zbieraj", [
          rule(1, ALWAYS, thing(1, { kind: "gather", resource: "stick" })),
          rule(2, ALWAYS, EAT),
        ]),
        thingVariable(1, "stick"),
      );
      const using = { use: 6, values: { 1: "bandage" } };
      const state = sent([gathering], rule(1, ALWAYS, using));
      const { root } = await wired(page, state, "run");
      await inAct(() =>
        press(root.querySelector('[data-rule="1"] .collapser')),
      );
      assert.equal(await reasonIn(root, inner(1, own)), reason);
    }));

// Breaks: an empty place kept, or the reason of the copy given, where the open rule is of a saved program.
test("the editing of a rule on Programy keeps no place for a reason", async () => {
  const state = sent([], rule(1, ALWAYS, EAT));
  await withPage(async (page) => {
    const { root } = await wired(page, state, "programs");
    assert.equal(await reasonIn(root, 1), null);
  });
});
