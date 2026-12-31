// The layer of the tutorial over the page (D-482, D-501, D-407, D-525, D-529, D-530): which hint the layer draws and
// where, the words it writes with the name of the character, the buttons it carries out, what it tells the tracker
// of the page and what it takes out of reach. The layer runs in the real store of the game state with the real
// tracker and the real shared step and window, on jsdom through tests/view/page-document.mjs (D-264), with Node's
// mocked timers, a date that stands still and a clock that is never read. What the screens mark is marked by the
// case, as a screen will mark it; what the controls look like and how they place themselves in a browser is not
// proved here, since jsdom lays nothing out (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { sendPlayer } from "../../dist/browser/sim/tutorial.js";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { createPagePlaces } from "../../dist/browser/view/page-places.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };

const HEADQUARTERS = { kind: "headquarters" };
const CHARACTER_1 = { kind: "character", characterId: 1 };
const RUN = { kind: "run", characterId: 1 };

/** Ala in a new game with Las open, at the camp; her program holds no rule. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** Ala's map run in Las at game minute 0, running; its copy holds no rule. */
const running = () => send(idle(), SENT, 0).state;

const DISCOVERED_NOTHING = {
  archetypes: [],
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
};

/** `state` with the band of a discovery standing, its discovery holding a stick. */
const withBand = (state) => ({
  ...state,
  discovery: { ...DISCOVERED_NOTHING, items: ["stick"] },
});

/** `state` with the band of a discovery gone. */
const withoutBand = (state) => ({ ...state, discovery: null });

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the store built on `state`, its tracker as `hints`, and the layer over `gameElement`, an element of
 * the page that the case fills with the marks a screen would put there, and which `detached` leaves out of the document
 * for the case to put in. `screen` is the screen the layer is told the registry shows; `show` tells the tracker and the
 * layer of another. Saves are kept in `sent`, each answered at once.
 */
async function onLayer(
  state,
  body,
  { first = HEADQUARTERS, detached = false } = {},
) {
  await withPage(async ({ document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const now = mock.method(globalThis.performance, "now", () => 0);
    const sent = [];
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
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    const gameElement = document.createElement("div");
    if (!detached) document.body.append(gameElement);
    let screen = first;
    let layer = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => screen,
        });
        store.hints.moved(first, true);
      });
      await body({
        store,
        hints: store.hints,
        gameElement,
        document,
        sent,
        layer,
        show: (next) =>
          doing(() => {
            screen = next;
            store.hints.moved(next, true);
            layer.screenMoved();
          }),
      });
    } finally {
      if (layer !== null) await doing(() => layer.dispose());
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

/** An act of the player that replaces the state with `changed` of it. */
function change(store, changed) {
  return doing(() =>
    store.act((take) => take({ state: changed(store.get()), events: [] })),
  );
}

/** Puts the element a screen would mark into `parent`, hidden or not, and gives the layer its turns. */
function mark(parent, attribute, value, { hidden = false } = {}) {
  return doing(() => {
    const element = parent.ownerDocument.createElement("div");
    element.setAttribute(attribute, value);
    element.hidden = hidden;
    parent.append(element);
    return element;
  });
}

/** The first map run of a game sent as the player's „Wejdź” sends it: waiting paused at its first minute (D-519). */
function sendFirst(store) {
  return doing(() => {
    store.act((take) => take(sendPlayer(store.get(), SENT, 0)));
    store.hints.sent();
  });
}

/** The frame the layer draws now: a step or a window, or null. */
const frameOf = (document) =>
  document.querySelector(".tutorial-step, .tutorial-window");

const textOf = (document, selector) =>
  document.querySelector(selector)?.textContent ?? null;

/** The button of the page with the text `label`. */
function buttonOf(document, label) {
  return [...document.querySelectorAll("button")].find(
    (button) => button.textContent === label,
  );
}

const shownOf = (store) => store.get().hints.shown;

/** Whether `rules` of the copy of the map run hold the rule „Eksploruj”. */
function copyHoldsExplore(state) {
  return state.run.copy.program.groups.some((group) =>
    group.rules.some((rule) => rule.action.kind === "explore"),
  );
}

// Catches a step drawn where no screen marked its element, a step that does not count its place among the steps of its
// path, and one that goes on at „Dalej” or counts its path as shown at the last „Rozumiem”.
test("a step of a path is drawn at the element a screen marked, numbered among the steps, and the path counts as shown after its last", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character."
  await onLayer(idle(), async ({ store, hints, gameElement, document }) => {
    assert.deepEqual(hints.standing(), {
      id: "headquartersSteps",
      step: 0,
    });
    assert.equal(frameOf(document), null, "no screen marked the element yet");
    await mark(gameElement, "data-tutorial", "headquartersTeam");
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 1 z 3",
    );
    assert.equal(textOf(document, ".tutorial-step-title"), "Drużyna");
    assert.match(
      textOf(document, ".tutorial-step-text"),
      /^To twoje postacie\. Każda ma własny program/,
    );
    assert.ok(buttonOf(document, "Pomiń"), "the secondary action stands");
    await press(buttonOf(document, "Dalej"));
    assert.equal(frameOf(document), null, "step 2 has no marked element");
    await mark(gameElement, "data-tutorial", "headquartersChestTab");
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 2 z 3",
    );
    assert.equal(textOf(document, ".tutorial-step-title"), "Skrzynka");
    await press(buttonOf(document, "Dalej"));
    await mark(gameElement, "data-tutorial", "headquartersPickMap");
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 3 z 3",
    );
    assert.deepEqual(
      shownOf(store),
      [],
      "the steps count together, after the last",
    );
    assert.equal(
      buttonOf(document, "Dalej"),
      undefined,
      "the last step has no „Dalej”",
    );
    await press(buttonOf(document, "Rozumiem"));
    assert.deepEqual(shownOf(store), ["headquartersSteps"]);
    assert.equal(frameOf(document), null);
  });
});

