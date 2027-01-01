// The game saver (D-207, D-208, D-209, D-210, D-211, D-97). These tests run the saver with a client
// the test answers, Node's mocked timers and a hand-made document model: they prove when it sends,
// what it sends and what it shows and reports for each outcome, never real events or rendering
// (D-88). Each document holds the clock's moment as its save time (D-248).
import assert from "node:assert/strict";
import { mock, test } from "node:test";
import {
  createCharacter,
  end,
  newGame,
  passRealTime,
  send,
  setPace,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { startJourney } from "../../dist/browser/sim/journey.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { createGameSaver } from "../../dist/browser/view/game-saver.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

// --- a document model with just what the saver listens to ----------------------------------

const fakeDocument = {
  visibilityState: "visible",
  listeners: new Map(),
  addEventListener(type, listener) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(listener);
  },
  removeEventListener(type, listener) {
    this.listeners.get(type)?.delete(listener);
  },
  /** The page becomes hidden or visible again, as a browser tells it. */
  turn(state) {
    this.visibilityState = state;
    for (const listener of this.listeners.get("visibilitychange") ?? [])
      listener({ type: "visibilitychange" });
  },
};

async function settle() {
  for (let round = 0; round < 10; round += 1) await Promise.resolve();
}

/**
 * Runs `body` on the hand-made document under Node's mocked timers, with the timers still
 * registered counted, so a disposed saver can be seen to leave none behind.
 */
async function onPage(body) {
  const saved = globalThis.document;
  globalThis.document = fakeDocument;
  fakeDocument.visibilityState = "visible";
  fakeDocument.listeners = new Map();
  mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
  const real = {
    setInterval: globalThis.setInterval,
    clearInterval: globalThis.clearInterval,
    setTimeout: globalThis.setTimeout,
    clearTimeout: globalThis.clearTimeout,
  };
  const live = new Set();
  globalThis.setInterval = (...args) => {
    const id = real.setInterval(...args);
    live.add(id);
    return id;
  };
  globalThis.clearInterval = (id) => {
    live.delete(id);
    real.clearInterval(id);
  };
  globalThis.setTimeout = (callback, ...rest) => {
    const id = real.setTimeout(
      () => {
        live.delete(id);
        callback();
      },
      ...rest,
    );
    live.add(id);
    return id;
  };
  globalThis.clearTimeout = (id) => {
    live.delete(id);
    real.clearTimeout(id);
  };
  try {
    await body(live);
  } finally {
    Object.assign(globalThis, real);
    mock.timers.reset();
    globalThis.document = saved;
  }
}

/**
 * A client whose saves the test answers when it chooses, in the order they were sent, and so its
 * fetches of the server's save, counted in `loads`.
 */
function heldClient() {
  const sent = [];
  const waiting = [];
  const fetches = [];
  const held = {
    client: {
      saveGame(submission) {
        sent.push(submission);
        return new Promise((resolve) => waiting.push(resolve));
      },
      loadSavedGame() {
        held.loads += 1;
        return new Promise((resolve) => fetches.push(resolve));
      },
    },
    sent,
    waiting,
    loads: 0,
    async answerLoad(result) {
      assert.ok(fetches.length > 0, "no fetch is waiting");
      fetches.shift()(result);
      await settle();
    },
    async answer(outcome) {
      assert.ok(waiting.length > 0, "no save is waiting");
      waiting.shift()(outcome);
      await settle();
    },
  };
  return held;
}

/** The real date the page's clock reads, unless a case moves it on. */
const CLOCK_MS = 1_760_000_000_000;

/**
 * The page's one game state: `read` passes real time first and takes the real date as the clock's
 * moment, as the page's clock does at each reading.
 */
function gameOf(state) {
  const game = {
    state,
    realMsPerRead: 0,
    dateMs: CLOCK_MS,
    momentMs: CLOCK_MS - 1,
    read() {
      game.momentMs = game.dateMs;
      const result = passRealTime(game.state, game.realMsPerRead);
      // The page keeps a result only when it differs (store.apply).
      if (result.state !== game.state) game.state = result.state;
      return game.state;
    },
    act(result) {
      game.state = result.state;
    },
  };
  return game;
}

/** The callbacks of the page, counted. */
function pageCalls() {
  const calls = { conflict: 0, outdated: 0, signedOut: 0 };
  return {
    calls,
    onConflict: () => (calls.conflict += 1),
    onOutdated: () => (calls.outdated += 1),
    onSignedOut: () => (calls.signedOut += 1),
  };
}

/** A manual map run passes: one present, not ended, not paused (D-207). */
const runPasses = (state) =>
  state.run !== null && !mapRunEnded(state.run) && !state.paused;

function saverOf(held, game, revision = 3, extra = {}) {
  const page = pageCalls();
  const saver = createGameSaver({
    client: held.client,
    read: () => game.read(),
    moment: () => game.momentMs,
    runPasses: () => runPasses(game.state),
    state: game.state,
    revision,
    onConflict: page.onConflict,
    onOutdated: page.onOutdated,
    onSignedOut: page.onSignedOut,
    ...extra,
  });
  return { saver, calls: page.calls };
}

/**
 * What a save of `state` sends, written out from the document of the saved game state, stamped with
 * the clock's moment: every document holds it (D-248).
 */
function submissionOf(state, basedOn) {
  const { version, game } = savedGame(state);
  return { version, basedOn, game: { ...game, saveTimeMs: CLOCK_MS } };
}

const withCharacter = () =>
  createCharacter(withEdgeSolved(newGame()), "Ala").state;
/** A game whose map run passes: sent at the real date 0, unpaused. */
const passing = () =>
  send(withCharacter(), { mapId: "forest", characterId: 1 }, 0).state;

const SAVED = (revision) => ({ kind: "saved", revision });
const FAILED = {
  kind: "failed",
  failure: {
    kind: "unreachable",
    reason: "network",
    message: "Brak połączenia z serwerem. Spróbuj ponownie.",
  },
};
const RETRYING = "Nie udało się zapisać postępu. Gra spróbuje ponownie.";

// --- one request at a time -------------------------------------------------------------------

test("a moment during a request in flight sends once more, after the answer, with the state of that time", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    const first = game.state;
    saver.moment();
    assert.equal(held.sent.length, 1);

    game.act(setPace(game.state, 4));
    saver.moment();
    game.act(setPace(game.state, 8));
    saver.moment();
    await settle();
    assert.equal(
      held.sent.length,
      1,
      "nothing more goes while one is in flight",
    );

    const latest = game.state;
    await held.answer(SAVED(4));
    assert.equal(held.sent.length, 2, "the moments meanwhile send once");
    assert.deepEqual(held.sent[0], submissionOf(first, 3));
    assert.deepEqual(held.sent[1], submissionOf(latest, 4));
    saver.dispose();
  });
});

