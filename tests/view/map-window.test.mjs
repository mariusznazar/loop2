// The large map in a window over the screen of a map run (D-1100) on jsdom through
// tests/view/page-document.mjs (D-264): the button „Powiększ” of the card of the drawing, the window it
// opens, the one marked tile of the two drawings, and the ways the window goes. jsdom lays nothing
// out, so the size of the window and of the drawings is checked in the browser (D-88). The screen is
// built as the game view builds it, with a real state of the screen Przejście. Every comparison is of
// plain data or of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReactTutorialStep } from "../../dist/browser/view/controls/react-tutorial-step.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const noop = () => undefined;

/** Ala's paused map run of Skraj lasu, far enough for more than one tile to be revealed. */
function pausedRun() {
  const game = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(
      { condition: { kind: "always" }, action: { kind: "explore" } },
      { condition: { kind: "always" }, action: { kind: "wander" } },
    ),
  ).state;
  const sent = send(createCharacter(game, "Ala").state, SENT, REAL_MS).state;
  return setPaused(advanceMinutes(sent, 100).state, true).state;
}

/** The map run of `state` ended in a completion, its map solved. */
const completedRun = (state) => ({
  ...state,
  solvedMaps: [...state.solvedMaps, state.run.mapId],
  run: { ...state.run, completion: { minute: state.run.minute } },
});

function setWidth(window, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
}

function resizeTo(window, width) {
  setWidth(window, width);
  return inAct(() => window.dispatchEvent(new window.Event("resize")));
}

/** The screen of a map run of `state` in a page area `width` px wide, and what a case reads of it. */
async function screenAt({ root, document, window }, { layout = null } = {}) {
  setWidth(window, 1300);
  const state = pausedRun();
  const game = { state, chronicle: createChronicle(state) };
  game.screenState = createRunScreenState({
    game: { get: () => game.state, halted: () => false },
    reducedMotion: () => false,
  });
  const controls = {
    togglePause: noop,
    setPace: noop,
    restart: noop,
    end: noop,
    saveAndEnd: noop,
    discardAndEnd: noop,
    back: noop,
    openWindow: () => game.screenState.openWindow(),
    closeWindow: () => game.screenState.closeWindow(),
    openMap: noop,
    effectEnded: noop,
  };
  const panel = createProgramPanel(
    {
      editCopy: noop,
      editProgram: noop,
      createProgram: noop,
      renameProgram: noop,
      deleteProgram: noop,
      saveCopy: noop,
      saveCopyAsNew: noop,
      discardCopy: noop,
      switchProgram: noop,
    },
    "run",
    undefined,
    { state: game.screenState, answers: controls },
  );
  game.screen = await inAct(() =>
    createRunScreen(
      panel,
      controls,
      game.chronicle,
      game.screenState,
      layout ?? createPageLayout(),
    ),
  );
  root.append(game.screen.element);
  game.update = (next) =>
    inAct(() => {
      game.state = next;
      game.screen.update(next, next.run, []);
    });
  await game.update(state);

  game.element = game.screen.element;
  game.opener = () =>
    [...game.element.querySelectorAll("button")].find(
      (button) => button.textContent === "Powiększ",
    );
  game.window = () => document.querySelector('[role="dialog"].map-window');
  game.small = () => game.element.querySelector(".world-map .terrain-drawing");
  game.large = () => game.window().querySelector(".terrain-drawing");
  game.line = () => game.window().querySelector(".tile-line")?.textContent;
  game.smallLine = () =>
    game.element.querySelector(".world-map .tile-line").textContent;
  game.open = async () => {
    await inAct(() => press(game.opener()));
    assert.ok(game.window(), "precondition: the window stands");
  };
  return game;
}

/** A revealed tile of `drawing`, by its key „col,row”. */
function revealedTile(drawing) {
  const tile = drawing.querySelector("[data-tile].revealed");
  assert.ok(tile, "precondition: a revealed tile");
  return tile;
}
const marked = (drawing) =>
  [...drawing.querySelectorAll("[data-tile].hovered")].map((tile) =>
    tile.getAttribute("data-tile"),
  );
