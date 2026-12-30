// The fields of the things of „Idź” in the second step of the pick of an action (D-1232) on jsdom through
// tests/view/page-document.mjs: the program panel wired to the game, so each click changes the saved
// program as in the game. The look, the wrapping and the touch sizes belong to the browser.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  itemTargets,
  resourceTargets,
} from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { actionTargetStep } from "../../dist/browser/view/rule-picks.js";
import {
  actionParts,
  actionSentence,
  takesResource,
} from "../../dist/browser/view/rule-sentence.js";
import {
  functionOf,
  gameWith,
  listedFunction,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { button, wired } from "./function-panel.mjs";
import { showKindOf } from "./thing-kinds.mjs";
import { buttonNamed, pressed, wiredPanel } from "./wired-program-panel.mjs";

const ALWAYS = { kind: "always" };
const ALL = "Postać idzie na najbliższe znane miejsce, gdzie leżą wszystkie.";
const MORE = "+ jeszcze jedna rzecz";
const ON_LIST = "już na liście";

/** „Idź” to the things given, the first and those beside it. */
const walk = (first, ...others) => ({
  kind: "walkTo",
  resource: first,
  ...(others.length > 0 && {
    besides: others.map((resource) => ({ resource })),
  }),
});

/** What the case reads and presses in the fields that stand in `root`. */
function fieldsIn(root) {
  const all = () => [...root.querySelectorAll(".walk-thing")];
  const names = () => all().map((each) => each.firstElementChild);
  const targets = () =>
    root.querySelector('.rule-panel-pick[aria-label="Cel czynności"]');
  const cell = async (name) => {
    await showKindOf(root, name);
    return [...targets().querySelectorAll(".pick-cell")].find(
      (each) => each.querySelector(".pick-cell-name").textContent === name,
    );
  };
  return {
    /** The words of the fields, the marked one in brackets. */
    read: () =>
      names().map((each) =>
        each.getAttribute("aria-pressed") === "true"
          ? `[${each.textContent}]`
          : each.textContent,
      ),
    mark: (nth) => press(names()[nth]),
    /** The „✕” of the fields that have one. */
    crosses: () =>
      all().flatMap((each) =>
        [...each.querySelectorAll("button")].filter(
          (one) => one.textContent === "✕",
        ),
      ),
    more: () => buttonNamed(root, MORE),
    cell,
    async pick(name) {
      await pressed(await cell(name), `the cell „${name}”`);
    },
    async reason(name) {
      return (
        (await cell(name)).querySelector(".pick-cell-reason")?.textContent ??
        null
      );
    },
    /** The things the list shows as chosen. */
    chosen: () =>
      [...targets().querySelectorAll('.pick-cell[aria-pressed="true"]')].map(
        (each) => each.querySelector(".pick-cell-name").textContent,
      ),
    says: (words) => root.textContent.includes(words),
  };
}

/** The editing of a rule „Zawsze → `action`” with its pick of the action open. */
async function editing(page, action, mode = "programs") {
  const game = await wiredPanel(page, mode, [
    {
      id: 1,
      name: "Pierwsza",
      condition: ALWAYS,
      rules: [{ id: 1, condition: ALWAYS, action }],
    },
  ]);
  const { root } = game;
  await pressed(root.querySelector('[data-rule="1"]'), "the row of the rule");
  await pressed(
    root.querySelector(".rule-panel-action-row > .button"),
    "the row of the action",
  );
  return {
    ...fieldsIn(root),
    root,
    game,
    action: () => game.program().groups[0].rules[0].action,
  };
}

const focused = (root) => root.ownerDocument.activeElement;

// Breaks: „✕” or the sentence at one thing, a click that adds in place of changing, and an empty field
// written into the rule before a thing is picked.
test("„Idź” of one thing has a field with no „✕”, and the thing picked in the empty field is added while the empty field alone changes no rule", async () =>
  withPage(async (page) => {
    // decision: D-1232 "The things of „Idź” (D-1230) are picked in fields over the list of its second step (D-306): a click on the list changes the marked field, and „+ jeszcze jedna rzecz” adds the next"
    // decision: D-1232 "With one thing no field has „✕”."
    const at = await editing(page, walk("stick"));
    assert.deepEqual(at.read(), ["[Patyk]"]);
    assert.equal(at.crosses().length, 0);
    assert.equal(at.says(ALL), false);

    await at.pick("Jagoda");
    assert.deepEqual(at.action(), walk("berry"));
    await at.pick("Patyk");

    const { edits } = at.game;
    await press(at.more());
    assert.deepEqual(at.read(), ["Patyk", "[]"]);
    assert.equal(at.more(), undefined, "the button stands apart for that time");
    assert.equal(at.crosses().length, 0);
    assert.equal(at.game.edits, edits);
    assert.ok(focused(at.root).closest(".walk-thing.marked"));

    await at.pick("Jagoda");
    assert.deepEqual(at.action(), walk("stick", "berry"));
    assert.deepEqual(at.read(), ["Patyk", "[Jagoda]"]);
    assert.equal(at.crosses().length, 2);
    assert.ok(at.says(ALL));
    assert.equal(
      at.root.querySelector(".rule-panel-action-row .button").textContent,
      "Idź — Patyk i Jagoda zwiń ▴",
    );
  }));

test("the empty field goes with a click on another field and with the pick folded", async () =>
  withPage(async (page) => {
    // decision: D-1232 "The empty field „+ jeszcze jedna rzecz” adds changes no rule until a thing is picked in it, and it goes once the player turns to something else."
    const at = await editing(page, walk("stick"));
    await press(at.more());
    await at.mark(0);
    assert.deepEqual(at.read(), ["[Patyk]"]);
    assert.ok(at.more());

    await press(at.more());
    const row = () => at.root.querySelector(".rule-panel-action-row > .button");
    await press(row());
    await press(row());
    assert.deepEqual(at.read(), ["[Patyk]"]);
    assert.deepEqual(at.action(), walk("stick"));
  }));

// Breaks: an empty field remembered past its pick, which stands again once the rule holds as many things
// as before it, as „Porzuć zmiany” leaves it.
test("a thing picked in the empty field ends it, also where the rule then goes back to the things it held", async () =>
  withPage(async (page) => {
    // decision: D-1232 "The empty field „+ jeszcze jedna rzecz” adds changes no rule until a thing is picked in it, and it goes once the player turns to something else."
    const at = await editing(page, walk("stick"), "run");
    const before = at.game.program();
    await press(at.more());
    await at.pick("Jagoda");
    assert.deepEqual(at.read(), ["Patyk", "[Jagoda]"]);
    await inAct(() => at.game.edit(before));
    assert.deepEqual(at.action(), walk("stick"));
    assert.deepEqual(at.read(), ["[Patyk]"]);
    assert.ok(at.more());
  }));

// Breaks: a click that changes another field than the marked one, a list that keeps the thing of
// the field left as the chosen one, and a mark that jumps back to the first field after a pick.
test("the marked field alone changes, the list shows its thing as the chosen one, and the field stays marked", async () =>
  withPage(async (page) => {
    // decision: D-1232 "The things of „Idź” (D-1230) are picked in fields over the list of its second step (D-306): a click on the list changes the marked field"
    const at = await editing(page, walk("stick", "berry"));
    assert.deepEqual(at.read(), ["[Patyk]", "Jagoda"]);
    assert.deepEqual(at.chosen(), ["Patyk"]);
    await at.mark(1);
    assert.deepEqual(at.read(), ["Patyk", "[Jagoda]"]);
    assert.deepEqual(at.chosen(), ["Jagoda"]);
    await at.pick("Mech");
    assert.deepEqual(at.action(), walk("stick", "moss"));
    assert.deepEqual(at.read(), ["Patyk", "[Mech]"]);
    await press(at.more());
    assert.deepEqual(at.chosen(), []);
  }));

// Breaks: „✕” that takes another thing away, a mark that stays past the end, and a focus lost to the page.
test("„✕” takes its thing away, the mark goes to the neighbour of the marked one and the focus with it", async () =>
  withPage(async (page) => {
    for (const [marked, gone, things, fields] of [
      [2, 2, ["stick", "berry"], ["Patyk", "[Jagoda]"]],
      [1, 1, ["stick", "moss"], ["Patyk", "[Mech]"]],
      [0, 0, ["berry", "moss"], ["[Jagoda]", "Mech"]],
      [2, 0, ["berry", "moss"], ["Jagoda", "[Mech]"]],
      [0, 2, ["stick", "berry"], ["[Patyk]", "Jagoda"]],
    ]) {
      const at = await editing(page, walk("stick", "berry", "moss"));
      await at.mark(marked);
      await press(at.crosses()[gone]);
      assert.deepEqual(at.action(), walk(...things));
      assert.deepEqual(at.read(), fields);
      assert.ok(focused(at.root).closest(".walk-thing.marked"));
      at.root.remove();
    }
  }));

test("three things disable „+ jeszcze jedna rzecz” with its sentence", async () =>
  withPage(async (page) => {
    const at = await editing(page, walk("stick", "berry", "moss"));
    assert.equal(at.more().disabled, true);
    assert.ok(at.says("Najwyżej trzy rzeczy."));
    await press(at.crosses()[0]);
    assert.equal(at.more().disabled, false);
    assert.equal(at.says("Najwyżej trzy rzeczy."), false);
  }));

test("the button is disabled with its sentence where the list holds nothing more to click", async () =>
  withPage(async (page) => {
    // The Understanding holds the one thing of the ground that stands in the field.
    const at = await editing(page, walk("stick"));
    const { state } = at.game;
    at.game.state = {
      ...state,
      understanding: {
        ...state.understanding,
        items: ["stick"],
      },
    };
    await inAct(() => at.game.panel.update(at.game.state, []));
    assert.equal(at.more().disabled, true);
    assert.ok(at.says("Nie ma już czego dodać."));
  }));

test("a thing of another field stands greyed „już na liście”, over „nie ma go na tej mapie”, and a click on it changes nothing", async () =>
  withPage(async (page) => {
    // decision: D-1232 "A thing that stands in another field of the same „Idź” stands greyed on the list with „już na liście”"
    const at = await editing(page, walk("berry", "stone"), "run");
    assert.equal(await at.reason("Kamień"), ON_LIST);
    assert.equal(await at.reason("Jagoda"), null);
    await at.pick("Kamień");
    assert.deepEqual(at.action(), walk("berry", "stone"));
    await at.mark(1);
    assert.equal(await at.reason("Jagoda"), ON_LIST);
    assert.equal(await at.reason("Kamień"), "nie ma go na tej mapie");
  }));

// Breaks: „już na liście” that yields to the reason of the map, for any thing the map lacks.
test("each thing of another field stands with „już na liście”, whatever the map says of it", () => {
  // decision: D-1232 "A thing that stands in another field of the same „Idź” stands greyed on the list with „już na liście”"
  const { state } = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  );
  const reasons = (action) =>
    Object.fromEntries(
      actionTargetStep(state, action).cells.map((each) => [
        each.value,
        each.reason,
      ]),
    );
  const alone = reasons(walk("stick"));
  assert.deepEqual(
    [...new Set(Object.values(alone))].sort(),
    ["nie ma go na tej mapie", null].sort(),
    "precondition: things the map holds and things it lacks",
  );
  for (const id of Object.keys(alone))
    if (id !== "stick")
      assert.equal(reasons(walk("stick", id))[id], ON_LIST, id);
});

