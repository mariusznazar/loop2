// The saved game state of the page: what the page builds from the answers of the server and of
// its save, the saves it sends at each act of the player, at the end of a map run and at the clock,
// the failures of loading and saving, and „Wyloguj” with the saves around it (D-96, D-97, D-206,
// D-207, D-208, D-209, D-210, D-211, D-212, D-213, D-221, D-247, D-248). These tests run the page's
// logic on jsdom through tests/view/page-document.mjs (D-264): they prove which elements it builds
// and what it does with the client's answers, never real events, focus or rendering, which the
// browser check covers (D-88).
import {
  assert,
  fire,
  inAct,
  press,
  settle,
  typeInto,
} from "./page-document.mjs";
import {
  ACCOUNT,
  argsOf,
  assertAboveTheForm,
  assertInOrder,
  assertNameAloneOnBar,
  buttonLabelled,
  buttonNamed,
  byClass,
  childrenOf,
  CLOCK_MS,
  CONFIRMED,
  CONFLICT,
  eatingPoint,
  ended,
  expiredPage,
  fakeAddress,
  faultInLoad,
  forms,
  GAME_INTERVALS,
  gameElementOf,
  gameShown,
  handClock,
  heldClient,
  inputLabelled,
  LINK,
  listLabelled,
  loggingOutPage,
  logoutOf,
  mainOf,
  menuIsOpen,
  menuSentences,
  NO_CONNECTION,
  NO_SAVE,
  NO_SESSION,
  noticeOf,
  noticeTexts,
  onPage,
  openMenu,
  OTHER_VERSION,
  OUTDATED,
  pageDocument,
  passing,
  pausedRun,
  pickOn,
  plain,
  programsScreenOf,
  saveLine,
  saveOf,
  SAVED_MS,
  shown,
  shownAlerts,
  shownSentences,
  signIn,
  solvedAla,
  startPage,
  submission,
  twoPrograms,
  UNCONFIRMED_ACCOUNT,
  VERSION,
  waitingCalls,
  withCharacter,
} from "./page-setup.mjs";
import { mock, test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  restart,
  setPace,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import {
  advanceLoopRun,
  catchUp,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import {
  copyProgram,
  createProgram,
  deleteProgram,
  discardCopyChanges,
  pickProgram,
  renameProgram,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { completedByAll } from "../sim/understanding-fixture.mjs";

const EXPIRED = "Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.";
const DAMAGED =
  "Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.";
const OTHER_ACCOUNT = {
  ok: true,
  value: { id: "b2", email: "ola@example.com", emailConfirmed: true },
};

/** The submission of the first save after a refused load: the same, with the mark. */
const markedSubmission = (game, basedOn) => ({
  ...submission(game, basedOn),
  afterRefusedLoad: true,
});

/**
 * `game` as the page holds it after loading `saveOf(game)`: the catch-up has passed the minute of the
 * camp between the save and the clock's date (D-242).
 */
const caughtUp = (game) =>
  catchUp({ ...game, saveTimeMs: SAVED_MS }, CLOCK_MS).state;

// Catches a click on „Pokaż podpowiedzi od nowa” that does not reach the standing game, through the
// page's call or the game view's act: the hints counted as shown stay so, and nothing is saved.
test("„Pokaż podpowiedzi od nowa” in the page brings every hint of the standing game back, and the game saves it", async () => {
  // decision: D-280 "The menu „Konto” of every account holds the button „Pokaż podpowiedzi od nowa” too, after „Wyślij ponownie” where that button stands and right above „Wyloguj”, which stays last, and the button brings back every hint of the tutorial (D-482)."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const shownSome = {
      ...withCharacter(),
      hints: { shown: ["headquartersSteps", "discovery"], restored: false },
    };
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(shownSome, 4));
    await openMenu(root);
    await press(buttonNamed(root, "Pokaż podpowiedzi od nowa"));
    await settle();
    const broughtBack = {
      ...caughtUp(shownSome),
      hints: { shown: [], restored: true },
    };
    assert.deepEqual(argsOf(held, "saveGame"), [submission(broughtBack, 4)]);
  });
});

// invariant: expired-session-unsaved-progress
// D-203, D-211. Catches the state lost at the 401, the game left running beside the forms, the save
// asked for again instead of the kept state sent, and the kept state sent on another basis than the
// revision last seen. D-259: the card shows one form.
test("a 401 on a save keeps the state, and a sign-in to the same account sends it and returns to the game from it", async () => {
  // decision: D-211 "When the server answers a save of the game state that there is no session, whatever ended it — an expiry, a block of the account (D-137) or a password reset (D-138) — the game leaves the screen and its time stops, the account forms return with „Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.”"
  // decision: D-211 "After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give"
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”"
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const kept = await expiredPage(held);
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0, "the game's time stops");
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
    assert.deepEqual(
      shownAlerts(root).map((alert) => alert.textContent),
      [EXPIRED],
    );
    assertNameAloneOnBar(root, "no game stands");

    await signIn(held, ACCOUNT);
    assert.deepEqual(waitingCalls(held), ["saveGame"]);
    assert.deepEqual(argsOf(held, "saveGame"), [submission(kept, 4)]);
    assert.equal(gameShown(root), true);
    assert.ok(shown(buttonNamed(root, "Wznów")), "its map run stands paused");
    assert.deepEqual(shownAlerts(root), []);
    await held.answer("saveGame", { kind: "saved", revision: 5 });
    assert.deepEqual(shownAlerts(root), []);
    assert.equal(intervals.size, GAME_INTERVALS);
  });
});