// --- the outcomes ----------------------------------------------------------------------------

const TOO_LARGE =
  "Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.";
const CONFLICT =
  "Gra została zapisana w innej przeglądarce. Wczytano ten zapis.";
const OUTDATED = "Gra została zaktualizowana. Odśwież stronę.";
const LOGOUT_FAILED =
  "Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.";

/** The header sentence the saver stands for, or null while it stands for none. */
function sentenceOf(saver) {
  return saver.sentence();
}

test("a save that succeeds keeps its revision for the next save and takes away the sentence that stood from a conflict", async () => {
  // decision: D-209 "The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save"
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game, 3, { afterConflict: true });
    assert.equal(sentenceOf(saver), CONFLICT);
    saver.moment();
    await held.answer(SAVED(4));
    assert.equal(sentenceOf(saver), null);
    assert.equal(saver.revision(), 4);
    saver.moment();
    assert.equal(held.sent[1].basedOn, 4);
    saver.dispose();
  });
});

test("a failed save shows that the game retries, and the retries follow after 5, 10 and 20 s and then every 30 s, each with the state of its time", async () => {
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment"
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    await held.answer(FAILED);
    assert.equal(sentenceOf(saver), RETRYING);

    // Real milliseconds after each failure, written out from D-208: 5, 10, 20, 30 and 30 s. The
    // state changes only in the last millisecond, so each retry sends the state of its time; no
    // manual map run passes, so the 30-second rhythm stays silent.
    const waits = [5_000, 10_000, 20_000, 30_000, 30_000];
    for (const [index, wait] of waits.entries()) {
      mock.timers.tick(wait - 1);
      assert.equal(held.sent.length, index + 1, `no retry before ${wait} ms`);
      game.act(setPace(game.state, index % 2 === 0 ? 2 : 4));
      mock.timers.tick(1);
      assert.equal(held.sent.length, index + 2, `a retry at ${wait} ms`);
      // D-248: each retry's document is stamped too.
      assert.deepEqual(held.sent.at(-1).game, submissionOf(game.state, 0).game);
      await held.answer(FAILED);
      assert.equal(sentenceOf(saver), RETRYING);
    }
    saver.dispose();
  });
});

test("a moment while a retry waits sends at once, and its failure waits for the next step of the rhythm", async () => {
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    await held.answer(FAILED);
    mock.timers.tick(2_000);
    game.act(setPace(game.state, 2));
    saver.moment();
    assert.equal(held.sent.length, 2);
    await held.answer(FAILED);
    // The second failure in a row waits 10 s, and the retry the moment replaced does not come.
    mock.timers.tick(9_999);
    assert.equal(held.sent.length, 2);
    mock.timers.tick(1);
    assert.equal(held.sent.length, 3);
    await held.answer(SAVED(4));
    assert.equal(sentenceOf(saver), null);
    // A success ends the run of failures: the next failure waits 5 s again.
    saver.moment();
    await held.answer(FAILED);
    mock.timers.tick(4_999);
    assert.equal(held.sent.length, 4);
    mock.timers.tick(1);
    assert.equal(held.sent.length, 5);
    saver.dispose();
  });
});

test("a moment during a request that then fails sends once more at once after the answer, not after the retry's wait", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    game.act(setPace(game.state, 2));
    saver.moment();
    await held.answer(FAILED);
    assert.equal(held.sent.length, 2);
    assert.deepEqual(held.sent[1], submissionOf(game.state, 3));
    assert.equal(sentenceOf(saver), RETRYING);
    saver.dispose();
  });
});

test("a save refused as too large shows its sentence and is not retried; a moment, or a check that finds a changed state, tries again", async () => {
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  // decision: D-208 "When the server refuses a save as larger than its limit of D-104, the game does not retry that save but tries again at its next moment of saving, and the same line reads „Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.” in `warning` until a save succeeds"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    await held.answer({ kind: "too-large" });
    assert.equal(sentenceOf(saver), TOO_LARGE);
    mock.timers.tick(120_000);
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 1, "no retry, and nothing changed");

    fakeDocument.turn("visible");
    game.act(setPace(game.state, 2));
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 2, "the hiding check finds the change");
    await held.answer({ kind: "too-large" });
    saver.moment();
    assert.equal(held.sent.length, 3, "a moment sends with nothing changed");
    await held.answer(SAVED(4));
    assert.equal(sentenceOf(saver), null);
    saver.dispose();
  });
});

test("the sentence of a save too large names the journey too while the save holds one, going on or ended", async () => {
  // decision: D-208 "While the saved game state holds a journey, one that ended and waits for „Zakończ” included, the sentence of a save refused as too large reads „Nie udało się zapisać postępu: stan gry jest za duży. Zakończ podróż, zatrzymaj pętle albo usuń niepotrzebne programy.”."
  const going = startJourney(
    { ...withCharacter(), solvedMaps: ["forestDeep"] },
    { characterId: 1 },
    CLOCK_MS,
  ).state;
  assert.ok(going.journey, "precondition: the character set off");
  const ended = {
    ...going,
    journey: { ...going.journey, completion: { minute: 0 }, deposited: [] },
  };
  for (const state of [going, ended])
    await onPage(async () => {
      const held = heldClient();
      const { saver } = saverOf(held, gameOf(state));
      saver.moment();
      await held.answer({ kind: "too-large" });
      assert.equal(
        sentenceOf(saver),
        "Nie udało się zapisać postępu: stan gry jest za duży. Zakończ podróż, zatrzymaj pętle albo usuń niepotrzebne programy.",
      );
      saver.dispose();
    });
});

test("a conflict and a missing session go to the page's callback, and the saver sends nothing more", async () => {
  // decision: D-209 "The browser whose save it refuses so drops its unsaved game state"
  for (const [kind, call] of [
    ["conflict", "conflict"],
    ["signed-out", "signedOut"],
  ]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(passing());
      game.realMsPerRead = 1_000;
      const { saver, calls } = saverOf(held, game);
      saver.moment();
      saver.moment();
      await held.answer({ kind });
      assert.equal(calls[call], 1, kind);
      const all = Object.values(calls).reduce((sum, count) => sum + count);
      assert.equal(all, 1, `${kind}: no other callback`);
      saver.moment();
      mock.timers.tick(60_000);
      fakeDocument.turn("hidden");
      assert.equal(
        held.sent.length,
        1,
        `${kind}: nothing more, the moment meanwhile included`,
      );
      saver.dispose();
    });
  }
});

