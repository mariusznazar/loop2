// A catch-up that takes longer than half a second (D-240, D-247): when „Przeliczam zdarzenia” comes and
// goes, what the store holds, saves and refuses while the parts go on, and what the notice keeps from
// the page. The store and the game view run on jsdom through tests/view/page-document.mjs (D-264), with
// Node's mocked timers and a stand-in of the browser's clock whose every reading takes the time the case
// gives, so that a computation is as slow as the case needs. The look, a real focus and a real touch are
// checked in a browser (D-88).
import { assert, fire, inAct, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  createCharacter,
  newGame,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { catchUp, passLoops, startLoop } from "../../dist/browser/sim/loop.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { completedByAll } from "../sim/understanding-fixture.mjs";
import { byClass, fakeAddress, handClock, viewOf } from "./page-setup.mjs";

/** The real date at the start of a case. */
const T0 = 1_760_000_000_000;
const MINUTE_MS = 60_000;
const LONG_MINUTES = 2 * 24 * 60;
const TEXT = "Przeliczam zdarzenia";

/**
 * Ala in an earning loop in Las and Bela at the camp, saved `minutes` before T0. No hint of the
 * tutorial is left to stand, and Wiedza has never been entered.
 */
function away(minutes) {
  const made = completedByAll({
    ...createCharacter(createCharacter(newGame(), "Ala").state, "Bela").state,
    solvedMaps: ["forest"],
    hints: { shown: Object.keys(HINTS), restored: false },
    knowledgeSeen: {
      trees: 0,
      actions: 0,
      conditions: 0,
      items: 0,
      creatures: 0,
    },
  });
  const { state } = startLoop(made, { mapId: "forest", characterId: 1 }, 5);
  return withSaveTime(state, T0 - minutes * MINUTE_MS);
}

async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

/**
 * Runs `body` on a page whose clock stands at T0 and goes on by `readingMs` at each reading of
 * `performance.now`, by `compute`, and by `pass`, which moves the timers with it. The date goes the
 * same way.
 */
async function onSlowPage(readingMs, body) {
  await withPage(async ({ root }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    // A timer of 0 ms set by a timer runs a turn later, as in a browser, and not in the same tick.
    const mockedTimeout = globalThis.setTimeout;
    globalThis.setTimeout = (run, ms) => mockedTimeout(run, Math.max(1, ms));
    let elapsed = 0;
    const date = mock.method(Date, "now", () => T0 + elapsed);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => (elapsed += readingMs)),
    });
    try {
      await body({
        root,
        elapsed: () => elapsed,
        /** The computer computes for `ms`, and no timer runs. */
        compute: (ms) => (elapsed += ms),
        pass(ms) {
          elapsed += ms;
          mock.timers.tick(ms);
        },
      });
    } finally {
      mock.timers.reset();
      date.mock.restore();
      Object.defineProperty(globalThis, "performance", saved);
    }
  });
}