// invariant: expired-session-unsaved-progress
// D-203, D-211. Catches the kept state saved under another account, and a kept state that waits on
// for a later sign-in after another account's.
test("a sign-in to another account after a 401 on a save drops the kept state and loads that account's save", async () => {
  // decision: D-211 "After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give; after a sign-in to another account the state is dropped and the game loads that account's saved game state"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await expiredPage(held);
    await signIn(held, OTHER_ACCOUNT);
    assert.deepEqual(waitingCalls(held), ["loadSavedGame"]);
    assert.deepEqual(forms(root), {}, "the forms leave while the page asks");
    assert.equal(
      byClass(root, "session-check-text").find(shown)?.textContent,
      "Sprawdzanie logowania…",
    );
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.deepEqual(waitingCalls(held), [], "nothing is saved");
    assert.ok(
      !buttonNamed(root, "Wznów") || !shown(buttonNamed(root, "Wznów")),
    );

    await press(await logoutOf(root));
    await settle();
    assert.deepEqual(argsOf(held, "saveGame"), [
      submission(newGame(CLOCK_MS), 0),
    ]);
    await held.answer("saveGame", { kind: "saved", revision: 1 });
    await held.answer("logout", { ok: true, value: null });
    await signIn(held, ACCOUNT);
    assert.deepEqual(
      waitingCalls(held),
      ["loadSavedGame"],
      "back on the first account its own save is asked for",
    );
  });
});

const LOAD_FAILED = "Nie udało się wczytać gry. Spróbuj ponownie.";

// D-213, D-96. Catches the error taken for a refusal, which starts a new game and saves it over the
// player's save; a game built or a save sent while the sentence stands; the error's text in the
// console, which may quote what the save holds. The sentence and the button are D-96's, and that the
// retry saves nothing is D-207's: nothing the player did changed.
test("an error of the code in the load of a downloaded save keeps the save, builds no game, and the retry loads it", async () => {
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry. Spróbuj ponownie.” in `warning`"
  // decision: D-213 "An error of its own code is no refusal: it leaves the load as a thrown error, which the browser view writes to the console without its text, and the saved game state on the server and the unsaved game state in the page's memory stay as they stand, while the player gets the sentence of D-96"
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    const fault = faultInLoad("the-quoted-value");
    try {
      await held.answer("loadSavedGame", saveOf(passing(), 4));
    } finally {
      fault.end();
    }
    assert.deepEqual(
      shownAlerts(root).map((alert) => alert.textContent),
      [LOAD_FAILED],
    );
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0, "no game's time runs");
    assert.deepEqual(waitingCalls(held), [], "nothing is saved");
    const [line, ...others] = fault.lines();
    assert.deepEqual(others, [], "one line");
    assert.match(line, /TypeError/, "the kind of the error");
    assert.match(line, /a1/, "the account");
    assert.doesNotMatch(line, /the-quoted-value|a fault/);

    await press(buttonNamed(root, "Spróbuj ponownie"));
    await settle();
    assert.deepEqual(waitingCalls(held), ["currentAccount"], "both requests");
    await held.answer("currentAccount", ACCOUNT);
    assert.deepEqual(waitingCalls(held), ["loadSavedGame"]);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    assert.equal(gameShown(root), true);
    assert.deepEqual(shownAlerts(root), []);
    assert.deepEqual(waitingCalls(held), [], "the retry saves nothing");
    assert.ok(shown(buttonNamed(root, "Wznów")), "it is the save's map run");
  });
});

// D-211, D-213. Catches the kept state dropped before the load, so that the
// retry finds no state and the next load brings the older save; the state left for another account.
test("an error of the code in the load of the kept state keeps it for the retry, and only then is it sent", async () => {
  // decision: D-211 "After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give; after a sign-in to another account the state is dropped and the game loads that account's saved game state"
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry. Spróbuj ponownie.” in `warning`"
  // decision: D-213 "An error of its own code is no refusal: it leaves the load as a thrown error, which the browser view writes to the console without its text, and the saved game state on the server and the unsaved game state in the page's memory stay as they stand, while the player gets the sentence of D-96"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const kept = await expiredPage(held);
    const fault = faultInLoad("the-quoted-value");
    try {
      await signIn(held, ACCOUNT);
    } finally {
      fault.end();
    }
    assert.deepEqual(
      shownAlerts(root).map((alert) => alert.textContent),
      [LOAD_FAILED],
    );
    assert.equal(gameShown(root), false);
    assert.deepEqual(forms(root), {}, "the forms leave for the sentence");
    assert.deepEqual(waitingCalls(held), [], "nothing is saved or asked for");
    assert.equal(fault.lines().length, 1);
    assert.doesNotMatch(fault.lines()[0], /the-quoted-value|a fault/);

    await press(buttonNamed(root, "Spróbuj ponownie"));
    await settle();
    await held.answer("currentAccount", ACCOUNT);
    assert.deepEqual(
      waitingCalls(held),
      ["saveGame"],
      "the kept state, not the older save on the server",
    );
    assert.deepEqual(argsOf(held, "saveGame"), [submission(kept, 4)]);
    assert.equal(gameShown(root), true);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    await expiredPage(held);
    const fault = faultInLoad("the-quoted-value");
    try {
      await signIn(held, ACCOUNT);
    } finally {
      fault.end();
    }
    await press(buttonNamed(root, "Spróbuj ponownie"));
    await settle();
    await held.answer("currentAccount", OTHER_ACCOUNT);
    assert.deepEqual(
      waitingCalls(held),
      ["loadSavedGame"],
      "another account's save, never the kept state",
    );
  });
});

/** The page's sentences above the screen, in the order they stand. */
const pageNotices = (root) =>
  byClass(root, "page-notice")
    .filter(shown)
    .map((notice) => notice.textContent);

// D-96. Catches a game built before the saved game state answers, and a new game
// saved by itself over nothing.
test("after the session check the page keeps „Sprawdzanie logowania…” until the saved game state answers, and none gives a new game that saves nothing by itself", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it"
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    assert.deepEqual(waitingCalls(held), ["loadSavedGame"]);
    assert.equal(gameShown(root), false);
    assert.deepEqual(
      byClass(root, "session-check-text")
        .filter(shown)
        .map((text) => text.textContent),
      ["Sprawdzanie logowania…"],
    );
    assertNameAloneOnBar(root, "no game stands");

    await held.answer("loadSavedGame", NO_SAVE);
    assert.ok(shown(byClass(root, "headquarters")[0]));
    mock.timers.tick(30_000);
    await settle();
    assert.deepEqual(waitingCalls(held), [], "an untouched game is not saved");
  });
});

