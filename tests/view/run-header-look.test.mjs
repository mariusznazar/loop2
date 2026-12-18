// The look of the header of the screen of a map run (D-311, D-130, D-133, D-515, D-396): the clock on
// a plate of `highlight`, the bar of the solving condition 3 px thick with rounded ends, the switch of the
// pace with the button in force filled with `selected`, and the header of the phone layout in three
// lines with „Pauza”, the switch and „⋯” in one row at a page area 360 px wide. The header is drawn on
// jsdom through tests/view/page-document.mjs (D-264) with the game's stylesheets in the document, and a
// case reads the stylesheet's own rules for the element it drew, outside any `@media` of a feature or
// inside the block of the phone layout: jsdom lays nothing out, so what the player sees at 1280 px and at
// 360 px is the walk's (D-87, D-88; styleguide rule "A change is checked in both layouts"). Every
// comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { RunHeader } from "../../dist/browser/view/run-header.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const PHONE = "(width < 1280px)";
const EXPLORE = [
  { condition: { kind: "always" }, action: { kind: "explore" } },
];

/** A game with a map run of the character „Ala” on Las, started under a program of one rule. */
function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(...EXPLORE),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The same game with its map run's streak set, so that the requirement is under or at its number. */
const withStreak = (state, streak) => ({
  ...state,
  run: { ...state.run, streak },
});

const noop = () => undefined;
const CONTROLS = {
  togglePause: noop,
  setPace: noop,
  restart: noop,
  end: noop,
  openWindow: noop,
};

/** Draws the header in a root of its own, under the game's stylesheets, in the layout `phone` names. */
async function draw(document, state, phone) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() =>
    root.render(
      createElement(RunHeader, {
        state,
        controls: CONTROLS,
        windowOpen: false,
        phone,
      }),
    ),
  );
  return container;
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
 * its white space collapsed, or null where no rule does.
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

/** The pixels a token of `src/browser/tokens.css` holds, read from the file as the page links it. */
function tokenPixels(name) {
  const text = readFileSync(
    new URL("../../src/browser/tokens.css", import.meta.url),
    "utf8",
  );
  const found = new RegExp(`${name}:\\s*(\\d+)px`).exec(text);
  assert.notEqual(found, null, `precondition: the token ${name} holds pixels`);
  return Number(found[1]);
}

const clockOf = (container) => container.querySelector(".run-header-clock");
const trackOf = (container) =>
  container.querySelector(".run-header-requirement-bar");
const fillOf = (container) =>
  container.querySelector(".run-header-requirement-fill");

// --- the clock ------------------------------------------------------------------------------------

// Catches the clock left on the page with no plate, a plate in another role, a frame round it, or the
// corners and the padding of the mock-up written as lengths in place of the tokens, in either layout.
for (const [layout, phone, media] of [
  ["computer", false, null],
  ["phone", true, PHONE],
]) {
  test(`the clock stands on a plate of highlight with no frame, corners and padding of its tokens, in the ${layout} layout, its text in text`, async () => {
    await withPage(async ({ document }) => {
      const container = await draw(document, sent(), phone);
      const clock = clockOf(container);
      assert.notEqual(clock, null, "precondition: the clock stands");
      assert.deepEqual(
        {
          background: declared(clock, "background-color", media),
          border: declared(clock, "border", media),
          radius: declared(clock, "border-radius", media),
          padding: declared(clock, "padding", media),
          color: declared(clock, "color", media),
        },
        {
          background: "var(--highlight)",
          border: null,
          radius: "var(--radius-clock)",
          padding: "var(--space-xs) var(--clock-padding-inline)",
          color: "var(--text)",
        },
      );
    });
  });
}

// --- the bar of the solving condition -------------------------------------------------------------

// Catches the bar left at the thickness of the other bars, 2 px, its ends square, or its fill running
// past the rounded ends of its track, in either layout.
for (const [layout, phone, media] of [
  ["computer", false, null],
  ["phone", true, PHONE],
]) {
  test(`the bar of the solving condition is one and a half bar widths thick with ends rounded by half of that, its fill clipped by the track, in the ${layout} layout`, async () => {
    // decision: D-133 "The bar of a requirement in the header has its track in `highlight`; the fill of a met requirement stands in `positive`, a role of the kind text, with a contrast ratio of at least 3:1 against what it stands on, and while the requirement is not met its fill stands in `text`, though it is no text."
    await withPage(async ({ document }) => {
      const unmet = await draw(document, withStreak(sent(), 10), phone);
      const track = trackOf(unmet);
      assert.notEqual(track, null, "precondition: the bar stands");
      assert.deepEqual(
        {
          height: declared(track, "height", media),
          radius: declared(track, "border-radius", media),
          overflow: declared(track, "overflow", media),
          track: declared(track, "background-color", media),
          fill: declared(fillOf(unmet), "background-color", media),
        },
        {
          height: "calc(var(--bar-width) * 1.5)",
          radius: "calc(var(--bar-width) * 0.75)",
          overflow: "hidden",
          track: "var(--highlight)",
          fill: "var(--text)",
        },
      );
    });
  });
}