/** Runs `body` with a store on `state`, its saves in `sent` and the comings and goings of the notice in `notices`. */
async function onStore({ state, readingMs }, body) {
  await onSlowPage(readingMs, async (page) => {
    const sent = [];
    const notices = [];
    const results = [];
    const store = createStateStore({
      state,
      revision: 3,
      client: {
        saveGame(submission) {
          sent.push(submission);
          return Promise.resolve({ kind: "saved", revision: 3 + sent.length });
        },
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: ({ result }) => results.push(result),
      onReading: () => undefined,
      onCatchingUp: (stands) => notices.push({ stands, at: page.elapsed() }),
    });
    /** Lets the parts go on, one timer after another, until the store takes the result. */
    const finish = () => {
      for (let turn = 0; results.length === 0; turn += 1) {
        assert.ok(turn < 5000, "the catch-up ends");
        page.pass(1);
      }
    };
    try {
      await body({ ...page, store, sent, notices, results, finish });
    } finally {
      store.dispose();
    }
  });
}

/** A long catch-up in its middle: the notice stands, some parts are done, others are left. */
async function inTheMiddle(body) {
  const state = away(LONG_MINUTES);
  await onStore({ state, readingMs: 30 }, async (page) => {
    page.store.catchUp();
    for (let part = 0; part < 3; part += 1) page.pass(1);
    assert.deepEqual(
      page.notices.map(({ stands }) => stands),
      [true],
      "precondition: the notice stands",
    );
    assert.equal(page.results.length, 0, "precondition: parts are left");
    await body({ ...page, state });
  });
}

// Catches a notice that flashes at every load, and a short catch-up left to a timer, so that the first
// drawing shows the state from before it.
test("a catch-up that ends within half a second is done at once and shows no notice", async () => {
  // decision: D-240 "A catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second."
  const state = away(LONG_MINUTES);
  await onStore({ state, readingMs: 1 }, async (page) => {
    page.store.catchUp();
    assert.ok(page.elapsed() < 500, "precondition: it took under 500 ms");
    assert.deepEqual(page.store.get(), catchUp(state, T0).state);
    page.pass(1000);
    assert.equal(page.notices.length, 0);
  });
});

// Catches a notice that goes with the end of the catch-up, and one left standing for good.
test("a catch-up that ends just after half a second takes its result at once and keeps the notice for half a second", async () => {
  // decision: D-240 "A catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second."
  // The first part passes an hour and takes over half a second; the first timer passes the minute left.
  const state = away(61);
  await onStore({ state, readingMs: 200 }, async (page) => {
    page.store.catchUp();
    page.finish();
    const [shown] = page.notices;
    assert.ok(page.elapsed() - shown.at < 1500, "precondition: a short rest");
    while (page.elapsed() < shown.at + 499) {
      assert.equal(page.notices.length, 1, "the notice stands");
      page.pass(1);
    }
    page.pass(500);
    assert.deepEqual(
      page.notices.map(({ stands }) => stands),
      [true, false],
    );
    assert.ok(page.notices[1].at - shown.at >= 500);
  });
});

// Catches parts whose results reach the store one by one, a lost or doubled minute between two parts,
// parts that go on in one piece after the notice, and a save for each part.
test("a long catch-up leaves the state as it was until its last part and then gives one result and one save", async () => {
  // decision: D-240 "Until a catch-up ends, the game shows no result of it and takes no act of the player."
  // decision: D-240 "A catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second."
  const state = away(LONG_MINUTES);
  await onStore({ state, readingMs: 30 }, async (page) => {
    page.store.catchUp();
    assert.equal(page.notices.length, 1);
    assert.ok(page.notices[0].at >= 500, "not before half a second");
    assert.ok(page.notices[0].at < 1000, "soon after it");
    let turnsOfThePage = 0;
    while (page.results.length === 0) {
      assert.equal(page.store.get(), state);
      page.pass(1);
      turnsOfThePage += 1;
    }
    assert.ok(turnsOfThePage > 10, "the page had its turns between parts");
    assert.deepEqual(page.store.get(), catchUp(state, T0).state);
    assert.equal(page.results.length, 1);
    assert.deepEqual(
      page.notices.map(({ stands }) => stands),
      [true, false],
    );
    await turns();
    assert.equal(page.sent.length, 1);
  });
});

// Catches a catch-up measured to the end of its computing, and one after which the computing's own time
// is lost or passed twice.
test("the time the computing took passes at the first reading after it, as the open game's", async () => {
  const state = away(LONG_MINUTES);
  await onStore({ state, readingMs: 30 }, async (page) => {
    page.store.catchUp();
    page.compute(3 * MINUTE_MS);
    page.finish();
    const caught = catchUp(state, T0).state;
    assert.deepEqual(page.results[0].state, caught);
    page.pass(200);
    assert.deepEqual(
      page.store.get(),
      passLoops(caught, T0, T0 + 3 * MINUTE_MS).state,
    );
  });
});

// Catches a save in the middle stamped with now, after which a closed page loses the whole absence.
test("a save and a kept game in the middle of a catch-up hold the state and the save time from before it", async () => {
  // decision: D-248 "A document saved while a catch-up goes on (D-240) carries instead the save time the game came with, so that no missed game minute is lost."
  await inTheMiddle(async ({ store, sent, state, finish }) => {
    store.saveNow();
    await turns();
    assert.equal(sent.length, 1);
    assert.equal(sent[0].game.saveTimeMs, T0 - LONG_MINUTES * MINUTE_MS);
    assert.equal(sent[0].game.loops[1].runNumber, 1);
    const kept = store.keep();
    assert.equal(kept.document.game.saveTimeMs, T0 - LONG_MINUTES * MINUTE_MS);
    assert.equal(store.get(), state);
    finish();
    assert.ok(store.keep().document.game.saveTimeMs >= T0);
  });
});

// Catches an act taken in the middle and then lost under the catch-up's result, or one that drops it.
test("an act in the middle of a catch-up is not taken and changes nothing of its result", async () => {
  // decision: D-240 "Until a catch-up ends, the game shows no result of it and takes no act of the player."
  await inTheMiddle(async ({ store, sent, state, finish }) => {
    store.act((take) => take(createCharacter(store.get(), "Cela")));
    store.actWithoutCatchUp((take) =>
      take(createCharacter(store.get(), "Cela")),
    );
    store.startLoop({ mapId: "forest", characterId: 2 });
    store.send({ mapId: "forest", characterId: 2 });
    await turns();
    assert.equal(store.get(), state);
    assert.equal(sent.length, 0);
    finish();
    assert.deepEqual(store.get(), catchUp(state, T0).state);
  });
});

// Catches a result refused by a game held still for a swap that then goes on without its absence.
test("a game held still in the middle of a catch-up finishes it once it is let go on", async () => {
  await inTheMiddle(async ({ store, state, pass, finish }) => {
    const saved = store.saveAndStandStill();
    assert.deepEqual(await saved, { kind: "saved" });
    for (let part = 0; part < 100; part += 1) pass(200);
    assert.equal(store.get(), state);
    store.goOn();
    finish();
    assert.deepEqual(store.get(), catchUp(state, T0).state);
  });
});

for (const [name, end] of [
  ["disposed", (store) => store.dispose()],
  ["halted", (store) => store.halt()],
])
  // Catches parts that go on computing for a game that left, and a notice left over the next page.
  test(`a game ${name} in the middle of a catch-up stops its parts and takes the notice away`, async () => {
    await inTheMiddle(
      async ({ store, state, notices, results, pass, elapsed }) => {
        end(store);
        assert.deepEqual(
          notices.map(({ stands }) => stands),
          [true, false],
        );
        const before = elapsed();
        for (let part = 0; part < 200; part += 1) pass(1);
        assert.equal(elapsed(), before + 200, "no part reads the clock");
        assert.equal(results.length, 0);
        assert.equal(store.get(), state);
        assert.equal(notices.length, 2);
        assert.equal(
          store.keep().document.game.saveTimeMs,
          T0 - LONG_MINUTES * MINUTE_MS,
        );
      },
    );
  });

// --- the notice on the page ---------------------------------------------------------------------

const noticeOf = (root) => byClass(root, "catching-up")[0];

/** The game of a long absence in the page, its notice standing. */
async function onCatchingPage(body, address = fakeAddress()) {
  await onSlowPage(30, async ({ root, pass }) => {
    const outside = root.ownerDocument.createElement("button");
    root.append(outside);
    outside.focus();
    const { view, held } = await viewOf(away(LONG_MINUTES), address);
    const finish = () =>
      inAct(() => {
        for (let turn = 0; noticeOf(root) !== undefined; turn += 1) {
          assert.ok(turn < 5000, "the notice goes");
          pass(1);
        }
      });
    try {
      await body({ root, view, held, outside, finish });
    } finally {
      await inAct(() => view.dispose());
    }
  });
}

test("the notice reads „Przeliczam zdarzenia”, is named so for a reader of the screen and goes after the catch-up", async () => {
  // decision: D-240 "A catch-up that takes longer than half a second shows „Przeliczam zdarzenia”, which then stands at least half a second."
  await onCatchingPage(async ({ root, finish }) => {
    const notice = noticeOf(root);
    assert.ok(notice, "the notice stands");
    assert.equal(notice.textContent, TEXT);
    assert.equal(notice.getAttribute("role"), "dialog");
    const name = notice.getAttribute("aria-labelledby");
    assert.equal(root.ownerDocument.getElementById(name).textContent, TEXT);
    await finish();
    assert.equal(root.textContent.includes(TEXT), false);
  });
});

// Catches a page whose buttons and keys answer under the notice, and one that stays deaf after it.
test("under the notice no click and no key reaches the page, and after it they do", async () => {
  await onCatchingPage(async ({ root, outside, finish }) => {
    const heard = [];
    for (const type of ["click", "keydown"])
      outside.addEventListener(type, () => heard.push(type));
    fire(outside, "click");
    fire(outside, "keydown");
    assert.deepEqual(heard, []);
    await finish();
    fire(outside, "click");
    fire(outside, "keydown");
    assert.deepEqual(heard, ["click", "keydown"]);
    assert.ok(root.contains(outside));
  });
});

// Catches a page that scrolls under the notice at a turn of the wheel or a drag of a finger, and one
// that stays still after it.
test("under the notice neither the wheel nor a finger scrolls the page", async () => {
  await onCatchingPage(async ({ root, outside, finish }) => {
    const { Event } = root.ownerDocument.defaultView;
    const moves = () =>
      ["wheel", "touchmove"].map((type) =>
        outside.dispatchEvent(
          new Event(type, { bubbles: true, cancelable: true }),
        ),
      );
    assert.deepEqual(moves(), [false, false]);
    await finish();
    assert.deepEqual(moves(), [true, true]);
  });
});

// Catches a page that scrolls under the notice at a press of the space bar, and a page that cannot be
// reloaded or left while a long catch-up goes on.
test("under the notice a key does not scroll the page or move the focus, and the browser's own shortcuts stay", async () => {
  await onCatchingPage(async ({ root, finish }) => {
    const { KeyboardEvent } = root.ownerDocument.defaultView;
    const passes = (key, modifiers = {}) =>
      noticeOf(root).dispatchEvent(
        new KeyboardEvent("keydown", {
          key,
          bubbles: true,
          cancelable: true,
          ...modifiers,
        }),
      );
    for (const key of ["Tab", " ", "ArrowDown", "PageDown", "End"])
      assert.equal(passes(key), false, key);
    assert.equal(passes("F5"), true);
    assert.equal(passes("Tab", { ctrlKey: true }), true);
    assert.equal(passes("ArrowLeft", { altKey: true }), true);
    await finish();
  });
});

test("the notice holds the focus and gives it back to what the page gave it to last", async () => {
  await onCatchingPage(async ({ root, outside, finish }) => {
    const document = root.ownerDocument;
    assert.equal(document.activeElement, noticeOf(root));
    const later = document.createElement("button");
    root.append(later);
    later.focus();
    assert.equal(document.activeElement, noticeOf(root));
    await finish();
    assert.equal(document.activeElement, later);
    assert.notEqual(document.activeElement, outside);
  });
});

test("where the element that held the focus is gone, the focus goes to the screen that shows", async () => {
  await onCatchingPage(async ({ root, outside, finish }) => {
    outside.remove();
    await finish();
    const { activeElement } = root.ownerDocument;
    assert.ok(byClass(root, "game-view")[0].contains(activeElement));
  });
});

// The entry to Wiedza is an act of its own, which saves while the view is still being built (D-207).
// Catches that save stamped with now, before the catch-up has passed a minute.
test("a save made while the game is built, before its catch-up, holds the save time the state came with", async () => {
  await onCatchingPage(async ({ held }) => {
    const saves = held.calls.filter(({ name }) => name === "saveGame");
    assert.equal(saves.length, 1, "precondition: the entry saved");
    const [{ args }] = saves;
    assert.equal(args[0].game.saveTimeMs, T0 - LONG_MINUTES * MINUTE_MS);
  }, fakeAddress("#/wiedza"));
});
