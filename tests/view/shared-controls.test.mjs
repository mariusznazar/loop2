// The shared controls in their React form (D-44, D-265): each control the screens use is a
// React component whose element carries the tag, classes and attributes the look in styles.css
// and the screens rely on, and answers a click, a typed value or a choice as the screen's handler
// expects. Every expected value is written out below. The harness stands first, and every
// comparison is of plain data: Node's assert on a rendered element can take the machine's memory
// (D-264, D-268).
import {
  assert,
  fire,
  inAct,
  press,
  typeInto,
  withPage,
} from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReactButton } from "../../dist/browser/view/controls/react-button.js";
import {
  ReactFormNote,
  ReactFormWarning,
  ReactPasswordField,
  ReactTextField,
} from "../../dist/browser/view/controls/react-text-field.js";
import { ReactPickCell } from "../../dist/browser/view/controls/react-pick-cell.js";
import { ReactSelectList } from "../../dist/browser/view/controls/react-select-list.js";
import { ReactNumberField } from "../../dist/browser/view/controls/react-number-field.js";
import { ReactSwitch } from "../../dist/browser/view/controls/react-switch.js";
import { ReactJoinedSwitch } from "../../dist/browser/view/controls/react-joined-switch.js";
import { ReactItemBadge } from "../../dist/browser/view/controls/react-item-badge.js";
import {
  ReactMoreMenu,
  ReactMoreMenuBlock,
} from "../../dist/browser/view/controls/react-more-menu.js";
import { ReactTabBar } from "../../dist/browser/view/controls/react-tab-bar.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { ProgramsHead } from "../../dist/browser/view/program-head.js";
import { readNumberField } from "../../dist/browser/view/program-editor.js";
import { readTripCount } from "../../dist/browser/view/trip-editor.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";

// --- drawing a control -------------------------------------------------------------------------

/** Draws `element` under the page's body in a React root, in act. */
async function drawn(document, element) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() => root.render(element));
  return { container, root };
}

/** The one element a drawing holds. */
function drawnElement({ container }) {
  assert.equal(container.children.length, 1, "one element is drawn");
  return container.firstElementChild;
}

/**
 * Every attribute of `element` as plain data, so a case names the attributes it expects and no
 * more. An input's `value` attribute is left out: React writes it, it is no part of the look, and
 * a case reads the value shown as `input.value`.
 */
function attributesOf(element) {
  return Object.fromEntries(
    [...element.attributes]
      .filter(({ name }) => !(name === "value" && element.nodeName === "INPUT"))
      .map(({ name, value }) => [name, value]),
  );
}

// --- the button --------------------------------------------------------------------------------

const BUTTON_TEXT = "Zaloguj";

test("a plain button is a button of the type button with the class button, and shows its text", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(document, createElement(ReactButton, { text: BUTTON_TEXT })),
    );
    assert.equal(button.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(button), { type: "button", class: "button" });
    assert.equal(button.textContent, BUTTON_TEXT);
  });
});

test("a button with an accessible name carries it as aria-label and keeps its visible text", async () => {
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "×", label: "Zamknij" }),
      ),
    );
    assert.deepEqual(attributesOf(button), {
      type: "button",
      class: "button",
      "aria-label": "Zamknij",
    });
    assert.equal(button.textContent, "×");
  });
});

test("a button given the id of what describes it carries it as aria-describedby", async () => {
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: BUTTON_TEXT,
          describedBy: "why",
        }),
      ),
    );
    assert.deepEqual(attributesOf(button), {
      type: "button",
      class: "button",
      "aria-describedby": "why",
    });
  });
});

test("a submit button is of the type submit, and a button given no submit is never", async () => {
  await withPage(async ({ document }) => {
    const submit = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: BUTTON_TEXT, submit: true }),
      ),
    );
    assert.deepEqual(attributesOf(submit), { type: "submit", class: "button" });
    const other = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: BUTTON_TEXT, submit: false }),
      ),
    );
    assert.equal(other.getAttribute("type"), "button");
  });
});

// The kinds of the shared button. Each class is written out, since a form that left it out would
// show a plain button; none of these kinds says anything of selection, so none has aria-pressed.
const KIND_CASES = [
  {
    name: "a destructive button",
    kind: "destructive",
    text: "Usuń",
    expectedClass: "button destructive",
  },
  {
    name: "a button in positive",
    kind: "positive",
    text: "Odbierz",
    expectedClass: "button positive",
  },
  {
    name: "a main button outside a form",
    // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and „Wejdź →” in the bar pinned to the bottom of the screen in the phone layout"
    kind: "main",
    text: "Wejdź jako Ala →",
    expectedClass: "button main",
  },
  {
    name: "a secondary action",
    // decision: D-275 "An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card —, and „Pomiń” and „Pomiń samouczek”, which skip the steps of the tutorial beside the button that goes on in a step or a window of it (D-482), are secondary actions"
    kind: "secondary",
    text: "Nie pamiętam hasła",
    expectedClass: "button secondary",
  },
  {
    name: "a dashed button",
    // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
    kind: "dashed",
    text: "+ nowa postać",
    expectedClass: "button dashed",
  },
  {
    name: "an action of a section",
    // decision: D-274 "A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it."
    kind: "action",
    text: "Kup",
    expectedClass: "button action",
  },
];

for (const { name, kind, text, expectedClass } of KIND_CASES) {
  test(`${name} is a button of the type button with the class ${expectedClass}, and says nothing of selection`, async () => {
    // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
    await withPage(async ({ document }) => {
      const button = drawnElement(
        await drawn(document, createElement(ReactButton, { text, kind })),
      );
      assert.deepEqual(attributesOf(button), {
        type: "button",
        class: expectedClass,
      });
      assert.equal(button.textContent, text);
    });
  });
}

// Catches a destructive button neutral at rest, its text `text` until the pointer or the focus comes:
// the rule that gives its text `danger` must hold at rest, through the stylesheets as the page links
// them, and a disabled one keeps `text-disabled` as every disabled button does (D-44).
test("a destructive button has its text in danger at rest, a plain one in text, and a disabled one in text-disabled", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const { getComputedStyle } = document.defaultView;
    const colour = (element) =>
      getComputedStyle(element).getPropertyValue("color");
    const destructive = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "Usuń", kind: "destructive" }),
      ),
    );
    assert.equal(colour(destructive), "var(--danger)");
    const plain = drawnElement(
      await drawn(document, createElement(ReactButton, { text: "Anuluj" })),
    );
    assert.equal(colour(plain), "var(--text)");
    const disabled = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Usuń",
          kind: "destructive",
          disabled: true,
        }),
      ),
    );
    assert.equal(colour(disabled), "var(--text-disabled)");
  });
});

test("a button with a picture draws the picture before its text, and the text stays its name", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls"
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Kuba",
          picture: createElement("span", { "aria-hidden": "true" }),
        }),
      ),
    );
    assert.equal(button.firstElementChild.getAttribute("aria-hidden"), "true");
    assert.equal(button.firstChild, button.firstElementChild);
    assert.equal(button.textContent, "Kuba");
  });
});

test("a button selected in its group carries the class selected and aria-pressed true, and one not selected aria-pressed false", async () => {
  await withPage(async ({ document }) => {
    const selected = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "Zaloguj się", selected: true }),
      ),
    );
    assert.deepEqual(attributesOf(selected), {
      type: "button",
      class: "button selected",
      "aria-pressed": "true",
    });
    const notSelected = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "Załóż konto", selected: false }),
      ),
    );
    assert.deepEqual(attributesOf(notSelected), {
      type: "button",
      class: "button",
      "aria-pressed": "false",
    });
  });
});

test("a tab selected in its group is a button with the classes tab and selected and aria-pressed true", async () => {
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group"
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Zaloguj się",
          kind: "tab",
          selected: true,
        }),
      ),
    );
    assert.equal(button.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(button), {
      type: "button",
      class: "button tab selected",
      "aria-pressed": "true",
    });
  });
});

test("a tab not selected in its group has the class tab alone and aria-pressed false", async () => {
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group"
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Załóż konto",
          kind: "tab",
          selected: false,
        }),
      ),
    );
    assert.deepEqual(attributesOf(button), {
      type: "button",
      class: "button tab",
      "aria-pressed": "false",
    });
  });
});

test("a click on a tab reaches the screen's handler, and the screen's selection is what aria-pressed shows", async () => {
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group"
  await withPage(async ({ document }) => {
    let chosen = "login";
    const render = () =>
      createElement(
        "div",
        null,
        createElement(ReactButton, {
          text: "Zaloguj się",
          kind: "tab",
          selected: chosen === "login",
          onClick: () => {
            chosen = "login";
          },
        }),
        createElement(ReactButton, {
          text: "Załóż konto",
          kind: "tab",
          selected: chosen === "register",
          onClick: () => {
            chosen = "register";
          },
        }),
      );
    const drawing = await drawn(document, render());
    const [login, register] = drawing.container.querySelectorAll("button");
    assert.equal(login.getAttribute("aria-pressed"), "true");
    assert.equal(register.getAttribute("aria-pressed"), "false");
    await press(register);
    await inAct(() => drawing.root.render(render()));
    assert.equal(login.getAttribute("aria-pressed"), "false");
    assert.equal(register.getAttribute("aria-pressed"), "true");
  });
});

test("a button given aria-expanded carries it as given, and one given none carries none", async () => {
  await withPage(async ({ document }) => {
    const opened = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "Konto", expanded: true }),
      ),
    );
    assert.deepEqual(attributesOf(opened), {
      type: "button",
      class: "button",
      "aria-expanded": "true",
    });
    const closed = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "Konto", expanded: false }),
      ),
    );
    assert.deepEqual(attributesOf(closed), {
      type: "button",
      class: "button",
      "aria-expanded": "false",
    });
    const unsaid = drawnElement(
      await drawn(document, createElement(ReactButton, { text: "Konto" })),
    );
    assert.deepEqual(attributesOf(unsaid), { type: "button", class: "button" });
  });
});

test("a submit button that waits shows its waiting text, is disabled and busy, and is whole again when it stops", async () => {
  // decision: D-44 "A control awaiting a server response is disabled"
  await withPage(async ({ document }) => {
    const props = { text: BUTTON_TEXT, submit: true };
    const drawing = await drawn(
      document,
      createElement(ReactButton, { ...props, waitingText: "Logowanie…" }),
    );
    const button = drawnElement(drawing);
    assert.deepEqual(attributesOf(button), {
      type: "submit",
      class: "button",
      disabled: "",
      "aria-busy": "true",
    });
    assert.equal(button.textContent, "Logowanie…");

    await inAct(() =>
      drawing.root.render(
        createElement(ReactButton, { ...props, waitingText: null }),
      ),
    );
    assert.deepEqual(attributesOf(button), { type: "submit", class: "button" });
    assert.equal(button.textContent, BUTTON_TEXT);
  });
});

// A button of a card that waits is locked with its text kept (D-44): the screen gives `disabled`,
// the look of the kind stays, and the button does not claim to be busy.
const LOCKED_CASES = [
  {
    name: "a plain button",
    props: { text: "Nie pamiętam hasła" },
    expected: { type: "button", class: "button" },
  },
  {
    name: "a button selected in its group",
    props: { text: "Zaloguj się", selected: true },
    expected: {
      type: "button",
      class: "button selected",
      "aria-pressed": "true",
    },
  },
  {
    name: "a secondary action",
    props: { text: "Wróć do logowania", kind: "secondary" },
    expected: { type: "button", class: "button secondary" },
  },
  {
    name: "a main button",
    props: { text: "Wejdź", kind: "main" },
    expected: { type: "button", class: "button main" },
  },
  {
    name: "an action of a section",
    props: { text: "Kup", kind: "action" },
    expected: { type: "button", class: "button action" },
  },
  {
    name: "a tab selected in its group",
    props: { text: "Zaloguj się", kind: "tab", selected: true },
    expected: {
      type: "button",
      class: "button tab selected",
      "aria-pressed": "true",
    },
  },
  {
    name: "a tab not selected in its group",
    props: { text: "Załóż konto", kind: "tab", selected: false },
    expected: {
      type: "button",
      class: "button tab",
      "aria-pressed": "false",
    },
  },
];

for (const { name, props, expected } of LOCKED_CASES) {
  test(`${name} locked while the screen waits is disabled with its text kept and is not busy`, async () => {
    // decision: D-44 "A control awaiting a server response is disabled"
    await withPage(async ({ document }) => {
      const button = drawnElement(
        await drawn(
          document,
          createElement(ReactButton, { ...props, disabled: true }),
        ),
      );
      assert.deepEqual(attributesOf(button), { ...expected, disabled: "" });
      assert.equal(button.textContent, props.text);
    });
  });
}

// Breaks: a button that ignores `onClick` leaves `clicks` empty after the first click; one that
// stays enabled while it waits or is locked makes the click after it reach the handler.
test("a click on the button reaches the screen's handler, and a waiting or a locked button gives none", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const clicks = [];
    const onClick = () => clicks.push("click");
    const drawing = await drawn(
      document,
      createElement(ReactButton, { text: BUTTON_TEXT, onClick }),
    );
    const button = drawnElement(drawing);
    await press(button);
    assert.deepEqual(clicks, ["click"]);

    await inAct(() =>
      drawing.root.render(
        createElement(ReactButton, {
          text: BUTTON_TEXT,
          onClick,
          waitingText: "Logowanie…",
        }),
      ),
    );
    await press(button);
    assert.deepEqual(clicks, ["click"], "a waiting button is not clicked");

    await inAct(() =>
      drawing.root.render(
        createElement(ReactButton, {
          text: BUTTON_TEXT,
          onClick,
          disabled: true,
        }),
      ),
    );
    await press(button);
    assert.deepEqual(clicks, ["click"], "a locked button is not clicked");
  });
});

// --- the button of a cell of the body row ------------------------------------------------------

// A cell as a screen gives it: the name, the number, the share of the fill and the role of its
// colour, and the note. Made-up values; the button knows no screen (D-395).
const CELL = {
  name: "Sytość",
  number: "14",
  note: "głoduje",
  bar: { share: 0.14, fillRole: "satiety-fill" },
};

/** The classes of the children of `element`, in the order they stand. */
function childClasses(element) {
  return [...element.children].map((child) => child.getAttribute("class"));
}

// Breaks: a button that leaves out a part, puts the note above the bar or the number before the name,
// or does not pass the share to the fill, fails here.
test("a button of a cell holds the name and the number on one line, a bar under them and a note under the bar, and says whether its explanation stands open", async () => {
  // decision: D-44 "Besides the kinds above, the button has the kind of the button of a cell of the body row: it carries the name of a value at its left and its number at its right on one line, a bar under them and a note under the bar, and says whether the explanation of its value stands open (D-450)."
  await withPage(async ({ document }) => {
    const closed = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          expanded: false,
        }),
      ),
    );
    assert.equal(closed.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(closed), {
      type: "button",
      class: "button value-cell",
      "aria-expanded": "false",
    });
    assert.deepEqual(childClasses(closed), [
      "value-cell-head",
      "value-cell-bar",
      "value-cell-note",
    ]);
    const [head, bar, note] = closed.children;
    assert.deepEqual(childClasses(head), [
      "value-cell-name",
      "value-cell-number",
    ]);
    assert.equal(head.children[0].textContent, "Sytość");
    assert.equal(head.children[1].textContent, "14");
    assert.equal(note.textContent, "głoduje");
    assert.equal(bar.children.length, 1);
    const fill = bar.firstElementChild;
    assert.equal(fill.getAttribute("class"), "value-cell-fill satiety-fill");
    assert.equal(fill.style.getPropertyValue("--share"), "0.14");

    const open = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          expanded: true,
        }),
      ),
    );
    assert.equal(open.getAttribute("aria-expanded"), "true");
  });
});

// Breaks: parts drawn as adjacent spans with nothing between them, whose text — the button's name for a
// reader of the screen — runs together as „Sytość14głoduje”; and a button that does not name the block
// it opens by aria-controls, or names one where it is given none.
test("the parts of a cell stand apart in its text, and a button given the id of the block it opens names it by aria-controls", async () => {
  // decision: D-44 "Besides the kinds above, the button has the kind of the button of a cell of the body row: it carries the name of a value at its left and its number at its right on one line, a bar under them and a note under the bar, and says whether the explanation of its value stands open (D-450)."
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          expanded: true,
          controls: "explanation-1",
        }),
      ),
    );
    assert.equal(cell.textContent, "Sytość 14 głoduje");
    assert.equal(cell.getAttribute("aria-controls"), "explanation-1");
    const noNote = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: { ...CELL, note: null },
        }),
      ),
    );
    assert.equal(noNote.textContent, "Sytość 14");
    assert.equal(noNote.hasAttribute("aria-controls"), false);
    const plain = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "Anuluj", controls: "panel-2" }),
      ),
    );
    assert.equal(plain.getAttribute("aria-controls"), "panel-2");
  });
});

// Breaks: a button that draws an empty note under a value that has none, which takes a line of the cell.
test("a button of a cell with no note draws none, and one given a scale draws it in place of the fill", async () => {
  // decision: D-44 "Besides the kinds above, the button has the kind of the button of a cell of the body row: it carries the name of a value at its left and its number at its right on one line, a bar under them and a note under the bar, and says whether the explanation of its value stands open (D-450)."
  await withPage(async ({ document }) => {
    const noNote = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: { ...CELL, note: null },
        }),
      ),
    );
    assert.deepEqual(childClasses(noNote), [
      "value-cell-head",
      "value-cell-bar",
    ]);
    const scaled = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: {
            ...CELL,
            bar: {
              scale: createElement("span", { className: "scale-probe" }),
            },
          },
        }),
      ),
    );
    const scaleBar = scaled.children[1];
    assert.equal(scaleBar.getAttribute("class"), "value-cell-scale");
    assert.deepEqual(childClasses(scaleBar), ["scale-probe"]);
  });
});

test("a button of a cell carries the states its screen names as classes beside its own, and says nothing of them otherwise", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component, and `src/browser/styles.css` stays the one place of the look of the controls."
  await withPage(async ({ document }) => {
    const marked = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: { ...CELL, marks: ["alarm", "warming"] },
        }),
      ),
    );
    assert.equal(
      marked.getAttribute("class"),
      "button value-cell alarm warming",
    );
    assert.equal(marked.hasAttribute("aria-expanded"), false);
    const bare = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "value-cell", cell: CELL }),
      ),
    );
    assert.equal(bare.getAttribute("class"), "button value-cell");
  });
});

// Breaks: a cell that ignores `onClick`, or one that stays clickable while it is locked.
test("a click on a button of a cell reaches the screen's handler, and a locked one gives none", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component, and `src/browser/styles.css` stays the one place of the look of the controls."
  await withPage(async ({ document }) => {
    const clicks = [];
    const onClick = () => clicks.push("click");
    const drawing = await drawn(
      document,
      createElement(ReactButton, { kind: "value-cell", cell: CELL, onClick }),
    );
    const cell = drawnElement(drawing);
    await press(cell);
    assert.deepEqual(clicks, ["click"]);
    await inAct(() =>
      drawing.root.render(
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          onClick,
          disabled: true,
        }),
      ),
    );
    await press(cell);
    assert.deepEqual(clicks, ["click"], "a locked cell is not clicked");
  });
});

/**
 * The text of the game's stylesheets with `:hover` written as the class `is-hovered`: jsdom never
 * matches `:hover`, so a case puts the class on the element and reads the pointer's rules through the
 * same cascade as the rest.
 */
function stylesheetWithPointerClass() {
  return gameStylesheetText().replaceAll(":hover", ".is-hovered");
}

/**
 * The last value the plain rules of the stylesheet declare for `element` as the first of `properties`
 * that a rule holds, a longhand before its shorthand, read from the rules themselves: jsdom drops a declaration that holds `var()` from its computed style where it
 * stands in a shorthand, such as the background `highlight` that every button takes under the pointer
 * and the width of a frame, so they show nowhere else. Rules stand in the order the cascade reads
 * them, and of two rules that match, the later one has the greater specificity for the rules of the
 * controls, so the last is the winner. Blocks of `@media` hold no selector and are left out, as
 * jsdom leaves them out.
 */
function lastDeclared(document, element, ...properties) {
  let last = null;
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    for (const property of properties) {
      const value = rule.style.getPropertyValue(property);
      if (value === "") continue;
      last = value;
      break;
    }
  }
  return last;
}

// Breaks: the pointer's background `highlight` reaching the cell, which would swallow the empty part
// of its bar, whose track stands in the same colour; the name staying grey under the pointer or when open.
test("under the pointer a button of a cell keeps its background and lightens its name to text-strong, as an open one does, and a plain button takes highlight", async () => {
  // decision: D-40 "The button of a cell of the body row (D-44) takes no background `highlight` under the pointer, since the track of its bar stands in that colour, and its name stands in `text-strong` under the pointer and while its explanation stands open."
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass();
    document.head.append(style);
    const name = (cell) =>
      window.getComputedStyle(cell.querySelector(".value-cell-name")).color;
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "value-cell", cell: CELL }),
      ),
    );
    assert.equal(name(cell), "var(--text-label)", "at rest the name is grey");
    cell.classList.add("is-hovered");
    assert.equal(name(cell), "var(--text-strong)", "under the pointer");
    assert.equal(
      lastDeclared(document, cell, "background-color", "background"),
      "transparent",
    );
    const open = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          expanded: true,
        }),
      ),
    );
    assert.equal(name(open), "var(--text-strong)", "open, with no pointer");
    const closed = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          expanded: false,
        }),
      ),
    );
    assert.equal(name(closed), "var(--text-label)", "closed, with no pointer");
    const plain = drawnElement(
      await drawn(document, createElement(ReactButton, { text: "Anuluj" })),
    );
    plain.classList.add("is-hovered");
    assert.equal(
      lastDeclared(document, plain, "background-color", "background"),
      "var(--highlight)",
      "the plain button takes highlight under the pointer",
    );
  });
});

/** The condition of the blocks of the phone layout on a device whose pointer cannot hover (D-396). */
const TOUCH = "(width < 1280px) and (hover: none)";

/**
 * The colour of the name of `cell` that the rules give it on a device whose pointer cannot hover: the
 * last of the plain rules and of the rules of the blocks `TOUCH` that match the name, in the order the
 * cascade reads them. jsdom applies no block of a media feature, so the case reads the rules themselves;
 * of two rules of the cell's name that match, the later has the greater specificity.
 */
function nameColourOnTouch(document, cell) {
  const name = cell.querySelector(".value-cell-name");
  const media = [];
  let last = null;
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.media !== undefined) media.push(rule.media.mediaText);
    const held =
      rule.selectorText !== undefined
        ? [rule]
        : rule.media?.mediaText === TOUCH
          ? [...rule.cssRules]
          : [];
    for (const inner of held) {
      if (!name.matches(inner.selectorText)) continue;
      const colour = inner.style.getPropertyValue("color");
      if (colour !== "") last = colour;
    }
  }
  assert.ok(
    media.includes(TOUCH),
    `a block ${TOUCH} among ${media.join("; ")}`,
  );
  return last;
}

