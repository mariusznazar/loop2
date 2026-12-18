// The look of the top of the world area of the screen of a map run (D-334, D-335, D-320, D-337, D-349,
// D-396): the frame „Teraz / Potem” as a grid, the words of its two rows, the bar of „Teraz” and its
// smooth growth, the one height of „Teraz”, the cards of the body row and the badge over the mage's
// head. The world area is drawn on jsdom through tests/view/page-document.mjs (D-264) with the game's
// stylesheets in the document, and a case reads the stylesheet's own rules for the element it draws,
// outside any `@media` of a feature, inside the block of the phone layout or of a setting for motion:
// jsdom lays nothing out and runs no animation, so what the player sees at 1280 px and at 360 px is the
// walk's (D-87, D-88; styleguide rule "A change is checked in both layouts"). Every comparison is of
// plain data or of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { nowProgress } from "../../dist/browser/view/now-lines.js";
import { WorldArea } from "../../dist/browser/view/world-area.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };

const PHONE = "(width < 1280px)";
const NO_MOTION_LIMIT = "(prefers-reduced-motion: no-preference)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/** A map run of „Ala” on Las under a program of these rules, in a game that knows every action. */
function sentUnder(...rules) {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(...rules),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The same game with the given fields of its map run replaced. */
const withRun = (state, fields) => ({
  ...state,
  run: { ...state.run, ...fields },
});

/** Explore, which runs 20 game minutes, then wander, as the two rules of the program. */
const exploring = () =>
  sentUnder(
    { condition: ALWAYS, action: { kind: "explore" } },
    { condition: ALWAYS, action: { kind: "wander" } },
  );

/** Draws the world area in a root of its own, under the game's stylesheets; `show(state)` draws it anew. */
async function draw(document, state, extra = {}) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(WorldArea, {
          state: next,
          events: [],
          hovered: null,
          onHover: () => {},
          onTap: () => {},
          onShowRule: () => {},
          onEffectEnd: () => {},
          ...extra,
        }),
      ),
    );
  await show(state);
  return { container, show };
}

// --- the stylesheet as the cases read it ---------------------------------------------------------

/**
 * The rules of the game's stylesheet that hold under `media`, in the order the cascade reads them:
 * those outside any `@media` of a feature (null), or those outside it followed by those inside the
 * block `media` names, which come later in the sheet and so override.
 */
function rulesUnder(document, media) {
  const held = [];
  const inside = [];
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText !== undefined) held.push(rule);
    else if (rule.media?.mediaText === media) inside.push(...rule.cssRules);
  }
  return media === null ? held : [...held, ...inside];
}

/**
 * The value the last rule that matches `element` and declares `property` gives it under `media`, with
 * its white space collapsed, or null where no rule does. A rule later in the sheet overrides one
 * before it, which the cases rely on only where the sheet is written so.
 */
function declared(element, property, media = null) {
  let value = null;
  for (const rule of rulesUnder(element.ownerDocument, media)) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const text = rule.style.getPropertyValue(property);
    if (text !== "") value = text.replace(/\s+/g, " ").trim();
  }
  return value;
}

const nowOf = (container) => container.querySelector(".now-row");
const nextOf = (container) => container.querySelector(".next-row");
const barOf = (container) => container.querySelector(".now-bar");
const fillOf = (container) => container.querySelector(".now-bar-fill");
const shareOf = (element) => element.style.getPropertyValue("--progress");

// --- the words of the two rows --------------------------------------------------------------------

