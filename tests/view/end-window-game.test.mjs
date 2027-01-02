// The end-of-run window in the game view (D-368, D-370, D-371,
// D-311, D-62, D-132, D-173, D-122, D-212, D-53, D-323, D-324, D-322, D-551) on jsdom through
// tests/view/page-document.mjs (D-264): the game view is built as the page builds it, as in
// tests/view/end-question.test.mjs, and the window is driven through the buttons the player presses
// and the addresses the page follows. What the cases hold is when the window opens and closes, what
// each of its buttons does, where the question „Zapisać, odrzucić, wrócić?” leads when a button of
// the window asked it, and that the window is a memory of the page, in no game state and no saved
// document. Real events, focus, the keyboard, the look and the menu bar above the window are
// checked in the browser (D-88), which jsdom cannot show. Where the window waits for the scene's
// effect, the view gets a real host of the scene over a drawing side that records, with the time of
// the scene moved by the case; one case runs the host over a browser with no WebGL, as jsdom is.
// Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, press, settle, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
  settleDeath,
} from "../../dist/browser/sim/game.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import {
  createSceneHost,
  pageSurroundings,
} from "../../dist/browser/view/scene-host.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";
import { sceneSurroundings } from "./scene-surroundings-fixture.mjs";

// --- the page on jsdom --------------------------------------------------------------------------

/** The real date the page's clock reads. */
const CLOCK_MS = 1_760_000_000_000;
const RUN_ADDRESS = "#/postac/1/przejscie";

/** A stand-in for `performance` that a case moves by hand (the page's React measures through it). */
const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/**
 * Runs `body` on a window of its own with Node's mocked timers, the real date at `CLOCK_MS` and a
 * clock of real milliseconds the case moves with `pass(ms)`: the next reading of the game's clock,
 * which `reading()` makes, sees them.
 */
async function onPage(body) {
  await withPage(async ({ root }) => {
    // The window of jsdom is 1024 px wide, the phone layout; these cases drive the computer layout.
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
const pageDocument = () => globalThis.document;

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === pageDocument().body) return true;
  }
  return false;
}

const buttonIn = (root, text) =>
  all(root).find(
    (element) =>
      element.localName === "button" &&
      (element.textContent === text ||
        element.getAttribute("aria-label") === text),
  );

/** Presses Escape on `target` inside act. */
function escape(target) {
  const { KeyboardEvent } = globalThis.window;
  return inAct(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
}

/** The address of the page with a history of its own, as the page's tests build it. */
function fakeAddress(hash) {
  const listeners = new Set();
  const address = {
    entries: [hash],
    index: 0,
    reloaded: 0,
    hash: () => address.entries[address.index],
    go(next) {
      address.entries.splice(address.index + 1);
      address.entries.push(next);
      address.index += 1;
    },
    replace(next) {
      address.entries[address.index] = next;
    },
    reload() {
      address.reloaded += 1;
    },
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    follow(next) {
      address.go(next);
      for (const listener of listeners) listener();
    },
    /** The browser's back button: one entry back, and the listeners hear of it. */
    back() {
      address.index -= 1;
      for (const listener of listeners) listener();
    },
  };
  return address;
}

/**
 * The game of `state` built in the page as a reload at `hash` builds it; saves are never answered.
 * Left out, `scene` is the game view's own, which shows nothing and keeps no window waiting.
 */
async function viewOf(state, hash = RUN_ADDRESS, entry = "address", scene) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const address = fakeAddress(hash);
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      state,
      revision: 1,
      address,
      entry,
      scene,
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  pageDocument().body.append(view.element);
  return { view, address };
}

/** The game state the view holds now, read from the document it keeps. */
const heldState = (view) => inAct(() => view.keep().document.game);
const follow = (address, hash) => inAct(() => address.follow(hash));

const runScreenOf = (root) => byClass(root, "run-screen")[0];
const windowOf = (root) => byClass(runScreenOf(root), "end-window").find(shown);
/** The window that stands; the case fails where none does. */
function expectWindow(root) {
  const opened = windowOf(root);
  assert.ok(opened, "the window stands");
  return opened;
}
const windowButton = (root, text) => buttonIn(expectWindow(root), text);
const headerOf = (root) => byClass(runScreenOf(root), "run-header")[0];
const headerButton = (root, text) => buttonIn(headerOf(root), text);
const headerLabels = (root) =>
  [...headerOf(root).querySelectorAll("button")].map(
    (button) => button.textContent,
  );
const areasOf = (root) => [
  ...byClass(runScreenOf(root), "run-screen-areas")[0].children,
];
/** Whether the header and the three areas stand covered: each is `hidden`. */
const covered = (root) =>
  [headerOf(root), ...areasOf(root)].every((element) => element.hidden);
/** Whether none of the header and the three areas is `hidden`. */
const uncovered = (root) =>
  [headerOf(root), ...areasOf(root)].every((element) => !element.hidden);
const questionOf = (root) =>
  byClass(runScreenOf(root), "end-question").find(shown);
const answer = (root, text) => buttonIn(questionOf(root), text);
const chronicleRows = (root) =>
  byClass(byClass(runScreenOf(root), "run-tabs")[0], "chronicle-row").map(
    (row) => [
      row.querySelector(".chronicle-minute").textContent,
      row.querySelector(".chronicle-text").textContent,
    ],
  );
const minuteRows = (root) =>
  byClass(expectWindow(root), "end-window-minutes")
    .flatMap((list) => byClass(list, "chronicle-row"))
    .map((row) => [
      row.querySelector(".chronicle-minute").textContent,
      row.querySelector(".chronicle-text").textContent,
    ]);

function shownScreen(root) {
  const shows = (name) => {
    const element = byClass(root, name)[0];
    return element !== undefined && shown(element);
  };
  if (shows("character-screen")) return "character";
  if (shows("maps-screen")) return "maps";
  if (shows("run-screen")) return "run";
  if (shows("headquarters")) return "headquarters";
  if (shows("programs-screen")) return "programs";
  return null;
}

// --- the states ---------------------------------------------------------------------------------

const SENT = { mapId: "forest", characterId: 1, programId: 1 };
/** Ala with „Program” and „Program 2” on the list. */
const twoPrograms = () =>
  createProgram(createCharacter(withEdgeSolved(newGame()), "Ala").state).state;
