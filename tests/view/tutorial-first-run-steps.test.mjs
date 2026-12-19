// The steps of the first map run on the screen of a map run (D-482, D-519): what the screen marks for them — the scene,
// the frame „Teraz / Potem”, the body row, the bar of the solving condition, „Wznów”, the program and its list of rules —
// and how the seven steps go one after another after „Pokaż mi ekran” over the real screen of a map run, with the copy
// that holds no rule and with the copy that holds one. The store, the tracker, the layer, the screen and its program panel
// are the real ones, on jsdom through tests/view/page-document.mjs (D-264), with Node's mocked timers, a date that stands
// still and a clock that is never read; where the frame of a step stands in a real window, and that it covers neither
// the element it lights nor the header, is the browser check's (D-88): jsdom lays nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  newGame,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const RUN = { kind: "run", characterId: 1 };
const EXPLORE = [
  { condition: { kind: "always" }, action: { kind: "explore" } },
];

/** Ala in a new game with Las open, at the camp; her program holds no rule. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** Ala at the camp with the program „Zawsze → Eksploruj”, which the copy of her map run takes. */
const ruled = () => setProgram(idle(), programFromRules(...EXPLORE)).state;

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
 * panel, and the layer of the tutorial over it; `redraw` draws the screen again from the state the store holds now.
 */
