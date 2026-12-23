// The game saved and held still for a swap of games (D-207): the store of the game state with its
// clock and saver on jsdom through tests/view/page-document.mjs (D-264, D-268), with a client the
// case answers, Node's mocked timers and a browser clock the case moves by hand. They prove what
// reads the clock, what changes the state and what sends, never what a screen draws (D-88).
import { assert, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { createProgramReset } from "../../dist/browser/view/programs-reset.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

/** The real date the page's clock reads. */
const CLOCK_MS = 1_760_000_000_000;

/** A game whose map run passes: Ala sent to Las at the real date 0, at game minute 0. */
const passing = () =>
  send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    0,
  ).state;

async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

/**
 * Runs `body` with a store on a passing map run at revision 7, whose saves the case answers one at
 * a time. `pass` moves the browser clock and the timers together, `hide` hides the page, and
 * `calls` counts the page's callbacks, each with the readings made before it.
 */
async function onStore(body) {
  await withPage(async ({ window, document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    mock.method(Date, "now", () => CLOCK_MS);
    let elapsed = 0;
    mock.method(performance, "now", () => elapsed);
    const sent = [];
    const waiting = [];
    const calls = [];
    const readings = { count: 0 };
    const called = (name) => () => {
      store.keep();
      calls.push([name, readings.count]);
    };
    const store = createStateStore({
      state: passing(),
      revision: 7,
      client: {
        saveGame(submission) {
          sent.push(submission);
          return new Promise((resolve) => waiting.push(resolve));
        },
      },
      onConflict: called("conflict"),
      onOutdated: called("outdated"),
      onSignedOut: called("signed-out"),
      onTaken: () => undefined,
      onReading: () => (readings.count += 1),
    });
    try {
      await body({
        store,
        sent,
        calls,
        readings,
        async answer(outcome) {
          assert.ok(waiting.length > 0, "no save is waiting");
          waiting.shift()(outcome);
          await turns();
        },
        pass(ms) {
          elapsed += ms;
          mock.timers.tick(ms);
        },
        hide() {
          Object.defineProperty(document, "visibilityState", {
            configurable: true,
            get: () => "hidden",
          });
          document.dispatchEvent(new window.Event("visibilitychange"));
        },
      });
    } finally {
      store.dispose();
      mock.timers.reset();
      mock.restoreAll();
    }
  });
}

const addBela = (store) =>
  store.actWithoutCatchUp((take) => take(createCharacter(store.get(), "Bela")));

// decision: D-207 "From the sending of the save that a reset or a restore makes of the present game until that act ends, the game stands still: the clock makes no reading, the game state takes no change, and no moment of saving counts, the 30-second rhythm, the hidden page and a retry of D-208 included."
// Catches a game that runs on, or saves, between the save of the present game and the swap, so that
// the state held is no longer the state saved, or the next save stands on a stale revision.
test("after the saving call a minute, an act and a hidden page send nothing, and after letting go on the minute passes", async () => {
  await onStore(async ({ store, sent, readings, answer, pass, hide }) => {
    const held = store.get();
    const saved = store.saveAndStandStill();
    assert.equal(sent.length, 1);
    // The one reading the saving call makes before it sends.
    assert.equal(readings.count, 1);
    const still = async (ms) => {
      pass(ms);
      addBela(store);
      store.act((take) => take(createCharacter(store.get(), "Cela")));
      store.saveNow();
      store.catchUp();
      hide();
      await turns();
      assert.equal(store.get(), held, "the state takes no change");
      assert.equal(readings.count, 1, "the clock makes no reading");
      assert.equal(sent.length, 1, "nothing is sent");
    };
    await still(60_000);
    await answer({ kind: "saved", revision: 8 });
    assert.deepEqual(await saved, { kind: "saved" });
    await still(20_000);
    assert.equal(store.keep().revision, 8);
    assert.deepEqual(await store.saveBeforeLogout(), { kind: "failed" });
    assert.equal(sent.length, 1);

    store.goOn();
    store.act(() => undefined);
    // The 80 s held still pass at the first reading: 80 game minutes at pace 1× (D-21).
    assert.equal(store.get().run.minute, 80);
  });
});

// Catches a game held still while the last request has not left, a swap that does not wait for the
// request on its way, and a retry planned before the swap that still fires.
test("a request on its way is answered first, the game going on, and then the present state goes", async () => {
  await onStore(async ({ store, sent, answer, pass }) => {
    store.saveNow();
    await answer({ kind: "failed" });
    store.saveNow();
    const saved = store.saveAndStandStill();
    assert.equal(sent.length, 2, "one request at a time");
    pass(1000);
    store.act(() => undefined);
    assert.equal(store.get().run.minute, 1, "the game goes on meanwhile");
    await answer({ kind: "saved", revision: 8 });
    assert.equal(sent.length, 3);
    assert.equal(sent[2].basedOn, 8);
    assert.equal(sent[2].game.run.minute, 1);
    await answer({ kind: "saved", revision: 9 });
    assert.deepEqual(await saved, { kind: "saved" });
    pass(60_000);
    assert.equal(sent.length, 3);
    assert.equal(store.get().run.minute, 1);
    assert.equal(store.keep().revision, 9);
  });
});

const RETRYING = "Nie udało się zapisać postępu. Gra spróbuje ponownie.";

// Catches a game left standing after a save that did not succeed, and an outcome that does not go
// its usual way, or goes it before the clock can be read again.
test("any outcome but saved lets the game go on by itself, each with its usual way", async () => {
  const cases = [
    ["failed", RETRYING, []],
    [
      "too-large",
      "Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.",
      [],
    ],
    ["conflict", null, [["conflict", 2]]],
    [
      "outdated",
      "Gra została zaktualizowana. Odśwież stronę.",
      [["outdated", 2]],
    ],
    ["signed-out", null, [["signed-out", 2]]],
  ];
  for (const [kind, sentence, called] of cases) {
    await onStore(async ({ store, calls, answer, pass }) => {
      const saved = store.saveAndStandStill();
      pass(1000);
      await answer({ kind });
      assert.deepEqual(await saved, { kind }, kind);
      assert.equal(store.saveSentence(), sentence, kind);
      // The saving call reads once; the callback's keep reads again, the game going on by then.
      assert.deepEqual(calls, called, kind);
      addBela(store);
      assert.equal(store.get().team.characters.length, 2, kind);
    });
  }
});

// Catches a failed swap that keeps asking the player to log out again after a failed logout.
test("a failed swap after a failed logout does not ask to log out again, and retries", async () => {
  await onStore(async ({ store, sent, answer, pass }) => {
    void store.saveBeforeLogout();
    await answer({ kind: "failed" });
    assert.match(store.saveSentence(), /wylogować/, "precondition");
    const saved = store.saveAndStandStill();
    await answer({ kind: "failed" });
    assert.deepEqual(await saved, { kind: "failed" });
    assert.equal(store.saveSentence(), RETRYING);
    pass(30_000);
    assert.equal(sent.length, 3, "the retry goes");
  });
});

// Catches a hint that comes to count while the game stands still and is forgotten, since the store
// takes no result then (D-482).
test("a hint that comes to count while the game stands still counts once it goes on", async () => {
  await onStore(async ({ store, answer }) => {
    store.hints.sent();
    store.hints.moved({ kind: "run", characterId: 1 }, true);
    const hint = store.hints.standing();
    assert.ok(hint, "precondition: a hint stands on the map run");
    void store.saveAndStandStill();
    store.hints.press(hint.id, "understood");
    assert.ok(!store.get().hints.shown.includes(hint.id));
    await answer({ kind: "saved", revision: 8 });
    store.goOn();
    store.act((take) => take(createCharacter(store.get(), "Bela")));
    assert.ok(store.get().hints.shown.includes(hint.id));
  });
});

// Catches a reset control that names a part of the game while the window of parts does not exist.
test("the reset control gives the page the whole game as its scope", () => {
  const scopes = [];
  const reset = createProgramReset({
    store: { halted: () => false },
    previousSaveAllowed: true,
    onReset: (scope) => scopes.push(scope),
    disposed: () => false,
    onChange: () => undefined,
  });
  reset.ask();
  reset.confirm({
    characters: true,
    chest: true,
    maps: true,
    discoveries: true,
    programs: true,
  });
  assert.deepEqual(scopes, [
    {
      characters: true,
      chest: true,
      maps: true,
      discoveries: true,
      programs: true,
    },
  ]);
});