// D-212. Catches a loaded map run left running, at another pace, or moved to the
// headquarters, an ended one closed, and a loaded game saved again by itself.
test("a save builds the game the load gives: a map run that went on comes back paused at its pace, an ended one on its screen after the end", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it"
  // decision: D-96 "Anyone can create an account without operator approval or email confirmation and immediately enters Siedziba signed in; signing in with email and password, and reloading with a valid session at an address with no fragment, that form apart, also lead to Siedziba, or, when the saved game state holds a manual map run, to that map run — paused while it goes on, or on its screen after its end when it ended in a completion or in the character's death — while a reload at another address stays on the screen that address leads to, and after an emailed link (D-156, D-224) the page opens Siedziba."
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  const passingAt8 = { ...passing(), pace: 8 };
  for (const [name, game, expected] of [
    ["going on", passingAt8, { pause: "Wznów", pace: "8×" }],
    ["ended in a death", ended(), { pause: null, pace: null }],
  ]) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      await startPage(held);
      await held.answer("currentAccount", ACCOUNT);
      await held.answer("loadSavedGame", saveOf(game, 3));
      assert.equal(shown(byClass(root, "headquarters")[0]), false, name);
      // The screen of a map run holds no column of its own, so the screen itself is what shows.
      assert.ok(shown(byClass(root, "run-screen")[0]), name);
      assert.ok(shown(buttonNamed(root, "Restart")), name);
      assert.ok(shown(buttonNamed(root, "Zakończ")), name);
      const resume = buttonNamed(root, "Wznów");
      assert.equal(
        Boolean(resume && shown(resume)),
        expected.pause !== null,
        name,
      );
      if (expected.pace !== null)
        assert.ok(
          buttonNamed(root, expected.pace).classList.contains("selected"),
          name,
        );
      mock.timers.tick(30_000);
      await settle();
      assert.deepEqual(waitingCalls(held), [], `${name}: nothing is sent`);
    });
  }
});

/** Ala in an earning loop in Las; with `short` her first map run is one game minute from its end. */
function loopingAla(short) {
  const made = completedByAll({
    ...withCharacter(),
    solvedMaps: ["forestEdge", "forest"],
  });
  const started = startLoop(made, { mapId: "forest", characterId: 1 }, 5).state;
  if (!short) return started;
  const whole = advanceLoopRun(started, 1, 100_000);
  assert.ok(
    mapRunEnded(whole.state.loops[1].run),
    "precondition: the run ends",
  );
  return advanceLoopRun(started, 1, whole.passed - 1).state;
}

/** The page hides, as a browser tells it. */
function hidePage() {
  const document = pageDocument();
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    value: "hidden",
  });
  fire(document, "visibilitychange");
}

// D-207, D-212. The save loaded was made a minute before the clock's date. Catches a game that does not catch up after the load, and a
// catch-up that ended a run and is not saved at once, or saved once per run end.
test("a loaded game catches its earning loop up once, and a catch-up that ended a map run of the earning loop is saved at once", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  // decision: D-247 "It runs on its own after each load of a game state, the unsaved game state kept in the page's memory (D-211) included: after a sign-in, after a reload of the page, after a save lost to another browser's (D-209) and after a sign-in to the same account with that unsaved game state"
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(loopingAla(true), 3));
    assert.deepEqual(waitingCalls(held), ["saveGame"]);
    const [sent] = argsOf(held, "saveGame");
    assert.equal(sent.basedOn, 3);
    assert.equal(sent.game.loops[1].runNumber, 2, "the end was taken");
    assert.equal(sent.game.awayReport.length, 1);
    assert.equal(sent.game.awayReport[0].minutes, 1, "one minute, passed once");
    assert.equal(sent.game.saveTimeMs, CLOCK_MS);
    assert.ok(gameShown(root));
  });
});

// D-207: saving after any caught-up minute would make each reload send, and two open tabs refuse
// each other (D-209).
test("a catch-up that ended no map run sends nothing until the page hides, and the document then holds it caught up once", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result, every 30 real seconds while a manual map run passes, and once more when the page becomes hidden"
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  // decision: D-247 "It runs on its own after each load of a game state, the unsaved game state kept in the page's memory (D-211) included: after a sign-in, after a reload of the page, after a save lost to another browser's (D-209) and after a sign-in to the same account with that unsaved game state"
  await onPage(async () => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(loopingAla(false), 3));
    assert.deepEqual(waitingCalls(held), []);
    mock.timers.tick(90_000);
    await settle();
    assert.deepEqual(waitingCalls(held), [], "the rhythm is the manual run's");

    await inAct(hidePage);
    await settle();
    const [sent] = argsOf(held, "saveGame");
    assert.equal(sent.game.loops[1].run.minute, 1);
    assert.equal(sent.game.awayReport[0].minutes, 1);
    assert.equal(sent.game.loops[1].runNumber, 1);
  });
});

