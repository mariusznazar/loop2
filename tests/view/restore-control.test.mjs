// The restore control of the screen Programy (D-544): „Przywróć poprzedni zapis” beside „Zacznij od
// nowa”, its question and the sentence of a failed restore, as the list of programs draws them on
// jsdom through tests/view/page-document.mjs (D-264). Real focus order is the browser check's (D-88),
// so a focus case here holds only what jsdom shows.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { createProgramList } from "../../dist/browser/view/program-list.js";
import { createProgramRestore } from "../../dist/browser/view/programs-restore.js";
import { createProgramReset } from "../../dist/browser/view/programs-reset.js";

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
        onRestoreAsk: () => {
          calls.push(["restore-ask"]);
        },
        onRestoreConfirm: () => {
          calls.push(["restore-confirm"]);
        },
        onRestoreWithdraw: () => {
          calls.push(["restore-withdraw"]);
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

const RESET_TEXT = "Zacznij od nowa";
const RESTORE_TEXT = "Przywróć poprzedni zapis";
const CONFIRM_TEXT = "Przywróć";
const WITHDRAW_TEXT = "Wróć";
const QUESTION =
  "Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.";
const FAILED = "Poprzedniego zapisu nie ma.";

const RESET_AT_REST = {
  control: "rest",
  windowOpen: false,
  copyUnsaved: false,
  line: null,
};
const RESTORE_AT_REST = { control: "rest", questionOpen: false, line: null };

/** The sentence of a failed restore, which the page's control shows beside its button. */
const restoreLine = (root) =>
  root.querySelector(".program-actions .form-warning");
/** The question of the restore, which the list draws while it stands open. */
const questionOf = (root) => root.querySelector(".restore-question");

// Catches a control drawn on an account the page gives no restore (no privilege, or no state): the
// page then leaves `restore` out or null, and the list must draw nothing of it.
test("without a restore state the list has no restore control and no question (D-544)", async () => {
  // decision: D-544 "„Przywróć poprzedni zapis” on the screen Programy, which stands always for an account with the previous-save privilege (D-400) and for no other"
  for (const restore of [undefined, null]) {
    await withPage(async (page) => {
      await mount(page, { ...propsOf(TWO, 3), reset: RESET_AT_REST, restore });
      assert.equal(buttonNamed(page.root, RESTORE_TEXT), undefined);
      assert.equal(questionOf(page.root), null);
      assert.ok(
        buttonNamed(page.root, RESET_TEXT),
        "the reset control stands alone",
      );
    });
  }
});

// Catches a press that sends anything before the confirmation, a control that is not an ordinary
// button beside the reset, and a control that is not among the list's acts.
test("at rest the restore is an enabled button among the list's acts, and a press only asks", async () => {
  // decision: D-544 "It asks first „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.”, and nothing is sent before the player confirms."
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
      restore: RESTORE_AT_REST,
    });
    const button = buttonNamed(page.root, RESTORE_TEXT);
    assert.ok(button, "the restore control stands");
    assert.equal(button.disabled, false);
    assert.equal(button.parentElement.className, "program-actions");
    assert.deepEqual(
      [...button.parentElement.querySelectorAll("button")].map(
        (each) => each.textContent,
      ),
      [
        "Nowy program",
        "Kopiuj",
        "Zmień nazwę",
        "Usuń",
        RESET_TEXT,
        RESTORE_TEXT,
      ],
    );
    assert.equal(questionOf(page.root), null);
    await press(button);
    assert.deepEqual(calls, [["restore-ask"]]);
  });
});

// Catches a question that shows other words than the task's, and a confirm or a withdraw that hands
// the page anything but its one act.
test("the question says what the swap does, and its confirm and withdraw hand the page one act each", async () => {
  // decision: D-544 "It asks first „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.”"
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
      restore: { ...RESTORE_AT_REST, questionOpen: true },
    });
    const question = questionOf(page.root);
    assert.ok(question, "the question stands");
    assert.equal(question.querySelector("p").textContent, QUESTION);
    await press(buttonNamed(question, WITHDRAW_TEXT));
    await press(buttonNamed(questionOf(page.root), CONFIRM_TEXT));
    assert.deepEqual(calls, [["restore-withdraw"], ["restore-confirm"]]);
  });
});

