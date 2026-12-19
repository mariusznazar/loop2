// The look of the switch of joined buttons, of the button ⋯ with its menu and of the badge of an item
// (D-501, D-130, D-40) as the
// game's stylesheets give it, on jsdom through tests/view/page-document.mjs (D-264). jsdom applies
// no block of a media feature and drops a shorthand that holds `var()` from its computed style, so
// each case reads the declarations the rules of the sheet hold, by the cascade's order and the
// specificity of the selectors, as the roles and tokens they name; `:hover` is written as the class
// `is-hovered`, which jsdom can match. Every expected value is written out below. The look in a real
// browser, the phone layout included, is checked in the browser (D-88, D-396).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReactItemBadge } from "../../dist/browser/view/controls/react-item-badge.js";
import { ReactJoinedSwitch } from "../../dist/browser/view/controls/react-joined-switch.js";
import { ReactMoreMenu } from "../../dist/browser/view/controls/react-more-menu.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";

/** The blocks of the phone layout (D-396). */
const PHONE = "(width < 1280px)";

const PACE_OPTIONS = [
  { value: 1, text: "1×" },
  { value: 2, text: "2×" },
  { value: 4, text: "4×" },
  { value: 8, text: "8×" },
  { value: 16, text: "16×" },
];

/** How specific a selector is, as a number the cascade compares: ids, then classes, then elements. */
function specificity(selector) {
  const count = (pattern) => (selector.match(pattern) ?? []).length;
  const ids = count(/#[\w-]+/g);
  const classes = count(/\.[\w-]+|\[[^\]]*\]|(?<!:):(?!:|not\b)[\w-]+/g);
  const elements = count(/(^|[\s>+~(])[a-z][\w-]*/g);
  return ids * 10000 + classes * 100 + elements;
}

/**
 * The value the stylesheets give `element` as the first of `properties` a rule holds, by the order of
 * the cascade and the specificity of the selectors, over the plain rules and the blocks of `medias`;
 * null where no rule gives any of them.
 */
function resolved(document, element, properties, medias = []) {
  const rules = [...document.styleSheets[0].cssRules].flatMap((rule) => {
    if (rule.media === undefined) return [rule];
    return medias.includes(rule.media.mediaText) ? [...rule.cssRules] : [];
  });
  let best = null;
  for (const rule of rules) {
    if (rule.selectorText === undefined) continue;
    // A list of selectors splits at the commas outside brackets, which `:not(a, b)` holds inside.
    const matching = rule.selectorText
      .split(/,(?![^()]*\))/)
      .map((part) => part.trim())
      .filter((part) => element.matches(part));
    if (matching.length === 0) continue;
    const weight = Math.max(...matching.map(specificity));
    const property = properties.find(
      (each) => rule.style.getPropertyValue(each) !== "",
    );
    if (property === undefined || (best !== null && weight < best.weight))
      continue;
    best = { weight, value: rule.style.getPropertyValue(property) };
  }
  return best === null ? null : best.value;
}

/** The roles a control shows, as the stylesheets give them. */
function lookOf(document, element) {
  const read = (...properties) => resolved(document, element, properties);
  return {
    colour: read("color"),
    fill: read("background-color", "background"),
    frame: read("border-color", "border"),
  };
}

/**
 * A page with the game's stylesheets, `:hover` written as the class `is-hovered`, and a function
 * that draws an element in it and returns it.
 */
async function withStyledPage(run) {
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText().replaceAll(
      ":hover",
      ".is-hovered",
    );
    document.head.append(style);
    const draw = async (element) => {
      const container = document.createElement("div");
      document.body.append(container);
      const root = createRoot(container);
      await inAct(() => root.render(element));
      assert.equal(container.children.length, 1, "one element is drawn");
      return container.firstElementChild;
    };
    await run({ document, draw });
  });
}

/** The switch of the pace with the value 4 in force, locked or not. */
function paceSwitch(disabled = false) {
  return createElement(ReactJoinedSwitch, {
    label: "Tempo",
    options: PACE_OPTIONS,
    value: 4,
    disabled,
    onChoose: () => {},
  });
}

