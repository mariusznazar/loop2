// When the store of the game state saves the work of the camp of the open game (D-207, D-242, D-1004).
// The store runs on jsdom through tests/view/page-document.mjs (D-264), since its saver builds a
// warning element and listens to the page's visibility, with Node's mocked intervals and a date and a
// browser clock the case moves by hand. A case counts the save requests sent, never what a screen
// draws (D-88).
import { assert, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  newGame,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  passLoops,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { completedByAll } from "../sim/understanding-fixture.mjs";

/** The real date the page's clock reads at the start of a case. */
const T0 = 1_760_000_000_000;
const MINUTE_MS = 60_000;

/** A game with Ala at the camp, full: every game minute there lowers her satiety. */
const atCamp = () => createCharacter(newGame(), "Ala").state;

/**
 * A game with Ala at the camp with nothing left to change: starved, with nothing to eat, so no
 * minute passed there moves anything.
 */
function atStandstill() {
  const made = atCamp();
  const first = passLoops(made, T0, T0 + MINUTE_MS).state;
  const starved = {
    ...first,
    camp: {
      ...first.camp,
      characters: { 1: { ...first.camp.characters[1], satiety: 0 } },
    },
  };
  const settled = passLoops(starved, T0, T0 + 60 * MINUTE_MS).state;
  assert.deepEqual(
    passLoops(settled, T0, T0 + MINUTE_MS).state,
    settled,
    "precondition: a minute at this camp changes nothing",
  );
  return settled;
}

/** Ala in an earning loop in Las one game minute from the end of her map run, Bela at the camp. */
function loopAboutToEnd() {
  const made = completedByAll({
    ...createCharacter(createCharacter(newGame(), "Ala").state, "Bela").state,
    solvedMaps: ["forest"],
  });
  const started = startLoop(made, { mapId: "forest", characterId: 1 }, 5);
  const whole = advanceLoopRun(started.state, 1, 100_000);
  assert.ok(
    mapRunEnded(whole.state.loops[1].run),
    "precondition: the run of the earning loop ends",
  );
  return advanceLoopRun(started.state, 1, whole.passed - 1).state;
}

/** Gives the page's continuations their turns. */
async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

/**
 * Runs `body` with a store built on `state` at the date T0, each save request kept in `sent` and
 * answered at once. `readAt(ms)` makes one reading of the clock at the date T0 + `ms`, and `moveTo`
 * moves the date with no reading.
 */
async function onStore(state, body) {
  await withPage(async () => {
    let now = T0;
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => now);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: { now: () => 0 },
    });
    const sent = [];
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame(submission) {
          sent.push(submission);
          return Promise.resolve({ kind: "saved", revision: sent.length });
        },
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    const moveTo = (ms) => (now = T0 + ms);
    try {
      await body({
        store,
        sent,
        moveTo,
        async readAt(ms) {
          moveTo(ms);
          mock.timers.tick(200);
          await turns();
        },
      });
    } finally {
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      Object.defineProperty(globalThis, "performance", saved);
    }
  });
}

// Catches a save at each reading that changed the camp, a rhythm shorter or longer than 5 minutes,
// and one counted from the start alone.
test("the open game saves the work at the camp 5 real minutes after its start and 5 after that save, not sooner", async () => {
  // decision: D-207 "The open game also saves every 5 real minutes where the work at the camp (D-1004) changed the game state."
  // decision: D-242 "The loop clock runs also while no character is in an earning loop."
  await onStore(atCamp(), async ({ sent, readAt }) => {
    for (let minute = 1; minute <= 4; minute += 1)
      await readAt(minute * MINUTE_MS);
    await readAt(5 * MINUTE_MS - 1);
    assert.equal(sent.length, 0);
    await readAt(5 * MINUTE_MS);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].game.saveTimeMs, T0 + 5 * MINUTE_MS);
    for (let minute = 6; minute <= 9; minute += 1)
      await readAt(minute * MINUTE_MS);
    assert.equal(sent.length, 1);
    await readAt(10 * MINUTE_MS);
    assert.equal(sent.length, 2);
  });
});

