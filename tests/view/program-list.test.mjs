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
  { id: 1, name: "Program", program: PROGRAM },
  { id: 3, name: "Las nocą", program: PROGRAM },
];
const ONE = [{ id: 1, name: "Program", program: PROGRAM }];

/** The pull of the previous save as the page gives it: no button and no line. */
const NO_PULL = { control: "away", line: null };

const propsOf = (programs, chosenId = 3, pull = NO_PULL) => ({
  programs,
  chosenId,
  pull,
});

/** Builds the list in the page's body; `calls` counts what the list handed the page. */
async function mount({ root }, props) {
  const calls = [];
  let list = null;
  await inAct(() => {
    list = createProgramList({
      onPull: () => {
        calls.push(["pull"]);
      },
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
      onResetAsk: () => {
        calls.push(["reset-ask"]);
      },
      onResetConfirm: () => {
        calls.push(["reset-confirm"]);
      },
      onResetWithdraw: () => {
        calls.push(["reset-withdraw"]);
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
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od zera” (D-402), and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons"
  // decision: D-167 "A program left alone on the list stays there, „Usuń” leaving it in place"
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
  // decision: D-167 "The list of programs offers „Nowy program”, „Kopiuj”, „Zmień nazwę” and „Usuń” and, to an account with the previous-save privilege while its previous save exists, „Wciągnij programy z poprzedniego zapisu” (D-401), and a new program holds one empty rule group named „Program”, whose condition is „Zawsze”"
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
  // decision: D-167 "The list of programs offers „Nowy program”, „Kopiuj”, „Zmień nazwę” and „Usuń”"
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

// --- the pull of the previous save (D-401, D-167) ---------------------------------------------

const PULL_TEXT = "Wciągnij programy z poprzedniego zapisu";
const pullButton = (root) => buttonNamed(root, PULL_TEXT);
const sentences = (root) => [
  ...root.querySelectorAll(
    ".program-actions .form-note, .program-actions .form-warning",
  ),
];

// Catches the button standing where the page gives none (an account without the privilege, or with
// no previous save), and a line standing only with a button.
test("with the pull away the list has no pull button and no line", async () => {
  // decision: D-167 "The list of programs offers „Nowy program”, „Kopiuj”, „Zmień nazwę” and „Usuń” and, to an account with the previous-save privilege while its previous save exists, „Wciągnij programy z poprzedniego zapisu” (D-401), and a new program holds one empty rule group named „Program”, whose condition is „Zawsze”"
  await withPage(async (page) => {
    await mount(page, propsOf(TWO, 3, { control: "away", line: null }));
    assert.equal(pullButton(page.root), undefined);
    assert.equal(sentences(page.root).length, 0);
  });
});

// Catches the button drawn destructive, main or disabled at rest, and a press that hands the page
// nothing or a second act.
test("at rest the pull is a plain enabled button, among the list's acts, and a press hands the page the pull", async () => {
  // decision: D-167 "The list of programs offers „Nowy program”, „Kopiuj”, „Zmień nazwę” and „Usuń” and, to an account with the previous-save privilege while its previous save exists, „Wciągnij programy z poprzedniego zapisu” (D-401), and a new program holds one empty rule group named „Program”, whose condition is „Zawsze”"
  await withPage(async (page) => {
    const { calls } = await mount(
      page,
      propsOf(TWO, 3, { control: "rest", line: null }),
    );
    const button = pullButton(page.root);
    assert.ok(button, "the pull stands at rest");
    assert.equal(button.className, "button");
    assert.equal(button.disabled, false);
    assert.equal(button.getAttribute("aria-busy"), null);
    assert.equal(button.parentElement.className, "program-actions");
    assert.deepEqual(
      [...button.parentElement.querySelectorAll("button")].map(
        (each) => each.textContent,
      ),
      ["Nowy program", "Kopiuj", "Zmień nazwę", "Usuń", PULL_TEXT],
    );
    await press(button);
    assert.deepEqual(calls, [["pull"]]);
  });
});

// Catches a waiting button that stays pressable, keeps its resting text or hands the page a second pull.
test("while the pull waits the button reads „Wciąganie…”, is disabled and busy, and a press hands nothing", async () => {
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`, „Zacznij od zera” while its reset waits for the server among them; the button that sends a form then reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło” — and that form's fields are disabled, and the button „Wyślij ponownie” then reads „Wysyłanie…”, as the button „Wciągnij programy z poprzedniego zapisu” reads „Wciąganie…” while its pull waits"
  await withPage(async (page) => {
    const { calls } = await mount(
      page,
      propsOf(TWO, 3, { control: "waiting", line: null }),
    );
    const button = [...page.root.querySelectorAll("button")].find(
      (each) => each.textContent === "Wciąganie…",
    );
    assert.ok(button, "the waiting button stands");
    assert.equal(button.disabled, true);
    assert.equal(button.getAttribute("aria-busy"), "true");
    assert.equal(pullButton(page.root), undefined);
    await press(button);
    assert.deepEqual(calls, []);
  });
});

// Catches a result drawn in `warning`, or a failure drawn as a result (D-39): the roles of the two
// kinds of line, which the shared sentences carry in their classes.
test("a result line stands next to the control as a note and a failure as a warning, each with its text", async () => {
  await withPage(async (page) => {
    const { list } = await mount(
      page,
      propsOf(TWO, 3, {
        control: "rest",
        line: { role: "text", text: "Wciągnięto 2 programy." },
      }),
    );
    const [note] = sentences(page.root);
    assert.equal(note.className, "form-note");
    assert.equal(note.textContent, "Wciągnięto 2 programy.");
    assert.equal(note.previousElementSibling, pullButton(page.root));
    await inAct(() =>
      list.update(
        propsOf(TWO, 3, {
          control: "rest",
          line: { role: "warning", text: "Nie udało się." },
        }),
      ),
    );
    const [warning] = sentences(page.root);
    assert.equal(sentences(page.root).length, 1);
    assert.equal(warning.className, "form-warning");
    assert.equal(warning.getAttribute("role"), "alert");
    assert.equal(warning.textContent, "Nie udało się.");
  });
});

// Catches a line that needs the button: a sentence of „no previous save” stands where the button went.
test("a line stands also where the control is away", async () => {
  await withPage(async (page) => {
    await mount(
      page,
      propsOf(TWO, 3, {
        control: "away",
        line: { role: "text", text: "Nie ma już poprzedniego zapisu." },
      }),
    );
    assert.equal(pullButton(page.root), undefined);
    assert.equal(sentences(page.root).length, 1);
  });
});

// Catches a text of the document drawn as markup: the line is a text node (D-401).
test("a line's text is shown as text, never as markup", async () => {
  await withPage(async (page) => {
    const hostile = '<img src="x"><b>Las</b>';
    await mount(
      page,
      propsOf(TWO, 3, {
        control: "rest",
        line: { role: "text", text: hostile },
      }),
    );
    assert.equal(page.root.querySelector(".program-actions img"), null);
    assert.equal(page.root.querySelector(".program-actions b"), null);
    assert.equal(sentences(page.root)[0].textContent, hostile);
  });
});

// jsdom keeps focus on a disabled button until the page's observer moves it; the list puts it back
// on the control the player started from once the answer has come (styleguide, States of shared
// controls). Real focus order is the browser check's (D-88).
test("after the wait the focus returns to the pull button", async () => {
  await withPage(async (page) => {
    const { list } = await mount(
      page,
      propsOf(TWO, 3, { control: "rest", line: null }),
    );
    await press(pullButton(page.root));
    pullButton(page.root).focus();
    await inAct(() =>
      list.update(propsOf(TWO, 3, { control: "waiting", line: null })),
    );
    await inAct(() =>
      list.update(propsOf(TWO, 3, { control: "rest", line: null })),
    );
    assert.equal(page.document.activeElement, pullButton(page.root));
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
      previousSaveAllowed: false,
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
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — „Wybierz mapę →” on the screen Postać, a link to the catalog of maps (D-447), and „Pauza” or „Wznów” in the header of a map run — and at the one main action of a part with a task of its own: „Zapisz w programie” of the unsaved changes of a copy, and the button that sends a form, one to a form."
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

// --- the reset of the game (D-402, D-44) ----------------------------------------------------

const RESET_TEXT = "Zacznij od zera";
const RESET_CONFIRM_TEXT = "Tak, zacznij od zera";
const WITHDRAW_TEXT = "Wróć";
const RESET_AT_REST = { control: "rest", confirming: false, line: null };
const RESET_FAILED = "Nie udało się zacząć gry od zera. Gra zostaje bez zmian.";
const confirmation = (root) => root.querySelector(".program-reset-confirm");
const resetLine = (root) =>
  root.querySelector(".program-actions .form-warning");

// Catches the control drawn on an account the page gives no reset (no privilege, or no callback):
// the page then leaves `reset` out or null, and the list must draw nothing of the control.
test("without a reset state the list has no reset control and no confirmation (D-402)", async () => {
  // decision: D-402 "An account with the previous-save privilege has in the game the control „Zacznij od zera”, which opens a confirmation saying that the present game goes to the place of the previous save, that a previous save already there is replaced and its programs can no longer be pulled, and that the game starts from zero; the click that opens the confirmation changes nothing, and an account without the privilege has no such control"
  for (const reset of [undefined, null]) {
    await withPage(async (page) => {
      await mount(page, { ...propsOf(TWO, 3), reset });
      assert.equal(buttonNamed(page.root, RESET_TEXT), undefined);
      assert.equal(confirmation(page.root), null);
    });
  }
});

// Catches a control that is not a destructive button (D-44: its text in `danger` at rest), one that
// sits in another place than beside the pull, and a press that does more than asking for the
// confirmation.
test("at rest the reset is an enabled destructive button beside the pull, and a press only asks for the confirmation", async () => {
  // decision: D-402 "An account with the previous-save privilege has in the game the control „Zacznij od zera”, which opens a confirmation saying that the present game goes to the place of the previous save, that a previous save already there is replaced and its programs can no longer be pulled, and that the game starts from zero; the click that opens the confirmation changes nothing"
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od zera” (D-402), and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons"
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
    });
    const button = buttonNamed(page.root, RESET_TEXT);
    assert.ok(button, "the reset control stands");
    assert.equal(button.className, "button destructive");
    assert.equal(button.disabled, false);
    assert.equal(button.parentElement.className, "program-actions");
    assert.deepEqual(
      [...button.parentElement.querySelectorAll("button")].map(
        (each) => each.textContent,
      ),
      ["Nowy program", "Kopiuj", "Zmień nazwę", "Usuń", RESET_TEXT],
    );
    assert.equal(confirmation(page.root), null);
    await press(button);
    assert.deepEqual(calls, [["reset-ask"]]);
  });
});

// Catches a confirmation that says nothing of the replacement of an earlier previous save, one whose
// two buttons are not the confirm (destructive) and the withdraw (plain), and a press of either
// that hands the page the wrong act or hands it twice.
test("opened, the confirmation names what the reset does, and its two answers hand the page one act each", async () => {
  // decision: D-402 "An account with the previous-save privilege has in the game the control „Zacznij od zera”, which opens a confirmation saying that the present game goes to the place of the previous save, that a previous save already there is replaced and its programs can no longer be pulled, and that the game starts from zero"
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: { control: "rest", confirming: true, line: null },
    });
    const block = confirmation(page.root);
    assert.ok(block, "the confirmation stands");
    const sentence = block.querySelector(".program-reset-text").textContent;
    assert.match(sentence, /poprzedniego zapisu/);
    assert.match(sentence, /zastąp/);
    assert.match(sentence, /zera/);
    const confirm = buttonNamed(page.root, RESET_CONFIRM_TEXT);
    const withdraw = buttonNamed(page.root, WITHDRAW_TEXT);
    assert.equal(confirm.className, "button destructive");
    assert.equal(withdraw.className, "button");
    await press(withdraw);
    await press(confirm);
    assert.deepEqual(calls, [["reset-withdraw"], ["reset-confirm"]]);
  });
});

// Catches a waiting control that stays pressable or asks again, and a confirmation that stays open
// while the page waits for the server.
test("while the reset waits the control is disabled, a press hands nothing, and no confirmation stands", async () => {
  // decision: D-402 "After the confirmation the page sends no save of its own and sends `POST /api/saved-game-reset`, holding while it waits the outcomes of the old game's saver, which it acts on only if the reset fails, with the control disabled"
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: { control: "waiting", confirming: false, line: null },
    });
    const button = buttonNamed(page.root, RESET_TEXT);
    assert.ok(button, "the control stands while it waits");
    assert.equal(button.disabled, true);
    assert.equal(confirmation(page.root), null);
    await press(button);
    assert.deepEqual(calls, []);
  });
});

// Catches a failed reset drawn as a result or without its sentence, and a sentence that stands
// anywhere but beside the control it answers (D-39: a refusal in `warning`).
test("a failed reset stands beside its control as a warning with its text, and the control is at rest", async () => {
  await withPage(async (page) => {
    await mount(page, {
      ...propsOf(TWO, 3),
      reset: { control: "rest", confirming: false, line: RESET_FAILED },
    });
    const line = resetLine(page.root);
    assert.ok(line, "the sentence of the failure stands");
    assert.equal(line.getAttribute("role"), "alert");
    assert.equal(line.textContent, RESET_FAILED);
    assert.equal(
      line.previousElementSibling,
      buttonNamed(page.root, RESET_TEXT),
    );
    assert.equal(buttonNamed(page.root, RESET_TEXT).disabled, false);
  });
});

// jsdom keeps focus on a disabled button; the list puts it back on the reset control once the answer
// has come, and the confirmation takes the focus on withdraw when it opens (styleguide, States of
// shared controls). Real focus order is the browser check's (D-88).
test("the focus goes to withdraw when the confirmation opens, and back to the reset control after the wait", async () => {
  await withPage(async (page) => {
    const { list } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
    });
    await press(buttonNamed(page.root, RESET_TEXT));
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: { control: "rest", confirming: true, line: null },
      }),
    );
    assert.equal(
      page.document.activeElement,
      buttonNamed(page.root, WITHDRAW_TEXT),
    );
    await press(buttonNamed(page.root, RESET_CONFIRM_TEXT));
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: { control: "waiting", confirming: false, line: null },
      }),
    );
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: { control: "rest", confirming: false, line: RESET_FAILED },
      }),
    );
    assert.equal(
      page.document.activeElement,
      buttonNamed(page.root, RESET_TEXT),
    );
  });
});