// Catches a control that stays pressable while the restore waits, and a press that hands the page
// something while it waits. The entry gives the reset's view `waiting` while the restore waits, so
// the list draws both disabled (D-514); the list itself draws what it is given.
test("while the restore waits both controls are disabled under their own names, and a press hands nothing", async () => {
  // decision: D-514 "„Zacznij od nowa” (D-402) and „Przywróć poprzedni zapis” (D-544) keep their names while they wait, disabled, and while one of them waits the other cannot be pressed."
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: { ...RESET_AT_REST, control: "waiting" },
      restore: { ...RESTORE_AT_REST, control: "waiting" },
    });
    const restore = buttonNamed(page.root, RESTORE_TEXT);
    assert.ok(restore, "the restore keeps its name while it waits");
    assert.equal(restore.disabled, true);
    assert.equal(buttonNamed(page.root, RESET_TEXT).disabled, true);
    await press(restore);
    assert.deepEqual(calls, []);
  });
});

// Catches a failed restore whose sentence stands beside the wrong control, and a control that stays
// disabled after its sentence came back.
test("a failed restore shows its sentence under its own control, and the control is pressable again", async () => {
  // decision: D-544 "Where the first save does not succeed, there is no previous save, it cannot be fetched, or it is one that D-206 discards whole, nothing changes, the game goes on and one sentence says which it was, for the last that this version of the game cannot read it."
  await withPage(async (page) => {
    await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
      restore: { ...RESTORE_AT_REST, line: FAILED },
    });
    assert.equal(buttonNamed(page.root, RESTORE_TEXT).disabled, false);
    assert.equal(restoreLine(page.root).textContent, FAILED);
    assert.equal(
      restoreLine(page.root).previousElementSibling,
      buttonNamed(page.root, RESTORE_TEXT),
      "the sentence stands under the restore control",
    );
  });
});

// Catches the memories giving the other control the wrong state: while the restore waits the reset
// is disabled and the other way round, and a confirmed restore reaches the page once and only once.
test("the memories of the two controls keep each other waiting (D-514)", async () => {
  // decision: D-514 "„Zacznij od nowa” (D-402) and „Przywróć poprzedni zapis” (D-544) keep their names while they wait, disabled, and while one of them waits the other cannot be pressed."
  const store = { halted: () => false };
  const calls = [];
  const restore = createProgramRestore({
    store,
    onRestore: () => calls.push("restore"),
    disposed: () => false,
    onChange: () => undefined,
  });
  const reset = createProgramReset({
    store,
    onReset: () => calls.push("reset"),
    disposed: () => false,
    onChange: () => undefined,
  });
  assert.equal(restore.view(false).control, "rest");
  assert.equal(reset.view(false, false).control, "rest");
  restore.ask();
  assert.equal(restore.state().open, true);
  restore.confirm();
  restore.confirm();
  assert.deepEqual(
    calls,
    ["restore"],
    "a confirmed restore reaches the page once",
  );
  assert.equal(restore.view(false).control, "waiting");
  assert.equal(reset.view(false, true).control, "waiting");
  assert.equal(restore.view(true).control, "waiting");
  restore.set({ waiting: false, sentence: FAILED });
  assert.equal(restore.view(false).control, "rest");
  assert.equal(restore.view(false).line, FAILED);
});

// Catches a question that stays open after the confirm, and a focus that does not return to the
// control after the withdraw, which leaves with its buttons (D-88 keeps the real order for the browser).
test("the question leaves on withdraw and the focus goes back to the restore control", async () => {
  // decision: D-544 "It asks first „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.”, and nothing is sent before the player confirms."
  await withPage(async (page) => {
    const { calls } = await mount(page, {
      ...propsOf(TWO, 3),
      reset: RESET_AT_REST,
      restore: { ...RESTORE_AT_REST, questionOpen: true },
    });
    const button = buttonNamed(page.root, RESTORE_TEXT);
    await press(buttonNamed(questionOf(page.root), WITHDRAW_TEXT));
    assert.deepEqual(calls, [["restore-withdraw"]]);
    assert.equal(button.ownerDocument.activeElement, button);
  });
});
