// The panel's side of the advice of a common condition (D-810): what the program panel reports to the tracker of the
// hints and which part of the list it marks for the step, on jsdom through tests/view/page-document.mjs (D-264). What the
// tracker does with the report is tests/view/tutorial-shared-condition.test.mjs's; where the step lies is the browser's.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { sharedConditionAdvice } from "../../dist/browser/view/shared-condition-words.js";
import { nextLayoutAdvice } from "../../dist/browser/view/tutorial-shared.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
// No stick lies in the backpack at the start, so the condition holds.
const FEW_STICKS = { kind: "itemBelow", item: "stick", value: 5 };
// A combat action outside combat cannot start, so the bar of its row is amber in the copy (D-308, D-309).
const KICK = { kind: "kick" };

const rules = (first, condition) =>
  [0, 1, 2].map((offset) => ({
    id: first + offset,
    condition,
    action: KICK,
  }));
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups: groups.map(([id, held]) => ({
    id,
    name: `Grupa ${id}`,
    condition: ALWAYS,
    rules: held,
  })),
});

/** Ala whose program 1 is `saved`, and in a map run on it where `running`. */
function game(saved, running) {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  state = setProgram(state, saved).state;
  return running
    ? send(state, { mapId: "forest", characterId: 1 }, CLOCK_MS).state
    : state;
}

/** Builds the panel of `mode` over `state` and runs `body` with it and the reports of the advice it made. */
async function onPanel(state, mode, body) {
  await withPage(async ({ root }) => {
    const reports = [];
    const refused = () => {
      throw new Error("the case changes no game");
    };
    const panel = createProgramPanel(
      {
        editCopy: refused,
        editProgram: refused,
        createProgram: refused,
        renameProgram: refused,
        deleteProgram: refused,
        saveCopy: refused,
        saveCopyAsNew: refused,
        discardCopy: refused,
        switchProgram: refused,
        hints: {
          report: (report) => {
            if (report.layout !== undefined) reports.push(report.layout);
          },
        },
      },
      mode,
    );
    root.append(panel.element);
    await inAct(() => panel.update(state, []));
    await body(panel.element, reports);
    await inAct(() => panel.dispose());
  });
}

const click = (target) => {
  assert.ok(target, "what the case clicks stands");
  return inAct(() => target.click());
};
const buttonNamed = (root, name) =>
  [...root.querySelectorAll("button")].find(
    (button) =>
      button.textContent === name || button.getAttribute("aria-label") === name,
  );
const markedRules = (root) =>
  [...root.querySelectorAll('[data-tutorial="sharedRule"]')].map((element) =>
    element.closest("[data-rule]").getAttribute("data-rule"),
  );

const ONE_GROUP = program([1, rules(10, FEW_STICKS)]);

// Catches the advice beginning on entry to the screen, or not beginning when an editing closes.
test("the panel reports a closed editing with the advice of its program, and not the entry to the screen", () =>
  onPanel(game(ONE_GROUP, false), "programs", async (element, reports) => {
    assert.equal(
      reports.some((report) => report.closed === true),
      false,
    );
    await click(element.querySelector('[data-rule="11"]'));
    await click(buttonNamed(element, "Gotowe"));
    const closed = reports.filter((report) => report.closed === true);
    assert.equal(closed.length, 1);
    assert.equal(closed[0].owner, "programs");
    assert.equal(closed[0].advice?.firstRuleId, 10);
  }));

// Catches the step lit at a row of a folded group, which is not drawn, while another fitting group stands unfolded.
test("folding the first fitting group moves the advice and its mark to the next one", () =>
  onPanel(
    game(
      program(
        [1, rules(10, FEW_STICKS)],
        [2, rules(20, { kind: "itemBelow", item: "stick", value: 7 })],
      ),
      false,
    ),
    "programs",
    async (element, reports) => {
      assert.deepEqual(markedRules(element), ["10"]);
      await click(buttonNamed(element, "Zwiń grupę"));
      assert.equal(reports.at(-1).advice.firstRuleId, 20);
      assert.deepEqual(markedRules(element), ["20"]);
    },
  ));

// Catches the text of the step naming the condition of one group while the step stands at a rule of another.
test("the step's text names the condition of the rule it marks, also once the first group folds", () =>
  onPanel(
    game(
      program(
        [1, rules(10, FEW_STICKS)],
        [2, rules(20, { kind: "itemBelow", item: "stick", value: 7 })],
      ),
      false,
    ),
    "programs",
    async (element, reports) => {
      const assertTextNamesMarkedRule = (marked) => {
        assert.deepEqual(markedRules(element), [marked], "precondition");
        const condition = element.querySelector(
          `[data-rule="${marked}"] .rule-condition`,
        ).textContent;
        const text = sharedConditionAdvice(
          reports.reduce(nextLayoutAdvice, null).advice,
          HINTS.sharedCondition,
        );
        assert.ok(
          text.includes(`„${condition}”`),
          `the step at rule ${marked}, „${condition}”, says: ${text}`,
        );
      };
      await click(element.querySelector('[data-rule="11"]'));
      await click(buttonNamed(element, "Gotowe"));
      assertTextNamesMarkedRule("10");
      await click(buttonNamed(element, "Zwiń grupę"));
      assertTextNamesMarkedRule("20");
    },
  ));

// Catches the row of a map run losing the mark of the advice where its bar is amber and carries the mark of the amber bar.
test("the advice marks its first rule in a map run whose rule bar is amber", () =>
  onPanel(game(ONE_GROUP, true), "run", async (element) => {
    const row = element.querySelector('[data-rule="10"]');
    assert.equal(row.getAttribute("data-tutorial"), "amberBar", "precondition");
    assert.deepEqual(markedRules(element), ["10"]);
  }));

// Catches the advice staying with a panel that left the screen.
test("a panel that is taken away reports no advice", async () => {
  let held;
  await onPanel(
    game(ONE_GROUP, false),
    "programs",
    async (element, reports) => {
      held = reports;
    },
  );
  assert.deepEqual(held.at(-1), { owner: "programs", advice: null });
});
