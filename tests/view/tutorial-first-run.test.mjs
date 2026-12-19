// The first map run of a game under the tutorial (D-519, D-482, D-334, D-322): „Wejdź” of the player starts it paused
// at its first game minute and every other start and „Restart” runs; while it so stands „Teraz” reads „Czeka — pauza”;
// the header of the screen of a map run marks the window „Jak myśli {imię}” and the zone a later step keeps clear, and
// the window draws the loop of the pick under its title, from the four lines of the data. The store, the tracker, the
// layer and the header are the real ones, on jsdom through tests/view/page-document.mjs (D-264), with Node's mocked
// timers, a date that stands still and a clock that is never read; what the drawing looks like is not proved here, since
// jsdom lays nothing out (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  restart,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { NowRows } from "../../dist/browser/view/now-rows.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { RunHeader } from "../../dist/browser/view/run-header.js";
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

/** `state` with the hints `shown` counted as shown, never brought back. */
const withShown = (state, ...shown) => ({
  ...state,
  hints: { shown, restored: false },
});

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/** Runs `body` with the real store built on `state`, on a page with mocked timers and a still date. */
async function onStore(state, body) {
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
    try {
      await body({ store, document });
    } finally {
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

/**
 * Runs `body` with the store, the layer over `gameElement`, and the header of the screen of a map run drawn in it from
 * the store's state; `redraw` draws the header again from the state the store holds now.
 */
async function onHeader(state, body) {
  await onStore(state, async ({ store, document }) => {
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    const host = document.createElement("div");
    gameElement.append(host);
    const root = createRoot(host);
    const controls = {
      togglePause: () =>
        store.act((take) => take(setPaused(store.get(), !store.get().paused))),
      setPace: () => undefined,
      restart: () => store.act((take) => take(restart(store.get()))),
      end: () => undefined,
      openWindow: () => undefined,
    };
    const redraw = () =>
      doing(() =>
        root.render(
          createElement(RunHeader, {
            state: store.get(),
            controls,
            windowOpen: false,
          }),
        ),
      );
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
      await body({ store, document, gameElement, redraw, layer });
    } finally {
      if (layer !== null) await doing(() => layer.dispose());
      await doing(() => root.unmount());
    }
  });
}

const buttonOf = (document, label) =>
  [...document.querySelectorAll("button")].find((button) =>
    button.textContent.endsWith(label),
  );

// Catches the player's „Wejdź” starting a map run that runs, a first map run that does not wait, and a second map run
// of a game or a first one after the hints come back that does the opposite of what D-519 gives.
test("the player's start begins the first map run of a game paused at its first game minute, and a start after the window counted as shown begins running", async () => {
  // decision: D-519 "The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”, whether the steps of the tutorial stand on it or the player has skipped them, and so does the first map run the player starts after bringing the hints back (D-280), at which the steps of the first map run return (D-482)."
  await onStore(idle(), async ({ store }) => {
    store.send(SENT);
    assert.equal(store.get().run.minute, 0, "precondition: a map run stands");
    assert.equal(store.get().paused, true);
  });
  await onStore(
    withShown(idle(), "firstRunWindow", "firstRunSteps"),
    async ({ store }) => {
      store.send(SENT);
      assert.equal(store.get().run.minute, 0, "precondition: a map run stands");
      assert.equal(store.get().paused, false);
    },
  );
  await onStore(
    { ...idle(), hints: { shown: [], restored: true } },
    async ({ store }) => {
      store.send(SENT);
      assert.equal(
        store.get().paused,
        true,
        "the first map run after the hints are brought back waits again",
      );
    },
  );
});

// Catches „Restart” of the paused first map run that keeps its pause.
test("„Restart” of the first map run, which waits paused, begins running", async () => {
  // decision: D-519 "Every other map run the player starts, a map run restart of the first included, begins running."
  await onStore(idle(), async ({ store }) => {
    store.send(SENT);
    assert.equal(store.get().paused, true, "precondition: it waits");
    await doing(() => store.act((take) => take(restart(store.get()))));
    assert.equal(store.get().run.minute, 0);
    assert.equal(store.get().paused, false);
  });
});

/** Draws the rows „Teraz” and „Potem” of `state` in a root of their own and gives the container. */
async function drawRows(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  await inAct(() =>
    createRoot(container).render(
      createElement(NowRows, { state, onShowRule: () => undefined }),
    ),
  );
  return container;
}

/** The program panel of the screen of a map run, drawn from `state`; its plaques as the number of the rule and the word. */
async function plaquesOf(document, state) {
  const refused = () => {
    throw new Error("the case calls no other control");
  };
  const panel = createProgramPanel(
    {
      editCopy: refused,
      editProgram: refused,
      createProgram: refused,
      renameProgram: refused,
      deleteProgram: refused,
      saveCopy: refused,
      saveCopyAsNew: refused,
      discardCopy: refused,
      switchProgram: refused,
    },
    "run",
  );
  document.body.append(panel.element);
  await inAct(() => panel.update(state, []));
  return [...panel.element.querySelectorAll(".rule-plaque")].map(
    (each) => each.textContent,
  );
}

// Catches „Czeka — żadna reguła nie pasuje” standing while a rule would win and the map run waits paused, „Czeka — pauza”
// with a rule, minutes, an icon or a bar, and the pause words standing where no rule would win.
test("while the first map run waits paused at its first game minute, „Teraz” reads „Czeka — pauza” with no rule, minutes or bar where a rule would win, and the wait as any other where none would", async () => {
  // decision: D-334 "While the character waits the row reads „Czeka — żadna reguła nie pasuje”, and while a map run stands paused at its first game minute before the character has begun an action and a rule of its program would win, „Czeka — pauza”, each with no rule, no minutes and no bar."
  await onStore(ruled(), async ({ store, document }) => {
    store.send(SENT);
    assert.equal(store.get().paused, true, "precondition: it waits paused");
    const rows = await drawRows(document, store.get());
    const now = rows.querySelector(".now-row");
    assert.equal(now.textContent, "TerazCzeka — pauza");
    assert.equal(now.querySelector(".now-bar"), null, "no bar");
    assert.equal(now.querySelector(".icon-mask"), null, "no icon");
    assert.equal(now.getAttribute("tabindex"), null, "names no rule to open");
  });
  await onStore(idle(), async ({ store, document }) => {
    store.send(SENT);
    assert.equal(store.get().paused, true, "precondition: it waits paused");
    const rows = await drawRows(document, store.get());
    assert.equal(
      rows.querySelector(".now-row").textContent,
      "TerazCzeka — żadna reguła nie pasuje",
      "no rule would win",
    );
  });
});

// Catches the plaque „teraz” standing at a rule while „Teraz” names none.
test("while „Teraz” reads „Czeka — pauza” no rule carries the plaque „teraz”", async () => {
  // decision: D-334 "In the program of the screen of a map run, while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it."
  await onStore(ruled(), async ({ store, document }) => {
    store.send(SENT);
    assert.equal(store.get().paused, true, "precondition: it waits paused");
    assert.ok(
      !(await plaquesOf(document, store.get())).includes("teraz"),
      "no plaque „teraz”",
    );
    await doing(() => store.act((take) => take(setPaused(store.get(), false))));
    assert.ok(
      (await plaquesOf(document, store.get())).includes("teraz"),
      "precondition: after „Wznów” the row names the rule and the plaque stands",
    );
  });
});

// Catches the pause words standing on after „Wznów” and one game minute: the row then holds the action.
test("after „Wznów” and one game minute „Teraz” holds the action of the rule and not „Czeka — pauza”", async () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  await onStore(ruled(), async ({ store, document }) => {
    store.send(SENT);
    await doing(() => store.act((take) => take(setPaused(store.get(), false))));
    const after = advanceMinutes(store.get(), 1).state;
    assert.equal(after.run.minute, 1, "precondition: a minute has passed");
    const rows = await drawRows(document, after);
    const text = rows.querySelector(".now-row").textContent;
    assert.ok(!text.includes("Czeka"), text);
    assert.match(text, /reguła 1\.1 · zostało 19 z 20 min$/);
  });
});

