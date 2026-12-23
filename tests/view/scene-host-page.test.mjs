// The one scene host of the page (D-407, D-552) as the page hands it down: what the game view, the
// entry of Przejście and the run screen tell it, and what they do with its word that an effect has
// ended. The host is a recording one, the real one over a browser with no WebGL, or the one the page
// makes itself. The page runs on jsdom through tests/view/page-setup.mjs (D-264).
import {
  ACCOUNT,
  buttonNamed,
  byClass,
  CLOCK_MS,
  fakeAddress,
  follow,
  handClock,
  heldClient,
  onPage,
  pageDocument,
  RUN_ADDRESS,
  saveOf,
} from "./page-setup.mjs";
import { assert, inAct, press, settle } from "./page-document.mjs";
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
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import {
  createRunScreen,
  noScene,
} from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import { SCENE_FIRE } from "../../dist/browser/sim/data/scene.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const NOT_DRAWN =
  "scene-not-drawn kind=none code=webgl-unavailable place=view/scene-host.createSceneHost";

// --- the states ---------------------------------------------------------------------------------

/** Ala's map run of the forest, going on. */
const going = () =>
  send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1, programId: 1 },
    0,
  ).state;

/** The result of the simulation call in which the map run of `start` ends in Ala's death. */
function death(start) {
  let state = start;
  for (let round = 0; round < 50; round += 1) {
    const result = advanceMinutes(setPaused(state, false).state, 5000);
    state = result.state;
    if (mapRunEnded(state.run)) {
      assert.ok(state.run.death, "precondition: the map run ended in a death");
      return result;
    }
  }
  assert.fail("precondition: the map run ends");
}

// --- the hosts ----------------------------------------------------------------------------------

/** A host that records what it is told; `end` is its word that an effect has ended. */
function recordingHost() {
  const calls = [];
  const ends = new Set();
  const inert = noScene().host;
  const host = {
    ...inert,
    enter: () => calls.push("enter"),
    leave: () => calls.push("leave"),
    cover: (covered) => calls.push(covered ? "covered" : "uncovered"),
    newGame: () => calls.push("newGame"),
    subscribeEffectEnd(ended) {
      ends.add(ended);
      return () => ends.delete(ended);
    },
  };
  return {
    host,
    calls,
    listening: () => ends.size,
    end: () =>
      inAct(() => {
        for (const ended of [...ends]) ended();
      }),
    /**
     * The calls since the last reading, without the `uncovered` of a screen never covered and with a
     * repeat, which the host takes as nothing, told once.
     */
    heard: () =>
      calls
        .splice(0)
        .filter((call) => call !== "uncovered")
        .filter((call, at, all) => call !== all[at - 1]),
  };
}

/** The real host over a browser that gives no WebGL2 context, so the scene is never drawn. */
function hostWithoutWebgl() {
  const still = (value) => ({ value: () => value, watch: () => () => {} });
  return createSceneHost({
    createCanvas: () => ({ getContext: () => null, remove() {} }),
    openStage: () => assert.fail("no stage is opened with no context"),
    readLook: () => assert.fail("no look is read with no stage"),
    loadPicture: () => new Promise(() => undefined),
    later: () => {},
    now: () => 0,
    requestFrame: () => 0,
    cancelFrame: () => {},
    reducedMotion: still(false),
    tabInFront: still(true),
    density: still(1),
    sizeOf: () => ({ width: 672, height: 304 }),
    watchPlace: () => () => {},
  });
}

/** The real host over a drawing side that draws nothing and never fails, its pictures at hand. */
function drawingHost() {
  const still = (value) => ({ value: () => value, watch: () => () => {} });
  return createSceneHost({
    createCanvas() {
      const canvas = pageDocument().createElement("canvas");
      canvas.getContext = () => ({});
      return canvas;
    },
    openStage: () => ({ draw() {}, release() {} }),
    readLook: () => null,
    loadPicture: (href) => Promise.resolve(href),
    later: () => {},
    now: () => 0,
    requestFrame: () => 0,
    cancelFrame: () => {},
    reducedMotion: still(false),
    tabInFront: still(true),
    density: still(1),
    sizeOf: () => ({ width: 672, height: 304 }),
    watchPlace: () => () => {},
  });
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

// --- the game view and the screen ---------------------------------------------------------------

/** The game of `state` built in the page at the screen of the map run, over `host`. */
async function viewOf(state, host) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const address = fakeAddress(RUN_ADDRESS);
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      state,
      revision: 1,
      address,
      entry: "address",
      scene: { host, stillPicture: "" },
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  pageDocument().body.append(view.element);
  return { view, address };
}