// Catches a word left in lower case or in the colour of the label text, without its spacing or at the
// size of the text of the row, and „Potem” in the colour of „Teraz”.
test("the words Teraz and Potem stand in capitals with spaced letters, 12 px and the weight of emphasis, Teraz in running and Potem in positive", async () => {
  // decision: D-334 "Under the scene of the screen of a map run, in one block with it, the frame „Teraz / Potem” holds the row „Teraz” over the row „Potem” (D-335), and the row „Teraz” begins with the word „Teraz” in the role `running`"
  // decision: D-335 "Under „Teraz”, in the frame „Teraz / Potem” (D-334), the row „Potem” holds the word „Potem” in the role `positive`"
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const common = {
      "text-transform": "uppercase",
      "letter-spacing": "var(--now-word-letter-spacing)",
      "font-size": "var(--font-size-now-word)",
      "font-weight": "var(--font-weight-emphasis)",
    };
    for (const [selector, color] of [
      [".now-label", "var(--running)"],
      [".next-label", "var(--positive)"],
    ]) {
      const word = container.querySelector(selector);
      assert.notEqual(word, null, `precondition: ${selector}`);
      assert.deepEqual(
        {
          ...Object.fromEntries(
            Object.keys(common).map((property) => [
              property,
              declared(word, property),
            ]),
          ),
          color: declared(word, "color"),
        },
        { ...common, color },
        selector,
      );
    }
  });
});

// --- the frame as a grid ---------------------------------------------------------------------------

// Catches the frame left a block of lines, the gaps changed to ones of another scale, and the lines
// not sharing the columns of the frame, so the action of „Potem” would not stand under that of „Teraz”.
test("the frame is a grid of three columns with the gaps of the frame between its lines and a step of the spacing scale between its columns, both rows across it", async () => {
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const frame = container.querySelector(".now-frame");
    assert.equal(declared(frame, "display"), "grid");
    assert.equal(declared(frame, "row-gap"), "var(--now-frame-row-gap)");
    assert.equal(declared(frame, "column-gap"), "var(--space-m)");
    assert.equal(
      declared(frame, "grid-template-columns"),
      "auto minmax(0, 1fr) auto",
    );
    for (const row of [nowOf(container), nextOf(container)]) {
      assert.equal(declared(row, "grid-column"), "1 / -1", row.className);
      assert.equal(declared(row, "grid-template-columns"), "subgrid");
    }
  });
});

// Catches the stack of hints under „Teraz”, which takes no height, taking a row or a gap of the grid
// of the frame, so that „Potem” and everything under it would move down as a hint comes and goes.
test("a stack of hints under Teraz stands in the row of Teraz at its bottom edge, so no row of the frame is its own", async () => {
  await withPage(async ({ document }) => {
    const place = createElement("div", { className: "hint-place" });
    const { container } = await draw(document, exploring(), {
      underNow: place,
    });
    const frame = container.querySelector(".now-frame");
    const stack = frame.querySelector(".hint-place");
    assert.notEqual(stack, null, "precondition: the stack stands in the frame");
    const rows = [
      container.querySelector(".scene-place"),
      nowOf(container),
      stack,
      nextOf(container),
    ].map((part) => declared(part, "grid-row"));
    assert.deepEqual(rows, ["1", "2", "2", "3"]);
    assert.equal(declared(stack, "align-self"), "end");
  });
});

// Catches the card's padding narrowing the place of the scene in the phone layout: the place reaches
// out over the padding of the card of a dense place by the same step, so that at a page area 360 px
// wide the scene stands whole at 336 px while the two rows keep the padding.
test("the place of the scene in the phone layout reaches out over the padding of the card, and the two rows do not", async () => {
  // decision: D-349 "The scene has two sizes, one and two times its picture of 336 × 152 px: 672 × 304 px in the computer layout, and in the phone layout the larger of the two that the place of the scene holds, a classic scrollbar counted in the width of the window, so 336 × 152 px at a page area 360 px wide"
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const place = container.querySelector(".scene-place");
    assert.equal(declared(place, "margin-inline"), null, "none on a computer");
    const out = declared(place, "margin-inline", PHONE);
    assert.equal(out, "calc(-1 * var(--space-m))");
    const card = document.createElement("div");
    card.className = "dense-place";
    assert.equal(
      declared(card, "--dense-card-padding", PHONE),
      "var(--space-m)",
      "the padding of the card of a dense place in the phone layout",
    );
    for (const row of [nowOf(container), nextOf(container)]) {
      assert.notEqual(
        declared(row, "margin-inline", PHONE),
        out,
        row.className,
      );
    }
  });
});

