// The look of the explanation of the plaque of the resurrection (D-217, D-40), a shared part both screens
// place: its rules stand in the stylesheet of the part, which the game's page links. The values are
// written out from the decisions, not computed (D-73); the plaque in a real browser is checked there (D-88).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gameStylesheetNames } from "./game-stylesheets.mjs";

const PLAQUE_CSS = readFileSync(
  new URL("../../src/browser/resurrection-plaque.css", import.meta.url),
  "utf8",
).replace(/\s+/g, " ");

/** The text of the rule whose selector is `selector` in the stylesheet of the plaque. */
function ruleOf(selector) {
  const start = PLAQUE_CSS.indexOf(`${selector} {`);
  assert.ok(
    start >= 0,
    `the stylesheet of the plaque has the rule ${selector}`,
  );
  return PLAQUE_CSS.slice(start, PLAQUE_CSS.indexOf("}", start));
}

// Catches the explanation in another role than text-secondary or at another size than a detail, the
// sentence of what a death takes not in danger, and the rules left out of the part's own stylesheet.
test("the explanation of the plaque is text-secondary at the size of a detail, its sentence of what a death takes in danger, in the stylesheet of the plaque", () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first, `text` content to read, `text-secondary` a description, explanation or note, `text-label` the name of a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→”, and the lines of a bracket of a condition, and `text-disabled` that this cannot be used now"
  assert.match(ruleOf(".resurrection-explanation"), /margin: 0/);
  assert.match(
    ruleOf(".resurrection-explanation"),
    /font-size: var\(--font-size-detail\)/,
  );
  assert.match(
    ruleOf(".resurrection-explanation"),
    /color: var\(--text-secondary\)/,
  );
  assert.match(
    ruleOf(".resurrection-explanation-danger"),
    /color: var\(--danger\)/,
  );
});

// Catches a stylesheet of the plaque that the game's page does not link, or links before styles.css,
// where a rule of the shared part would lose to what is shared by all.
test("the game's page links the stylesheet of the plaque after styles.css", () => {
  const names = gameStylesheetNames();
  assert.ok(names.includes("resurrection-plaque.css"), "it is linked");
  assert.ok(
    names.indexOf("resurrection-plaque.css") > names.indexOf("styles.css"),
    "after styles.css",
  );
});