// Catches a „Pomiń” that does not close the steps of the screen and count them as shown together.
test("„Pomiń” closes the steps of the screen and counts them as shown", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character."
  await onLayer(idle(), async ({ store, gameElement, document }) => {
    await mark(gameElement, "data-tutorial", "headquartersTeam");
    await press(buttonOf(document, "Pomiń"));
    assert.deepEqual(shownOf(store), ["headquartersSteps"]);
    assert.equal(frameOf(document), null);
  });
});

// Catches the place of the name left unwritten, the name declined or taken from another character, and a hint that
// speaks of a character drawn where the game holds none.
test("the name of the character of the screen stands in the title in place of {imię}, and a hint that speaks of a character the game does not hold is not drawn", async () => {
  // decision: D-530 "The character's name enters a text of the tutorial (D-482) only in the nominative, and the text holds no word that changes with the sex of the character or of the player, the game declining no name the player types."
  await onLayer(
    idle(),
    async ({ gameElement, document, show }) => {
      await mark(gameElement, "data-tutorial", "characterHeaderCard");
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 1 z 3",
      );
      assert.equal(textOf(document, ".tutorial-step-title"), "To jest Ala");
      await show({ kind: "character", characterId: 99 });
      assert.equal(
        frameOf(document),
        null,
        "the screen shows a character the game does not hold",
      );
    },
    { first: CHARACTER_1 },
  );
});

// Catches the roles of the parts of a text not kept: a word of a role drawn as plain text, or plain words in a role.
test("the parts of a text keep the roles the data give them", async () => {
  await onLayer(idle(), async ({ store, gameElement, document, show }) => {
    await sendFirst(store);
    await show(RUN);
    await mark(gameElement, "data-tutorial-window", "firstRunWindow");
    await press(buttonOf(document, "Pokaż mi ekran"));
    await mark(gameElement, "data-tutorial", "runScene");
    await mark(gameElement, "data-tutorial", "runNowNext");
    await press(buttonOf(document, "Dalej"));
    assert.equal(textOf(document, ".tutorial-step-title"), "„Teraz” i „Potem”");
    const words = (role) =>
      [...document.querySelectorAll(`.tutorial-word.${role}`)].map(
        (word) => word.textContent,
      );
    assert.deepEqual(words("running"), ["Teraz"]);
    assert.deepEqual(words("positive"), ["Potem"]);
    assert.deepEqual(words("warning"), ["stoi"]);
  });
});