// Catches the fill of a met requirement left in `text`: it stands in `positive` on the same track.
test("the fill of a met requirement stands in positive, and that of an unmet one in text", async () => {
  // decision: D-133 "The bar of a requirement in the header has its track in `highlight`; the fill of a met requirement stands in `positive`, a role of the kind text, with a contrast ratio of at least 3:1 against what it stands on, and while the requirement is not met its fill stands in `text`, though it is no text."
  await withPage(async ({ document }) => {
    const met = await draw(document, withStreak(sent(), 480), false);
    assert.equal(
      met
        .querySelector(".run-header-requirement")
        .classList.contains("positive"),
      true,
      "precondition: the requirement is met",
    );
    assert.equal(declared(fillOf(met), "background-color"), "var(--positive)");
    const unmet = await draw(document, withStreak(sent(), 10), false);
    assert.equal(declared(fillOf(unmet), "background-color"), "var(--text)");
  });
});

// Catches the requirement of the computer header left as words beside a fixed bar: as the mock-up draws
// it (przejscie.html lines 56-60), each requirement is a column with its words over its bar, the
// requirements side by side with a gap of `--space-s`, the group not narrower than 20em, and the bar
// as wide as its column. The window's streak bar is no part of the group and keeps its own width.
test("in the computer layout each requirement stands as a column of its words over its bar, the requirements side by side", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, sent(), false);
    const solving = container.querySelector(".run-header-solving");
    const requirement = container.querySelector(".run-header-requirement");
    assert.deepEqual(
      {
        solving: [
          declared(solving, "flex-wrap"),
          declared(solving, "gap"),
          declared(solving, "min-width"),
        ],
        requirement: [
          declared(requirement, "flex-direction"),
          declared(requirement, "flex"),
          declared(requirement, "gap"),
        ],
        track: declared(trackOf(container), "width"),
        words: declared(
          container.querySelector(".run-header-requirement-text"),
          "font-size",
        ),
      },
      {
        solving: ["nowrap", "var(--space-s)", "20em"],
        requirement: ["column", "1 1 0px", "var(--space-2xs)"],
        track: "auto",
        words: "var(--font-size-requirement)",
      },
    );
  });
});

// --- the switch of the pace -----------------------------------------------------------------------

// Catches the button of the pace in force shown by another fill, such as `highlight` or `accent`, or by
// a frame alone, and a second button filled with it.
for (const [layout, phone, media] of [
  ["computer", false, null],
  ["phone", true, PHONE],
]) {
  test(`in the switch of the pace the button in force is filled with selected under its text in on-accent and no other button is, in the ${layout} layout`, async () => {
    // decision: D-130 "The player picks the pace with one switch of five joined buttons „1×”, „2×”, „4×”, „8×” and „16×” right after „Pauza” in the header of the screen of a map run, in the computer layout and in the phone layout, and the button of the pace in force stands in `selected`, as the value chosen in a setting (D-40)."
    await withPage(async ({ document }) => {
      const container = await draw(document, sent(), phone);
      const buttons = [...container.querySelectorAll(".joined-switch button")];
      assert.deepEqual(
        buttons.map((button) => button.textContent),
        ["1×", "2×", "4×", "8×", "16×"],
      );
      const fills = buttons.map((button) => [
        button.getAttribute("aria-pressed"),
        declared(button, "background", media),
        declared(button, "color", media),
      ]);
      assert.deepEqual(fills, [
        ["true", "var(--selected)", "var(--on-accent)"],
        ["false", "transparent", "var(--text)"],
        ["false", "transparent", "var(--text)"],
        ["false", "transparent", "var(--text)"],
        ["false", "transparent", "var(--text)"],
      ]);
    });
  });
}

// Catches the main button changing its width with its word („❚❚ Pauza” 90 px, „▶︎ Wznów” 98 px), which
// moves the switch of the pace as the game is paused and resumed, and the 96 px of the mock-up written
// as a length in place of its token; the phone layout keeps the touch target for the icon alone.
test("the main button of the header holds the least width of the mock-up, 96 px by its token, in the computer layout and the touch target in the phone layout", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, sent(), false);
    const main = container.querySelector(".run-header > button.main");
    assert.equal(declared(main, "min-width"), "var(--main-button-min-width)");
    assert.equal(tokenPixels("--main-button-min-width"), 96);
    assert.equal(declared(main, "min-width", PHONE), "var(--touch-target-min)");
  });
});