/** Ala's map run of the forest under program 1, going on, the copy the program as it stands. */
const going = () => send(twoPrograms(), SENT, 0).state;
/** The copy's group renamed „Zmieniony”: a change of the copy alone, so the copy holds unsaved changes. */
const renamed = (state) => {
  const program = structuredClone(state.run.copy.program);
  program.groups[0].name = "Zmieniony";
  return setProgram(state, program).state;
};
/** The map run of `start` ended in Ala's death, the pauses of discoveries lifted, the death settled. */
function dead(start) {
  let state = start;
  for (let round = 0; round < 50 && !mapRunEnded(state.run); round += 1)
    state = advanceMinutes(setPaused(state, false).state, 5000).state;
  assert.ok(state.run.death, "precondition: the map run ended in a death");
  return settleDeath(state, CLOCK_MS).state;
}
/** The map run of `state` ended in a completion in its game minute 480, its map solved. */
const completed = (state) =>
  completedByAll({
    ...state,
    paused: false,
    solvedMaps: [...state.solvedMaps, state.run.mapId],
    run: { ...state.run, minute: 480, completion: { minute: 480 } },
  });
/** The map run of the first discovery (minute 77, the first chill on Las at −1 °C), paused at it. */
const atDiscovery = () => {
  const start = send(twoPrograms(), SENT, 1760000003).state;
  const state = advanceMinutes(start, 100).state;
  assert.equal(state.run.minute, 77, "precondition: stopped at the discovery");
  assert.notEqual(state.discovery, null, "precondition: a discovery stands");
  return state;
};
/**
 * A healthy map run of an exploring character whose streak stands at 479 and whose exploration ends
 * in the next game minute, so one second of real time at 1× completes it (D-132).
 */
function oneShort() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;
  const state = send(createCharacter(program, "Ala").state, SENT, 0).state;
  const run = state.run;
  return {
    ...state,
    run: {
      ...run,
      body: { temperature: 37, satiety: 100, health: 100 },
      streak: 479,
      current: {
        activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
        startMinute: run.minute,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
  };
}

/**
 * Ala's map run of the forest in a game that knows every action, under a program with no rule: the
 * character waits, no discovery stops the map run, and the cold kills it as the clock passes. Ala has
 * one practice in each skill, so her death goes by the team's resurrection; `bare` leaves her with
 * none, so that her death leaves the resurrection as it was (D-190).
 */
function freezing(bare = false) {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(),
  ).state;
  const made = createCharacter(program, "Ala").state;
  const ready = bare
    ? made
    : {
        ...made,
        team: {
          ...made.team,
          characters: made.team.characters.map((character) => ({
            ...character,
            skills: Object.fromEntries(
              Object.entries(character.skills).map(([id, skill]) => [
                id,
                { ...skill, practice: skill.practice + 1 },
              ]),
            ),
          })),
        },
      };
  return send(ready, SENT, 0).state;
}

/** Whether the system's setting of the case's window asks for less motion (D-317). */
const asksForLessMotion = () =>
  globalThis.window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
  false;

/**
 * The scene of a game view whose host draws: all it takes from a browser is stood in for, the stage
 * records what it is given, and the time and the timers of the scene move only as the case says.
 */
function drawingScene() {
  let now = 0;
  let parts = null;
  const timers = [];
  const draws = [];
  const host = createSceneHost({
    createCanvas() {
      const canvas = pageDocument().createElement("canvas");
      canvas.getContext = () => ({});
      return canvas;
    },
    openStage(given) {
      parts = given;
      return { draw: (shown) => draws.push(shown), release() {} };
    },
    loadPicture: (href) => Promise.resolve(href),
    later: (run, ms) => timers.push({ run, at: now + ms }),
    ...sceneSurroundings({
      now: () => now,
      reducedMotion: {
        value: asksForLessMotion,
        watch: () => () => {},
      },
    }),
  });
  const playing = () => draws.at(-1).momentEnds !== null;
  /** Moves the time of the scene past every effect and runs the timers that have come due. */
  function pass() {
    now += 10_000;
    return inAct(() => {
      for (const timer of timers.splice(0)) {
        if (timer.at <= now) timer.run();
        else timers.push(timer);
      }
    });
  }
  return {
    given: { host, stillPictures: {} },
    pass,
    /** Whether an effect of a moment plays in the frame last drawn. */
    playing,
    /** The effect of the moment plays to its end, at which the host tells the game view (D-322). */
    async play() {
      assert.ok(playing(), "precondition: the scene has an effect that plays");
      await pass();
    },
    /** The browser stops drawing the scene. */
    lose: () => inAct(() => parts.onLost()),
  };
}

/** Runs `body` with every line of console.error kept in the list it is given. */
async function keepingLines(body) {
  const { error } = console;
  const lines = [];
  console.error = (line) => lines.push(String(line));
  try {
    await body(lines);
  } finally {
    console.error = error;
  }
}

/** A game view over `start` with a drawing scene, its pictures arrived. */
async function viewWithScene(start) {
  const scene = drawingScene();
  const built = await viewOf(start, RUN_ADDRESS, "address", scene.given);
  await settle();
  return { ...built, scene };
}

/**
 * A running map run whose character dies by the clock: real time passes, the clock reads it, and the
 * scene's effect of the death is still playing, the window waiting for it.
 */
async function dieDuringTheEffect({ pass, reading }, start = freezing()) {
  const built = await viewWithScene(start);
  pass(400_000);
  await reading();
  assert.ok((await heldState(built.view)).run.death, "precondition: died");
  return built;
}

/** A running map run whose character dies by the clock, and whose effect has played: the window stands. */
async function dieOnTheScreen(page, start = freezing()) {
  const built = await dieDuringTheEffect(page, start);
  await built.scene.play();
  return built;
}

/** A map run of `oneShort` completed on the screen by the clock, its effect still playing. */
async function completeDuringTheEffect({ pass, reading }, start = oneShort()) {
  const built = await viewWithScene(start);
  pass(2_000);
  await reading();
  assert.ok(
    (await heldState(built.view)).run.completion,
    "precondition: completed",
  );
  return built;
}

/** A map run of `oneShort` completed on the screen by the clock, its effect played: the window stands. */
async function completeOnTheScreen(page, start = oneShort()) {
  const built = await completeDuringTheEffect(page, start);
  await built.scene.play();
  return built;
}

/**
 * Runs `body` with the system's setting for reduced motion on or off, which jsdom does not hold: the
 * page's `matchMedia` answers the one query the game view asks.
 */