/**
 * The run screen with a state of the screen Przejście of its own, the player on it over a map run
 * that goes on. `take` gives the state and then the screen a result, in the order the game view does.
 */
async function screenOf(host) {
  const held = { state: going() };
  const screenState = createRunScreenState({
    game: { get: () => held.state, halted: () => false },
    reducedMotion: () => false,
  });
  const panel = {
    element: pageDocument().createElement("div"),
    update: () => {},
    scrollToRule: () => {},
  };
  const screen = await inAct(() =>
    createRunScreen(
      panel,
      { effectEnded: () => screenState.effectEnded() },
      createChronicle(held.state),
      screenState,
      undefined,
      { host, stillPicture: "" },
    ),
  );
  pageDocument().body.append(screen.element);
  const draw = (events) => screen.update(held.state, held.state.run, events);
  await inAct(() => {
    screenState.entered();
    draw([]);
  });
  return {
    screen,
    held,
    take(result) {
      held.state = result.state;
      return inAct(() => {
        screenState.taken({ endedRun: true, result });
        draw(result.events);
      });
    },
    windowStands: () => byClass(screen.element, "end-window").length === 1,
  };
}

// --- the cases ----------------------------------------------------------------------------------

test("the host hears the screen of a map run entered and left", () =>
  onPage(async () => {
    const recording = recordingHost();
    const { view, address } = await viewOf(going(), recording.host);
    assert.deepEqual(recording.heard(), ["newGame", "enter"]);
    await follow(address, "#/");
    assert.deepEqual(recording.heard(), ["leave"]);
    await follow(address, RUN_ADDRESS);
    assert.deepEqual(recording.heard(), ["enter"]);
    await inAct(() => view.dispose());
  }));

test("the host hears the end-of-run window cover the scene and uncover it", () =>
  onPage(async ({ root }) => {
    const recording = recordingHost();
    const ended = settleDeath(death(going()).state, CLOCK_MS).state;
    const { view } = await viewOf(ended, recording.host);
    await settle();
    assert.ok(recording.calls.includes("covered"), "the window covers it");
    recording.calls.length = 0;
    await press(buttonNamed(root, "✕"));
    assert.deepEqual(recording.calls, ["uncovered"]);
    await inAct(() => view.dispose());
  }));

test("two game views share one host, and each begins the scene's memory anew", () =>
  onPage(async () => {
    const recording = recordingHost();
    const first = await viewOf(going(), recording.host);
    recording.heard();
    await inAct(() => first.view.dispose());
    assert.deepEqual(recording.heard(), ["leave"]);
    assert.equal(recording.listening(), 0, "the game gone listens no more");
    const second = await viewOf(going(), recording.host);
    assert.deepEqual(recording.heard(), ["newGame", "enter"]);
    assert.equal(recording.listening(), 1);
    await inAct(() => second.view.dispose());
  }));

test("the host's word that the effect has ended opens the window that waited", () =>
  onPage(async () => {
    const recording = recordingHost();
    const { screen, held, take, windowStands } = await screenOf(recording.host);
    await take(death(held.state));
    assert.equal(windowStands(), false, "the window waits for the effect");
    await recording.end();
    assert.equal(windowStands(), true);
    await inAct(() => screen.dispose());
  }));

test("a death opens the window where the scene is not drawn, once the screen has drawn it", () =>
  onPage(async () => {
    await keepingLines(async (lines) => {
      const host = hostWithoutWebgl();
      const { screen, held, take, windowStands } = await screenOf(host);
      await inAct(() => host.enter());
      await take(death(held.state));
      assert.equal(windowStands(), true);
      assert.deepEqual(lines, [NOT_DRAWN]);
      await inAct(() => screen.dispose());
    });
  }));