// --- the bar of „Teraz” -----------------------------------------------------------------------------

// Catches the fill in the colour of the bar over the mage's head, a track not in highlight, a thickness
// that is not two widths of a bar, ends that are not rounded by a width of a bar and a width of the fill
// that is not its share.
test("the bar of Teraz is two widths of a bar thick with ends rounded by a width, its fill in running on a track in highlight as long as its share", async () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action, such as „reguła 2.1 · zostało 3 z 5 min”, and under them a progress bar of the action, its fill in `running` on a track in `highlight`, growing as the minutes of the action pass"
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const bar = barOf(container);
    const fill = fillOf(container);
    assert.equal(declared(bar, "background"), "var(--highlight)");
    assert.equal(declared(bar, "height"), "calc(var(--bar-width) * 2)");
    assert.equal(declared(bar, "border-radius"), "var(--bar-width)");
    assert.equal(declared(bar, "overflow"), "hidden", "the fill's ends follow");
    assert.equal(declared(fill, "background"), "var(--running)");
    assert.equal(declared(fill, "width"), "calc(var(--progress) * 100%)");
    assert.equal(declared(fill, "height"), "100%");
  });
});

// Catches a bar of „Teraz” that jumps where the bar over the mage's head grows smoothly, one that
// grows smoothly under the setting for reduced motion, and one that grows over another time than the
// bar over the head, so that the two bars of one action, both on the screen, would part.
test("the bar of Teraz grows between the readings of the clock as the bar over the head does and jumps at them under reduced motion", async () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action, such as „reguła 2.1 · zostało 3 z 5 min”, and under them a progress bar of the action, its fill in `running` on a track in `highlight`, growing as the minutes of the action pass, smoothly between the readings of the clock and, under the system's setting for reduced motion, by a jump at each reading"
  // decision: D-320 "Under the system's setting for reduced motion the bar jumps at the readings of the clock instead of filling smoothly between them."
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const fill = fillOf(container);
    const head = container.querySelector(".scene-badge-fill");
    assert.notEqual(head, null, "precondition: the bar over the head");
    const smooth = declared(head, "transition", NO_MOTION_LIMIT);
    assert.match(smooth ?? "", /^width \d+ms linear$/, "the head's bar");
    assert.equal(declared(fill, "transition", NO_MOTION_LIMIT), smooth);
    assert.equal(declared(head, "transition", REDUCED), null);
    assert.equal(declared(fill, "transition", REDUCED), null);
    assert.equal(declared(fill, "transition"), null, "none outside the block");
  });
});

// Catches the share of „Teraz” counted in whole minutes while the bar over the head adds the fraction
// of a minute the clock has carried, so the two bars of one action part by up to a minute of it, and a
// bar that does not start empty with each new action but runs back from the last one.
test("the bar of Teraz shows the same share as the bar over the head, with the carried part of a minute, and a new action starts a new bar", async () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action, such as „reguła 2.1 · zostało 3 z 5 min”, and under them a progress bar of the action, its fill in `running` on a track in `highlight`, growing as the minutes of the action pass"
  const action = (minutesLeft, minutes) => ({
    kind: "action",
    ruleId: 1,
    action: { kind: "explore" },
    minutesLeft,
    minutes,
  });
  // 5 minutes of 20 passed and half a minute carried: 5.5 / 20.
  assert.equal(nowProgress(action(15, 20), 500), 0.275);
  assert.equal(nowProgress(action(15, 20), 0), 0.25);
  assert.equal(nowProgress(action(15, 20)), 0.25, "no carry given, none added");
  assert.equal(nowProgress(action(0, 20), 900), 1, "never over the whole");
  assert.equal(nowProgress({ kind: "wait" }, 500), null);
  await withPage(async ({ document }) => {
    const started = exploring();
    const { container, show } = await draw(document, started);
    const moved = advanceMinutes(started, 5).state;
    await show({ ...moved, realMsCarry: 500 });
    assert.equal(shareOf(fillOf(container)), "0.275", "the bar of Teraz");
    assert.equal(
      shareOf(container.querySelector(".scene-badge-fill")),
      "0.275",
      "the bar over the head",
    );
    const first = fillOf(container);
    // The explore of 20 minutes ends and wander starts: another action, its own bar from empty.
    await show({ ...advanceMinutes(started, 20).state, realMsCarry: 0 });
    assert.notEqual(fillOf(container), first, "a new bar element");
    assert.equal(shareOf(fillOf(container)), "0");
  });
});

