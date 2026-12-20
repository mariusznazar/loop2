// The animation of the pick in the list of the program of a map run (D-518), on jsdom through
// tests/view/page-document.mjs: which row carries which mark, in which order the rows light, that a
// row the pick did not read, a skipped group's rules and a folded group's rules carry none, that a
// play asked for again starts anew, and what the game's own stylesheet gives the marks and the
// lighting under each setting for motion. jsdom runs no animation and reads no rule inside an
// `@media` of a feature (D-88), so the timing is read from the stylesheet's rules and the marks from
// the drawn list. The rows come from `readPick`, the function of the simulation that reads the pick
// (invariant rule-state-from-pick); every comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declarationsOf } from "./rule-reading.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readings.js";
import { readPick } from "../../dist/browser/sim/pick-reading.js";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const REAL_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
// No stick lies below 0, so this condition never holds.
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  groups,
  nextGroupId: 100,
  nextRuleId: 1000,
});

/** A map run at minute 0 of `content`, the Understanding holding everything the data lists. */
function runningWith(content) {
  const team = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return send(setProgram(team, content).state, SENT, REAL_MS).state;
}

// Group 1 is skipped with its rule unread; in group 2 rule 21 does not hold, rule 22 holds but no
// berry lies in the backpack, rule 23 wins; rule 24 and group 3 stand after the winner, unread.
const WINNING = program(
  group(1, NEVER, [rule(11, ALWAYS, EXPLORE)]),
  group(2, ALWAYS, [
    rule(21, NEVER, EXPLORE),
    rule(22, ALWAYS, EAT),
    rule(23, ALWAYS, EXPLORE),
    rule(24, ALWAYS, EXPLORE),
  ]),
  group(3, ALWAYS, [rule(31, ALWAYS, EXPLORE)]),
);

// No rule wins: every row the pick reads is marked and the reading ends after the last.
const NONE_WINS = program(
  group(1, ALWAYS, [rule(11, ALWAYS, EAT)]),
  group(2, NEVER, [rule(21, ALWAYS, EXPLORE)]),
  group(3, ALWAYS, [rule(31, NEVER, EXPLORE)]),
  group(4, ALWAYS, []),
);

/**
 * Draws the list of the copy of the map run in `state`, with the pick `play` asked for and the groups
 * `folded`; `show(play, folded)` draws it again in the same root.
 */
async function draw({ document }, state, play, folded = []) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (nextPlay, nextFolded = folded) =>
    inAct(() =>
      root.render(
        createElement(RuleListView, {
          state,
          program: state.run.copy.program,
          counts: null,
          folded: nextFolded,
          signs: ruleSigns(state),
          pick: nextPlay,
          onCommit: () => {},
          onOpen: () => {},
          onFoldedChange: () => {},
        }),
      ),
    );
  await show(play);
  return { container, show };
}

/** The play of the pick of `state`: the rows its function reads, as the `round`th play. */
const playOf = (state, round = 1) => ({ round, rows: readPick(state) });

/** The row an element stands in, as „group 2” or „rule 21”. */
function rowName(element) {
  const row = element.closest("[data-rule], .rule-list-header");
  if (row.hasAttribute("data-rule"))
    return `rule ${row.getAttribute("data-rule")}`;
  return `group ${row.closest("[data-group]").getAttribute("data-group")}`;
}

/** Every mark of the list in the order of the page: its row, its words and the step it lights at. */
const marks = (container) =>
  [...container.querySelectorAll(".scan-mark")].map((each) => [
    rowName(each),
    each.textContent,
    each.style.getPropertyValue("--scan-step"),
  ]);

// Catches a mark left off a row the pick read, a mark on a row it did not (a rule after the winner, a
// rule of a skipped group, the group after the winner), a wrong word for what the pick found, and
// rows lit out of the order the pick reads them in.
test("each row the pick reads carries what it found, in the order it reads them, up to the rule that wins", async () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  await withPage(async (page) => {
    const state = runningWith(WINNING);
    const { container } = await draw(page, state, playOf(state));
    assert.deepEqual(marks(container), [
      ["group 1", "grupa pominięta", "0"],
      ["group 2", "grupa spełniona", "1"],
      ["rule 21", "✗ nie pasuje", "2"],
      ["rule 22", "✗ nie może ruszyć", "3"],
      ["rule 23", "✓ wygrywa", "4"],
    ]);
  });
});

// Catches an animation that stops at a rule that does not exist, marks a winner where none wins, or
// leaves the rows after the last one read unmarked while the pick read them.
test("where no rule wins every row the pick reads is marked and none carries „✓ wygrywa”", async () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  await withPage(async (page) => {
    const state = runningWith(NONE_WINS);
    assert.equal(ruleSigns(state).judgement.winner, null, "precondition");
    const { container } = await draw(page, state, playOf(state));
    assert.deepEqual(marks(container), [
      ["group 1", "grupa spełniona", "0"],
      ["rule 11", "✗ nie może ruszyć", "1"],
      ["group 2", "grupa pominięta", "2"],
      ["group 3", "grupa spełniona", "3"],
      ["rule 31", "✗ nie pasuje", "4"],
      ["group 4", "grupa spełniona", "5"],
    ]);
  });
});

// Catches a mark the list works out itself: the words follow the rows it is given, so a row the
// function of the simulation did not read is never marked.
test("the list marks the rows it is given and no others", async () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  await withPage(async (page) => {
    const state = runningWith(WINNING);
    const { container } = await draw(page, state, {
      round: 1,
      rows: [{ kind: "group", id: 2, found: "holds" }],
    });
    assert.deepEqual(marks(container), [["group 2", "grupa spełniona", "0"]]);
  });
});