/** The same map run with an edited copy: „Zawsze → Eksploruj” the program lacks. */
const changedCopy = () =>
  setProgram(
    pausedRun(),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;

/** The two programs with sticks discovered, so a trip list can take an item. */
const knowingSticks = () => {
  const state = twoPrograms();
  return {
    ...state,
    understanding: { ...state.understanding, items: ["stick"] },
  };
};

/**
 * Each act of the player D-207 names, made once on a game built from `start`: `act` clicks, types
 * or picks it on the page, and `expected` is the game state it leaves, from the simulation call the
 * act stands for, or `check` a trait of the saved state where its exact value is not the page's.
 */
const ACTS = [
  {
    // The editor of the saved programs stands on Programy, beside the list of programs (D-166).
    name: "an edit of a program",
    start: twoPrograms,
    hash: "#/programy",
    act: (root) => fire(buttonNamed(root, "+ grupa"), "click"),
    check: (game, start) => {
      assert.equal(
        game.programs[0].program.groups.length,
        start.programs[0].program.groups.length + 1,
      );
      assert.deepEqual(game.programs[1], plain(start.programs[1]));
    },
  },
  {
    // Programy has an editor too, so the button is the one of the screen of the map run.
    name: "an edit of the copy",
    start: pausedRun,
    act: (root) =>
      fire(buttonNamed(byClass(root, "run-screen")[0], "+ grupa"), "click"),
    check: (game, start) => {
      assert.equal(
        game.run.copy.program.groups.length,
        start.run.copy.program.groups.length + 1,
      );
      assert.deepEqual(game.programs, plain(start.programs));
    },
  },
  {
    // The plan stands folded to a line, and the line opens the lists; each step runs in an act of its
    // own, as the lists draw only after the act that opened them has ended.
    name: "an edit of a program's trip plan",
    start: knowingSticks,
    hash: "#/programy",
    ownActs: true,
    act: async (root) => {
      await press(
        byClass(programsScreenOf(root), "trip-plan-line")[0].querySelector(
          "button",
        ),
      );
      await press(buttonLabelled(root, "Zabierz: dodaj przedmiot"));
    },
    check: (game, start) => {
      assert.deepEqual(game.programs[0].program, {
        ...plain(start.programs[0].program),
        tripPlan: { take: [{ item: "stick", count: 1 }], bring: [] },
      });
      assert.deepEqual(game.programs[1], plain(start.programs[1]));
    },
  },
  {
    // The rank is bought on the screen Postać, where „Kup” stands under its tree, which the player
    // opens first (D-199, D-200); each step runs in an act of its own, as the branches draw only after
    // the act that opened the tree has ended.
    name: "buying a branch rank",
    start: eatingPoint,
    hash: "#/postac/1",
    ownActs: true,
    act: async (root) => {
      await press(buttonLabelled(root, "Jedzenie"));
      await press(buttonLabelled(root, "Kup: Szybki posiłek"));
    },
    expected: (start) => buyBranch(start, 1, "quickMeal").state,
  },
  {
    // The list of programs, with its actions, is a screen of its own: Programy (D-166, D-167).
    name: "„Nowy program”",
    start: twoPrograms,
    hash: "#/programy",
    act: (root) => fire(buttonNamed(root, "Nowy program"), "click"),
    expected: (start) => createProgram(start).state,
  },
  {
    name: "„Kopiuj”",
    start: twoPrograms,
    hash: "#/programy/2",
    act: (root) => fire(buttonNamed(root, "Kopiuj"), "click"),
    expected: (start) => copyProgram(start, 2).state,
  },
  {
    // The name field of the list is a field of React: each step runs in an act of its own, since the
    // typed name reaches the field's „Zapisz” only when the act that typed it has ended.
    name: "„Zmień nazwę”",
    start: twoPrograms,
    hash: "#/programy",
    ownActs: true,
    act: async (root) => {
      await press(buttonNamed(root, "Zmień nazwę"));
      await typeInto(inputLabelled(root, "Nazwa programu"), "Zbieranie");
      await press(buttonNamed(root, "Zapisz"));
    },
    expected: (start) => renameProgram(start, 1, "Zbieranie").state,
  },
  {
    name: "„Usuń”",
    start: twoPrograms,
    hash: "#/programy",
    // The list of programs holds the „Usuń” of the program; a rule's „Usuń” in the editor beside it
    // is another button.
    act: (root) =>
      fire(
        buttonNamed(
          byClass(programsScreenOf(root), "program-list-view")[0],
          "Usuń",
        ),
        "click",
      ),
    expected: (start) => deleteProgram(start, 1).state,
  },
  {
    name: "„Zapisz w programie”",
    start: changedCopy,
    act: (root) => fire(buttonNamed(root, "Zapisz w programie"), "click"),
    expected: (start) => saveCopyIntoProgram(start).state,
  },
  {
    // The name field of the copy's save is a field of React: each step runs in an act of its own.
    name: "„Zapisz jako nowy program”",
    start: changedCopy,
    ownActs: true,
    act: async (root) => {
      await press(buttonNamed(root, "Zapisz jako nowy program"));
      await typeInto(inputLabelled(root, "Nazwa programu"), "Las");
      await press(buttonNamed(root, "Zapisz"));
    },
    expected: (start) => saveCopyAsNewProgram(start, "Las").state,
  },
  {
    name: "„Porzuć zmiany”",
    start: changedCopy,
    act: (root) => fire(buttonNamed(root, "Porzuć zmiany"), "click"),
    expected: (start) => discardCopyChanges(start).state,
  },
  {
    name: "„Przełącz postać na ten program”",
    start: pausedRun,
    act: (root) => {
      pickOn(listLabelled(root, "Program:"), "2");
      fire(buttonNamed(root, "Przełącz postać na ten program"), "click");
    },
    expected: (start) => switchProgram(start, 2).state,
  },
  {
    name: "creating a character",
    start: twoPrograms,
    ownActs: true,
    act: async (root) => {
      // A team that holds a character opens the field with the closed tile „+ nowa postać” first.
      const add = buttonNamed(root, "+ nowa postać");
      if (add !== undefined) await press(add);
      inputLabelled(root, "Imię nowej postaci").value = "Ola";
      await press(buttonNamed(root, "Załóż"));
    },
    expected: (start) => createCharacter(start, "Ola").state,
  },
  {
    // The program is picked for the character picked in the card „Wyślij na wyprawę” (D-170).
    name: "the pick of the program in the card „Wyślij na wyprawę”",
    start: twoPrograms,
    hash: "#/mapy/forest",
    act: (root) => pickOn(listLabelled(root, "Program: Ala"), "2"),
    expected: (start) => pickProgram(start, 1, 2).state,
  },
  {
    // „Puść w pętlę” judges the program of the list first (D-243), and a judging changes no game
    // state, so the game saves nothing for it; the program Ala's list shows, 2, does not solve all
    // twelve seeds of Las, so the earning loop starts at the second click, „Puść mimo to”, and the
    // one save the case sees is the save of that start, of the state before the judging with the
    // loop started.
    name: "„Puść w pętlę”: its judging saves nothing, and the start at the second click",
    start: solvedAla,
    hash: "#/mapy/forest",
    ownActs: true,
    act: async (root) => {
      await press(buttonLabelled(root, "Puść w pętlę: Ala, mapa Las"));
      await inAct(async () => mock.timers.tick(100));
      await press(buttonLabelled(root, "Puść mimo to: Ala, mapa Las"));
    },
    // The start takes the real date as its time, and the list shows program 2.
    expected: (start) =>
      startLoop(
        start,
        { mapId: "forest", characterId: 1, programId: 2 },
        CLOCK_MS,
      ).state,
  },
  {
    // Siedziba keeps the line of an earning loop with its „Zatrzymaj”.
    name: "„Zatrzymaj” in Siedziba",
    start: () => loopingAla(false),
    act: (root) => fire(buttonNamed(root, "Zatrzymaj"), "click"),
    check: (game) => {
      assert.equal(game.loops[1], undefined);
      assert.notEqual(game.stoppedLoops[1], undefined);
    },
  },
  {
    name: "„Zatrzymaj” on the screen Postać",
    start: () => loopingAla(false),
    hash: "#/postac/1",
    act: (root) =>
      fire(
        buttonLabelled(byClass(root, "character-screen")[0], "Zatrzymaj: Ala"),
        "click",
      ),
    check: (game) => {
      assert.equal(game.loops[1], undefined);
      assert.notEqual(game.stoppedLoops[1], undefined);
    },
  },
  {
    name: "„Wejdź jako {imię} →”",
    start: twoPrograms,
    hash: "#/mapy/forest",
    act: (root) => fire(buttonNamed(root, "Wejdź jako Ala →"), "click"),
    // The send takes the real date as its time, so its seed is not this case's to write.
    check: (game) => {
      assert.equal(game.run.mapId, "forest");
      assert.equal(game.run.character.id, 1);
    },
  },
  {
    name: "„Restart”",
    start: pausedRun,
    act: (root) => fire(buttonNamed(root, "Restart"), "click"),
    expected: (start) => restart(start).state,
  },
  {
    name: "„Zakończ”",
    start: pausedRun,
    act: (root) => fire(buttonNamed(root, "Zakończ"), "click"),
    expected: (start) => end(start).state,
  },
  {
    name: "„Wznów”",
    start: pausedRun,
    act: (root) => fire(buttonNamed(root, "Wznów"), "click"),
    expected: (start) => setPaused(start, false).state,
  },
  {
    name: "a pace",
    start: pausedRun,
    act: (root) => fire(buttonNamed(root, "2×"), "click"),
    expected: (start) => setPace(start, 2).state,
  },
];

// D-211, D-248. Catches `keep()` writing a document with no save time, which the
// sign-in would refuse and start anew, a moment older than the reading it makes, and a stamp written
// into the view's state, which the saver's comparison would take for a change.
test("the document kept for the same account holds the moment of its reading and loads, and the view's state stays what it was", async () => {
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  await onPage(async () => {
    let current = CLOCK_MS;
    const date = mock.method(Date, "now", () => current);
    try {
      const { createGameView } =
        await import("../../dist/browser/view/game-view.js");
      const held = heldClient();
      // Inside act: the game holds a React root, the list of programs on Programy.
      const view = await inAct(() =>
        createGameView({
          client: held.client,
          state: withCharacter(),
          revision: 3,
          address: fakeAddress(),
          entry: "address",
          onScreen: () => {},
          onConflict: () => {},
          onOutdated: () => {},
          onSignedOut: () => {},
        }),
      );
      current = CLOCK_MS + 5_000;
      const kept = view.keep();
      assert.equal(kept.revision, 3);
      assert.equal(kept.document.game.saveTimeMs, CLOCK_MS + 5_000);
      assert.deepEqual(loadSavedGame(kept.document), {
        ok: true,
        state: { ...withCharacter(), saveTimeMs: CLOCK_MS + 5_000 },
      });

      mock.timers.tick(30_000);
      await settle();
      assert.deepEqual(waitingCalls(held), [], "keep() changes no state");
      await inAct(() => view.dispose());
    } finally {
      date.mock.restore();
    }
  });
});

// D-207's list of acts. Catches an act of the player whose change is left to the next
// 30-second check or to the hidden page, and an act that changes nothing sending a save.
test("each act of the player that changes the game state is saved at once, and one that changes nothing sends nothing", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace"
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439)."
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
  // The clock reads no real time, so an act that starts the map run again leaves no carried time.
  Object.defineProperty(globalThis, "performance", {
    configurable: true,
    value: handClock(() => 0),
  });
  try {
    for (const { name, start, hash, ownActs, act, expected, check } of ACTS) {
      await onPage(async ({ root }) => {
        const held = heldClient();
        const begun = start();
        await startPage(held, fakeAddress(hash ?? ""));
        await held.answer("currentAccount", ACCOUNT);
        await held.answer("loadSavedGame", saveOf(begun, 4));
        assert.deepEqual(waitingCalls(held), [], `${name}: precondition`);
        // Inside act: a send and „Zakończ” change the screen, and the bar redraws with React.
        await (ownActs ? act(root) : inAct(() => act(root)));
        await settle();
        assert.deepEqual(waitingCalls(held), ["saveGame"], name);
        const [sent] = argsOf(held, "saveGame");
        assert.equal(sent.basedOn, 4, name);
        // D-248: the document holds the clock's moment, the state does not.
        if (expected)
          assert.deepEqual(
            sent.game,
            plain({ ...expected(caughtUp(begun)), saveTimeMs: CLOCK_MS }),
            name,
          );
        else check(sent.game, begun);
      });
    }
  } finally {
    Object.defineProperty(globalThis, "performance", saved);
  }

  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(pausedRun(), 4));
    // Without a map run the pause changes nothing (setPaused). The header in React draws nothing
    // without a map run, so the pause pressed without a map run is the „Wznów” the hidden screen of
    // a map run still holds after „Zakończ” ended its map run (D-281).
    await inAct(() => fire(buttonNamed(root, "Zakończ"), "click"));
    await settle();
    assert.deepEqual(
      waitingCalls(held),
      ["saveGame"],
      "precondition: „Zakończ” saved",
    );
    await held.answer("saveGame", { kind: "saved", revision: 5 });
    const resume = buttonNamed(byClass(root, "run-screen")[0], "Wznów");
    assert.equal(shown(resume), false, "precondition: the screen is hidden");
    // Inside act: the click reaches the screen's React tree.
    await inAct(() => fire(resume, "click"));
    await settle();
    assert.deepEqual(waitingCalls(held), []);
  });
});