// Catches the buttons of the first map run not carried out: the window that does not lead into the steps, the rule
// that is not written into the copy, and the resume that leaves the map run in its pause.
test("the window of the first map run leads into the steps, „Dodaj: Zawsze → Eksploruj” writes the rule and „▶ Wznów” resumes the map run", async () => {
  // decision: D-482 "The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then."
  // decision: D-519 "The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”, whether the steps of the tutorial stand on it or the player has skipped them, and so does the first map run the player starts after bringing the hints back (D-280), at which the steps of the first map run return (D-482)."
  await onLayer(
    idle(),
    async ({ store, hints, gameElement, document, show }) => {
      await sendFirst(store);
      assert.equal(
        store.get().paused,
        true,
        "precondition: the first map run waits paused",
      );
      assert.equal(
        copyHoldsExplore(store.get()),
        false,
        "precondition: the copy holds no rule",
      );
      await show(RUN);
      assert.equal(frameOf(document), null, "no window mark yet");
      await mark(gameElement, "data-tutorial-window", "firstRunWindow");
      assert.equal(
        textOf(document, ".tutorial-window-heading"),
        "Pierwsza wyprawa",
      );
      assert.equal(textOf(document, ".tutorial-window-title"), "Jak myśli Ala");
      assert.ok(buttonOf(document, "Pomiń samouczek"));
      await press(buttonOf(document, "Pokaż mi ekran"));
      assert.deepEqual(shownOf(store), ["firstRunWindow"]);
      for (const name of [
        "runScene",
        "runNowNext",
        "runBodyRow",
        "runSolvingBar",
        "runProgram",
        "runEmptyProgram",
        "runResume",
      ])
        await mark(gameElement, "data-tutorial", name);
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 1 z 7",
      );
      for (let step = 0; step < 5; step += 1)
        await press(buttonOf(document, "Dalej"));
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 6 z 7",
      );
      assert.equal(textOf(document, ".tutorial-step-title"), "Pierwsza reguła");
      await press(buttonOf(document, "Dodaj: Zawsze → Eksploruj"));
      assert.equal(
        copyHoldsExplore(store.get()),
        true,
        "the rule is written into the copy",
      );
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 7 z 7",
      );
      assert.equal(textOf(document, ".tutorial-step-title"), "Ruszamy");
      assert.equal(store.get().paused, true, "the map run waits until „Wznów”");
      await press(buttonOf(document, "▶ Wznów"));
      assert.equal(store.get().paused, false);
      assert.deepEqual(shownOf(store), ["firstRunWindow", "firstRunSteps"]);
      assert.equal(hints.standing(), null);
      assert.equal(frameOf(document), null);
    },
  );
});

// Catches „Pomiń samouczek” of the window that closes only the window, or one that lets the map run go.
test("„Pomiń samouczek” of the window counts the window and the steps as shown and leaves the map run paused", async () => {
  // decision: D-519 "The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”, whether the steps of the tutorial stand on it or the player has skipped them, and so does the first map run the player starts after bringing the hints back (D-280), at which the steps of the first map run return (D-482)."
  await onLayer(idle(), async ({ store, gameElement, document, show }) => {
    await sendFirst(store);
    await show(RUN);
    await mark(gameElement, "data-tutorial-window", "firstRunWindow");
    await press(buttonOf(document, "Pomiń samouczek"));
    assert.deepEqual(shownOf(store), ["firstRunWindow", "firstRunSteps"]);
    assert.equal(store.get().paused, true);
    assert.equal(frameOf(document), null);
  });
});

