// A store of the game state run on jsdom with the browser's clock in the case's hands. Node's mocked
// timers fire the readings of the clock and the checks of the saver, and no real second is waited for.
import { withPage } from "./page-document.mjs";
import { mock } from "node:test";
import { createStateStore } from "../../dist/browser/view/state-store.js";

/** The real date a store starts at. */
const START_MS = 1_760_000_000_000;

/** Gives the answers of the save requests their turns. */
export async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

/**
 * Runs `body` with a store built on `state`. The save requests stand in `sent`, each answered as saved
 * at once, and the results the store took in `taken`. `pass` moves the real time and fires the timers
 * due, a reading every 200 ms among them; `gap` lets `ms` go by with no timer, as in a browser tab that is
 * not visible, and then one reading come.
 */
export async function onStore(state, body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    let elapsed = 0;
    const date = mock.method(Date, "now", () => START_MS + elapsed);
    const real = Object.getOwnPropertyDescriptor(globalThis, "performance");
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: { now: () => elapsed },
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
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: (one) => taken.push(one),
      onReading: () => undefined,
    });
    const pass = async (ms) => {
      for (let left = ms; left > 0; left -= 200) {
        elapsed += Math.min(left, 200);
        mock.timers.tick(Math.min(left, 200));
        await turns();
      }
    };
    const gap = async (ms) => {
      elapsed += ms - 200;
      await pass(200);
    };
    try {
      await body({ store, sent, taken, pass, gap });
    } finally {
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      Object.defineProperty(globalThis, "performance", real);
    }
  });
}
