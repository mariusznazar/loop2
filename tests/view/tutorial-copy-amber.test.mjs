// The steps of the later moments at the unsaved changes of the copy and at an amber bar of a rule of the copy (D-482, D-525,
// D-526, D-527): what the program panel marks for them, where the step of a rule that cannot start stands as the bars
// change, and what a folded group and the editing of a rule do to it. The store, the tracker, the layer, the screen of a
// map run and its program panel are the real ones, on jsdom through tests/view/page-document.mjs (D-264), with Node's
// mocked timers, a date that stands still and a clock that is never read; where the frame of a step lies in a real window
// is the browser check's (D-88): jsdom lays nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { markHintShown } from "../../dist/browser/sim/hints.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const RUN = { kind: "run", characterId: 1 };
const ALWAYS = { kind: "always" };
// A combat action outside combat cannot start: its bar is amber with „tylko w walce” (D-309).
const KICK = { kind: "kick" };
const EXPLORE = { kind: "explore" };

// A rule with the action KICK, which the character has not discovered, has an amber bar whatever its condition says (D-308); EXPLORE can start.
const AMBER = KICK;
const OK = EXPLORE;
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, ...rules) => ({
  id,
  name: `Group ${id}`,
  condition: ALWAYS,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

/** The hints of the first visits, the first map run, the windows and the other moments, counted as shown. */
const SHOWN_BEFORE = [
  "headquartersSteps",
  "characterSteps",
  "mapsSteps",
  "firstRunWindow",
  "firstRunSteps",
  "skillsWindow",
  "bracketWindow",
  "pickAnimation",
  "discovery",
  "chill",
  "campfire",
];

/**
 * Ala on the map Las with `saved` as her program, which the copy takes, the hints counted as shown but those of the
 * moments of the cases, and the copy's program replaced by `copy` where it is given: a copy that differs from its base
 * holds unsaved changes.
 */
function game(saved, copy, ...alsoShown) {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  state = setProgram(state, saved).state;
  state = send(state, SENT, CLOCK_MS).state;
  state = [...SHOWN_BEFORE, ...alsoShown].reduce(markHintShown, state);
  return copy === undefined ? state : withCopy(state, copy);
}

/** `state` with the program of the copy of its map run replaced by `next`. */
const withCopy = (state, next) => ({
  ...state,
  run: { ...state.run, copy: { ...state.run.copy, program: next } },
});

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

const refused = () => {
  throw new Error("the case calls no other control");
};

/** The controls of a program panel of the screen of a map run; the cases call none of them. */
const PANEL_CONTROLS = {
  editCopy: refused,
  editProgram: refused,
  createProgram: refused,
  renameProgram: refused,
  deleteProgram: refused,
  saveCopy: refused,
  saveCopyAsNew: refused,
  discardCopy: refused,
  switchProgram: refused,
};

/**
 * Runs `body` with the real store built on `state`, the real screen of a map run drawn in `gameElement` with its program
 * panel, and the layer of the tutorial over it; `redraw` draws the screen again from the state the store holds now, and
 * `edit` makes the copy's program `next` through the store, as an edit of the player does.
 */
async function onScreen(state, body) {
  await withPage(async ({ window, document }) => {
    Object.defineProperty(window, "innerWidth", {
      value: 1300,
      configurable: true,
    });
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const now = mock.method(globalThis.performance, "now", () => 0);
    const store = createStateStore({
      state,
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
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    const screenState = createRunScreenState({
      game: { get: () => store.get(), halted: () => false },
      reducedMotion: () => false,
    });
    const controls = {
      togglePause: () =>
        store.act((take) => take(setPaused(store.get(), !store.get().paused))),
      setPace: () => undefined,
      restart: () => undefined,
      end: () => undefined,
      saveAndEnd: () => undefined,
      discardAndEnd: () => undefined,
      back: () => undefined,
      openWindow: () => undefined,
      closeWindow: () => undefined,
      openMap: () => undefined,
      effectEnded: () => undefined,
    };
    const panel = createProgramPanel(PANEL_CONTROLS, "run", undefined, {
      state: screenState,
      answers: controls,
    });
    const screen = await inAct(() =>
      createRunScreen(
        panel,
        controls,
        createChronicle(state),
        screenState,
        createPageLayout(),
      ),
    );
    gameElement.append(screen.element);
    const redraw = () =>
      doing(() => {
        const current = store.get();
        if (current.run !== null) screen.update(current, current.run, []);
      });
    const edit = (next) =>
      doing(() =>
        store.act((take) =>
          take({ state: withCopy(store.get(), next), events: [] }),
        ),
      ).then(redraw);
    let layer = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => RUN,
        });
        store.hints.moved(RUN, true);
      });
      await redraw();
      await body({ store, document, redraw, edit });
    } finally {
      if (layer !== null) await doing(() => layer.dispose());
      await doing(() => screen.dispose());
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

const buttonOf = (document, label) =>
  [...document.querySelectorAll("button")].find((button) =>
    button.textContent.endsWith(label),
  );

/** The steps that stand, each as its heading and title; one at most may stand (D-526). */
function stepsOf(document) {
  return [...document.querySelectorAll(".tutorial-step")].map((step) => ({
    heading: step.querySelector(".tutorial-step-heading").textContent,
    title: step.querySelector(".tutorial-step-title").textContent,
  }));
}

const marked = (document, name) => [
  ...document.querySelectorAll(`[data-tutorial="${name}"]`),
];

/** The numbers of the rules whose row carries the mark of the amber bar, from the top. */
const amberMarks = (document) =>
  marked(document, "amberBar").map((row) => Number(row.dataset.rule));

const AMBER_STEP = [{ heading: "Podpowiedź", title: "Pomarańczowy pasek" }];

const TWO_AMBER = program(
  group(1, rule(11, ALWAYS, KICK), rule(12, ALWAYS, KICK)),
);
// The character starts the map run on rule 1, whose action goes on while the copy changes (D-527); the copy's amber rules have other numbers.
const SAVED = program(group(1, rule(1, ALWAYS, EXPLORE)));

// Catches the copy's bar left unmarked or marked while the copy holds no unsaved change: the layer lights the first shown
// element of the name, so the step would stand nowhere, or stand at a copy that is saved.
test("the panel of the copy marks the line „Niezapisane zmiany.” with „Zapisz w programie” while the copy has unsaved changes, and nothing else", async () => {
  await onScreen(
    game(SAVED, TWO_AMBER, "ruleCannotStart"),
    async ({ document }) => {
      const bars = marked(document, "unsavedBar");
      assert.equal(bars.length, 1, "the bar is marked once");
      assert.ok(bars[0].textContent.includes("Niezapisane zmiany."));
      assert.ok(bars[0].contains(buttonOf(document, "Zapisz w programie")));
    },
  );
  await onScreen(game(SAVED, undefined), async ({ document }) => {
    assert.equal(marked(document, "unsavedBar").length, 0);
  });
});

// Catches a step of the changed copy standing with the counter and „Pomiń” of a first visit, standing for a copy that
// holds no change, or not closing with „Rozumiem”.
test("the step of the changed copy stands with „Podpowiedź”, its title and „Rozumiem” alone, and counts once pressed", async () => {
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  const changed = program(
    group(1, rule(11, ALWAYS, EXPLORE), rule(12, ALWAYS, EXPLORE)),
  );
  await onScreen(
    game(SAVED, changed, "ruleCannotStart"),
    async ({ store, document, redraw }) => {
      assert.deepEqual(stepsOf(document), [
        { heading: "Podpowiedź", title: "Niezapisane zmiany" },
      ]);
      assert.deepEqual(
        [...document.querySelectorAll(".tutorial-step button")].map(
          (button) => button.textContent,
        ),
        ["Rozumiem"],
      );
      assert.ok(!store.get().hints.shown.includes("copyChange"));
      await press(buttonOf(document, "Rozumiem"));
      await redraw();
      assert.deepEqual(stepsOf(document), []);
      assert.ok(store.get().hints.shown.includes("copyChange"));
    },
  );
  await onScreen(
    game(SAVED, undefined, "ruleCannotStart"),
    async ({ document }) => {
      assert.deepEqual(stepsOf(document), [], "a copy with no change");
    },
  );
});

// Catches every amber bar marked, or a bar that is not amber marked, so the step stands at a row that can start, or at the
// lowest of the amber ones.
test("the program marks the one row at the highest amber bar, and no row whose bar is not amber", async () => {
  // decision: D-527 "The step of that moment stands at the highest amber bar on the screen and stays at it while that bar is amber; when that bar stops being amber, the step moves to the highest other amber bar on the screen, and the moment lasts while any bar is amber."
  await onScreen(
    game(
      SAVED,
      program(
        group(
          1,
          rule(11, ALWAYS, EXPLORE),
          rule(12, ALWAYS, KICK),
          rule(13, ALWAYS, KICK),
        ),
      ),
      "copyChange",
    ),
    async ({ document }) => {
      assert.deepEqual(amberMarks(document), [12]);
      assert.deepEqual(stepsOf(document), AMBER_STEP);
    },
  );
  await onScreen(game(SAVED, undefined, "copyChange"), async ({ document }) => {
    assert.deepEqual(amberMarks(document), []);
    assert.deepEqual(stepsOf(document), []);
  });
});

// Catches a step that jumps to a higher bar that turned amber later, one that does not follow when its bar stops, and
// one that closes while another bar stays amber.
test("the step stays at its amber bar while it is amber, moves to the highest other amber bar when it stops, and closes when none is amber", async () => {
  // decision: D-527 "The step of that moment stands at the highest amber bar on the screen and stays at it while that bar is amber; when that bar stops being amber, the step moves to the highest other amber bar on the screen, and the moment lasts while any bar is amber."
  const rules = (first, second, third) =>
    program(
      group(
        1,
        rule(11, ALWAYS, first),
        rule(12, ALWAYS, second),
        rule(13, ALWAYS, third),
      ),
    );
  await onScreen(
    game(SAVED, rules(OK, AMBER, OK), "copyChange"),
    async ({ store, document, edit }) => {
      assert.deepEqual(amberMarks(document), [12]);
      await edit(rules(AMBER, AMBER, OK));
      assert.deepEqual(amberMarks(document), [12], "a higher bar came later");
      await edit(rules(AMBER, AMBER, AMBER));
      assert.deepEqual(amberMarks(document), [12]);
      await edit(rules(AMBER, OK, AMBER));
      assert.deepEqual(amberMarks(document), [11], "the highest other bar");
      assert.deepEqual(stepsOf(document), AMBER_STEP, "the step stays");
      await edit(rules(OK, OK, AMBER));
      assert.deepEqual(amberMarks(document), [13]);
      assert.deepEqual(stepsOf(document), AMBER_STEP);
      await edit(rules(OK, OK, OK));
      assert.deepEqual(amberMarks(document), []);
      assert.deepEqual(stepsOf(document), [], "the moment is over");
      assert.ok(store.get().hints.shown.includes("ruleCannotStart"));
    },
  );
});

// Catches a rule of a folded group given a step, and a step lost while another amber bar stands on the screen (D-525, D-527).
test("a rule in a folded group gives no step: the step moves to an amber bar on the screen, and with none it stands once the group is unfolded", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  const groups = (first, second) =>
    program(
      group(1, rule(11, ALWAYS, first)),
      group(2, rule(21, ALWAYS, second)),
    );
  const fold = (document, number) =>
    document
      .querySelector(`[data-group="${number}"] .rule-list-header button`)
      .click();
  await onScreen(
    game(SAVED, groups(AMBER, AMBER), "copyChange"),
    async ({ document, redraw, edit }) => {
      assert.deepEqual(amberMarks(document), [11]);
      await doing(() => fold(document, 1));
      await redraw();
      assert.deepEqual(amberMarks(document), [21], "the bar on the screen");
      assert.deepEqual(stepsOf(document), AMBER_STEP);
      await doing(() => fold(document, 2));
      await redraw();
      assert.deepEqual(amberMarks(document), [], "both groups are folded");
      assert.deepEqual(stepsOf(document), []);
      await doing(() => fold(document, 1));
      await redraw();
      assert.deepEqual(amberMarks(document), [11], "the group is back");
      assert.deepEqual(stepsOf(document), AMBER_STEP);
      await edit(groups(OK, AMBER));
      assert.deepEqual(amberMarks(document), [], "the other is still folded");
    },
  );
});

// Catches a step standing over the editing of a rule that takes the place of the list, and the copy's bar standing with it.
test("while the editing of a rule stands in place of the list no bar is marked and no step stands, and the steps come back with the list", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  await onScreen(
    game(SAVED, TWO_AMBER, "copyChange"),
    async ({ document, redraw }) => {
      assert.deepEqual(stepsOf(document), AMBER_STEP);
      await press(document.querySelector('[data-rule="11"]'));
      await redraw();
      assert.equal(document.querySelectorAll(".rule-list-row").length, 0);
      assert.deepEqual(amberMarks(document), []);
      assert.deepEqual(marked(document, "unsavedBar"), []);
      assert.deepEqual(stepsOf(document), []);
      await press(buttonOf(document, "Gotowe"));
      await redraw();
      assert.deepEqual(amberMarks(document), [11]);
      assert.deepEqual(stepsOf(document), AMBER_STEP);
    },
  );
});

// Catches a step standing at the bar of a rule whose action goes on while another rule wins (its bar stands in `running`),
// which D-527 gives no moment, and the moment started by the next amber bar instead.
test("the rule whose action goes on while another wins gets no step, and an amber bar below it does", async () => {
  // decision: D-527 "A program rule whose action is being carried out while another rule wins starts no moment of a program rule that cannot start (D-482): the step of that moment stands only at an amber bar (D-308), and such a rule starts the moment once its action ends and its bar turns amber."
  const carried = (...rest) =>
    program(group(1, rule(5, ALWAYS, EXPLORE), rule(1, ALWAYS, KICK), ...rest));
  await onScreen(
    game(SAVED, carried(), "copyChange"),
    async ({ document, edit }) => {
      const barOf = (id) =>
        document.querySelector(`[data-rule="${id}"]`).classList;
      assert.ok(
        barOf(1).contains("running") && barOf(1).contains("bar-blocked"),
      );
      assert.deepEqual(amberMarks(document), []);
      assert.deepEqual(stepsOf(document), []);
      await edit(carried(rule(2, ALWAYS, KICK)));
      assert.deepEqual(amberMarks(document), [2]);
      assert.deepEqual(stepsOf(document), AMBER_STEP);
    },
  );
});
