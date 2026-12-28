// The report on earning loops in the headquarters: the sentence above the tabs, each line in the card of its
// character, „Zamknij” and „Odbierz”, and the report kept in the game state (D-246, D-42). These tests
// run the page's logic on jsdom through tests/view/page-document.mjs (D-264): they prove which elements
// it builds and what it does with the client's answers, never real events, focus or rendering, which the
// browser check covers (D-88).
import { assert, inAct, press, settle } from "./page-document.mjs";
import {
  ACCOUNT,
  alaLoopingOlaFree,
  all,
  argsOf,
  buttonLabelled,
  buttonNamed,
  byClass,
  childrenOf,
  fakeAddress,
  follow,
  gameShown,
  heldClient,
  pageDocument,
  passing,
  rowOf,
  saveOf,
  shown,
  shownScreen,
  startPage,
  viewOf,
  waitingCalls,
  withCharacter,
  onPage,
} from "./page-setup.mjs";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";

// --- the report on earning loops in the headquarters ------------------------------------------
// D-246, D-42.

/** The section of the report in the headquarters under `root`, or undefined. */
const reportSection = (root) => {
  const section = byClass(root, "away-report")[0];
  assert.ok(section, "the section of the report is built");
  return section;
};

/** Ala and Ola with a report: Ala's earning loop went on for 5 minutes, Ola's stopped in the catch-up. */
function reported(rest = {}) {
  const made = createCharacter(withCharacter(), "Ola").state;
  // Ola's earning loop stopped in a death that gave her generation 2, as the report's stop says.
  const base = {
    ...made,
    team: {
      ...made.team,
      characters: made.team.characters.map((character) =>
        character.id === 2 ? { ...character, generation: 2 } : character,
      ),
    },
  };
  return {
    ...base,
    awayReport: [
      {
        characterId: 1,
        minutes: 5,
        chest: { stick: 3 },
        resurrectionUsed: false,
        stop: null,
      },
      {
        characterId: 2,
        minutes: 2,
        chest: {},
        resurrectionUsed: false,
        stop: { generation: 2, away: true },
      },
    ],
    ...rest,
  };
}

// Catches the row of the report missing or placed under the tabs, its sentence missing, and a line
// standing anywhere but in its character's card, with the name before it.
test("a game built from a state with a report shows the sentence above the tabs and each line in its character's card", async () => {
  // decision: D-246 "While the report holds a line, one row above the tabs of Siedziba holds a sentence that counts its lines of earning loops, each line of an earning loop a death stopped as a loop that stopped and every other such line as a loop that went on, in `danger` where a loop stopped and in `positive` otherwise, then „Skrzynka jest pełna.” in `warning` where the chest is full, and one button „Zamknij” that closes the whole report."
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  await onPage(async ({ root }) => {
    const { view } = await viewOf(reported());
    const section = reportSection(root);
    assert.ok(shown(section));
    assert.equal(
      byClass(section, "away-report-summary")[0].textContent,
      "Bez ciebie 1 pętla stanęła, 1 chodziła bez przeszkód.",
      "the sentence",
    );
    assert.deepEqual(byClass(section, "away-report-line"), []);
    const linesOf = (name) =>
      byClass(rowOf(root, name), "away-report-line").map((line) => [
        line.textContent,
        line.classList.contains("danger"),
      ]);
    assert.deepEqual(linesOf("Ola"), [
      [
        "pętla stanęła po 2 min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie 2.",
        true,
      ],
    ]);
    assert.deepEqual(linesOf("Ala"), [["5 min · skrzynka: patyk +3", false]]);
    const [headquarters] = byClass(root, "headquarters");
    const parts = childrenOf(headquarters);
    assert.equal(
      parts[parts.indexOf(section) + 1].classList.contains("headquarters-body"),
      true,
      "above the tabs",
    );
    assert.ok(byClass(parts[parts.indexOf(section) + 1], "tab-bar")[0]);
    await inAct(() => view.dispose());
  });
});

// Catches „Bez ciebie” said of a report that holds only stops in the open game (D-246), and a full
// chest that is not said, or said for a chest that is not full.
test("a stop in the open game opens the sentence with its count, and a full chest adds its sentence", async () => {
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and a player returning to a manual map run reads the report on reaching Siedziba"
  await onPage(async ({ root }) => {
    const base = reported();
    const { view } = await viewOf({
      ...base,
      awayReport: [
        {
          characterId: 2,
          minutes: 0,
          chest: {},
          resurrectionUsed: false,
          stop: { generation: 3, away: false },
        },
      ],
      team: { ...base.team, chest: { pieces: { stick: 60 } } },
    });
    const section = reportSection(root);
    assert.equal(
      byClass(section, "away-report-summary")[0].textContent,
      "1 pętla stanęła.",
    );
    assert.equal(
      byClass(rowOf(root, "Ola"), "away-report-line")[0].textContent,
      "pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie 3.",
    );
    const [full] = byClass(section, "away-report-full");
    assert.ok(shown(full));
    assert.equal(full.textContent, "Skrzynka jest pełna.");
    await inAct(() => view.dispose());
  });
  await onPage(async ({ root }) => {
    const { view } = await viewOf(reported());
    assert.ok(!shown(byClass(reportSection(root), "away-report-full")[0]));
    await inAct(() => view.dispose());
  });
});