async function withReducedMotion(reduced, body) {
  const { window } = globalThis;
  const had = Object.getOwnPropertyDescriptor(window, "matchMedia");
  window.matchMedia = (query) => ({
    matches: reduced && query.includes("prefers-reduced-motion: reduce"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  });
  try {
    await body();
  } finally {
    if (had) Object.defineProperty(window, "matchMedia", had);
    else delete window.matchMedia;
  }
}

// --- opening ------------------------------------------------------------------------------------

// D-368, D-62. Catches a window that opens only after „Koniec przejścia”, one that
// stands before the map run ends, one that leaves the header or an area of the screen visible
// under it, and the death's title missing.
test("the window opens once the scene's effect of the death has ended, while the player is on the screen, and covers the header and the three areas", async () => {
  // decision: D-62 "After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header"
  // decision: D-311 "After a character's death or a completion that window (D-368) stands in place of this screen"
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  // decision: D-370 "While the end-of-run window (D-368) stands, the header and the three areas of the screen of a map run are not shown"
  // decision: D-371 "„Koniec przejścia” stands in the header before „Restart”"
  await onPage(async (page) => {
    const { root } = page;
    const { view, scene } = await viewWithScene(freezing());
    assert.equal(
      windowOf(root),
      undefined,
      "no window while the map run goes on",
    );
    assert.ok(uncovered(root), "nothing is covered while the map run goes on");
    page.pass(400_000);
    await page.reading();
    const state = await heldState(view);
    assert.ok(state.run.death, "precondition: the character died");
    await scene.play();
    const opened = windowOf(root);
    assert.ok(opened, "the window stands");
    assert.match(
      byClass(opened, "end-window-title")[0].textContent,
      /^Mag /,
      "its title names the death",
    );
    assert.ok(covered(root), "the header and the three areas are hidden");
    assert.equal(
      headerButton(root, "Koniec przejścia"),
      undefined,
      "no „Koniec przejścia” in the header while the window stands",
    );
    await inAct(() => view.dispose());
  });
});

// D-132, D-368. Catches a window that opens after a death alone, and one
// that stands with no way to the map the completion opened.
test("the window opens at a completion too, titled by the completion text, with the way to the map it opened", async () => {
  // decision: D-132 "After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`, the clock in the header standing at that game minute, such as „Minuta 480”, and the end-of-run window (D-368) opens of itself over the screen, its header included and the menu bar not, under the same completion text as its title, in the role `positive`"
  // decision: D-132 "„Pauza” and the switch of the pace are gone, and the player has „Restart” and „Zakończ” as after a character's death, and, after a completion of a map that opens another, „Otwarte: {mapa} →” in the window, the way to the map it opened (D-53, D-173)"
  // decision: D-311 "After a character's death or a completion that window (D-368) stands in place of this screen"
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  // decision: D-368 "The window scrolls in itself while its buttons"
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await completeOnTheScreen(page);
    const opened = windowOf(root);
    assert.ok(opened, "the window stands");
    const title = byClass(opened, "end-window-title")[0];
    assert.equal(title.textContent, "Las rozwiązany");
    assert.ok(title.classList.contains("positive"));
    assert.ok(covered(root));
    for (const text of ["Restart", "Zakończ", "Otwarte: Las — głębiej →"])
      assert.ok(windowButton(root, text), `${text} stands in the window`);
    await inAct(() => view.dispose());
  });
});

// D-311, D-322. Catches a window that opens at the game minute
// of the end and hides the scene before its effect can be seen, a window that never opens because it
// waits for an effect no one ends, and a window that opens before the effect ends.
test("at a death and at a completion the window waits for the scene's effect and stands once the scene tells it has ended", async () => {
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  await onPage(async (page) => {
    const { root } = page;
    for (const [name, build] of [
      ["a death", dieDuringTheEffect],
      ["a completion", completeDuringTheEffect],
    ]) {
      const { view, scene } = await build(page);
      assert.ok(scene.playing(), `${name}: the effect plays`);
      assert.equal(windowOf(root), undefined, `${name}: no window yet`);
      assert.ok(uncovered(root), `${name}: the scene stands uncovered`);
      await scene.play();
      assert.ok(windowOf(root), `${name}: the window stands after the effect`);
      assert.ok(covered(root));
      await press(windowButton(root, "✕"));
      assert.ok(
        !scene.playing(),
        `${name}: the scene stands on its last image`,
      );
      await inAct(() => view.dispose());
      pageDocument().body.replaceChildren();
    }
  });
});

// D-311 and D-322. Catches a window that waits for an effect the
// scene does not play under the system's setting for reduced motion, where the last image stands at
// once and there is nothing to wait for.
test("under the system's setting for reduced motion the window opens at once at a death and at a completion", async () => {
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  await onPage(async (page) => {
    const { root } = page;
    await withReducedMotion(true, async () => {
      const died = await dieDuringTheEffect(page);
      assert.ok(windowOf(root), "at a death");
      await inAct(() => died.view.dispose());
      pageDocument().body.replaceChildren();
      const done = await completeDuringTheEffect(page);
      assert.ok(windowOf(root), "at a completion");
      await inAct(() => done.view.dispose());
    });
  });
});

// D-322. Catches a window the player cannot call while the
// effect plays, and a late end of the effect that opens a window the player has closed.
test("„Koniec przejścia” opens the window at once while it waits for the effect, and the effect's end later opens nothing the player closed", async () => {
  // decision: D-371 "„Koniec przejścia” stands in the header before „Restart”"
  await onPage(async (page) => {
    const { root } = page;
    const { view, scene } = await dieDuringTheEffect(page);
    assert.equal(windowOf(root), undefined, "precondition: the window waits");
    await press(headerButton(root, "Koniec przejścia"));
    assert.ok(windowOf(root), "the player's own opening does not wait");
    await press(windowButton(root, "✕"));
    assert.equal(windowOf(root), undefined);
    await scene.pass();
    assert.equal(windowOf(root), undefined, "the late end opens nothing");
    await inAct(() => view.dispose());
  });
});

// D-368, D-322. Catches a window that stays shut after the
// player left the screen while the effect played and came back, where the scene shows the last image
// at once and the window has nothing to wait for.
test("a return to the screen while the effect played opens the window at once", async () => {
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  await onPage(async (page) => {
    const { root } = page;
    const { view, address } = await dieDuringTheEffect(page);
    assert.equal(windowOf(root), undefined, "precondition: the window waits");
    await follow(address, "#/");
    assert.equal(shownScreen(root), "headquarters");
    await follow(address, RUN_ADDRESS);
    assert.ok(windowOf(root), "the window opens at the return, no end awaited");
    await inAct(() => view.dispose());
  });
});

// D-322, D-551. Catches a window that waits for ever when the browser stops drawing the scene while
// its effect runs, so that no end of the effect is ever seen.
test("a scene the browser stops drawing while its effect runs tells the game view, and the window stands", async () => {
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  await onPage(async (page) => {
    const { root } = page;
    await keepingLines(async (lines) => {
      const { view, scene } = await dieDuringTheEffect(page);
      assert.equal(windowOf(root), undefined, "precondition: the window waits");
      await scene.lose();
      assert.ok(windowOf(root), "the window stands once the scene is gone");
      assert.equal(lines.length, 1, "one line says the scene is not drawn");
      await inAct(() => view.dispose());
    });
  });
});

