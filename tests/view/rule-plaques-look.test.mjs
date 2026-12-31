// The look of the rows of the program of a map run that the cascade of the game's stylesheets gives
// (D-308, D-334, D-335): the bar of the row whose action runs while another rule wins, the
// colours of the plaques „teraz” and „potem”, their place, and what stands beside the sentence of the row in
// each layout. The stylesheets are the real ones, read in the order the page links them (D-421); jsdom drops a `var()` that stands in a
// shorthand, so a colour is read from the rules themselves, as `body-row-cells.test.mjs`
// reads a frame: of the rules that match an element the last that declares the property wins,
// since rules of equal weight go by their order. Every comparison is of plain data (D-268).
import { assert, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declared as declaredUnder } from "./stylesheet-rules.mjs";
import { test } from "node:test";

const PHONE = "(width < 1280px)";

/** The value the game's rules last declare for `property` of an element of these classes. */
async function declared(tag, classes, property) {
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
      const colour = rule.style.getPropertyValue(property);
      if (colour !== "") last = colour;
    }
  });
  return last;
}

const declaredBar = (tag, classes) =>
  declared(tag, classes, "border-left-color");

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

/** A row with every part of its sentence and beside it, in a list of a map run, under the game's stylesheets. */
function rowIn(document) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  document.body.innerHTML = `<ol class="rule-list in-run"><li class="rule-list-row">
    <span class="rule-list-body">
      <span class="rule-head"><span class="rule-number"></span><span class="rule-plaques"></span></span>
      <span class="rule-content">
        <span class="rule-sentence"><span class="rule-act"><span class="rule-reason"></span></span></span>
        <span class="rule-side"><span class="rule-time"></span><span class="rule-turn"></span></span>
      </span>
    </span></li></ol>`;
  return (name) => document.querySelector(name);
}

// Catches the column at the right of a row lost in the computer layout, where a row whose data wraps drops
// its parts under the action, and that column left in the phone layout, where it takes the width of the
// sentence and stands the caption of the turn beside the word „tura”.
test("the time, the count and the caption stand in a column at the right in the computer layout and in the lines of the sentence in the phone layout", async () => {
  // decision: D-293 "In the phone layout the row of a rule of a fight shows the caption of its turn (D-1263) in the place of „tura”."
  await withPage(({ document }) => {
    const part = rowIn(document);
    const look = (name, property, media) =>
      declaredUnder(part(name), property, media);
    assert.deepEqual(
      ["display", "flex-direction", "align-items"].map((property) =>
        look(".rule-side", property, null),
      ),
      ["flex", "column", "flex-end"],
    );
    assert.equal(look(".rule-list-row", "flex-wrap", null), "nowrap");
    assert.equal(look(".rule-side", "display", PHONE), "contents");
    assert.equal(look(".rule-time", "display", PHONE), "none");
  });
});

// Catches plaques that stand in the line of the row, where one that comes makes the row higher, side by side
// or without the least height of the row that holds both.
test("the plaques stand under the number, one under the other, out of the flow of a row high enough for both", async () => {
  // decision: D-1372 "The plaques „teraz” (D-334) and „potem” (D-335) stand at the left of the row, under the number of the rule, one under the other where a row carries both, and one that comes or goes moves nothing."
  // decision: D-1372 "In the computer layout every row of the program of a map run is therefore at least 62 px high."
  await withPage(({ document }) => {
    const part = rowIn(document);
    assert.deepEqual(
      ["position", "top", "flex-direction"].map((property) =>
        declaredUnder(part(".rule-plaques"), property, null),
      ),
      ["absolute", "100%", "column"],
    );
    assert.equal(
      declaredUnder(part(".rule-list-row"), "min-height", null),
      "62px",
    );
  });
});

// Catches a reason that breaks into a second line and moves the rows under it.
test("a reason that does not fit its line is cut with three dots", async () => {
  // decision: D-1371 "In both a reason that does not fit is cut with „…” and never goes to a new line, and the count, the time and the caption are never cut."
  await withPage(({ document }) => {
    const reason = rowIn(document)(".rule-reason");
    assert.deepEqual(
      ["white-space", "overflow", "text-overflow"].map((property) =>
        declaredUnder(reason, property, null),
      ),
      ["nowrap", "hidden", "ellipsis"],
    );
  });
});

// Catches the whole reason of the open rule in the colour of plain text, which says of no obstacle.
test("the reason in the editing of a rule stands in warning", async () => {
  // decision: D-1371 "The editing of a rule of the copy shows the whole reason in `warning` under the sentence of the rule (D-288), in a place that has room for the longest reason of the game and stays, empty, where the rule names none."
  assert.equal(
    await declared("p", "rule-panel-reason", "color"),
    "var(--warning)",
  );
});

// Catches a plaque in the colour of the other word, or a frame that does not follow its word: the
// plaque „teraz” stands in `running` and „potem” in `positive`, word and frame alike (D-334, D-335).
for (const [word, role] of [
  ["now", "var(--running)"],
  ["next", "var(--positive)"],
]) {
  test(`the plaque ${word} has its word in ${role} and its frame in the colour of its word`, async () => {
    // decision: D-334 "In the program of the screen of a map run, while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it"
    // decision: D-335 "In the program of the screen of a map run, while the row „Potem” names a rule, the row of that rule carries the plaque „potem”, its word and its frame in `positive`, and no other row carries it"
    const classes = `rule-plaque rule-plaque-${word}`;
    assert.equal(await declared("span", classes, "color"), role);
    assert.equal(
      await declared("span", classes, "border-color"),
      "currentcolor",
    );
  });
}