/** A game whose map run passes one game minute before Ala, who has practice, dies of cold. */
function lastMinute() {
  const bare = passing();
  let state = {
    ...bare,
    team: {
      ...bare.team,
      characters: bare.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.entries(character.skills).map(([id, skill]) => [
            id,
            { ...skill, practice: skill.practice + 1 },
          ]),
        ),
      })),
    },
  };
  for (let round = 0; round < 1000; round += 1) {
    const next = advanceMinutes(setPaused(state, false).state, 1).state;
    if (mapRunEnded(next.run)) break;
    state = next;
  }
  return state;
}

// D-207, D-221. Catches a death left unsaved until the next 30-second check, and a death
// saved unsettled, which the next load would refuse.
test("a game minute that ends the map run in a death is saved at once, settled", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death"
  // decision: D-221 "Whoever passes game time gives the result to that function at once, with a moment of the browser's clock, so the game state the browser view holds, draws and saves holds a settled death"
  await onPage(async ({ root }) => {
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let now = 0;
    // The clock measures real time; this case moves it on by hand.
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => now),
    });
    try {
      const held = heldClient();
      await startPage(held);
      await held.answer("currentAccount", ACCOUNT);
      await held.answer("loadSavedGame", saveOf(lastMinute(), 4));
      await press(buttonNamed(root, "Wznów"));
      await settle();
      await held.answer("saveGame", { kind: "saved", revision: 5 });
      assert.deepEqual(waitingCalls(held), []);

      // Five real seconds at 1× are five game minutes; the first of them ends in the death.
      now += 5_000;
      await inAct(() => mock.timers.tick(200));
      await settle();
      const [sent] = argsOf(held, "saveGame");
      assert.equal(sent.basedOn, 5);
      assert.equal(sent.game.run.death.cause, "cold");
      // A new team holds every use, so this death spends the first.
      assert.deepEqual(sent.game.run.deathSettlement, {
        kind: "resurrectionUsed",
        usesSpent: 1,
      });
      assert.equal(sent.game.team.resurrectionUsesSpent, 1);
    } finally {
      Object.defineProperty(globalThis, "performance", saved);
    }
  });
});

