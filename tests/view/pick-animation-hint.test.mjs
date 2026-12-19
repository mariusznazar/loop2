// The first play of the animation of the pick as a hint of the tutorial (D-518, D-525, D-482): the step „Jak {imię}
// wybiera regułę” with „Pokaż jeszcze raz” and „Rozumiem”, the map run held in the pause while it plays, and the wait
// while the list of the program is hidden. The game view is built as the page builds it, with the real store, tracker,
// layer, screen of a map run and program panel, on jsdom through tests/view/page-document.mjs (D-264); the buttons are
// pressed as a player presses them and the game state is read back from the document the view keeps (`keep`). Where the
// frame of the step lies in a real window is the browser check's (D-88): jsdom lays nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const RUN_ADDRESS = "#/postac/1/przejscie";
const CHARACTER_ADDRESS = "#/postac/1";
const SENT = { mapId: "forest", characterId: 1, programId: 1 };
// No stick lies below 0, so this condition never holds.
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };

/** The marks the pick reads in `RULES` give, from the top: the group holds, the first rule does not, the second wins. */
const MARKS = ["grupa spełniona", "✗ nie pasuje", "✓ wygrywa"];
const RULES = [
  { condition: NEVER, action: EXPLORE },
  { condition: ALWAYS, action: EXPLORE },
];
const STEP = { heading: "Podpowiedź", title: "Jak Ala wybiera regułę" };

/** A stand-in for `performance` that a case moves by hand (the page's React measures through it). */
const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/** Runs `body` on a page of its own in the computer layout, with mocked timers and a still date. */
async function onPage(body) {
  await withPage(async ({ root }) => {
    Object.defineProperty(globalThis.window, "innerWidth", {
      value: 1280,
      configurable: true,
    });
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let now = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => now),
    });
    try {
      await body({
        root,
        pass: (ms) => {
          now += ms;
        },
        reading: () => inAct(() => mock.timers.tick(200)),
      });
    } finally {
      Object.defineProperty(globalThis, "performance", saved);
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

const all = (root) => [root, ...root.querySelectorAll("*")];
const byClass = (root, name) =>
  all(root).filter((element) => element.classList.contains(name));
const buttonIn = (root, text) =>
  all(root).find(
    (element) =>
      element.localName === "button" &&
      (element.textContent === text ||
        element.getAttribute("aria-label") === text),
  );

/** The address of the page with a history of its own, which tells its listener of each `go` as the browser does. */
function fakeAddress(hash) {
  const entries = [hash];
  let listener = () => undefined;
  return {
    hash: () => entries[entries.length - 1],
    go: (next) => {
      entries.push(next);
      listener();
    },
    replace: (next) => {
      entries[entries.length - 1] = next;
    },
    reload: () => undefined,
    onChange: (call) => {
      listener = call;
      return () => undefined;
    },
  };
}

/** The game of `state` built in the page as a reload at `address`'s hash builds it. */
async function viewOf(state, address) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      state,
      revision: 1,
      address,
      entry: "address",
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  globalThis.document.body.append(view.element);
  // The layer scans the page when the game's element changes; this first change, once the element is in the
  // page, is what the clock's first drawing is in the running game.
  await inAct(() =>
    view.element.append(globalThis.document.createElement("i")),
  );
  return view;
}

const heldState = (view) => inAct(() => view.keep().document.game);
const runScreenOf = (root) => byClass(root, "run-screen")[0];
const headerButton = (root, text) =>
  buttonIn(byClass(runScreenOf(root), "run-header")[0], text);
const marksOf = (root) =>
  byClass(runScreenOf(root), "scan-mark").map((mark) => mark.textContent);
const lightsOf = (root) => byClass(runScreenOf(root), "scan-light");

/** The steps that stand, each as its heading and title; one at most may stand (D-526). */
const stepsOf = (root) =>
  byClass(root, "tutorial-step").map((step) => ({
    heading: byClass(step, "tutorial-step-heading")[0].textContent,
    title: byClass(step, "tutorial-step-title")[0].textContent,
  }));
const stepButtons = (root) =>
  all(root)
    .filter((element) => element.closest(".tutorial-step") !== null)
    .filter((element) => element.localName === "button")
    .map((button) => button.textContent);
const stepButton = (root, text) =>
  all(root).find(
    (element) =>
      element.localName === "button" &&
      element.closest(".tutorial-step") !== null &&
      element.textContent === text,
  );

/**
 * Ala's map run of Las under `RULES`, going on, the hints of the tutorial counted as shown but the animation of the
 * pick, which the copy of two rules begins.
 */
function going() {
  const camp = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const program = programFromRules(...RULES);
  const state = send(setProgram(camp, program).state, SENT, 0).state;
  const shown = Object.keys(HINTS).filter((id) => id !== "pickAnimation");
  return { ...state, hints: { shown, restored: false } };
}

// Catches the animation not playing by itself, one that plays and leaves the map run going, a step with other buttons
// than the data's, and a hint counted as shown before the player has pressed its button.
test("the first time the copy holds two rules the animation plays by itself under the step „Jak {imię} wybiera regułę”, the map run held in the pause", async () => {
  // decision: D-518 "It plays by itself the first time the copy holds two program rules, that play being a hint of the tutorial (D-482), and again at each click on its button in the header of the program."
  // decision: D-518 "While it plays the map run stands in the same pause as after „Pauza”, which lasts after it until „Wznów”."
  await onPage(async ({ root, pass, reading }) => {
    const view = await viewOf(going(), fakeAddress(RUN_ADDRESS));
    assert.deepEqual(stepsOf(root), [STEP]);
    assert.deepEqual(stepButtons(root), ["Pokaż jeszcze raz", "Rozumiem"]);
    assert.deepEqual(marksOf(root), MARKS);
    const held = await heldState(view);
    assert.equal(held.paused, true, "the map run stands in the pause");
    assert.ok(
      !held.hints.shown.includes("pickAnimation"),
      "the hint counts only once its button is pressed",
    );
    pass(60_000);
    await reading();
    assert.equal(
      (await heldState(view)).run.minute,
      held.run.minute,
      "no game minute passes under the marks",
    );
    await inAct(() => view.dispose());
  });
});