/** A pointer event of a pointer of the `kind`, touch or mouse, as a browser sends it. */
const pointer = (target, type, kind = "mouse") =>
  inAct(() => {
    const { PointerEvent } = target.ownerDocument.defaultView;
    target.dispatchEvent(
      new PointerEvent(type, { bubbles: true, pointerType: kind }),
    );
  });
const hover = (target) => pointer(target, "pointerover");
const escape = (document) =>
  inAct(() => {
    const { KeyboardEvent } = document.defaultView;
    document.body.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });

// Catches no button, a window without the drawing or with the focus left behind it, and a window
// that pauses or does not follow the map run.
test("„Powiększ” opens a window with the drawing of the same map, which takes the focus", async () => {
  // decision: D-1100 "In the computer layout (D-396) a small button „Powiększ”, at the right of the heading „Rysunek mapy”"
  // decision: D-1100 "The map run goes on at its pace, and the drawing and the line in the window follow it and share one marked tile"
  await withPage(async (page) => {
    const game = await screenAt(page);
    assert.equal(game.window(), null, "nothing stands before the press");
    await game.open();
    const window = game.window();
    assert.equal(window.getAttribute("aria-label"), "Rysunek mapy");
    assert.equal(window.querySelector("h2").textContent, "Rysunek mapy");
    assert.equal(page.document.activeElement, window);
    assert.equal(
      game.large().querySelectorAll("[data-tile]").length,
      game.small().querySelectorAll("[data-tile]").length,
    );
    assert.equal(
      game.large().querySelectorAll("foreignObject").length,
      game.small().querySelectorAll("foreignObject").length,
    );

    const lineBefore = game.line();
    const drawingBefore = game.large().innerHTML;
    const later = setPaused(game.state, false).state;
    await game.update(advanceMinutes(later, 200).state);
    assert.notEqual(
      game.smallLine(),
      lineBefore,
      "precondition: the map run has changed the line",
    );
    assert.notEqual(
      game.small().innerHTML,
      drawingBefore,
      "precondition: the map run has changed the drawing",
    );
    assert.equal(
      game.large().innerHTML,
      game.small().innerHTML,
      "the large drawing follows the map run",
    );
    assert.equal(
      game.line(),
      game.smallLine(),
      "the line of the window follows it too",
    );
  });
});

// Catches two marked tiles held apart, and a window without the line of the marked tile.
test("a tile hovered or tapped in the window is marked on both drawings and its line stands in the window", async () => {
  // decision: D-1100 "In the computer layout (D-396) a small button „Powiększ”, at the right of the heading „Rysunek mapy”"
  // decision: D-1100 "The map run goes on at its pace, and the drawing and the line in the window follow it and share one marked tile"
  await withPage(async (page) => {
    const game = await screenAt(page);
    const terrain = [...game.element.querySelectorAll("button.tab")].find(
      (tab) => tab.firstChild.textContent === "Teren",
    );
    await inAct(() => press(terrain));
    await game.open();
    const { character, tiles } = game.state.run;
    const own = tiles.find(
      ({ at }) => at.q === character.at.q && at.r === character.at.r,
    );
    const tile = game
      .large()
      .querySelector(
        `[data-tile].revealed:not([data-tile="${own.col},${own.row}"])`,
      );
    assert.ok(tile, "precondition: a revealed tile beside the character's");
    const key = tile.getAttribute("data-tile");
    const lineBefore = game.line();

    await hover(tile.querySelector("polygon"));
    assert.deepEqual(marked(game.large()), [key]);
    assert.deepEqual(marked(game.small()), [key]);
    assert.notEqual(
      game.line(),
      lineBefore,
      "the line gives the hovered tile, not the character's",
    );
    assert.equal(game.line(), game.smallLine());
    const row = game.element.querySelector(".tile-list tr.hovered");
    assert.ok(row, "the row of the table is marked too");

    // React reads a leave from the pointerout that goes outside the element.
    await pointer(game.large(), "pointerout");
    assert.deepEqual(marked(game.small()), []);

    await pointer(tile.querySelector("polygon"), "pointerup", "touch");
    assert.deepEqual(
      marked(game.small()),
      [key],
      "a tap marks as a hover does",
    );
  });
});