// --- the one height of „Teraz” -------------------------------------------------------------------------

// Catches a row of „Teraz” whose height follows what it holds: it keeps the room of the bar in every
// state, holds one line of text on a computer and two on a phone, cuts the longer text with an
// ellipsis on a computer and wraps it on a phone, and does not shrink its number and minutes.
test("Teraz keeps one height with or without its bar, one line and the bar on a computer and two lines and the bar on a phone, its number and minutes not shrinking", async () => {
  // decision: D-334 "Under the scene of the screen of a map run, in one block with it, the frame „Teraz / Potem” holds the row „Teraz” over the row „Potem” (D-335), and the row „Teraz” begins with the word „Teraz” in the role `running`, blue, which means that this action runs now, and keeps one height whatever it holds"
  await withPage(async ({ document }) => {
    const { container, show } = await draw(document, exploring());
    const never = { kind: "hereBelow", resource: "stick", value: 0 };
    const states = [
      exploring(),
      sentUnder({ condition: never, action: { kind: "explore" } }),
      withRun(exploring(), { death: { minute: 5, cause: "cold" } }),
    ];
    const seen = new Set();
    for (const state of states) {
      await show(state);
      const row = nowOf(container);
      seen.add(
        JSON.stringify([
          declared(row, "height"),
          declared(row, "grid-template-rows"),
          declared(row, "height", PHONE),
        ]),
      );
    }
    assert.equal(seen.size, 1, "the same rules whatever the row holds");
    await show(exploring());
    const row = nowOf(container);
    assert.equal(
      declared(row, "grid-template-rows"),
      "minmax(0, 1fr) calc(var(--bar-width) * 2)",
      "the room of the bar is a row of the row, with the bar or without it",
    );
    assert.match(declared(row, "height") ?? "", /1lh/);
    assert.match(declared(row, "height", PHONE) ?? "", /2lh/);
    assert.match(
      declared(row, "height", PHONE) ?? "",
      /var\(--touch-target-min\)/,
      "a row that names a rule is a control, at least the touch target",
    );
    const text = row.querySelector(".now-text");
    assert.equal(declared(text, "text-overflow"), "ellipsis");
    assert.equal(declared(text, "overflow"), "hidden");
    assert.equal(declared(row, "white-space"), "nowrap");
    assert.equal(declared(text, "white-space", PHONE), "normal");
    const right = row.querySelector(".now-right");
    assert.equal(declared(right, "white-space"), "nowrap");
    const parts = [...right.querySelectorAll(".now-right-part")];
    assert.deepEqual(
      parts.map((part) => part.textContent),
      ["reguła 1.1", "zostało 20 z 20 min"],
      "the number of the rule and the minutes, each in an element of its own",
    );
    assert.equal(right.textContent, "reguła 1.1 · zostało 20 z 20 min");
    // On a phone the text at the right breaks between its parts, none cut: no part breaks inside.
    assert.equal(declared(right, "width", PHONE), "min-content");
    assert.equal(declared(right, "white-space", PHONE), "normal");
    for (const part of parts) {
      assert.equal(declared(part, "white-space", PHONE), "nowrap");
    }
  });
});