async function onScreen(state, body) {
  await withPage(async ({ document }) => {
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
      createRunScreen(panel, controls, createChronicle(state), screenState),
    );
    gameElement.append(screen.element);
    const redraw = () =>
      doing(() => {
        const current = store.get();
        if (current.run !== null) screen.update(current, current.run, []);
      });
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
      await body({ store, document, gameElement, redraw, panel });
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

/** The heading and the title of the step that stands, or null where none does. */
function stepOf(document) {
  const step = document.querySelector(".tutorial-step");
  if (step === null) return null;
  return {
    heading: step.querySelector(".tutorial-step-heading").textContent,
    title: step.querySelector(".tutorial-step-title").textContent,
  };
}

/** The labels of the buttons of the step that stands. */
const stepButtons = (document) =>
  [...document.querySelectorAll(".tutorial-step button")].map(
    (button) => button.textContent,
  );

/** Starts the first map run, draws the screen and goes through the window to the first step. */
async function toFirstStep({ store, document, redraw }) {
  await doing(() => store.send(SENT));
  await redraw();
  await press(buttonOf(document, "Pokaż mi ekran"));
  await redraw();
}

/** Presses `label` of the step that stands and draws the screen again from the game state it left. */
async function pressStep({ document, redraw }, label) {
  await press(buttonOf(document, label));
  await redraw();
}

/** Whether `program` holds a rule with the action `kind`, in any group. */
const holdsRuleWith = (program, kind) =>
  program.groups.some((group) =>
    group.rules.some((rule) => rule.action.kind === kind),
  );

// Catches a mark lacking or lying on another element than the one its step speaks of: the layer lights the first shown
// element of the name, so a step would stand on the wrong part of the screen or not at all.
test("the screen of a map run marks the scene, the frame „Teraz / Potem”, the body row, the bar of the solving condition, „Wznów”, the program and its list of rules, each as one element", async () => {
  await onScreen(idle(), async ({ store, document, redraw }) => {
    await doing(() => store.send(SENT));
    await redraw();
    const marked = (name) => [
      ...document.querySelectorAll(`[data-tutorial="${name}"]`),
    ];
    for (const name of [
      "runScene",
      "runNowNext",
      "runBodyRow",
      "runSolvingBar",
      "runProgram",
      "runEmptyProgram",
      "runResume",
    ])
      assert.equal(marked(name).length, 1, `${name} is marked once`);
    assert.ok(marked("runScene")[0].classList.contains("scene-place"));
    const frame = marked("runNowNext")[0];
    assert.ok(frame.classList.contains("now-frame"));
    assert.ok(frame.querySelector(".now-row"), "the frame holds „Teraz”");
    assert.ok(frame.querySelector(".next-row"), "the frame holds „Potem”");
    const row = marked("runBodyRow")[0];
    assert.ok(row.classList.contains("body-row"));
    assert.equal(row.querySelectorAll(".body-cell-pair").length, 2);
    assert.ok(
      marked("runSolvingBar")[0].classList.contains("run-header-solving"),
    );
    const resume = marked("runResume")[0];
    assert.equal(resume.localName, "button");
    assert.equal(resume.textContent, "\u25b6\ufe0e Wznów");
    assert.ok(marked("runProgram")[0].classList.contains("program-panel"));
    assert.ok(
      marked("runProgram")[0].contains(marked("runEmptyProgram")[0]),
      "the list of rules is a part of the program",
    );
    assert.ok(
      marked("runEmptyProgram")[0].classList.contains("program-editing"),
    );
  });
});

// Catches the panel of Programy marked as the program of the first map run: its panel stands on the page too, and the
// layer would light whichever stands first.
test("the program panel of the screen Programy carries no mark of the tutorial", async () => {
  await withPage(async ({ document }) => {
    const panel = createProgramPanel(PANEL_CONTROLS, "programs");
    document.body.append(panel.element);
    await inAct(() => panel.update(idle(), []));
    assert.equal(document.querySelectorAll("[data-tutorial]").length, 0);
  });
});

// Catches a step missing from the path, standing in another order or with another count, with the copy that holds no rule,
// the button of the step „Pierwsza reguła” writing no rule or writing it as an unsaved change, and „Wznów” of the last step
// not resuming the map run.
test("with a copy that holds no rule the seven steps go one after another, the sixth writes „Zawsze → Eksploruj” as the game writes its first rule, and the last resumes the map run", async () => {
  // decision: D-482 "The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then."
  await onScreen(idle(), async (screen) => {
    const { store, document } = screen;
    await toFirstStep(screen);
    const titles = [
      "Tu postać działa sama",
      "„Teraz” i „Potem”",
      "Ciało",
      "Cel mapy",
      "Program",
    ];
    for (const [index, title] of titles.entries()) {
      assert.deepEqual(stepOf(document), {
        heading: `Samouczek · ${index + 1} z 7`,
        title,
      });
      assert.deepEqual(stepButtons(document), ["Pomiń samouczek", "Dalej"]);
      await pressStep(screen, "Dalej");
    }
    assert.deepEqual(stepOf(document), {
      heading: "Samouczek · 6 z 7",
      title: "Pierwsza reguła",
    });
    assert.deepEqual(stepButtons(document), [
      "Pomiń samouczek",
      "Dodaj: Zawsze → Eksploruj",
    ]);
    assert.ok(
      !holdsRuleWith(store.get().run.copy.program, "explore"),
      "precondition: the copy holds no rule",
    );
    assert.equal(store.get().programs[0].contentRevision, 0);
    await pressStep(screen, "Dodaj: Zawsze → Eksploruj");
    const state = store.get();
    assert.ok(holdsRuleWith(state.run.copy.program, "explore"));
    assert.ok(
      holdsRuleWith(state.programs[0].program, "explore"),
      "the rule is written into the program the copy belongs to as well",
    );
    assert.equal(
      state.programs[0].contentRevision,
      1,
      "the content of the program changed once",
    );
    assert.equal(
      document.querySelector(".copy-line"),
      null,
      "the copy shows no unsaved change",
    );
    assert.deepEqual(stepOf(document), {
      heading: "Samouczek · 7 z 7",
      title: "Ruszamy",
    });
    assert.deepEqual(stepButtons(document), ["Pomiń samouczek", "▶ Wznów"]);
    assert.equal(state.paused, true, "the map run waits until the last step");
    await pressStep(screen, "▶ Wznów");
    assert.equal(store.get().paused, false);
    assert.equal(stepOf(document), null);
    assert.ok(store.get().hints.shown.includes("firstRunSteps"));
  });
});

// Catches the step „Pierwsza reguła” standing over a copy that holds a rule, and a count of seven where six steps stand.
test("with a copy that holds a rule six steps stand, with no step „Pierwsza reguła”, and the program is left as it was", async () => {
  // decision: D-482 "The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then."
  await onScreen(ruled(), async (screen) => {
    const { store, document } = screen;
    await toFirstStep(screen);
    const revision = store.get().programs[0].contentRevision;
    const titles = [
      "Tu postać działa sama",
      "„Teraz” i „Potem”",
      "Ciało",
      "Cel mapy",
      "Program",
      "Ruszamy",
    ];
    for (const [index, title] of titles.entries()) {
      assert.deepEqual(stepOf(document), {
        heading: `Samouczek · ${index + 1} z 6`,
        title,
      });
      if (index < titles.length - 1) await pressStep(screen, "Dalej");
    }
    assert.deepEqual(stepButtons(document), ["Pomiń samouczek", "▶ Wznów"]);
    await pressStep(screen, "▶ Wznów");
    assert.equal(store.get().paused, false);
    assert.equal(stepOf(document), null);
    assert.equal(
      store.get().programs[0].contentRevision,
      revision,
      "no rule was written, so the content of the program stands",
    );
  });
});

// Catches „Pomiń samouczek” that writes the first rule, and one that leaves the map run running.
test("skipped at the first step, the steps write no rule and the map run waits for „Wznów” of the header", async () => {
  // decision: D-482 "Skipped, these steps write no rule, and D-123 writes its rule at the first chill."
  await onScreen(idle(), async (screen) => {
    const { store, document } = screen;
    await toFirstStep(screen);
    await pressStep(screen, "Pomiń samouczek");
    assert.equal(stepOf(document), null);
    assert.ok(!holdsRuleWith(store.get().run.copy.program, "explore"));
    assert.equal(store.get().programs[0].contentRevision, 0);
    assert.equal(store.get().paused, true);
    assert.ok(store.get().hints.shown.includes("firstRunSteps"));
    await pressStep(screen, "Wznów");
    assert.equal(store.get().paused, false);
  });
});