// --- the header of the phone layout ---------------------------------------------------------------

// Catches the clock left beside the buttons instead of at the right edge of the first line, the bar of
// the solving condition left a part of a line, and the gaps left at the one `--space-s` of the computer
// layout, with which the row of three controls would break.
test("in the phone layout the clock stands at the right of the first line, the bar of the solving condition takes a line across the whole width, and the gaps between controls are one `--space-xs`", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, sent(), true);
    const header = container.querySelector(".run-header");
    const solving = container.querySelector(".run-header-solving");
    const requirement = container.querySelector(".run-header-requirement");
    assert.deepEqual(
      {
        gap: declared(header, "column-gap", PHONE),
        rows: declared(header, "row-gap", PHONE),
        clock: [
          declared(clockOf(container), "margin-left", PHONE),
          declared(clockOf(container), "margin-right", PHONE),
        ],
        solving: [
          declared(solving, "flex", PHONE),
          declared(solving, "margin-right", PHONE),
        ],
        requirement: [
          declared(requirement, "flex-direction", PHONE),
          declared(requirement, "flex", PHONE),
        ],
        track: [
          declared(trackOf(container), "width", PHONE),
          declared(trackOf(container), "width", null),
        ],
      },
      {
        gap: "var(--space-xs)",
        rows: "var(--space-s)",
        clock: ["auto", "0px"],
        solving: ["1 1 100%", "0px"],
        requirement: ["column", "1 1 0px"],
        track: ["auto", "auto"],
      },
    );
  });
});

// Catches „Pauza”, a button of the switch or „⋯” under the touch target, with a frame that would not fit
// inside it, and a row of the three that does not fit a page area 360 px wide: 48 + 5 × 48 + 48 + 2 × 4
// = 344 px, which is 360 less the 2 × 8 px of the page. The gap and the minimum are read from the token
// file, the page's side space from the rule of the page in the phone layout.
test("in the phone layout „Pauza”, the five buttons of the switch and „⋯” each hold the touch target, frame inside, and the three fit one row of a page area 360 px wide", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch."
  await withPage(async ({ document }) => {
    const container = await draw(document, sent(), true);
    const controls = [
      container.querySelector(".run-header > button.main"),
      ...container.querySelectorAll(".joined-switch button"),
      container.querySelector(".more-menu > button"),
    ];
    assert.equal(controls.length, 7, "precondition: seven controls");
    for (const control of controls) {
      assert.deepEqual(
        [
          declared(control, "min-width", PHONE),
          declared(control, "min-height", PHONE),
          declared(control, "box-sizing", PHONE),
        ],
        ["var(--touch-target-min)", "var(--touch-target-min)", "border-box"],
        control.textContent,
      );
    }
    const target = tokenPixels("--touch-target-min");
    const gap = tokenPixels("--space-xs");
    const side = tokenPixels("--space-s");
    assert.equal(
      declared(document.body, "padding", PHONE),
      "0 var(--space-s)",
      "precondition: the page's side space is `--space-s` on each side",
    );
    const row = target + 5 * target + target + 2 * gap;
    assert.equal(row, 344);
    assert.ok(row <= 360 - 2 * side, "the row fits the page area");
  });
});

// Catches „⋯” standing against the switch where it should stand at the right edge, and a paused game
// drawing the main button in another place of the row (D-515).
test("in the phone layout „⋯” stands at the right edge of the row, and the order is the main button, the switch, „⋯”", async () => {
  await withPage(async ({ document }) => {
    for (const state of [sent(), setPaused(sent(), true).state]) {
      const container = await draw(document, state, true);
      const header = container.querySelector(".run-header");
      const names = [...header.children].map(
        (child) => child.className.split(" ")[0],
      );
      assert.deepEqual(names.slice(-3), [
        "button",
        "joined-switch",
        "more-menu",
      ]);
      assert.equal(
        declared(container.querySelector(".more-menu"), "margin-left", PHONE),
        "auto",
      );
    }
  });
});

// Catches the open menu „⋯” drawn under a hint of the tutorial, which the walk saw: the hints stand at
// z-index 1 and 2 in the column, so the container of „⋯” stands over both.
test("in the phone layout the container of „⋯” stands over the layers of the hints of the tutorial", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, sent(), true);
    const layer = Number(
      declared(container.querySelector(".more-menu"), "z-index", PHONE),
    );
    assert.ok(
      layer > 2,
      `the layer ${layer} is over the hints' layers 1 and 2`,
    );
  });
});