test("a save refused as outdated shows its sentence, tells the page, and nothing is sent any more", async () => {
  // decision: D-210 "The tab whose save it refuses so shows „Gra została zaktualizowana. Odśwież stronę.” in `warning` on the header line of D-208 and saves nothing more"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(passing());
    game.realMsPerRead = 1_000;
    const { saver, calls } = saverOf(held, game);
    saver.moment();
    await held.answer({ kind: "outdated" });
    assert.equal(sentenceOf(saver), OUTDATED);
    assert.equal(calls.outdated, 1);
    game.act(setPace(game.state, 2));
    saver.moment();
    mock.timers.tick(60_000);
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 1);
    assert.equal(sentenceOf(saver), OUTDATED);
    saver.dispose();
  });
});

// --- the checks for changes ------------------------------------------------------------------

test("an untouched game sends nothing at the 30-second check or at hiding, and sends at the player's first act", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it"
  // D-248: every document is stamped, and the load refuses one that is not.
  const loaded = loadSavedGame(savedGame(withSaveTime(passing(), CLOCK_MS)));
  // Precondition: a loaded map run comes back paused, so real time changes nothing in it.
  assert.ok(loaded.ok && loaded.state.paused);
  const cases = [
    ["a game with no map run", withCharacter(), (s) => setPace(s, 2)],
    ["a game built from a load", loaded.state, (s) => setPaused(s, false)],
  ];
  for (const [name, state, act] of cases) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(state);
      game.realMsPerRead = 1_000;
      const { saver } = saverOf(held, game);
      mock.timers.tick(90_000);
      fakeDocument.turn("hidden");
      assert.equal(held.sent.length, 0, name);

      game.act(act(game.state));
      saver.moment();
      assert.equal(held.sent.length, 1, name);
      assert.deepEqual(held.sent[0], submissionOf(game.state, 3), name);
      saver.dispose();
    });
  }
});

test("a passing map run is saved at the 30-second check and at hiding, and a hiding during a request in flight sends nothing more", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result, every 30 real seconds while a manual map run passes, and once more when the page becomes hidden"
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(passing());
    game.realMsPerRead = 1_000;
    const { saver } = saverOf(held, game);
    mock.timers.tick(29_999);
    assert.equal(held.sent.length, 0);
    mock.timers.tick(1);
    assert.equal(held.sent.length, 1);
    assert.deepEqual(held.sent[0], submissionOf(game.state, 3));
    await held.answer(SAVED(4));

    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 2);
    assert.deepEqual(held.sent[1], submissionOf(game.state, 4));
    fakeDocument.turn("visible");
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 2);
    saver.dispose();
  });
});

// D-207. Catches a rhythm that sends every 30 seconds for earning loops alone, which the player left on
// overnight, and a hidden page or an act that no longer sends.
test("the 30-second check is silent while no manual map run passes, though the state changes at every reading; hiding and an act still send", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result, every 30 real seconds while a manual map run passes, and once more when the page becomes hidden"
  const cases = [
    ["no manual map run", withCharacter()],
    ["a paused manual map run", setPaused(passing(), true).state],
    ["an ended manual map run", end(passing()).state],
  ];
  for (const [name, state] of cases) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(state);
      // Earning loops pass their minutes at each reading: a new state every time.
      game.read = () => (game.state = { ...game.state });
      const { saver } = saverOf(held, game);
      mock.timers.tick(90_000);
      assert.equal(held.sent.length, 0, name);

      fakeDocument.turn("hidden");
      assert.equal(held.sent.length, 1, `${name}: the hidden page sends`);
      await held.answer(SAVED(4));
      fakeDocument.turn("visible");
      game.act(setPace(game.state, 2));
      saver.moment();
      assert.equal(held.sent.length, 2, `${name}: an act sends`);
      saver.dispose();
    });
  }
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(passing());
    game.read = () => (game.state = { ...game.state });
    const { saver } = saverOf(held, game);
    mock.timers.tick(30_000);
    assert.equal(held.sent.length, 1, "a passing manual map run is checked");
    saver.dispose();
  });
});

// --- after a failed save ---------------------------------------------------------------------

// D-207. Catches a hidden page that sends nothing after a failed save because the game state is
// the one that failed, so that a change whose save failed is lost when the tab closes.
test("a page that becomes hidden after a failed save sends the state again with nothing changed since, once, and takes the place of the planned retry", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    await held.answer(FAILED);
    assert.equal(held.sent.length, 1);

    mock.timers.tick(2_000);
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 2, "the hidden page sends at once");
    assert.deepEqual(held.sent[1], submissionOf(game.state, 3));
    fakeDocument.turn("visible");
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 2, "one request waits at a time");

    // The retry planned for 5 s after the first failure is replaced: it does not follow.
    mock.timers.tick(10_000);
    assert.equal(held.sent.length, 2);
    await held.answer(FAILED);
    // The failure of that send is the second in a row: the next retry waits 10 s from its answer.
    mock.timers.tick(9_999);
    assert.equal(held.sent.length, 2);
    mock.timers.tick(1);
    assert.equal(held.sent.length, 3);
    saver.dispose();
  });
});

// D-207, D-208. Catches a rhythm that sends beside the planned retry, two requests for one
// failure, and a rhythm that finds nothing to send after a failed save.
test("a tick of the 30-second rhythm after a failed save sends once with nothing changed since, and the planned retry does not follow it", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes"
  await onPage(async () => {
    const held = heldClient();
    // A manual map run passes and real time changes nothing in it, so no change comes after the failure.
    const game = gameOf(passing());
    const { saver } = saverOf(held, game);
    mock.timers.tick(29_000);
    saver.moment();
    await held.answer(FAILED);
    assert.equal(held.sent.length, 1);

    // The retry stands for 34 000 ms; the rhythm ticks at 30 000 ms.
    mock.timers.tick(1_000);
    assert.equal(held.sent.length, 2, "the rhythm sends at once");
    assert.deepEqual(held.sent[1], submissionOf(game.state, 3));

    mock.timers.tick(4_000);
    assert.equal(
      held.sent.length,
      2,
      "the retry the rhythm replaced does not come",
    );
    await held.answer(FAILED);
    // The second failure in a row waits 10 s, and the rhythm of 60 000 ms is later than that.
    mock.timers.tick(9_999);
    assert.equal(held.sent.length, 2);
    mock.timers.tick(1);
    assert.equal(held.sent.length, 3, "one retry, after 10 s");
    await held.answer(SAVED(4));
    saver.dispose();
  });
});