test("an empty team saves nothing by the rhythm of the camp", async () => {
  await onStore(newGame(), async ({ sent, readAt }) => {
    await readAt(5 * MINUTE_MS);
    await readAt(60 * MINUTE_MS);
    assert.equal(sent.length, 0);
  });
});

// Catches a rhythm that takes the new state object of a passed minute for a change.
test("a camp at which the minutes change nothing is not saved", async () => {
  // decision: D-207 "The open game also saves every 5 real minutes where the work at the camp (D-1004) changed the game state."
  await onStore(atStandstill(), async ({ sent, readAt }) => {
    await readAt(5 * MINUTE_MS);
    await readAt(10 * MINUTE_MS);
    assert.equal(sent.length, 0);
  });
});

// Catches a camp compared with the one of the rhythm's last save, so a change another save already
// sent goes again.
test("a change of the camp that another save sent is not saved again by the rhythm", async () => {
  // decision: D-207 "The open game also saves every 5 real minutes where the work at the camp (D-1004) changed the game state."
  await onStore(atStandstill(), async ({ store, sent, readAt }) => {
    store.actWithoutCatchUp((take) => {
      const state = store.get();
      take({
        state: {
          ...state,
          camp: { ...state.camp, leaveAtLeast: { stick: 1 } },
        },
        events: [],
      });
    });
    await turns();
    assert.equal(sent.length, 1, "precondition: the act is saved");
    await readAt(10 * MINUTE_MS);
    assert.equal(sent.length, 1);
  });
});

// Catches the end of a map run and the rhythm of the camp making two saves of one result, and a
// rhythm not counted anew from that one save.
test("a reading that ends a map run when the camp is due saves once, and the camp is next due 5 minutes later", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”, „Zatrzymaj”, „Odbierz”, buying a branch rank, „Restart”, „Zakończ”, „Zamknij” of the report, a pause and a pace — right after a manual map run ends in a completion or in the character's death, right after a reading of the clock or a catch-up whose result ended map runs of earning loops, with one save for that result"
  await onStore(loopAboutToEnd(), async ({ store, sent, readAt }) => {
    await readAt(5 * MINUTE_MS);
    assert.equal(
      store.get().loops[1].runNumber,
      2,
      "precondition: the reading ended the map run",
    );
    assert.equal(sent.length, 1);
    await readAt(6 * MINUTE_MS);
    assert.equal(sent.length, 1);
  });
});

// Catches a rhythm that waits for the next game minute, or loses the save, where the reading at which
// it is due passes none.
test("a rhythm due at a reading that passes no game minute saves what the minutes before changed", async () => {
  // decision: D-207 "The open game also saves every 5 real minutes where the work at the camp (D-1004) changed the game state."
  // The catch-up leaves the loop clock half a minute before the start, so no minute ends at 5 minutes.
  const state = withSaveTime(atCamp(), T0 - MINUTE_MS / 2);
  await onStore(state, async ({ store, sent, readAt }) => {
    store.catchUp();
    await readAt(4.5 * MINUTE_MS);
    assert.equal(sent.length, 0);
    await readAt(5 * MINUTE_MS);
    assert.equal(sent.length, 1);
  });
});

// Catches a save that reads the clock itself, finds the camp due and asks for a second save after it.
test("a save that itself reads the clock when the camp is due is one request, and counts for the camp", async () => {
  await onStore(atCamp(), async ({ store, sent, moveTo, readAt }) => {
    moveTo(6 * MINUTE_MS);
    store.saveNow();
    await turns();
    assert.equal(sent.length, 1);
    await readAt(7 * MINUTE_MS);
    assert.equal(sent.length, 1);
  });
});

// Catches a rhythm that waits, after the date is turned back, until the date passes the old save.
test("after the date is turned back the camp is saved 5 minutes after the date read then", async () => {
  await onStore(atCamp(), async ({ sent, readAt }) => {
    await readAt(-60 * MINUTE_MS);
    for (let minute = -59; minute <= -55; minute += 1)
      await readAt(minute * MINUTE_MS);
    assert.equal(sent.length, 1);
  });
});