// Catches marks drawn where nothing asked for the animation, which is every drawing of the list
// until a later slice asks.
test("a list nothing asks to play draws no mark and no lighting", async () => {
  await withPage(async (page) => {
    const state = runningWith(WINNING);
    for (const play of [undefined, null]) {
      const { container } = await draw(page, state, play);
      assert.equal(
        container.querySelectorAll(".scan-mark, .scan-light, .scanning").length,
        0,
      );
    }
  });
});

// Catches the lighting run counted over rows that are not on the screen: a folded group's rules take
// steps of the run, so the lighting waits a row's time at each of them before the next row lights.
test("the steps count the rows the list shows, a folded group's rules taking none", async () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  await withPage(async (page) => {
    const state = runningWith(NONE_WINS);
    const { container, show } = await draw(page, state, playOf(state), [1]);
    assert.deepEqual(marks(container), [
      ["group 1", "grupa spełniona", "0"],
      ["group 2", "grupa pominięta", "1"],
      ["group 3", "grupa spełniona", "2"],
      ["rule 31", "✗ nie pasuje", "3"],
      ["group 4", "grupa spełniona", "4"],
    ]);
    await show(playOf(state), []);
    assert.deepEqual(
      marks(container).map(([, , step]) => step),
      ["0", "1", "2", "3", "4", "5"],
      "unfolded, the rule of group 1 takes its step again",
    );
  });
});

// Catches a play asked for again that lets the lighting run on from where it stood: the marks and the
// lights of a new round are new elements, so the stylesheet's animation begins anew from the top, and
// the same round drawn again keeps its elements, so a drawing that is no new play does not restart it.
test("a play asked for again starts anew from the top, and the same play drawn again does not", async () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top"
  await withPage(async (page) => {
    const state = runningWith(WINNING);
    const { container, show } = await draw(page, state, playOf(state, 1));
    const first = [...container.querySelectorAll(".scan-mark, .scan-light")];
    assert.ok(first.length > 0, "precondition: the first play drew marks");

    await show(playOf(state, 1));
    const again = [...container.querySelectorAll(".scan-mark, .scan-light")];
    assert.ok(
      again.length === first.length &&
        again.every((each, at) => each === first[at]),
      "the same play keeps its elements",
    );

    await show(playOf(state, 2));
    const second = [...container.querySelectorAll(".scan-mark, .scan-light")];
    assert.equal(second.length, first.length);
    assert.ok(
      second.every((each) => !first.includes(each)),
      "a new play draws every mark and light anew",
    );
    assert.deepEqual(
      marks(container).map(([, , step]) => step),
      ["0", "1", "2", "3", "4"],
      "and its steps begin at the top",
    );
  });
});

// Catches a row that carries a mark and no light, or the reverse: each row the pick read has one of
// each, and stands marked as scanning, which the stylesheet gives the place its light is drawn in.
test("every row read carries a light as well as its mark, and stands marked as scanning", async () => {
  await withPage(async (page) => {
    const state = runningWith(WINNING);
    const { container } = await draw(page, state, playOf(state));
    const rows = [
      ...container.querySelectorAll(".rule-list-header, .rule-list-row"),
    ];
    const scanning = rows.filter((row) => row.classList.contains("scanning"));
    assert.deepEqual(
      scanning.map((row) => row.querySelectorAll(".scan-light").length),
      [1, 1, 1, 1, 1],
    );
    assert.equal(
      container.querySelectorAll(".scan-mark").length,
      scanning.length,
    );
  });
});

/** The declarations the game's stylesheet gives `property` of an element, by media block. */
async function stylesheetOf(property, tag, classes) {
  let found = null;
  await withPage(({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const parent = document.createElement("li");
    parent.className = "rule-list-row scanning";
    const element = document.createElement(tag);
    element.className = classes;
    parent.append(element);
    document.body.append(parent);
    found = declarationsOf(style.sheet, element, property);
  });
  return found;
}

// Catches a play that hides its marks or runs its lighting under the setting for reduced motion: there
// every mark stands at once and no lighting runs, so nothing is hidden, animated or lit outside the
// block of the setting that allows motion (D-518 with the plan's choice of the tempo).
test("under reduced motion every mark stands at once and no light runs: hiding and animation are inside the block that allows motion alone", async () => {
  const hidden = await stylesheetOf("visibility", "span", "scan-mark");
  assert.deepEqual(hidden, [
    { media: "(prefers-reduced-motion: no-preference)", value: "hidden" },
  ]);
  const markAnimation = await stylesheetOf("animation", "span", "scan-mark");
  assert.deepEqual(
    markAnimation.map((each) => each.media),
    ["(prefers-reduced-motion: no-preference)"],
  );
  const display = await stylesheetOf("display", "span", "scan-light");
  assert.deepEqual(display, [
    { media: null, value: "none" },
    { media: "(prefers-reduced-motion: no-preference)", value: "block" },
  ]);
});

// Catches a lighting run slower or faster than the plan's choice, 900 ms a row, or one that does not
// wait a row's time for each step before its row: the delay is the step times the time of a row.
test("a row lights 900 ms after the row before it: the delay of its mark and light is its step times 900 ms", async () => {
  const time = await stylesheetOf("--scan-row-time", "span", "scan-mark");
  assert.deepEqual(time, [{ media: null, value: "900ms" }]);
  for (const classes of ["scan-mark", "scan-light"]) {
    const [animation] = await stylesheetOf("animation", "span", classes);
    assert.ok(
      animation.value.includes("calc(var(--scan-step) * var(--scan-row-time))"),
      `${classes} waits its step times the time of a row`,
    );
  }
});
