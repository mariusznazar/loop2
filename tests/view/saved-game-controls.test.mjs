// The controls of the saved game on the screen Programy (D-402): „Zacznij od nowa”, the window it
// opens and the sentence of a failed reset, as the list of programs draws them on jsdom through
// tests/view/page-document.mjs (D-264). Real focus order is the browser check's (D-88), so a focus
// case here holds only what jsdom shows.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { createProgramList } from "../../dist/browser/view/program-list.js";

const PROGRAM = newGame().programs[0].program;

/** The player's programs: „Program” with number 1 and „Las nocą” with number 3, a gap between. */
const TWO = [
  { id: 1, name: "Program", kind: "map", program: PROGRAM },
  { id: 3, name: "Las nocą", kind: "map", program: PROGRAM },
];

const propsOf = (programs, chosenId = 3) => ({ programs, chosenId });

/** Builds the list in the page's body; `calls` counts what the controls handed the page. */
async function mount({ root }, props) {
  const calls = [];
  let list = null;
  await inAct(() => {
    list = createProgramList({
      savedGame: {
        onResetAsk: () => {
          calls.push(["reset-ask"]);
        },
        onResetConfirm: (scope) => {
          calls.push(["reset-confirm", scope]);
        },
        onResetWithdraw: () => {
          calls.push(["reset-withdraw"]);
        },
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

/** The window „Zacznij od nowa”, which the list draws while it is open. */
const windowOf = (root) => root.querySelector(".start-anew");

/** The checkbox of a field of the window, found by its visible text. */
function fieldNamed(root, label) {
  const row = [...windowOf(root).querySelectorAll("label")].find(
    (element) => element.textContent === label,
  );
  return row.querySelector("input");
}

const RESET_TEXT = "Zacznij od nowa";
const WITHDRAW_TEXT = "Wróć";
const RESET_AT_REST = {
  control: "rest",
  windowOpen: false,
  copyUnsaved: false,
  line: null,
};
const RESET_FAILED = "Nie udało się zacząć gry od nowa. Gra zostaje bez zmian.";
const resetLine = (root) =>
  root.querySelector(".program-actions .form-warning");

// Catches the control drawn on an account the page gives no reset (no privilege, or no callback):
// the page then leaves `reset` out or null, and the list must draw nothing of the control.
test("without a reset state the list has no reset control and no window (D-402)", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”"
  // decision: D-402 "The click that opens the window changes nothing, with no field ticked the window cannot be confirmed, and an account without the privilege has no such control."
  for (const reset of [undefined, null]) {
    await withPage(async (page) => {
      await mount(page, { ...propsOf(TWO, 3), reset });
      assert.equal(buttonNamed(page.root, RESET_TEXT), undefined);
      assert.equal(windowOf(page.root), null);
    });
  }
});

// Catches a control that is not a destructive button (D-44: its text in `danger` at rest), one that
// sits in another place than the list's actions, and a press that does more than opening the window.
test("at rest the reset is an enabled destructive button among the list's acts, and a press only opens the window", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window"
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too"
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
    assert.equal(windowOf(page.root), null);
    await press(button);
    assert.deepEqual(calls, [["reset-ask"]]);
  });
});

// Catches a window whose confirm stands enabled with nothing ticked, a window that hands the page a
// scope other than the ticked fields, and a withdraw that hands the page an act.
test("opened, the window cannot confirm with nothing ticked, and a ticked scope reaches the page once", async () => {
  // decision: D-402 "The click that opens the window changes nothing, with no field ticked the window cannot be confirmed"
  await withPage(async (page) => {
    const { calls, list } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: { ...RESET_AT_REST, windowOpen: true },
    });
    assert.ok(windowOf(page.root), "the window stands");
    assert.equal(
      buttonNamed(page.root, RESET_TEXT).disabled,
      false,
      "the control stays at rest while the window is open",
    );
    assert.equal(buttonNamed(windowOf(page.root), RESET_TEXT).disabled, true);
    await inAct(() => fieldNamed(page.root, "Mapy").click());
    await inAct(() => fieldNamed(page.root, "Skrzynka").click());
    assert.equal(
      buttonNamed(windowOf(page.root), RESET_TEXT).disabled,
      false,
      "a ticked field makes the confirm pressable",
    );
    await press(buttonNamed(windowOf(page.root), RESET_TEXT));
    assert.deepEqual(calls, [
      [
        "reset-confirm",
        {
          characters: false,
          chest: true,
          maps: true,
          discoveries: false,
          programs: false,
        },
      ],
    ]);
    await inAct(() => list.dispose());
  });
});

// Catches a window that stays open after „Wróć”, and a withdraw that hands the page anything.
test("„Wróć” of the window hands the page one withdraw and nothing else", async () => {
  // decision: D-402 "The click that opens the window changes nothing"
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: { ...RESET_AT_REST, windowOpen: true },
    });
    await press(buttonNamed(windowOf(page.root), WITHDRAW_TEXT));
    assert.deepEqual(calls, [["reset-withdraw"]]);
  });
});

// Catches a waiting control that stays pressable or asks again, and a window that stays open while
// the page waits for the server.
test("while the reset waits the control is disabled, a press hands nothing, and no window stands", async () => {
  // decision: D-402 "After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled"
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: {
        control: "waiting",
        windowOpen: false,
        copyUnsaved: false,
        line: null,
      },
    });
    const button = buttonNamed(page.root, RESET_TEXT);
    assert.ok(button, "the control stands while it waits");
    assert.equal(button.disabled, true);
    assert.equal(windowOf(page.root), null);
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
      reset: { ...RESET_AT_REST, line: RESET_FAILED },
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

// jsdom keeps focus on a disabled button; the controls put it back on the reset control once the
// answer has come, and the window takes the focus when it opens and the control gets it back when
// the window closes (styleguide, States of shared controls). Real focus order is the browser check's
// (D-88).
test("the focus goes into the window when it opens, back to the reset control on withdraw, and after the wait", async () => {
  await withPage(async (page) => {
    const { list } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
    });
    await press(buttonNamed(page.root, RESET_TEXT));
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: { ...RESET_AT_REST, windowOpen: true },
      }),
    );
    assert.equal(page.document.activeElement, windowOf(page.root));
    await press(buttonNamed(windowOf(page.root), WITHDRAW_TEXT));
    await inAct(() =>
      list.update({ ...propsOf(TWO, 3), reset: RESET_AT_REST }),
    );
    assert.equal(
      page.document.activeElement,
      buttonNamed(page.root, RESET_TEXT),
    );
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: { ...RESET_AT_REST, windowOpen: true },
      }),
    );
    await inAct(() => fieldNamed(page.root, "Programy").click());
    await press(buttonNamed(windowOf(page.root), RESET_TEXT));
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: {
          control: "waiting",
          windowOpen: false,
          copyUnsaved: false,
          line: null,
        },
      }),
    );
    await inAct(() =>
      list.update({
        ...propsOf(TWO, 3),
        reset: { ...RESET_AT_REST, line: RESET_FAILED },
      }),
    );
    assert.equal(
      page.document.activeElement,
      buttonNamed(page.root, RESET_TEXT),
    );
  });
});
