// The clock of the map run waits for the turns of a fight (D-830). The fight is a real one: the wolf of
// Wataha against a program that only kicks takes 27 turns, far more than the 5 seconds of its 5 game
// minutes at the pace 1 hold.
import { assert, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { setPace, setPaused, setProgram } from "../../dist/browser/sim/game.js";
import { startClock } from "../../dist/browser/view/clock.js";
import { createReadings } from "../../dist/browser/view/scene-readings.js";
import {
  createStateStore,
  shownTurnOf,
} from "../../dist/browser/view/state-store.js";
import { attackedRun } from "../sim/attack-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";

const always = (kind) =>
  programFromRules({ condition: { kind: "always" }, action: { kind } });

/** The game in minute 91, that of the wolf's attack. */
const fighting = () => attackedRun(always("kick"), { mapId: "forestPack" });

/** The game one minute before that attack, its draw still to come. */
function beforeTheAttack() {
  const state = fighting();
  return {
    ...state,
    run: {
      ...state.run,
      minute: 90,
      activeCombat: null,
      lastCombat: null,
      attackRandom: 35,
      current: {
        activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
        startMinute: 85,
        endMinute: 120,
        stepTo: null,
      },
    },
  };
}

/** Runs `body` with a clock on `state` and the browser's clock in the case's hands. */
function onClock(state, body) {
  const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
  let elapsed = 0;
  Object.defineProperty(globalThis, "performance", {
    configurable: true,
    value: { now: () => elapsed },
  });
  const store = {
    state,
    fight: { kept: null },
    get: () => store.state,
    apply(result) {
      store.state = result.state;
    },
  };
  const clock = startClock(store);
  try {
    body({
      store,
      pass(ms) {
        elapsed += ms;
        clock.flush();
      },
    });
  } finally {
    clock.dispose();
    Object.defineProperty(globalThis, "performance", saved);
  }
}

/** The game time of the state, in thousandths of a game minute. */
const gameTime = ({ run, realMsCarry }) => run.minute * 1000 + realMsCarry;

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 0.001, `${actual} ≠ ${expected}`);

const turnIs = ({ turn, share }, expectedTurn, expectedShare) => {
  assert.equal(turn, expectedTurn);
  close(share, expectedShare);
};

test("a fight whose turns need more time than is left passes slower, and the turns at their own pace", () => {
  // decision: D-21 "In a fight the clock of a map run may pass slower than one game minute per real second times the pace, as D-830 gives."
  onClock(fighting(), ({ store, pass }) => {
    pass(2700);
    // 2700 ms of the 27000 the turns need are a tenth, so a tenth of the 5 game minutes passes.
    close(gameTime(store.state), 91_500);
    turnIs(store.fight.kept.turn, 2, 0.7);
  });
});

test("the last turn ends as the fifth game minute does, and the time after it passes as usual", () => {
  onClock(fighting(), ({ store, pass }) => {
    for (let tick = 0; tick < 134; tick += 1) pass(200);
    assert.equal(store.state.run.minute, 95);
    assert.ok(store.state.run.activeCombat, "the fight is still under way");
    pass(200);
    pass(200);
    assert.equal(store.state.run.activeCombat, null);
    close(gameTime(store.state), 96_200);
    assert.equal(store.fight.kept, null);
  });
});

test("one reading past the end of the turns passes the fight and then the rest at the usual rate", () => {
  onClock(fighting(), ({ store, pass }) => {
    pass(28_000);
    close(gameTime(store.state), 97_000);
  });
});

test("turns that need less time than is left pass at the usual rate", () => {
  onClock(fighting(), ({ store, pass }) => {
    pass(0);
    const { kept } = store.fight;
    store.fight.kept = { ...kept, turn: { turn: 25, share: 0 } };
    pass(1000);
    close(gameTime(store.state), 92_000);
  });
});

test("an attack within one reading slows what comes after it, with the creature's run-in", () => {
  onClock(beforeTheAttack(), ({ store, pass }) => {
    pass(3000);
    assert.equal(store.state.run.activeCombat.attackMinute, 91, "precondition");
    // 1000 ms to the attack, then 2000 of the 27300 the run-in and the turns need, of 5000 left.
    close(gameTime(store.state), 91_000 + (2000 * 5000) / 27_300);
    turnIs(store.fight.kept.turn, 1, 0.7);
  });
});

test("a change of the pace takes back no turn, and a turn still passes the same game time", () => {
  onClock(fighting(), ({ store, pass }) => {
    pass(2700);
    store.state = setPace(store.state, 2).state;
    pass(135);
    turnIs(store.fight.kept.turn, 2, 0.97);
    close(gameTime(store.state), 91_550);
  });
});

test("a change of the program goes back to the first changed turn once time goes on", () => {
  onClock(fighting(), ({ store, pass }) => {
    pass(2700);
    const paused = setPaused(store.state, true).state;
    store.state = setProgram(paused, always("dodge")).state;
    pass(1000);
    turnIs(store.fight.kept.turn, 2, 0.7);
    store.state = setPaused(store.state, false).state;
    pass(0);
    turnIs(store.fight.kept.turn, 0, 0);
    assert.equal(store.fight.kept.looks.length, 64, "precondition");
    // 4500 ms of the fight are left, and the 64 turns of a dodging character need 64000.
    pass(1000);
    close(gameTime(store.state), 91_500 + 4500 / 64);
  });
});

/** Runs `body` with a store of `state`, its browser clock in the case's hands. */
async function onStore(state, body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let elapsed = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: { now: () => elapsed },
    });
    const store = createStateStore({
      state,
      revision: 0,
      client: { saveGame: () => new Promise(() => {}) },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    try {
      body({ store, pass: (ms) => (elapsed += ms) });
    } finally {
      store.dispose();
      mock.timers.reset();
      Object.defineProperty(globalThis, "performance", saved);
    }
  });
}

test("the store holds the one turn shown beside its game state, from a load on", async () => {
  await onStore(fighting(), ({ store, pass }) => {
    turnIs(shownTurnOf(store.get()), 0, 0);
    pass(2700);
    store.act(() => {});
    turnIs(shownTurnOf(store.get()), 2, 0.7);
    close(gameTime(store.get()), 91_500);
  });
});

test("a scene that comes back to the store's game shows the turn the store holds", async () => {
  await onStore(fighting(), ({ store, pass }) => {
    pass(10_000);
    // The turns of the new program start over, which the passed game time does not tell.
    store.act((take) => take(setProgram(store.get(), always("dodge"))));
    const shown = (state) => {
      const readings = createReadings(
        () => 0,
        () => false,
      );
      readings.take(state, []);
      return readings.shown();
    };
    turnIs(shownTurnOf(store.get()), 0, 0);
    // A copy of the state is one no store holds, so its scene goes by the part of the fight passed.
    const byPart = shown(structuredClone(store.get()));
    assert.ok(!isDeepStrictEqual(shown(store.get()), byPart));
  });
});