// D-551, D-311. The host over the page's own surroundings, in a browser with no WebGL, which jsdom
// is. Catches a window that waits for the end of an effect no one draws, and a run screen with
// nothing in the place of the scene.
test("where the browser cannot draw the scene, the run screen shows the still picture and the sentence, and the window opens at once at a death and at a completion", async () => {
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  // decision: D-551 "Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the landscape of the map's kind of place, one file for each kind, with nothing laid over it, and under it, on a solid background, a sentence that the animation cannot be shown now and that the game still works."
  const stillPicture = "data:image/png;base64,still";
  await onPage(async ({ root, pass, reading }) => {
    for (const [name, start, ms] of [
      ["a death", freezing, 400_000],
      ["a completion", oneShort, 2_000],
    ]) {
      await keepingLines(async (lines) => {
        const host = createSceneHost({
          ...pageSurroundings(globalThis.window),
          createCanvas() {
            // What a browser with no WebGL answers; jsdom would report a missing method instead.
            const canvas = pageDocument().createElement("canvas");
            canvas.getContext = () => null;
            return canvas;
          },
          openStage: () => assert.fail("no stage is opened with no context"),
          loadPicture: () => new Promise(() => undefined),
          later: () => {},
        });
        const { view } = await viewOf(start(), RUN_ADDRESS, "address", {
          host,
          stillPictures: { "forest-scene.png": stillPicture },
        });
        const shownOne = (part) => byClass(runScreenOf(root), part).find(shown);
        const standsWithoutScene = (when) => {
          assert.equal(
            shownOne("scene-still")?.getAttribute("src"),
            stillPicture,
            `${name}, ${when}: the still picture`,
          );
          assert.match(
            shownOne("scene-note")?.textContent,
            /gra działa dalej/,
            `${name}, ${when}: the sentence`,
          );
        };
        standsWithoutScene("while the map run goes on");
        assert.equal(windowOf(root), undefined, `${name}: no window yet`);
        pass(ms);
        await reading();
        assert.ok(windowOf(root), `${name}: the window stands at once`);
        await press(windowButton(root, "✕"));
        standsWithoutScene("after the end");
        assert.equal(lines.length, 1, `${name}: one line says why`);
        await inAct(() => view.dispose());
        pageDocument().body.replaceChildren();
      });
    }
  });
});

// D-371 (the window opens at every entering of the screen of an ended map run). Catches a
// window that stays closed after the player closed it and left, and one that stays open under
// another screen's address.
test("the window opens again at every entering of the screen of an ended map run: after a link of the menu bar and back, and after the browser's back", async () => {
  // decision: D-311 "After a character's death or a completion that window (D-368) stands in place of this screen"
  // decision: D-368 "The window scrolls in itself while its buttons"
  // decision: D-371 "Whether the end-of-run window (D-368) is open is a memory of the page"
  await onPage(async (page) => {
    const { root } = page;
    const { view, address } = await dieOnTheScreen(page);
    await press(windowButton(root, "✕"));
    assert.equal(windowOf(root), undefined, "closed by „✕”");
    await follow(address, "#/");
    assert.equal(shownScreen(root), "headquarters");
    assert.equal(windowOf(root), undefined, "no window on Siedziba");
    await follow(address, RUN_ADDRESS);
    assert.equal(shownScreen(root), "run");
    assert.ok(windowOf(root), "the window opens again at the return");
    assert.ok(covered(root));

    await escape(expectWindow(root));
    assert.equal(windowOf(root), undefined);
    await follow(address, "#/programy");
    await inAct(() => address.back());
    assert.equal(shownScreen(root), "run");
    assert.ok(windowOf(root), "the window opens again at the browser's back");
    await inAct(() => view.dispose());
  });
});

// D-212, D-368, D-96. Catches a game built on an ended map run — at a reload at its
// address, after a sign-in, at another address of the page — with no window, and a window standing
// under the other screen.
test("a game built on an ended map run opens the window: at a reload at its address, after a sign-in, and at the entering from another address", async () => {
  // decision: D-96 "Anyone can create an account without operator approval or email confirmation and immediately enters Siedziba signed in; signing in with email and password, and reloading with a valid session at an address with no fragment, that form apart, also lead to Siedziba, or, when the saved game state holds a manual map run, to that map run — paused while it goes on, or on its screen after its end when it ended in a completion or in the character's death — while a reload at another address stays on the screen that address leads to, and after an emailed link (D-156, D-224) the page opens Siedziba."
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
  // decision: D-368 "The window scrolls in itself while its buttons"
  // decision: D-371 "Whether the end-of-run window (D-368) is open is a memory of the page"
  await onPage(async ({ root }) => {
    const reload = await viewOf(dead(going()));
    assert.ok(windowOf(root), "a reload at the address of the map run");
    assert.ok(covered(root));
    await inAct(() => reload.view.dispose());
    pageDocument().body.replaceChildren();

    const signIn = await viewOf(dead(going()), "#/", "sign-in");
    assert.equal(shownScreen(root), "run", "the sign-in lands on the screen");
    assert.ok(windowOf(root), "after a sign-in");
    await inAct(() => signIn.view.dispose());
    pageDocument().body.replaceChildren();

    const elsewhere = await viewOf(dead(going()), "#/programy");
    assert.equal(shownScreen(root), "programs");
    assert.equal(windowOf(root), undefined, "no window under Programy");
    await follow(elsewhere.address, RUN_ADDRESS);
    assert.ok(windowOf(root), "the window opens at the entering");
    await inAct(() => elsewhere.view.dispose());
  });
});

// D-370 (the window takes the focus when it opens) and D-88. A game is built
// before the page places it, so a window open at the build cannot take the focus then; the first
// reading of the clock does it. Catches a window left with no focus after a reload, and one that
// takes the focus from a control the player has already moved to.
test("a window open at the build takes the keyboard focus at the first reading of the clock, unless the focus already stands on a control", async () => {
  // decision: D-370 "While the end-of-run window (D-368) stands, the header and the three areas of the screen of a map run are not shown"
  // decision: D-370 "The window takes the focus when it opens"
  await onPage(async ({ root, reading }) => {
    const writes = [];
    Object.defineProperty(pageDocument().documentElement, "scrollTop", {
      configurable: true,
      get: () => 0,
      set(value) {
        writes.push(value);
      },
    });
    const { view } = await viewOf(dead(going()));
    const opened = expectWindow(root);
    assert.ok(
      !opened.contains(pageDocument().activeElement),
      "precondition: nothing took the focus while the game was detached",
    );
    const before = writes.length;
    await reading();
    assert.ok(
      pageDocument().activeElement === opened,
      "the window has the focus after the first reading",
    );
    assert.deepEqual(
      writes.slice(before),
      [0],
      "the page goes to its top with the focus, past a scroll the browser restored",
    );
    await inAct(() => view.dispose());
  });
  await onPage(async ({ root, reading }) => {
    const { view } = await viewOf(dead(going()));
    const other = pageDocument().createElement("button");
    pageDocument().body.append(other);
    other.focus();
    await reading();
    assert.ok(
      pageDocument().activeElement === other,
      "a focus the player placed stays",
    );
    assert.ok(windowOf(root), "the window stands");
    await inAct(() => view.dispose());
  });
});