// D-207, D-208. Catches retries or checks that go on after a success, and a send after a
// success for the save that failed.
test("a success ends the retries: the hidden page and the rhythm send nothing more where nothing changed", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it"
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(passing());
    const { saver } = saverOf(held, game);
    saver.moment();
    await held.answer(FAILED);
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 2);
    await held.answer(SAVED(4));
    assert.equal(sentenceOf(saver), null);

    fakeDocument.turn("visible");
    fakeDocument.turn("hidden");
    mock.timers.tick(120_000);
    assert.equal(held.sent.length, 2, "no retry, no check, nothing sent");
    saver.dispose();
  });
});

// --- the save time ---------------------------------------------------------------------------

/** The document a save sent, as the server hands it back. */
const documentOf = ({ version, game }) => ({ version, revision: 9, game });

// D-248. Catches a document unstamped, which the load refuses, a moment read before
// the reading that sends, so older than the state it stamps, and a stamp written into the state held.
test("each document holds the moment of the reading made for it and loads, and the state held stays what it was", async () => {
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  // decision: D-248 "A game that came from no save holds none, and a game from a save holds the moment of that save"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const start = game.state;
    const { saver } = saverOf(held, game);

    game.dateMs = 1_760_000_000_500;
    saver.moment();
    await held.answer(SAVED(4));
    game.dateMs = 1_760_000_030_000;
    saver.moment();
    await held.answer(FAILED);
    game.dateMs = 1_760_000_035_000;
    mock.timers.tick(5_000);
    await held.answer(SAVED(5));
    game.dateMs = 1_760_000_040_000;
    const report = saver.saveBeforeLogout();
    await held.answer(SAVED(6));
    assert.deepEqual(await report, { kind: "saved" });

    assert.deepEqual(
      held.sent.map((sent) => sent.game.saveTimeMs),
      [
        1_760_000_000_500, 1_760_000_030_000, 1_760_000_035_000,
        1_760_000_040_000,
      ],
    );
    for (const sent of held.sent) {
      const loaded = loadSavedGame(documentOf(sent));
      assert.equal(loaded.ok, true);
      assert.equal(loaded.state.saveTimeMs, sent.game.saveTimeMs);
    }
    assert.equal(game.state, start, "the state held is not replaced");
    assert.equal(game.state.saveTimeMs, null);
    saver.dispose();
  });
});

// D-207, D-248. Catches a stamped state taken for the one last sent, so that the
// comparison by identity finds a change at every check, and a tab that has only loaded sending.
test("a loaded paused game sends nothing, and a save of it changes nothing the 30-second check or the hidden page sees", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it"
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  // decision: D-248 "A game that came from no save holds none, and a game from a save holds the moment of that save"
  const savedMs = CLOCK_MS - 60_000;
  const { state } = loadSavedGame(savedGame(withSaveTime(passing(), savedMs)));
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(state);
    game.realMsPerRead = 1_000;
    const { saver } = saverOf(held, game);
    mock.timers.tick(90_000);
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 0, "nothing after the load");

    fakeDocument.turn("visible");
    saver.moment();
    assert.equal(held.sent[0].game.saveTimeMs, CLOCK_MS);
    await held.answer(SAVED(4));
    mock.timers.tick(90_000);
    fakeDocument.turn("hidden");
    assert.equal(held.sent.length, 1, "nothing more after its save");
    assert.equal(game.state, state);
    assert.equal(game.state.saveTimeMs, savedMs);
    saver.dispose();
  });
});

// --- the mark of the first save after a refused load -----------------------------------------

/** The submission of a marked save: the same document, with the mark beside its three fields. */
const markedOf = (state, basedOn) => ({
  ...submissionOf(state, basedOn),
  afterRefusedLoad: true,
});

test("a saver built after a refused load marks its first save and the retry after a failure, and sends no mark once a save is answered saved", async () => {
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game, 3, { afterRefusedLoad: true });
    saver.moment();
    assert.deepEqual(held.sent[0], markedOf(game.state, 3), "the first save");
    await held.answer(FAILED);
    mock.timers.tick(5_000);
    assert.deepEqual(
      held.sent[1],
      markedOf(game.state, 3),
      "the retry after a failure",
    );
    await held.answer(SAVED(4));
    saver.moment();
    assert.deepEqual(
      held.sent[2],
      submissionOf(game.state, 4),
      "after a stored save, unmarked",
    );
    saver.dispose();
  });
});

test("the mark stays pending after a save answered no session before any stored save, and a stored save ends it", async () => {
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game, 3, { afterRefusedLoad: true });
    saver.moment();
    await held.answer({ kind: "signed-out" });
    assert.equal(calls.signedOut, 1);
    assert.equal(saver.marked(), true, "no save stored: still pending");
    saver.dispose();
  });
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game, 3, { afterRefusedLoad: true });
    saver.moment();
    await held.answer(SAVED(4));
    assert.equal(saver.marked(), false, "a stored save ends it");
    saver.dispose();
  });
});

test("a save refused as too large keeps the mark until a save is answered saved", async () => {
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game, 3, { afterRefusedLoad: true });
    saver.moment();
    await held.answer({ kind: "too-large" });
    saver.moment();
    assert.deepEqual(held.sent[1], markedOf(game.state, 3));
    assert.equal(saver.marked(), true);
    await held.answer(SAVED(4));
    assert.equal(saver.marked(), false);
    saver.dispose();
  });
});

test("a moment waiting behind the marked request is sent after its answer without the mark", async () => {
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game, 3, { afterRefusedLoad: true });
    saver.moment();
    game.act(setPace(game.state, 4));
    saver.moment();
    await held.answer(SAVED(4));
    assert.equal(held.sent.length, 2);
    assert.deepEqual(
      held.sent[1],
      submissionOf(game.state, 4),
      "the moment after the answer",
    );
    saver.dispose();
  });
});

test("a saver built after a refused load marks the save before a logout while no save is stored, also after a conflict", async () => {
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  // decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit"
  for (const extra of [
    { afterRefusedLoad: true },
    { afterConflict: true, afterRefusedLoad: true },
  ]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver } = saverOf(held, game, 0, extra);
      const report = saver.saveBeforeLogout();
      assert.deepEqual(held.sent[0], markedOf(game.state, 0));
      await held.answer(SAVED(1));
      assert.deepEqual(await report, { kind: "saved" });
      saver.dispose();
    });
  }
});

