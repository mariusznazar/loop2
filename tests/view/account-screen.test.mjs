// The screen Programy: the list of programs and the panel beside it (D-166, D-281). These tests run the page's
// logic on jsdom through tests/view/page-document.mjs (D-264): they prove which elements it builds and what it
// does with the client's answers, never real events, focus or rendering, which the browser check covers (D-88).
import { assert, inAct, press, settle } from "./page-document.mjs";
import {
  argsOf,
  buttonNamed,
  byClass,
  ended,
  follow,
  heldClient,
  listLabelled,
  onPage,
  pausedRun,
  pickOn,
  programsScreenOf,
  reloadedAt,
  RUN_ADDRESS,
  shown,
  shownScreen,
  twoPrograms,
} from "./page-setup.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import {
  createProgram,
  deleteProgram,
  editProgram,
} from "../../dist/browser/sim/programs.js";
import { programFromRules } from "../sim/program-fixture.mjs";

// --- Programy: the list of programs and the panel beside it ----------------------------------
// D-166, D-281. The list is a link to each
// program's address, so a pick is the address changing, which these cases make by `follow`.

/** The programs on the list of Programy as `[name, href, aria-current]`, in the order they stand. */
const programItems = (root) =>
  byClass(programsScreenOf(root), "program-list-item").map((item) => [
    item.textContent,
    item.getAttribute("href"),
    item.getAttribute("aria-current"),
  ]);

/** The sentences about a map run that stand above the editor in `screen` and are shown. */
const runNotes = (screen) =>
  byClass(screen, "program-run-note")
    .filter(shown)
    .map((note) => note.textContent);

const NOTE = "Zmiany tutaj nie dotykają przejścia na mapie Las.";

/** The number of groups of the program numbered `id` in the saved game state `sent` holds. */
const groupsOf = (sent, id) =>
  sent.game.programs.find((saved) => saved.id === id).program.groups.length;

// D-166. Catches the program panel still standing beside Siedziba, Programy holding
// the select list „Program:” or the copy beside its own list, the sentence missing above the editor
// of Programy beside a waiting map run, and the sentence standing on the screen of the map run.
test("Siedziba holds no program panel; Programy holds the list and a panel with the sentence; Przejście holds the select list with the program played first and no sentence", async () => {
  // decision: D-166 "The screen Programy holds on the left the list of the player's programs and on the right the program editor with the program picked there"
  // decision: D-166 "That program is always a saved one, never the copy: while a manual map run goes on, or has ended and waits for „Restart” or „Zakończ”, „Zmiany tutaj nie dotykają przejścia na mapie {mapa}.” stands above the editor, and „Przełącz postać na ten program” stands on the screen of a map run alone"
  // decision: D-166 "On the screen of a map run the program panel shows the copy, and its select list holds at its top the program the copy belongs to, under its name, or as „{program name} — niezapisane zmiany” while the copy has unsaved changes, and below it the player's other saved programs in the order of their list"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await reloadedAt(held, "#/programy", pausedRun());
    assert.equal(shownScreen(root), "programs");
    assert.equal(
      byClass(byClass(root, "headquarters-screen")[0], "program-panel").length,
      0,
      "Siedziba holds no panel",
    );
    const programs = programsScreenOf(root);
    assert.deepEqual(programItems(root), [
      ["Program", "#/programy/1", "page"],
      ["Program 2", "#/programy/2", null],
    ]);
    assert.equal(
      listLabelled(programs, "Program:"),
      undefined,
      "no select list",
    );
    assert.equal(byClass(programs, "program-switch").length, 0);
    assert.equal(byClass(programs, "copy-section").length, 0);
    assert.deepEqual(runNotes(programs), [NOTE]);

    const run = byClass(root, "run-screen")[0];
    const list = listLabelled(run, "Program:");
    assert.deepEqual(
      [...list.options].map((option) => option.textContent),
      ["Program", "Program 2"],
    );
    assert.deepEqual(
      [...list.options].map((option) => option.value),
      ["copy", "2"],
      "the program played stands once, as the copy",
    );
    assert.equal(list.value, "copy");
    assert.deepEqual(runNotes(run), []);
  });
});