// --- the cards of the body row -------------------------------------------------------------------------

// Catches the four cards wrapping by their width where the layout decides, the pairs gone from the
// document, a gap not a step of the scale, and a phone layout that keeps four cards in a line.
test("the four cards of the body row stand in one line on a computer and in two lines of two on a phone, in their pairs, a step of the scale apart", async () => {
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const cells = container.querySelector(".body-cells");
    const pairs = [...cells.children];
    assert.deepEqual(
      pairs.map((pair) => [pair.className, pair.children.length]),
      [
        ["body-cell-pair", 2],
        ["body-cell-pair", 2],
      ],
      "two pairs of two cards",
    );
    assert.equal(declared(cells, "display"), "flex");
    assert.notEqual(declared(cells, "flex-wrap"), "wrap", "no wrap by width");
    assert.equal(declared(cells, "flex-direction"), null, "a line: the row");
    assert.equal(declared(cells, "flex-direction", PHONE), "column");
    for (const box of [cells, pairs[0]]) {
      assert.equal(declared(box, "gap"), "var(--space-s)");
    }
    // jsdom writes the shorthand `flex: 1 1 0` out with a unit.
    assert.match(declared(pairs[0], "flex") ?? "", /^1 1 0(px|%)?$/);
    assert.equal(declared(pairs[0], "display"), "flex");
  });
});

// --- the badge over the mage's head --------------------------------------------------------------------

// Catches the words of the badge in another colour or at another size, a size that follows the scale of
// the scene, a bar that is not three widths of a bar thick with its ends rounded by one and a half, and
// a badge stacked as the icon over the bar where the words stand beside the icon.
test("the badge over the head has its words in text-strong at one size at both sizes of the scene, its bar three widths of a bar thick with ends rounded by one and a half", async () => {
  // decision: D-320 "Over the mage's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight on the picture of the forest, holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, both in `text-strong`"
  // decision: D-349 "Whatever the scene draws is drawn for these two sizes, and its small elements, such as the icon on the plaque of a discovery and the badge over the mage's head, stay readable at either, drawn at a size of their own, independent of the scale of the scene"
  await withPage(async ({ document }) => {
    const { container } = await draw(document, exploring());
    const badge = container.querySelector(".scene-badge");
    const words = badge.querySelector(".scene-badge-words");
    const bar = badge.querySelector(".scene-badge-bar");
    const fill = badge.querySelector(".scene-badge-fill");
    assert.equal(declared(words, "color"), "var(--text-strong)");
    assert.equal(declared(words, "font-size"), "var(--font-size-scene-badge)");
    assert.equal(declared(words, "white-space"), "nowrap");
    assert.equal(declared(badge, "flex-direction"), null, "side by side");
    assert.equal(declared(badge, "align-items"), "center");
    assert.equal(declared(bar, "height"), "calc(var(--bar-width) * 3)");
    assert.equal(
      declared(bar, "border-radius"),
      "calc(var(--bar-width) * 1.5)",
    );
    assert.equal(declared(bar, "overflow"), "hidden");
    assert.equal(declared(bar, "background"), "var(--highlight)");
    assert.equal(declared(fill, "background"), "var(--positive)");
    // One size at both sizes of the scene: no rule of a narrower window sets the size of any part.
    for (const part of [badge, words, bar, fill, badge.firstElementChild]) {
      for (const media of ["(width < 707px)", PHONE]) {
        for (const property of [
          "font-size",
          "width",
          "height",
          "scale",
          "zoom",
        ]) {
          assert.equal(
            declared(part, property, media),
            declared(part, property),
            `${part.className} ${property} under ${media}`,
          );
        }
      }
    }
  });
});