// Breaks: the button in force that keeps the frame and the text of a button selected in a plain
// group, and no fill; its text in a role other than `on-accent`; a button not in force with a role
// other than `text` or a fill; a frame between the buttons in another role.
test("the switch of joined buttons fills the button in force with selected under its text in on-accent, and draws the others in text with the frame in control-border", async () => {
  // decision: D-40 "The button in force of a switch of joined buttons is filled with `selected`, and its text on that fill stands in `on-accent`, a use of that role beside its meaning, as the knob of a switch of a setting that is on."
  await withStyledPage(async ({ document, draw }) => {
    const group = await draw(paceSwitch());
    const [one, , inForce] = group.querySelectorAll("button");
    assert.deepEqual(lookOf(document, inForce), {
      colour: "var(--on-accent)",
      fill: "var(--selected)",
      frame: "var(--place-control-border, var(--control-border))",
    });
    assert.deepEqual(lookOf(document, one), {
      colour: "var(--text)",
      fill: "transparent",
      frame: "var(--place-control-border, var(--control-border))",
    });
  });
});

// Breaks: a hover rule that paints the button in force `highlight`, so that its dark text stands on
// the wrong fill; a button not in force that shows nothing of the pointer.
test("under the pointer the button not in force takes highlight and the button in force keeps its selected fill and its text", async () => {
  // decision: D-40 "The button in force of a switch of joined buttons is filled with `selected`, and its text on that fill stands in `on-accent`, a use of that role beside its meaning, as the knob of a switch of a setting that is on."
  await withStyledPage(async ({ document, draw }) => {
    const group = await draw(paceSwitch());
    const [one, , inForce] = group.querySelectorAll("button");
    one.classList.add("is-hovered");
    inForce.classList.add("is-hovered");
    assert.deepEqual(lookOf(document, one), {
      colour: "var(--text)",
      fill: "var(--highlight)",
      frame: "var(--place-control-border, var(--control-border))",
    });
    assert.deepEqual(lookOf(document, inForce), {
      colour: "var(--on-accent)",
      fill: "var(--selected)",
      frame: "var(--place-control-border, var(--control-border))",
    });
  });
});

// Breaks: a locked switch whose buttons keep the text of a live one; one that loses the fill that
// shows which value is in force.
test("a locked switch has every text in text-disabled and still shows the button in force by its selected fill", async () => {
  await withStyledPage(async ({ document, draw }) => {
    const group = await draw(paceSwitch(true));
    const [one, , inForce] = group.querySelectorAll("button");
    assert.equal(lookOf(document, one).colour, "var(--text-disabled)");
    assert.equal(lookOf(document, inForce).colour, "var(--text-disabled)");
    assert.equal(lookOf(document, inForce).fill, "var(--selected)");
    assert.equal(lookOf(document, one).fill, "transparent");
  });
});

// Breaks: a button as high as a plain one; the side padding of a pace button of the old size; the
// text at another size; in the phone layout a button lower or narrower than the touch target, or one
// whose rule overrides the touch target of the phone layout.
test("each button of the switch is --pace-height high with --joined-button-padding-inline at its sides and its text at --font-size-label, and in the phone layout at least --touch-target-min high and wide", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch."
  await withStyledPage(async ({ document, draw }) => {
    const group = await draw(paceSwitch());
    for (const button of group.querySelectorAll("button")) {
      const sizes = (medias) => ({
        height: resolved(document, button, ["min-height"], medias),
        width: resolved(document, button, ["min-width"], medias),
        side: resolved(
          document,
          button,
          ["padding-left", "padding-inline", "padding"],
          medias,
        ),
        font: resolved(document, button, ["font-size"], medias),
      });
      assert.deepEqual(sizes([]), {
        height: "var(--pace-height)",
        width: null,
        side: "var(--joined-button-padding-inline)",
        font: "var(--font-size-label)",
      });
      assert.deepEqual(sizes([PHONE]), {
        height: "var(--touch-target-min)",
        width: "var(--touch-target-min)",
        side: "var(--joined-button-padding-inline)",
        font: "var(--font-size-label)",
      });
    }
  });
});

// Breaks: a frame drawn outside the buttons, which would put it beyond their 48 px; a line between
// two buttons drawn twice; corners rounded in the middle of the switch or square at its ends.
test("the frame of the switch is the buttons' own, its corners --radius-control at the two ends only, one line between two buttons and the right side closed by the last", async () => {
  // decision: D-130 "The player picks the pace with one switch of five joined buttons „1×”, „2×”, „4×”, „8×” and „16×” right after „Pauza” in the header of the screen of a map run, in the computer layout and in the phone layout, and the button of the pace in force stands in `selected`, as the value chosen in a setting (D-40)."
  await withStyledPage(async ({ document, draw }) => {
    const group = await draw(paceSwitch());
    const buttons = [...group.querySelectorAll("button")];
    const corners = (button) =>
      [
        "border-top-left-radius",
        "border-top-right-radius",
        "border-bottom-right-radius",
        "border-bottom-left-radius",
      ].map((corner) => resolved(document, button, [corner, "border-radius"]));
    const round = "var(--radius-control)";
    assert.deepEqual(corners(buttons[0]), [round, "0px", "0px", round]);
    assert.deepEqual(corners(buttons[2]), ["0px", "0px", "0px", "0px"]);
    assert.deepEqual(corners(buttons[4]), ["0px", round, round, "0px"]);
    assert.deepEqual(
      buttons.map((button) =>
        resolved(document, button, ["border-right-width"]),
      ),
      ["0px", "0px", "0px", "0px", "var(--frame-width)"],
    );
    assert.equal(
      group.querySelectorAll("button").length,
      5,
      "the group holds the five buttons alone, so no frame of its own stands round them",
    );
    assert.equal(
      resolved(document, group, ["border", "border-width", "border-color"]),
      null,
    );
  });
});