// Breaks: a browser of touch keeps `:hover` on the cell last tapped, so a cell closed by a tap would keep
// the lit name of an open one until the next tap elsewhere; the open cell must keep its lit name there.
test("on a device whose pointer cannot hover a closed cell under the pointer keeps its grey name, and an open one its lit name", async () => {
  // decision: D-40 "The button of a cell of the body row (D-44) takes no background `highlight` under the pointer, since the track of its bar stands in that colour, and its name stands in `text-strong` under the pointer and while its explanation stands open."
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass();
    document.head.append(style);
    const tapped = async (expanded) => {
      const cell = drawnElement(
        await drawn(
          document,
          createElement(ReactButton, {
            kind: "value-cell",
            cell: CELL,
            expanded,
          }),
        ),
      );
      cell.classList.add("is-hovered");
      return cell;
    };
    assert.equal(
      nameColourOnTouch(document, await tapped(false)),
      "var(--text-label)",
      "closed",
    );
    assert.equal(
      nameColourOnTouch(document, await tapped(true)),
      "var(--text-strong)",
      "open",
    );
  });
});

// Breaks: a bar whose track is not `highlight` or is not three times `--bar-width` thick, a fill that does not
// follow the share the screen gives or takes another role than the one it is given, and a disabled cell
// whose name stays grey beside the disabled text of every other control. The thickness was twice
// `--bar-width` until Settlements to record, row 14 (styleguide, written by Slice 27) made it three
// times; this case changes with it (rule "Changing an existing test").
test("the stylesheets draw the bar of a cell on a track in highlight three times --bar-width thick, its fill as long as the share given and in the role given, and a disabled cell in text-disabled", async () => {
  // decision: D-40 "The bar of the button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong` stands white, though it is no text."
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const computed = (element, property) =>
      window.getComputedStyle(element).getPropertyValue(property);
    const roles = {
      positive: "var(--positive)",
      "satiety-fill": "var(--satiety-fill)",
      "text-strong": "var(--text-strong)",
    };
    for (const [fillRole, colour] of Object.entries(roles)) {
      const cell = drawnElement(
        await drawn(
          document,
          createElement(ReactButton, {
            kind: "value-cell",
            cell: { ...CELL, bar: { share: 0.5, fillRole } },
          }),
        ),
      );
      const fill = cell.querySelector(".value-cell-fill");
      assert.equal(computed(fill, "background-color"), colour, fillRole);
      assert.equal(computed(fill, "width"), "calc(var(--share) * 100%)");
      assert.equal(computed(fill, "height"), "100%");
    }
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "value-cell", cell: CELL }),
      ),
    );
    const bar = cell.querySelector(".value-cell-bar");
    assert.equal(computed(bar, "background-color"), "var(--highlight)");
    assert.equal(computed(bar, "height"), "calc(var(--bar-width) * 3)");
    const locked = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: CELL,
          disabled: true,
        }),
      ),
    );
    for (const part of ["name", "number", "note"]) {
      assert.equal(
        computed(locked.querySelector(`.value-cell-${part}`), "color"),
        "var(--text-disabled)",
        part,
      );
    }
  });
});

// Breaks: a card whose number is not `text-strong` at the size of the body, whose frame is not
// `control-border`, whose padding or gap is the old one, whose bar is square. The frame is D-44's.
test("the button of a cell of the body row is a card: its number in text-strong at the size of the body, its name in text-label, its frame in control-border with no background of its own, its padding and gap those of the card, and its bar's track rounded by half its thickness", async () => {
  // decision: D-44 "Its frame stands in `control-border`, as that of the plain button does."
  await withStyledPage(async ({ document, button }) => {
    const card = await button({ kind: "value-cell", cell: CELL });
    const look = lookOf(document, card);
    assert.equal(look.frame, BASE_FRAME, "the frame in control-border");
    assert.equal(look.fill, "transparent", "no background of its own");
    assert.equal(
      resolved(document, card, ["padding-top", "padding-block", "padding"]),
      "var(--space-s)",
      "the padding at the top and the bottom",
    );
    assert.equal(
      resolved(document, card, ["padding-left", "padding-inline", "padding"]),
      "var(--body-card-padding-inline)",
      "the padding at the sides",
    );
    assert.equal(resolved(document, card, ["gap"]), "var(--body-card-gap)");
    const number = card.querySelector(".value-cell-number");
    assert.equal(resolved(document, number, ["color"]), "var(--text-strong)");
    assert.equal(
      resolved(document, number, ["font-size"]),
      "var(--font-size-body)",
    );
    const name = card.querySelector(".value-cell-name");
    assert.equal(resolved(document, name, ["color"]), "var(--text-label)");
    const bar = card.querySelector(".value-cell-bar");
    assert.equal(
      resolved(document, bar, ["border-radius"]),
      "calc(var(--bar-width) * 1.5)",
      "the ends of the track, rounded by half its thickness",
    );
  });
});

// Breaks: the health cell drawn as no button, one without `aria-expanded`, one whose frame is
// transparent or in a role other than the frame of the other cells, or one whose parts or place
// differ from theirs, so the four cells of a row stand uneven.
test("the health cell is a button of the kind of a cell of the body row, framed in control-border like the others, and says whether its explanation stands open", async () => {
  // decision: D-337 "The cells of temperature, satiety and nature energy are buttons that open the explanation of their value, and so is the health cell, which also shows a creature's blow, as D-450 gives"
  // decision: D-509 "The cells of temperature, satiety, health and nature energy are buttons of the kind of a cell of the body row (D-44)."
  // decision: D-44 "Its frame stands in `control-border`, as that of the plain button does"
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const computed = (element, property) =>
      window.getComputedStyle(element).getPropertyValue(property);
    const satiety = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "value-cell", cell: CELL }),
      ),
    );
    const health = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: {
            name: "Zdrowie",
            number: "100",
            note: null,
            bar: { share: 1, fillRole: "positive" },
          },
          expanded: false,
        }),
      ),
    );
    assert.equal(health.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(health), {
      type: "button",
      class: "button value-cell",
      "aria-expanded": "false",
    });
    assert.deepEqual(childClasses(health), [
      "value-cell-head",
      "value-cell-bar",
    ]);
    for (const [property, expected] of [
      ["border-width", "var(--frame-width)"],
      ["border-style", "solid"],
      ["padding-top", "var(--space-s)"],
      ["padding-left", "var(--body-card-padding-inline)"],
      ["display", "flex"],
      ["flex-direction", "column"],
    ]) {
      for (const [place, element] of [
        ["the satiety cell", satiety],
        ["the health cell", health],
      ]) {
        assert.equal(
          lastDeclared(document, element, property),
          expected,
          `${place}: ${property}`,
        );
      }
    }
    for (const [place, element] of [
      ["the satiety cell", satiety],
      ["the health cell", health],
    ]) {
      assert.equal(
        lastDeclared(document, element, "border-color", "border"),
        "var(--place-control-border, var(--control-border))",
        `${place}: frame`,
      );
    }
    assert.equal(
      computed(health.querySelector(".value-cell-name"), "color"),
      "var(--text-label)",
    );
    assert.equal(
      computed(health.querySelector(".value-cell-bar"), "background-color"),
      "var(--highlight)",
    );
    assert.equal(
      computed(health.querySelector(".value-cell-fill"), "background-color"),
      "var(--positive)",
    );
  });
});

// Breaks: a button of a cell that drops the data attributes its screen marks it with, or what the screen
// lays over it, so the health cell neither shakes nor shows its blow, or that draws what is laid over it
// before its own parts.
test("the button of a cell carries the data attributes its screen marks it with and holds what the screen lays over it after its parts", async () => {
  // decision: D-44 "Besides the kinds above, the button has the kind of the button of a cell of the body row"
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "value-cell",
          cell: {
            ...CELL,
            data: { "data-mark": "odd" },
            overlay: createElement("span", { className: "laid" }, "−7"),
          },
        }),
      ),
    );
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button value-cell",
      "data-mark": "odd",
    });
    assert.equal(cell.lastElementChild.getAttribute("class"), "laid");
    assert.equal(cell.lastElementChild.textContent, "−7");
  });
});

// --- the tile of a slot of the gear ------------------------------------------------------------

// Made-up faces, as a screen gives them: the icon of a piece with the piece's name, and the name of a
// slot that holds none. The button knows no screen and no game state (D-395).
const TILE_WITH_ICON = { icon: "stick", name: "Patyk" };
const TILE_EMPTY = { slotName: "Ręka główna" };

// Breaks: a tile whose icon is not drawn as a mask of the file named, whose accessible name is not the
// piece's name, or that shows the piece's name as text beside its icon, which the tile leaves to the
// reader of the screen.
test("a tile with an item's icon draws the icon as a mask of its file, hidden from a reader of the screen, and names the button by the item's name", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it"
  await withPage(async ({ document }) => {
    const tile = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "tile", tile: TILE_WITH_ICON }),
      ),
    );
    assert.equal(tile.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(tile), {
      type: "button",
      class: "button tile",
      "aria-label": "Patyk",
    });
    assert.equal(tile.children.length, 1);
    const icon = tile.firstElementChild;
    assert.equal(icon.getAttribute("class"), "icon-mask");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/stick.svg")',
    );
    assert.equal(tile.textContent, "", "no text beside the icon");
  });
});

// Breaks: a tile of an empty slot that shows an icon, or whose name stays out of its text, which is
// then no name for a reader of the screen; one that sets an aria-label of its own over the text.
test("a tile of an empty slot shows the slot's name as its text, with no icon and no label of its own", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it"
  await withPage(async ({ document }) => {
    const tile = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "tile", tile: TILE_EMPTY }),
      ),
    );
    assert.deepEqual(attributesOf(tile), {
      type: "button",
      class: "button tile",
    });
    assert.equal(tile.children.length, 1);
    const name = tile.firstElementChild;
    assert.equal(name.getAttribute("class"), "tile-slot-name");
    assert.equal(name.textContent, "Ręka główna");
    assert.equal(tile.querySelector(".icon-mask"), null);
  });
});

// Breaks: a tile that says nothing of selection, one that marks the chosen tile by the class alone
// with no aria-pressed, or one that marks its neighbour too.
test("a tile chosen in its group carries the class selected and aria-pressed true, one not chosen aria-pressed false, and one of no group none", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it"
  await withPage(async ({ document }) => {
    const chosen = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "tile",
          tile: TILE_WITH_ICON,
          selected: true,
        }),
      ),
    );
    assert.deepEqual(attributesOf(chosen), {
      type: "button",
      class: "button tile selected",
      "aria-label": "Patyk",
      "aria-pressed": "true",
    });
    const notChosen = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "tile",
          tile: TILE_EMPTY,
          selected: false,
        }),
      ),
    );
    assert.equal(notChosen.getAttribute("class"), "button tile");
    assert.equal(notChosen.getAttribute("aria-pressed"), "false");
    const alone = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "tile", tile: TILE_EMPTY }),
      ),
    );
    assert.equal(alone.hasAttribute("aria-pressed"), false);
  });
});

// Breaks: a tile that ignores `onClick`, or one that stays clickable while it is disabled.
test("a click on a tile reaches the screen's handler, and a disabled tile gives none and is disabled for the reader of the screen too", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component, and `src/browser/styles.css` stays the one place of the look of the controls."
  await withPage(async ({ document }) => {
    const clicks = [];
    const onClick = () => clicks.push("click");
    const drawing = await drawn(
      document,
      createElement(ReactButton, {
        kind: "tile",
        tile: TILE_WITH_ICON,
        onClick,
      }),
    );
    const tile = drawnElement(drawing);
    await press(tile);
    assert.deepEqual(clicks, ["click"]);
    await inAct(() =>
      drawing.root.render(
        createElement(ReactButton, {
          kind: "tile",
          tile: TILE_WITH_ICON,
          onClick,
          disabled: true,
        }),
      ),
    );
    assert.equal(tile.hasAttribute("disabled"), true);
    await press(tile);
    assert.deepEqual(clicks, ["click"], "a disabled tile is not clicked");
  });
});

// Breaks: an icon in a colour of its own rather than `text-strong` where no text stands beside it; a
// pale name in another role than `text-label`; a disabled tile whose icon or name keeps its colour;
// a chosen tile whose content changes its role (the frame alone changes); a tile that takes no
// `highlight` under the pointer; a tile without a frame in `control-border` at rest; one that is
// not square.
test("the stylesheets draw a tile square with its icon in text-strong and its pale name in text-label, a chosen one with the frame in selected, a disabled one in text-disabled", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it"
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass();
    document.head.append(style);
    const computed = (element, property) =>
      window.getComputedStyle(element).getPropertyValue(property);
    const draw = async (props) =>
      drawnElement(
        await drawn(
          document,
          createElement(ReactButton, { kind: "tile", ...props }),
        ),
      );
    const withIcon = await draw({ tile: TILE_WITH_ICON });
    const empty = await draw({ tile: TILE_EMPTY });
    assert.equal(
      lastDeclared(
        document,
        withIcon.querySelector(".icon-mask"),
        "background-color",
      ),
      "currentcolor",
      "the icon is a mask in the colour of the tile's text",
    );
    assert.equal(
      computed(withIcon, "color"),
      "var(--text-strong)",
      "the icon's colour",
    );
    assert.equal(
      computed(empty.querySelector(".tile-slot-name"), "color"),
      "var(--text-label)",
      "the pale name",
    );
    assert.equal(
      lastDeclared(document, withIcon, "border-color", "border"),
      "var(--place-control-border, var(--control-border))",
    );
    assert.equal(lastDeclared(document, withIcon, "aspect-ratio"), "1 / 1");

    const chosen = await draw({ tile: TILE_WITH_ICON, selected: true });
    assert.equal(
      lastDeclared(document, chosen, "border-color"),
      "var(--selected)",
    );
    assert.equal(
      computed(chosen, "color"),
      "var(--text-strong)",
      "a chosen tile's content",
    );
    const chosenEmpty = await draw({ tile: TILE_EMPTY, selected: true });
    assert.equal(
      computed(chosenEmpty.querySelector(".tile-slot-name"), "color"),
      "var(--text-label)",
      "the pale name of a chosen tile",
    );

    withIcon.classList.add("is-hovered");
    assert.equal(
      lastDeclared(document, withIcon, "background-color", "background"),
      "var(--highlight)",
    );

    const locked = await draw({ tile: TILE_WITH_ICON, disabled: true });
    assert.equal(
      computed(locked, "color"),
      "var(--text-disabled)",
      "a disabled icon",
    );
    const lockedEmpty = await draw({ tile: TILE_EMPTY, disabled: true });
    assert.equal(
      computed(lockedEmpty.querySelector(".tile-slot-name"), "color"),
      "var(--text-disabled)",
      "a disabled pale name",
    );
    assert.equal(
      lastDeclared(document, locked, "border-color", "border"),
      "var(--place-control-border, var(--control-border))",
    );
  });
});

// Breaks: a dashed button drawn with a solid frame, a frame in another role than `control-border`, its
// text not in the middle or in another role than `text`, or one that takes no `highlight` under the
// pointer, or takes a lighter frame or text there as loop's tile does (D-44).
test("the stylesheets draw a dashed button with a dashed frame in control-border, its text in text in the middle, and the background highlight under the pointer with frame and text unchanged", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass();
    document.head.append(style);
    const computed = (element, property) =>
      window.getComputedStyle(element).getPropertyValue(property);
    const dashed = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { text: "+ nowa postać", kind: "dashed" }),
      ),
    );
    const look = () => ({
      borderStyle: lastDeclared(document, dashed, "border-style"),
      border: lastDeclared(document, dashed, "border-color", "border"),
      colour: computed(dashed, "color"),
      justify: computed(dashed, "justify-content"),
      align: computed(dashed, "align-items"),
    });
    const atRest = {
      borderStyle: "dashed",
      border: "var(--place-control-border, var(--control-border))",
      colour: "var(--text)",
      justify: "center",
      align: "center",
    };
    assert.deepEqual(look(), atRest);
    dashed.classList.add("is-hovered");
    assert.equal(
      lastDeclared(document, dashed, "background-color", "background"),
      "var(--highlight)",
    );
    assert.deepEqual(
      look(),
      atRest,
      "frame and text unchanged under the pointer",
    );
  });
});

// Breaks: a tile whose touch target the phone layout leaves out: its rule must give the tile's
// minimum width and height `--touch-target-min` in the block of the phone layout, as it does every button.
test("in the phone layout a tile is at least --touch-target-min wide and high", async () => {
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const tile = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "tile", tile: TILE_WITH_ICON }),
      ),
    );
    const held = { "min-width": null, "min-height": null };
    let found = false;
    for (const rule of document.styleSheets[0].cssRules) {
      if (rule.media?.mediaText !== "(width < 1280px)") continue;
      found = true;
      for (const inner of rule.cssRules) {
        if (
          inner.selectorText === undefined ||
          !tile.matches(inner.selectorText)
        )
          continue;
        for (const property of Object.keys(held)) {
          const value = inner.style.getPropertyValue(property);
          if (value !== "") held[property] = value;
        }
      }
    }
    assert.ok(found, "a block of the phone layout");
    assert.deepEqual(held, {
      "min-width": "var(--touch-target-min)",
      "min-height": "var(--touch-target-min)",
    });
  });
});

// --- the three levels, the tab and the variants of size ----------------------------------------

/** The blocks of the phone layout (D-396). */
const PHONE = "(width < 1280px)";

/** The computer layout, then every block a narrow window adds to it, a touch device among them. */
const LAYOUTS = [
  [],
  [PHONE, "(width < 1280px) and (hover: none)", "(width < 707px)"],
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
 * the cascade and the specificity of the selectors, over the plain rules and the blocks of `medias`.
 * The rules are read from the sheet, since jsdom applies no block of a media feature and drops a
 * shorthand that holds `var()` from its computed style.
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

/** The roles and lines a level of a button or a tab shows, as the stylesheets give them. */
function lookOf(document, element, medias) {
  const read = (...properties) =>
    resolved(document, element, properties, medias);
  return {
    colour: read("color"),
    fill: read("background-color", "background"),
    frame: read("border-color", "border"),
    weight: read("font-weight"),
    underline: read("text-decoration"),
    inside: read("box-shadow"),
  };
}

/** The frame the base rule of the shared controls gives, as its shorthand is read. */
const BASE_FRAME = "var(--place-control-border, var(--control-border))";

/**
 * A page with the game's stylesheets, `:hover` and `:active` written as the classes `is-hovered` and
 * `is-pressed`, which jsdom can match, and a function that draws a button of the given props in it.
 */
async function withStyledPage(run) {
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass().replaceAll(
      ":active",
      ".is-pressed",
    );
    document.head.append(style);
    const button = async (props) =>
      drawnElement(
        await drawn(document, createElement(ReactButton, { ...props })),
      );
    await run({ document, button });
  });
}

const MAIN_BUTTONS = [
  ["a button that sends its form", { text: "Zaloguj się", submit: true }],
  ["a button of the kind main", { text: "Wejdź", kind: "main" }],
];

for (const [name, props] of MAIN_BUTTONS) {
  // Breaks: a main button with no fill, its text in a role of the plain button; one whose fill is
  // swallowed by the background `highlight` under the pointer, whose `on-accent` text then holds about
  // 1.2:1; one that shows nothing of the pointer or of the press.
  test(`${name} is filled with accent, underlines its text under the pointer and draws a frame inside the fill when pressed`, async () => {
    // decision: D-274 "A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it."
    await withStyledPage(async ({ document, button }) => {
      const main = await button(props);
      const atRest = {
        colour: "var(--on-accent)",
        fill: "var(--accent)",
        frame: "var(--accent)",
        weight: "var(--font-weight-emphasis)",
        underline: null,
        inside: null,
      };
      assert.deepEqual(lookOf(document, main), atRest);
      main.classList.add("is-hovered");
      const hovered = { ...atRest, underline: "underline" };
      assert.deepEqual(lookOf(document, main), hovered, "under the pointer");
      main.classList.add("is-pressed");
      assert.deepEqual(
        lookOf(document, main),
        { ...hovered, inside: "inset 0 0 0 var(--frame-width) currentColor" },
        "pressed",
      );
    });
  });

  // Breaks: the rule that clears the background under the pointer on a device that cannot hover
  // reaching the fill, so the last tapped main button turns dark on dark; or the underline staying.
  test(`on a device whose pointer cannot hover ${name} under the pointer keeps its fill and shows no underline`, async () => {
    // decision: D-274 "A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it."
    await withStyledPage(async ({ document, button }) => {
      const main = await button(props);
      main.classList.add("is-hovered");
      const look = lookOf(document, main, [PHONE, TOUCH]);
      assert.equal(look.fill, "var(--accent)");
      assert.equal(look.underline, "none");
    });
  });
}

// Breaks: an action of a section filled like the main button, framed in the plain button's frame, or
// with no answer to the pointer.
test("an action of a section has its text in accent and its frame in the colour of that text, with no fill, and takes highlight under the pointer", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  // decision: D-274 "A button of the browser view takes one of three levels: the main button, filled with `accent` with its text in `on-accent`; the action of a section, its text and its frame in `accent` with no fill; and, for every other action, the plain button or the other kind D-44 gives it."
  await withStyledPage(async ({ document, button }) => {
    const action = await button({ text: "Kup", kind: "action" });
    const atRest = {
      colour: "var(--accent)",
      fill: "transparent",
      frame: "currentcolor",
      weight: "inherit",
      underline: null,
      inside: null,
    };
    assert.deepEqual(lookOf(document, action), atRest);
    action.classList.add("is-hovered");
    assert.deepEqual(lookOf(document, action), {
      ...atRest,
      fill: "var(--highlight)",
    });
  });
});

// Breaks: a disabled main button that keeps its amber fill, or a disabled action that keeps its
// accent, so what cannot be used says that here the player acts; a disabled destructive button whose
// frame stays red or takes the grey of its text.
const DISABLED_CASES = [
  ["a main button that sends its form", { text: "Zaloguj się", submit: true }],
  ["a main button of the kind main", { text: "Wejdź", kind: "main" }],
  ["an action of a section", { text: "Kup", kind: "action" }],
  ["a destructive button", { text: "Usuń", kind: "destructive" }],
];

for (const [name, props] of DISABLED_CASES) {
  test(`${name} that is disabled looks as every disabled button does, under the pointer too`, async () => {
    // decision: D-274 "A disabled main button or action of a section takes no `accent` and looks as every disabled button does (D-44), and the frame of an action of a section is a frame at its text (D-279)."
    await withStyledPage(async ({ document, button }) => {
      const locked = await button({ ...props, disabled: true });
      locked.classList.add("is-hovered", "is-pressed");
      const look = lookOf(document, locked);
      assert.equal(look.colour, "var(--text-disabled)");
      assert.ok(
        [null, "transparent"].includes(look.fill),
        `no fill: ${look.fill}`,
      );
      assert.ok(
        [BASE_FRAME, "var(--control-border)"].includes(look.frame),
        `the frame in control-border: ${look.frame}`,
      );
      // „inherit” is what the shorthand `font: inherit` of the controls gives: the weight of the text.
      assert.ok(
        ["inherit", "var(--font-weight-body)"].includes(look.weight),
        `the normal weight: ${look.weight}`,
      );
      assert.equal(look.underline, null);
      assert.equal(look.inside, null);
    });
  });
}