// Catches the header that marks nothing for the window, or the zone a later step keeps clear lying elsewhere than on it.
test("the header of the screen of a map run carries the mark of the window „Jak myśli {imię}” and the mark of the zone a later step keeps clear", async () => {
  await onHeader(idle(), async ({ store, document, redraw }) => {
    await doing(() => store.send(SENT));
    await redraw();
    const header = document.querySelector(".run-header");
    assert.equal(header.getAttribute("data-tutorial-window"), "firstRunWindow");
    assert.ok(
      header.hasAttribute("data-tutorial-clear"),
      "the header is a zone a step keeps clear",
    );
  });
});

// Catches a window drawn with no loop, the four lines of the data in another order or as another text, and the loop
// drawn by another place than the window's drawing.
test("the window „Jak myśli {imię}” stands over the header with the loop of the pick drawn from the four lines of the data", async () => {
  await onHeader(idle(), async ({ store, document, redraw }) => {
    await doing(() => store.send(SENT));
    await redraw();
    const window = document.querySelector(".tutorial-window");
    assert.ok(window, "the window stands");
    assert.equal(
      window.querySelector(".tutorial-window-title").textContent,
      "Jak myśli Ala",
    );
    const drawing = window.querySelector(".tutorial-window-drawing");
    assert.ok(drawing, "the loop is the drawing of the window");
    assert.deepEqual(
      [...drawing.querySelectorAll(".tutorial-loop-step")].map(
        (step) => step.textContent,
      ),
      [
        "1. Czytaj program od góry",
        "2. Weź pierwszą spełnioną regułę",
        "3. Zrób czynność do końca",
      ],
    );
    assert.equal(
      drawing.querySelector(".tutorial-loop-again").textContent,
      "i od nowa — w kółko, aż do końca wyprawy",
    );
    assert.deepEqual(
      [...window.querySelectorAll("button")].map(
        (button) => button.textContent,
      ),
      ["Pomiń samouczek", "Pokaż mi ekran"],
    );
  });
});

// Catches „Pomiń samouczek” of the window that lets the paused map run go, and a „Wznów” of the header that does not.
test("„Pomiń samouczek” leaves the first map run paused until „Wznów” of the header, which runs it", async () => {
  // decision: D-519 "The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”, whether the steps of the tutorial stand on it or the player has skipped them, and so does the first map run the player starts after bringing the hints back (D-280), at which the steps of the first map run return (D-482)."
  await onHeader(ruled(), async ({ store, document, redraw }) => {
    await doing(() => store.send(SENT));
    await redraw();
    await press(buttonOf(document, "Pomiń samouczek"));
    await redraw();
    assert.equal(document.querySelector(".tutorial-window"), null);
    assert.equal(store.get().paused, true);
    assert.equal(store.get().run.minute, 0);
    assert.equal(
      document.querySelector(".run-header-clock").textContent,
      "Minuta 0 (pauza)",
    );
    await press(buttonOf(document, "Wznów"));
    assert.equal(store.get().paused, false);
    assert.deepEqual(store.get().hints.shown, [
      "firstRunWindow",
      "firstRunSteps",
    ]);
  });
});