test("a state with an empty report shows no section", async () => {
  await onPage(async ({ root }) => {
    const { view } = await viewOf(withCharacter());
    assert.ok(!shown(reportSection(root)));
    await inAct(() => view.dispose());
  });
});

// Catches a „Zamknij” that closes one line, one that is not saved, and one that leaves focus on the
// page body once the button is gone (D-42).
test("„Zamknij” closes the whole section at once, saves, and focus stays on the screen", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report"
  await onPage(async ({ root }) => {
    const { view, held } = await viewOf(reported());
    const close = buttonNamed(reportSection(root), "Zamknij");
    close.focus();
    assert.equal(pageDocument().activeElement, close);
    await press(close);
    assert.ok(!shown(reportSection(root)));
    assert.deepEqual(waitingCalls(held), ["saveGame"]);
    assert.deepEqual(argsOf(held, "saveGame")[0].game.awayReport, []);
    await settle();
    const focused = pageDocument().activeElement;
    assert.notEqual(
      focused,
      pageDocument().body,
      "focus did not fall to the body",
    );
    assert.ok(shown(focused), "focus is on something on the screen");
    assert.ok(byClass(root, "headquarters")[0].contains(focused));
    await inAct(() => view.dispose());
  });
});

// D-207, D-189, D-246: „Odbierz” pays the practice waiting at once and the game saves it, the earning loop
// and its map run going on stay, and the line stays with its minutes while the part about practice
// and the button are gone.
test("„Odbierz” pays the practice waiting, saves at once, leaves the earning loop and the line, and the button goes", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  await onPage(async ({ root }) => {
    const base = alaLoopingOlaFree();
    const state = {
      ...base,
      loops: { 1: { ...base.loops[1], practice: { eating: 4 } } },
      awayReport: [
        {
          characterId: 1,
          minutes: 5,
          chest: {},
          resurrectionUsed: false,
          stop: null,
        },
      ],
    };
    const eatingBefore = state.team.characters[0].skills.eating.practice;
    const { view, held } = await viewOf(state);
    const [line] = byClass(rowOf(root, "Ala"), "away-report-text");
    assert.equal(line.textContent, "5 min · wprawa do odebrania: Jedzenie +4");
    await press(buttonLabelled(rowOf(root, "Ala"), "Odbierz: Ala"));
    assert.deepEqual(waitingCalls(held), ["saveGame"]);
    const saved = argsOf(held, "saveGame")[0].game;
    assert.equal(
      saved.team.characters[0].skills.eating.practice,
      eatingBefore + 4,
    );
    assert.deepEqual(saved.loops[1].practice, {});
    assert.deepEqual(saved.loops[1].run.minute, state.loops[1].run.minute);
    assert.equal(saved.awayReport.length, 1);
    assert.equal(
      byClass(rowOf(root, "Ala"), "away-report-text")[0].textContent,
      "5 min",
    );
    assert.ok(
      !all(root).some(
        (element) =>
          element.localName === "button" && element.textContent === "Odbierz",
      ),
      "no button „Odbierz” stands",
    );
    assert.ok(shown(byClass(rowOf(root, "Ala"), "away-report-line")[0]));
    await inAct(() => view.dispose());
  });
});

// Catches a report that is not in the game state: it must come back from a reload, and what the
// reload of a closed report returns must not show it again.
test("the report survives a reload, and a closed report stays closed after one", async () => {
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(reported(), 3));
    assert.ok(shown(reportSection(root)));
    await press(buttonNamed(reportSection(root), "Zamknij"));
    const [sent] = argsOf(held, "saveGame");
    assert.deepEqual(sent.game.awayReport, []);
    const stored = { ok: true, value: { ...sent, revision: 4 } };
    await held.answer("saveGame", { kind: "saved", revision: 4 });

    // A second page loads what the first one saved.
    pageDocument().body.replaceChildren();
    const again = heldClient();
    await startPage(again);
    await again.answer("currentAccount", ACCOUNT);
    await again.answer("loadSavedGame", stored);
    assert.ok(gameShown(root));
    assert.ok(!shown(reportSection(root)));
  });
});

// D-246, D-53: „Zakończ” leads to the screen Postać, so the report is read on reaching Siedziba, not
// after „Zakończ”. Catches the report drawn
// on the screen of a manual map run or on Postać, and one not shown when Siedziba is reached.
test("a manual map run hides the report with Siedziba, „Zakończ” opens Postać without it, and Siedziba shows it on being reached", async () => {
  // decision: D-53 "The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character."
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and a player returning to a manual map run reads the report on reaching Siedziba"
  await onPage(async ({ root }) => {
    const address = fakeAddress();
    const { view } = await viewOf(
      { ...reported(), run: passing().run },
      address,
    );
    assert.equal(shownScreen(root), "run");
    assert.ok(!shown(reportSection(root)));
    await press(buttonNamed(root, "Zakończ"));
    assert.equal(shownScreen(root), "character");
    assert.ok(!shown(reportSection(root)));
    await follow(address, "#/");
    assert.equal(shownScreen(root), "headquarters");
    assert.ok(shown(reportSection(root)));
    await inAct(() => view.dispose());
  });
});