test("a saver built without the mark sends no mark on any save, the retries included", async () => {
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  for (const extra of [{}, { afterRefusedLoad: false }]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver } = saverOf(held, game, 3, extra);
      saver.moment();
      await held.answer(FAILED);
      mock.timers.tick(5_000);
      assert.equal(held.sent.length, 2);
      for (const sent of held.sent) {
        assert.deepEqual(sent, submissionOf(game.state, 3));
      }
      saver.dispose();
    });
  }
});

// --- before logout ---------------------------------------------------------------------------

test("before logout the saver waits for the request in flight, then sends the current state and reports it saved", async () => {
  // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”, first saves the current game state on the server"
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game);
    saver.moment();
    game.act(setPace(game.state, 2));
    let report = null;
    void saver.saveBeforeLogout().then((save) => (report = save));
    await settle();
    assert.equal(held.sent.length, 1);
    await held.answer(SAVED(4));
    assert.equal(held.sent.length, 2);
    assert.deepEqual(held.sent[1], submissionOf(game.state, 4));
    assert.equal(report, null, "no report before the logout's save answers");
    await held.answer(SAVED(5));
    assert.deepEqual(report, { kind: "saved" });
    assert.deepEqual(calls, { conflict: 0, outdated: 0, signedOut: 0 });
    saver.dispose();
  });
});

test("before logout a refusal is reported for logout to go on, without the page's callbacks, and a too-large one is not retried", async () => {
  // decision: D-97 "When that save fails for want of a connection or by an error of the server, logout does not happen and the game stays with „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.” in `warning`; when the server refuses the save as based on an earlier save than another browser's (D-209) or as too large (D-208), logout goes on; when it refuses it as of a lower version (D-210)"
  // decision: D-208 "When the server refuses a save as larger than its limit of D-104, the game does not retry that save but tries again at its next moment of saving, and the same line reads „Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.”"
  for (const kind of ["conflict", "too-large", "outdated", "signed-out"]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver, calls } = saverOf(held, game);
      const report = saver.saveBeforeLogout();
      assert.equal(held.sent.length, 1, kind);
      await held.answer({ kind });
      assert.deepEqual(await report, { kind }, kind);
      assert.deepEqual(calls, { conflict: 0, outdated: 0, signedOut: 0 }, kind);
      mock.timers.tick(120_000);
      assert.equal(held.sent.length, 1, kind);
      if (kind === "too-large") assert.equal(sentenceOf(saver), TOO_LARGE);
      saver.dispose();
    });
  }
});

test("a failed save before logout asks to log out again, and the retries go on under that sentence until one succeeds", async () => {
  // decision: D-97 "When that save fails for want of a connection or by an error of the server, logout does not happen and the game stays with „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.”"
  // decision: D-208 "A save of the game state that succeeds shows nothing"
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    const report = saver.saveBeforeLogout();
    await held.answer(FAILED);
    assert.deepEqual(await report, { kind: "failed" });
    assert.equal(sentenceOf(saver), LOGOUT_FAILED);
    mock.timers.tick(5_000);
    assert.equal(held.sent.length, 2);
    await held.answer(FAILED);
    assert.equal(sentenceOf(saver), LOGOUT_FAILED);
    mock.timers.tick(10_000);
    assert.equal(held.sent.length, 3);
    await held.answer(SAVED(4));
    assert.equal(sentenceOf(saver), null);
    // After that success a failure of an ordinary save says again that the game retries.
    saver.moment();
    await held.answer(FAILED);
    assert.equal(sentenceOf(saver), RETRYING);
    saver.dispose();
  });
});

