// The shared checkbox in its React form (D-44, D-265): a native checkbox with its label, ticked or not,
// that a screen can lock in either state, and that can carry a line of explanation under its label.
// Every expected value is written out below. The harness stands first, and every comparison is of
// plain data: Node's assert on a rendered element can take the machine's memory (D-264, D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReactCheckbox } from "../../dist/browser/view/controls/react-checkbox.js";

const LABEL = "Zacznij od nowa";
const EXPLANATION = "Obecna gra trafi na miejsce poprzedniego zapisu.";

/**
 * Clicks the box with the browser's own click, whose activation ticks an unlocked box and leaves a
 * locked one alone; the page's generic click event does not toggle a checkbox.
 */
function clickBox(input) {
  return inAct(() => input.click());
}

/** Draws `element` under the page's body in a React root, in act. */
async function drawn(document, element) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() => root.render(element));
  return { container, root };
}

// Breaks: a locked box that takes a click, one that says it is unticked when it is ticked, or one
// that is not locked at all. The first case of the checkbox: a locked, ticked box gives no change and
// says that it is ticked.
test("a locked ticked checkbox says it is ticked and gives no change when clicked", async () => {
  // decision: D-44 "For a field the player ticks or leaves unticked they build from the shared checkbox, a native checkbox with its label, which can be locked in either state and can carry a line of explanation under the label."
  await withPage(async ({ document }) => {
    const changes = [];
    const { container } = await drawn(
      document,
      createElement(ReactCheckbox, {
        label: LABEL,
        checked: true,
        locked: true,
        onChange: () => changes.push("change"),
      }),
    );
    const input = container.querySelector("input");
    assert.equal(input.type, "checkbox");
    assert.equal(input.checked, true, "the locked box says that it is ticked");
    assert.equal(input.disabled, true, "the box is locked");
    await clickBox(input);
    assert.equal(input.checked, true, "a click leaves the tick where it is");
    assert.deepEqual(changes, [], "a locked box gives no change");
  });
});

// Breaks: a locked, unticked box that a click ticks, or an unlocked box whose click reaches no handler.
test("an unlocked checkbox passes a click to the screen's handler, and a locked unticked one takes no click", async () => {
  // decision: D-44 "For a field the player ticks or leaves unticked they build from the shared checkbox, a native checkbox with its label, which can be locked in either state and can carry a line of explanation under the label."
  await withPage(async ({ document }) => {
    const changes = [];
    const open = await drawn(
      document,
      createElement(ReactCheckbox, {
        label: LABEL,
        checked: false,
        onChange: (event) => changes.push(event.target.checked),
      }),
    );
    await clickBox(open.container.querySelector("input"));
    assert.deepEqual(changes, [true], "a click on an unlocked box ticks it");

    const locked = await drawn(
      document,
      createElement(ReactCheckbox, {
        label: LABEL,
        checked: false,
        locked: true,
        onChange: () => changes.push("locked change"),
      }),
    );
    const lockedInput = locked.container.querySelector("input");
    assert.equal(
      lockedInput.checked,
      false,
      "the locked box says it is unticked",
    );
    await clickBox(lockedInput);
    assert.deepEqual(changes, [true], "a locked unticked box takes no click");
  });
});

// Breaks: the explanation put inside the label, which would make it part of the box's name, or an
// explanation the box does not name as its description.
test("the explanation stands under the label and describes the box, the label alone naming it", async () => {
  // decision: D-44 "For a field the player ticks or leaves unticked they build from the shared checkbox, a native checkbox with its label, which can be locked in either state and can carry a line of explanation under the label."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactCheckbox, {
        label: LABEL,
        checked: false,
        explanation: EXPLANATION,
        onChange: () => {},
      }),
    );
    const label = container.querySelector("label");
    const input = container.querySelector("input");
    const explanation = container.querySelector(".checkbox-explanation");
    assert.equal(label.textContent, LABEL, "the label names the box alone");
    assert.equal(explanation.textContent, EXPLANATION);
    assert.equal(explanation.parentElement.contains(label), true);
    assert.equal(
      input.getAttribute("aria-describedby"),
      explanation.getAttribute("id"),
      "the explanation describes the box",
    );
  });
});

// Breaks: a box without an explanation that still names a description, or one that draws an empty line.
test("a checkbox without an explanation draws no explanation and names no description", async () => {
  // decision: D-44 "For a field the player ticks or leaves unticked they build from the shared checkbox, a native checkbox with its label, which can be locked in either state and can carry a line of explanation under the label."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactCheckbox, {
        label: LABEL,
        checked: true,
        onChange: () => {},
      }),
    );
    assert.equal(container.querySelector(".checkbox-explanation"), null);
    assert.equal(
      container.querySelector("input").hasAttribute("aria-describedby"),
      false,
    );
  });
});
