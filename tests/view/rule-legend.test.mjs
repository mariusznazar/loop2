// The legend of the colours of the rules over the list of the program of the screen of a map run (D-486),
// on jsdom through tests/view/page-document.mjs (D-264): the program panel is built as the game builds it,
// with the setting of the switch „Objaśnienia” over a lasting storage of the case, and a case reads where
// the legend stands, what it names and when it goes. The contract of the markup these cases hold: the
// legend is one element `.rule-legend` holding four elements `.rule-legend-item`, each of which starts
// with an element `.rule-legend-swatch`, the sample of its colour and no text, and goes on with the
// words of its state. The words are the mockup's own, `program.html` line 227, which the task names
// as the source of the words of the legend (To do, point 11); which colour each sample takes, the dashed
// frame and where the legend breaks into lines are the stylesheet's and the browser check's (D-88).
// Every comparison is of plain data (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const rule = (id, action) => ({ id, condition: ALWAYS, action });
const WORDS = [
  "teraz — ta czynność trwa",
  "warunek spełniony; tło — ta reguła wygrywa i będzie następna",
  "spełniony, ale nie może ruszyć",
  "warunek niespełniony",
];
const SWITCH = "Objaśnienia";

/** A game on the screen of a map run, whose program holds three rules of „Zawsze”. */
function runningGame() {
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const set = setProgram(created, {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 100,
    nextRuleId: 1000,
    groups: [
      {
        id: 1,
        name: "Group 1",
        condition: ALWAYS,
        rules: [
          rule(7, { kind: "explore" }),
          rule(8, { kind: "wander" }),
          rule(9, { kind: "eat", item: "berry" }),
        ],
      },
    ],
  }).state;
  return send(set, SENT, REAL_MS).state;
}

/** A lasting storage of the page in a map, holding `stored`. */
function storageOf(stored) {
  const kept = new Map(Object.entries(stored));
  return {
    getItem: (key) => kept.get(key) ?? null,
    setItem: (key, value) => kept.set(key, value),
  };
}

/**
 * The program panel of `mode` showing `state` in a page area `width` px wide, its setting of the switch
 * „Objaśnienia” read from a storage holding `stored`.
 */
async function panelOf({ root, window }, state, mode, width, stored = {}) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  const panel = createProgramPanel(
    { descriptions: openDescriptionsSetting(storageOf(stored)) },
    mode,
  );
  root.append(panel.element);
  await inAct(() => panel.update(state, []));
  return panel;
}

const legendsIn = (element) => [...element.querySelectorAll(".rule-legend")];
const switchIn = (element) =>
  [...element.querySelectorAll("button")].find(
    (button) =>
      button.textContent === SWITCH && button.closest(".rule-panel") === null,
  );
const before = (first, second) =>
  (first.compareDocumentPosition(second) &
    first.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING) !==
  0;
const doneOf = (element) =>
  [...element.querySelectorAll(".rule-panel button")].find(
    (button) => button.textContent === "Gotowe",
  );

// Breaks: a legend with a state fewer or more; a state with no sample of its colour beside it; a legend
// standing under the groups or beside the heading instead of over the list; a legend that the phone
// layout does not show.
for (const width of [1280, 360]) {
  test(`at a page area ${width} px wide the legend stands over the list of the screen of a map run: four states, each beside a sample of its colour`, async () => {
    // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288)"
    // decision: D-486 "The legend names, each beside a swatch of its colour, the states a rule's row shows during a map run"
    await withPage(async (page) => {
      const panel = await panelOf(page, runningGame(), "run", width);
      const [legend, ...more] = legendsIn(panel.element);
      assert.ok(legend, "the legend stands");
      assert.deepEqual(more, [], "once");
      assert.equal(
        switchIn(panel.element)?.getAttribute("aria-pressed"),
        "true",
      );
      const items = [...legend.querySelectorAll(".rule-legend-item")];
      assert.deepEqual(
        items.map((item) => item.textContent.trim()),
        WORDS,
      );
      for (const item of items) {
        const [swatch, ...samples] = item.querySelectorAll(
          ".rule-legend-swatch",
        );
        assert.deepEqual(samples, [], "one sample for each state");
        assert.equal(item.firstElementChild, swatch, "the sample comes first");
        assert.equal(swatch.textContent, "");
      }
      assert.ok(
        before(legend, panel.element.querySelector("[data-group]")),
        "the legend stands over the list",
      );
      assert.ok(
        panel.element.querySelector("[data-rule]"),
        "precondition: the list stands",
      );
      await inAct(() => panel.dispose());
    });
  });
}

// Breaks: a legend on Programy, where the rules show no state; one that stays where the switch is on.
for (const width of [1280, 360]) {
  test(`at a page area ${width} px wide Programy holds no legend, with „Objaśnienia” on`, async () => {
    // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288)"
    await withPage(async (page) => {
      const panel = await panelOf(page, newKnowingGame(), "programs", width);
      assert.equal(
        switchIn(panel.element)?.getAttribute("aria-pressed"),
        "true",
        "precondition: the switch is on",
      );
      assert.ok(
        panel.element.querySelector(".rule-list"),
        "precondition: the list stands",
      );
      assert.deepEqual(legendsIn(panel.element), []);
      await inAct(() => panel.dispose());
    });
  });
}

// Breaks: a switch that leaves the legend standing when it is off, a legend that stays off after the
// switch is on again, or one that a setting stored off does not take away at the start.
test("with „Objaśnienia” off there is no legend, and the switch brings it and takes it away", async () => {
  // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288)"
  await withPage(async (page) => {
    const panel = await panelOf(page, runningGame(), "run", 1280);
    assert.equal(legendsIn(panel.element).length, 1);
    await press(switchIn(panel.element));
    assert.equal(switchIn(panel.element).getAttribute("aria-pressed"), "false");
    assert.deepEqual(legendsIn(panel.element), []);
    await press(switchIn(panel.element));
    assert.equal(legendsIn(panel.element).length, 1);
    await inAct(() => panel.dispose());
  });
  await withPage(async (page) => {
    const panel = await panelOf(page, runningGame(), "run", 1280, {
      "loop2-descriptions-1": "off",
    });
    assert.equal(switchIn(panel.element).getAttribute("aria-pressed"), "false");
    assert.deepEqual(legendsIn(panel.element), []);
    assert.ok(
      panel.element.querySelector("[data-rule]"),
      "precondition: the list stands without it",
    );
    await inAct(() => panel.dispose());
  });
});

// Breaks: a legend over the editing of a rule, or one that does not come back with the list.
test("the legend does not stand while the editing of a rule stands in place of the list, and stands again with the list", async () => {
  // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288)"
  for (const width of [1280, 360]) {
    await withPage(async (page) => {
      const panel = await panelOf(page, runningGame(), "run", width);
      assert.equal(legendsIn(panel.element).length, 1);
      await press(panel.element.querySelector('[data-rule="8"]'));
      assert.ok(
        panel.element.querySelector(".rule-panel"),
        "precondition: the editing stands",
      );
      assert.deepEqual(legendsIn(panel.element), []);
      assert.equal(
        switchIn(panel.element)?.getAttribute("aria-pressed"),
        "true",
        "the switch stays in sight over the editing",
      );
      await press(doneOf(panel.element));
      assert.equal(panel.element.querySelector(".rule-panel"), null);
      assert.equal(legendsIn(panel.element).length, 1);
      await inAct(() => panel.dispose());
    });
  }
});