// D-212, D-368. Catches a window that comes back after a load with „Ostatnie minuty” the memory
// of the page no longer has, and one that lacks them where the chronicle holds the entries.
test("„Ostatnie minuty” are the last entries of the chronicle up to the entry of the death after a death on the screen, and stand nowhere after a completion or a load", async () => {
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  // decision: D-368 "Each section of why stands only where it has content"
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await dieOnTheScreen(page);
    const rows = minuteRows(root);
    assert.ok(rows.length >= 1 && rows.length <= 4, "at most four entries");
    const newest = chronicleRows(root)[0];
    assert.deepEqual(
      rows[rows.length - 1],
      newest,
      "the window ends with the entry of the death, which the chronicle holds newest",
    );
    await inAct(() => view.dispose());
    pageDocument().body.replaceChildren();
    const loaded = await viewOf(dead(going()));
    assert.equal(
      byClass(expectWindow(root), "end-window-minutes").length,
      0,
      "none after a load, the chronicle holding nothing",
    );
    await inAct(() => loaded.view.dispose());
    pageDocument().body.replaceChildren();
    const done = await completeOnTheScreen(page);
    assert.equal(
      byClass(expectWindow(root), "end-window-minutes").length,
      0,
      "none after a completion",
    );
    await inAct(() => done.view.dispose());
  });
});

// --- closing and opening again ------------------------------------------------------------------

// D-371, D-370. Catches „✕” or Escape that leaves the window or the covering,
// a header without „Koniec przejścia” before „Restart”, a focus left behind, and a „Koniec
// przejścia” that does not open the window again.
test("„✕” and Escape close the window and uncover the screen, the header holds „Koniec przejścia” before „Restart” with the focus on it, and it opens the window again", async () => {
  // decision: D-311 "The header holds at its start the link „← {imię postaci}” to the screen Postać of that character (D-280), then the map's name, the clock"
  // decision: D-311 "After a character's death or a completion that window (D-368) stands in place of this screen"
  // decision: D-368 "The window scrolls in itself while its buttons"
  // decision: D-370 "The window takes the focus when it opens"
  // decision: D-371 "Whether the end-of-run window (D-368) is open is a memory of the page"
  // decision: D-371 "„Koniec przejścia” stands in the header before „Restart”"
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await dieOnTheScreen(page);
    for (const closing of [
      () => press(windowButton(root, "✕")),
      () => escape(expectWindow(root)),
    ]) {
      await closing();
      assert.equal(windowOf(root), undefined, "the window is gone");
      assert.ok(uncovered(root), "the screen is uncovered");
      assert.deepEqual(
        headerLabels(root),
        ["Koniec przejścia", "Restart", "Zakończ"],
        "the header holds the button before „Restart”",
      );
      assert.ok(
        pageDocument().activeElement === headerButton(root, "Koniec przejścia"),
        "the focus went to „Koniec przejścia”",
      );
      await press(headerButton(root, "Koniec przejścia"));
      assert.ok(windowOf(root), "„Koniec przejścia” opens the window again");
      assert.ok(covered(root));
      assert.equal(headerButton(root, "Koniec przejścia"), undefined);
    }
    await inAct(() => view.dispose());
  });
});

// D-371. Catches a „Koniec przejścia” drawn while the map run goes on or paused.
test("the header has no „Koniec przejścia” while the map run goes on or is paused", async () => {
  // decision: D-311 "The header holds at its start the link „← {imię postaci}” to the screen Postać of that character (D-280), then the map's name, the clock"
  // decision: D-371 "„Koniec przejścia” stands in the header before „Restart”"
  await onPage(async ({ root }) => {
    const { view } = await viewOf(going());
    assert.equal(headerButton(root, "Koniec przejścia"), undefined);
    await press(headerButton(root, "Pauza"));
    assert.equal(headerButton(root, "Koniec przejścia"), undefined);
    await inAct(() => view.dispose());
  });
});

// D-173, D-311. Catches the window standing with the question and the question closing the
// header's button with no effect.
test("„Koniec przejścia” pressed while the question stands closes the question and opens the window, so the two never stand together", async () => {
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-324 "The rest of the screen works as usual"
  await onPage(async ({ root }) => {
    const { view } = await viewOf(renamed(dead(going())));
    await press(windowButton(root, "Zakończ"));
    assert.ok(questionOf(root), "the question stands");
    await press(headerButton(root, "Koniec przejścia"));
    assert.equal(questionOf(root), undefined, "the question is gone");
    assert.ok(windowOf(root), "the window is open");
    assert.equal(
      (await heldState(view)).run.death !== null,
      true,
      "the map run is still ended",
    );
    await inAct(() => view.dispose());
  });
});

// --- „Restart” ----------------------------------------------------------------------------------

// D-62, D-132, D-368. Catches a „Restart” of the window that leaves the window or the
// ended map run, one that does not start the same seed from minute zero, and a focus lost.
test("„Restart” of the window closes it and starts the map run again from game minute zero on the same seed, with the header's „Restart” focused", async () => {
  // decision: D-62 "After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header"
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await dieOnTheScreen(page);
    const before = await heldState(view);
    await press(windowButton(root, "Restart"));
    const after = await heldState(view);
    assert.equal(after.run.death, null, "a new map run stands");
    assert.equal(after.run.minute, 0);
    assert.equal(after.run.seed, before.run.seed, "the same seed");
    assert.equal(windowOf(root), undefined, "the window is gone");
    assert.ok(uncovered(root));
    assert.ok(
      headerButton(root, "Pauza"),
      "the map run goes on from its screen",
    );
    assert.equal(headerButton(root, "Koniec przejścia"), undefined);
    assert.ok(
      pageDocument().activeElement === headerButton(root, "Restart"),
      "the focus stands where the header's own „Restart” leaves it",
    );
    await inAct(() => view.dispose());
  });
});

// D-371. Catches the header's „Restart” after a „✕” that leaves the window open for the
// next ended map run: the map run it starts is not ended, so no window stands.
test("„Restart” of the header after „✕” starts the map run again and no window stands", async () => {
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await dieOnTheScreen(page);
    await press(windowButton(root, "✕"));
    await press(headerButton(root, "Restart"));
    assert.equal((await heldState(view)).run.death, null);
    assert.equal(windowOf(root), undefined);
    assert.ok(uncovered(root));
    await inAct(() => view.dispose());
  });
});