// D-96. Catches a new game built when the saved game state cannot be had, a retry that asks for the
// save alone, and a 401 read as a failure. D-259: the card shows one form.
test("a failed or uncertain answer for the saved game state shows the warning with retry, which asks both again; no session shows the forms", async () => {
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  // decision: D-259 "The login card opens on „Zaloguj się”."
  const answers = {
    "no connection": NO_CONNECTION,
    "a server error": {
      ok: false,
      failure: {
        kind: "refused",
        status: 500,
        code: null,
        message: "Serwer nie mógł.",
      },
    },
    "an unexpected answer": {
      ok: false,
      failure: { kind: "unexpected", status: 200, message: "Serwer nie mógł." },
    },
  };
  for (const [name, answer] of Object.entries(answers)) {
    await onPage(async ({ root, intervals }) => {
      const held = heldClient();
      await startPage(held);
      await held.answer("currentAccount", ACCOUNT);
      await held.answer("loadSavedGame", answer);
      assert.deepEqual(
        shownAlerts(root).map((alert) => alert.textContent),
        [answer.failure.message],
        name,
      );
      assert.equal(gameShown(root), false, name);
      assert.equal(intervals.size, 0, name);
      assert.deepEqual(forms(root), {}, name);
      await press(buttonNamed(root, "Spróbuj ponownie"));
      await settle();
      assert.deepEqual(waitingCalls(held), ["currentAccount"], name);
      await held.answer("currentAccount", ACCOUNT);
      assert.deepEqual(waitingCalls(held), ["loadSavedGame"], name);
      await held.answer("loadSavedGame", NO_SAVE);
      assert.equal(gameShown(root), true, name);
    });
  }
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SESSION);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
    assert.equal(gameShown(root), false);
  });
});

// D-96, D-206. Catches a discarded save loaded, the sentence of another version for a save with no
// version or game to read, the sentence missing or under the confirmation notice, and the discarded
// save left on the server to come back at the next sign-in.
test("a discarded save starts a new game with its one-time sentence above it, after a confirmation notice, and saves the new game at once on the server's revision", async () => {
  // decision: D-156 "The game page the link opens sends the token to the account server in a request meeting D-104, also without a session, and shows „Potwierdzanie adresu…” in `text-secondary`, then „Adres e-mail potwierdzony.” in `positive`, „Odnośnik jest nieważny albo wygasł.” in `warning`, or, when the request gets neither answer, the account client's sentence of its failure in `warning` with the token kept in the page's address for a reload, above the account forms for a signed-out player and above the game for a signed-in one"
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry. Spróbuj ponownie.” in `warning`; a saved game state that the game discards whole (D-206) — of a version it does not carry, or with no version or no game it can read — starts a new game, above which stands once, in `warning`, „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.” for the first and „Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.” for the others."
  // decision: D-206 "The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew"
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
  for (const [name, save, sentence] of [
    [
      "a version older than the first carried",
      saveOf(withCharacter(), 7, 23),
      OTHER_VERSION,
    ],
    [
      "a version above the current one",
      saveOf(withCharacter(), 7, VERSION + 1),
      OTHER_VERSION,
    ],
    ["no version", { ok: true, value: { revision: 7, game: {} } }, DAMAGED],
    [
      "a game that is no object",
      { ok: true, value: { version: VERSION - 1, revision: 7, game: 5 } },
      DAMAGED,
    ],
  ]) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      await startPage(held, fakeAddress(LINK));
      await held.answer("confirmEmail", CONFIRMED);
      await held.answer("currentAccount", ACCOUNT);
      await held.answer("loadSavedGame", save);
      const main = mainOf(root);
      const sentences = shownSentences(main);
      assert.deepEqual(
        sentences.map((element) => element.textContent),
        ["Adres e-mail potwierdzony.", sentence],
        name,
      );
      const [, refusal] = sentences;
      assert.equal(refusal.classList.contains("page-notice"), true, name);
      assertInOrder(main, [...sentences, gameElementOf(main)]);
      assert.ok(shown(byClass(root, "headquarters")[0]), name);
      assert.deepEqual(
        argsOf(held, "saveGame"),
        [markedSubmission(newGame(CLOCK_MS), 7)],
        name,
      );
      await held.answer("saveGame", { kind: "saved", revision: 8 });
      assert.deepEqual(pageNotices(root), [sentence], name);
      assert.equal(saveLine(root), null, name);
    });
  }
});