// D-166; the invariant saved-program-edit. Catches a pick on the list that
// changes the program edited only on the list and not under the panel, the address not picking on
// the list, and an edit on Programy reaching the copy.
test("the address picks the program on the list and in the panel, an edit on Programy lands in it and never in the copy, and `#/programy` shows the first", async () => {
  // decision: D-281 "An address names a screen in the fragment after `#`"
  // decision: D-166 "The screen Programy holds on the left the list of the player's programs and on the right the program editor with the program picked there"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(held, "#/programy", pausedRun());
    const programs = programsScreenOf(root);

    await follow(address, "#/programy/2");
    assert.deepEqual(
      programItems(root).map(([name, , current]) => [name, current]),
      [
        ["Program", null],
        ["Program 2", "page"],
      ],
    );
    await press(buttonNamed(programs, "+ grupa"));
    await settle();
    const [edited] = held.calls.filter((call) => call.name === "saveGame");
    assert.equal(groupsOf(edited.args[0], 2), 2, "program 2 got the group");
    assert.equal(groupsOf(edited.args[0], 1), 1);
    assert.equal(
      edited.args[0].game.run.copy.program.groups.length,
      1,
      "the copy is not edited",
    );
    await held.answer("saveGame", { kind: "saved", revision: 5 });

    await follow(address, "#/programy");
    assert.deepEqual(
      programItems(root).map(([name, , current]) => [name, current]),
      [
        ["Program", "page"],
        ["Program 2", null],
      ],
    );
    await press(buttonNamed(programs, "+ grupa"));
    await settle();
    const [again] = held.calls.filter((call) => call.name === "saveGame");
    assert.equal(groupsOf(again.args[0], 1), 2, "`#/programy` is program 1");
    assert.deepEqual(address.entries, [
      "#/programy",
      "#/programy/2",
      "#/programy",
    ]);
  });
});

// D-166. Catches the panel of Programy and the panel of Przejście sharing the program
// shown: the one panel that moved between the screens would carry what a pick on one into the other.
test("the program each panel shows stays its own: a pick on the select list of Przejście does not move Programy", async () => {
  // decision: D-166 "The screen Programy holds on the left the list of the player's programs and on the right the program editor with the program picked there"
  // decision: D-174 "During a map run, picking a saved program on the program panel's list opens it for editing, and while the panel shows a saved program other than the program the copy belongs to, the button „Przełącz postać na ten program” stands under the list; its click switches the character to that program at once, and the panel shows the top position of its list again, now the program switched to"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(held, "#/programy/1", pausedRun());
    await follow(address, RUN_ADDRESS);
    const run = byClass(root, "run-screen")[0];
    await inAct(() => pickOn(listLabelled(run, "Program:"), "2"));
    await press(buttonNamed(run, "+ grupa"));
    await settle();
    const [onRun] = held.calls.filter((call) => call.name === "saveGame");
    assert.equal(groupsOf(onRun.args[0], 2), 2, "Przejście edits program 2");
    assert.equal(groupsOf(onRun.args[0], 1), 1);
    await held.answer("saveGame", { kind: "saved", revision: 5 });

    await follow(address, "#/programy/1");
    await press(buttonNamed(programsScreenOf(root), "+ grupa"));
    await settle();
    const [onPrograms] = held.calls.filter((call) => call.name === "saveGame");
    assert.equal(
      groupsOf(onPrograms.args[0], 1),
      2,
      "Programy edits program 1",
    );
    assert.equal(groupsOf(onPrograms.args[0], 2), 2);
    assert.equal(
      listLabelled(run, "Program:").value,
      "2",
      "Przejście still shows the program it showed",
    );
  });
});