// --- „Zakończ” ----------------------------------------------------------------------------------

// D-62, D-53, D-173. Catches a „Zakończ” of the window that asks with no unsaved changes, one that
// leaves the map run, and one that leads anywhere but to Postać.
test("„Zakończ” of the window with no unsaved changes ends the map run at once and opens Postać", async () => {
  // decision: D-173 "„Zakończ” and „Otwarte: {mapa} →”, a button of the end-of-run window (D-368), with no unsaved changes of the copy end the map run at once, and with unsaved changes — „Zakończ” at any moment of a map run — they ask „Zapisać, odrzucić, wrócić?” in a band of the program panel just above the heading of the copy"
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-53 "The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character"
  // decision: D-62 "After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header"
  await onPage(async ({ root }) => {
    const { view, address } = await viewOf(dead(going()));
    await press(windowButton(root, "Zakończ"));
    assert.equal(questionOf(root), undefined);
    assert.equal((await heldState(view)).run, null);
    assert.equal(shownScreen(root), "character");
    assert.deepEqual(address.entries, [RUN_ADDRESS, "#/postac/1"]);
    await inAct(() => view.dispose());
  });
});

// D-173, D-371. Catches the question standing in the window, the window
// standing over the question, a map run ended by the click, and a window that opens again by itself
// after „Wróć”.
test("„Zakończ” of the window with unsaved changes closes the window and asks in the panel of the copy; „Wróć” leaves the window closed and „Koniec przejścia” opens it", async () => {
  // decision: D-173 "„Zakończ” and „Otwarte: {mapa} →”, a button of the end-of-run window (D-368), with no unsaved changes of the copy end the map run at once, and with unsaved changes — „Zakończ” at any moment of a map run — they ask „Zapisać, odrzucić, wrócić?” in a band of the program panel just above the heading of the copy"
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-311 "After a character's death or a completion that window (D-368) stands in place of this screen"
  // decision: D-371 "Whether the end-of-run window (D-368) is open is a memory of the page"
  // decision: D-371 "„Koniec przejścia” stands in the header before „Restart”"
  await onPage(async ({ root }) => {
    const { view, address } = await viewOf(renamed(dead(going())));
    await press(windowButton(root, "Zakończ"));
    assert.equal(windowOf(root), undefined, "the window closed");
    assert.ok(uncovered(root), "the screen is uncovered");
    const question = questionOf(root);
    assert.ok(question, "the question stands");
    assert.ok(
      byClass(runScreenOf(root), "program-panel")[0].contains(question),
      "in the panel of the copy",
    );
    assert.equal(byClass(question, "end-window").length, 0, "not in a window");
    assert.notEqual((await heldState(view)).run, null, "not ended yet");
    assert.deepEqual(address.entries, [RUN_ADDRESS]);

    await press(answer(root, "Wróć"));
    assert.equal(questionOf(root), undefined);
    assert.equal(windowOf(root), undefined, "the window stays closed");
    assert.deepEqual(
      headerLabels(root),
      ["Koniec przejścia", "Restart", "Zakończ"],
      "„Koniec przejścia” stands in the header",
    );
    assert.equal(shownScreen(root), "run");
    assert.deepEqual(address.entries, [RUN_ADDRESS], "„Wróć” leads nowhere");
    // Any later change of the game draws the screens again; the window must not come back with it.
    await press(buttonIn(runScreenOf(root), "Porzuć zmiany"));
    assert.equal(windowOf(root), undefined, "the window stays closed");
    await press(headerButton(root, "Koniec przejścia"));
    assert.ok(windowOf(root), "„Koniec przejścia” opens the window");
    await inAct(() => view.dispose());
  });
});

// D-173. Catches the answers of a question a button of the window asked leading to another screen
// than the screen Postać, and „Zapisz” not saving the copy.
test("the question asked by „Zakończ” of the window leads to Postać after „Zapisz” and after „Odrzuć”", async () => {
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-53 "The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character"
  for (const [name, expectSaved] of [
    ["Zapisz", true],
    ["Odrzuć", false],
  ]) {
    await onPage(async ({ root }) => {
      const { view, address } = await viewOf(renamed(dead(going())));
      await press(windowButton(root, "Zakończ"));
      await press(answer(root, name));
      const left = await heldState(view);
      assert.equal(left.run, null, `${name}: the map run ended`);
      assert.equal(
        left.programs[0].program.groups[0].name,
        expectSaved ? "Zmieniony" : "Grupa 1",
        `${name}: the program holds what the answer gives`,
      );
      assert.equal(shownScreen(root), "character", name);
      assert.deepEqual(address.entries, [RUN_ADDRESS, "#/postac/1"], name);
      await inAct(() => view.dispose());
    });
  }
});

// --- „Otwarte: {mapa} →” ------------------------------------------------------------------------

const MAP_ADDRESS = "#/mapy/forestDeep";

// D-53, D-173. Catches an „Otwarte” that leads to Postać, one that leaves the map run
// standing, and one that opens the screen Mapy without the page of the map it opened.
test("„Otwarte: Las — głębiej →” with no unsaved changes ends the map run and opens the screen Mapy at the page of the opened map in place of Postać", async () => {
  // decision: D-132 "„Pauza” and the switch of the pace are gone, and the player has „Restart” and „Zakończ” as after a character's death, and, after a completion of a map that opens another, „Otwarte: {mapa} →” in the window, the way to the map it opened (D-53, D-173)"
  // decision: D-173 "„Zakończ” and „Otwarte: {mapa} →”, a button of the end-of-run window (D-368), with no unsaved changes of the copy end the map run at once, and with unsaved changes — „Zakończ” at any moment of a map run — they ask „Zapisać, odrzucić, wrócić?” in a band of the program panel just above the heading of the copy"
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-53 "„Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the page of the map it opened on the screen Mapy"
  await onPage(async ({ root }) => {
    const { view, address } = await viewOf(completed(going()));
    await press(windowButton(root, "Otwarte: Las — głębiej →"));
    assert.equal(questionOf(root), undefined, "no question to ask");
    assert.equal((await heldState(view)).run, null, "the map run ended");
    assert.equal(shownScreen(root), "maps");
    assert.deepEqual(address.entries, [RUN_ADDRESS, MAP_ADDRESS]);
    assert.equal(
      byClass(root, "character-screen").length,
      0,
      "Postać did not open",
    );
    await inAct(() => view.dispose());
  });
});