// Breaks: a destructive button framed in `control-border`, so only its words are red, or one with a look of its
// own in the phone layout.
test("a destructive button has its frame in the colour of its text, danger, at rest and under the pointer", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  // decision: D-279 "A frame or a bar drawn at a text to set it apart — the frame of an action of a section (D-274), the frame of a destructive button (D-44), the bar of the answer to a request for a password-reset link (D-222), the frame of a field in the colour of its message — takes the colour of that text and is part of it"
  await withStyledPage(async ({ document, button }) => {
    const destructive = await button({ text: "Usuń", kind: "destructive" });
    for (const pointer of [false, true]) {
      destructive.classList.toggle("is-hovered", pointer);
      for (const medias of LAYOUTS) {
        const look = lookOf(document, destructive, medias);
        assert.equal(look.colour, "var(--danger)");
        assert.equal(look.frame, "currentcolor");
      }
    }
  });
});

// Breaks: a button in `positive` whose text turns neutral under the pointer or in one layout.
test("a button in positive has its text in positive at rest and under the pointer, in every layout", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  await withStyledPage(async ({ document, button }) => {
    const positive = await button({ text: "Odbierz", kind: "positive" });
    for (const pointer of [false, true]) {
      positive.classList.toggle("is-hovered", pointer);
      for (const medias of LAYOUTS)
        assert.equal(
          lookOf(document, positive, medias).colour,
          "var(--positive)",
        );
    }
  });
});

// Breaks: the sentence of a refusal drawn like the text around it.
test("the sentence under a form stands in warning, in every layout", async () => {
  // decision: D-44 "A form's server refusal and loss of connection appear as one sentence below the form in `warning`"
  await withStyledPage(async ({ document }) => {
    const warning = drawnElement(
      await drawn(
        document,
        createElement(ReactFormWarning, { sentence: "Brak połączenia." }),
      ),
    );
    for (const medias of LAYOUTS)
      assert.equal(
        resolved(document, warning, ["color"], medias),
        "var(--warning)",
      );
  });
});

// Breaks: a sign at an edge that is dark, square, or loses its light ground under the pointer.
test("a sign at an edge is a light pill, at rest and under the pointer, in every layout", async () => {
  // decision: D-44 "The screens build from the shared controls as well the sign at an edge of a strip (D-331), a light pill with an icon and an arrow toward that edge."
  await withStyledPage(async ({ document, button }) => {
    const sign = await button({
      kind: "edge-sign",
      side: "left",
      icon: "character",
      label: "Przewiń: ktoś tu jest",
    });
    for (const pointer of [false, true]) {
      sign.classList.toggle("is-hovered", pointer);
      for (const medias of LAYOUTS) {
        assert.equal(lookOf(document, sign, medias).fill, "var(--text-strong)");
        assert.equal(
          resolved(document, sign, ["border-radius"], medias),
          "var(--radius-pill)",
        );
      }
    }
  });
});

// Breaks: the line of the chosen tab in `selected`, which means a value chosen in a setting; an
// unchosen tab in the grey of labels; a value chosen in a setting moved to the accent with the tab.
test("the chosen tab has its text in text-strong and its line in accent, an unchosen one its text in text-secondary, and a button selected in its group keeps its frame in selected", async () => {
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom"
  await withStyledPage(async ({ document, button }) => {
    const chosen = lookOf(
      document,
      await button({ text: "Kronika", kind: "tab", selected: true }),
    );
    assert.equal(chosen.colour, "var(--text-strong)");
    assert.equal(chosen.frame, "var(--accent)");
    const other = lookOf(
      document,
      await button({ text: "Teren", kind: "tab", selected: false }),
    );
    assert.equal(other.colour, "var(--text-secondary)");
    assert.equal(other.frame, "transparent");
    const value = lookOf(
      document,
      await button({ text: "1×", selected: true }),
    );
    assert.equal(value.colour, "var(--text-strong)");
    assert.equal(value.frame, "var(--selected)");
  });
});