// D-207's exception for the save before a logout that goes on: a moment asked for while that save
// is in flight is not sent after its answer. Catches a saver that sends that moment anyway, a save
// request going out beside the logout that ends the session.
test("a moment during the save before a logout that goes on is not sent after its answer", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`, and a moment of saving during one is sent after its answer, unless that request is the save before a logout that goes on (D-97)"
  for (const outcome of [SAVED(4), { kind: "too-large" }]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver } = saverOf(held, game);
      const report = saver.saveBeforeLogout();
      assert.equal(held.sent.length, 1, outcome.kind);
      game.act(setPace(game.state, 4));
      saver.moment();
      await held.answer(outcome);
      assert.deepEqual(await report, { kind: outcome.kind }, outcome.kind);
      assert.equal(
        held.sent.length,
        1,
        `${outcome.kind}: nothing more is sent`,
      );
      saver.dispose();
    });
  }
});

test("before logout a request in flight that fails is followed by the logout's own save, and only that one is reported", async () => {
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    let report = null;
    void saver.saveBeforeLogout().then((save) => (report = save));
    await held.answer(FAILED);
    assert.equal(held.sent.length, 2, "the logout's save goes at once");
    assert.equal(report, null);
    await held.answer(SAVED(4));
    assert.deepEqual(report, { kind: "saved" });
    mock.timers.tick(5_000);
    assert.equal(held.sent.length, 2, "no retry of the failure before");
    saver.dispose();
  });
});

test("a saver stopped as outdated reports so before logout without sending anything", async () => {
  // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”, first saves the current game state on the server while it reads „Wylogowywanie…”, and then ends only this browser's server-side session; a tab that stopped saving after the refusal of D-210 ends it without saving"
  // decision: D-210 "The tab whose save it refuses so shows „Gra została zaktualizowana. Odśwież stronę.” in `warning` on the header line of D-208 and saves nothing more"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    saver.moment();
    await held.answer({ kind: "outdated" });
    game.act(setPace(game.state, 2));
    assert.deepEqual(await saver.saveBeforeLogout(), { kind: "outdated" });
    assert.equal(held.sent.length, 1);
    saver.dispose();
  });
});

// --- an exception before the request leaves --------------------------------------------------

/**
 * Runs `body` with the process's unhandled rejections taken by the test, as the last resort takes
 * the window's `unhandledrejection` events (D-323), and returns the reasons it took. The runner's own
 * handlers are put back after.
 */
async function takingRejections(body) {
  const saved = process.listeners("unhandledRejection");
  process.removeAllListeners("unhandledRejection");
  const taken = [];
  const take = (reason) => taken.push(reason);
  process.on("unhandledRejection", take);
  try {
    await body();
    await new Promise((resolve) => setImmediate(resolve));
  } finally {
    process.off("unhandledRejection", take);
    for (const listener of saved) process.on("unhandledRejection", listener);
  }
  return taken;
}

const BROKEN = new TypeError("the saving code broke");

/**
 * The ways the saving code fails before the request leaves: each has `extra` or `client` over a saver
 * whose first attempt is broken and whose next ones are whole.
 */
const BREAKS = {
  "the read of the state throws": {
    extra: (flaw) => ({
      read: () => {
        if (flaw.broken) throw BROKEN;
        return flaw.game.read();
      },
    }),
  },
  "the clock's moment throws": {
    extra: (flaw) => ({
      moment: () => {
        if (flaw.broken) throw BROKEN;
        return flaw.game.momentMs;
      },
    }),
  },
  "the client throws before it answers": {
    client: (flaw, inner) => ({
      saveGame(submission) {
        if (flaw.broken) throw BROKEN;
        return inner.saveGame(submission);
      },
    }),
  },
  "the client's promise is rejected": {
    client: (flaw, inner) => ({
      saveGame(submission) {
        if (flaw.broken) return Promise.reject(BROKEN);
        return inner.saveGame(submission);
      },
    }),
  },
};

/** A saver whose saving code is broken until the flaw is mended; the held client still answers. */
function brokenSaverOf(how, game) {
  const held = heldClient();
  const flaw = { broken: true, game };
  const client = how.client ? how.client(flaw, held.client) : held.client;
  const page = saverOf({ ...held, client }, game, 3, how.extra?.(flaw) ?? {});
  return { held, flaw, ...page };
}

// Catches a saver whose request-making stops at an exception: its flag of a request in flight stays
// set, so nothing is ever sent again, and the player reads no sentence of a failed save. The error
// must also stay unhandled, so that the last resort of the page takes it (D-323).
test("an exception before the request leaves counts as a failed save: the sentence, the retries, and the error left to the last resort", async () => {
  // decision: D-208 "When one fails, the header line under the menu bar shows „Nie udało się zapisać postępu. Gra spróbuje ponownie.” in `warning`, or, once the save before a logout has failed, the sentence D-97 gives for that failure, and the game retries the save after 5, 10 and 20 real seconds and then every 30 real seconds, each time with the game state of that moment and at once at a moment of saving of D-207, until a save succeeds and the sentence goes"
  // decision: D-323 "After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded, and saving goes on as D-207, D-208 and D-97 give it"
  for (const [name, how] of Object.entries(BREAKS)) {
    await onPage(async () => {
      const game = gameOf(withCharacter());
      const taken = await takingRejections(async () => {
        const { held, flaw, saver } = brokenSaverOf(how, game);
        saver.moment();
        await settle();
        assert.equal(sentenceOf(saver), RETRYING, name);
        assert.equal(held.sent.length, 0, name);
        // The rejection alone came after the call, so the server may hold that save.
        assert.deepEqual(
          saver.unansweredSaves(),
          name === "the client's promise is rejected" ? [CLOCK_MS] : [],
          name,
        );

        // The retry waits 5 s, as after any failed save, and sends the state of its time.
        flaw.broken = false;
        mock.timers.tick(4_999);
        assert.equal(held.sent.length, 0, `${name}: no retry before 5 s`);
        game.act(setPace(game.state, 2));
        mock.timers.tick(1);
        assert.equal(held.sent.length, 1, `${name}: the retry at 5 s`);
        assert.deepEqual(held.sent[0], submissionOf(game.state, 3), name);
        await held.answer(SAVED(4));
        assert.equal(sentenceOf(saver), null, name);

        // The saver goes on: a moment sends at once.
        saver.moment();
        assert.equal(held.sent.length, 2, `${name}: a moment sends at once`);
        saver.dispose();
      });
      assert.deepEqual(taken, [BROKEN], name);
    });
  }
});

// Catches the same flaw at the save before a logout: the promise of its report never settles, so
// „Wyloguj” of the page stays on „Wylogowywanie…” for good (D-97).
test("an exception before the request of the save before logout leaves reports it failed, asks to log out again, and leaves the error to the last resort", async () => {
  // decision: D-97 "When that save fails for want of a connection or by an error of the server, logout does not happen and the game stays with „Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.” in `warning`"
  // decision: D-323 "After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded, and saving goes on as D-207, D-208 and D-97 give it"
  for (const [name, how] of Object.entries(BREAKS)) {
    await onPage(async () => {
      const game = gameOf(withCharacter());
      const taken = await takingRejections(async () => {
        const { held, flaw, saver } = brokenSaverOf(how, game);
        const report = saver.saveBeforeLogout();
        assert.deepEqual(await report, { kind: "failed" }, name);
        assert.equal(sentenceOf(saver), LOGOUT_FAILED, name);

        // „Wyloguj” works again: the next save before logout is a request of its own.
        flaw.broken = false;
        const again = saver.saveBeforeLogout();
        assert.equal(held.sent.length, 1, `${name}: the logout's save is sent`);
        await held.answer(SAVED(4));
        assert.deepEqual(await again, { kind: "saved" }, name);
        saver.dispose();
      });
      assert.deepEqual(taken, [BROKEN], name);
    });
  }
});

// --- the game's own save on the server -------------------------------------------------------

/** The server's save at `revision`: the document of `submission` as JSON gives it back. */
const heldSave = (submission, revision) => ({
  ok: true,
  value: {
    version: submission.version,
    revision,
    game: JSON.parse(JSON.stringify(submission.game)),
  },
});
const CONFLICTED = { kind: "conflict" };
const NO_ANSWER = { ok: false, failure: FAILED.failure };

/** Sends the current state and loses its answer, the clock a second on. */
async function lost(held, game, saver) {
  game.dateMs += 1_000;
  saver.moment();
  await held.answer(FAILED);
}

