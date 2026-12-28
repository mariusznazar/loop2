// The list of programs on the screen Programy (D-165, D-166, D-167, D-169) on jsdom through tests/view/page-document.mjs (D-264): which elements
// the list builds, which program it marks, what its acts hand the page and which name the name rule
// refuses. Real focus order and rendering are the browser check's (D-88), so a focus case here holds
// only what jsdom shows.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { newGame } from "../../dist/browser/sim/game.js";
import { createProgramList } from "../../dist/browser/view/program-list.js";
import { createFolding } from "../../dist/browser/view/program-panel.js";
import { createProgramsEntry } from "../../dist/browser/view/programs-entry.js";

// --- the page ------------------------------------------------------------------------------

const PROGRAM = newGame().programs[0].program;

/** The player's programs: „Program” with number 1 and „Las nocą” with number 3, a gap between. */
const TWO = [
  { id: 1, name: "Program", kind: "map", program: PROGRAM },
  { id: 3, name: "Las nocą", kind: "map", program: PROGRAM },
];
const ONE = [{ id: 1, name: "Program", kind: "map", program: PROGRAM }];

const propsOf = (programs, chosenId = 3) => ({ programs, chosenId });

/** Builds the list in the page's body; `calls` counts what the list handed the page. */
async function mount({ root }, props) {
  const calls = [];
  let list = null;
  await inAct(() => {
    list = createProgramList({
      onCreate: () => {
        calls.push(["create"]);
      },
      onCopy: (programId) => {
        calls.push(["copy", programId]);
      },
      onRename: (programId, name) => {
        calls.push(["rename", programId, name]);
      },
      onDelete: (programId) => {
        calls.push(["delete", programId]);
      },
      props,
    });
    root.append(list.element);
  });
  return { list, calls };
}

const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
const links = (root) => [...root.querySelectorAll(".program-list-item")];
const nameField = (root) => root.querySelector(".input-field input");

// --- the list ------------------------------------------------------------------------------

test("each program is a link to its own number's address, in the list's order", async () => {
  // decision: D-166 "The screen Programy holds on the left the list of the player's programs and on the right the program editor with the program picked there"
  await withPage(async (page) => {
    await mount(page, propsOf(TWO));
    assert.deepEqual(
      links(page.root).map((link) => [
        link.textContent,
        link.getAttribute("href"),
      ]),
      [
        ["Program", "#/programy/1"],
        ["Las nocą", "#/programy/3"],
      ],
    );
  });
});

test("only the chosen program is marked with aria-current, and none is marked without one", async () => {
  await withPage(async (page) => {
    const { list } = await mount(page, propsOf(TWO, 3));
    assert.deepEqual(
      links(page.root).map((link) => link.getAttribute("aria-current")),
      [null, "page"],
    );
    await inAct(() => list.update(propsOf(TWO, null)));
    assert.deepEqual(
      links(page.root).map((link) => link.getAttribute("aria-current")),
      [null, null],
    );
  });
});

test("Usuń is inactive while the list holds one program and active beside two (D-167)", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell"
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too, and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons"
  // decision: D-167 "The last map program stays on the list, „Usuń” leaving it in place"
  await withPage(async (page) => {
    await mount(page, propsOf(ONE, 1));
    const remove = buttonNamed(page.root, "Usuń");
    assert.ok(remove, "Usuń stands beside the one program");
    assert.equal(remove.disabled, true);
  });
  await withPage(async (page) => {
    await mount(page, propsOf(TWO, 3));
    const remove = buttonNamed(page.root, "Usuń");
    assert.ok(remove, "Usuń stands beside two programs");
    assert.equal(remove.disabled, false);
    assert.equal(remove.className, "button destructive");
  });
});

test("Usuń hands the chosen program's number to the page, and Nowy program hands it the act", async () => {
  // decision: D-167 "The list of programs offers „Nowy program”, right after it „Nowy program obozowy” once the player has discovered an action of a camp program (D-992), „Kopiuj”, „Zmień nazwę” and „Usuń”, and a new map program holds one empty rule group named „Grupa 1”, whose condition is „Zawsze”."
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Usuń"));
    await press(buttonNamed(page.root, "Nowy program"));
    assert.deepEqual(calls, [["delete", 3], ["create"]]);
  });
});

