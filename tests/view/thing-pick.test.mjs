// The pick of a thing in the editing of a rule (D-1018, D-299) on jsdom through
// tests/view/page-document.mjs (D-264): the field of the search, the names of the kinds, the things of
// one kind, and what the typed text keeps. The expected names are written out by hand from the data of
// the items. The look, the columns and the touch targets are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const EXPLORE = { kind: "explore" };
const KINDS = [
  "Jedzenie",
  "Leczenie",
  "Broń",
  "Narzędzia",
  "Ubrania i osłony",
  "Materiały i opał",
];
const stockOf = (item) => ({ kind: "itemBelow", item, value: 1 });
const craft = (item) => ({ kind: "craft", item });

/** A game whose Understanding holds everything, or, with `items`, those items alone. */
function game(items) {
  const state = newKnowingGame();
  if (items === undefined) return state;
  return { ...state, understanding: { ...state.understanding, items } };
}

/** The panel on the one rule „`condition` → `action`”, drawn again with each program it hands over. */
async function panel(page, condition, action, state = game()) {
  const shown = {
    program: {
      groups: [
        {
          id: 1,
          name: "Pierwsza",
          condition: { kind: "always" },
          rules: [{ id: 1, condition, action }],
        },
      ],
      tripPlan: { take: [], bring: [] },
      nextGroupId: 2,
      nextRuleId: 2,
    },
    commits: 0,
  };
  const element = page.document.createElement("div");
  const root = createRoot(element);
  const draw = (open) =>
    flushSync(() =>
      root.render(
        createElement(RulePanelView, {
          state,
          program: shown.program,
          open,
          copy: false,
          onCommit(next) {
            shown.commits += 1;
            shown.program = next;
            draw({ groupId: 1, ruleId: 1 });
          },
          onClose() {},
        }),
      ),
    );
  await inAct(() => {
    draw(null);
    page.root.append(element);
  });
  await inAct(() => draw({ groupId: 1, ruleId: 1 }));

  const rule = () => element.querySelector(".rule-panel");
  const buttons = () => [...rule().querySelectorAll("button")];
  /** The pick of a thing that stands open, with its field and its kinds. */
  const thing = () => rule().querySelector(".rule-panel-thing");
  const field = () => thing().querySelector('input[type="text"]');
  const kinds = () =>
    [...thing().querySelectorAll(".rule-panel-groups button")].map(
      (button) => button.textContent,
    );
  const shownKinds = () =>
    [
      ...thing().querySelectorAll(
        '.rule-panel-groups button[aria-pressed="true"]',
      ),
    ].map((button) => button.textContent);
  const cellsOf = (label) => [
    ...rule().querySelectorAll(
      `.rule-panel-pick[aria-label="${label}"] .pick-cell`,
    ),
  ];
  /** The names of the cells of the pick labelled `label`, each without its price in brackets. */
  const namesOf = (label) =>
    cellsOf(label).map((cell) =>
      cell.querySelector(".pick-cell-name").textContent.replace(/ \(.*\)$/, ""),
    );
  return {
    shown,
    rule,
    thing,
    field,
    kinds,
    shownKinds,
    cellsOf,
    namesOf,
    openCondition: () =>
      press(rule().querySelector(".condition-body > .button")),
    openMenu: (row) =>
      press(rule().querySelectorAll(".more-menu > .button")[row]),
    openAction: () =>
      press(rule().querySelector('button[aria-label^="Czynność"]')),
    press: (text) =>
      press(buttons().find((button) => button.textContent === text)),
    pressCell: (label, name) =>
      press(cellsOf(label)[namesOf(label).indexOf(name)]),
    type: (text) => typeInto(field(), text),
    rulesNow: () => shown.program.groups[0].rules[0],
  };
}

const ZAPAS = "Cel warunku";
const TARGET = "Cel czynności";