// Catches „Pokaż jeszcze raz” that lets the play run on from where it stood, one that lifts the pause, and one that
// closes the step.
test("„Pokaż jeszcze raz” plays the animation again from the top, the pause stays and the step stands", async () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run."
  await onPage(async ({ root }) => {
    const view = await viewOf(going(), fakeAddress(RUN_ADDRESS));
    const before = lightsOf(root);
    assert.equal(before.length, 3, "a light stands on each row the pick reads");
    await press(stepButton(root, "Pokaż jeszcze raz"));
    const after = lightsOf(root);
    assert.equal(after.length, 3);
    assert.ok(
      after.every((light) => !before.includes(light)),
      "the lights are drawn anew, so the animation begins from the top",
    );
    assert.deepEqual(marksOf(root), MARKS);
    assert.deepEqual(stepsOf(root), [STEP]);
    assert.equal((await heldState(view)).paused, true);
    await inAct(() => view.dispose());
  });
});

// Catches „Rozumiem” that leaves the marks standing, one that resumes the map run, one that leaves the hint uncounted,
// and a „Wznów” after it that does not resume.
test("„Rozumiem” stops the animation and closes the step, counts the hint, and the map run stays in the pause until „Wznów”", async () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run."
  await onPage(async ({ root }) => {
    const view = await viewOf(going(), fakeAddress(RUN_ADDRESS));
    await press(stepButton(root, "Rozumiem"));
    assert.deepEqual(marksOf(root), [], "the marks are off");
    assert.deepEqual(stepsOf(root), [], "the step is closed");
    const closed = await heldState(view);
    assert.ok(closed.hints.shown.includes("pickAnimation"), "it counts");
    assert.equal(closed.paused, true, "the map run stays in its pause");
    await press(headerButton(root, "Wznów"));
    assert.equal((await heldState(view)).paused, false, "„Wznów” resumes it");
    assert.deepEqual(stepsOf(root), [], "a hint shown does not come back");
    await inAct(() => view.dispose());
  });
});

// Catches „Wznów” that leaves the marks, and a step that plays again after it by itself.
test("„Wznów” during the first play takes the marks off and resumes the map run, and the animation does not play again by itself", async () => {
  // decision: D-518 "While the animation plays, a click on its button in the header of the program or on „Pokaż jeszcze raz” of its step starts it again from the top, „Rozumiem” stops it and closes its step, „Wznów” ends it, takes its marks off and resumes the map run, and „Restart” and „Zakończ” end it together with the map run."
  await onPage(async ({ root }) => {
    const view = await viewOf(going(), fakeAddress(RUN_ADDRESS));
    await press(headerButton(root, "Wznów"));
    assert.deepEqual(marksOf(root), []);
    assert.equal((await heldState(view)).paused, false);
    assert.deepEqual(stepsOf(root), [STEP], "the step waits for its button");
    assert.deepEqual(marksOf(root), [], "and the play is not started anew");
    await inAct(() => view.dispose());
  });
});

// Catches the animation lost because the list was hidden when the copy first held two rules, one that plays while the list
// is hidden, and one that plays on the screen it comes back to without the pause.
test("the animation waits while the screen of the list is not shown and plays, with the map run in the pause, when the list comes back", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  await onPage(async ({ root }) => {
    const address = fakeAddress(CHARACTER_ADDRESS);
    const view = await viewOf(going(), address);
    assert.deepEqual(stepsOf(root), [], "no list stands on the screen Postać");
    const waiting = await heldState(view);
    assert.equal(waiting.paused, false, "the map run goes on");
    assert.ok(!waiting.hints.shown.includes("pickAnimation"), "not counted");
    await inAct(() => address.go(RUN_ADDRESS));
    assert.deepEqual(stepsOf(root), [STEP]);
    assert.deepEqual(marksOf(root), MARKS);
    assert.equal((await heldState(view)).paused, true);
    await inAct(() => view.dispose());
  });
});

// Catches a step standing over the editing of a rule that takes the place of the list, a hint counted while it hides
// the list, and a list that comes back without the animation or without the pause.
test("while the editing of a rule stands in place of the list the step does not stand or count, and the animation plays again when the list comes back", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  await onPage(async ({ root }) => {
    const view = await viewOf(going(), fakeAddress(RUN_ADDRESS));
    assert.deepEqual(stepsOf(root), [STEP]);
    await press(byClass(runScreenOf(root), "rule-list-row")[0]);
    assert.equal(byClass(runScreenOf(root), "rule-list-row").length, 0);
    assert.deepEqual(stepsOf(root), [], "no step over the editing");
    assert.ok(
      !(await heldState(view)).hints.shown.includes("pickAnimation"),
      "and it does not count",
    );
    await press(buttonIn(runScreenOf(root), "Gotowe"));
    assert.deepEqual(stepsOf(root), [STEP], "the step is back with the list");
    assert.deepEqual(marksOf(root), MARKS, "and the animation plays");
    assert.equal((await heldState(view)).paused, true);
    await inAct(() => view.dispose());
  });
});