test("a fault of the scene's own code on the run screen leaves the screen standing, the still picture and the sentence in the place of the scene", () =>
  // decision: D-551 "An error in the scene's own code ends the same way and leaves the rest of the screen working, and the scene is tried again only at the next entry to the screen of a map run."
  onPage(async () => {
    await keepingLines(async (lines) => {
      const host = drawingHost();
      const { screen, held, take } = await screenOf(host);
      await inAct(async () => {
        host.enter();
        await settle();
      });
      assert.equal(host.snapshot().condition, "drawn", "precondition");
      const parts = screen.element.childElementCount;
      const { run } = held.state;
      const withFire = {
        ...held.state,
        run: {
          ...run,
          campfires: [{ at: run.character.at, minutesLeft: 60 }],
        },
      };
      // The description of a state with a campfire on the tile cannot be computed.
      const { place } = SCENE_FIRE;
      SCENE_FIRE.place = undefined;
      try {
        await take({ state: withFire, events: [] });
      } finally {
        SCENE_FIRE.place = place;
      }
      assert.equal(host.snapshot().condition, "not-drawn");
      assert.equal(screen.element.childElementCount, parts);
      const [scene] = byClass(screen.element, "scene-view");
      assert.equal(scene.getAttribute("data-standing"), "going");
      assert.equal(byClass(scene, "scene-still").length, 1);
      assert.equal(scene.querySelectorAll("canvas").length, 0);
      assert.equal(byClass(screen.element, "scene-note").length, 1);
      assert.deepEqual(lines, [
        "scene-not-drawn kind=TypeError code=scene-error place=view/scene-host.createSceneHost",
      ]);
      await inAct(() => screen.dispose());
    });
  }));

test("the scene of a caller with no host answers a death at once that the effect has ended", () => {
  const { host } = noScene();
  let ended = 0;
  host.subscribeEffectEnd(() => (ended += 1));
  const start = going();
  host.read(start, []);
  assert.equal(ended, 0, "nothing ends where no effect begins");
  const result = death(start);
  host.read(result.state, result.events);
  assert.equal(ended, 1);
});

/**
 * Ala's map run under a program with no rule: she waits, no discovery stops the map run, and the cold
 * kills her as the clock passes.
 */
const freezing = () =>
  send(
    createCharacter(
      setProgram(withEdgeSolved(newKnowingGame()), programFromRules()).state,
      "Ala",
    ).state,
    { mapId: "forest", characterId: 1, programId: 1 },
    0,
  ).state;

test("a death by the clock opens the window of the game view where the scene is not drawn", () =>
  onPage(async () => {
    // The game's clock measures real time by `performance`, which the case moves by hand.
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let now = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => now),
    });
    try {
      await keepingLines(async (lines) => {
        const { view } = await viewOf(freezing(), hostWithoutWebgl());
        now += 400_000;
        await inAct(() => mock.timers.tick(200));
        assert.ok(view.keep().document.game.run.death, "precondition: died");
        assert.equal(byClass(view.element, "end-window").length, 1);
        assert.deepEqual(lines, [NOT_DRAWN]);
        await inAct(() => view.dispose());
      });
    } finally {
      Object.defineProperty(globalThis, "performance", saved);
    }
  }));

/** The page started at the screen of a map run that goes on, over `host`; left out, its own. */
async function runningPage(held, host) {
  const { startApp } = await import("../../dist/browser/view/app.js");
  await inAct(() =>
    startApp(
      pageDocument().body,
      held.client,
      fakeAddress(RUN_ADDRESS),
      "",
      host,
    ),
  );
  await settle();
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", saveOf(going(), 1));
}

test("the page gives every game it builds its one host", () =>
  onPage(async () => {
    const recording = recordingHost();
    const held = heldClient();
    await runningPage(held, recording.host);
    assert.deepEqual(recording.heard(), ["newGame", "enter"]);
    // A pick of the pace is a moment of saving, which another browser has beaten.
    await press(buttonNamed(pageDocument().body, "4\u00d7"));
    await settle();
    await held.answer("saveGame", { kind: "conflict" });
    await held.answer("loadSavedGame", saveOf(going(), 2));
    assert.equal(
      recording.calls.filter((call) => call === "newGame").length,
      1,
      "the second game begins the memory of the same host",
    );
  }));

test("the page's own host asks for a canvas of the page and says why it draws nothing", () =>
  onPage(async () => {
    await keepingLines(async (lines) => {
      await runningPage(heldClient());
      assert.ok(lines.includes(NOT_DRAWN), lines.join("\n"));
    });
  }));
