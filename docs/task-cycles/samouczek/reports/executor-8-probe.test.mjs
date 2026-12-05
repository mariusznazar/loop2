// Own-work probe: a mark made from inside a reading of the clock, with a browser clock that moves at
// every read of it, so that each nested reading changes the state.
import { assert, withPage } from "../../tests/view/page-document.mjs";
import { mock, test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  mapRunEnded,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const passing = () =>
  send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    0,
  ).state;

function before(found) {
  let state = passing();
  for (let round = 0; round < 2000; round += 1) {
    const next = advanceMinutes(setPaused(state, false).state, 1).state;
    if (found(next)) return setPaused(state, false).state;
    state = next;
  }
  throw new Error("not reached");
}

async function turns() {
  for (let round = 0; round < 40; round += 1) await Promise.resolve();
}

async function run(state, step, body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => 1_760_000_000_000);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let elapsed = 0;
    let reads = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: {
        now() {
          reads += 1;
          elapsed += step;
          return elapsed;
        },
      },
    });
    const sent = [];
    const taken = [];
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame(submission) {
          sent.push(submission);
          return Promise.resolve({ kind: "saved", revision: sent.length });
        },
      },
      onConflict() {},
      onOutdated() {},
      onSignedOut() {},
      onTaken: (one) => taken.push(one),
      onReading() {},
    });
    try {
      await body({ store, sent, taken, reads: () => reads, now: () => elapsed });
    } finally {
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      Object.defineProperty(globalThis, "performance", saved);
    }
  });
}

const marks = (taken) =>
  taken.filter((one) => one.result.state.hints !== one.before.hints);

test("probe: the chill rule ends a hint at a tick of the clock", async () => {
  await run(before((s) => s.discovery !== null), 0.01, async ({ store, sent, taken, reads }) => {
    store.hints.standing({ mapCard: false }).forEach((h) => store.hints.stood(h.id));
    const minute = store.get().run.minute;
    // The next tick passes a whole game minute and every later read a hundredth of a millisecond.
    const carry = store.get().realMsCarry;
    globalThis.performance.now();
    for (let i = 0; i < 100000; i += 1) globalThis.performance.now();
    mock.timers.tick(200);
    await turns();
    console.log("shown", store.get().hints.shown, "marks", marks(taken).length, "saves", sent.length,
      "minutes", store.get().run.minute - minute, "carry", carry, store.get().realMsCarry, "reads", reads() - 100001);
    assert.deepEqual(store.get().hints.shown, ["noRule"]);
    assert.equal(marks(taken).length, 1);
    assert.deepEqual(sent.at(-1).game.hints.shown, ["noRule"]);
  });
});

test("probe: a death at a tick counts every hint that stood, in one mark", async () => {
  await run(before((s) => mapRunEnded(s.run)), 0.01, async ({ store, sent, taken }) => {
    const ids = store.hints.standing({ mapCard: false }).map((h) => h.id);
    ids.forEach((id) => store.hints.stood(id));
    for (let i = 0; i < 100000; i += 1) globalThis.performance.now();
    mock.timers.tick(200);
    await turns();
    console.log("stood", ids, "shown", store.get().hints.shown, "marks", marks(taken).length,
      "saves", sent.length, sent.map((s) => s.game.hints.shown.length), "ended", mapRunEnded(store.get().run));
    assert.equal(marks(taken).length, 1);
    assert.deepEqual([...store.get().hints.shown].sort(), [...ids].sort());
    assert.deepEqual([...sent.at(-1).game.hints.shown].sort(), [...ids].sort());
  });
});

test("probe: a moment ended by the reading of saveNow is carried by a save", async () => {
  await run(before((s) => s.discovery !== null), 0.01, async ({ store, sent, taken }) => {
    store.hints.standing({ mapCard: false }).forEach((h) => store.hints.stood(h.id));
    for (let i = 0; i < 100000; i += 1) globalThis.performance.now();
    store.saveNow();
    await turns();
    console.log("saveNow shown", store.get().hints.shown, "marks", marks(taken).length, "saves", sent.length, sent.map((s) => s.game.hints.shown));
    assert.deepEqual(sent.at(-1).game.hints.shown, ["noRule"]);
  });
});