// D-208: the line stands under the menu bar and not in the menu „Konto”. Catches the failure shown nowhere or only in the closed menu, no
// retry, and the sentence left after a save succeeds.
test("a failed save shows its line under the menu bar, outside the menu „Konto”, and a retry that succeeds clears it", async () => {
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", UNCONFIRMED_ACCOUNT);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    assert.equal(saveLine(root), null, "hidden while it says nothing");
    await press(buttonNamed(root, "4×"));
    await settle();
    await held.answer("saveGame", {
      kind: "failed",
      failure: NO_CONNECTION.failure,
    });
    const line = saveLine(root);
    assert.equal(
      line.textContent,
      "Nie udało się zapisać postępu. Gra spróbuje ponownie.",
    );
    assert.deepEqual(
      byClass(line, "form-warning")
        .filter(shown)
        .map((sentence) => sentence.textContent),
      ["Nie udało się zapisać postępu. Gra spróbuje ponownie."],
      "the line's sentence in warning",
    );
    const header = childrenOf(root).find(
      (child) => child.localName === "header",
    );
    const shownInHeader = childrenOf(header).filter(shown);
    const [bar] = shownInHeader;
    assert.ok(bar.classList.contains("menu-bar-host"), "the bar stands first");
    assert.deepEqual(
      shownInHeader.map((child) => child.classList.contains("save-line")),
      [false, true],
      "the line stands under the bar",
    );
    assert.equal(
      byClass(bar, "account-menu").some((menu) => menu.contains(line)),
      false,
      "the line is no part of the menu",
    );
    assert.equal(menuIsOpen(root), false, "it shows with the menu closed");

    mock.timers.tick(5_000);
    await settle();
    assert.deepEqual(argsOf(held, "saveGame"), [
      submission({ ...passing(), paused: true, pace: 4 }, 4),
    ]);
    await held.answer("saveGame", { kind: "saved", revision: 5 });
    assert.equal(saveLine(root), null);
  });
});

// D-209. Catches the lost game kept on screen or running, the server's save not asked
// for, the sentence missing or not leaving at the first successful save, and a refused save on that
// path read as a conflict.
test("a conflict drops the game, asks for the server's save and builds from it with its sentence in the header until a save succeeds; a refused one there starts anew", async () => {
  // decision: D-209 "The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save, and plays on from the loaded state, saving as D-207 gives"
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”"
  // decision: D-206 "The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew"
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    await press(buttonNamed(root, "4×"));
    await settle();
    await held.answer("saveGame", { kind: "conflict" });
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0);
    assert.deepEqual(waitingCalls(held), ["loadSavedGame"]);
    assert.ok(shown(byClass(root, "session-check-text")[0]));
    assertNameAloneOnBar(root, "no game stands");

    await held.answer("loadSavedGame", saveOf({ ...passing(), pace: 2 }, 6));
    assert.equal(gameShown(root), true);
    assert.ok(shown(buttonNamed(root, "Wznów")));
    assert.ok(buttonNamed(root, "2×").classList.contains("selected"));
    assert.equal(saveLine(root).textContent, CONFLICT);
    assert.deepEqual(
      waitingCalls(held),
      [],
      "the loaded game waits for an act",
    );

    await press(buttonNamed(root, "8×"));
    await settle();
    assert.deepEqual(argsOf(held, "saveGame"), [
      submission({ ...passing(), paused: true, pace: 8 }, 6),
    ]);
    await held.answer("saveGame", { kind: "saved", revision: 7 });
    assert.equal(saveLine(root), null);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    await press(buttonNamed(root, "4×"));
    await settle();
    await held.answer("saveGame", { kind: "conflict" });
    // D-206: a version older than the first carried one is discarded.
    await held.answer("loadSavedGame", saveOf(withCharacter(), 6, 23));
    assert.deepEqual(pageNotices(root), [OTHER_VERSION]);
    assert.equal(saveLine(root), null);
    assert.deepEqual(argsOf(held, "saveGame"), [
      markedSubmission(newGame(CLOCK_MS), 6),
    ]);
  });
});

// D-209, D-96. Catches a game carried from the save that won the conflict without the sentence of
// the other browser, without its own notice, or saved without the mark.
test("a conflict whose server's save is of an older version gives the carried game under both sentences, saved at once with the mark", async () => {
  // decision: D-209 "The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save"
  // decision: D-96 "Above a carried game (D-206) stands once a notice that begins „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”"
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    await press(buttonNamed(root, "4×"));
    await settle();
    await held.answer("saveGame", { kind: "conflict" });
    await held.answer("loadSavedGame", saveOf(passing(), 6, VERSION - 1));

    assert.equal(gameShown(root), true);
    const notices = pageNotices(root);
    assert.equal(notices.length, 1);
    assert.ok(
      notices[0].startsWith(
        "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.",
      ),
    );
    assert.equal(saveLine(root).textContent, CONFLICT);
    const saves = argsOf(held, "saveGame");
    assert.equal(saves.length, 1, "the carried game is saved at once");
    assert.equal(saves[0].basedOn, 6);
    assert.equal(saves[0].afterRefusedLoad, true);
  });
});