// Catches „Kopiuj” standing elsewhere than after „Nowy program” and before „Zmień nazwę”, drawn other than
// as a plain button, handing the page another program than the chosen one or nothing, and acting where no
// program is chosen.
test("„Kopiuj” stands between „Nowy program” and „Zmień nazwę” as a plain button, hands the chosen program's number to the page, and is inactive with none chosen", async () => {
  // decision: D-167 "The list of programs offers „Nowy program”, right after it „Nowy program obozowy” once the player has discovered an action of a camp program (D-992), „Kopiuj”, „Zmień nazwę” and „Usuń”"
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    const copy = buttonNamed(page.root, "Kopiuj");
    assert.deepEqual(
      [...copy.parentElement.querySelectorAll("button")].map(
        (each) => each.textContent,
      ),
      ["Nowy program", "Kopiuj", "Zmień nazwę", "Usuń"],
    );
    assert.equal(copy.className, "button");
    assert.equal(copy.disabled, false);
    await press(copy);
    assert.deepEqual(calls, [["copy", 3]]);
  });
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, null));
    const copy = buttonNamed(page.root, "Kopiuj");
    assert.equal(copy.disabled, true);
    await press(copy);
    assert.deepEqual(calls, []);
  });
});

// Catches a list of a privileged account that still draws the pull's button or its line beside the
// acts: the list takes no pull any more (D-544), and the saved game's controls stand alone (D-402).
test("the list of an account with the previous-save privilege has no pull button and no line, and keeps the reset control", async () => {
  await withPage(async (page) => {
    await mount(page, {
      ...propsOf(TWO, 3),
      reset: {
        control: "rest",
        windowOpen: false,
        copyUnsaved: false,
        line: null,
      },
    });
    assert.deepEqual(
      [...page.root.querySelectorAll("button")].map((each) => each.textContent),
      ["Nowy program", "Kopiuj", "Zmień nazwę", "Usuń", "Zacznij od nowa"],
    );
    assert.equal(page.root.querySelector(".form-note"), null);
    assert.equal(page.root.querySelector(".form-warning"), null);
  });
});

// --- the areas of the screen Programy ---------------------------------------------------------

/**
 * The last value the plain rules of the stylesheet in the page declare for `element` under
 * `property`, or null where none does: jsdom drops a declaration that holds `var()` from its
 * computed style where it stands in a shorthand. Of two rules that match, the later one wins here;
 * blocks of `@media` are left out, as jsdom leaves them out.
 */
function lastDeclared(document, element, property) {
  let last = null;
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    last = rule.style.getPropertyValue(property) || last;
  }
  return last;
}

// Catches an area left as a plain block, an area without the spacing of a dense place, a gap between
// the cards that stays the gap of a screen, a padding that a rule of an area takes back from the
// card's, and a card standing inside another.
test("the list of programs and the program panel stand as cards of a dense place, set apart by the gap of the cards, with no card inside another", async () => {
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const state = newGame();
    const entry = createProgramsEntry({
      store: { get: () => state, act: () => {}, halted: () => false },
      acts: {},
      folding: createFolding(),
      client: {},
      onSignedOut: () => {},
    });
    let instance = null;
    await inAct(() => {
      instance = entry.build({
        current: () => ({ kind: "programs" }),
        show: () => {},
        focusShown: () => {},
        focusIfLost: () => {},
      });
      page.root.append(instance.element);
      instance.drawResult([]);
      instance.placed({ kind: "programs" });
    });

    const areas = [...instance.element.children];
    assert.deepEqual(
      areas.map((area) => [
        area.querySelector(".program-list-items") !== null,
        area.classList.contains("program-panel"),
      ]),
      [
        [true, false],
        [false, true],
      ],
      "precondition: the list, then the program panel",
    );
    assert.deepEqual(
      areas.map((area) => area.classList.contains("card")),
      [true, true],
    );
    assert.deepEqual(
      areas.map((area) => area.closest(".dense-place") !== null),
      [true, true],
    );
    assert.ok(
      instance.element.classList.contains("card-stack"),
      "a box of cards",
    );
    assert.match(
      lastDeclared(page.document, instance.element, "gap"),
      /var\(--dense-card-gap/,
    );
    for (const area of areas)
      assert.match(
        lastDeclared(page.document, area, "padding"),
        /var\(--dense-card-padding/,
      );
    assert.equal(
      [...instance.element.querySelectorAll(".card .card")].length,
      0,
      "no card inside another",
    );
    await inAct(() => instance.dispose());
  });
});

// --- the name field ------------------------------------------------------------------------

test("Zmień nazwę opens the field with the chosen program's name, and a second press closes it", async () => {
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    assert.equal(nameField(page.root), null);
    await press(buttonNamed(page.root, "Zmień nazwę"));
    assert.equal(nameField(page.root).value, "Las nocą");
    assert.equal(page.document.activeElement, nameField(page.root));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    assert.equal(nameField(page.root), null);
    assert.deepEqual(calls, []);
  });
});

test("Zapisz hands a name the name rule takes to the page and closes the field", async () => {
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    await typeInto(nameField(page.root), "Las zimą");
    await press(buttonNamed(page.root, "Zapisz"));
    assert.deepEqual(calls, [["rename", 3, "Las zimą"]]);
    assert.equal(nameField(page.root), null);
  });
});