// D-173, D-371. Catches a question that forgets which button asked it and
// leads to Postać, a „Zapisz” that does not save, and a „Wróć” that ends the map run or leads on.
test("the question asked by „Otwarte: …” leads to the screen Mapy at the opened map after „Zapisz” and after „Odrzuć”, and „Wróć” leads nowhere", async () => {
  // decision: D-173 "„Zakończ” and „Otwarte: {mapa} →”, a button of the end-of-run window (D-368), with no unsaved changes of the copy end the map run at once, and with unsaved changes — „Zakończ” at any moment of a map run — they ask „Zapisać, odrzucić, wrócić?” in a band of the program panel just above the heading of the copy"
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-53 "„Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the page of the map it opened on the screen Mapy"
  // decision: D-371 "Whether the end-of-run window (D-368) is open is a memory of the page"
  for (const [name, expectSaved] of [
    ["Zapisz", true],
    ["Odrzuć", false],
  ]) {
    await onPage(async ({ root }) => {
      const { view, address } = await viewOf(renamed(completed(going())));
      await press(windowButton(root, "Otwarte: Las — głębiej →"));
      assert.equal(windowOf(root), undefined, `${name}: the window closed`);
      assert.ok(questionOf(root), `${name}: the question stands`);
      assert.notEqual((await heldState(view)).run, null);
      await press(answer(root, name));
      const left = await heldState(view);
      assert.equal(left.run, null, `${name}: the map run ended`);
      assert.equal(
        left.programs[0].program.groups[0].name,
        expectSaved ? "Zmieniony" : "Grupa 1",
        name,
      );
      assert.equal(shownScreen(root), "maps", name);
      assert.deepEqual(address.entries, [RUN_ADDRESS, MAP_ADDRESS], name);
      await inAct(() => view.dispose());
    });
  }
  await onPage(async ({ root }) => {
    const { view, address } = await viewOf(renamed(completed(going())));
    await press(windowButton(root, "Otwarte: Las — głębiej →"));
    await press(answer(root, "Wróć"));
    assert.notEqual((await heldState(view)).run, null, "the map run stands");
    assert.equal(shownScreen(root), "run");
    assert.deepEqual(address.entries, [RUN_ADDRESS], "„Wróć” leads nowhere");
    assert.equal(windowOf(root), undefined, "the window stays closed");
    assert.ok(headerButton(root, "Koniec przejścia"));
    await inAct(() => view.dispose());
  });
});

// D-173. Catches the memory of the asking button staying after „Wróć”: a later „Zakończ” of the
// header must lead to Postać, not to the map the earlier „Otwarte” asked about.
test("after „Wróć” a later „Zakończ” leads to Postać, not to the map of the earlier „Otwarte”", async () => {
  // decision: D-173 "„Zapisz” saves the copy as „Zapisz w programie” does, replacing the changes its program holds that the copy lacks, or, where its program was deleted, as a new program under the first free name with no name field, and ends the map run; „Odrzuć” ends it with no save; „Wróć” closes the question and leaves the map run as it was"
  // decision: D-53 "The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character"
  await onPage(async ({ root }) => {
    const { view, address } = await viewOf(renamed(completed(going())));
    await press(windowButton(root, "Otwarte: Las — głębiej →"));
    await press(answer(root, "Wróć"));
    await press(headerButton(root, "Zakończ"));
    await press(answer(root, "Odrzuć"));
    assert.equal(shownScreen(root), "character");
    assert.deepEqual(address.entries, [RUN_ADDRESS, "#/postac/1"]);
    await inAct(() => view.dispose());
  });
});

// --- the discovery the window names ------------------------------------------------------------

// D-122. Catches a control in the part of the window that names the discovery of the game minute of
// the end, which would change the copy's program or open a rule panel from the window.
test("the window that names the discovery of the game minute of the end holds no button in that part, and no rule is added to the copy", async () => {
  // decision: D-122 "Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened, with the text of the band in the role `discovery` and with no button"
  await onPage(async ({ root }) => {
    const ended = completed(atDiscovery());
    const { view } = await viewOf(ended);
    const before = ended.run.copy.program.groups[0].rules.length;
    const discovery = byClass(expectWindow(root), "end-window-discovery")[0];
    assert.ok(discovery, "precondition: the window names the discovery");
    assert.equal(discovery.querySelectorAll("button").length, 0);
    assert.equal(
      byClass(runScreenOf(root), "rule-panel").filter(shown).length,
      0,
      "no rule panel stands open",
    );
    const rules = (await heldState(view)).run.copy.program.groups[0].rules;
    assert.equal(rules.length, before, "the copy holds the rules it held");
    await inAct(() => view.dispose());
  });
});

// --- the memory of the page ---------------------------------------------------------------------

// D-368, D-323, D-173. Catches the memory of the window written into the game state or the save,
// and a window that survives a load: a game built from the kept document opens it as a map run
// ended opens it, whatever the player did with it.
test("the window stands in no game state and no saved document: closing and opening it changes the document not at all, and a load opens it by the rule of an ended map run", async () => {
  // decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React"
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  // decision: D-368 "The window scrolls in itself while its buttons"
  // decision: D-371 "Whether the end-of-run window (D-368) is open is a memory of the page"
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await dieOnTheScreen(page);
    const opened = JSON.stringify(await inAct(() => view.keep().document));
    await press(windowButton(root, "✕"));
    const closed = JSON.stringify(await inAct(() => view.keep().document));
    assert.equal(closed, opened, "closing changes the document not at all");
    assert.doesNotMatch(closed, /window|okno|Koniec przejścia/i);
    const { document } = await inAct(() => view.keep());
    await inAct(() => view.dispose());
    pageDocument().body.replaceChildren();
    const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));
    assert.equal(loaded.ok, true);
    const again = await viewOf(loaded.state);
    assert.ok(windowOf(root), "a load opens the window although it was closed");
    await inAct(() => again.view.dispose());
  });
});