// Breaks: a pick of a second thing, or „✕”, that a later pick in the condition writes over.
test("in a rule just added a thing added or taken away ends the suggestions of the condition", async () => {
  // decision: D-1232 "A thing added to „Idź” or taken away by „✕” is a pick of the player's, after which the condition suggests nothing more (D-988)."
  for (const takenAway of [false, true])
    await withPage(async (page) => {
      const at = await editing(page, walk("stick"));
      const { root } = at;
      const rules = () => at.game.program().groups[0].rules;
      await pressed(buttonNamed(root, "← Program"), "„← Program”");
      await pressed(buttonNamed(root, "+ reguła"), "„+ reguła”");
      const condition = async (field, name) => {
        if (field === "Cel warunku") await showKindOf(root, name);
        await pressed(
          [
            ...root.querySelectorAll(
              `.rule-panel-pick[aria-label="${field}"] .pick-cell`,
            ),
          ].find((each) => each.textContent === name),
          name,
        );
      };
      await pressed(buttonNamed(root, "Teren"), "„Teren”");
      await condition("Warunek", "Tu leży");
      assert.deepEqual(rules()[1].action, walk("stick"));
      await press(root.querySelector(".rule-panel-action-row > .button"));
      await press(at.more());
      await at.pick("Mech");
      if (takenAway) await press(at.crosses()[1]);
      const picked = takenAway ? walk("stick") : walk("stick", "moss");
      assert.deepEqual(rules()[1].action, picked);
      await press(root.querySelector(".condition-body > .button"));
      await condition("Cel warunku", "Jagoda");
      assert.deepEqual(rules()[1].action, picked);
    });
});