/** A badge with the given text, drawn in a page with the stylesheets. */
function badge(text) {
  return createElement(ReactItemBadge, { icon: "stick", text });
}

// Breaks: a badge on `panel` or on `page`, which does not stand off its card; a frame in another
// role; the corners, the padding or the gap of another size; a text in another role or size; an icon
// at the size of a line, or not in the colour of its text.
test("the badge of an item stands on highlight with a frame in divider, in --radius-item-badge corners, its icon --item-badge-icon-size in the colour of its text", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  await withStyledPage(async ({ document, draw }) => {
    const element = await draw(badge("Patyk — 8/8 ciosów"));
    const read = (target, ...properties) =>
      resolved(document, target, properties);
    assert.deepEqual(
      {
        fill: read(element, "background-color", "background"),
        frame: read(element, "border"),
        radius: read(element, "border-radius"),
        padding: read(element, "padding"),
        gap: read(element, "gap"),
        colour: read(element, "color"),
        font: read(element, "font-size"),
      },
      {
        fill: "var(--highlight)",
        frame: "var(--frame-width) solid var(--divider)",
        radius: "var(--radius-item-badge)",
        padding: "var(--space-xs) var(--space-s)",
        gap: "var(--item-badge-gap)",
        colour: "var(--text-strong)",
        font: "var(--font-size-label)",
      },
    );
    const icon = element.firstElementChild;
    assert.deepEqual(
      {
        width: read(icon, "width"),
        height: read(icon, "height"),
        fill: read(icon, "background-color"),
      },
      {
        width: "var(--item-badge-icon-size)",
        height: "var(--item-badge-icon-size)",
        fill: "currentcolor",
      },
    );
  });
});

// Breaks: a badge that changes under the pointer, as a button does; a hover rule written for it.
test("nothing of the badge changes under the pointer", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  await withStyledPage(async ({ document, draw }) => {
    const element = await draw(badge("Patyk"));
    const resting = lookOf(document, element);
    element.classList.add("is-hovered");
    assert.deepEqual(lookOf(document, element), resting);
    const hoverRules = [...document.styleSheets[0].cssRules].filter(
      (rule) =>
        rule.selectorText?.includes("item-badge") === true &&
        rule.selectorText.includes("is-hovered"),
    );
    assert.equal(hoverRules.length, 0);
  });
});

// Breaks: a text cut by an ellipsis or by a clip, or held on one line, so that the wear a player
// reads is lost or the badge crosses its frame at a page area of 360 px (D-467).
test("a text longer than the line breaks inside the badge, which grows down, with no ellipsis and no clip", async () => {
  await withStyledPage(async ({ document, draw }) => {
    const element = await draw(
      badge("Siekiera kamienna — na ramieniu, zużycie 12/40 ciosów"),
    );
    const read = (...properties) => resolved(document, element, properties);
    assert.deepEqual(
      {
        wrap: read("overflow-wrap"),
        white: read("white-space"),
        ellipsis: read("text-overflow"),
        clip: read("overflow"),
        height: read("height", "max-height"),
        width: read("max-width"),
      },
      {
        wrap: "anywhere",
        white: null,
        ellipsis: null,
        clip: null,
        height: null,
        width: "100%",
      },
    );
  });
});

/** The menu's items: an action, a warning line and the destructive action, as a map run gives them. */
function moreMenu(withWarning) {
  const items = [
    { kind: "action", key: "restart", text: "Restart", onPick: () => {} },
    ...(withWarning
      ? [
          {
            kind: "line",
            key: "cut",
            text: "Plan wyprawy jest przycięty.",
            warning: true,
          },
        ]
      : []),
    {
      kind: "action",
      key: "end",
      text: "Zakończ",
      destructive: true,
      onPick: () => {},
    },
  ];
  return createElement(ReactMoreMenu, { items });
}