// Catches a step of a later moment drawn at an element no screen shows, one that stays drawn once its element is
// hidden, one that does not come back with the element, and one counted as shown that never stood.
test("a step of a later moment stands only while its element is on the screen and not hidden, and counts as shown only once it stood", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  await onLayer(running(), async ({ store, hints, gameElement, document }) => {
    await change(store, withBand);
    assert.equal(hints.standing(), null, "no element is on the screen");
    assert.equal(frameOf(document), null);
    const host = await mark(gameElement, "data-tutorial", "discoveryBand");
    assert.deepEqual(hints.standing(), {
      id: "discovery",
      element: "discoveryBand",
    });
    const region = document.querySelector('[role="region"]');
    assert.equal(region?.getAttribute("aria-label"), "Podpowiedź");
    assert.equal(textOf(document, ".tutorial-step-heading"), "Podpowiedź");
    assert.equal(textOf(document, ".tutorial-step-title"), "Odkrycie");
    assert.ok(buttonOf(document, "Rozumiem"));
    assert.equal(buttonOf(document, "Pomiń"), undefined);
    await doing(() => host.setAttribute("hidden", ""));
    assert.equal(hints.standing(), null, "the element is hidden");
    assert.equal(frameOf(document), null);
    assert.deepEqual(shownOf(store), [], "a hidden hint is not counted");
    await doing(() => host.removeAttribute("hidden"));
    assert.equal(
      hints.standing()?.id,
      "discovery",
      "it stands again with its element",
    );
    await press(buttonOf(document, "Rozumiem"));
    assert.deepEqual(shownOf(store), ["discovery"]);
    assert.equal(frameOf(document), null);
  });
});

// Catches a layer that keeps what it knew of a mark that a rule of a stylesheet hid or showed with no change inside the
// game element, as a rule of the phone layout does when the window crosses 1280 px, so that a step stands at an
// element that is not rendered, or does not stand at one that came back.
test("a mark that a stylesheet hides or shows with no change inside the game element is read again when the window changes its size", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  await onLayer(running(), async ({ store, hints, gameElement, document }) => {
    await change(store, withBand);
    await mark(gameElement, "data-tutorial", "discoveryBand");
    assert.equal(hints.standing()?.id, "discovery", "precondition: it stands");
    const rule = document.createElement("style");
    rule.textContent = '[data-tutorial="discoveryBand"] { display: none; }';
    const window = document.defaultView;
    await doing(() => {
      document.head.append(rule);
      window.dispatchEvent(new window.Event("resize"));
    });
    assert.equal(hints.standing(), null, "the element is not rendered");
    await doing(() => {
      rule.remove();
      window.dispatchEvent(new window.Event("resize"));
    });
    assert.equal(hints.standing()?.id, "discovery", "it stands again");
  });
});

// Catches a layer built over a game element not yet in the document that, once that element comes in, waits for a
// change that touches a mark, so that its marks stay unread while the screens only draw the clock of a map run.
test("the marks of a game element put into the document after the layer was built are read at the first change inside it, whatever it touches", async () => {
  // decision: D-525 "A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen; while it is hidden, such as the row of a rule under the editing that stands in place of the list (D-288), in a folded rule group or under a tab of the phone layout that is not picked, and for the animation the list of the program, they do not stand and do not count as shown, and they stand once the element comes back, where the moment still lasts: the animation once the list of the program comes back while the copy still holds two program rules, the map run then standing in its pause."
  await onLayer(
    running(),
    async ({ store, hints, gameElement, document }) => {
      await change(store, withBand);
      await mark(gameElement, "data-tutorial", "discoveryBand");
      assert.equal(hints.standing(), null, "precondition: not in the document");
      await doing(() => document.body.append(gameElement));
      const clock = document.createElement("p");
      await doing(() => gameElement.append(clock));
      assert.equal(hints.standing()?.id, "discovery");
    },
    { detached: true },
  );
});