// D-281. Catches „Nowy program” leaving the new program unshown, and without an entry
// of the history.
test("„Nowy program” of the list shows the new program with a new entry of the history", async () => {
  // decision: D-281 "An address names a screen in the fragment after `#`"
  // decision: D-169 "The program of a new game is named „Program”, and a new program „Program 2”, „Program 3” and on, by the first free number"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(held, "#/programy", twoPrograms());
    await press(buttonNamed(programsScreenOf(root), "Nowy program"));
    assert.deepEqual(address.entries, ["#/programy", "#/programy/3"]);
    assert.deepEqual(
      programItems(root).map(([name, , current]) => [name, current]),
      [
        ["Program", null],
        ["Program 2", null],
        ["Program 3", "page"],
      ],
    );
  });
});

// D-167, D-281. Catches „Kopiuj” leaving the copy unshown, putting it anywhere but at the end of the
// list, without an entry of the history, copying another program than the one shown, and a line that
// tells its result.
test("„Kopiuj” of the list appends at the end a program with the content of the program shown and shows it with a new entry of the history", async () => {
  // decision: D-167 "„Kopiuj” appends to the end of the list a new program holding the saved content of the program picked on the list, named as D-169 gives, and opens it, as „Nowy program” opens the program it makes; no line tells its result"
  // decision: D-169 "A program „Kopiuj” appends (D-167) takes the name of the program it copies, a space and „(n)” for the smallest n from 2 that makes the name free"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(held, "#/programy/2", twoPrograms());
    await press(buttonNamed(programsScreenOf(root), "Kopiuj"));
    assert.deepEqual(address.entries, ["#/programy/2", "#/programy/3"]);
    assert.deepEqual(
      programItems(root).map(([name, , current]) => [name, current]),
      [
        ["Program", null],
        ["Program 2", null],
        ["Program 2 (2)", "page"],
      ],
    );
    assert.equal(
      byClass(programsScreenOf(root), "program-actions")[0].querySelectorAll(
        ".form-note, .form-warning",
      ).length,
      0,
      "no line tells the result",
    );
  });
});

// D-281. Catches the deletion of the program shown leaving the address at a
// program that is gone, or adding an entry the back button would land on that names a gone program.
test("deleting the program shown opens the nearest screen, Programy with the first program, in place of its entry", async () => {
  // decision: D-281 "An address names a screen in the fragment after `#`"
  // decision: D-384 "Where the program the program panel shows is gone from the player's list, or the number asked for names no program, the panel shows the first program of the list"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(held, "#/programy/2", twoPrograms());
    const list = byClass(programsScreenOf(root), "program-list-view")[0];
    await press(buttonNamed(list, "Usuń"));
    assert.deepEqual(address.entries, ["#/programy"]);
    assert.equal(shownScreen(root), "programs");
    assert.deepEqual(programItems(root), [["Program", "#/programy/1", "page"]]);
  });
});

/**
 * Ala's map run of the forest on the copy of „Program 2”, which holds „Zawsze → Eksploruj”, ended
 * in a death, beside „Program 3”.
 */
const endedOnSecondProgram = () =>
  ended(
    send(
      editProgram(
        createProgram(twoPrograms()).state,
        2,
        programFromRules({
          condition: { kind: "always" },
          action: { kind: "explore" },
        }),
      ).state,
      { mapId: "forest", characterId: 1, programId: 2 },
      0,
    ).state,
  );

/** The counts the player sees beside the rules of the program Programy shows. */
const countsOnProgramy = (root) =>
  byClass(programsScreenOf(root), "rule-count")
    .filter(shown)
    .map((count) => count.textContent);

/** The name of each program on the list of Programy with whether it is the one shown. */
const programsShown = (root) =>
  programItems(root).map(([name, , current]) => [name, current === "page"]);

