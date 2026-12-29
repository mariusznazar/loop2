// The icon of the game (D-27, D-43, D-291) as the one control that draws it gives it and as the game's
// stylesheets show it, on jsdom through tests/view/page-document.mjs (D-264). jsdom draws no picture and
// drops a shorthand that holds `var()` from its computed style, and it reads no pseudo-element of these rules,
// so the cases of the look read the rules of the sheet as text, by the tokens they name. The look in a real
// browser is checked in the browser (D-88, D-396).
import { assert, withPage } from "./page-document.mjs";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ReactPickCell } from "../../dist/browser/view/controls/react-pick-cell.js";
import { GameIcon } from "../../dist/browser/view/controls/react-game-icon.js";
import { actionLook } from "../../dist/browser/view/icon-look.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";

const VIEW = new URL("../../src/browser/view/", import.meta.url);

/** The element `props` of the control give, read back from its markup. */
async function drawn(control, props, read) {
  await withPage(({ document }) => {
    const host = document.createElement("div");
    host.innerHTML = renderToStaticMarkup(createElement(control, props));
    return read(host.firstElementChild);
  });
}

/** The declarations of the first rule of the stylesheets whose selector is `selector`, on one line. */
function ruleOf(selector) {
  const text = gameStylesheetText()
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ");
  const at = text.indexOf(`} ${selector} {`);
  assert.ok(at >= 0, `the rule ${selector}`);
  return text.slice(text.indexOf("{", at) + 1, text.indexOf("}", at + 1));
}

// Breaks: an icon of a thing on a plate, an icon of an action without the plate of its kind, one that a
// reader of the screen reads twice, and a named one it does not read.
test("the icon of a thing stands on no plate, that of an action on the plate of its kind, each naming its own file", async () => {
  // decision: D-291 "The icon of a thing has no plate."
  // decision: D-291 "The icon of an action stands on a plate in the colour of the kind of the action (D-40) wherever the game shows it"
  await drawn(GameIcon, { icon: "stick" }, (icon) => {
    assert.equal(icon.getAttribute("class"), "game-icon");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/stick.svg")',
    );
  });
  await drawn(GameIcon, { ...actionLook("spark"), large: true }, (icon) => {
    assert.equal(
      icon.getAttribute("class"),
      "game-icon large plate plate-spells",
    );
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/spark.svg")',
    );
  });
  await drawn(GameIcon, { icon: "berry", label: "jagoda" }, (icon) => {
    assert.equal(icon.getAttribute("role"), "img");
    assert.equal(icon.getAttribute("aria-label"), "jagoda");
    assert.equal(icon.getAttribute("aria-hidden"), null);
  });
});

// Breaks: a second place of the view that draws an icon file, or one that takes the icon of an action
// past the look that carries its plate.
test("one module of the view draws the icons of the game, one the signs of the interface, and the icon of an action is read with its plate alone", () => {
  // decision: D-291 "The icon of an action stands on a plate in the colour of the kind of the action (D-40) wherever the game shows it"
  const sources = readdirSync(VIEW, { recursive: true })
    .map((name) => name.replaceAll("\\", "/"))
    .filter((name) => /\.tsx?$/.test(name))
    .map((name) => [name, readFileSync(new URL(name, VIEW), "utf8")]);
  const having = (pattern) =>
    sources
      .filter(([, text]) => pattern.test(text))
      .map(([name]) => name)
      .sort();
  assert.deepEqual(having(/["`(]\/icons\//), [
    "controls/react-button.tsx",
    "controls/react-game-icon.tsx",
  ]);
  assert.deepEqual(having(/ACTIONS(\[[^\]]*\]|\.\w+)\s*\.icon/), []);
  assert.deepEqual(having(/\bactionLook\(/).includes("rule-row.tsx"), true);
});

test("a drawing stands at 16 px or, large, at 32 px, and the plate goes beyond it by 2 px or 3 px with corners of 4 px", () => {
  const tokens = readFileSync(
    new URL("../../src/browser/tokens.css", import.meta.url),
    "utf8",
  );
  for (const [name, value] of Object.entries({
    "icon-size-small": "16px",
    "icon-size-large": "32px",
    "plate-extent-small": "2px",
    "plate-extent-large": "3px",
    "radius-plate": "4px",
    "creature-line-width": "1px",
    "plate-move": "#3b754e",
    "plate-fire": "#8a5a1c",
    "plate-combat": "#4c1d20",
    "plate-crafting": "#22354c",
    "plate-spells": "#613e8a",
    "plate-unavailable": "#2a2520",
  }))
    assert.ok(tokens.includes(`--${name}: ${value};`), `${name}: ${value}`);
  assert.match(ruleOf(".game-icon"), /width: var\(--icon-size-small\)/);
  assert.match(ruleOf(".game-icon"), /height: var\(--icon-size-small\)/);
  assert.match(ruleOf(".game-icon.large"), /width: var\(--icon-size-large\)/);
  assert.match(ruleOf(".game-icon.large"), /height: var\(--icon-size-large\)/);
  const plate = ruleOf(".game-icon.plate::before");
  assert.match(plate, /inset: calc\(-1 \* var\(--plate-extent\)\)/);
  assert.match(plate, /border-radius: var\(--radius-plate\)/);
  assert.match(plate, /background: var\(--plate-fill\)/);
});

// Breaks: an unavailable action whose plate keeps its colour or whose drawing does, a dimming by an
// opacity, and a grey that reaches an icon outside a button that cannot be used.
test("in a button that cannot be used the drawing takes the grey filter and the plate the grey plate, and nowhere else", async () => {
  // decision: D-291 "Where an action is unavailable, its drawing and its plate are both grey."
  // decision: D-40 "The background `plate-unavailable` means that the action is unavailable now, and none of the six stands for anything else."
  assert.match(
    ruleOf(
      '.button:disabled .game-icon::after, .button[aria-disabled="true"] .game-icon::after',
    ),
    /^ filter: url\("#icon-grey"\); $/,
  );
  assert.match(
    ruleOf(
      '.button:disabled .game-icon.plate, .button[aria-disabled="true"] .game-icon.plate',
    ),
    /^ --plate-fill: var\(--plate-unavailable\); $/,
  );
  assert.equal(gameStylesheetText().match(/#icon-grey/g).length, 1);
  await drawn(
    ReactPickCell,
    {
      ...actionLook("spark"),
      text: "Iskra",
      chosen: false,
      reason: "za mało energii natury",
      greyed: true,
    },
    (cell) => {
      const icon = cell.querySelector(".game-icon.plate-spells");
      assert.ok(icon, "a cell that cannot be picked keeps its icon");
      assert.ok(
        cell.matches('.button:disabled, .button[aria-disabled="true"]'),
        "the cell is a button that cannot be used",
      );
    },
  );
});