// Catches a layer that scans its marks again at every change inside the game element, such as each drawing of the
// clock of a map run, reading the style of every marked element and of each element above it, where the change
// touches no marked element, no element that holds one and no zone kept clear.
test("a change inside the game element that touches no mark and no element holding one makes no new scan, and one that hides a mark does", async () => {
  await onLayer(running(), async ({ hints, gameElement, document }) => {
    const holder = document.createElement("div");
    gameElement.append(holder);
    await mark(holder, "data-tutorial", "discoveryBand");
    const clock = document.createElement("p");
    await doing(() => gameElement.append(clock));
    const window = document.defaultView;
    const read = mock.method(window, "getComputedStyle");
    try {
      await doing(() => {
        clock.style.width = "40%";
        clock.textContent = "minuta 12";
        clock.className = "ticking";
      });
      assert.equal(read.mock.callCount(), 0, "nothing marked was touched");
      await doing(() => holder.setAttribute("hidden", ""));
      assert.ok(read.mock.callCount() > 0, "the holder of a mark was hidden");
    } finally {
      read.mock.restore();
    }
    assert.equal(hints.standing(), null);
  });
});

// Catches a hint drawn that does not tell the tracker it stood, which then counts nothing at the end of its moment.
test("a step the layer drew counts as shown when its moment ends, and one it never drew does not", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character."
  await onLayer(running(), async ({ store, gameElement, document }) => {
    await change(store, withBand);
    await mark(gameElement, "data-tutorial", "discoveryBand", {
      hidden: true,
    });
    assert.equal(frameOf(document), null, "precondition: it never stands");
    await change(store, withoutBand);
    assert.deepEqual(shownOf(store), [], "it never stood");
  });
  await onLayer(running(), async ({ store, gameElement, document }) => {
    await change(store, withBand);
    await mark(gameElement, "data-tutorial", "discoveryBand");
    assert.ok(
      document.querySelector('[role="region"]'),
      "precondition: it stands",
    );
    await change(store, withoutBand);
    assert.deepEqual(shownOf(store), ["discovery"]);
  });
});

// Catches the parts the page marked left in reach under a modal step, the row of warnings taken out of reach with them,
// and the reach not given back when the step closes.
test("a modal step takes the marked parts of the page out of reach and leaves the row of warnings, and gives the reach back at its close", async () => {
  // decision: D-529 "While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light."
  await onLayer(idle(), async ({ gameElement, document }) => {
    const heard = [];
    const part = (tag, className, marked) => {
      const host = document.createElement(tag);
      host.className = className;
      if (marked) host.setAttribute("data-tutorial-reach", "");
      const button = document.createElement("button");
      button.textContent = className;
      button.addEventListener("click", () => heard.push(className));
      host.append(button);
      document.body.append(host);
      return button;
    };
    const bar = part("div", "menu-bar-host", true);
    const warnings = part("div", "save-line", false);
    await mark(gameElement, "data-tutorial", "headquartersTeam");
    await press(bar);
    await press(warnings);
    assert.deepEqual(heard, ["save-line"], "only the unmarked row answers");
    await press(buttonOf(document, "Pomiń"));
    assert.equal(frameOf(document), null);
    await press(bar);
    assert.deepEqual(
      heard,
      ["save-line", "menu-bar-host"],
      "the reach is back",
    );
  });
});

// Catches a layer that stays over the page after its game is gone.
test("disposing the layer takes what it drew out of the page and stops it watching the marks", async () => {
  await onLayer(idle(), async ({ gameElement, document, layer, hints }) => {
    await mark(gameElement, "data-tutorial", "headquartersTeam");
    assert.ok(frameOf(document), "precondition: a step stands");
    await doing(() => layer.dispose());
    assert.equal(frameOf(document), null);
    assert.equal(document.querySelector(".tutorial-step-hole"), null);
    await mark(gameElement, "data-tutorial", "headquartersChestTab");
    assert.equal(frameOf(document), null, "a mark added later draws nothing");
    assert.equal(hints.standing()?.id, "headquartersSteps");
  });
});