// Catches the server's own save taken for another browser's, which drops the game; the current state
// not sent, or sent on the old revision or with the mark, which would put the save found into the
// place of the previous one; and a sentence of failure ended before the current state is saved.
test("a refused retry finds the save whose answer was lost, and the current state goes at once on its revision, unmarked", async () => {
  // decision: D-209 "Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on, and the save found counts as accepted, also for the mark of D-204."
  // decision: D-208 "The game's own save found on the server ends neither the sentence nor the rhythm of the retries, which last until the current game state is saved."
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game, 3, { afterRefusedLoad: true });
    await lost(held, game, saver);
    game.act(setPace(game.state, 4));
    mock.timers.tick(5_000);
    assert.equal(held.sent.length, 2, "the retry");
    await held.answer(CONFLICTED);
    assert.equal(held.loads, 1);
    assert.equal(held.sent.length, 2, "nothing goes before the comparison");
    game.act(setPace(game.state, 8));
    saver.moment();
    assert.equal(held.sent.length, 2, "a moment meanwhile waits");

    await held.answerLoad(heldSave(held.sent[0], 4));
    assert.equal(held.sent.length, 3);
    assert.equal(held.sent[2].basedOn, 4);
    assert.equal(held.sent[2].game.pace, 8);
    assert.equal("afterRefusedLoad" in held.sent[2], false);
    assert.equal(saver.marked(), false);
    assert.equal(sentenceOf(saver), RETRYING);
    await held.answer(FAILED);
    mock.timers.tick(9_999);
    assert.equal(held.sent.length, 3, "the second wait of the rhythm");
    mock.timers.tick(1);
    assert.equal(held.sent.length, 4);
    await held.answer(SAVED(5));
    assert.equal(sentenceOf(saver), null);
    assert.equal(saver.revision(), 5);
    assert.deepEqual(saver.unansweredSaves(), []);
    assert.deepEqual(calls, { conflict: 0, outdated: 0, signedOut: 0 });
    saver.dispose();
  });
});

// Catches a memory of the last save only, or one cut at a number.
test("each of many saves without an answer is remembered, and an answer that tells nothing of the save counts as none", async () => {
  // decision: D-209 "The game remembers each such save, however many, until it learns a revision from the server."
  const unclear = {
    kind: "failed",
    failure: { kind: "unexpected", status: 502, message: "Błąd serwera." },
  };
  for (const at of [0, 1, 39]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver, calls } = saverOf(held, game);
      for (let round = 0; round < 40; round += 1) {
        game.dateMs += 1_000;
        saver.moment();
        await held.answer(round % 2 === 0 ? unclear : FAILED);
      }
      assert.equal(saver.unansweredSaves().length, 40);
      game.dateMs += 1_000;
      saver.moment();
      await held.answer(CONFLICTED);
      await held.answerLoad(heldSave(held.sent[at], 4));
      assert.equal(held.sent.length, 42, `the save ${at}`);
      assert.equal(held.sent[41].basedOn, 4);
      assert.equal(calls.conflict, 0);
      saver.dispose();
    });
  }
});

// Catches the game going on over a real save of another browser, and a memory that outlives the
// revision learned after it.
test("another browser's save, and none at all, still win after a save without an answer", async () => {
  // decision: D-209 "The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state"
  await onPage(async () => {
    for (const result of ["another", "none"]) {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver, calls } = saverOf(held, game);
      await lost(held, game, saver);
      saver.moment();
      await held.answer(CONFLICTED);
      const other = heldSave(held.sent[0], 4);
      other.value.game.saveTimeMs += 1;
      await held.answerLoad(
        result === "none" ? { ok: true, value: null } : other,
      );
      assert.equal(calls.conflict, 1, result);
      saver.moment();
      mock.timers.tick(60_000);
      assert.equal(held.sent.length, 2, result);
      saver.dispose();
    }
  });
});

test("a refusal with no save of unknown outcome goes to the page with no fetch, also once a later save was answered", async () => {
  // decision: D-209 "The game remembers each such save, however many, until it learns a revision from the server."
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game);
    await lost(held, game, saver);
    saver.moment();
    await held.answer(SAVED(4));
    // Refused as too large, so its outcome is known: the server does not hold it.
    saver.moment();
    await held.answer({ kind: "too-large" });
    saver.moment();
    await held.answer(CONFLICTED);
    assert.equal(held.loads, 0);
    assert.equal(calls.conflict, 1);
    saver.dispose();
  });
});

// Catches a comparison that fails taking the game away, or forgetting what it has to compare.
test("a fetch to compare that fails counts as a failed save, and a later one still finds the own save", async () => {
  // decision: D-208 "A save refused for another revision counts as a failed save too when the game does not know the outcome of an earlier one and cannot fetch the server's saved game state to compare (D-209), except where the answer to that fetch is that there is no session"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game);
    await lost(held, game, saver);
    mock.timers.tick(5_000);
    await held.answer(CONFLICTED);
    await held.answerLoad(NO_ANSWER);
    assert.equal(sentenceOf(saver), RETRYING);
    assert.equal(calls.conflict, 0);
    mock.timers.tick(9_999);
    assert.equal(held.sent.length, 2, "the second failure waits 10 s");
    mock.timers.tick(1);
    assert.equal(held.sent.length, 3);
    await held.answer(CONFLICTED);
    await held.answerLoad(heldSave(held.sent[0], 4));
    assert.equal(held.sent[3].basedOn, 4);
    saver.dispose();
  });
});

test("a fetch to compare answered that there is no session goes to the page's callback, the memory kept", async () => {
  // decision: D-211 "An answer that there is no session to the fetch D-209 makes to compare is taken as that answer to the save."
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game);
    await lost(held, game, saver);
    saver.moment();
    await held.answer(CONFLICTED);
    await held.answerLoad({
      ok: false,
      failure: { kind: "refused", status: 401, code: null, message: "" },
    });
    assert.deepEqual(calls, { conflict: 0, outdated: 0, signedOut: 1 });
    assert.deepEqual(saver.unansweredSaves(), [CLOCK_MS + 1_000]);
    saver.dispose();
  });
});

// Catches a logout that goes on after the comparison alone, losing the progress since the save found.
test("the save before a logout finds the own save first, and the save of the current state decides", async () => {
  // decision: D-97 "When the server refuses the save for another revision while it holds the game's own save (D-209), the game sends the current game state, and the outcome of that sending decides about the logout as above; a server's saved game state that cannot be fetched to compare, and an error of the code that takes in the answer, count as a save that fails for want of a connection too."
  for (const [outcome, sentence] of [
    [SAVED(5), null],
    [FAILED, LOGOUT_FAILED],
    [CONFLICTED, RETRYING],
  ]) {
    await onPage(async () => {
      const held = heldClient();
      const game = gameOf(withCharacter());
      const { saver, calls } = saverOf(held, game);
      await lost(held, game, saver);
      let report = null;
      void saver.saveBeforeLogout().then((save) => (report = save.kind));
      await held.answer(CONFLICTED);
      game.act(setPace(game.state, 4));
      await held.answerLoad(heldSave(held.sent[0], 4));
      assert.equal(report, null, "the comparison alone decides nothing");
      assert.equal(held.sent[2].basedOn, 4);
      assert.equal(held.sent[2].game.pace, 4);
      await held.answer(outcome);
      assert.equal(report, outcome.kind);
      assert.equal(sentenceOf(saver), sentence, outcome.kind);
      assert.equal(held.loads, 1, "one comparison for one lost answer");
      assert.equal(calls.conflict, 0);
      saver.dispose();
    });
  }

  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    await lost(held, game, saver);
    const report = saver.saveBeforeLogout();
    await held.answer(CONFLICTED);
    await held.answerLoad(NO_ANSWER);
    assert.deepEqual(await report, { kind: "failed" });
    assert.equal(sentenceOf(saver), LOGOUT_FAILED);
    saver.dispose();
  });
});

