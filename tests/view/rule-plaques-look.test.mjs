// The look of the rows of the program of a map run that the cascade of the game's stylesheets gives
// (D-308): the bar of the row whose action runs while another rule wins. The stylesheets are the
// real ones, read in the order the page links them (D-421); jsdom drops a `var()` that stands in a
// shorthand, so the colour of a bar is read from the rules themselves, as `body-row-cells.test.mjs`
// reads a frame: of the rules that match an element the last that declares the property wins,
// since rules of equal weight go by their order. Every comparison is of plain data (D-268).
import { assert, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";

/** The colour the game's rules last declare for the left bar of an element of these classes. */
async function declaredBar(tag, classes) {
  let last = null;
  await withPage(({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const element = document.createElement(tag);
    element.className = classes;
    document.body.append(element);
    for (const rule of style.sheet.cssRules) {
      if (
        rule.selectorText === undefined ||
        !element.matches(rule.selectorText)
      )
        continue;
      const colour = rule.style.getPropertyValue("border-left-color");
      if (colour !== "") last = colour;
    }
  });
  return last;
}

const CONDITION_BARS = [
  ["bar-go", "var(--positive)"],
  ["bar-blocked", "var(--warning)"],
  ["bar-unmet", "var(--condition-unmet)"],
];

// Catches a bar of the running row that follows its condition: the rule whose action runs while
// another rule wins has its bar in `running` whether its condition holds, is blocked or is unmet.
for (const [bar] of CONDITION_BARS) {
  test(`the bar of a running row stands in running when its condition is ${bar}`, async () => {
    // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too, is green when the condition holds and it can start, a rule group when one of its rules can, amber when the condition holds and it cannot start, and dark when the condition does not hold, while the bar of the rule whose action is being carried out, where another rule wins now, stands in `running` (D-334) whatever its condition"
    assert.equal(
      await declaredBar("li", `rule-list-row running ${bar}`),
      "var(--running)",
    );
  });
}

// Catches a change that takes the colour of the condition from the rows that do not run, or from
// the header of a group, whose bar stays the summary of its rules (D-308).
test("a row that does not run and the header of a group keep the bar of their condition", async () => {
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too, is green when the condition holds and it can start, a rule group when one of its rules can, amber when the condition holds and it cannot start, and dark when the condition does not hold, while the bar of the rule whose action is being carried out, where another rule wins now, stands in `running` (D-334) whatever its condition"
  for (const [bar, colour] of CONDITION_BARS) {
    assert.equal(
      await declaredBar("li", `rule-list-row winning ${bar}`),
      colour,
    );
    assert.equal(await declaredBar("li", `rule-list-row ${bar}`), colour);
    assert.equal(await declaredBar("div", `rule-list-header ${bar}`), colour);
    assert.equal(
      await declaredBar("div", `rule-list-header running ${bar}`),
      colour,
    );
  }
});
