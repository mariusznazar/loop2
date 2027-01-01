// How the list of rules comes back once an editing closes (D-1220, D-1221) on jsdom through
// tests/view/page-document.mjs: where it stands in the window, and the frame and the line at what the
// player has just changed, over the acts the game gives both program panels. jsdom lays nothing out, so
// `laidOut` gives the parts of the list their places on a page that scrolls. How the marks look and
// fade on a real screen is the browser check's (D-88); here the stylesheet is read for what it declares.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { drawnMarks } from "../../dist/browser/view/change-marks.js";
import { button, wired } from "./function-panel.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declared, rulesUnder } from "./stylesheet-rules.mjs";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  below,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";

const SCREENS = ["programs", "run"];
const MOTION = "(prefers-reduced-motion: no-preference)";
const COLD = below("temperatureBelow", 35);
const USE = { use: 5 };
const PACK = functionOf(5, "Zdobądź", [
  rule(1, COLD, EXPLORE),
  rule(2, ALWAYS, WANDER),
]);

/** „Pierwsza” with 20 rules, the 20th the use of a function; „Druga” with rule 21; „Pusta” with none. */
function long() {
  const rules = Array.from({ length: 20 }, (_, at) =>
    rule(at + 1, COLD, at === 19 ? USE : EXPLORE),
  );
  const group = (id, name, held) => ({
    id,
    name,
    condition: ALWAYS,
    rules: held,
  });
  return {
    ...programOf(rules),
    groups: [
      group(1, "Pierwsza", rules),
      group(2, "Druga", [rule(21, COLD, EXPLORE)]),
      group(3, "Pusta", []),
    ],
    nextGroupId: 4,
    nextRuleId: 22,
  };
}

const ROW = 40;
const HEIGHT = 600;
const PARTS =
  ".rule-list-header, .rule-list-row, .rule-list-empty, .rule-list-actions, .change-line";

/**
 * Lays the page out: the list starts 200 px under the top of the page, 30 px lower while the line
 * „Niezapisane zmiany.” stands over it, and its parts stand one under another, 40 px high each, the
 * line of a deletion with no height; what is hidden has no box. `bar` is the height of a bar of tabs stuck
 * to the top, and `sign` that of the row of a journey that waits (D-1472), which stands over that bar.
 */
function laidOut(window, bar = 0, sign = 0) {
  const { document, Element } = window;
  const page = { top: 0 };
  Object.defineProperty(window, "innerHeight", { value: HEIGHT });
  if (bar > 0) {
    const tabs = document.createElement("div");
    tabs.className = "tab-bar";
    document.body.prepend(tabs);
  }
  if (sign > 0) {
    const row = document.createElement("div");
    row.className = "journey-sign";
    document.body.prepend(row);
  }
  const box = (top, height) => ({ top, bottom: top + height, height });
  Element.prototype.getBoundingClientRect = function () {
    if (this.closest("[hidden]") !== null) return box(0, 0);
    if (this.matches(".journey-sign")) return box(0, sign);
    if (this.matches(".tab-bar")) return box(sign, bar);
    const unsaved = document.body.textContent.includes("Niezapisane zmiany.");
    const start = 200 + (unsaved ? 30 : 0) - page.top;
    if (this.matches(".rule-list, .rule-panel")) return box(start, 0);
    let top = start;
    for (const part of document.querySelectorAll(PARTS)) {
      const height = part.matches(".change-line") ? 0 : ROW;
      if (part === this) return box(top, height);
      top += height;
    }
    return box(0, 0);
  };
  window.scrollBy = ({ top }) => {
    page.top = Math.max(0, page.top + top);
  };
  Element.prototype.scrollIntoView = function () {
    page.top += this.getBoundingClientRect().top;
  };
  return page;
}

/** The panel of `mode` over `program` with the function, on a page laid out, scrolled to `top`. */
async function shown(
  page,
  mode,
  { program = long(), top = 0, bar = 0, sign = 0 } = {},
) {
  const programs = [saved(1, "A", program), saved(2, "B", program)];
  const start = gameWith(programs, [PACK]);
  const state =
    mode === "run"
      ? send(start, { mapId: "forest", characterId: 1 }, 1760000000000).state
      : start;
  const held = await wired(page, state, mode);
  held.scroll = laidOut(page.window, bar, sign);
  held.scroll.top = top;
  held.focused = () => page.document.activeElement;
  return held;
}

