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

// Breaks: a drawing shown as a mask or tinted by the colour of the text beside it.
test("the stylesheet shows a drawing as the picture of its file, with no mask and no colour of a text", () => {
  // decision: D-43 "A coloured icon (D-27) has its own colours and does not take the colour of the text beside it."
  const rule = ruleOf(".game-icon::after");
  assert.match(rule, /background: var\(--icon\) center/);
  assert.doesNotMatch(rule, /mask|currentColor/);
});

// Breaks: a second place of the view that draws an icon file, or one that takes the icon of an action
// past the look that carries its plate. That one place draws them is the rule „An icon keeps its own
// colours” of the styleguide; that the icon of an action comes with its plate is D-291.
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

// Breaks: two kinds of action with a plate of one colour, and a plate whose colour comes from elsewhere
// than the role of its kind.
test("the plate of each kind of action takes the role of its kind, and no two roles of a plate share a colour", () => {
  // decision: D-40 "The five backgrounds of the plates mean the kind of an action (D-291): `plate-move` going and gathering, `plate-fire` fire and food, `plate-combat` fighting and healing, `plate-crafting` making, `plate-spells` spells."
  const kinds = ["move", "fire", "combat", "crafting", "spells"];
  for (const kind of kinds)
    assert.match(
      ruleOf(`.plate-${kind}`),
      new RegExp(`--plate-fill: var\\(--plate-${kind}\\);`),
    );
  assert.match(
    ruleOf(".game-icon.plate::before"),
    /background: var\(--plate-fill\)/,
  );
  const tokens = readFileSync(
    new URL("../../src/browser/tokens.css", import.meta.url),
    "utf8",
  );
  const colours = [...kinds, "unavailable"].map(
    (kind) => tokens.match(new RegExp(`--plate-${kind}: ([^;]+);`))[1],
  );
  assert.equal(new Set(colours).size, colours.length, colours.join(" "));
});

// Breaks: an unavailable action whose plate keeps its colour or whose drawing does, a dimming by an
// opacity, and a grey that reaches an icon outside a button that cannot be used.
test("in a button that cannot be used the drawing takes the grey filter and the plate the grey plate, and nowhere else", async () => {
  // decision: D-291 "Where an action is unavailable, its drawing and its plate are both grey."
  // decision: D-291 "The icon of a thing is grey in the same way only in a disabled button, and beside a text of another colour it keeps its own."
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