// Breaks: a pick that stands as one long list, names of kinds in another order, another kind than that
// of the held thing shown on open, or a field that takes the cursor by itself.
test("the pick of more than eight things holds a search field, the names of the kinds in a row and the things of the kind of the held thing", async () => {
  // decision: D-1018 "The names of the kinds stand in a row with the things of one kind under them, and when the pick opens, the kind of the thing the rule holds is shown."
  // decision: D-299 "The pick of a thing in the rule panel holds a search field where it shows more than eight things, the greyed ones counted, and none where it shows eight or fewer"
  await withPage(async (page) => {
    const at = await panel(page, stockOf("stick"), EXPLORE);
    await at.openCondition();
    const field = at.field();
    assert.equal(field.getAttribute("placeholder"), "szukaj rzeczy");
    assert.equal(field.value, "");
    assert.notEqual(page.document.activeElement, field);
    assert.deepEqual(at.kinds(), KINDS);
    assert.deepEqual(at.shownKinds(), ["Materiały i opał"]);
    assert.deepEqual(at.namesOf(ZAPAS), [
      "Patyk",
      "Mech",
      "Włókno",
      "Kamień",
      "Sznur",
      "Szczapa",
      "Zioło",
      "Skóra wilka",
      "Kieł wilka",
      "Futro niedźwiedzia",
      "Tusza wilka",
      "Tusza niedźwiedzia",
      "Mięso",
      "Ruda",
    ]);
  });
});

// Breaks: a name of a kind that changes the rule, or that does not change the things shown.
test("a click on the name of a kind shows its things and changes no rule", async () => {
  // decision: D-1018 "The names of the kinds stand in a row with the things of one kind under them"
  await withPage(async (page) => {
    const at = await panel(page, stockOf("stick"), EXPLORE);
    await at.openCondition();
    for (const [kind, things] of [
      [
        "Jedzenie",
        [
          "Jagoda",
          "Suszona jagoda",
          "Grzyb",
          "Zupa jagodowa",
          "Gorący wywar z mchu",
          "Grzyby z jagodami",
          "Gulasz",
          "Pemikan",
          "Polewka ziołowa",
          "Suszone mięso",
        ],
      ],
      ["Leczenie", ["Opatrunek", "Okład z ziół"]],
      ["Broń", ["Tłuk", "Kamienny nóż", "Włócznia", "Nóż z kła", "Miecz"]],
      [
        "Narzędzia",
        [
          "Pochodnia",
          "Toporek",
          "Krzesiwo",
          "Latarenka",
          "Kilof",
          "Żelazny kilof",
          "Osełka",
        ],
      ],
      [
        "Ubrania i osłony",
        [
          "Czapka z włókna",
          "Kaftan z włókna",
          "Nogawice z włókna",
          "Kaftan ze skóry",
          "Kaftan z futra",
          "Tarcza ze skóry",
          "Napierśnik",
          "Nosidło ze skóry",
        ],
      ],
    ]) {
      await at.press(kind);
      assert.deepEqual(at.shownKinds(), [kind]);
      assert.deepEqual(at.namesOf(ZAPAS), things, kind);
    }
    assert.equal(at.shown.commits, 0);
  });
});

// Breaks: a name of a kind that stands over no thing of the pick.
test("a kind from which the pick has no thing has no name in the row", async () => {
  await withPage(async (page) => {
    const at = await panel(
      page,
      { kind: "always" },
      {
        kind: "equip",
        item: "stick",
      },
    );
    await at.openAction();
    assert.deepEqual(at.kinds(), KINDS.slice(1));
  });
});

// Breaks: a search that keeps only the letters as typed, that tells „ł” from „l” or a capital from a
// small letter, that keeps the spaces at the ends, or that looks in the kind shown alone.
test("the typed text keeps the things of every kind whose name holds it, Polish letters as plain ones", async () => {
  // decision: D-299 "The search looks only at the names of the things, over all kinds of that pick, and does not distinguish Polish letters from plain ones, „ł” from „l” among them"
  await withPage(async (page) => {
    const at = await panel(page, stockOf("stick"), EXPLORE);
    await at.openCondition();
    for (const [typed, found] of [
      ["wlocz", ["Włócznia"]],
      ["  WŁÓCZ ", ["Włócznia"]],
      [
        "włó",
        [
          "Włókno",
          "Włócznia",
          "Czapka z włókna",
          "Kaftan z włókna",
          "Nogawice z włókna",
        ],
      ],
      ["noz", ["Kamienny nóż", "Nóż z kła"]],
    ]) {
      await at.type(typed);
      assert.deepEqual(at.namesOf(ZAPAS), found, typed);
      assert.deepEqual(at.shownKinds(), [], "no kind is selected");
    }
    assert.equal(at.shown.commits, 0);
  });
});