// Catches the mark of the tile under the cursor left on the screen after the window has gone, since
// a drawing taken off the page sends no pointerleave, and a way of closing that does nothing.
for (const [way, close, focusBack] of [
  [
    "✕",
    (page, game) =>
      inAct(() =>
        press(game.window().querySelector('button[aria-label="Zamknij"]')),
      ),
    true,
  ],
  ["Escape", (page) => escape(page.document), true],
  [
    "a second press of „Powiększ”",
    (page, game) => inAct(() => press(game.opener())),
    true,
  ],
  [
    "a click outside it",
    (page, game) => inAct(() => press(game.element)),
    false,
  ],
  [
    "leaving the screen",
    (page, game) => inAct(() => game.screen.leave()),
    false,
  ],
]) {
  test(`the window closes by ${way} and leaves no tile marked`, async () => {
    // decision: D-1100 "The window closes by „✕”, by Escape, by a second press of „Powiększ” and by a click outside it, which acts where it lands"
    // decision: D-1100 "Only „Powiększ” opens it again, after the end-of-run window has closed too, and a closed window leaves no mark"
    await withPage(async (page) => {
      const game = await screenAt(page);
      await game.open();
      await hover(revealedTile(game.large()).querySelector("polygon"));
      assert.equal(marked(game.small()).length, 1, "precondition: a mark");

      // The focus the second press of the button finds is the one a browser's press gives it.
      if (way.startsWith("a second")) game.opener().focus();
      await close(page, game);

      assert.equal(game.window(), null);
      assert.deepEqual(marked(game.small()), []);
      if (focusBack) assert.equal(page.document.activeElement, game.opener());
    });
  });
}

// Catches a window that comes back with the screen or with the computer layout, unasked.
test("after leaving the screen only „Powiększ” opens the window again", async () => {
  // decision: D-1100 "Only „Powiększ” opens it again, after the end-of-run window has closed too, and a closed window leaves no mark"
  await withPage(async (page) => {
    const game = await screenAt(page);
    await game.open();
    await inAct(() => game.screen.leave());
    await game.update(game.state);
    assert.equal(game.window(), null);
    await game.open();
  });
});

// Catches a press on a hint of the tutorial taken for a click outside the window, so that „Rozumiem” takes
// the large map with the hint.
test("„Rozumiem” of a hint that stands over the window closes the hint alone, and the window stays", async () => {
  // decision: D-1130 "A press on a step or a window of the tutorial, on its buttons or on any other place of it, is no click outside anything the player opened"
  await withPage(async (page) => {
    const game = await screenAt(page);
    await game.open();
    const host = page.document.createElement("div");
    page.document.body.append(host);
    const root = createRoot(host);
    await inAct(() =>
      root.render(
        createElement(ReactTutorialStep, {
          element: game.element,
          later: true,
          heading: "Podpowiedź",
          title: "Postać marznie",
          text: [{ text: "Rozpal ognisko." }],
          main: {
            label: "Rozumiem",
            onClick: () => root.unmount(),
          },
        }),
      ),
    );
    const understood = [...page.document.querySelectorAll("button")].find(
      (button) => button.textContent === "Rozumiem",
    );
    assert.ok(game.window(), "precondition: the window stands under the hint");

    await press(understood);

    assert.equal(page.document.querySelector(".tutorial-step"), null);
    assert.ok(game.window(), "the window of the large map stays");
  });
});

// Catches a window or a button in the phone layout, the focus fallen to the page with them, and a
// window back by itself in the computer layout.
test("the phone layout has no button and no window, and the computer layout opens it only at „Powiększ”", async () => {
  // decision: D-1100 "In the phone layout there is no button and no window"
  // decision: D-1100 "Only „Powiększ” opens it again, after the end-of-run window has closed too, and a closed window leaves no mark"
  await withPage(async (page) => {
    const game = await screenAt(page);
    await game.open();
    await resizeTo(page.window, 360);
    assert.equal(game.window(), null);
    assert.equal(game.opener(), undefined);
    assert.notEqual(page.document.activeElement, page.document.body);
    await resizeTo(page.window, 1300);
    assert.equal(game.window(), null);
    assert.ok(game.opener());
  });
});