// Breaks: the fields or the button given to „Wyczuj” or to any other action with a target.
test("no other action with a target has a field or „+ jeszcze jedna rzecz” over its targets", async () =>
  withPage(async (page) => {
    // decision: D-1231 "„Wyczuj” and every other action with a target take one."
    const opened = [];
    for (const kind of Object.keys(ACTIONS)) {
      if (kind === "walkTo") continue;
      const [item] = itemTargets(kind);
      // „Wyczuj” takes any resource, so its row names none.
      const [resource = "stick"] = resourceTargets(kind);
      if (item === undefined && !takesResource(kind)) continue;
      const at = await editing(
        page,
        item === undefined ? { kind, resource } : { kind, item },
      );
      assert.ok(at.chosen().length === 1, `precondition: the list of ${kind}`);
      assert.deepEqual(at.read(), [], kind);
      assert.equal(at.says(MORE), false, kind);
      opened.push(kind);
      at.root.remove();
    }
    for (const kind of ["sense", "gather", "patrol", "eat", "craft"])
      assert.ok(opened.includes(kind), `precondition: ${kind} takes a target`);
  }));

test("a click on another action and back on „Idź” starts with one thing", async () =>
  withPage(async (page) => {
    const at = await editing(page, walk("stick", "berry"));
    const action = (name) =>
      [
        ...at.root.querySelectorAll(
          '.rule-panel-pick[aria-label="Czynność"] .pick-cell',
        ),
      ].find(
        (each) => each.querySelector(".pick-cell-name").textContent === name,
      );
    await press(action("Idź"));
    assert.deepEqual(at.action(), walk("stick", "berry"));
    await press(action("Wędruj"));
    await press(action("Idź"));
    assert.equal(at.action().besides, undefined);
    assert.equal(at.read().length, 1);
  }));