// Breaks: a counter run into the name of its tab, one that stays grey while it invites, or one that
// keeps its colour on a tab that waits.
test("a tab holds its counter under its name, in text-label, in accent while it invites and in text-disabled while the tab is locked", async () => {
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`"
  // decision: D-499 "As text it stands on `page`, `panel` and `highlight`, as the text and the frame of an action within a section, as the counter under the name of a tab or the chip beside a heading while it invites the player to act, such as „3 pkt do wydania”"
  await withStyledPage(async ({ document, button }) => {
    const tab = (extra) =>
      button({ text: "Wiedza", kind: "tab", selected: false, ...extra });
    const counted = await tab({ counter: { text: "3" } });
    assert.equal(counted.textContent, "Wiedza 3", "the counter reads apart");
    const colour = (element) =>
      resolved(document, element.querySelector(".tab-counter"), ["color"]);
    assert.equal(colour(counted), "var(--text-label)");
    assert.equal(
      resolved(document, counted.querySelector(".tab-counter"), ["display"]),
      "block",
    );
    assert.equal(
      colour(await tab({ counter: { text: "3", invites: true } })),
      "var(--accent)",
    );
    assert.equal(
      colour(
        await tab({ counter: { text: "3", invites: true }, disabled: true }),
      ),
      "var(--text-disabled)",
    );
    assert.equal((await tab({})).querySelector(".tab-counter"), null);
  });
});

// Breaks: a picked filter pill whose text stays in `text-strong`, as a picked button of a group has it,
// or whose frame is not `selected`; an unpicked one whose frame or text takes another role than
// `control-border` and `text`. The pill is To do 11 of the task (D-343), its look Settlements to record
// has no row for.
test("a picked filter pill has its frame and its text in selected, and each other its frame in control-border and its text in text", async () => {
  // decision: D-343 "Over the list of the chronicle stands a row of small rounded filter buttons, one picked at a time, the picked one with its frame and its text in `selected`"
  await withStyledPage(async ({ document, button }) => {
    const picked = lookOf(
      document,
      await button({
        text: "Odkrycia",
        variant: "filter-pill",
        selected: true,
      }),
    );
    assert.equal(
      picked.colour,
      "var(--selected)",
      "the text of the picked one",
    );
    assert.equal(
      picked.frame,
      "var(--selected)",
      "the frame of the picked one",
    );
    const other = lookOf(
      document,
      await button({ text: "Walka", variant: "filter-pill", selected: false }),
    );
    assert.equal(other.colour, "var(--text)", "the text of another one");
    assert.equal(other.frame, "var(--control-border)", "its frame");
  });
});

/** The sizes the stylesheets give `element`, in the computer layout or, given its blocks, the phone's. */
function sizeOf(document, element, medias) {
  const read = (...properties) =>
    resolved(document, element, properties, medias);
  return {
    height: read("min-height"),
    width: read("min-width", "width"),
    block: read("padding-top", "padding-block", "padding"),
    side: read("padding-left", "padding-inline", "padding"),
    font: read("font-size"),
    radius: read("border-radius"),
  };
}

/** The sizes of the plain button in the computer layout. */
const BUTTON_SIZE = {
  height: "var(--control-height)",
  width: null,
  block: "var(--space-2xs) var(--space-l)",
  side: "var(--space-2xs) var(--space-l)",
  font: "var(--font-size-body)",
  radius: "var(--radius-control)",
};

// Each variant of size, with what it changes of the plain button in the computer layout, and with
// what holds of its height in the phone layout. Breaks: a variant whose class the button does not
// draw or no rule reads, so the place that takes it stays at 40 px; one whose rule overrides the
// touch target of the phone layout (D-396).
const VARIANT_CASES = [
  {
    variant: "small",
    computer: {
      height: "var(--control-height-small)",
      side: "var(--button-padding-small)",
      font: "var(--font-size-detail)",
    },
    phone: "var(--touch-target-min)",
  },
  {
    variant: "dense",
    computer: { side: "var(--button-padding-dense)" },
    phone: "var(--touch-target-min)",
  },
  {
    variant: "square",
    computer: {
      height: "var(--control-height-small)",
      width: "var(--control-height-small)",
      block: "0px",
      side: "0px",
    },
    phone: "var(--touch-target-min)",
  },
  {
    variant: "close",
    computer: { side: "0px", width: "var(--control-height)" },
    phone: "var(--touch-target-min)",
  },
  {
    variant: "filter-pill",
    computer: {
      height: "0px",
      block: "var(--space-2xs) var(--pill-padding-inline)",
      side: "var(--space-2xs) var(--pill-padding-inline)",
      font: "var(--font-size-pill)",
      radius: "1lh",
    },
    phone: "var(--touch-target-min)",
  },
  {
    variant: "pace",
    computer: {
      height: "var(--pace-height)",
      side: "var(--button-padding-dense)",
      font: "var(--font-size-detail)",
    },
    phone: "var(--touch-target-min)",
  },
  {
    variant: "large",
    computer: {
      height: "var(--control-height-large)",
      font: "var(--font-size-button-large)",
    },
    phone: "var(--control-height-large)",
  },
];

for (const { variant, computer, phone } of VARIANT_CASES) {
  test(`a button of the variant ${variant} carries its class and takes its sizes, and holds its height in the phone layout`, async () => {
    // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
    await withStyledPage(async ({ document, button }) => {
      const sized = await button({ text: "✕", variant });
      assert.deepEqual(attributesOf(sized), {
        type: "button",
        class: `button ${variant}`,
      });
      assert.deepEqual(sizeOf(document, sized), {
        ...BUTTON_SIZE,
        ...computer,
      });
      const touched = sizeOf(document, sized, [PHONE]);
      assert.equal(touched.height, phone);
    });
  });
}

test("the plain button is 40 px high by its token in the computer layout and holds the touch target in the phone layout", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
  await withStyledPage(async ({ document, button }) => {
    const plain = await button({ text: "Anuluj" });
    assert.deepEqual(sizeOf(document, plain), BUTTON_SIZE);
    const touched = sizeOf(document, plain, [PHONE]);
    assert.equal(touched.height, "var(--touch-target-min)");
    assert.equal(touched.width, "var(--touch-target-min)");
  });
});

// Breaks: the „✕” of a block over the screen drawn in a frame, or the pill kept small on a phone with
// its round shape instead of becoming a button.
test("the close variant has no frame, and a pill takes the corners of a button in the phone layout", async () => {
  await withStyledPage(async ({ document, button }) => {
    const close = await button({ text: "✕", variant: "close" });
    assert.equal(resolved(document, close, ["border-width"]), "0px");
    const pill = await button({ text: "Walka", variant: "filter-pill" });
    assert.equal(
      sizeOf(document, pill, [PHONE]).radius,
      "var(--radius-control)",
    );
  });
});

// Breaks: the „✕” of a block over the screen left as wide as its sign, about 12 px, so that a pointer
// misses it, or given the width of the computer layout in the phone layout, under the touch target.
test("the close variant is at least as wide as it is high: 40 px in the computer layout, 48 px in the phone layout", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
  await withStyledPage(async ({ document, button }) => {
    const close = await button({ text: "✕", variant: "close" });
    const computer = sizeOf(document, close);
    assert.equal(computer.height, "var(--control-height)");
    assert.equal(computer.width, "var(--control-height)");
    const phone = sizeOf(document, close, [PHONE]);
    assert.equal(phone.height, "var(--touch-target-min)");
    assert.equal(phone.width, "var(--touch-target-min)");
  });
});

// Breaks: a link that carries the classes of the larger main button and draws as an underlined
// inline link, its text at the top of the box.
test("a link with the classes of the larger main button is drawn as that button, its text in the middle and not underlined at rest", async () => {
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać"
  await withStyledPage(async ({ document }) => {
    const link = document.createElement("a");
    link.href = "#/mapy";
    link.className = "button main large";
    document.body.append(link);
    assert.deepEqual(lookOf(document, link), {
      colour: "var(--on-accent)",
      fill: "var(--accent)",
      frame: "var(--accent)",
      weight: "var(--font-weight-emphasis)",
      underline: "none",
      inside: null,
    });
    assert.equal(sizeOf(document, link).height, "var(--control-height-large)");
    for (const [property, expected] of [
      ["display", "inline-flex"],
      ["align-items", "center"],
      ["justify-content", "center"],
    ]) {
      assert.equal(resolved(document, link, [property]), expected, property);
    }
    link.classList.add("is-hovered");
    assert.equal(lookOf(document, link).underline, "underline");
  });
});

// Breaks: fields lower than the buttons beside them, a dense list that stays at 40 px or drops under
// the touch target, and a number field or a pick cell given the height of a button in place of its
// own paddings.
test("the fields take the sizes of a button, a dense list is lower, and a number field and a pick cell take their own paddings", async () => {
  await withStyledPage(async ({ document }) => {
    const first = async (element, selector) =>
      (await drawn(document, element)).container.querySelector(selector);
    const field = await first(
      createElement(ReactTextField, { label: "Adres e-mail" }),
      "input",
    );
    const list = await first(
      createElement(ReactSelectList, { label: "Program:" }),
      "select",
    );
    const dense = await first(
      createElement(ReactSelectList, { label: "Program:", dense: true }),
      "select",
    );
    const number = await first(rangeField(1, []), "input");
    const cell = await first(
      createElement(ReactPickCell, { text: PICK_TEXT }),
      "button",
    );
    assert.equal(dense.getAttribute("class"), "select-list dense");
    const sizes = (element, medias) => {
      const { height, side, radius } = sizeOf(document, element, medias);
      return { height, side, radius };
    };
    const base = {
      height: "var(--control-height)",
      side: "var(--space-2xs) var(--space-l)",
      radius: "var(--radius-control)",
    };
    assert.deepEqual(sizes(field), base, "text field");
    assert.deepEqual(sizes(list), base, "select list");
    assert.deepEqual(
      sizes(dense),
      { ...base, height: "var(--select-height-dense)" },
      "dense list",
    );
    assert.deepEqual(
      sizes(number),
      {
        ...base,
        height: "0px",
        side: "var(--number-padding-block) var(--number-padding-inline)",
      },
      "number field",
    );
    assert.deepEqual(
      sizes(cell),
      {
        ...base,
        height: "0px",
        side: "var(--pick-padding-block) var(--pick-padding-inline)",
      },
      "pick cell",
    );
    for (const element of [field, list, dense, number, cell]) {
      assert.equal(
        sizes(element, [PHONE]).height,
        "var(--touch-target-min)",
        element.className,
      );
    }
  });
});

// --- the text field and the password field -----------------------------------------------------

test("a text field with a hidden label names its input by aria-label and draws no label element", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactTextField, { label: "Adres e-mail" }),
    );
    const input = drawing.container.querySelector("input");
    assert.equal(input.getAttribute("type"), "text");
    assert.equal(input.getAttribute("aria-label"), "Adres e-mail");
    assert.equal(input.hasAttribute("id"), false);
    assert.equal(drawing.container.querySelector("label"), null);
    assert.equal(
      drawing.container.firstElementChild.getAttribute("class"),
      "input-field",
    );
  });
});

test("a text field with a visible label, a hint and an autocomplete token joins the label to its input", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactTextField, {
        label: "Adres e-mail",
        visibleLabel: true,
        hint: "np. ala@example.com",
        autocomplete: "email",
      }),
    );
    const input = drawing.container.querySelector("input");
    const label = drawing.container.querySelector("label");
    assert.equal(label.textContent, "Adres e-mail");
    assert.equal(label.getAttribute("class"), "input-field-label");
    assert.ok(input.id !== "", "the input has an id for the label to point at");
    assert.equal(label.htmlFor, input.id);
    assert.equal(input.hasAttribute("aria-label"), false);
    assert.equal(input.getAttribute("placeholder"), "np. ala@example.com");
    assert.equal(input.getAttribute("autocomplete"), "email");
  });
});

test("a password field is an input of the type password, with the autocomplete token it is given", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactPasswordField, {
        label: "Hasło",
        visibleLabel: true,
        autocomplete: "new-password",
      }),
    );
    const input = drawing.container.querySelector("input");
    assert.equal(input.getAttribute("type"), "password");
    assert.equal(input.getAttribute("autocomplete"), "new-password");
  });
});

test("an address field asks for the keyboard of an address and for no spell check", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactTextField, {
        label: "Adres e-mail",
        inputMode: "email",
        spellCheck: false,
      }),
    );
    const input = drawing.container.querySelector("input");
    assert.equal(input.getAttribute("inputmode"), "email");
    assert.equal(input.getAttribute("spellcheck"), "false");
  });
});

test("a field locked while it waits for the server is disabled", async () => {
  // decision: D-44 "A control awaiting a server response is disabled"
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactPasswordField, {
        label: "Hasło",
        visibleLabel: true,
        disabled: true,
      }),
    );
    assert.equal(drawing.container.querySelector("input").disabled, true);
  });
});

// Breaks: a field whose input does not point at its message by `aria-describedby`, or whose
// message stays hidden or is not the text the screen gave, fails here.
test("the error message of a field is the one its input points at, and the field is in the error state", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactTextField, {
        label: "Adres e-mail",
        visibleLabel: true,
        error: "Podaj adres e-mail.",
      }),
    );
    assert.equal(
      drawing.container.firstElementChild.getAttribute("class"),
      "input-field error",
    );
    const input = drawing.container.querySelector("input");
    assert.equal(input.getAttribute("aria-invalid"), "true");
    const message = document.getElementById(
      input.getAttribute("aria-describedby"),
    );
    assert.equal(message.textContent, "Podaj adres e-mail.");
    assert.equal(message.getAttribute("class"), "input-field-message");
    assert.equal(message.hidden, false);
    assert.equal(drawing.container.querySelector("label").htmlFor, input.id);
  });
});

test("a field that leaves the error state by a new render shows no error, points at no message and hides it", async () => {
  await withPage(async ({ document }) => {
    const props = { label: "Adres e-mail", visibleLabel: true };
    const drawing = await drawn(
      document,
      createElement(ReactTextField, { ...props, error: "Podaj adres e-mail." }),
    );
    await inAct(() =>
      drawing.root.render(
        createElement(ReactTextField, { ...props, error: null }),
      ),
    );
    const input = drawing.container.querySelector("input");
    assert.equal(
      drawing.container.firstElementChild.getAttribute("class"),
      "input-field",
    );
    assert.equal(input.hasAttribute("aria-invalid"), false);
    assert.equal(input.hasAttribute("aria-describedby"), false);
    const message = drawing.container.querySelector(".input-field-message");
    assert.equal(message.hidden, true);
    assert.equal(message.textContent, "");
  });
});

// Breaks: an uncontrolled field shows "alan" here, and a handler that is not called leaves `seen`
// empty.
test("a typed value reaches the screen's handler and stays in a controlled field", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const seen = [];
    const drawing = await drawn(
      document,
      createElement(ReactTextField, {
        label: "Adres e-mail",
        value: "ala",
        onChange: (event) => seen.push(event.target.value),
      }),
    );
    const input = drawing.container.querySelector("input");
    await typeInto(input, "alan");
    assert.deepEqual(seen, ["alan"]);
    assert.equal(
      input.value,
      "ala",
      "the field shows the value the screen holds",
    );
  });
});

// --- the sentence under a form -----------------------------------------------------------------

const SENTENCE = "Nie udało się zalogować. Spróbuj ponownie.";

test("the form warning is an alert paragraph with the class form-warning, shown with its sentence and hidden without", async () => {
  // decision: D-44 "A form's server refusal and loss of connection appear as one sentence below the form in `warning`"
  await withPage(async ({ document }) => {
    const shown = drawnElement(
      await drawn(
        document,
        createElement(ReactFormWarning, { sentence: SENTENCE }),
      ),
    );
    assert.equal(shown.nodeName, "P");
    assert.equal(shown.getAttribute("class"), "form-warning");
    assert.equal(shown.getAttribute("role"), "alert");
    assert.equal(shown.textContent, SENTENCE);
    assert.equal(shown.hidden, false);

    const hidden = drawnElement(
      await drawn(
        document,
        createElement(ReactFormWarning, { sentence: null }),
      ),
    );
    assert.equal(hidden.hidden, true);
    assert.equal(hidden.textContent, "");
  });
});

test("the form note is a status paragraph with the class form-note, shown with its sentence and hidden without", async () => {
  await withPage(async ({ document }) => {
    const shown = drawnElement(
      await drawn(
        document,
        createElement(ReactFormNote, { sentence: SENTENCE }),
      ),
    );
    assert.equal(shown.nodeName, "P");
    assert.equal(shown.getAttribute("class"), "form-note");
    assert.equal(shown.getAttribute("role"), "status");
    assert.equal(shown.textContent, SENTENCE);
    assert.equal(shown.hidden, false);

    const hidden = drawnElement(
      await drawn(document, createElement(ReactFormNote, { sentence: null })),
    );
    assert.equal(hidden.hidden, true);
    assert.equal(hidden.textContent, "");
  });
});

test("a warning that was shown and then cleared is hidden and empty again", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactFormWarning, { sentence: SENTENCE }),
    );
    await inAct(() =>
      drawing.root.render(createElement(ReactFormWarning, { sentence: null })),
    );
    const warning = drawnElement(drawing);
    assert.equal(warning.hidden, true);
    assert.equal(warning.textContent, "");
    assert.equal(warning.getAttribute("class"), "form-warning");
  });
});

// --- the pick cell -----------------------------------------------------------------------------

const PICK_TEXT = "Kopnij";
const PICK_ICON = "boot-kick";
const PICK_REASON = "nie znasz jeszcze celu";

test("a pick cell available is a button of its group, not pressed, with its name", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(document, createElement(ReactPickCell, { text: PICK_TEXT })),
    );
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button pick-cell",
      "aria-pressed": "false",
    });
    assert.equal(cell.textContent, PICK_TEXT);
  });
});

test("a pick cell chosen carries the class selected and aria-pressed true", async () => {
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, chosen: true }),
      ),
    );
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button pick-cell selected",
      "aria-pressed": "true",
    });
  });
});

// Breaks: a pick cell that takes a fill of its own wherever it stands, which a place cannot take back, or
// one that ignores the fill its place gives (`--pick-cell-fill`, the gear pick of Postać gives `panel`).
test("a pick cell reads the fill its place gives and is see-through where the place gives none", async () => {
  await withStyledPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(document, createElement(ReactPickCell, { text: PICK_TEXT })),
    );
    assert.equal(
      resolved(document, cell, ["background"]),
      "var(--pick-cell-fill, transparent)",
    );
    assert.equal(resolved(document, cell, ["--pick-cell-fill"]), null);
  });
});

// Breaks: a shared control whose frame reads `control-border` alone, so a place cannot set the frame of
// the controls it holds, or a frame that drops the fallback, so a control no place sets has no frame.
// The place's property is `--place-control-border`, read with `--control-border` as its fallback.
const PLACE_FRAME = "var(--place-control-border, var(--control-border))";

test("the frame of a shared control reads the frame its place gives and falls back to control-border where no place gives one", async () => {
  // decision: D-40 "The frame of a bracket means, within a bracket, what `control-border` means elsewhere, that something can be clicked or typed into: what would stand in `control-border` outside a bracket stands in it inside one"
  await withStyledPage(async ({ document, button }) => {
    const plain = await button({ text: PICK_TEXT });
    const small = await button({ text: PICK_TEXT, variant: "small" });
    const cell = drawnElement(
      await drawn(document, createElement(ReactPickCell, { text: PICK_TEXT })),
    );
    const more = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    const joined = await drawn(
      document,
      createElement(ReactJoinedSwitch, {
        label: "Tempo",
        options: PACE_OPTIONS,
        value: 4,
        onChoose: () => {},
      }),
    );
    const field = await drawn(
      document,
      createElement(ReactNumberField, {
        label: "Liczba",
        number: RANGE,
        rule: RANGE_RULE,
        value: 5,
        onCommit: () => {},
      }),
    );
    const frameOf = (element) =>
      resolved(document, element, ["border-color", "border"]);
    for (const [place, element] of [
      ["the plain button", plain],
      ["the small button", small],
      ["the pick cell", cell],
      ["the button ⋯", more.container.querySelector(".more-menu .button")],
      ["the number field", field.container.querySelector("input")],
      [
        "a button of the switch of joined buttons",
        joined.container.querySelector(".joined-switch > .button.pace"),
      ],
    ]) {
      assert.equal(frameOf(element), PLACE_FRAME, place);
    }
    assert.equal(
      frameOf(
        joined.container.querySelector(
          ".joined-switch > .button.pace.selected",
        ),
      ),
      "var(--place-control-border, var(--control-border))",
      "the button in force",
    );
  });
});

test("a greyed pick cell is aria-disabled, not disabled, and shows its reason inside it", async () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button pick-cell greyed",
      "aria-pressed": "false",
      "aria-disabled": "true",
    });
    const reason = cell.querySelector(".pick-cell-reason");
    assert.equal(reason.textContent, PICK_REASON);
    assert.equal(cell.textContent, PICK_TEXT + PICK_REASON);
  });
});

test("a pick cell chosen and greyed carries both classes, and a greyed cell with no reason draws none", async () => {
  await withPage(async ({ document }) => {
    const both = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          chosen: true,
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    assert.equal(
      both.getAttribute("class"),
      "button pick-cell selected greyed",
    );
    assert.equal(both.getAttribute("aria-pressed"), "true");
    assert.equal(both.getAttribute("aria-disabled"), "true");

    const unreasoned = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, greyed: true }),
      ),
    );
    assert.equal(unreasoned.querySelector(".pick-cell-reason"), null);
    assert.equal(unreasoned.textContent, PICK_TEXT);
  });
});

test("a pick cell with the icon of an action draws it as a hidden mask of that file, before its name", async () => {
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, icon: PICK_ICON }),
      ),
    );
    const icon = cell.querySelector(".icon-mask");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.getAttribute("style").includes(`/icons/${PICK_ICON}.svg`),
      true,
      "the icon names the file of the action's icon",
    );
    assert.equal(cell.firstElementChild, icon);
    assert.equal(cell.textContent, PICK_TEXT);

    const bare = drawnElement(
      await drawn(document, createElement(ReactPickCell, { text: PICK_TEXT })),
    );
    assert.equal(bare.querySelector(".icon-mask"), null);
  });
});

// Breaks: a cell whose name is a bare text node beside the icon cannot drop under the icon when its
// longest word does not fit beside it, so in a narrow grid the word crosses the cell's frame.
test("a pick cell holds its name in an element of its own, after the icon and before the reason", async () => {
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame"
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          icon: PICK_ICON,
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    assert.deepEqual(
      [...cell.children].map((child) => child.getAttribute("class")),
      ["icon-mask", "pick-cell-name", "pick-cell-reason"],
    );
    assert.equal(cell.children[1].textContent, PICK_TEXT);
  });
});

const PICK_DESCRIPTION = "W walce kopie stworzenie, bez żadnej broni.";

// Breaks: a description that stands before the name or after the reason, one read into the name of the
// button, and a cell that names a description it does not draw.
test("a pick cell with a description draws it under its name and before the reason, as the button's description and outside its name", async () => {
  // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288), and each cell of the pick of an action, a condition and an item in the editing of a rule or a rule group (D-288), an item as the target of an action or of a condition included, shows under its name the description its data give; while it is off, neither the legend nor a description stands, and the notes under the targets of an action (D-306) stand either way."
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          icon: PICK_ICON,
          description: PICK_DESCRIPTION,
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    assert.deepEqual(
      [...cell.children].map((child) => child.getAttribute("class")),
      [
        "icon-mask",
        "pick-cell-name",
        "pick-cell-description",
        "pick-cell-reason",
      ],
    );
    const description = cell.querySelector(".pick-cell-description");
    assert.equal(description.textContent, PICK_DESCRIPTION);
    assert.equal(description.getAttribute("aria-hidden"), "true");
    const id = description.getAttribute("id");
    assert.ok(id !== null && id !== "", "the description has an id");
    assert.equal(cell.getAttribute("aria-describedby"), id);
  });
});

// Breaks: a note that stands before the description or after the reason, that is part of the button's
// name, or that is drawn empty where the cell has none.
test("a pick cell with a note draws it after the description and before the reason, outside its name, and none where it has none", async () => {
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          description: PICK_DESCRIPTION,
          note: "3 w plecaku",
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    assert.deepEqual(
      [...cell.children].map((child) => child.getAttribute("class")),
      [
        "pick-cell-name",
        "pick-cell-description",
        "pick-cell-note",
        "pick-cell-reason",
      ],
    );
    assert.equal(
      cell.querySelector(".pick-cell-note").textContent,
      "3 w plecaku",
    );
    for (const note of [undefined, null]) {
      const plain = drawnElement(
        await drawn(
          document,
          createElement(ReactPickCell, { text: PICK_TEXT, note }),
        ),
      );
      assert.equal(plain.querySelector(".pick-cell-note"), null);
      assert.equal(plain.textContent, PICK_TEXT);
    }
  });
});

// Breaks: a cell that draws an empty description or names one it has not.
test("a pick cell with no description, or with null, draws none and names none", async () => {
  await withPage(async ({ document }) => {
    for (const description of [undefined, null]) {
      const cell = drawnElement(
        await drawn(
          document,
          createElement(ReactPickCell, { text: PICK_TEXT, description }),
        ),
      );
      assert.equal(cell.querySelector(".pick-cell-description"), null);
      assert.equal(cell.hasAttribute("aria-describedby"), false);
      assert.equal(cell.textContent, PICK_TEXT);
    }
  });
});

// Breaks: a description that greys with a greyed cell into `text-disabled`, which holds no contrast to
// read it by, or that takes the size of the name. jsdom resolves the cascade, not the layout, so the
// case reads which declarations the real stylesheets give the description.
test("the stylesheets give the description of a pick cell a line of its own in text-secondary in the size of a detail, on a greyed cell too", async () => {
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          description: PICK_DESCRIPTION,
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    const descriptionStyle = window.getComputedStyle(
      cell.querySelector(".pick-cell-description"),
    );
    assert.equal(descriptionStyle.color, "var(--text-secondary)");
    assert.equal(descriptionStyle.fontSize, "var(--font-size-detail)");
    assert.equal(descriptionStyle.flexBasis, "100%");
  });
});

// Breaks: the rules that let a name wrap and break inside its cell, deleted or overridden, bring
// back the fault of a name crossing the frame of its cell in a narrow window. jsdom resolves the
// cascade, not the layout, so the case reads which declarations the real stylesheets give.
test("the stylesheets let the name of a pick cell wrap beside its icon and break where no space helps", async () => {
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame"
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, icon: PICK_ICON }),
      ),
    );
    const cellStyle = window.getComputedStyle(cell);
    assert.equal(cellStyle.display, "inline-flex");
    assert.equal(cellStyle.flexWrap, "wrap");
    assert.equal(cellStyle.overflowWrap, "break-word");
    const nameStyle = window.getComputedStyle(
      cell.querySelector(".pick-cell-name"),
    );
    assert.equal(nameStyle.minWidth, "0px");
    assert.equal(nameStyle.flexShrink, "1");
  });
});

// Breaks: the reason of a greyed cell taking the cell's way of breaking a word where no space helps,
// so „gałąź niewykupiona” breaks inside „niewykupiona” in a narrow cell. jsdom resolves the cascade,
// not the layout, so the case reads which declaration the real stylesheets give the reason.
test("the stylesheets let the reason of a greyed pick cell break only between its words", async () => {
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          icon: PICK_ICON,
          greyed: true,
          reason: PICK_REASON,
        }),
      ),
    );
    const reasonStyle = window.getComputedStyle(
      cell.querySelector(".pick-cell-reason"),
    );
    assert.equal(reasonStyle.overflowWrap, "normal");
    assert.equal(reasonStyle.wordBreak, "normal");
  });
});

// Breaks: the frame of a greyed cell winning over the frame in `selected` of a chosen one, so a value a
// rule holds outside what may be picked does not show as the one chosen; a chosen greyed cell losing
// its dashed frame or its grey name, so it looks as one that may be picked; a greyed cell that is not
// chosen taking the frame in `selected`.
test("the stylesheets draw a chosen greyed pick cell with its dashed frame in selected and its name in text-disabled, and a greyed one not chosen with its frame in text-disabled", async () => {
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed"
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass();
    document.head.append(style);
    const draw = async (chosen) =>
      drawnElement(
        await drawn(
          document,
          createElement(ReactPickCell, {
            text: PICK_TEXT,
            chosen,
            greyed: true,
            reason: PICK_REASON,
          }),
        ),
      );
    const look = (cell) => ({
      frame: lastDeclared(document, cell, "border-color"),
      line: lastDeclared(document, cell, "border-style"),
      name: window.getComputedStyle(cell).color,
      background: lastDeclared(
        document,
        cell,
        "background-color",
        "background",
      ),
    });
    const chosen = await draw(true);
    const other = await draw(false);
    const expected = {
      frame: "var(--selected)",
      line: "dashed",
      name: "var(--text-disabled)",
      background: "var(--pick-cell-fill, transparent)",
    };
    assert.deepEqual(look(chosen), expected, "chosen and greyed");
    assert.deepEqual(
      look(other),
      { ...expected, frame: "var(--text-disabled)" },
      "greyed and not chosen",
    );
    chosen.classList.add("is-hovered");
    assert.deepEqual(look(chosen), expected, "chosen, under the pointer");
  });
});

// Breaks: a cell that takes its tab index from an effect of its panel instead of from the property
// has none at its first drawing, so the keyboard finds it out of the order of Tab; a cell that sets
// a tab index when none is given puts every cell of a grid in the order of Tab, which D-306 forbids.
test("a pick cell takes its tab index from the property it is given, and sets none when none is given", async () => {
  // decision: D-267 "No tool guards the rules of hooks and of effects: `guidelines/coding-browser-module.md` holds them, review keeps them, and they are that a Hook is called only at the top level of a function component or of a custom Hook, before any early return and never inside a loop, a condition, a nested function or a `try`/`catch`/`finally` block; that every reactive value an Effect's code uses is declared as a dependency; that an Effect connecting to a system outside React returns a cleanup function that disconnects from it; and that an Effect serves to synchronize with such a system, never to transform data for rendering or to handle a user event."
  await withPage(async ({ document }) => {
    const bare = drawnElement(
      await drawn(document, createElement(ReactPickCell, { text: PICK_TEXT })),
    );
    assert.equal(bare.hasAttribute("tabindex"), false);

    const inOrder = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, tabIndex: 0 }),
      ),
    );
    assert.equal(inOrder.getAttribute("tabindex"), "0");

    const outOfOrder = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, tabIndex: -1 }),
      ),
    );
    assert.equal(outOfOrder.getAttribute("tabindex"), "-1");
  });
});

// Breaks: a greyed cell that calls `onPick` fills `picks` at the first click; one that is
// `disabled` in place of aria-disabled loses the attribute asserted here and drops out of the
// keyboard's reach, which D-289 keeps for reading its reason; a cell that gives no pick when
// available fails the last check.
test("a greyed pick cell gives no pick, an available one gives one", async () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  await withPage(async ({ document }) => {
    const picks = [];
    const onPick = () => picks.push("pick");

    const greyed = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, {
          text: PICK_TEXT,
          greyed: true,
          reason: PICK_REASON,
          onPick,
        }),
      ),
    );
    await press(greyed);
    assert.equal(greyed.getAttribute("aria-disabled"), "true");
    assert.equal(greyed.hasAttribute("disabled"), false);
    assert.deepEqual(picks, [], "a greyed cell gives no pick");

    const available = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: PICK_TEXT, onPick }),
      ),
    );
    await press(available);
    assert.deepEqual(picks, ["pick"], "an available cell gives a pick");
  });
});

// --- the pick cell in the look of a tile -------------------------------------------------------

const TILE_NAME = "Ala";
const TILE_LINE_TEXT = "W obozie · wskrzeszenia 0 z 3";

/**
 * The parts a screen gives the tile, each with a class of its own that the control knows nothing of
 * (D-395): a picture, and a line with a span that the screen colours, as it does „wskrzeszenia 0 z 3”.
 */
function tileParts() {
  return {
    picture: createElement("span", { className: "sample-picture" }),
    line: createElement(
      "span",
      { className: "sample-line" },
      "W obozie · ",
      createElement("span", { className: "sample-zero" }, "wskrzeszenia 0 z 3"),
    ),
  };
}

/** The part of `cell` that `selector` names; a tile without it fails here, on a message that names it. */
function partOf(cell, selector) {
  const found = cell.querySelector(selector);
  assert.notEqual(found, null, `${selector} stands in the cell`);
  return found;
}

/**
 * A page with the game's stylesheets, `:hover` written as the class `is-hovered`, and a function that
 * draws a pick cell in the look of a tile with the given props over the parts of `tileParts`.
 */
async function withTilePage(run) {
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = stylesheetWithPointerClass();
    document.head.append(style);
    const tile = async (props = {}) =>
      drawnElement(
        await drawn(
          document,
          createElement(ReactPickCell, {
            text: TILE_NAME,
            tile: tileParts(),
            ...props,
          }),
        ),
      );
    await run({ document, window, tile });
  });
}

// Breaks: a tile that leaves the picture, the name, the line or the round mark out, or draws them in
// another order, or whose parts the control builds itself in place of the screen's.
test("a pick cell given a tile look draws the picture the screen gives, then the name over the line it gives, then the round mark, in one button of its group", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick"
  await withPage(async ({ document }) => {
    const cell = drawnElement(
      await drawn(
        document,
        createElement(ReactPickCell, { text: TILE_NAME, tile: tileParts() }),
      ),
    );
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button pick-cell pick-tile",
      "aria-pressed": "false",
    });
    assert.deepEqual(childClasses(cell), [
      "pick-cell-picture",
      "pick-cell-tile-text",
      "pick-cell-mark",
    ]);
    assert.deepEqual(childClasses(cell.children[0]), ["sample-picture"]);
    const text = cell.children[1];
    assert.deepEqual(childClasses(text), ["pick-cell-name", "pick-cell-line"]);
    assert.equal(text.children[0].textContent, TILE_NAME);
    assert.equal(text.children[1].textContent, TILE_LINE_TEXT);
    assert.deepEqual(childClasses(text.children[1]), ["sample-line"]);
    const mark = cell.children[2];
    assert.equal(mark.getAttribute("aria-hidden"), "true");
    assert.equal(mark.children.length, 0, "no dot while it is not chosen");
  });
});

// Breaks: a chosen tile that carries no class of the chosen cell, no `aria-pressed`, or no dot in its
// round mark, or a dot drawn in the mark of a tile that is not chosen.
test("a pick cell in the look of a tile that is chosen carries the class selected, aria-pressed true and the dot in its round mark", async () => {
  await withTilePage(async ({ tile }) => {
    const cell = await tile({ chosen: true });
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button pick-cell pick-tile selected",
      "aria-pressed": "true",
    });
    assert.deepEqual(childClasses(partOf(cell, ".pick-cell-mark")), [
      "pick-cell-mark-dot",
    ]);
    const other = await tile({ chosen: false });
    assert.equal(other.querySelector(".pick-cell-mark-dot"), null);
  });
});

// Breaks: a tile with no background of its own, so it shows the card's, or one taking `highlight` only
// under the pointer; a frame that is not `control-border` at rest or that changes under the pointer; the
// pointer's rule of the touch layout clearing the standing background of the tile last tapped.
test("a pick cell in the look of a tile stands on highlight framed in control-border, and keeps both under the pointer and on a device that cannot hover", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  await withTilePage(async ({ document, tile }) => {
    const cell = await tile();
    assert.equal(
      resolved(document, cell, ["background"]),
      "var(--pick-cell-fill, transparent)",
    );
    assert.equal(
      resolved(document, cell, ["--pick-cell-fill"]),
      "var(--highlight)",
      "the standing background",
    );
    assert.equal(lookOf(document, cell).frame, BASE_FRAME);
    assert.equal(lookOf(document, cell).colour, "var(--text-strong)");
    cell.classList.add("is-hovered");
    assert.equal(
      resolved(document, cell, ["background"]),
      "var(--highlight)",
      "under the pointer the same background",
    );
    assert.equal(
      lookOf(document, cell).frame,
      BASE_FRAME,
      "the frame stays under the pointer",
    );
    assert.equal(
      resolved(document, cell, ["background"], [PHONE, TOUCH]),
      "var(--highlight)",
      "a tap leaves the background",
    );
  });
});

// Breaks: a chosen tile whose frame is not `selected`, or a tile that is not chosen taking it.
test("a pick cell in the look of a tile that is chosen is framed in selected, and its dot is in accent", async () => {
  // decision: D-499 "As text it stands on `page`, `panel` and `highlight`, as the text and the frame of an action within a section, as the counter under the name of a tab or the chip beside a heading while it invites the player to act, such as „3 pkt do wydania”, and as the small heading of a window of the tutorial; as a fill it stands in the main button (D-274), whose text stands in the role `on-accent`, dark, in the track of a switch of a setting that is on, and as the dot of the option chosen in the round mark of a pick cell in the look of a tile, the cell itself framed in `selected` (D-40)"
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick"
  await withTilePage(async ({ document, tile }) => {
    const chosen = await tile({ chosen: true });
    assert.equal(
      resolved(document, chosen, ["border-color"]),
      "var(--selected)",
    );
    assert.equal(
      resolved(document, partOf(chosen, ".pick-cell-mark-dot"), ["background"]),
      "var(--accent)",
    );
    const other = await tile({ chosen: false });
    assert.equal(lookOf(document, other).frame, BASE_FRAME);
  });
});

// Breaks: a round mark that is not the size the mockup draws or is not a ring in `control-border`.
test("the round mark of a tile is a ring of the size and the frame of the character mark tokens in control-border, and its dot fills a part of it", async () => {
  await withTilePage(async ({ document, tile }) => {
    const cell = await tile({ chosen: true });
    const mark = partOf(cell, ".pick-cell-mark");
    const read = (element, ...properties) =>
      resolved(document, element, properties);
    assert.equal(read(mark, "width"), "var(--character-mark-size)");
    assert.equal(read(mark, "height"), "var(--character-mark-size)");
    assert.equal(
      read(mark, "border-width"),
      "var(--character-mark-frame-width)",
    );
    assert.equal(read(mark, "border-style"), "solid");
    assert.equal(read(mark, "border-color"), "var(--control-border)");
    assert.equal(read(mark, "border-radius"), "50%");
    const dot = partOf(cell, ".pick-cell-mark-dot");
    assert.equal(read(dot, "border-radius"), "50%");
  });
});

// Breaks: a tile that takes no pick standing in the roles of one that takes it, or dimmed by an opacity
// of the whole tile, which takes its line in `text-secondary` below 4.5:1; a line whose span the screen
// colours (`danger` at zero) keeping its colour; a picture that is not darkened by the token.
test("a pick cell in the look of a tile that takes no pick has its texts and its frame in text-disabled and its picture darkened, and no part of it takes an opacity", async () => {
  // decision: D-505 "The tile of a character that takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329) stands dimmed by its roles, with no opacity: its texts and its frame stand in `text-disabled` and the picture of its character darkened."
  await withTilePage(async ({ document, tile }) => {
    const live = await tile();
    assert.equal(
      resolved(document, partOf(live, ".pick-cell-line"), ["color"]),
      "var(--text-secondary)",
      "a tile that takes a pick",
    );
    assert.equal(
      resolved(document, partOf(live, ".pick-cell-picture"), ["filter"]),
      null,
      "its picture is not darkened",
    );
    const cell = await tile({ greyed: true });
    assert.deepEqual(attributesOf(cell), {
      type: "button",
      class: "button pick-cell pick-tile greyed",
      "aria-pressed": "false",
      "aria-disabled": "true",
    });
    assert.equal(resolved(document, cell, ["color"]), "var(--text-disabled)");
    assert.equal(
      resolved(document, cell, ["border-color"]),
      "var(--text-disabled)",
    );
    assert.equal(resolved(document, cell, ["border-style"]), "solid");
    for (const selector of [".pick-cell-line", ".sample-line", ".sample-zero"])
      assert.equal(
        resolved(document, partOf(cell, selector), ["color"]),
        "var(--text-disabled)",
        `the text ${selector}`,
      );
    assert.equal(
      resolved(document, partOf(cell, ".pick-cell-picture"), ["filter"]),
      "brightness(var(--character-tile-picture-dim))",
    );
    assert.equal(
      resolved(document, partOf(cell, ".pick-cell-mark"), ["border-color"]),
      "var(--text-disabled)",
    );
    for (const element of [cell, ...cell.querySelectorAll("*")])
      assert.equal(
        resolved(document, element, ["opacity"]),
        null,
        `no opacity on ${element.getAttribute("class")}`,
      );
    cell.classList.add("is-hovered");
    assert.equal(
      resolved(document, cell, ["background"]),
      "var(--pick-cell-fill, transparent)",
      "under the pointer a tile that takes no pick keeps its background",
    );
    assert.equal(
      resolved(document, cell, ["--pick-cell-fill"]),
      "var(--highlight)",
    );
  });
});

// Breaks: a tile that takes no pick and is chosen at the same time showing the frame in `selected`,
// as a greyed cell of the rule panel does, so the dimmed tile reads as the one picked.
test("a pick cell in the look of a tile that takes no pick keeps the frame in text-disabled though it is chosen", async () => {
  await withTilePage(async ({ document, tile }) => {
    const cell = await tile({ greyed: true, chosen: true });
    assert.equal(
      resolved(document, cell, ["border-color"]),
      "var(--text-disabled)",
    );
    assert.equal(resolved(document, cell, ["border-style"]), "solid");
  });
});

// Breaks: a tile whose click does nothing, or one that calls the pick though it takes none.
test("a pick cell in the look of a tile gives a pick on a click, and one that takes no pick never gives it", async () => {
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick"
  await withTilePage(async ({ tile }) => {
    const picks = [];
    const onPick = () => picks.push("pick");
    const dimmed = await tile({ greyed: true, onPick });
    await press(dimmed);
    assert.equal(dimmed.hasAttribute("disabled"), false);
    assert.deepEqual(picks, [], "a tile that takes no pick gives no pick");
    const live = await tile({ onPick });
    await press(live);
    assert.deepEqual(picks, ["pick"], "a tile that takes a pick gives one");
  });
});

// Breaks: the rules that let a long name of a character break in its row, deleted or overridden, so
// the name is cut, left to run over the frame or pushes the mark out; a name held in a column that
// takes its width from its longest word. jsdom resolves the cascade, not the layout, so the case reads
// which declarations the real stylesheets give.
test("the stylesheets let the name and the line of a tile break in their row, never cutting them, and let the column shrink below its longest word", async () => {
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame"
  await withTilePage(async ({ document, window, tile }) => {
    const longName = "Ąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąąą";
    const cell = await tile({ text: longName });
    assert.equal(
      partOf(cell, ".pick-cell-name").textContent,
      longName,
      "the whole name is drawn",
    );
    assert.equal(window.getComputedStyle(cell).overflowWrap, "break-word");
    const text = partOf(cell, ".pick-cell-tile-text");
    assert.equal(resolved(document, text, ["min-width"]), "0px");
    for (const element of [
      cell,
      text,
      partOf(cell, ".pick-cell-name"),
      partOf(cell, ".pick-cell-line"),
    ])
      for (const property of ["text-overflow", "white-space", "overflow"])
        assert.equal(
          resolved(document, element, [property]),
          null,
          `${property} of ${element.getAttribute("class")}`,
        );
    assert.equal(resolved(document, cell, ["flex-wrap"]), "nowrap");
  });
});

// Breaks: a tile lower or narrower than the touch target in the phone layout.
test("a pick cell in the look of a tile holds the touch target of the phone layout", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
  await withTilePage(async ({ document, tile }) => {
    const cell = await tile();
    assert.equal(
      resolved(document, cell, ["min-height"], [PHONE]),
      "var(--touch-target-min)",
    );
    assert.equal(
      resolved(document, cell, ["min-width"], [PHONE]),
      "var(--touch-target-min)",
    );
  });
});

// Breaks: a rule of the tile look reaching a pick cell that does not ask for it, so the rule panel and
// the gear pick change their layout, their padding or their fill.
test("a pick cell with no tile look keeps its own layout, padding and fill", async () => {
  await withTilePage(async ({ document, tile }) => {
    const cell = await tile({ tile: undefined, text: PICK_TEXT });
    assert.equal(cell.getAttribute("class"), "button pick-cell");
    for (const [property, expected] of [
      ["display", "inline-flex"],
      ["flex-wrap", "wrap"],
      ["align-items", "flex-start"],
      ["width", null],
      ["--pick-cell-fill", null],
      ["border-radius", "var(--radius-control)"],
    ])
      assert.equal(resolved(document, cell, [property]), expected, property);
    assert.equal(
      resolved(document, cell, ["padding"]),
      "var(--pick-padding-block) var(--pick-padding-inline)",
    );
  });
});

// --- the select list ---------------------------------------------------------------------------

const SELECT_OPTIONS = [
  ["alfa", "Program Alfa"],
  ["beta", "Program Beta"],
];

test("a select list holds its positions in their order, shows the value it is given and is named by aria-label", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      createElement(ReactSelectList, {
        label: "Program:",
        options: SELECT_OPTIONS,
        value: "beta",
        onChange: () => {},
      }),
    );
    const select = drawnElement(drawing);
    assert.equal(select.nodeName, "SELECT");
    assert.deepEqual(attributesOf(select), {
      class: "select-list",
      "aria-label": "Program:",
    });
    const options = [...select.querySelectorAll("option")].map((option) => [
      option.value,
      option.textContent,
    ]);
    assert.deepEqual(options, [
      ["alfa", "Program Alfa"],
      ["beta", "Program Beta"],
    ]);
    assert.equal(select.value, "beta");
  });
});

test("a select list with no positions holds no option", async () => {
  await withPage(async ({ document }) => {
    const select = drawnElement(
      await drawn(
        document,
        createElement(ReactSelectList, { label: "Program:", options: [] }),
      ),
    );
    assert.equal(select.querySelectorAll("option").length, 0);
    assert.equal(select.getAttribute("class"), "select-list");
  });
});

test("a disabled select list is disabled", async () => {
  await withPage(async ({ document }) => {
    const select = drawnElement(
      await drawn(
        document,
        createElement(ReactSelectList, {
          label: "Program:",
          options: SELECT_OPTIONS,
          value: "alfa",
          disabled: true,
          onChange: () => {},
        }),
      ),
    );
    assert.equal(select.disabled, true);
  });
});

// Breaks: a select that keeps its own value and ignores the screen's (uncontrolled) shows `beta`
// here, and a handler that is not called on the change fails the first assertion.
test("a choice in a select list reaches the screen's handler and a controlled list keeps the value the screen holds", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const seen = [];
    const drawing = await drawn(
      document,
      createElement(ReactSelectList, {
        label: "Program:",
        options: SELECT_OPTIONS,
        value: "alfa",
        onChange: (event) => seen.push(event.target.value),
      }),
    );
    const select = drawing.container.querySelector("select");
    await inAct(() => {
      select.value = "beta";
      fire(select, "change");
    });
    assert.deepEqual(seen, ["beta"]);
    assert.equal(
      select.value,
      "alfa",
      "the list shows the value the screen holds",
    );
  });
});

// --- the number field --------------------------------------------------------------------------

// The range of a number field: the condition kind's number, which the commit rule reads too.
const RANGE = { defaultValue: 1, min: 0, max: 10, step: 1 };
// The rule the program editor gives the field: `readNumberField` over the range of the number.
const RANGE_RULE = (text, held) => readNumberField(text, held, RANGE);
// A trip count: a safe integer from 1 up (D-181).
const TRIP_RANGE = {
  defaultValue: 1,
  min: 1,
  max: Number.MAX_SAFE_INTEGER,
  step: 1,
};

/** A number field of the range `RANGE`, showing `value` and committing into `commits`. */
function rangeField(value, commits, extra = {}) {
  return createElement(ReactNumberField, {
    label: "Liczba",
    number: RANGE,
    rule: RANGE_RULE,
    value,
    onCommit: (committed) => commits.push(committed),
    ...extra,
  });
}

/** Presses Enter in `input`, as a browser sends the key to a focused field. */
function pressEnter(input) {
  return inAct(() =>
    input.dispatchEvent(
      new input.ownerDocument.defaultView.KeyboardEvent("keydown", {
        key: "Enter",
        bubbles: true,
      }),
    ),
  );
}

test("a number field is an input of the type number with the range and the step of its number, showing its value", async () => {
  // decision: D-265 "Each shared control in `src/browser/view/controls/` has one form, a React component"
  await withPage(async ({ document }) => {
    const drawing = await drawn(document, rangeField(3, []));
    assert.equal(
      drawing.container.firstElementChild.getAttribute("class"),
      "input-field",
    );
    const input = drawing.container.querySelector("input");
    assert.deepEqual(attributesOf(input), {
      type: "number",
      "aria-label": "Liczba",
      min: "0",
      max: "10",
      step: "1",
    });
    assert.equal(input.value, "3");
    const message = drawing.container.querySelector(".input-field-message");
    assert.equal(message.hidden, true);
  });
});

test("a number field in the error state shows its message, which the input points at", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      rangeField(3, [], { error: "Liczba jest poza zakresem." }),
    );
    assert.equal(
      drawing.container.firstElementChild.getAttribute("class"),
      "input-field error",
    );
    const input = drawing.container.querySelector("input");
    assert.equal(input.getAttribute("aria-invalid"), "true");
    const message = document.getElementById(
      input.getAttribute("aria-describedby"),
    );
    assert.equal(message.textContent, "Liczba jest poza zakresem.");
    assert.equal(message.hidden, false);
  });
});

test("a disabled number field is disabled", async () => {
  await withPage(async ({ document }) => {
    const drawing = await drawn(
      document,
      rangeField(3, [], { disabled: true }),
    );
    assert.equal(drawing.container.querySelector("input").disabled, true);
  });
});

// The acceptance criterion of the screen that redraws five times a second (D-03): the text typed
// into a number field, and its focus, stay while the screen renders other values. Breaks: a field
// that takes `value` on every render shows `3` or `4` here, not `7.5`, and one that commits on
// each keystroke makes `commits` longer than the one Enter gives. `7.5` is no whole value of the
// ten renders, so a field that shows the value in place of the text fails too.
test("a number field keeps the text typed into it through ten renders and commits it on Enter", async () => {
  await withPage(async ({ document }) => {
    const commits = [];
    const drawing = await drawn(document, rangeField(1, commits));
    const input = drawing.container.querySelector("input");
    await inAct(() => input.focus());
    await typeInto(input, "7.5");
    for (let round = 0; round < 10; round += 1) {
      await inAct(() => drawing.root.render(rangeField(round, commits)));
      assert.equal(input.value, "7.5", `render ${round} keeps the typed text`);
      assert.equal(input.ownerDocument.activeElement, input, "the focus stays");
    }
    assert.deepEqual(commits, [], "typing alone commits nothing");
    await pressEnter(input);
    // 7.5 rounds up to 8 on the step, and 8 differs from the last value shown, 9.
    assert.deepEqual(commits, [8]);
    assert.equal(input.value, "8", "the field shows the number it committed");
  });
});

test("a number field takes a new value from its props only while it has no focus", async () => {
  await withPage(async ({ document, window }) => {
    const commits = [];
    const drawing = await drawn(document, rangeField(1, commits));
    const input = drawing.container.querySelector("input");
    await inAct(() => drawing.root.render(rangeField(4, commits)));
    assert.equal(
      input.value,
      "4",
      "without the focus the field takes the value",
    );
    await inAct(() => input.focus());
    await typeInto(input, "7.5");
    await inAct(() => drawing.root.render(rangeField(9, commits)));
    assert.equal(input.value, "7.5", "with the focus the typed text stays");
    await inAct(() => input.blur());
    assert.deepEqual(
      commits,
      [8],
      "leaving the field commits the typed number",
    );
    await inAct(() => drawing.root.render(rangeField(8, commits)));
    assert.equal(input.value, "8", "after leaving, the field takes the value");
    assert.equal(window.document.activeElement, document.body);
  });
});

test("a number field commits the clamped number when left after typing, and nothing when left untouched", async () => {
  await withPage(async ({ document }) => {
    const commits = [];
    const drawing = await drawn(document, rangeField(3, commits));
    const input = drawing.container.querySelector("input");
    await inAct(() => input.focus());
    await inAct(() => input.blur());
    assert.deepEqual(commits, [], "a field left untouched commits nothing");

    await inAct(() => input.focus());
    await typeInto(input, "42");
    await inAct(() => input.blur());
    assert.deepEqual(
      commits,
      [10],
      "a number above the range commits the range's end",
    );

    await inAct(() => input.focus());
    await typeInto(input, "-5");
    await inAct(() => input.blur());
    assert.deepEqual(
      commits,
      [10, 0],
      "a number below the range commits the range's start",
    );
  });
});

// Breaks: a screen that has to follow the typing hears of the number only at Enter or at the leaving of
// the field, or hears the number the rule reads in place of the text typed.
test("a number field gives each change of its text to the screen that asks for it, before any commit", async () => {
  await withPage(async ({ document }) => {
    const typed = [];
    const commits = [];
    const drawing = await drawn(
      document,
      rangeField(1, commits, { onType: (text) => typed.push(text) }),
    );
    const input = drawing.container.querySelector("input");
    await inAct(() => input.focus());
    await typeInto(input, "4");
    await typeInto(input, "45");
    await typeInto(input, "");
    assert.deepEqual(typed, ["4", "45", ""]);
    assert.deepEqual(commits, [], "typing commits nothing");
  });
});

// Breaks: a field that clamps to its own range, whatever rule it is given, commits 10 here, not
// 1000; one that commits where the rule says `commit: false` fills `commits` on Enter.
test("a number field commits what the rule the screen gives it reads, and not by a range rule of its own", async () => {
  // decision: D-395 "A shared control in `src/browser/view/controls/` imports no module of a screen that uses it, and a rule that belongs to one screen, such as the rule of the numbers a field takes, the control receives from that screen"
  await withPage(async ({ document }) => {
    const commits = [];
    const rule = (text) =>
      text === "5"
        ? { value: 5, commit: false }
        : { value: Number(text) * 100, commit: true };
    const render = (value) =>
      createElement(ReactNumberField, {
        label: "Liczba",
        number: RANGE,
        rule,
        value,
        onCommit: (committed) => commits.push(committed),
      });
    const drawing = await drawn(document, render(1));
    const input = drawing.container.querySelector("input");
    await inAct(() => input.focus());
    await pressEnter(input);
    await inAct(() => input.blur());
    assert.deepEqual(
      commits,
      [],
      "a field left with no typing commits nothing, whatever its rule reads",
    );
    await inAct(() => input.focus());
    await typeInto(input, "7");
    await pressEnter(input);
    assert.deepEqual(commits, [700], "the number the rule reads is committed");
    assert.equal(input.value, "700", "the field shows the number it committed");

    await typeInto(input, "5");
    await pressEnter(input);
    assert.deepEqual(commits, [700], "a reading that commits nothing is none");
    assert.equal(input.value, "5", "the field shows the reading's value");
  });
});

// The trip count rule (D-181), which the trip plan gives the field as `readTripCount`: text that is no
// whole count from 1 commits nothing, keeps the number shown and the draft in the field, and is
// reported through `onReject`, so the screen can show its message. Breaks: the range rule rounds
// "2.4" to 2 and clamps "0" to 1, so
// both commit here; a field that drops the draft on blur shows "3" in place of "0" and fails the
// draft check; a field that reports a count equal to the number shown as a rejection fails too.
test("a number field under the trip count rule commits nothing on text that is no whole count from 1, keeps its draft and reports it", async () => {
  // decision: D-395 "A shared control in `src/browser/view/controls/` imports no module of a screen that uses it, and a rule that belongs to one screen, such as the rule of the numbers a field takes, the control receives from that screen"
  // decision: D-181 "A position's count is a safe integer from 1 up — at most 9007199254740991, the largest integer a saved game state holds exactly — and below that bound its upper range is left to reality's clipping of the plan; an invalid entry keeps the previous count in the position and stays visible in the field, whose frame and message „Wpisz liczbę całkowitą od 1.” below it take the role `warning` until the player enters a valid count"
  await withPage(async ({ document }) => {
    const commits = [];
    let rejects = 0;
    const render = (value) =>
      createElement(ReactNumberField, {
        label: "Liczba",
        number: TRIP_RANGE,
        value,
        rule: readTripCount,
        onCommit: (committed) => commits.push(committed),
        onReject: () => {
          rejects += 1;
        },
      });
    const drawing = await drawn(document, render(3));
    const input = drawing.container.querySelector("input");
    await inAct(() => input.focus());
    await typeInto(input, "0");
    await inAct(() => input.blur());
    assert.deepEqual(commits, [], "the zero commits nothing");
    assert.equal(rejects, 1, "the zero is reported once");
    assert.equal(input.value, "0", "the draft stays in the field");
    await inAct(() => input.focus());
    assert.equal(input.value, "0", "a new focus keeps the draft");
    await typeInto(input, "2.4");
    await pressEnter(input);
    assert.deepEqual(commits, [], "a fraction commits nothing on Enter");
    assert.equal(rejects, 2, "the fraction is reported on Enter");
    await inAct(() => input.blur());
    assert.equal(rejects, 2, "leaving the rejected draft reports it no more");
    await inAct(() => input.focus());
    await typeInto(input, "5");
    await inAct(() => input.blur());
    assert.deepEqual(commits, [5], "a whole count from 1 commits as typed");
    assert.equal(rejects, 2);
    await inAct(() => drawing.root.render(render(5)));
    assert.equal(input.value, "5", "after the commit the field shows it");
    await inAct(() => input.focus());
    // "5.0" is a valid count that differs in text from the 5 shown, so the field sees a change.
    await typeInto(input, "5.0");
    await inAct(() => input.blur());
    assert.deepEqual(
      commits,
      [5, 5],
      "a valid count equal to the number shown is still reported",
    );
  });
});

// --- the tutorial (D-482, D-501) ---------------------------------------------------------------

// The step and the window of the tutorial are loaded by each case through this function, and not by the imports at
// the top of the file, so a fault in loading one of their modules fails those cases alone.
async function tutorialControls() {
  const step =
    await import("../../dist/browser/view/controls/react-tutorial-step.js");
  const tutorialWindow =
    await import("../../dist/browser/view/controls/react-tutorial-window.js");
  return {
    ReactTutorialStep: step.ReactTutorialStep,
    ReactTutorialWindow: tutorialWindow.ReactTutorialWindow,
  };
}

/** Made-up text of a tutorial control, with one word in the role `strong` and the rest plain. */
const TUTORIAL_TEXT = [
  { text: "Zmyślony tekst, " },
  { text: "wyróżniony", role: "strong" },
  { text: "." },
];

/** A made-up element on the page, the one a step lights up and a window stands over. */
function litElement(document) {
  const element = document.createElement("div");
  element.textContent = "Zmyślony element";
  document.body.append(element);
  return element;
}

/** The buttons of `frame`, in the order they stand, as plain data. */
function buttonsOf(frame) {
  return [...frame.querySelectorAll("button")].map((button) => ({
    class: button.getAttribute("class"),
    text: button.textContent,
  }));
}

// Breaks: a step of a first visit that loses its modal reading, names no title for a reader of the screen, or
// stands with its secondary action on the wrong side of the main one.
test("a step of a first visit is a modal dialog named by its title, with „Pomiń” beside „Dalej”, and both answer a click", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  const { ReactTutorialStep } = await tutorialControls();
  await withPage(async ({ document }) => {
    const clicks = [];
    await drawn(
      document,
      createElement(ReactTutorialStep, {
        element: litElement(document),
        heading: "Samouczek · 1 z 3",
        title: "Zmyślony tytuł",
        text: TUTORIAL_TEXT,
        skip: { label: "Pomiń", onClick: () => clicks.push("skip") },
        main: { label: "Dalej", onClick: () => clicks.push("main") },
      }),
    );
    const frame = document.querySelector(".tutorial-step");
    assert.ok(frame, "the frame of the step is drawn in the body");
    assert.equal(frame.nodeName, "SECTION");
    // The place of the frame is its style, which the page measures; the case names the rest.
    const attributes = attributesOf(frame);
    delete attributes.style;
    assert.deepEqual(attributes, {
      class: "tutorial-step",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": frame.querySelector("h2").id,
      tabindex: "-1",
    });
    assert.equal(
      frame.querySelector("p.tutorial-step-heading").textContent,
      "Samouczek · 1 z 3",
    );
    assert.equal(frame.querySelector("h2").textContent, "Zmyślony tytuł");
    assert.equal(
      frame.querySelector("p.tutorial-step-text").textContent,
      "Zmyślony tekst, wyróżniony.",
    );
    assert.equal(
      frame.querySelector(".tutorial-word.strong").textContent,
      "wyróżniony",
    );
    assert.deepEqual(buttonsOf(frame), [
      { class: "button secondary", text: "Pomiń" },
      { class: "button main", text: "Dalej" },
    ]);
    const [skip, main] = frame.querySelectorAll("button");
    await press(skip);
    await press(main);
    assert.deepEqual(clicks, ["skip", "main"]);
  });
});

// Breaks: a later step that takes the focus or the reach of a modal dialog, that keeps a secondary action it does not
// have, or that answers its „Rozumiem” with another handler.
test("a step of a later moment is a region named „Podpowiedź” with „Rozumiem” alone, and takes no dialog reading", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  const { ReactTutorialStep } = await tutorialControls();
  await withPage(async ({ document }) => {
    const clicks = [];
    await drawn(
      document,
      createElement(ReactTutorialStep, {
        element: litElement(document),
        later: true,
        heading: "Podpowiedź",
        title: "Zmyślony tytuł kroku",
        text: TUTORIAL_TEXT,
        main: { label: "Rozumiem", onClick: () => clicks.push("understood") },
      }),
    );
    const frame = document.querySelector(".tutorial-step");
    assert.equal(frame.getAttribute("role"), "region");
    assert.equal(frame.getAttribute("aria-label"), "Podpowiedź");
    assert.equal(frame.hasAttribute("aria-modal"), false);
    assert.equal(frame.hasAttribute("tabindex"), false);
    assert.deepEqual(buttonsOf(frame), [
      { class: "button main", text: "Rozumiem" },
    ]);
    await press(frame.querySelector("button"));
    assert.deepEqual(clicks, ["understood"]);
  });
});

// Breaks: the step of the animation that loses its plain button beside „Rozumiem”, or that gives it the look of the
// secondary action it is not.
test("the step of the animation of the pick has „Pokaż jeszcze raz” as a plain button beside „Rozumiem”", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  const { ReactTutorialStep } = await tutorialControls();
  await withPage(async ({ document }) => {
    const clicks = [];
    await drawn(
      document,
      createElement(ReactTutorialStep, {
        element: litElement(document),
        later: true,
        heading: "Podpowiedź",
        title: "Zmyślony tytuł kroku",
        text: TUTORIAL_TEXT,
        beside: {
          label: "Pokaż jeszcze raz",
          onClick: () => clicks.push("again"),
        },
        main: { label: "Rozumiem", onClick: () => clicks.push("understood") },
      }),
    );
    const frame = document.querySelector(".tutorial-step");
    assert.deepEqual(buttonsOf(frame), [
      { class: "button", text: "Pokaż jeszcze raz" },
      { class: "button main", text: "Rozumiem" },
    ]);
    const [again, understood] = frame.querySelectorAll("button");
    await press(again);
    await press(understood);
    assert.deepEqual(clicks, ["again", "understood"]);
  });
});

// Breaks: a window with one main button that gains a secondary action, a window that is not a modal dialog in the
// middle of the screen, or one whose button answers another handler.
test("a window with one main button is a modal dialog with its heading, title and text, and no secondary action", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  const { ReactTutorialWindow } = await tutorialControls();
  await withPage(async ({ document }) => {
    const clicks = [];
    await drawn(
      document,
      createElement(ReactTutorialWindow, {
        home: litElement(document),
        heading: "Nowa część gry",
        title: "Zmyślony tytuł okna",
        text: TUTORIAL_TEXT,
        main: { label: "Przejdź dalej", onClick: () => clicks.push("main") },
      }),
    );
    const frame = document.querySelector(".tutorial-window");
    assert.ok(frame, "the window is drawn in the body");
    assert.equal(frame.getAttribute("role"), "dialog");
    assert.equal(frame.getAttribute("aria-modal"), "true");
    assert.equal(frame.getAttribute("tabindex"), "-1");
    assert.equal(
      frame.querySelector("p.tutorial-window-heading").textContent,
      "Nowa część gry",
    );
    assert.equal(
      frame.querySelector("h2.tutorial-window-title").textContent,
      "Zmyślony tytuł okna",
    );
    assert.equal(frame.querySelector(".tutorial-window-picture"), null);
    assert.equal(frame.querySelector(".tutorial-window-drawing"), null);
    assert.deepEqual(buttonsOf(frame), [
      { class: "button main", text: "Przejdź dalej" },
    ]);
    await press(frame.querySelector("button"));
    assert.deepEqual(clicks, ["main"]);
  });
});

// Breaks: a window with a secondary action whose skip is drawn as the main button, or that loses it at the left.
test("a window with a secondary action has „Pomiń samouczek” at the left of its main button", async () => {
  // decision: D-275 "An action that opens or leaves a state of a form and stands under that form"
  const { ReactTutorialWindow } = await tutorialControls();
  await withPage(async ({ document }) => {
    await drawn(
      document,
      createElement(ReactTutorialWindow, {
        home: litElement(document),
        heading: "Nowa część gry",
        title: "Zmyślony tytuł okna",
        text: TUTORIAL_TEXT,
        skip: { label: "Pomiń samouczek", onClick: () => {} },
        main: { label: "Przejdź dalej", onClick: () => {} },
      }),
    );
    assert.deepEqual(buttonsOf(document.querySelector(".tutorial-window")), [
      { class: "button secondary", text: "Pomiń samouczek" },
      { class: "button main", text: "Przejdź dalej" },
    ]);
  });
});

// Breaks: a window whose picture or drawing lands after its buttons, or that draws neither where it was given one.
test("a window with a picture draws it at its top, and with a drawing draws it under its title", async () => {
  // decision: D-272 "The picture at the top of a window of the tutorial that opens a new part of the game is the middle"
  const { ReactTutorialWindow } = await tutorialControls();
  await withPage(async ({ document }) => {
    await drawn(
      document,
      createElement(ReactTutorialWindow, {
        home: litElement(document),
        heading: "Nowa część gry",
        title: "Zmyślony tytuł okna",
        picture: createElement("span", { className: "made-up-picture" }),
        drawing: createElement("span", { className: "made-up-drawing" }),
        main: { label: "Przejdź dalej", onClick: () => {} },
      }),
    );
    const frame = document.querySelector(".tutorial-window");
    const order = [...frame.children].map((child) => child.className);
    assert.deepEqual(order, [
      "tutorial-window-picture",
      "tutorial-window-heading",
      "tutorial-window-title",
      "tutorial-window-drawing",
      "tutorial-window-buttons",
    ]);
    assert.equal(
      frame.querySelector(".tutorial-window-picture > .made-up-picture")
        ?.nodeName,
      "SPAN",
    );
    assert.equal(
      frame.querySelector(".tutorial-window-drawing > .made-up-drawing")
        ?.nodeName,
      "SPAN",
    );
  });
});

// --- the collapser (D-500) ---------------------------------------------------------------------

/** The blocks that hold only where the system does not ask for less motion. */
const MOTION = "(prefers-reduced-motion: no-preference)";

const COLLAPSER_NAME = "Eksploracja";

/** A collapser, folded unless `extra` says otherwise. */
const collapser = (extra = {}) =>
  createElement(ReactButton, {
    kind: "collapser",
    label: COLLAPSER_NAME,
    expanded: false,
    ...extra,
  });

// Breaks: a collapser with no name for a reader of the screen, one that says nothing of what stands
// open, or one that shows a sign „▸” in place of a chevron of its own.
test("a collapser is a button of the type button with the class collapser, named, saying by aria-expanded whether it stands open, with a chevron alone", async () => {
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open"
  await withPage(async ({ document }) => {
    for (const expanded of [false, true]) {
      const button = drawnElement(
        await drawn(document, collapser({ expanded })),
      );
      assert.equal(button.nodeName, "BUTTON");
      assert.deepEqual(attributesOf(button), {
        type: "button",
        class: "button collapser",
        "aria-label": COLLAPSER_NAME,
        "aria-expanded": String(expanded),
      });
      assert.equal(button.textContent, "");
      assert.equal(button.children.length, 1);
      const chevron = button.firstElementChild;
      assert.equal(chevron.nodeName.toLowerCase(), "svg");
      assert.equal(chevron.getAttribute("class"), "collapser-chevron");
      assert.equal(chevron.getAttribute("aria-hidden"), "true");
    }
  });
});

test("a click on a collapser reaches the screen's handler and the row it stands in", async () => {
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch"
  await withPage(async ({ document }) => {
    const clicks = [];
    const drawing = await drawn(
      document,
      createElement(
        "div",
        { className: "collapser-row", onClick: () => clicks.push("row") },
        collapser({ onClick: () => clicks.push("collapser") }),
      ),
    );
    await press(drawing.container.querySelector("button"));
    assert.deepEqual(clicks, ["collapser", "row"]);
  });
});

test("a collapser a screen gives its own touch field carries the class own-touch-field", async () => {
  // decision: D-500 "In the phone layout the collapser is larger than in the computer layout, and its touch target, the row it stands in included, keeps the size D-396 gives every control."
  await withPage(async ({ document }) => {
    const button = drawnElement(
      await drawn(document, collapser({ ownTouchField: true })),
    );
    assert.equal(
      button.getAttribute("class"),
      "button collapser own-touch-field",
    );
  });
});

/** The box the stylesheets give `element`. */
function boxOf(document, element, medias) {
  const read = (...properties) =>
    resolved(document, element, properties, medias);
  return {
    width: read("width"),
    height: read("height"),
    minWidth: read("min-width"),
    minHeight: read("min-height"),
  };
}

const square = (side) => ({
  width: side,
  height: side,
  minWidth: side,
  minHeight: side,
});

// Breaks: a collapser as wide as its text, one that keeps the height of a plain button, and one the
// phone layout stretches to the touch target in place of drawing it larger.
test("a collapser is a square of 32 px framed in control-border in the computer layout and of 40 px in the phone layout", async () => {
  // decision: D-500 "Every tree, rule group, section or list of the browser view that folds is folded and unfolded by one kind of the shared button (D-44), the collapser: a square button framed in `control-border`, at the start of the row it folds, with a thick chevron that points to the right while what it folds is folded and turns a quarter, downwards, while it stands open."
  await withStyledPage(async ({ document, button }) => {
    const folded = await button({
      kind: "collapser",
      label: COLLAPSER_NAME,
      expanded: false,
    });
    assert.deepEqual(
      boxOf(document, folded),
      square("var(--control-height-small)"),
    );
    assert.equal(resolved(document, folded, ["padding"]), "0px");
    assert.equal(
      resolved(document, folded, ["border-color", "border"]),
      BASE_FRAME,
    );
    assert.deepEqual(boxOf(document, folded, [PHONE]), square("40px"));
  });
});

// Breaks: a chevron filled or drawn in a colour of its own, one that does not turn, turns while
// folded, or turns with a motion the system asked to leave out.
test("the chevron of a collapser is a stroke of 16 px in the colour of its text, turned a quarter while open, in 0.15 s unless less motion is asked for", async () => {
  // decision: D-500 "Every tree, rule group, section or list of the browser view that folds is folded and unfolded by one kind of the shared button (D-44), the collapser: a square button framed in `control-border`, at the start of the row it folds, with a thick chevron that points to the right while what it folds is folded and turns a quarter, downwards, while it stands open."
  await withStyledPage(async ({ document, button }) => {
    const props = { kind: "collapser", label: COLLAPSER_NAME };
    const folded = await button({ ...props, expanded: false });
    const open = await button({ ...props, expanded: true });
    const chevron = folded.querySelector("svg");
    const read = (property, element, medias) =>
      resolved(document, element, [property], medias);
    for (const [property, expected] of [
      ["width", "16px"],
      ["height", "16px"],
      ["fill", "none"],
      ["stroke", "currentcolor"],
      ["stroke-width", "var(--chevron-stroke-width)"],
      ["stroke-linecap", "round"],
      ["stroke-linejoin", "round"],
    ]) {
      assert.equal(
        String(read(property, chevron)).toLowerCase(),
        expected,
        `the ${property} of the chevron`,
      );
    }
    assert.equal(read("transform", chevron), null);
    assert.equal(read("transform", open.querySelector("svg")), "rotate(90deg)");
    assert.equal(read("transition", chevron), null);
    assert.equal(read("transition", chevron, [MOTION]), "transform 0.15s");
  });
});

// Breaks: a row that gives no answer to the pointer, one that keeps it after a tap, and one too low
// for the finger in the phone layout.
test("the row of a collapser takes highlight under the pointer, not on a device that cannot hover, and holds the touch target in the phone layout", async () => {
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer"
  await withStyledPage(async ({ document }) => {
    const row = document.createElement("div");
    row.className = "collapser-row";
    document.body.append(row);
    const fill = (medias) =>
      resolved(document, row, ["background-color", "background"], medias);
    assert.equal(fill(), null);
    assert.equal(resolved(document, row, ["min-height"]), null);
    assert.equal(
      resolved(document, row, ["min-height"], [PHONE]),
      "var(--touch-target-min)",
    );
    row.classList.add("is-hovered");
    assert.equal(fill(), "var(--highlight)");
    assert.equal(fill([PHONE, TOUCH]), "transparent");
  });
});

// Breaks: the own field of a collapser left out, so a header of a rule group offers the finger a
// square of 40 px, or a field that lies over the controls beside it.
test("in the phone layout a collapser with its own touch field takes touches over 48 px and keeps that room in its place", async () => {
  // decision: D-500 "In the phone layout the collapser is larger than in the computer layout, and its touch target, the row it stands in included, keeps the size D-396 gives every control."
  await withStyledPage(async ({ document, button }) => {
    const props = {
      kind: "collapser",
      label: COLLAPSER_NAME,
      expanded: false,
    };
    const own = await button({ ...props, ownTouchField: true });
    const held = await button(props);
    const read = (element, property, medias) =>
      resolved(document, element, [property], medias);
    assert.equal(read(own, "position", [PHONE]), "relative");
    // 40 px of the square and 4 px (`--space-xs`) at each side make 48 px of layout and of touch.
    assert.equal(read(own, "margin", [PHONE]), "var(--space-xs)");
    assert.equal(read(held, "margin", [PHONE]), null);
    assert.equal(read(own, "margin"), null);
    const field = [...document.styleSheets[0].cssRules]
      .filter((rule) => rule.media?.mediaText === PHONE)
      .flatMap((rule) => [...rule.cssRules])
      .find(
        (rule) =>
          rule.selectorText === ".button.collapser.own-touch-field::after",
      );
    assert.ok(field, "the field is the pseudo-element of the collapser");
    // The inset counts from inside the frame of 1 px, so the frame's width is added.
    assert.equal(
      field.style.getPropertyValue("inset"),
      "calc(-1 * (var(--space-xs) + var(--frame-width)))",
    );
    assert.equal(field.style.getPropertyValue("position"), "absolute");
  });
});

// --- the switch of a setting (D-501) -----------------------------------------------------------

const SWITCH_LABEL = "Objaśnienia";

const settingSwitch = (props = {}) =>
  createElement(ReactSwitch, { label: SWITCH_LABEL, on: false, ...props });

// Breaks: a switch drawn as a button selected in its group, one that says nothing of its state, one
// whose text holds more than its label, or a track a reader of the screen hears.
test("a switch of a setting is a button with aria-pressed saying its state, its text the label alone, with a track and a knob hidden from the reader", async () => {
  // decision: D-501 "The screens build from the shared controls as well the switch of a setting, whose track fills with `accent` while it is on, such as „Objaśnienia” (D-486)"
  await withPage(async ({ document }) => {
    for (const on of [false, true]) {
      const button = drawnElement(await drawn(document, settingSwitch({ on })));
      assert.equal(button.nodeName, "BUTTON");
      assert.deepEqual(attributesOf(button), {
        type: "button",
        class: "button setting-switch",
        "aria-pressed": String(on),
      });
      assert.equal(button.textContent, SWITCH_LABEL);
      const track = button.firstElementChild;
      assert.equal(track.getAttribute("class"), "setting-switch-track");
      assert.equal(track.getAttribute("aria-hidden"), "true");
      assert.equal(
        track.firstElementChild.getAttribute("class"),
        "setting-switch-knob",
      );
    }
  });
});

test("a click on a switch of a setting reaches the screen's handler, and a disabled one takes no click", async () => {
  await withPage(async ({ document }) => {
    const clicks = [];
    const onClick = () => clicks.push("click");
    await press(
      drawnElement(await drawn(document, settingSwitch({ onClick }))),
    );
    assert.deepEqual(clicks, ["click"]);
    const locked = drawnElement(
      await drawn(document, settingSwitch({ onClick, disabled: true })),
    );
    assert.equal(locked.getAttribute("disabled"), "");
    await press(locked);
    assert.deepEqual(clicks, ["click"], "a disabled switch is not clicked");
  });
});

// Breaks: a switch of the header of the program that is the button selected in its group, one that
// does not say the state of the setting, or one that does not turn the setting.
for (const described of [true, false]) {
  test(`the header of the program holds „Objaśnienia” as the switch of a setting, ${described ? "on" : "off"}, and a click turns the setting ${described ? "off" : "on"}`, async () => {
    // decision: D-501 "The screens build from the shared controls as well the switch of a setting, whose track fills with `accent` while it is on, such as „Objaśnienia” (D-486)"
    await withPage(async ({ document }) => {
      const set = [];
      const drawing = await drawn(
        document,
        createElement(ProgramsHead, {
          state: createCharacter(newGame(), "Ala").state,
          shown: { kind: "saved", programId: 1 },
          descriptions: {
            on: () => described,
            set: (value) => set.push(value),
            subscribe: () => () => {},
          },
        }),
      );
      const button = drawing.container.querySelector(".setting-switch");
      assert.ok(button, "the header holds the switch of a setting");
      assert.equal(button.textContent, SWITCH_LABEL);
      assert.equal(button.getAttribute("aria-pressed"), String(described));
      await press(button);
      assert.deepEqual(set, [!described]);
    });
  });
}

/** The roles the stylesheets give a switch, its track and its knob. */
function switchLook(document, button) {
  const read = (element, ...properties) =>
    resolved(document, element, properties);
  const track = button.querySelector(".setting-switch-track");
  const knob = button.querySelector(".setting-switch-knob");
  return {
    frame: read(button, "border-color", "border"),
    label: read(button, "color"),
    track: read(track, "background-color", "background"),
    knob: read(knob, "background-color", "background"),
    knobAt: read(track, "justify-content"),
  };
}

const OFF_LOOK = {
  frame: BASE_FRAME,
  label: "var(--text-secondary)",
  track: "var(--text-disabled)",
  knob: "var(--text-secondary)",
  knobAt: null,
};

const ON_LOOK = {
  frame: "var(--selected)",
  label: "var(--text-strong)",
  track: "var(--accent)",
  knob: "var(--on-accent)",
  knobAt: "flex-end",
};

// A disabled switch takes the roles of one that is off, whatever its setting; its knob still stands
// by the setting.
const LOCKED_LOOK = {
  frame: "var(--control-border)",
  label: "var(--text-disabled)",
  track: "var(--text-disabled)",
  knob: "var(--text-secondary)",
};

// Breaks: a state drawn in other roles, a disabled switch that keeps the accent, or the pointer
// changing more than the background.
test("a switch of a setting takes the roles of D-40 off, on and disabled, and under the pointer changes its background alone", async () => {
  // decision: D-40 "While off: frame `control-border`, track `text-disabled`, knob and label `text-secondary`; while on: frame `selected`, track `accent`, knob `on-accent`, label `text-strong`. While unusable, its label is `text-disabled` and its track and knob as while off."
  await withStyledPage(async ({ document }) => {
    const drawnSwitch = async (props) =>
      drawnElement(await drawn(document, settingSwitch(props)));
    for (const [on, look] of [
      [false, OFF_LOOK],
      [true, ON_LOOK],
    ]) {
      const button = await drawnSwitch({ on });
      assert.deepEqual(switchLook(document, button), look);
      button.classList.add("is-hovered");
      assert.deepEqual(switchLook(document, button), look);
      assert.equal(
        resolved(document, button, ["background-color", "background"]),
        "var(--highlight)",
      );
      const locked = await drawnSwitch({ on, disabled: true });
      locked.classList.add("is-hovered");
      assert.deepEqual(switchLook(document, locked), {
        ...LOCKED_LOOK,
        knobAt: look.knobAt,
      });
    }
  });
});

// Breaks: a switch as high as a plain button, one under the touch target on a phone, a text of the
// size of the body, or a track and knob of other sizes.
test("a switch of a setting is 32 px high with text of the detail size in the computer layout and holds the touch target in the phone layout, with a track of 26 by 14 px and a knob of 10 px", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
  await withStyledPage(async ({ document }) => {
    const button = drawnElement(await drawn(document, settingSwitch()));
    const read = (element, property, medias) =>
      resolved(document, element, [property], medias);
    assert.equal(read(button, "min-height"), "var(--control-height-small)");
    assert.equal(read(button, "font-size"), "var(--font-size-detail)");
    assert.equal(read(button, "padding-left"), "var(--switch-padding-inline)");
    assert.equal(read(button, "gap"), "var(--switch-gap)");
    assert.equal(
      read(button, "min-height", [PHONE]),
      "var(--touch-target-min)",
    );
    assert.equal(read(button, "min-width", [PHONE]), "var(--touch-target-min)");
    const track = button.querySelector(".setting-switch-track");
    const knob = button.querySelector(".setting-switch-knob");
    assert.deepEqual(
      [read(track, "width"), read(track, "height")],
      ["26px", "14px"],
    );
    assert.deepEqual(
      [read(knob, "width"), read(knob, "height")],
      ["10px", "10px"],
    );
  });
});

// --- the bar of tabs (D-276) -------------------------------------------------------------------

// Made-up tabs, as a screen gives them; the bar knows no screen (D-395).
const BAR_TABS = [
  { key: "a", text: "Mapy" },
  { key: "b", text: "Postać", counter: { text: "2", invites: true } },
  { key: "c", text: "Wiedza" },
  { key: "d", text: "Siedziba" },
];

const tabBar = (props = {}) =>
  createElement(ReactTabBar, {
    tabs: BAR_TABS,
    chosen: "a",
    onPick() {},
    ...props,
  });

/** The container of the tabs of a drawn bar, which scrolls when they do not fit. */
const scrollerOf = (frame) => frame.querySelector(".tabs");

/** The edges of a drawn bar that show their fade, left first. */
const fadesOf = (frame) =>
  [...frame.querySelectorAll(".tab-bar-fade")].map((fade) =>
    fade.getAttribute("class").replace("tab-bar-fade ", ""),
  );

/**
 * The geometry a browser would give the bar, since jsdom lays nothing out: a view `view` wide over
 * the four tabs, each 100 wide side by side, scrolled by `scrolled`.
 */
function layOut(scroller, { view, scrolled }) {
  const give = (element, property, value) =>
    Object.defineProperty(element, property, {
      value,
      writable: true,
      configurable: true,
    });
  give(scroller, "clientWidth", view);
  give(scroller, "scrollWidth", 400);
  give(scroller, "scrollLeft", scrolled);
  [...scroller.children].forEach((tab, index) => {
    give(tab, "offsetLeft", index * 100);
    give(tab, "offsetWidth", 100);
  });
}

const scrolled = (scroller) => inAct(() => fire(scroller, "scroll"));

// Breaks: a tab wrapped in an element of its own, which the rules of the tabs and the screens that
// read the container's buttons miss; a chosen tab not pressed; a counter left out of its tab.
test("the bar of tabs holds its tabs as the direct children of a container of the class tabs, the chosen one pressed and a counter under the name of one", async () => {
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group"
  await withPage(async ({ document }) => {
    const frame = drawnElement(await drawn(document, tabBar({ chosen: "c" })));
    assert.equal(frame.getAttribute("class"), "tab-bar");
    assert.deepEqual(childClasses(frame), ["tabs"], "no fade of nothing");
    assert.deepEqual(
      [...scrollerOf(frame).children].map((tab) => [
        tab.nodeName,
        tab.getAttribute("class"),
        tab.getAttribute("aria-pressed"),
        tab.textContent,
      ]),
      [
        ["BUTTON", "button tab", "false", "Mapy"],
        ["BUTTON", "button tab", "false", "Postać 2"],
        ["BUTTON", "button tab selected", "true", "Wiedza"],
        ["BUTTON", "button tab", "false", "Siedziba"],
      ],
    );
    assert.equal(
      scrollerOf(frame).children[1].lastElementChild.getAttribute("class"),
      "tab-counter invites",
    );
  });
});

test("a click on a tab of the bar picks its key, and a disabled bar disables each tab", async () => {
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group"
  await withPage(async ({ document }) => {
    const picks = [];
    const drawing = await drawn(
      document,
      tabBar({ onPick: (key) => picks.push(key) }),
    );
    const tabs = scrollerOf(drawnElement(drawing)).children;
    await press(tabs[3]);
    await press(tabs[1]);
    assert.deepEqual(picks, ["d", "b"]);
    await inAct(() =>
      drawing.root.render(
        tabBar({ onPick: (key) => picks.push(key), disabled: true }),
      ),
    );
    assert.deepEqual(
      [...tabs].map((tab) => tab.getAttribute("disabled")),
      ["", "", "", ""],
    );
    await press(tabs[2]);
    assert.deepEqual(picks, ["d", "b"], "a disabled tab is not clicked");
  });
});

// Breaks: a fade left at an edge with nothing beyond it, none where tabs remain, and a fade that a
// reader of the screen or the keyboard reaches.
test("the bar shows a fade with a chevron at each edge beyond which tabs remain, hidden from the reader and holding no control", async () => {
  // decision: D-276 "A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself."
  await withPage(async ({ document }) => {
    const frame = drawnElement(await drawn(document, tabBar()));
    const scroller = scrollerOf(frame);
    for (const [view, left, edges] of [
      [200, 0, ["right"]],
      [200, 100, ["left", "right"]],
      [200, 200, ["left"]],
      [400, 0, []],
    ]) {
      layOut(scroller, { view, scrolled: left });
      await scrolled(scroller);
      assert.deepEqual(fadesOf(frame), edges, `${view} wide, scrolled ${left}`);
    }
    layOut(scroller, { view: 200, scrolled: 100 });
    await scrolled(scroller);
    for (const fade of frame.querySelectorAll(".tab-bar-fade")) {
      assert.equal(fade.getAttribute("aria-hidden"), "true");
      assert.equal(fade.querySelector("button, a, [tabindex]"), null);
      assert.equal(
        fade.firstElementChild.getAttribute("class"),
        "tab-bar-chevron",
      );
    }
  });
});

// Breaks: a chosen tab left out of view; a bar that moves though the chosen tab is in view; a bar
// pulled back to the chosen tab by each new drawing of a screen that redraws five times a second.
test("a newly chosen tab out of view scrolls into view, and a drawing with the same choice leaves the bar where the player put it", async () => {
  // decision: D-276 "A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself."
  await withPage(async ({ document }) => {
    const drawing = await drawn(document, tabBar());
    const scroller = scrollerOf(drawnElement(drawing));
    layOut(scroller, { view: 250, scrolled: 0 });
    const choose = (chosen) =>
      inAct(() => drawing.root.render(tabBar({ chosen })));

    await choose("b");
    assert.equal(scroller.scrollLeft, 0, "a tab in view moves nothing");
    await choose("d");
    assert.equal(scroller.scrollLeft, 300, "a tab beyond the right edge");
    scroller.scrollLeft = 150;
    await choose("d");
    assert.equal(scroller.scrollLeft, 150, "the same choice drawn again");
    await choose("a");
    assert.equal(scroller.scrollLeft, 0, "a tab beyond the left edge");
  });
});

// Breaks: a chosen tab scrolled to the very edge, where the fade lies over it. The padding is the one
// the browser would compute from the scroll padding of the stylesheets.
test("a chosen tab scrolls into view clear of the fade, by the scroll padding of the bar", async () => {
  // decision: D-276 "A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself."
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = ".tabs { scroll-padding-left: 44px; }";
    document.head.append(style);
    const drawing = await drawn(document, tabBar());
    const scroller = scrollerOf(drawnElement(drawing));
    layOut(scroller, { view: 250, scrolled: 0 });
    const choose = (chosen) =>
      inAct(() => drawing.root.render(tabBar({ chosen })));

    // „c” stands from 200 to 300: in view, but under the fade at the right edge, from 206 to 250.
    await choose("c");
    assert.equal(scroller.scrollLeft, 156);
    // „b” stands from 100 to 200, now under the fade at the left edge, from 156 to 200.
    await choose("b");
    assert.equal(scroller.scrollLeft, 56);
    // The first tab has no room for a fade before it.
    await choose("a");
    assert.equal(scroller.scrollLeft, 0);
  });
});

// Breaks: a bar built out of the page, as the login card is, or hidden, as the area under the world
// can be, that never scrolls to its chosen tab nor shows its fades once it has a width; and a bar
// that jumps back to the chosen tab when only a tab changes its size.
test("a bar that gets its width after it was drawn scrolls to its chosen tab and shows its fades, and keeps its place while its width stays", async () => {
  // decision: D-276 "A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself."
  await withPage(async ({ document, window }) => {
    const resized = [];
    window.ResizeObserver = class {
      constructor(callback) {
        resized.push(callback);
      }
      observe() {}
      disconnect() {}
    };
    const frame = drawnElement(await drawn(document, tabBar({ chosen: "d" })));
    const scroller = scrollerOf(frame);
    layOut(scroller, { view: 250, scrolled: 0 });
    await inAct(() => resized.at(-1)([]));
    assert.equal(scroller.scrollLeft, 300);
    assert.deepEqual(fadesOf(frame), ["left"]);

    scroller.scrollLeft = 0;
    await inAct(() => resized.at(-1)([]));
    assert.equal(scroller.scrollLeft, 0, "the width stayed");
    assert.deepEqual(fadesOf(frame), ["right"]);
  });
});

/** A page with the game's stylesheets and a bar of the given props drawn in it, the fades shown. */
async function withStyledBar(props, run) {
  await withStyledPage(async ({ document }) => {
    const frame = drawnElement(await drawn(document, tabBar(props)));
    const scroller = scrollerOf(frame);
    layOut(scroller, { view: 200, scrolled: 100 });
    await scrolled(scroller);
    const read = (element, property, medias) =>
      resolved(document, element, [property], medias);
    await run({ frame, scroller, tab: scroller.firstElementChild, read });
  });
}

// Breaks: a bar that scrolls away with the page, one see-through or on the background of another
// surface, one that scrolls the page or wraps its tabs to a second line, one with a scrollbar or one
// that stops half a tab in.
test("the stylesheets keep the bar at the top of the window on the surface it stands on, and scroll its tabs sideways, whole, with no scrollbar", async () => {
  // decision: D-276 "The bar of tabs stays at the top of the window while the content under it scrolls."
  for (const [props, surface] of [
    [{}, "var(--page)"],
    [{ onPanel: true }, "var(--panel)"],
  ]) {
    await withStyledBar(props, ({ frame, scroller, tab, read }) => {
      assert.equal(read(frame, "position"), "sticky");
      assert.ok(["0", "0px"].includes(read(frame, "top")), "at the top");
      assert.equal(read(frame, "background"), "var(--tab-bar-surface)");
      assert.equal(read(frame, "--tab-bar-surface"), surface);
      assert.equal(
        read(frame, "border-bottom"),
        "var(--frame-width) solid var(--divider)",
      );
      for (const [property, expected] of [
        ["display", "flex"],
        ["overflow-x", "auto"],
        ["scroll-snap-type", "x mandatory"],
        ["scroll-padding-inline", "var(--tab-fade-width)"],
        ["scrollbar-width", "none"],
      ]) {
        assert.equal(read(scroller, property), expected, property);
      }
      assert.equal(read(tab, "flex"), "0 0 auto", "no tab shrinks to fit");
      assert.equal(read(tab, "white-space"), "nowrap");
      assert.equal(read(tab, "scroll-snap-align"), "start");
    });
  }
});

// Breaks: tabs at the height of a plain button, the dense height lost to the base one, or a tab of
// the phone layout under the touch target.
test("a tab of the bar is higher than a button, lower in a dense place, and holds the touch target in the phone layout", async () => {
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
  for (const [props, height] of [
    [{}, "var(--tab-height)"],
    [{ dense: true }, "var(--tab-height-dense)"],
  ]) {
    await withStyledBar(props, ({ tab, read }) => {
      assert.equal(read(tab, "min-height"), height);
      assert.equal(read(tab, "min-height", [PHONE]), "var(--touch-target-min)");
    });
  }
});

// Breaks: a tab whose side padding is the plain button's and not the place's (`--tab-padding-inline`
// of the bar, which a screen sets from its mockup), a bar whose tabs keep their natural width in the
// phone layout instead of sharing the bar in equal parts, and a tab in the phone layout that may shrink
// below its own text, so that a bar whose tabs do not fit cuts a name instead of scrolling.
test("a tab takes the side padding its place gives the bar, 16 px where it gives none, and in the phone layout the tabs share the bar in equal parts that never shrink below a tab's own text", async () => {
  await withStyledBar({}, ({ tab, read }) => {
    assert.equal(
      read(tab, "padding-inline"),
      "var(--tab-padding-inline, var(--space-l))",
    );
    assert.equal(read(tab, "flex"), "0 0 auto", "the natural width");
    assert.equal(read(tab, "flex", [PHONE]), "1 0 0%", "an equal part");
    assert.equal(
      read(tab, "min-width", [PHONE]),
      "max-content",
      "never below its own text",
    );
  });
  // The parts are parts of the bar: no gap between them, and the room kept for the ring of focus
  // reaches out of the bar, so the tabs of the container fill the bar's width.
  await withStyledBar({}, ({ scroller, read }) => {
    assert.equal(read(scroller, "gap"), "var(--space-s)");
    assert.ok(["0", "0px"].includes(read(scroller, "gap", [PHONE])), "no gap");
    assert.equal(
      read(scroller, "margin-inline", [PHONE]),
      "calc(-1 * var(--space-xs))",
    );
  });
});

// Breaks: a fade that takes the click or the touch meant for the tab under it, one of another width,
// and a scroll that glides though the system asks for less motion.
test("a fade of the bar is --tab-fade-width wide at its edge and takes no pointer, and the bar glides only where no less motion is asked for", async () => {
  // decision: D-276 "A bar whose tabs do not fit its width scrolls sideways inside its frame, snapping to whole tabs, with no scrollbar, with a fade and a chevron at each edge beyond which tabs remain, and with the chosen tab scrolled into view by itself."
  await withStyledBar({}, ({ frame, scroller, read }) => {
    const [left, right] = frame.querySelectorAll(".tab-bar-fade");
    for (const fade of [left, right]) {
      assert.equal(read(fade, "position"), "absolute");
      assert.equal(read(fade, "width"), "var(--tab-fade-width)");
      assert.equal(read(fade, "pointer-events"), "none");
    }
    assert.ok(["0", "0px"].includes(read(left, "left")), "at the left edge");
    assert.ok(["0", "0px"].includes(read(right, "right")), "at the right edge");
    assert.equal(read(scroller, "scroll-behavior"), null);
    assert.equal(read(scroller, "scroll-behavior", [MOTION]), "smooth");
  });
});

// --- the item tile, the explanation button and the variants of this slice (D-44, D-217, D-503) ---

const ITEM_TILE_PROPS = { icon: "stick", title: "Patyk", label: "Patyk: 3" };

// Breaks: an item tile whose icon is not a mask of its file, whose count is not in an element of its
// own, whose title or accessible name is not the screen's, or that says nothing of its open details.
test("an item tile draws its icon as a mask of its file, its count in an element of its own, its title and its name, and says whether its details stand open", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withPage(async ({ document }) => {
    const tile = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "item-tile",
          ...ITEM_TILE_PROPS,
          count: "3",
          expanded: true,
        }),
      ),
    );
    assert.equal(tile.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(tile), {
      type: "button",
      class: "button item-tile",
      title: "Patyk",
      "aria-label": "Patyk: 3",
      "aria-expanded": "true",
    });
    assert.equal(tile.children.length, 2, "the icon and the count");
    const icon = tile.children[0];
    assert.equal(icon.getAttribute("class"), "icon-mask");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/stick.svg")',
    );
    const count = tile.children[1];
    assert.equal(count.getAttribute("class"), "item-count");
    assert.equal(count.textContent, "3");

    const piece = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, { kind: "item-tile", ...ITEM_TILE_PROPS }),
      ),
    );
    assert.deepEqual(attributesOf(piece), {
      type: "button",
      class: "button item-tile",
      title: "Patyk",
      "aria-label": "Patyk: 3",
    });
    assert.equal(piece.children.length, 1, "a piece carries no count");
  });
});

// Breaks: a tile of a thing without its icon as a mask, its name not read first and the plaque after
// it, a plaque drawn on a thing not new, a count beside the name, a card open or shut said by another
// attribute than `aria-expanded`, or a click that does not reach the screen's handler.
test("a tile of a thing draws its icon as a mask over its name, the plaque after the name where the thing is new, and says whether its card stands open", async () => {
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer, and framed in `accent` while the card of its thing stands open, which it says by `aria-expanded`."
  await withPage(async ({ document }) => {
    const newTile = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "thing-tile",
          icon: "stick",
          text: "Patyk",
          isNew: true,
          expanded: true,
        }),
      ),
    );
    assert.equal(newTile.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(newTile), {
      type: "button",
      class: "button thing-tile",
      "aria-expanded": "true",
    });
    assert.equal(
      newTile.children.length,
      3,
      "the icon, the name and the plaque",
    );
    const icon = newTile.children[0];
    assert.equal(icon.getAttribute("class"), "icon-mask");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/stick.svg")',
    );
    const name = newTile.children[1];
    assert.equal(name.getAttribute("class"), "thing-name");
    assert.equal(name.textContent, "Patyk");
    const plaque = newTile.children[2];
    assert.equal(plaque.getAttribute("class"), "plaque-new");
    assert.equal(plaque.textContent, "nowe");
    assert.equal(
      newTile.textContent,
      "Patyk nowe",
      "a reader of the screen reads the name, then the plaque's word",
    );

    const shutTile = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "thing-tile",
          icon: "stick",
          text: "Patyk",
          expanded: false,
        }),
      ),
    );
    assert.deepEqual(attributesOf(shutTile), {
      type: "button",
      class: "button thing-tile",
      "aria-expanded": "false",
    });
    assert.equal(
      shutTile.children.length,
      2,
      "the icon and the name, no plaque",
    );
    assert.equal(shutTile.textContent, "Patyk");

    const clicks = [];
    const clicked = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "thing-tile",
          icon: "stick",
          text: "Patyk",
          onClick: () => clicks.push("click"),
        }),
      ),
    );
    await press(clicked);
    assert.deepEqual(clicks, ["click"]);
  });
});

// Breaks: an item tile not 56 px square in the computer layout, one not on the standing `highlight`,
// one whose frame changes under the pointer, one framed in another colour or width while its details
// stand open, a count in another role or size, or one that in the phone layout is not the width of its
// column.
test("the stylesheets draw an item tile 56 px square on highlight with its frame in control-border, unchanged under the pointer, framed 2 px in accent while its details stand open, its count in text-strong at 11 px", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of Wiedza or of the chest or a row of a list"
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withStyledPage(async ({ document, button }) => {
    const tile = await button({
      kind: "item-tile",
      ...ITEM_TILE_PROPS,
      count: "3",
    });
    const icon = tile.querySelector(".icon-mask");
    const count = tile.querySelector(".item-count");
    assert.equal(resolved(document, tile, ["width"]), "var(--item-tile-size)");
    assert.equal(
      resolved(document, tile, ["border-radius"]),
      "var(--radius-item-tile)",
    );
    assert.equal(
      lastDeclared(document, tile, "background-color", "background"),
      "var(--highlight)",
      "the standing background",
    );
    assert.equal(
      lastDeclared(document, tile, "border-color", "border"),
      BASE_FRAME,
    );
    tile.classList.add("is-hovered");
    assert.equal(
      lastDeclared(document, tile, "background-color", "background"),
      "var(--highlight)",
      "no change of background under the pointer",
    );
    assert.equal(
      lastDeclared(document, tile, "border-color", "border"),
      BASE_FRAME,
      "no change of frame under the pointer",
    );
    tile.classList.remove("is-hovered");
    tile.setAttribute("aria-expanded", "true");
    assert.equal(
      lastDeclared(document, tile, "border-color"),
      "var(--accent)",
      "the frame while the details stand open",
    );
    assert.equal(
      resolved(document, tile, ["border-width"]),
      "var(--bar-width)",
    );
    assert.equal(
      resolved(document, icon, ["width"]),
      "var(--item-tile-icon-size)",
    );
    assert.equal(
      resolved(document, count, ["font-size"]),
      "var(--font-size-count)",
    );
    assert.equal(resolved(document, count, ["color"]), "var(--text-strong)");
    assert.equal(
      resolved(document, count, ["right"]),
      "var(--space-xs)",
      "4 px from the right edge, as the mockup draws it (siedziba.html line 120)",
    );
    assert.equal(
      resolved(document, count, ["bottom"]),
      "var(--space-2xs)",
      "2 px from the bottom, as the mockup draws it (siedziba.html line 120)",
    );
    assert.equal(
      resolved(document, tile, ["width"], [PHONE]),
      "100%",
      "the width of its column in the phone layout",
    );
    assert.equal(
      resolved(document, tile, ["min-height"], [PHONE]),
      "var(--touch-target-min)",
    );
    const locked = await button({
      kind: "item-tile",
      ...ITEM_TILE_PROPS,
      count: "3",
      disabled: true,
    });
    assert.equal(
      resolved(document, locked, ["color"]),
      "var(--text-disabled)",
      "a disabled item tile",
    );
    assert.equal(
      resolved(document, locked.querySelector(".item-count"), ["color"]),
      "var(--text-disabled)",
      "a disabled count",
    );
  });
});

// Breaks: a sign the reader of the screen hears, or the sign part of the name of the button; a pill with
// square ends; a text not at the small size; a background or frame that changes under the pointer or
// while the explanation stands open; a danger text in another colour, or a plain text in danger.
test("an explanation button is a pill of text with its sign after the text hidden from the reader, named by its text alone, with the frame of a plain button, and says whether its explanation stands open", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withPage(async ({ document }) => {
    const plaque = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "explain",
          text: "♥ Wskrzeszenia 3 z 3",
          expanded: true,
        }),
      ),
    );
    assert.equal(plaque.nodeName, "BUTTON");
    assert.deepEqual(attributesOf(plaque), {
      type: "button",
      class: "button explain",
      "aria-expanded": "true",
    });
    assert.equal(
      plaque.textContent,
      "♥ Wskrzeszenia 3 z 3 ⓘ",
      "the sign after the text",
    );
    const sign = plaque.querySelector(".explain-sign");
    assert.equal(sign.getAttribute("aria-hidden"), "true");
    assert.equal(sign.textContent, " ⓘ");

    const danger = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          kind: "explain",
          text: "♥ Wskrzeszenia 0 z 3",
          danger: true,
        }),
      ),
    );
    assert.deepEqual(attributesOf(danger), {
      type: "button",
      class: "button explain danger",
    });
  });
});

// Breaks: a pill with square ends or other padding; a text not at the small size; a background or frame
// that changes under the pointer or while the explanation stands open; the sign's text in another
// colour; a danger text not in `danger`; a height in the phone layout under 48 px.
test("the stylesheets draw the explanation button as a pill of padding 2 px and 10 px, at the small size, on highlight, unchanged under the pointer and while open, with its text in text or danger, 48 px high in the phone layout", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withStyledPage(async ({ document, button }) => {
    const plaque = await button({
      kind: "explain",
      text: "♥ Wskrzeszenia 3 z 3",
    });
    assert.equal(
      resolved(document, plaque, ["border-radius"]),
      "var(--radius-pill)",
    );
    assert.equal(
      resolved(document, plaque, ["padding"]),
      "var(--explain-padding-block) var(--explain-padding-inline)",
    );
    assert.equal(
      resolved(document, plaque, ["font-size"]),
      "var(--font-size-detail)",
    );
    assert.equal(resolved(document, plaque, ["color"]), "var(--text)");
    assert.equal(
      resolved(document, plaque, ["min-height"]),
      "0px",
      "no least height in the computer layout: the mockup's 32 px stands in the phone layout only",
    );
    assert.equal(
      resolved(document, plaque, ["min-height"], [PHONE]),
      "var(--touch-target-min)",
    );
    assert.equal(
      lastDeclared(document, plaque, "background-color", "background"),
      "var(--highlight)",
    );
    plaque.classList.add("is-hovered");
    assert.equal(
      lastDeclared(document, plaque, "background-color", "background"),
      "var(--highlight)",
      "no change of background under the pointer",
    );
    assert.equal(
      lastDeclared(document, plaque, "border-color", "border"),
      BASE_FRAME,
    );
    plaque.classList.remove("is-hovered");
    plaque.setAttribute("aria-expanded", "true");
    assert.equal(
      lastDeclared(document, plaque, "border-color", "border"),
      BASE_FRAME,
      "no accent while open",
    );
    assert.equal(
      lastDeclared(document, plaque, "background-color", "background"),
      "var(--highlight)",
      "no change of background while open",
    );
    const danger = await button({
      kind: "explain",
      text: "♥ Wskrzeszenia 0 z 3",
      danger: true,
    });
    assert.equal(resolved(document, danger, ["color"]), "var(--danger)");
    const locked = await button({
      kind: "explain",
      text: "♥ Wskrzeszenia 3 z 3",
      disabled: true,
    });
    assert.equal(
      resolved(document, locked, ["color"]),
      "var(--text-disabled)",
      "a disabled explanation button",
    );
  });
});

// Breaks: a dashed button of the variant tall that is shorter than 150 px in the computer layout or than
// 56 px in the phone layout, or a variant that the rule does not draw for the dashed button.
test("a dashed button of the variant tall is at least 150 px high, and 56 px high in the phone layout", async () => {
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withStyledPage(async ({ document, button }) => {
    const tall = await button({
      text: "+ nowa postać",
      kind: "dashed",
      variant: "tall",
    });
    assert.deepEqual(attributesOf(tall), {
      type: "button",
      class: "button dashed tall",
    });
    assert.equal(
      resolved(document, tall, ["min-height"]),
      "var(--dashed-tall-height)",
    );
    assert.equal(
      resolved(document, tall, ["min-height"], [PHONE]),
      "var(--dashed-tall-height-phone)",
    );
  });
});

// Breaks: a tile of a slot not 64 px square with its icon 34 px and its pale name 12 px, or one whose
// background or frame changes under the pointer, which the tile keeps on `highlight` at rest.
test("a tile of a slot of the variant slot is 64 px square with its icon 34 px and its pale name at 12 px, on highlight, unchanged under the pointer", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it"
  await withStyledPage(async ({ document, button }) => {
    const slot = await button({
      kind: "tile",
      tile: TILE_WITH_ICON,
      variant: "slot",
    });
    assert.deepEqual(attributesOf(slot), {
      type: "button",
      class: "button tile slot",
      "aria-label": "Patyk",
    });
    assert.equal(resolved(document, slot, ["width"]), "var(--slot-tile-size)");
    assert.equal(
      resolved(document, slot.querySelector(".icon-mask"), ["width"]),
      "var(--slot-tile-icon-size)",
    );
    const empty = await button({
      kind: "tile",
      tile: TILE_EMPTY,
      variant: "slot",
    });
    assert.equal(
      resolved(document, empty.querySelector(".tile-slot-name"), ["font-size"]),
      "var(--font-size-tile-name)",
    );
    assert.equal(
      lastDeclared(document, slot, "background-color", "background"),
      "var(--highlight)",
      "the standing background",
    );
    slot.classList.add("is-hovered");
    assert.equal(
      lastDeclared(document, slot, "background-color", "background"),
      "var(--highlight)",
      "no change of background under the pointer",
    );
    assert.equal(
      lastDeclared(document, slot, "border-color", "border"),
      BASE_FRAME,
    );
  });
});

// Breaks: the rule that clears the background under the pointer on a device that cannot hover reaching
// a control that stands on `highlight` at rest, so the last tapped tile, item tile or explanation button
// turns transparent, which the styleguide does not allow (a thing set apart keeps its background).
for (const [name, props] of [
  ["a tile of a slot", { kind: "tile", tile: TILE_EMPTY }],
  ["an item tile", { kind: "item-tile", ...ITEM_TILE_PROPS, count: "3" }],
  ["an explanation button", { kind: "explain", text: "♥ Wskrzeszenia 3 z 3" }],
]) {
  test(`on a device whose pointer cannot hover ${name} keeps its standing highlight under the pointer`, async () => {
    // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card"
    await withStyledPage(async ({ document, button }) => {
      const control = await button(props);
      control.classList.add("is-hovered");
      assert.equal(
        lookOf(document, control, [PHONE, TOUCH]).fill,
        "var(--highlight)",
      );
    });
  });
}

// --- the switch of joined buttons (D-501, D-130) -----------------------------------------------

const PACE_OPTIONS = [
  { value: 1, text: "1×" },
  { value: 2, text: "2×" },
  { value: 4, text: "4×" },
  { value: 8, text: "8×" },
  { value: 16, text: "16×" },
];

// Catches a ring that runs into the light fill of the button in force on any side: no strip under it, a strip that ends
// under the ring, or one a neighbour covers.
test("under the ring of a button of the switch stands a strip in the role page, 2 px beyond the ring's line at each side", async () => {
  await withStyledPage(async ({ document }) => {
    const group = drawnElement(
      await drawn(
        document,
        createElement(ReactJoinedSwitch, {
          label: "Tempo",
          options: PACE_OPTIONS,
          value: 4,
          onChoose: () => {},
        }),
      ),
    );
    for (const button of [group.children[2], group.children[3]]) {
      assert.equal(resolved(document, button, ["box-shadow"]), null);
      await inAct(() => button.focus());
      // The ring's line lies from 2 to 4 px off the button, so the strip under it reaches 6 px.
      assert.equal(
        resolved(document, button, ["box-shadow"]).replace(/\s+/g, " "),
        "0 0 0 calc(2 * var(--focus-offset) + var(--focus-width)) var(--page)",
      );
      assert.equal(resolved(document, button, ["position"]), "relative");
      await inAct(() => button.blur());
    }
  });
});

test("the switch of joined buttons is one group named for its reader, of buttons of the variant pace, the one in force selected alone", async () => {
  // decision: D-501 "The screens build from the shared controls as well the switch of a setting, whose track fills with `accent` while it is on, such as „Objaśnienia” (D-486); the switch of joined buttons, whose button in force is selected in its group, such as the switch of the pace (D-130); the button „⋯”, which opens a menu of actions; and the badge of an item, which carries the icon of an item with its name and what the screen says of it, such as its count in the backpack or its place and wear in the gear (D-311)."
  await withPage(async ({ document }) => {
    const group = drawnElement(
      await drawn(
        document,
        createElement(ReactJoinedSwitch, {
          label: "Tempo",
          options: PACE_OPTIONS,
          value: 4,
          onChoose: () => {},
        }),
      ),
    );
    assert.deepEqual(attributesOf(group), {
      role: "group",
      "aria-label": "Tempo",
      class: "joined-switch",
    });
    const buttons = [...group.querySelectorAll("button")];
    assert.deepEqual(
      buttons.map((button) => button.textContent),
      ["1×", "2×", "4×", "8×", "16×"],
    );
    assert.deepEqual(
      buttons.map((button) => button.getAttribute("aria-pressed")),
      ["false", "false", "true", "false", "false"],
    );
    assert.deepEqual(attributesOf(buttons[2]), {
      type: "button",
      class: "button pace selected",
      "aria-pressed": "true",
    });
    assert.deepEqual(attributesOf(buttons[0]), {
      type: "button",
      class: "button pace",
      "aria-pressed": "false",
    });
  });
});

// Breaks: a click that asks for nothing, asks for the wrong value, or a selection that does not
// follow the value the screen gives back.
test("a click on a button of the switch asks the screen for its value, and the value the screen gives back moves the selection", async () => {
  // decision: D-130 "The player picks the pace with one switch of five joined buttons „1×”, „2×”, „4×”, „8×” and „16×” right after „Pauza” in the header of the screen of a map run, in the computer layout and in the phone layout, and the button of the pace in force stands in `selected`, as the value chosen in a setting (D-40)."
  await withPage(async ({ document }) => {
    let value = 4;
    const asked = [];
    const render = () =>
      createElement(ReactJoinedSwitch, {
        label: "Tempo",
        options: PACE_OPTIONS,
        value,
        onChoose: (chosen) => {
          asked.push(chosen);
          value = chosen;
        },
      });
    const drawing = await drawn(document, render());
    const buttons = [...drawing.container.querySelectorAll("button")];
    await press(buttons[3]);
    assert.deepEqual(asked, [8]);
    await inAct(() => drawing.root.render(render()));
    assert.deepEqual(
      buttons.map((button) => button.getAttribute("aria-pressed")),
      ["false", "false", "false", "true", "false"],
    );
  });
});

// Breaks: a locked switch whose buttons still answer a click, or one that loses its text when locked.
test("a locked switch locks each of its buttons with its text kept, and a click on one asks for nothing", async () => {
  await withPage(async ({ document }) => {
    let clicks = 0;
    const drawing = await drawn(
      document,
      createElement(ReactJoinedSwitch, {
        label: "Tempo",
        options: PACE_OPTIONS,
        value: 4,
        disabled: true,
        onChoose: () => {
          clicks += 1;
        },
      }),
    );
    const buttons = [...drawing.container.querySelectorAll("button")];
    assert.deepEqual(
      buttons.map((button) => button.disabled),
      [true, true, true, true, true],
    );
    assert.equal(buttons[2].textContent, "4×");
    await press(buttons[0]);
    assert.equal(clicks, 0);
  });
});

// --- the badge of an item (D-501) --------------------------------------------------------------

test("the badge of an item is a span with no button and no stop of the keyboard, holding its icon as a mask hidden from a reader and the text the screen gives", async () => {
  // decision: D-501 "The screens build from the shared controls as well the switch of a setting, whose track fills with `accent` while it is on, such as „Objaśnienia” (D-486); the switch of joined buttons, whose button in force is selected in its group, such as the switch of the pace (D-130); the button „⋯”, which opens a menu of actions; and the badge of an item, which carries the icon of an item with its name and what the screen says of it, such as its count in the backpack or its place and wear in the gear (D-311)."
  await withPage(async ({ document }) => {
    const badge = drawnElement(
      await drawn(
        document,
        createElement(ReactItemBadge, {
          icon: "stick",
          text: "Patyk — 8/8 ciosów",
        }),
      ),
    );
    assert.equal(badge.nodeName, "SPAN");
    assert.deepEqual(attributesOf(badge), { class: "item-badge" });
    assert.equal(badge.querySelector("button"), null);
    assert.equal(badge.children.length, 1, "the icon is the one element");
    const icon = badge.firstElementChild;
    assert.equal(icon.getAttribute("class"), "icon-mask");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/stick.svg")',
    );
    assert.equal(badge.textContent, "Patyk — 8/8 ciosów", "the text alone");
  });
});

// --- the description under the name of a tab (D-276) -------------------------------------------

test("a tab's description stands under its name in a span of its own, read apart from the name and from the counter by a space", async () => {
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`, such as „51 / 60” or „4 z 9 miejsc”, and a description in `text-secondary`."
  await withPage(async ({ document }) => {
    const alone = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Teren",
          kind: "tab",
          selected: false,
          counter: { description: "tabela odkrytych kafelków" },
        }),
      ),
    );
    assert.equal(
      alone.textContent,
      "Teren tabela odkrytych kafelków",
      "the description reads apart",
    );
    assert.equal(alone.querySelector(".tab-counter"), null);
    assert.equal(
      alone.querySelector(".tab-description").textContent,
      "tabela odkrytych kafelków",
    );
    const both = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Kronika",
          kind: "tab",
          selected: false,
          counter: { text: "+2 nowe", description: "dziennik wyprawy" },
        }),
      ),
    );
    assert.equal(
      both.textContent,
      "Kronika +2 nowe dziennik wyprawy",
      "the counter comes before the description",
    );
  });
});

