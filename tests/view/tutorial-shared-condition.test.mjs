// The advice of a common condition as a step of the tutorial (D-810, D-482, D-525, D-526, D-528): when the tracker
// begins it, what keeps it standing, what hides it and what brings it back. The tracker runs in the real store, on
// jsdom through tests/view/page-document.mjs (D-264), as tests/view/tutorial-tracker.test.mjs does; what the program
// panel reports at a closed editing is told by the case, and what the layer draws is not tested here (D-88).
import { assert, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;

/** The advice of a group of three rules at its start, sharing the condition of a temperature below 36.5. */
const ADVICE = {
  groupId: 1,
  place: "start",
  count: 3,
  firstRuleId: 100,
  condition: { kind: "temperatureBelow", value: 36.5 },
};

/** Ala in a new game with Las open, in no map run. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** Runs `body` with a store built on Ala's game and its tracker as `hints`, on Node's mocked timers. */
async function onTracker(body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const store = createStateStore({
      state: idle(),
      revision: 0,
      client: {
        saveGame: () => Promise.resolve({ kind: "saved", revision: 1 }),
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    try {
      await body(store);
    } finally {
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

// Catches the advice beginning without an editing that closes: an entry to a screen or a drag reports the advice
// open, and the step must not stand for it.
test("a report of the advice that does not close an editing begins no step", () =>
  onTracker((store) => {
    store.hints.report({ elements: { sharedRule: true } });
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: false },
    });
    assert.equal(store.hints.standing(), null);
  }));

// Catches the step standing at once after a closed editing, without its element on the screen, or not standing at
// the element the panel marks.
test("a closed editing with a fitting group makes the step stand at its element once the element is on the screen", () =>
  onTracker((store) => {
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: true },
    });
    assert.equal(
      store.hints.standing(),
      null,
      "no step while its element is hidden (D-525)",
    );
    store.hints.report({ elements: { sharedRule: true } });
    const standing = store.hints.standing();
    assert.equal(standing?.id, "sharedCondition");
    assert.equal(standing?.element, "sharedRule");
    assert.deepEqual(standing?.advice, ADVICE);
  }));

// decision: D-810 "When an editing of a program rule or of a rule group closes (D-288), a step of the tutorial (D-482) advises writing in the condition of a rule group the condition that at least three program rules standing directly one after another share"
// Catches the step ending while the other panel, which is not on the screen, reports nothing about the group.
test("a report of another panel that holds no advice does not take the advice away", () =>
  onTracker((store) => {
    store.hints.report({ elements: { sharedRule: true } });
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: true },
    });
    store.hints.report({ layout: { owner: "run", advice: null } });
    assert.equal(store.hints.standing()?.id, "sharedCondition");
  }));

// Catches the step staying after the program holds no fitting group any more.
test("the panel that holds the advice reporting none ends the step", () =>
  onTracker((store) => {
    store.hints.report({ elements: { sharedRule: true } });
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: true },
    });
    store.hints.report({ layout: { owner: "programs", advice: null } });
    assert.equal(store.hints.standing(), null);
  }));

// Catches the step counting as shown before the player has seen and closed it, or not counting after „Rozumiem”.
test("the step counts as shown once the player closes it with „Rozumiem”", () =>
  onTracker((store) => {
    store.hints.report({ elements: { sharedRule: true } });
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: true },
    });
    store.hints.stood("sharedCondition");
    store.hints.press("sharedCondition", "understood");
    assert.equal(store.hints.standing(), null);
    assert.ok(store.get().hints.shown.includes("sharedCondition"));
  }));

// Catches a run stopped by „Zakończ” ending the step, which stops no map run and whose moment does not belong to one.
test("stopping a map run leaves the step standing while the group holds", () =>
  onTracker((store) => {
    store.hints.report({ elements: { sharedRule: true } });
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: true },
    });
    store.hints.runStopped("mapRun");
    assert.equal(store.hints.standing()?.id, "sharedCondition");
  }));

// Catches the step not coming back after „Pokaż podpowiedzi od nowa” while the group still stands (D-528).
test("bringing the hints back shows the step again at once while the group still holds", () =>
  onTracker((store) => {
    store.hints.report({ elements: { sharedRule: true } });
    store.hints.report({
      layout: { owner: "programs", advice: ADVICE, closed: true },
    });
    store.hints.stood("sharedCondition");
    store.hints.press("sharedCondition", "understood");
    store.hints.restore();
    assert.equal(store.hints.standing()?.id, "sharedCondition");
  }));