// D-212, D-135, D-185, D-216, D-369. Catches a window that, after a reload of the screen of
// an ended map run, reads its streak line or its line of what the end gave or cost from anything but
// the loaded game state (the header's streak, a constant, the memory of the page). The expectations
// are written out: the streak of the death is set to 116 and that of the completion to 480, each
// above the streak the state holds when it ended; the lines are the sentences of D-368 and of D-185
// for a bring plan that takes nothing.
test("a reload of the screen of an ended map run opens the window with its longest streak and the line of what the end gave or cost read from the loaded state, after a death and after a completion", async () => {
  // decision: D-135 "A manual map run keeps the longest streak it reached, and the end-of-run window (D-368) shows it against the map's condition, as „najdłuższa passa {longest}/{required}” with its bar in the form of the bar of the solving condition in the header (D-133)"
  // decision: D-185 "After completion the line „Do skrzynki: {item} {count}, ….” or „Do skrzynki nic nie trafiło.” in `text-secondary` stands in the section of the end-of-run window (D-368) saying what the end gave, until „Restart” or „Zakończ”"
  // decision: D-216 "After a character's death, in the section of the end-of-run window (D-368) saying what it cost, until „Restart” or „Zakończ” and after a load too, a line stands: „Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia {u} z {c}; zużyte wracają po kolei, jedno {r} czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.”"
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  // decision: D-369 "A manual map run keeps, in the map run of the game state and so in the saved game state"
  /** The window's streak line and cost line after a reload of `document`. */
  async function lines(document, root) {
    const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));
    assert.equal(loaded.ok, true, "precondition: the document loads");
    const again = await viewOf(loaded.state);
    const opened = expectWindow(root);
    const read = {
      streak: byClass(opened, "run-header-requirement-text")[0]?.textContent,
      cost: byClass(opened, "end-window-cost")[0]?.textContent,
    };
    await inAct(() => again.view.dispose());
    pageDocument().body.replaceChildren();
    return read;
  }
  await onPage(async (page) => {
    const { root } = page;
    const died = await dieOnTheScreen(page);
    const diedDocument = structuredClone(
      (await inAct(() => died.view.keep())).document,
    );
    await inAct(() => died.view.dispose());
    pageDocument().body.replaceChildren();
    const { run } = diedDocument.game;
    assert.ok(run.minute >= 116, "precondition: the death is after 116");
    assert.ok(run.streak <= 116, "precondition: the streak is below 116");
    run.longestStreak = 116;
    assert.deepEqual(await lines(diedDocument, root), {
      streak: "najdłuższa passa 116/480",
      cost: "Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia 2 z 3; zużyte wracają po kolei, jedno co 4 godziny czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.",
    });

    const start = completed(going());
    const everyMinuteExploring = Object.fromEntries(
      Object.keys(start.run.minutesByAction).map((kind) => [kind, 0]),
    );
    everyMinuteExploring.explore = 480;
    const done = await viewOf({
      ...start,
      run: {
        ...start.run,
        longestStreak: 480,
        minutesByAction: everyMinuteExploring,
        deposited: [],
      },
    });
    const doneDocument = (await inAct(() => done.view.keep())).document;
    await inAct(() => done.view.dispose());
    pageDocument().body.replaceChildren();
    assert.deepEqual(await lines(doneDocument, root), {
      streak: "najdłuższa passa 480/480",
      cost: "Do skrzynki nic nie trafiło.",
    });
  });
});

/** The lines of the window's cost part, each text, after a reload of the saved `document`. */
async function costLinesAfterReload(document, root) {
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));
  assert.equal(loaded.ok, true, "precondition: the document loads");
  const again = await viewOf(loaded.state);
  const read = byClass(expectWindow(root), "end-window-cost").map(
    (line) => line.textContent,
  );
  await inAct(() => again.view.dispose());
  pageDocument().body.replaceChildren();
  return read;
}

// D-190, D-216, D-185. Catches the line of a death of a character with no practice, or of a renewal at
// a first completion, that is missing after a load, stands where the stock of uses was found full, or
// stands with the line of a resurrection used.
test("a reload of the screen of an ended map run holds the line of a death with no practice and of a renewal at a first completion, and no renewal line where the stock of uses was found full", async () => {
  // decision: D-185 "After completion the line „Do skrzynki: {item} {count}, ….” or „Do skrzynki nic nie trafiło.” in `text-secondary` stands in the section of the end-of-run window (D-368) saying what the end gave, until „Restart” or „Zakończ”"
  // decision: D-216 "After a character's death, in the section of the end-of-run window (D-368) saying what it cost, until „Restart” or „Zakończ” and after a load too, a line stands: „Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tego przejścia przepada, wcześniejsza i wykupione stopnie zostają. Po tej śmierci zostały użycia {u} z {c}; zużyte wracają po kolei, jedno {r} czasu realnego, a jedno od razu przy pierwszym rozwiązaniu mapy, której żadna postać drużyny jeszcze nie rozwiązała.”"
  // decision: D-216 "After the first completion of a map that returned a use of the resurrection, in the section saying what the end gave, below the line of D-185, until „Restart” or „Zakończ” and after a load too, the line „Wróciło jedno użycie wskrzeszenia drużyny: pierwsze rozwiązanie tej mapy.” stands in `text-secondary`; a completion that finds the stock of uses full shows none."
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  await onPage(async (page) => {
    const { root } = page;
    const bare = await dieOnTheScreen(page, freezing(true));
    const bareDocument = structuredClone(
      (await inAct(() => bare.view.keep())).document,
    );
    await inAct(() => bare.view.dispose());
    pageDocument().body.replaceChildren();
    assert.deepEqual(await costLinesAfterReload(bareDocument, root), [
      "Postać nie miała jeszcze wprawy, więc śmierć nie zabrała drużynie żadnego użycia wskrzeszenia.",
    ]);

    // A completion of a map the account had not solved, settled as the clock settles it: the same
    // document as a completion that deposited nothing, the record kept whole as the load asks.
    const start = completed(going());
    const everyMinuteExploring = Object.fromEntries(
      Object.keys(start.run.minutesByAction).map((kind) => [kind, 0]),
    );
    everyMinuteExploring.explore = 480;
    for (const [settlement, expected] of [
      [
        { kind: "resurrectionRenewed" },
        [
          "Do skrzynki nic nie trafiło.",
          "Wróciło jedno użycie wskrzeszenia drużyny: pierwsze rozwiązanie tej mapy.",
        ],
      ],
      [{ kind: "resurrectionReady" }, ["Do skrzynki nic nie trafiło."]],
      [null, ["Do skrzynki nic nie trafiło."]],
    ]) {
      const done = await viewOf({
        ...start,
        run: {
          ...start.run,
          longestStreak: 480,
          minutesByAction: everyMinuteExploring,
          deposited: [],
          completionSettlement: settlement,
        },
      });
      const document = (await inAct(() => done.view.keep())).document;
      await inAct(() => done.view.dispose());
      pageDocument().body.replaceChildren();
      assert.deepEqual(
        await costLinesAfterReload(document, root),
        expected,
        `${settlement?.kind}`,
      );
    }
  });
});

// D-323. Catches a window that still closes after an error nothing handled: Escape and „✕” leave it standing.
test("after halt() Escape and the window's buttons change nothing", async () => {
  // decision: D-323 "„✕” and Escape of the window close nothing after the error"
  await onPage(async (page) => {
    const { root } = page;
    const { view } = await dieOnTheScreen(page);
    await inAct(() => view.halt());
    await escape(expectWindow(root));
    assert.ok(windowOf(root), "Escape leaves the window");
    await press(windowButton(root, "✕"));
    assert.ok(windowOf(root), "„✕” leaves the window");
    await inAct(() => view.dispose());
  });
});