test("a logout asked for during the comparison is waited for by the save that follows it", async () => {
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    await lost(held, game, saver);
    saver.moment();
    await held.answer(CONFLICTED);
    const report = saver.saveBeforeLogout();
    await held.answerLoad(heldSave(held.sent[0], 4));
    assert.equal(held.sent.length, 3, "one save, not two");
    await held.answer(SAVED(5));
    assert.deepEqual(await report, { kind: "saved" });
    saver.dispose();
  });
});

// Catches a comparison during which the game runs on, and a swap given the revision of the save found.
test("a swap stands still through the comparison and the save after it, and gets that save's revision", async () => {
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    await lost(held, game, saver);
    const report = saver.saveAndStandStill();
    await held.answer(CONFLICTED);
    assert.equal(saver.standing(), true);
    await held.answerLoad(heldSave(held.sent[0], 4));
    assert.equal(saver.standing(), true);
    await held.answer(SAVED(5));
    assert.deepEqual(await report, { kind: "saved" });
    assert.equal(saver.standing(), true);
    assert.equal(saver.revision(), 5);
    saver.dispose();
  });
});

// Catches a save that repeats the moment of the one before, which would take another save for it.
test("the retry and the saves before a logout and a swap each carry the moment of their own sending", async () => {
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver } = saverOf(held, game);
    await lost(held, game, saver);
    game.dateMs += 5_000;
    mock.timers.tick(5_000);
    await held.answer(FAILED);
    game.dateMs += 100;
    void saver.saveBeforeLogout();
    await held.answer(FAILED);
    game.dateMs += 100;
    void saver.saveAndStandStill();
    await held.answer(FAILED);
    const times = [1_000, 6_000, 6_100, 6_200].map((ms) => CLOCK_MS + ms);
    assert.deepEqual(
      held.sent.map((submission) => submission.game.saveTimeMs),
      times,
    );
    assert.deepEqual(saver.unansweredSaves(), times);
    saver.dispose();
  });
});

// Catches a saver that never sends again after an error in the comparison or on an answer, or one
// that forgets the save the server may hold.
test("an error on a save's answer counts as a failed save, keeps the memory and is left to the last resort", async () => {
  // decision: D-208 "A save refused for another revision counts as a failed save too when the game does not know the outcome of an earlier one and cannot fetch the server's saved game state to compare (D-209), except where the answer to that fetch is that there is no session, and so does a save on whose answer the saving code throws, its error going on to D-323"
  const broken = {
    get value() {
      throw BROKEN;
    },
    ok: true,
  };
  const outcome = {
    get kind() {
      throw BROKEN;
    },
  };
  const ways = {
    "the comparison": async (held) => {
      await held.answer(CONFLICTED);
      await held.answerLoad(broken);
    },
    "the fetch": async (held) => {
      held.client.loadSavedGame = () => {
        throw BROKEN;
      };
      await held.answer(CONFLICTED);
    },
    "the outcome": (held) => held.answer(outcome),
  };
  for (const [name, answer] of Object.entries(ways)) {
    await onPage(async () => {
      const taken = await takingRejections(async () => {
        const held = heldClient();
        const game = gameOf(withCharacter());
        const { saver } = saverOf(held, game);
        await lost(held, game, saver);
        const report = saver.saveBeforeLogout();
        await answer(held);
        assert.deepEqual(await report, { kind: "failed" }, name);
        assert.equal(sentenceOf(saver), LOGOUT_FAILED, name);
        assert.equal(saver.unansweredSaves()[0], CLOCK_MS + 1_000, name);
        mock.timers.tick(10_000);
        assert.equal(held.sent.length, 3, `${name}: the retry goes`);
        saver.dispose();
      });
      assert.deepEqual(taken, [BROKEN], name);
    });
  }
});

// Catches an error in the drawing of the sentence that leaves a logout waiting for ever.
test("an error of a listener of the sentence stops nothing of the save and is left to the last resort", async () => {
  await onPage(async () => {
    const taken = await takingRejections(async () => {
      const held = heldClient();
      const { saver } = saverOf(held, gameOf(withCharacter()));
      saver.subscribe(() => {
        throw BROKEN;
      });
      const report = saver.saveBeforeLogout();
      await held.answer(FAILED);
      assert.deepEqual(await report, { kind: "failed" });
      mock.timers.tick(5_000);
      assert.equal(held.sent.length, 2, "the retry goes");
      saver.dispose();
    });
    assert.deepEqual(taken, [BROKEN]);
  });
});

test("a saver disposed during the comparison sends nothing more", async () => {
  await onPage(async () => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game);
    await lost(held, game, saver);
    saver.moment();
    await held.answer(CONFLICTED);
    saver.dispose();
    await held.answerLoad(heldSave(held.sent[0], 4));
    assert.equal(held.sent.length, 2);
    assert.equal(calls.conflict, 0);
  });
});

// --- dispose ---------------------------------------------------------------------------------

test("a disposed saver leaves no timer or listener, sends nothing, and ignores an answer that comes after", async () => {
  await onPage(async (live) => {
    const held = heldClient();
    const game = gameOf(withCharacter());
    const { saver, calls } = saverOf(held, game);
    saver.moment();
    await held.answer(FAILED);
    // Precondition: the 30-second check and the retry wait.
    assert.equal(live.size, 2);
    saver.moment();
    saver.dispose();
    assert.equal(live.size, 0);
    assert.equal(fakeDocument.listeners.get("visibilitychange").size, 0);
    await held.answer({ kind: "conflict" });
    assert.equal(calls.conflict, 0);
    assert.equal(sentenceOf(saver), RETRYING);
    saver.moment();
    mock.timers.tick(120_000);
    assert.equal(held.sent.length, 2);
    assert.deepEqual(await saver.saveBeforeLogout(), { kind: "failed" });
    assert.equal(held.sent.length, 2);
  });
});