// Catches the game view that makes no layer, or leaves it over the page when the game is disposed.
test("the game view makes the layer of the tutorial, which draws at a marked element and goes with the game", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  await withPage(async ({ document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    try {
      const view = await inAct(() =>
        createGameView({
          client: { saveGame: () => new Promise(() => undefined) },
          accountId: "7",
          state: idle(),
          revision: 1,
          address: {
            hash: () => "#/",
            go: () => undefined,
            replace: () => undefined,
            reload: () => undefined,
            onChange: () => () => undefined,
          },
          entry: "address",
          onScreen: () => {},
          onConflict: () => {},
          onOutdated: () => {},
          onSignedOut: () => {},
        }),
      );
      document.body.append(view.element);
      assert.equal(frameOf(document), null, "no screen marks an element yet");
      await mark(view.element, "data-tutorial", "headquartersTeam");
      assert.equal(textOf(document, ".tutorial-step-title"), "Drużyna");
      await doing(() => view.dispose());
      assert.equal(frameOf(document), null);
    } finally {
      mock.timers.reset();
      date.mock.restore();
    }
  });
});

// Catches the page that marks no part for the layer to take out of reach, or marks the row of the failure with them.
test("the page marks the menu bar and the block of the screens as what a modal hint takes out of reach, and not the row of the failure", async () => {
  // decision: D-529 "While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light."
  await withPage(async ({ document }) => {
    const places = await inAct(() =>
      createPagePlaces({
        root: document.body,
        client: {},
        waiting: { kind: "asking", text: "…" },
        onLogout: () => undefined,
        onRestoreHints: () => undefined,
        onRetry: () => undefined,
      }),
    );
    const marked = [...places.header.querySelectorAll("[data-tutorial-reach]")];
    assert.equal(marked.length, 1);
    assert.equal(marked[0].className, "menu-bar-host");
    assert.equal(places.main.hasAttribute("data-tutorial-reach"), true);
    assert.equal(
      places.failureRow.element.hasAttribute("data-tutorial-reach"),
      false,
    );
    await inAct(() => places.failureRow.dispose());
  });
});

/** Puts the page on a phone of 360 × 640 px, which scrolls nowhere, and gives a frame of the step 344 × 180 px (D-396). */
function onPhone(document) {
  const window = document.defaultView;
  for (const [name, value] of [
    ["innerWidth", 360],
    ["innerHeight", 640],
    ["scrollX", 0],
    ["scrollY", 0],
  ])
    Object.defineProperty(window, name, { value, configurable: true });
  Object.defineProperty(document.documentElement, "clientWidth", {
    value: 360,
    configurable: true,
  });
  Object.defineProperty(document.documentElement, "scrollHeight", {
    value: 3000,
    configurable: true,
  });
  window.scrollTo = () => {};
  for (const [name, value] of [
    ["offsetWidth", 344],
    ["offsetHeight", 180],
  ])
    Object.defineProperty(window.HTMLElement.prototype, name, {
      configurable: true,
      get() {
        return this.classList.contains("tutorial-step") ? value : 0;
      },
    });
}

/** Gives `element` the rectangle a browser would measure for it, as the case states it. */
function measured(element, rect) {
  Object.defineProperty(element, "getBoundingClientRect", {
    configurable: true,
    value: () => ({
      ...rect,
      x: rect.left,
      y: rect.top,
      width: rect.right - rect.left,
      height: rect.bottom - rect.top,
    }),
  });
}

/** A bottom sheet of the phone layout, as over-screen.tsx marks it, over `rect` of the page. */
function sheetAt(document, rect) {
  return doing(() => {
    const sheet = document.createElement("section");
    sheet.className = "over-screen-sheet";
    measured(sheet, rect);
    document.body.append(sheet);
    return sheet;
  });
}

/** A lit element of a screen at `rect`, marked as the screen marks it, put into `gameElement`. */
function litAt(gameElement, name, rect) {
  return doing(() => {
    const element = gameElement.ownerDocument.createElement("div");
    element.setAttribute("data-tutorial", name);
    measured(element, rect);
    gameElement.append(element);
    return element;
  });
}

const hiddenOf = (document) => frameOf(document)?.style.visibility === "hidden";