const TWO = withVariables(
  functionOf(5, "Miejsce", [
    rule(1, ALWAYS, thing(1, { kind: "walkTo", resource: "stick" })),
  ]),
  thingVariable(1, "stick", "surowiec"),
  thingVariable(2, "berry", "jedzenie"),
);

/** The editing of the rule of the function, with the values „Patyk” and „Jagoda” in the use. */
async function editingInFunction(page, held = TWO) {
  const game = await wired(
    page,
    gameWith(
      [
        saved(
          1,
          "A",
          programOf([
            rule(1, ALWAYS, { use: 5, values: { 1: "stick", 2: "berry" } }),
          ]),
        ),
      ],
      [structuredClone(held)],
    ),
    "programs",
  );
  const { root } = game;
  await press(root.querySelector('[data-rule="1"] .collapser'));
  await press(
    root.querySelector(`[data-rule="${innerRuleId({ user: 1, inner: 1 })}"]`),
  );
  await press(root.querySelector(".rule-panel-action-row > .button"));
  const variables = () => [
    ...root.querySelectorAll(
      '.rule-panel-pick[aria-label="Zmienne: Cel czynności"] .pick-cell',
    ),
  ];
  return {
    ...fieldsIn(root),
    root,
    action: () => listedFunction(game.state, 5).rules[0].action,
    variables: () =>
      variables().map((each) => [
        each.querySelector(".pick-cell-name").textContent,
        each.getAttribute("aria-pressed") === "true",
        each.querySelector(".pick-cell-reason")?.textContent ?? null,
      ]),
    variable: (name) =>
      press(variables().find((each) => each.textContent.startsWith(name))),
  };
}