// D-173 („after „Zakończ” the program panel shows the program the copy belongs to”), D-93, question
// 15, the review of the whole change (B1). „Zakończ” opens Postać, which has no panel, so the panel
// the player reaches next is the bar's „Programy”. Catches `#/programy` showing the first program
// while the counts stand beside „Program 2”, and `#/programy/{n}` no longer showing program n.
test("after „Zakończ” the bar's „Programy” shows the program the copy belonged to, and `#/programy/{n}` still shows program n", async () => {
  // decision: D-281 "An address names a screen in the fragment after `#`"
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-93 "Before the game's first manual map run the rules show no counts; after a manual map run ends in death or in a completion its counts remain beside the copy's rules, and after „Zakończ” beside the rules of the program the copy belongs to"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const game = endedOnSecondProgram();
    const address = await reloadedAt(held, RUN_ADDRESS, game);
    await press(buttonNamed(root, "Zakończ"));
    assert.equal(shownScreen(root), "character", "precondition: Postać opens");
    await held.answer("saveGame", { kind: "saved", revision: 5 });

    await follow(address, "#/programy");
    assert.equal(address.hash(), "#/programy", "the address has no number");
    assert.deepEqual(programsShown(root), [
      ["Program", false],
      ["Program 2", true],
      ["Program 3", false],
    ]);
    // The own-work check, D-93: the counts of the map run stand beside the rules of that program —
    // each rule the program holds at the end, those the map run added to it included — and the
    // rule „Zawsze → Eksploruj” it set out with fired.
    const rules = game.programs[1].program.groups[0].rules.length;
    assert.equal(countsOnProgramy(root).length, rules, "a count at each rule");
    assert.match(countsOnProgramy(root)[0], /^Wykonano [1-9][0-9]*×$/);
    await press(buttonNamed(programsScreenOf(root), "+ grupa"));
    await settle();
    const [edited] = argsOf(held, "saveGame");
    assert.equal(groupsOf(edited, 2), 2, "the panel edits „Program 2”");
    assert.equal(groupsOf(edited, 1), 1);
    await held.answer("saveGame", { kind: "saved", revision: 6 });

    await follow(address, "#/programy/1");
    assert.deepEqual(programsShown(root), [
      ["Program", true],
      ["Program 2", false],
      ["Program 3", false],
    ]);
    assert.deepEqual(countsOnProgramy(root), [], "no count beside „Program”");
  });
});

// D-173 with D-168 and D-281: the program the copy belonged to may be gone, deleted during the map
// run or on Programy after „Zakończ”; `#/programy` then shows the first program. Catches a program
// gone from the list kept as the one shown, or „Program 3” shown in its place.
test("after „Zakończ” `#/programy` shows the first program once the copy's program is deleted, during the map run or on Programy", async () => {
  // decision: D-384 "Where the program the program panel shows is gone from the player's list, or the number asked for names no program, the panel shows the first program of the list"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(
      held,
      RUN_ADDRESS,
      deleteProgram(endedOnSecondProgram(), 2).state,
    );
    // The copy of a deleted program holds unsaved changes (D-168), so „Zakończ” asks first (D-173).
    await press(buttonNamed(root, "Zakończ"));
    await press(buttonNamed(root, "Odrzuć"));
    await held.answer("saveGame", { kind: "saved", revision: 5 });
    await follow(address, "#/programy");
    assert.deepEqual(programsShown(root), [
      ["Program", true],
      ["Program 3", false],
    ]);
  });
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = await reloadedAt(held, RUN_ADDRESS, endedOnSecondProgram());
    await press(buttonNamed(root, "Zakończ"));
    await held.answer("saveGame", { kind: "saved", revision: 5 });
    await follow(address, "#/programy");
    assert.deepEqual(
      programsShown(root)[1],
      ["Program 2", true],
      "precondition: the copy's program is shown",
    );
    const list = byClass(programsScreenOf(root), "program-list-view")[0];
    await press(buttonNamed(list, "Usuń"));
    assert.deepEqual(programsShown(root), [
      ["Program", true],
      ["Program 3", false],
    ]);
    assert.deepEqual(address.entries, [
      RUN_ADDRESS,
      "#/postac/1",
      "#/programy",
    ]);
  });
});