/** Draws the menu and clicks ⋯, so that the menu stands open; returns its block. */
async function openMenu(draw, withWarning) {
  const root = await draw(moreMenu(withWarning));
  await press(root.querySelector("button"));
  const block = root.querySelector(".more-menu-block");
  assert.ok(block, "the menu stands open after the click");
  return { root, block };
}

// Breaks: a menu drawn in the flow, which pushes the content under it down; one hung under another
// edge of ⋯ or wider than its longest item and the window; a block on `page` or on `highlight`, in
// a frame of `divider` or none, with square corners, or with a shadow, which would darken the text
// under it below the threshold of D-42.
test("the open menu hangs under ⋯ level with its right edge, as wide as its longest item and no wider than the window, on panel with its text in text, framed in accent with --radius-block corners and no shadow", async () => {
  // decision: D-40 "A block over the screen, a step and a window of the tutorial (D-482) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow."
  await withStyledPage(async ({ document, draw }) => {
    const { root, block } = await openMenu(draw, true);
    const read = (target, ...properties) =>
      resolved(document, target, properties);
    assert.equal(read(root, "position"), "relative", "the menu hangs from ⋯");
    assert.deepEqual(
      {
        position: read(block, "position"),
        top: read(block, "top"),
        right: read(block, "right"),
        width: read(block, "width"),
        maxWidth: read(block, "max-width"),
        fill: read(block, "background-color", "background"),
        colour: read(block, "color"),
        frame: read(block, "border"),
        radius: read(block, "border-radius"),
        shadow: read(block, "box-shadow"),
      },
      {
        position: "absolute",
        top: "100%",
        right: "0px",
        width: "max-content",
        maxWidth: "calc(100vw - 2 * var(--space-l))",
        fill: "var(--panel)",
        colour: "var(--text)",
        frame: "var(--frame-width) solid var(--accent)",
        radius: "var(--radius-block)",
        shadow: null,
      },
    );
  });
});

// Breaks: a warning line in `danger`, in `text-secondary` or in `text`; a sentence that does not
// break inside the menu, which a long warning would push out of the window; a plain line in the
// colour of a warning.
test("the warning of the menu is a line of text in warning that breaks inside the menu, and its actions are plain buttons with Zakończ the destructive one", async () => {
  await withStyledPage(async ({ document, draw }) => {
    const { block } = await openMenu(draw, true);
    const line = block.querySelector("p");
    const [restart, end] = block.querySelectorAll("button");
    assert.equal(line.nodeName, "P", "text, not a button");
    assert.equal(resolved(document, line, ["color"]), "var(--warning)");
    assert.equal(resolved(document, line, ["overflow-wrap"]), "anywhere");
    assert.equal(resolved(document, line, ["min-width"]), "0px");
    assert.equal(resolved(document, restart, ["color"]), "var(--text)");
    assert.equal(resolved(document, end, ["color"]), "var(--danger)");
    assert.equal(resolved(document, end, ["border-color"]), "currentcolor");
  });
});

// Breaks: a ⋯ of a size of its own, lower than the touch target in the phone layout; a menu action
// that is not a shared button and holds no minimum there.
test("⋯ and each action of the menu are plain shared buttons, at least --touch-target-min high and wide in the phone layout", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch."
  await withStyledPage(async ({ document, draw }) => {
    const { root, block } = await openMenu(draw, true);
    const buttons = [
      root.querySelector("button"),
      ...block.querySelectorAll("button"),
    ];
    assert.equal(buttons.length, 3);
    for (const button of buttons) {
      assert.equal(button.className.split(" ")[0], "button");
      assert.deepEqual(
        {
          height: resolved(document, button, ["min-height"], [PHONE]),
          width: resolved(document, button, ["min-width"], [PHONE]),
        },
        { height: "var(--touch-target-min)", width: "var(--touch-target-min)" },
      );
    }
    assert.equal(
      resolved(document, root.querySelector("button"), ["background"]),
      "transparent",
      "⋯ has no fill of its own",
    );
  });
});

// Breaks: a closed ⋯ that shows by a class, a mark or a colour that a warning waits in the menu
// (Q12, the way a).
test("a closed ⋯ looks the same with the warning in its menu and without it", async () => {
  await withStyledPage(async ({ document, draw }) => {
    const withWarning = await draw(moreMenu(true));
    const without = await draw(moreMenu(false));
    assert.equal(withWarning.outerHTML, without.outerHTML);
    assert.deepEqual(
      lookOf(document, withWarning.querySelector("button")),
      lookOf(document, without.querySelector("button")),
    );
  });
});