// Breaks: a variable written into the first field in place of the marked one, one that may stand twice,
// and marks lost where a thing is added or taken away.
test("in a function a variable stands in any field, beside plain things and other variables, and once in one „Idź”", async () =>
  withPage(async (page) => {
    // decision: D-1141 "In a function each thing of „Idź” may be a variable, beside plain things and other variables, and one „Idź” holds a variable once."
    const at = await editingInFunction(page);
    assert.deepEqual(at.read(), ["[surowiec]"]);
    await press(at.more());
    assert.deepEqual(at.variables(), [
      ["surowiec — Patyk", false, ON_LIST],
      ["jedzenie — Jagoda", false, null],
    ]);
    await at.variable("surowiec");
    assert.equal(at.action().besides, undefined);
    await at.variable("jedzenie");
    assert.deepEqual(at.action(), {
      kind: "walkTo",
      resource: "stick",
      thingVariable: 1,
      // The thing under the mark is what the field held, which each value written in replaces.
      besides: [{ resource: "stick", thingVariable: 2 }],
    });
    assert.deepEqual(at.read(), ["surowiec", "[jedzenie]"]);

    await press(at.more());
    await at.pick("Mech");
    assert.deepEqual(at.action().besides, [
      { resource: "stick", thingVariable: 2 },
      { resource: "moss" },
    ]);
    // A plain thing in place of a variable, in its own field alone.
    await at.mark(1);
    await at.pick("Jagoda");
    assert.deepEqual(at.action().besides, [
      { resource: "berry" },
      { resource: "moss" },
    ]);
    await press(at.crosses()[1]);
    assert.deepEqual(at.action(), {
      kind: "walkTo",
      resource: "stick",
      thingVariable: 1,
      besides: [{ resource: "moss" }],
    });
    assert.ok(button(at.root, MORE));
  }));

test("a row names every thing in the order of picking, and a thing two variables give stands once", () => {
  // decision: D-1141 "A thing that after the values are written in stands twice in one „Idź”, one of them plain or both from variables, counts once and stands once in its row."
  assert.equal(actionSentence(walk("stick")), "Idź — Patyk");
  assert.equal(actionSentence(walk("stick", "berry")), "Idź — Patyk i Jagoda");
  assert.equal(
    actionSentence(walk("moss", "stick", "berry")),
    "Idź — Mech, Patyk i Jagoda",
  );
  const marked = {
    kind: "walkTo",
    resource: "stick",
    thingVariable: 1,
    besides: [{ resource: "moss", thingVariable: 2 }, { resource: "berry" }],
  };
  const words = (texts) =>
    actionParts(marked, (id) =>
      id === undefined
        ? undefined
        : { text: texts[id], gone: false, variable: "value" },
    )
      .map((piece) => piece.text)
      .join("");
  assert.equal(words({ 1: "Patyk", 2: "Mech" }), "Idź — Patyk, Mech i Jagoda");
  assert.equal(words({ 1: "Patyk", 2: "Patyk" }), "Idź — Patyk i Jagoda");
  assert.equal(words({ 1: "Patyk", 2: "Jagoda" }), "Idź — Patyk i Jagoda");
});