// Breaks: a description with no colour of its own, which takes the colour of its tab's state, so that a
// chosen tab's description stands in `text-strong`.
test("a tab's description stands in text-secondary, on the chosen tab and on the others", async () => {
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`, such as „51 / 60” or „4 z 9 miejsc”, and a description in `text-secondary`."
  await withStyledPage(async ({ document, button }) => {
    for (const selected of [false, true]) {
      const tab = await button({
        text: "Teren",
        kind: "tab",
        selected,
        counter: { description: "tabela odkrytych kafelków" },
      });
      assert.equal(
        resolved(document, tab.querySelector(".tab-description"), ["color"]),
        "var(--text-secondary)",
        `selected ${selected}`,
      );
    }
  });
});

// --- the dot of a tab that holds something new (task To do, item 6) ----------------------------

// Breaks: a dot that is not drawn for a fresh tab, one drawn without its words or without its title,
// words that read before the name or after the counter, or a dot drawn on a tab the screen does not
// mark fresh.
test("a tab that holds something new draws after its name a dot titled „Coś nowego”, read before its counter and description", async () => {
  // decision: D-499 "`discovery` and `character` stand on no button and no frame of a block over the screen, and on a tab only as the dot beside its name that says something new waits in it, so that the amber of the accent and the yellow of a discovery never mark one kind of thing."
  await withPage(async ({ document }) => {
    const fresh = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Umiejętności",
          kind: "tab",
          selected: false,
          counter: {
            fresh: true,
            text: "2",
            invites: true,
            description: "drzewa",
          },
        }),
      ),
    );
    const dot = fresh.querySelector(".tab-dot");
    assert.notEqual(dot, null, "the dot is drawn");
    assert.equal(dot.nodeName, "SPAN");
    assert.equal(
      dot.getAttribute("title"),
      "Coś nowego",
      "the title of the dot",
    );
    assert.equal(dot.textContent, "Coś nowego", "the words of the dot");
    assert.equal(
      fresh.textContent,
      "Umiejętności Coś nowego 2 drzewa",
      "the name, then the dot, then the counter and the description",
    );
    assert.equal(
      fresh.querySelector(".tab-counter").getAttribute("class"),
      "tab-counter invites",
      "the counter keeps its place and its reading",
    );
    assert.equal(
      fresh.querySelector(".tab-description").textContent,
      "drzewa",
      "the description keeps its place and its reading",
    );
  });
});

// Breaks: a dot drawn on a tab that is not fresh, or on a tab whose counter says fresh false.
test("a tab that holds nothing new, or whose counter says fresh false, draws no dot and reads as before", async () => {
  await withPage(async ({ document }) => {
    const plain = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Umiejętności",
          kind: "tab",
          selected: false,
          counter: { text: "2" },
        }),
      ),
    );
    assert.equal(
      plain.querySelector(".tab-dot"),
      null,
      "no dot without the field",
    );
    assert.equal(plain.textContent, "Umiejętności 2");
    const notFresh = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Umiejętności",
          kind: "tab",
          selected: false,
          counter: { fresh: false, text: "2" },
        }),
      ),
    );
    assert.equal(
      notFresh.querySelector(".tab-dot"),
      null,
      "no dot at fresh false",
    );
    assert.equal(notFresh.textContent, "Umiejętności 2");
  });
});

// Breaks: a dot that is drawn without a counter or description beside it and reads after them, or that
// is left out where the tab has nothing but the dot.
test("a fresh tab with no counter and no description reads its name and then the dot", async () => {
  await withPage(async ({ document }) => {
    const alone = drawnElement(
      await drawn(
        document,
        createElement(ReactButton, {
          text: "Wyposażenie",
          kind: "tab",
          selected: true,
          counter: { fresh: true },
        }),
      ),
    );
    assert.notEqual(alone.querySelector(".tab-dot"), null, "the dot is drawn");
    assert.equal(alone.querySelector(".tab-counter"), null);
    assert.equal(alone.querySelector(".tab-description"), null);
    assert.equal(alone.textContent, "Wyposażenie Coś nowego");
  });
});

// Breaks: a bar of tabs that does not pass the screen's field to its tab, so no dot reaches a tab of
// the bar, or passes it to a tab the screen does not mark fresh.
test("the bar of tabs draws the dot of each tab its screen marks fresh, chosen or not, and of no other", async () => {
  await withPage(async ({ document }) => {
    const frame = drawnElement(
      await drawn(
        document,
        tabBar({
          chosen: "b",
          tabs: [
            { key: "a", text: "Mapy" },
            { key: "b", text: "Wiedza", fresh: true },
            {
              key: "c",
              text: "Umiejętności",
              fresh: true,
              counter: { text: "1" },
            },
            { key: "d", text: "Siedziba", fresh: false },
          ],
        }),
      ),
    );
    const tabs = [...scrollerOf(frame).children];
    assert.deepEqual(
      tabs.map((tab) => tab.querySelector(".tab-dot") !== null),
      [false, true, true, false],
      "the dot of each tab, chosen or not",
    );
    assert.equal(tabs[2].textContent, "Umiejętności Coś nowego 1");
    assert.equal(tabs[1].getAttribute("aria-pressed"), "true");
  });
});

// Breaks: a tab of the phone layout whose height is its minimum alone, so a tab with a counter under its
// name grows beside one without it, and the bar of tabs jumps when the counter goes at zero. The height
// is Settlements to record, row 2 (styleguide, written by Slice 26); no recorded decision holds it yet.
test("a tab of the dense bar keeps one height in the phone layout, with a counter under its name and without", async () => {
  await withStyledPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactTabBar, {
        tabs: [
          { key: "chronicle", text: "Kronika", counter: { text: "+2 nowe" } },
          { key: "map", text: "Teren" },
        ],
        chosen: "map",
        onPick: () => {},
        dense: true,
      }),
    );
    const [withCounter, without] = container.querySelectorAll(".button.tab");
    const height = (tab) => resolved(document, tab, ["height"], [PHONE]);
    assert.notEqual(height(withCounter), null, "the height with a counter");
    assert.notEqual(height(withCounter), "auto", "a height, not the content's");
    assert.equal(height(without), height(withCounter), "one height");
  });
});

// --- the button „⋯” and its menu (D-501, D-285) ------------------------------------------------

/** Presses a key on the document, as a browser sends it to the page. */
function pressKey(document, key) {
  const { KeyboardEvent } = document.defaultView;
  return inAct(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    );
  });
}

/** The items a case gives the menu: two actions and a warning line between them. */
function moreItems(picks, onEnd = () => {}) {
  return [
    {
      kind: "action",
      key: "restart",
      text: "Restart",
      onPick: () => picks.push("restart"),
    },
    {
      kind: "line",
      key: "cut",
      text: "Plan wyprawy jest przycięty.",
      warning: true,
    },
    {
      kind: "action",
      key: "end",
      text: "Zakończ",
      destructive: true,
      takesFocus: true,
      onPick: () => {
        picks.push("end");
        onEnd();
      },
    },
  ];
}

const moreButtonOf = (container) => container.querySelector("button");
const moreBlockOf = (container) => container.querySelector(".more-menu-block");

test("the button ⋯ is a plain shared button named for a reader, saying by aria-expanded that its menu stands closed", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    const button = moreButtonOf(container);
    assert.equal(
      button.nodeName,
      "BUTTON",
      "a native button, so the keyboard reaches it",
    );
    assert.equal(button.textContent, "⋯");
    assert.deepEqual(attributesOf(button), {
      type: "button",
      class: "button",
      "aria-label": "Więcej",
      "aria-expanded": "false",
    });
    assert.equal(moreBlockOf(container), null, "the menu stands closed");
  });
});

test("a click on ⋯ opens the menu, which holds its actions as buttons and its lines as text, in their order", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    await press(moreButtonOf(container));
    assert.equal(moreButtonOf(container).getAttribute("aria-expanded"), "true");
    const block = moreBlockOf(container);
    assert.deepEqual(
      [...block.children].map((child) => child.nodeName),
      ["BUTTON", "P", "BUTTON"],
    );
    assert.deepEqual(
      [...block.children].map((child) => child.textContent),
      ["Restart", "Plan wyprawy jest przycięty.", "Zakończ"],
    );
    assert.equal(block.children[0].getAttribute("class"), "button");
    assert.equal(
      block.children[1].getAttribute("class"),
      "more-menu-line warning",
      "the warning line stands in warning and holds no button",
    );
    assert.equal(block.children[2].getAttribute("class"), "button destructive");
  });
});

// Breaks: a name the screen gives left unused, so every „⋯” of a list is read as „Więcej”; an action given
// `disabled` that stays on, so a click on it picks.
test("the button ⋯ takes the name the screen gives it, and an action given disabled stands off in the open menu and picks nothing", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  await withPage(async ({ document }) => {
    const picks = [];
    const items = [
      {
        kind: "action",
        key: "up",
        text: "Przesuń w górę",
        disabled: true,
        onPick: () => picks.push("up"),
      },
      {
        kind: "action",
        key: "down",
        text: "Przesuń w dół",
        onPick: () => picks.push("down"),
      },
    ];
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, {
        items,
        label: "Działania warunku: Zawsze",
      }),
    );
    assert.equal(
      moreButtonOf(container).getAttribute("aria-label"),
      "Działania warunku: Zawsze",
    );
    await press(moreButtonOf(container));
    const [up, down] = [...moreBlockOf(container).querySelectorAll("button")];
    assert.deepEqual([up.disabled, down.disabled], [true, false]);
    await press(up);
    assert.deepEqual(picks, [], "a disabled action picks nothing");
    assert.ok(moreBlockOf(container), "and leaves the menu open");
    await press(down);
    assert.deepEqual(picks, ["down"]);
  });
});

// Breaks: a reason drawn apart from its action, or not tied to its button for a reader of the screen.
test("an action that says why it stands off has the reason in the line right after it, which describes its button", async () => {
  await withPage(async ({ document }) => {
    const items = [
      {
        kind: "action",
        key: "restart",
        text: "Restart",
        disabled: true,
        reason: "Czegoś brakuje.",
        onPick: () => {},
      },
    ];
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items }),
    );
    await press(moreButtonOf(container));
    const [action, reason] = moreBlockOf(container).children;
    assert.equal(reason.textContent, "Czegoś brakuje.");
    assert.equal(
      reason.getAttribute("class"),
      "more-menu-line more-menu-reason",
    );
    assert.equal(action.getAttribute("aria-describedby"), reason.id);
  });
});

// Breaks: the block the page of every state draws for the open menu parting from the block the menu
// draws, so that a change of the menu's markup leaves the sample showing the old one.
test("the block of the open menu drawn alone is the block the menu draws when it stands open", async () => {
  await withPage(async ({ document }) => {
    const items = moreItems([]);
    const menu = await drawn(document, createElement(ReactMoreMenu, { items }));
    await press(moreButtonOf(menu.container));
    const alone = await drawn(
      document,
      createElement(ReactMoreMenuBlock, { items }),
    );
    assert.equal(
      moreBlockOf(alone.container).outerHTML,
      moreBlockOf(menu.container).outerHTML,
    );
  });
});

test("a click on a line of the menu leaves the menu open", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    await press(moreButtonOf(container));
    await press(moreBlockOf(container).children[1]);
    assert.equal(
      moreButtonOf(container).getAttribute("aria-expanded"),
      "true",
      "a line is no action, so the click closes nothing",
    );
  });
});

test("Escape closes the open menu, and the focus goes back to ⋯", async () => {
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    moreBlockOf(container).children[0].focus();
    await pressKey(document, "Escape");
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(button.getAttribute("aria-expanded"), "false");
    assert.equal(document.activeElement, button, "focus is back on ⋯");
  });
});

test("a click outside the menu closes it: focus stays where the player clicked, and on a bare background it goes to ⋯", async () => {
  // decision: D-285 "The menu „Konto” opens on a click and from the keyboard, and closes on Escape, on a click outside it and on a second click on „Konto”"
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  await withPage(async ({ document }) => {
    const outside = document.createElement("input");
    document.body.append(outside);
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    outside.focus();
    await press(outside);
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(document.activeElement, outside, "focus stays on the field");

    await press(button);
    moreBlockOf(container).children[0].focus();
    await press(document.body);
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(
      document.activeElement,
      button,
      "a bare background takes no focus, so it goes to ⋯",
    );
  });
});

test("a click outside the menu on a place that takes no focus gives the focus to ⋯, and a focusable element outside keeps it", async () => {
  // decision: D-285 "The menu „Konto” opens on a click and from the keyboard, and closes on Escape, on a click outside it and on a second click on „Konto”"
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  await withPage(async ({ document }) => {
    // A browser gives the focus to the screen's container, which the page focuses only by its
    // tabindex of -1, when the player presses the plain text of the screen.
    const screen = document.createElement("div");
    screen.tabIndex = -1;
    const plain = document.createElement("p");
    plain.textContent = "Tekst ekranu";
    screen.append(plain);
    const outsideField = document.createElement("input");
    document.body.append(screen, outsideField);
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    screen.focus();
    await press(plain);
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(
      document.activeElement,
      button,
      "a place that takes no focus gives it back to ⋯",
    );

    await press(button);
    outsideField.focus();
    await press(outsideField);
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(
      document.activeElement,
      outsideField,
      "a focusable element outside keeps the focus",
    );
  });
});

test("a second click on ⋯ closes the menu, and the focus goes to ⋯", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  await withPage(async ({ document }) => {
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    await press(button);
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(button.getAttribute("aria-expanded"), "false");
    assert.equal(document.activeElement, button, "focus is on ⋯");
  });
});

test("a pick of an action that leaves the player on the screen closes the menu, calls its handler once and gives the focus back to ⋯", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  await withPage(async ({ document }) => {
    const picks = [];
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems(picks) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    await press(moreBlockOf(container).children[0]);
    assert.deepEqual(picks, ["restart"], "the handler runs once");
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(document.activeElement, button, "focus is back on ⋯");
  });
});

test("a pick of an action whose result takes the focus closes the menu and leaves the focus where the result put it", async () => {
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  await withPage(async ({ document }) => {
    const picks = [];
    const question = document.createElement("button");
    question.textContent = "Odrzuć";
    document.body.append(question);
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, {
        items: moreItems(picks, () => question.focus()),
      }),
    );
    await press(moreButtonOf(container));
    await press(moreBlockOf(container).children[2]);
    assert.deepEqual(picks, ["end"], "the handler runs once");
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(
      document.activeElement,
      question,
      "the result of Zakończ takes the focus, so ⋯ does not",
    );
  });
});

// Catches an action marked as one whose result takes the focus, whose result this time takes none —
// „Zakończ” while its question stands already, or after halt — and leaves the focus on the body as its
// button goes with the menu.
test("a pick of an action whose result may take the focus, but takes none, gives the focus back to ⋯", async () => {
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  await withPage(async ({ document }) => {
    const picks = [];
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems(picks) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    const end = moreBlockOf(container).children[2];
    end.focus();
    await press(end);
    assert.deepEqual(picks, ["end"], "the handler runs once");
    assert.equal(moreBlockOf(container), null, "the menu closed");
    assert.equal(document.activeElement, button, "focus is back on ⋯");
  });
});

test("the screen closes the open menu from outside, and the menu stays closed until the player opens it again", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  await withPage(async ({ document }) => {
    const picks = [];
    const { container, root } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems(picks) }),
    );
    const button = moreButtonOf(container);
    await press(button);
    await inAct(() =>
      root.render(
        createElement(ReactMoreMenu, { items: moreItems(picks), shut: true }),
      ),
    );
    assert.equal(moreBlockOf(container), null, "the screen shut the menu");
    assert.equal(button.getAttribute("aria-expanded"), "false");
    await inAct(() =>
      root.render(
        createElement(ReactMoreMenu, { items: moreItems(picks), shut: false }),
      ),
    );
    assert.equal(
      moreBlockOf(container),
      null,
      "the menu does not stand open again by itself",
    );
    await press(button);
    assert.notEqual(moreBlockOf(container), null, "a click opens it again");
  });
});

test("a closed menu takes no focus: Escape and a click outside leave focus where it is", async () => {
  // decision: D-285 "The menu „Konto” opens on a click and from the keyboard, and closes on Escape, on a click outside it and on a second click on „Konto”"
  await withPage(async ({ document }) => {
    const field = document.createElement("input");
    document.body.append(field);
    const { container } = await drawn(
      document,
      createElement(ReactMoreMenu, { items: moreItems([]) }),
    );
    field.focus();
    await pressKey(document, "Escape");
    assert.equal(document.activeElement, field, "Escape");
    await press(field);
    assert.equal(document.activeElement, field, "a click outside");
    assert.equal(moreBlockOf(container), null);
  });
});

// Breaks: a sign at an edge that loses its side, its arrow, its bust or its name.
test("a sign at an edge holds the arrow of its side and its icon, hidden from a reader of the screen, is named by its label and says nothing of selection", async () => {
  // decision: D-44 "The screens build from the shared controls as well the sign at an edge of a strip (D-331)"
  // decision: D-331 "At each edge of a strip beyond which the centre of such a circle stands"
  await withPage(async ({ document }) => {
    for (const [side, arrow] of [
      ["left", "←"],
      ["right", "→"],
    ]) {
      const button = drawnElement(
        await drawn(
          document,
          createElement(ReactButton, {
            kind: "edge-sign",
            side,
            icon: "character",
            label: "Przewiń: ktoś tu jest",
            onClick: () => {},
          }),
        ),
      );
      assert.equal(button.className, `button edge-sign ${side}`);
      assert.equal(button.getAttribute("type"), "button");
      assert.equal(button.getAttribute("aria-label"), "Przewiń: ktoś tu jest");
      assert.equal(button.getAttribute("aria-pressed"), null);
      assert.equal(button.textContent, arrow);
      assert.match(
        button.querySelector(".icon-mask").style.getPropertyValue("--icon"),
        /character\.svg/,
      );
    }
  });
});