// D-97. Catches a session ended after a failed save, a logout held back by a refusal that is for
// good, the update sentence missing, and the expiry path skipped at logout. D-259, D-261: one form
// stands, and the sentence stands in the card, in `confirmation-notice`.
test("„Wyloguj” saves first and goes on, stays or ends each way its save's outcome gives", async () => {
  // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”, first saves the current game state on the server while it reads „Wylogowywanie…”, and then ends only this browser's server-side session"
  // decision: D-97 "When that save fails for want of a connection or by an error of the server, logout does not happen and the game stays with „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.” in `warning`; when the server refuses the save as based on an earlier save than another browser's (D-209) or as too large (D-208), logout goes on; when it refuses it as of a lower version (D-210), and when the tab had already stopped saving after that refusal, logout goes on and the account forms show „Gra została zaktualizowana. Odśwież stronę.” in `warning` above them; and when it answers that there is no session, the game ends as D-211 gives"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure"
  // decision: D-211 "When the server answers a save of the game state that there is no session, whatever ended it — an expiry, a block of the account (D-137) or a password reset (D-138) — the game leaves the screen and its time stops, the account forms return with „Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.”"
  // decision: D-259 "The login card opens on „Zaloguj się”."
  const outcomes = [
    ["saved", { kind: "saved", revision: 5 }, null],
    ["a conflict", { kind: "conflict" }, null],
    ["too large", { kind: "too-large" }, null],
    ["outdated", { kind: "outdated" }, OUTDATED],
  ];
  for (const [name, outcome, sentence] of outcomes) {
    await onPage(async ({ root, intervals }) => {
      const held = heldClient();
      await loggingOutPage(held);
      await held.answer("saveGame", outcome);
      assert.deepEqual(waitingCalls(held), ["logout"], name);
      assert.equal(gameShown(root), true, `${name}: the game stays meanwhile`);
      await held.answer("logout", { ok: true, value: null });
      assert.equal(gameShown(root), false, name);
      assert.equal(intervals.size, 0, name);
      assert.deepEqual(
        noticeTexts(root),
        sentence === null ? [] : [sentence],
        name,
      );
      assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"], name);
    });
  }

  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const logout = await loggingOutPage(held);
    await held.answer("saveGame", {
      kind: "failed",
      failure: NO_CONNECTION.failure,
    });
    assert.deepEqual(waitingCalls(held), [], "no logout after a failed save");
    assert.equal(gameShown(root), true);
    assert.equal(intervals.size, GAME_INTERVALS);
    assert.equal(
      saveLine(root).textContent,
      "Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.",
    );
    assert.equal(logout.textContent, "Wyloguj");
    assert.equal(logout.disabled, false);
    assert.equal(pageDocument().activeElement, logout);
    // D-97, D-208: the sentence of the failed save stands under the bar, not in the menu „Konto”.
    assert.equal(menuIsOpen(root), true);
    assert.deepEqual(menuSentences(root), []);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    await loggingOutPage(held);
    await held.answer("saveGame", { kind: "signed-out" });
    assert.deepEqual(waitingCalls(held), [], "no logout without a session");
    assert.deepEqual(noticeTexts(root), [EXPIRED]);
    await signIn(held, ACCOUNT);
    assert.deepEqual(argsOf(held, "saveGame"), [
      submission({ ...passing(), paused: true }, 4),
    ]);
  });
});

// D-97, D-210. Catches a stopped tab trying to save before logout, and the forms without the
// sentence of the update. D-261: the sentence stands in the card.
test("a tab that stopped saving as outdated logs out without a save and shows the update sentence above the form in the card", async () => {
  // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”, first saves the current game state on the server while it reads „Wylogowywanie…”, and then ends only this browser's server-side session; a tab that stopped saving after the refusal of D-210 ends it without saving"
  // decision: D-97 "When that save fails for want of a connection or by an error of the server, logout does not happen and the game stays with „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.” in `warning`; when the server refuses the save as based on an earlier save than another browser's (D-209) or as too large (D-208), logout goes on; when it refuses it as of a lower version (D-210), and when the tab had already stopped saving after that refusal, logout goes on and the account forms show „Gra została zaktualizowana. Odśwież stronę.” in `warning` above them"
  // decision: D-210 "The tab whose save it refuses so shows „Gra została zaktualizowana. Odśwież stronę.” in `warning` on the header line of D-208 and saves nothing more, while the game stays on its screen"
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-261 "The one sentence of the page that D-97, D-156, D-160, D-211 and D-225 put above the account forms stands in the login card, above the switch, and above the form where no switch stands."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    await press(buttonNamed(root, "4×"));
    await settle();
    await held.answer("saveGame", { kind: "outdated" });
    assert.equal(gameShown(root), true, "the game stays");
    assert.equal(saveLine(root).textContent, OUTDATED);

    await press(await logoutOf(root));
    await settle();
    assert.deepEqual(waitingCalls(held), ["logout"]);
    await held.answer("logout", { ok: true, value: null });
    assert.deepEqual(noticeTexts(root), [OUTDATED]);
    assertAboveTheForm(root, noticeOf(root)[0]);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
  });
});

// D-97, D-211. Catches the expiry path started while the logout's request is under way, and a
// logout that does not happen leaving the save's 401 unanswered.
test("a save that finds no session while the logout's request is under way waits for its answer: a logout ends it, an uncertain one then takes the expiry path", async () => {
  // decision: D-211 "When the server answers a save of the game state that there is no session, whatever ended it — an expiry, a block of the account (D-137) or a password reset (D-138) — the game leaves the screen and its time stops, the account forms return with „Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.”"
  for (const [name, answer] of [
    ["a confirmed logout", { ok: true, value: null }],
    ["an uncertain logout", NO_CONNECTION],
  ]) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      await loggingOutPage(held);
      await held.answer("saveGame", { kind: "saved", revision: 5 });
      assert.deepEqual(waitingCalls(held), ["logout"], name);
      // The player acts while the server ends the session; that save finds none. The click lies
      // outside the menu „Konto”, which stood open, so it closes the menu too, and React sees it.
      await press(buttonNamed(root, "8×"));
      assert.equal(
        menuIsOpen(root),
        false,
        `${name}: the click outside closes it`,
      );
      assert.deepEqual(argsOf(held, "saveGame"), [
        submission({ ...passing(), paused: true, pace: 8 }, 5),
      ]);
      await held.answer("saveGame", { kind: "signed-out" });
      assert.equal(gameShown(root), true, `${name}: the logout decides`);
      assert.deepEqual(forms(root), {}, name);

      await held.answer("logout", answer);
      assert.equal(gameShown(root), false, name);
      if (answer.ok) {
        assert.deepEqual(noticeTexts(root), [], name);
        await signIn(held, ACCOUNT);
        assert.deepEqual(waitingCalls(held), ["loadSavedGame"], name);
      } else {
        assert.deepEqual(noticeTexts(root), [EXPIRED], name);
        await signIn(held, ACCOUNT);
        assert.deepEqual(
          argsOf(held, "saveGame"),
          [submission({ ...passing(), paused: true, pace: 8 }, 5)],
          name,
        );
      }
    });
  }
});