// Breaks: a search that looks in the price or in the description of a thing.
test("the search looks only at the name of a thing, not at its price or description", async () => {
  // decision: D-299 "The search looks only at the names of the things, over all kinds of that pick"
  await withPage(async (page) => {
    const at = await panel(page, { kind: "always" }, craft("rope"));
    await at.openAction();
    // The price of the club and of the spear names a stone, and descriptions speak of stone too.
    await at.type("kamie");
    assert.deepEqual(at.namesOf(TARGET), ["Kamienny nóż"]);
  });
});

// Breaks: an empty grid with no sentence, or the sentence with another text than the one typed.
test("a search that finds nothing says so and shows no thing", async () => {
  await withPage(async (page) => {
    const at = await panel(page, stockOf("stick"), EXPLORE);
    await at.openCondition();
    await at.type(" smok ");
    assert.deepEqual(at.namesOf(ZAPAS), []);
    assert.equal(
      at.thing().querySelector(".rule-panel-nothing").textContent,
      "Nic nie pasuje do „smok”.",
    );
  });
});

// Breaks: a deleted text that leaves every thing or the kind viewed before the search on screen, so
// that a thing picked from the results goes out of sight; a click on a kind that keeps the text.
test("after a pick among the results, deleting the text shows the kind of the thing the rule then holds, and a click on a kind clears the field", async () => {
  // decision: D-299 "The search looks only at the names of the things, over all kinds of that pick, and does not distinguish Polish letters from plain ones, „ł” from „l” among them; when the player deletes the text himself"
  await withPage(async (page) => {
    const at = await panel(page, stockOf("stick"), EXPLORE);
    await at.openCondition();
    await at.press("Jedzenie");
    await at.type("wlocz");
    await at.pressCell(ZAPAS, "Włócznia");
    assert.equal(at.rulesNow().condition.item, "spear");
    assert.equal(at.field().value, "wlocz", "the text stays");
    await at.type("");
    assert.deepEqual(at.shownKinds(), ["Broń"]);
    await at.type("wlocz");
    await at.press("Leczenie");
    assert.equal(at.field().value, "");
    assert.deepEqual(at.namesOf(ZAPAS), ["Opatrunek", "Okład z ziół"]);
  });
});

// Breaks: a field or a kind carried over to the pick of another condition or action.
test("after a change of the kind of the condition or of the action the field is empty and the kind of the held thing is shown", async () => {
  await withPage(async (page) => {
    const at = await panel(page, stockOf("spear"), EXPLORE);
    await at.openCondition();
    await at.type("miecz");
    await at.press("Teren");
    await at.press("Tu leży");
    await at.press("Plecak");
    await at.press("Zapas");
    assert.equal(at.rulesNow().condition.item, "stick");
    assert.equal(at.field().value, "");
    assert.deepEqual(at.shownKinds(), ["Materiały i opał"]);
  });
  await withPage(async (page) => {
    const at = await panel(page, { kind: "always" }, craft("spear"));
    await at.openAction();
    await at.type("miecz");
    await at.press("Zbieranie");
    await at.press("Wyrzuć");
    assert.equal(at.rulesNow().action.kind, "drop");
    assert.equal(at.rulesNow().action.item, "stick");
    assert.equal(at.field().value, "");
    assert.deepEqual(at.shownKinds(), ["Materiały i opał"]);
  });
});