const inner = (own) => innerRuleId({ user: 20, inner: own });
const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const headerOf = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header`);
const topOf = (element) => element.getBoundingClientRect().top;
const tap = (held, text) => press(button(held.root, text));
const fold = (held, id) =>
  press(headerOf(held.root, id).querySelector(".collapser"));
const unfoldUse = (held) =>
  press(rowOf(held.root, 20).querySelector(".collapser"));

/** Types `value` as the number of the open rule's one condition. */
async function number(held, value) {
  if (held.root.querySelector(".condition-open input") === null)
    await press(held.root.querySelector(".condition-body > .button"));
  const field = held.root.querySelector(".condition-open input");
  await inAct(() => field.focus());
  await typeInto(field, value);
  await inAct(() => field.blur());
}

/** Types `name` as the name of the open group. */
async function rename(held, name) {
  const field = held.root.querySelector('input[aria-label="Nazwa grupy"]');
  await inAct(() => field.focus());
  await typeInto(field, name);
  await inAct(() => field.blur());
}

/** What stands framed: the numbers of rules, and those of groups as „G1”. */
const framed = (root) =>
  [...root.querySelectorAll(".change-frame")].map(({ parentElement: at }) =>
    at.matches(".rule-list-header")
      ? `G${at.closest("[data-group]").dataset.group}`
      : at.dataset.rule,
  );

/** What stands before and after the one line of a deletion, or null where none stands. */
function lineBetween(root) {
  const lines = [...root.querySelectorAll(".change-line")];
  assert.ok(lines.length <= 1, "one line at most");
  if (lines.length === 0) return null;
  const parts = [...root.querySelectorAll(PARTS)];
  const at = parts.indexOf(lines[0]);
  return [parts[at - 1], parts[at + 1]].map((part) => {
    if (part === undefined) return undefined;
    if (part.matches(".rule-list-row")) return part.dataset.rule;
    return part.matches(".rule-list-header")
      ? `G${part.closest("[data-group]").dataset.group}`
      : part.textContent;
  });
}

const CLOSINGS = [
  ["„Gotowe”", (held) => tap(held, "Gotowe")],
  ["„← Program”", (held) => tap(held, "← Program")],
  [
    "Escape",
    (held) =>
      inAct(() =>
        button(held.root, "← Program").dispatchEvent(
          new globalThis.window.KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true,
          }),
        ),
      ),
  ],
];

for (const mode of SCREENS) {
  // Breaks: a list that comes back at the top of its editing, one pushed down by the line of the
  // unsaved changes, and one scrolled to the row of a rule that stands in sight.
  test(`however the editing closes, the list stands where the player last saw it, with the focus on the row (${mode})`, async () => {
    // decision: D-1220 "Once the player closes an editing, the list stands in the window where the player last saw it, that is, where it stood as the editing opened, and after „Kopiuj regułę”"
    for (const [way, close] of CLOSINGS)
      await withPage(async (page) => {
        const held = await shown(page, mode, { top: 500 });
        const before = topOf(rowOf(held.root, 15));
        await press(rowOf(held.root, 15));
        assert.equal(held.scroll.top, 200, "the editing took the top");
        await number(held, "36");
        await close(held);
        assert.equal(topOf(rowOf(held.root, 15)), before, way);
        assert.equal(held.focused(), rowOf(held.root, 15), way);
        assert.deepEqual(framed(held.root), ["15"], way);
      });
  });

  // Breaks: „+ reguła” whose editing opens after the list has already moved for the new row.
  test(`a rule just added comes back framed, in the list where it stood as the player pressed „+ reguła” (${mode})`, async () => {
    // decision: D-1221 "A rule added, a copy and a group made a function have it with no other change too"
    await withPage(async (page) => {
      const held = await shown(page, mode, { top: 700 });
      const list = held.root.querySelector(".rule-list");
      const before = topOf(list);
      await press(
        button(held.root.querySelector('[data-group="1"]'), "+ reguła"),
      );
      await tap(held, "Gotowe");
      assert.equal(topOf(held.root.querySelector(".rule-list")), before);
      assert.deepEqual(framed(held.root), ["22"]);
      assert.equal(held.focused(), rowOf(held.root, 22));
    });
  });

  // Breaks: the place taken anew at the editing of the copy, which opens with no list before it, and the
  // original framed with no change of its own, or left bare with one.
  test(`after „Kopiuj regułę” the list stands as before the first editing, the copy framed and the original only if it changed (${mode})`, async () => {
    // decision: D-1220 "Once the player closes an editing, the list stands in the window where the player last saw it, that is, where it stood as the editing opened, and after „Kopiuj regułę”, which opens the editing of the copy at once, where it stood as the first of these editings opened."
    // decision: D-1221 "A rule added, a copy and a group made a function have it with no other change too, the original of a copy only where it was changed"
    for (const changed of [false, true])
      await withPage(async (page) => {
        const held = await shown(page, mode, { top: 300 });
        const before = topOf(rowOf(held.root, 10));
        await press(rowOf(held.root, 10));
        if (changed) await number(held, "36");
        await tap(held, "Kopiuj regułę");
        await tap(held, "Gotowe");
        assert.equal(topOf(rowOf(held.root, 10)), before);
        assert.deepEqual(framed(held.root), changed ? ["10", "22"] : ["22"]);
      });
  });

  // Breaks: a mark that says the player changed what stands as it was, and none for one that did not.
  test(`an editing with no change, or with a change undone, marks nothing (${mode})`, async () => {
    // decision: D-1221 "An editing that closes with the rule or the group as it was as it opened marks nothing, one with a change made and undone among them."
    await withPage(async (page) => {
      const held = await shown(page, mode);
      await press(rowOf(held.root, 2));
      await tap(held, "Gotowe");
      assert.deepEqual(framed(held.root), []);
      await press(rowOf(held.root, 2));
      await number(held, "36");
      await number(held, "35");
      await tap(held, "Gotowe");
      assert.deepEqual(framed(held.root), []);
      await press(headerOf(held.root, 1));
      await rename(held, "Inna");
      await rename(held, "Pierwsza");
      await tap(held, "Gotowe");
      assert.deepEqual(framed(held.root), []);
      assert.equal(lineBetween(held.root), null);
    });
  });

  // Breaks: a changed group marked at its rules, the rule of a folded group marked nowhere, and a copied
  // group or one made a function that comes back bare.
  test(`the header of a group has the frame of the group, and of a rule in it while it is folded (${mode})`, async () => {
    // decision: D-1221 "The frame stands in the row of a rule and in the header of a rule group, and for a rule in a folded group in the header of that group."
    await withPage(async (page) => {
      const held = await shown(page, mode);
      await press(headerOf(held.root, 2));
      await rename(held, "Inna");
      await tap(held, "Gotowe");
      assert.deepEqual(framed(held.root), ["G2"]);
      await press(headerOf(held.root, 2));
      await tap(held, "Kopiuj z regułami");
      assert.deepEqual(framed(held.root), ["G4"]);
      await press(headerOf(held.root, 2));
      await tap(held, "Zrób z tego funkcję");
      await tap(held, "Utwórz funkcję");
      assert.deepEqual(framed(held.root), ["G2"]);

      await press(rowOf(held.root, 3));
      await number(held, "36");
      await tap(held, "Gotowe");
      await fold(held, 1);
      assert.deepEqual(framed(held.root), ["G1"]);
    });
  });

  // Breaks: „Rozwiń na reguły” taken for a deletion, and one rule of several marked.
  test(`after „Rozwiń na reguły” each rule in the place of the use has the frame, and no line stands (${mode})`, async () => {
    // decision: D-1221 "A rule added, a copy and a group made a function have it with no other change too, the original of a copy only where it was changed, and after „Rozwiń na reguły” every rule that took the place of the one unfolded."
    await withPage(async (page) => {
      const held = await shown(page, mode);
      await press(rowOf(held.root, 20));
      await tap(held, "Rozwiń na reguły");
      assert.deepEqual(framed(held.root), ["22", "23"]);
      assert.equal(lineBetween(held.root), null);
    });
  });

  // Breaks: a line at the wrong place of the list, one that marks a neighbour, and none at the ends of
  // the list, in an emptied group or at a folded one.
  test(`a deletion leaves one line where the rule or the group stood, and frames no neighbour (${mode})`, async () => {
    // decision: D-1221 "Where the player deleted the rule or the rule group in its editing, a line of the same colour, thickness and time stands in its place, thicker than the line between two rows, at the start and the end of the list too, above „Pusta grupa — przepuszcza dalej.” in a group left empty and under the header of a folded group, and the rows beside it have no frame."
    await withPage(async (page) => {
      const held = await shown(page, mode);
      const removed = async (id) => {
        await press(rowOf(held.root, id));
        await tap(held, "Usuń regułę");
        assert.deepEqual(framed(held.root), [], `after rule ${id}`);
        return lineBetween(held.root);
      };
      assert.deepEqual(await removed(1), ["G1", "2"]);
      assert.deepEqual(await removed(3), ["2", "4"]);
      assert.deepEqual(await removed(20), ["19", "+ reguła"]);
      assert.deepEqual(await removed(21), [
        "G2",
        "Pusta grupa — przepuszcza dalej.",
      ]);
      const without = async (id) => {
        await press(headerOf(held.root, id));
        await tap(held, "Usuń z regułami");
        assert.deepEqual(framed(held.root), [], `after group ${id}`);
        return lineBetween(held.root);
      };
      assert.deepEqual(await without(3), ["+ reguła", "+ grupa"]);
      assert.deepEqual(await without(1), [undefined, "G2"]);
      assert.deepEqual(await without(2), [undefined, "+ grupa"]);
    });
  });

  // Breaks: a copy deleted at once that leaves the original marked, or no line.
  test(`a copy deleted in its editing leaves the line in its place and the original bare unless it changed (${mode})`, async () => {
    await withPage(async (page) => {
      const held = await shown(page, mode);
      await press(rowOf(held.root, 4));
      await tap(held, "Kopiuj regułę");
      await tap(held, "Usuń regułę");
      assert.deepEqual(framed(held.root), []);
      assert.deepEqual(lineBetween(held.root), ["4", "5"]);
      assert.equal(held.focused(), rowOf(held.root, 5));
    });
  });

  // Breaks: the marks and the place lost in the rules of an unfolded function, or at the ways that close
  // the editing besides „Gotowe”.
  test(`a rule of an unfolded function comes back as a rule of the program does (${mode})`, async () => {
    await withPage(async (page) => {
      const held = await shown(page, mode, { top: 500 });
      await unfoldUse(held);
      const before = topOf(rowOf(held.root, inner(1)));
      await press(rowOf(held.root, inner(1)));
      await number(held, "36");
      await tap(held, "Gotowe");
      assert.equal(topOf(rowOf(held.root, inner(1))), before);
      assert.deepEqual(framed(held.root), [String(inner(1))]);
      await press(rowOf(held.root, inner(1)));
      await tap(held, "Usuń regułę");
      assert.deepEqual(lineBetween(held.root), ["20", String(inner(2))]);
      await press(rowOf(held.root, inner(2)));
      await tap(held, "Kopiuj regułę");
      await tap(held, "Gotowe");
      assert.deepEqual(framed(held.root), [String(inner(3))]);
    });
  });
}

// Breaks: a function opened on its own whose list draws no mark.
test("a function opened on its own marks a changed rule and the place of a deleted one", async () => {
  await withPage(async (page) => {
    const held = await shown(page, "programs");
    await inAct(() => held.panel.showFunction(5));
    assert.ok(held.root.querySelector(".function-editing"), "it stands");
    const rowAt = (own) =>
      rowOf(held.root, innerRuleId({ user: 0, inner: own }));
    held.scroll.top = 100;
    const before = topOf(rowAt(1));
    await press(rowAt(1));
    await number(held, "36");
    await tap(held, "← Funkcja");
    assert.equal(topOf(rowAt(1)), before);
    assert.equal(held.focused(), rowAt(1));
    assert.deepEqual(framed(held.root), ["-1"]);
    await press(rowAt(1));
    await tap(held, "Usuń regułę");
    assert.deepEqual(lineBetween(held.root), [undefined, "-2"]);
    await press(rowAt(2));
    await tap(held, "Usuń regułę");
    assert.deepEqual(lineBetween(held.root), [undefined, "+ reguła+ zmienna"]);
  });
});

// Breaks: a row left partly or wholly out of sight, or under the bar of tabs, and one in sight that moves.
test("a row that does not stand whole between the bar of tabs and the edge of the window goes to the middle between them", async () => {
  // decision: D-1220 "Where the row or the header that takes the focus, or the place of a deleted rule or rule group, does not stand there whole under the bars held at the top of the window, the list scrolls so that it stands in the middle of the window, the part those bars cover left out."
  const BAR = 48;
  const middle = (BAR + HEIGHT - ROW) / 2;
  // Rule 10 stands 600 px under the top of the page.
  for (const [top, expected] of [
    [560, middle],
    [552, 48],
    [40, 560],
    [41, 559],
    [39, middle],
  ])
    await withPage(async (page) => {
      const held = await shown(page, "programs", { top, bar: BAR });
      assert.equal(topOf(rowOf(held.root, 10)), 600 - top, "precondition");
      await press(rowOf(held.root, 10));
      await tap(held, "Gotowe");
      assert.equal(topOf(rowOf(held.root, 10)), expected, `from ${top}`);
    });
  await withPage(async (page) => {
    const held = await shown(page, "programs", { top: 0, bar: BAR });
    // Its header is the last part of the list wholly out of sight.
    await press(headerOf(held.root, 3));
    await tap(held, "Usuń z regułami");
    assert.equal(
      topOf(held.root.querySelector(".change-line")),
      (BAR + HEIGHT) / 2,
      "the place of the deleted group",
    );
  });
});

// Breaks: a row taken for one in sight under the row of a journey that waits, or under a bar of tabs that
// sticks at the foot of that row and no longer at the top edge of the window.
test("the row of a waiting journey counts with the bar of tabs under it as what hides a row of the list", async () => {
  // decision: D-1220 "Where the row or the header that takes the focus, or the place of a deleted rule or rule group, does not stand there whole under the bars held at the top of the window, the list scrolls so that it stands in the middle of the window, the part those bars cover left out."
  for (const [bars, held] of [
    [{ sign: 48 }, 48],
    [{ sign: 48, bar: 52 }, 100],
  ])
    for (const [at, expected] of [
      [held, held],
      [held - 1, (held + HEIGHT - ROW) / 2],
    ])
      await withPage(async (page) => {
        // Rule 10 stands 600 px under the top of the page.
        const panel = await shown(page, "programs", { top: 600 - at, ...bars });
        await press(rowOf(panel.root, 10));
        await tap(panel, "Gotowe");
        assert.equal(topOf(rowOf(panel.root, 10)), expected, `from ${at}`);
      });
});

for (const mode of SCREENS)
  // Breaks: a way of closing that leaves the list where the editing scrolled it.
  test(`every other way of closing brings the list back where it stood, and a copied group far down into the middle (${mode})`, async () => {
    // decision: D-1220 "It is so at every way the player closes the editing, a deletion, „Kopiuj z regułami”, „Zrób z tego funkcję” and „Rozwiń na reguły” among them, on Programy and on the screen of a map run, in the rules of a function and in both layouts."
    // decision: D-987 "„Kopiuj regułę”, at the bottom of the editing of a rule, puts a duplicate of the rule right under it in its rule group and opens the editing of the duplicate, and „Kopiuj z regułami”, at the bottom of the editing of a rule group, puts a duplicate of the group with its rules, in their order, right under it and brings back the list with the duplicate unfolded and in sight."
    const small = () => {
      const { groups, ...rest } = long();
      return { ...rest, groups: [groups[1], groups[0], groups[2]] };
    };
    const at = async (open, ...texts) => {
      let gone = null;
      await withPage(async (page) => {
        const held = await shown(page, mode, { program: small(), top: 150 });
        const list = () => held.root.querySelector(".rule-list");
        const before = topOf(list());
        await press(open(held.root));
        for (const text of texts) await tap(held, text);
        gone = topOf(list()) - before;
      });
      return gone;
    };
    const second = (root) => headerOf(root, 2);
    assert.equal(await at((root) => rowOf(root, 3), "Usuń regułę"), 0);
    assert.equal(await at(second, "Usuń z regułami"), 0);
    assert.equal(await at(second, "Kopiuj z regułami"), 0);
    const make = ["Zrób z tego funkcję", "Utwórz funkcję"];
    assert.equal(await at(second, ...make), 0);

    await withPage(async (page) => {
      const held = await shown(page, mode, { program: small(), top: 700 });
      await press(rowOf(held.root, 20));
      const before = topOf(held.root.querySelector(".rule-panel"));
      await tap(held, "Rozwiń na reguły");
      assert.equal(before, 0, "the editing took the top");
      assert.equal(topOf(rowOf(held.root, 22)), 200 + 23 * ROW - 700);
    });
    await withPage(async (page) => {
      const held = await shown(page, mode, { program: small(), top: 150 });
      await press(headerOf(held.root, 1));
      await tap(held, "Kopiuj z regułami");
      assert.equal(topOf(headerOf(held.root, 4)), (HEIGHT - ROW) / 2);
      assert.equal(held.focused(), headerOf(held.root, 4));
    });
  });

// Breaks: a mark that stands on, comes back as its group unfolds later, or passes to another program
// with rules of the same numbers.
test("a mark goes after a second and stays in its own program", async () => {
  // decision: D-1221 "As the player closes an editing, the rule or the rule group created or changed in it has for about a second a frame in `accent` inside its edge"
  await withPage(async (page) => {
    const held = await shown(page, "programs");
    await press(rowOf(held.root, 2));
    await number(held, "36");
    await tap(held, "Gotowe");
    assert.deepEqual(framed(held.root), ["2"]);
    await inAct(() => held.panel.showProgram(2));
    assert.deepEqual(framed(held.root), [], "program 2 holds a rule 2 too");
    await inAct(() => held.panel.showProgram(1));
    assert.deepEqual(framed(held.root), ["2"], "within the second");
    await inAct(
      () => new Promise((resolve) => globalThis.setTimeout(resolve, 1100)),
    );
    assert.deepEqual(framed(held.root), []);
    await fold(held, 1);
    await fold(held, 1);
    assert.deepEqual(framed(held.root), []);
    await press(rowOf(held.root, 2));
    await tap(held, "Usuń regułę");
    assert.deepEqual(lineBetween(held.root), ["1", "3"]);
    await inAct(
      () => new Promise((resolve) => globalThis.setTimeout(resolve, 1100)),
    );
    assert.equal(lineBetween(held.root), null, "the line goes as the frame");
  });
});

/** Takes the open rule 10, or the whole open group 1, out of the saved program, as another screen does. */
function takenAway(held, whole) {
  const [first, ...others] = held.state.programs;
  const groups = first.program.groups.flatMap((group) => {
    if (group.id !== 1) return [group];
    const rules = group.rules.filter(({ id }) => id !== 10);
    return whole ? [] : [{ ...group, rules }];
  });
  const program = { ...first.program, groups };
  held.state = { ...held.state, programs: [{ ...first, program }, ...others] };
  return inAct(() => held.panel.update(held.state, []));
}

// Breaks: a list on a hidden screen that scrolls the page of the screen the player sees, or takes its focus.
test("an editing left open on a hidden screen gives its list back without moving the page or the focus of the screen shown", async () => {
  // decision: D-1220 "Once the player closes an editing, the list stands in the window where the player last saw it"
  for (const whole of [false, true])
    for (const hidden of [false, true])
      await withPage(async (page) => {
        const held = await shown(page, "programs", { top: 300 });
        const elsewhere = page.document.createElement("button");
        page.document.body.append(elsewhere);
        await press(whole ? headerOf(held.root, 1) : rowOf(held.root, 10));
        held.scroll.top = 500;
        await inAct(() => elsewhere.focus());
        held.root.hidden = hidden;
        await takenAway(held, whole);
        const where = `${whole ? "group" : "rule"}, ${hidden ? "hidden" : "shown"}`;
        assert.ok(held.root.querySelector(".rule-list"), `${where}: the list`);
        assert.equal(held.scroll.top === 500, hidden, `${where}: the page`);
        assert.equal(held.focused() === elsewhere, hidden, `${where}: focus`);
        assert.equal(lineBetween(held.root) === null, hidden, `${where}: line`);
      });
});

// Breaks: the mark of a rule of a folded function drawn nowhere.
test("what stands in a folded function is marked at the row of its use, and in a folded group at its header", () => {
  const marks = { round: 1, key: "1", rules: [inner(1)], groups: [] };
  const program = long();
  const at = (deleted, folded, unfolded) => {
    const drawn = drawnMarks({ ...marks, deleted }, program, folded, unfolded);
    return [[...drawn.framed], drawn.line];
  };
  const gone = { groupId: -20, at: 1 };
  assert.deepEqual(at(gone, [], []), [
    ["rule:20"],
    { in: "rule:20", at: null },
  ]);
  assert.deepEqual(at(gone, [1], [20]), [
    ["group:1"],
    { in: "group:1", at: null },
  ]);
  assert.deepEqual(at(gone, [], [20]), [
    [`rule:${inner(1)}`],
    { in: "group:-20", at: 1 },
  ]);
  assert.deepEqual(at({ groupId: 1, at: 0 }, [1], [])[1], {
    in: "group:1",
    at: null,
  });
});

// Breaks: a mark in another colour or thickness, one that takes room in the list, and one that fades
// under the setting for reduced motion.
test("the frame and the line stand in accent, 2 px thick, over the list, and fade only where motion is allowed", async () => {
  // decision: D-1221 "As the player closes an editing, the rule or the rule group created or changed in it has for about a second a frame in `accent` inside its edge, two pixels thick, which fades, moves nothing in the list"
  // decision: D-1221 "Where the player deleted the rule or the rule group in its editing, a line of the same colour, thickness and time stands in its place, thicker than the line between two rows"
  // decision: D-1221 "Under the system's setting for reduced motion the frame and the line stand as long and go at once, with no fading."
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of Wiedza or of the chest or a row of a list, and around each block that lies over the screen beneath it on `panel`, a step and a window of the tutorial (D-482), the details of an item and a sheet that slides in from the bottom among them, and, for a moment, inside the edge of what the player has just changed in a program and in the place of what the player has just deleted from it (D-1221)."
  await withPage(({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const row = document.createElement("li");
    row.className = "rule-list-row winning";
    const frame = document.createElement("span");
    frame.className = "change-frame";
    row.append(frame);
    const line = document.createElement("li");
    line.className = "change-line";
    document.body.append(row, line);
    assert.equal(
      declared(frame, "box-shadow"),
      "inset 0 0 0 var(--bar-width) var(--accent)",
    );
    assert.equal(declared(frame, "position"), "absolute");
    assert.equal(declared(row, "position"), "relative");
    assert.equal(declared(line, "height"), "0px");
    // Read by the selector: no element matches the `::before` that draws the line.
    const topLines = (selector) =>
      rulesUnder(document, null)
        .filter(({ selectorText }) => selectorText === selector)
        .map(({ style }) => style.getPropertyValue("border-top"));
    assert.deepEqual(topLines(".change-line::before"), [
      "var(--bar-width) solid var(--accent)",
    ]);
    assert.deepEqual(
      topLines(".rule-list-rules > .rule-list-row ~ .rule-list-row"),
      ["var(--frame-width) solid var(--divider)"],
    );
    const tokens = readFileSync(
      new URL("../../src/browser/tokens.css", import.meta.url),
      "utf8",
    );
    assert.match(tokens, /--bar-width: 2px;/);
    assert.match(tokens, /--frame-width: 1px;/, "the line between two rows");
    for (const mark of [frame, line]) {
      assert.equal(declared(mark, "animation"), null);
      assert.match(declared(mark, "animation", MOTION), /change-mark/);
    }
    const fading = [...document.styleSheets[0].cssRules].filter(
      ({ name }) => name === "change-mark",
    );
    assert.equal(fading.length, 1);
    assert.deepEqual(
      [...fading[0].cssRules].map(({ keyText, style }) => [
        keyText,
        style.getPropertyValue("opacity"),
      ]),
      [["100%", "0%"]],
    );
  });
});