// Catches a window kept for the computer layout where the screen draws the phone layout before the
// block over the screen hears the resize, which a browser does: the card then takes the window off
// itself, and the block, gone, asks for no closing.
test("a layout the screen draws first still closes the window for good", async () => {
  // decision: D-1100 "Only „Powiększ” opens it again, after the end-of-run window has closed too, and a closed window leaves no mark"
  await withPage(async (page) => {
    let layout = "computer";
    let changed = noop;
    const game = await screenAt(page, {
      layout: {
        subscribe(listener) {
          changed = listener;
          return noop;
        },
        snapshot: () => layout,
      },
    });
    await game.open();
    const turnTo = (next) =>
      inAct(() => {
        layout = next;
        changed();
      });
    await turnTo("phone");
    assert.equal(game.window(), null);
    await turnTo("computer");
    assert.equal(game.window(), null);
  });
});

// Catches a window of the map over the window of the end, the focus taken from the latter, a window
// back once it closes, and no way to the map of the ended map run.
test("the end-of-run window closes the window of the map and takes the focus, and „Powiększ” opens it after", async () => {
  // decision: D-1100 "The window closes by „✕”, by Escape, by a second press of „Powiększ” and by a click outside it, which acts where it lands"
  // decision: D-1100 "Only „Powiększ” opens it again, after the end-of-run window has closed too, and a closed window leaves no mark"
  await withPage(async (page) => {
    const game = await screenAt(page);
    await game.open();
    await hover(revealedTile(game.large()).querySelector("polygon"));

    await game.update(completedRun(game.state));
    assert.ok(game.window(), "the map run has ended, no window of the end yet");
    await inAct(() => game.screenState.entered());

    const end = game.element.querySelector(".end-window");
    assert.ok(end, "precondition: the window of the end stands");
    assert.equal(game.window(), null);
    assert.equal(page.document.activeElement, end);

    await inAct(() => game.screenState.closeWindow());
    assert.equal(game.window(), null);
    assert.deepEqual(marked(game.small()), []);
    await game.open();
  });
});

/** An address of the page that a case follows to another screen, as a link or „wstecz” changes it. */
function fakeAddress(start) {
  const listeners = new Set();
  let hash = start;
  const address = {
    hash: () => hash,
    go(next) {
      hash = next;
    },
    replace(next) {
      hash = next;
    },
    reload: noop,
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    follow(next) {
      address.go(next);
      for (const listener of listeners) listener();
    },
  };
  return address;
}

// Catches a game that hides the screen of the map run and does not tell it that the player has left:
// the window stands over the page, not in the screen, so it would stay over the next screen.
test("in the game the window goes when the address leads to another screen, and the way back opens none", async () => {
  // decision: D-1100 "The window closes by „✕”, by Escape, by a second press of „Powiększ” and by a click outside it, which acts where it lands, and it closes too when the player leaves the screen of the map run"
  await withPage(async ({ root, document, window }) => {
    setWidth(window, 1300);
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    try {
      const { createGameView } =
        await import("../../dist/browser/view/game-view.js");
      const address = fakeAddress("#/postac/1/przejscie");
      const view = await inAct(() =>
        createGameView({
          client: { saveGame: () => new Promise(noop) },
          state: pausedRun(),
          revision: 1,
          address,
          entry: "address",
          onScreen: noop,
          onConflict: noop,
          onOutdated: noop,
          onSignedOut: noop,
        }),
      );
      root.append(view.element);
      const opener = [...root.querySelectorAll("button")].find(
        (button) => button.textContent === "Powiększ",
      );
      const window = () => document.querySelector('[role="dialog"].map-window');
      await inAct(() => press(opener));
      assert.ok(window(), "precondition: the window stands");

      await inAct(() => address.follow("#/"));
      assert.equal(window(), null);
      await inAct(() => address.follow("#/postac/1/przejscie"));
      assert.equal(window(), null);
      await inAct(() => view.dispose());
    } finally {
      mock.timers.reset();
    }
  });
});