// Breaks: a field or a kind of a deleted or moved away condition carried over to the pick of the one
// that takes its place in the list.
test("when another condition comes under the open pick, the field is empty and the kind of its thing is shown", async () => {
  // decision: D-1018 "The names of the kinds stand in a row with the things of one kind under them, and when the pick opens, the kind of the thing the rule holds is shown"
  const two = {
    connective: "all",
    parts: [stockOf("berry"), stockOf("spear")],
  };
  const touches = [
    (at) => at.press("Leczenie"),
    (at) => at.type("jag"),
    // A pick of a thing in the same condition, among the results, keeps the typed text (D-299).
    async (at) => {
      await at.type("jag");
      await at.pressCell(ZAPAS, "Suszona jagoda");
      assert.equal(at.field().value, "jag");
    },
  ];
  for (const [row, change] of [
    [0, "Usuń warunek"],
    [1, "Przesuń w górę"],
  ])
    for (const touch of touches)
      await withPage(async (page) => {
        const at = await panel(page, two, EXPLORE);
        await at.openCondition();
        await touch(at);
        await at.openMenu(row);
        await at.press(change);
        assert.equal(at.field().value, "");
        assert.deepEqual(at.shownKinds(), ["Broń"]);
      });
});

// Breaks: a pick that starts anew at every edit of the list.
test("a deletion of another row of the list keeps the typed text", async () => {
  await withPage(async (page) => {
    const parts = [stockOf("berry"), stockOf("spear")];
    const at = await panel(page, { connective: "all", parts }, EXPLORE);
    await at.openCondition();
    await at.type("jag");
    await at.openMenu(1);
    await at.press("Usuń warunek");
    assert.equal(at.rulesNow().condition.item, "berry");
    assert.equal(at.field().value, "jag");
  });
});

// Breaks: a field over a short pick, a count that leaves the greyed things out, or a count of the
// things the typed text keeps.
test("the field and the kinds stand over more than eight things, the greyed ones counted, and over no fewer", async () => {
  // decision: D-299 "The pick of a thing in the rule panel holds a search field where it shows more than eight things, the greyed ones counted, and none where it shows eight or fewer"
  // decision: D-1018 "Where an action or a condition of a rule takes a thing as its target and the pick shows more than eight things, the greyed ones counted, the pick sets them in named groups by kind"
  const eight = [
    "stick",
    "berry",
    "moss",
    "fiber",
    "stone",
    "rope",
    "club",
    "bandage",
  ];
  await withPage(async (page) => {
    const at = await panel(page, stockOf("stick"), EXPLORE, game(eight));
    await at.openCondition();
    assert.equal(at.cellsOf(ZAPAS).length, 8);
    assert.equal(at.rule().querySelector('input[type="text"]'), null);
    assert.doesNotMatch(at.rule().textContent, /Materiały i opał/);
  });
  await withPage(async (page) => {
    // The torch the rule holds is not known, so it stands greyed, the ninth thing.
    const at = await panel(page, stockOf("torch"), EXPLORE, game(eight));
    await at.openCondition();
    await at.type("pochod");
    assert.deepEqual(at.namesOf(ZAPAS), ["Pochodnia"]);
    assert.equal(
      at.cellsOf(ZAPAS)[0].getAttribute("aria-disabled"),
      "true",
      "greyed in the results too",
    );
    await at.type("");
    assert.deepEqual(at.kinds(), [
      "Jedzenie",
      "Leczenie",
      "Broń",
      "Narzędzia",
      "Materiały i opał",
    ]);
    assert.deepEqual(at.shownKinds(), ["Narzędzia"]);
  });
});

// Breaks: a field over the pick of the actions or of the conditions.
test("the picks of an action and of a condition hold no search field", async () => {
  // decision: D-299 "The pick of a thing in the rule panel holds a search field where it shows more than eight things, the greyed ones counted, and none where it shows eight or fewer; the picks of an action and of a condition hold none"
  await withPage(async (page) => {
    const at = await panel(page, { kind: "always" }, EXPLORE);
    await at.openCondition();
    assert.equal(at.rule().querySelector('input[type="text"]'), null);
    await at.openAction();
    assert.equal(at.rule().querySelector('input[type="text"]'), null);
  });
});