// Catches the button that sends the name field drawn as a plain button: the field stands in no `form`
// element, so „Zapisz” takes the main kind of the shared button, and it is the one main button there.
test("Zapisz of the name field is the main button of its form", async () => {
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and „Wejdź →” in the bar pinned to the bottom of the screen in the phone layout, and „Pauza” or „Wznów” in the header of a map run —, at the one main action of a part with a task of its own, such as „Gotowe” of the editing of a rule, „Zapisz w programie” of the unsaved changes of a copy and the button that leads on in a step or a window of the tutorial, and at the button that sends a form, one to a form."
  await withPage(async (page) => {
    await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    const form = page.root.querySelector(".program-name");
    const save = buttonNamed(form, "Zapisz");
    assert.equal(save.className, "button main");
    assert.equal(save.getAttribute("type"), "button");
    assert.equal(form.querySelectorAll(".button.main").length, 1);
    assert.equal(
      buttonNamed(page.root, "Zmień nazwę").className,
      "button",
      "the action that opens the field stays plain",
    );
  });
});

/** Sends a key to `target` inside act, as the keyboard does. */
function key(target, name) {
  const { KeyboardEvent } = target.ownerDocument.defaultView;
  return inAct(() =>
    target.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: name,
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
}

// Catches a player who types a name and presses Enter and sees nothing happen: the key must do what
// „Zapisz” does, and where the name rule refuses the name, refuse it as „Zapisz” does.
test("Enter in the name field hands the name to the page as Zapisz does, and hands nothing on for a name the rule refuses", async () => {
  // decision: D-169 "In the name field of a program, on Programy and on the screen of a map run, Enter saves the name as „Zapisz” does, and a name the rule refuses is refused by Enter as by „Zapisz”."
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    await typeInto(nameField(page.root), "program");
    await key(nameField(page.root), "Enter");
    assert.deepEqual(calls, [], "a name another program bears is refused");
    assert.notEqual(nameField(page.root), null);
    await typeInto(nameField(page.root), "   ");
    await key(nameField(page.root), "Enter");
    assert.deepEqual(calls, [], "an empty name is refused");
    await typeInto(nameField(page.root), "Las zimą");
    await key(nameField(page.root), "Enter");
    assert.deepEqual(calls, [["rename", 3, "Las zimą"]]);
    assert.equal(nameField(page.root), null);
    assert.equal(
      page.document.activeElement,
      buttonNamed(page.root, "Zmień nazwę"),
    );
  });
});

test("a chosen program keeps its own name, letter case changed, without a refusal", async () => {
  // decision: D-169 "A program's name is the typed text trimmed of the white space at its start and end, and it is not empty; the game takes no name another program bears, comparing names regardless of letter case, and sets no limit to a name's length"
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    await typeInto(nameField(page.root), "las nocą");
    assert.equal(
      page.root.querySelector(".input-field-message").textContent,
      "",
    );
    await press(buttonNamed(page.root, "Zapisz"));
    assert.deepEqual(calls, [["rename", 3, "las nocą"]]);
  });
});

test("a name another program bears is refused in the field, and Zapisz hands nothing on", async () => {
  // decision: D-169 "A program's name is the typed text trimmed of the white space at its start and end, and it is not empty; the game takes no name another program bears, comparing names regardless of letter case, and sets no limit to a name's length"
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    await typeInto(nameField(page.root), "program");
    assert.equal(
      page.root.querySelector(".input-field-message").textContent,
      "Program o tej nazwie już istnieje.",
    );
    assert.equal(nameField(page.root).getAttribute("aria-invalid"), "true");
    await press(buttonNamed(page.root, "Zapisz"));
    assert.deepEqual(calls, []);
    assert.notEqual(nameField(page.root), null);
  });
});

test("an empty name is refused in the field with its own message", async () => {
  // decision: D-169 "A program's name is the typed text trimmed of the white space at its start and end, and it is not empty; the game takes no name another program bears, comparing names regardless of letter case, and sets no limit to a name's length"
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    await typeInto(nameField(page.root), "   ");
    assert.equal(
      page.root.querySelector(".input-field-message").textContent,
      "Wpisz nazwę programu.",
    );
    await press(buttonNamed(page.root, "Zapisz"));
    assert.deepEqual(calls, []);
  });
});

test("the name field leaves when another program is chosen, and nothing is handed on", async () => {
  await withPage(async (page) => {
    const { list, calls } = await mount(page, propsOf(TWO, 3));
    await press(buttonNamed(page.root, "Zmień nazwę"));
    await typeInto(nameField(page.root), "Inna");
    await inAct(() => list.update(propsOf(TWO, 1)));
    assert.equal(nameField(page.root), null);
    assert.deepEqual(calls, []);
  });
});