// Catches a step of a later moment drawn over an open bottom sheet that leaves it no room, or counted as shown though
// the player never saw its frame, and a step that does not stand once the sheet closes where its moment still lasts.
test("a step of a later moment waits while an open sheet leaves its frame no room, and stands once the sheet closes", async () => {
  // decision: D-536 "That frame stands above each zone kept clear there, an open sheet with its buttons included; where the sheet leaves it no room, the step waits until the player closes the sheet, and stands then if its moment still lasts."
  // decision: D-482 "A hint counts as shown once it has stood on the screen"
  await onLayer(running(), async ({ store, gameElement, document }) => {
    onPhone(document);
    const sheet = await sheetAt(document, {
      left: 0,
      top: 100,
      right: 360,
      bottom: 640,
    });
    await change(store, withBand);
    await litAt(gameElement, "discoveryBand", {
      left: 8,
      top: 20,
      right: 352,
      bottom: 80,
    });
    assert.ok(frameOf(document), "the step comes up while the sheet stands");
    assert.ok(hiddenOf(document), "it draws neither its frame");
    assert.equal(
      document.querySelector(".tutorial-step-hole").style.visibility,
      "hidden",
      "nor its lit element",
    );
    assert.deepEqual(shownOf(store), [], "it does not count as shown");
    await doing(() => sheet.remove());
    assert.equal(hiddenOf(document), false, "it stands once the sheet closes");
    assert.equal(frameOf(document).style.top, "452px");
    await change(store, withoutBand);
    assert.deepEqual(shownOf(store), ["discovery"]);
  });
});

// Catches a step whose moment ends while a sheet stands, which stands again once the sheet closes, or counts as shown.
test("a step of a later moment that ends while an open sheet waits does not stand again once the sheet closes", async () => {
  // decision: D-536 "That frame stands above each zone kept clear there, an open sheet with its buttons included; where the sheet leaves it no room, the step waits until the player closes the sheet, and stands then if its moment still lasts."
  await onLayer(running(), async ({ store, gameElement, document }) => {
    onPhone(document);
    const sheet = await sheetAt(document, {
      left: 0,
      top: 100,
      right: 360,
      bottom: 640,
    });
    await change(store, withBand);
    await litAt(gameElement, "discoveryBand", {
      left: 8,
      top: 20,
      right: 352,
      bottom: 80,
    });
    assert.ok(hiddenOf(document), "precondition: it waits at the sheet");
    await change(store, withoutBand);
    assert.equal(frameOf(document), null, "its moment is gone");
    await doing(() => sheet.remove());
    assert.equal(frameOf(document), null, "it does not come back");
    assert.deepEqual(shownOf(store), [], "it never stood");
  });
});

// Catches a layer that keeps what the last step told of its frame after that step is gone, so that the same hint,
// back beside an open sheet that leaves its frame no room, counts as shown though the player never saw it.
test("a step that comes back after the hints are brought back does not count as shown while it waits at a sheet", async () => {
  // decision: D-536 "That frame stands above each zone kept clear there, an open sheet with its buttons included; where the sheet leaves it no room, the step waits until the player closes the sheet, and stands then if its moment still lasts."
  // decision: D-482 "A hint counts as shown once it has stood on the screen"
  await onLayer(running(), async ({ store, hints, gameElement, document }) => {
    onPhone(document);
    await change(store, withBand);
    await litAt(gameElement, "discoveryBand", {
      left: 8,
      top: 20,
      right: 352,
      bottom: 80,
    });
    assert.equal(hiddenOf(document), false, "precondition: it stands");
    await change(store, withoutBand);
    assert.deepEqual(shownOf(store), ["discovery"], "precondition: counted");
    await doing(() => hints.restore());
    await sheetAt(document, { left: 0, top: 100, right: 360, bottom: 640 });
    await change(store, withBand);
    assert.ok(hiddenOf(document), "precondition: it waits at the sheet");
    await change(store, withoutBand);
    assert.deepEqual(shownOf(store), [], "it never stood since");
  });
});
