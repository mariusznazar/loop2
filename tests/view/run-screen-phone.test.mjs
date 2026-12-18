// The screen of a map run in the phone layout (D-515, D-346, D-370, D-482) on jsdom through
// tests/view/page-document.mjs (D-264): the layout of the page (page-layout.ts), read from the page
// area, given to the screen as the game view gives it, and the one tree of the screen with the bar of
// the tabs „Program”, „Kronika” and „Plecak”, the content of a tab not picked hidden and not left out,
// the counters under the names of the tabs, and the picks of the chronicle memory, which hold each
// layout's own pick across a change of the width. The screen is built as tests/view/run-screen.test.mjs
// builds it: a program panel of its own, a real state of the screen Przejście and controls that make
// the real simulation calls. jsdom applies no `@media` block and lays nothing out, so where the
// stylesheet puts each part and how the bar stays at the top of the window are the browser's to check
// (styleguide rule Two layouts and one threshold between them). Every comparison is of plain data or
// of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  restart,
  send,
  setPace,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { restoreHints } from "../../dist/browser/sim/hints.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS_EXPLORE = {
  condition: { kind: "always" },
  action: { kind: "explore" },
};
/** A page area of the phone layout, as a phone held upright gives it, and one of the computer layout. */
const PHONE = 360;
const COMPUTER = 1300;
const PHONE_TABS = ["Program", "Kronika", "Plecak"];

const noop = () => undefined;
const all = (root) => [root, ...root.querySelectorAll("*")];
const byClass = (root, name) =>
  all(root).filter((element) => element.classList.contains(name));
const oneOf = (root, name) => byClass(root, name)[0];

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === element.ownerDocument.body) return true;
  }
  return false;
}

/** Sets the width of the page area the way a browser reports it. */
function setWidth(window, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
}

/** Changes the width the way a resized window does, and tells the page. */
function resizeTo(window, width) {
  setWidth(window, width);
  return inAct(() => window.dispatchEvent(new window.Event("resize")));
}

/** The bars of tabs of the screen: the tab buttons of each, by the name before its counter. */
const barsOf = (screen) =>
  byClass(screen, "tabs").map((bar) =>
    [...bar.children].map((tab) => tab.firstChild.textContent),
  );

/** The tab button named `name`, its counter aside. */
function tabNamed(screen, name) {
  const tab = byClass(screen, "tabs")
    .flatMap((bar) => [...bar.children])
    .find((button) => button.firstChild.textContent === name);
  assert.ok(tab, `the tab ${name} stands`);
  return tab;
}

/** The name of the tab picked in the bar of `screen` that holds `name`. */
function pickedBeside(screen, name) {
  const tab = tabNamed(screen, name);
  const picked = [...tab.parentElement.children].filter(
    (button) => button.getAttribute("aria-pressed") === "true",
  );
  assert.equal(picked.length, 1, "one tab picked");
  return picked[0].firstChild.textContent;
}

/** The counter under the name of the tab `name`, or null where nothing stands under it. */
const counterOf = (screen, name) =>
  tabNamed(screen, name).querySelector(".tab-counter")?.textContent ?? null;

/** Which content of the tabs is shown: the program panel, the chronicle, the two cards and the table. */
function contentShown(screen) {
  return {
    program: shown(oneOf(screen, "program-panel")),
    chronicle: shown(oneOf(screen, "chronicle")),
    goods: shown(oneOf(screen, "world-goods")),
    table: shown(oneOf(screen, "tile-list")),
  };
}

const ONLY = {
  program: { program: true, chronicle: false, goods: false, table: false },
  chronicle: { program: false, chronicle: true, goods: false, table: false },
  backpack: { program: false, chronicle: false, goods: true, table: true },
};

/**
 * The screen as the game view builds it, given the layout of the page the case's window has: a
 * program panel of the screen of a map run, with the tracker of the hints where `hints` asks for it,
 * the controls of the header, each a real simulation call whose result the chronicle records and the
 * screen is given, and the state of the screen Przejście. `acts` records what was asked; `chronicle`
 * is the memory, which a case may tell a pick before the screen is built through `before`. With
 * `pageLayout` false the screen is given no layout, as the screens of the other tests are.
 */
async function phoneScreen(
  { root },
  start,
  { hints = false, before = noop, pageLayout = true } = {},
) {
  const game = {
    acts: [],
    calls: [],
    state: start,
    chronicle: createChronicle(start),
    apply(result) {
      game.chronicle.record(result, game.state);
      game.state = result.state;
      if (game.state.run !== null)
        game.screen.update(game.state, game.state.run, result.events);
    },
  };
  before(game.chronicle);
  game.screenState = createRunScreenState({
    game: { get: () => game.state, halted: () => false },
    reducedMotion: () => false,
  });
  const tracker = createHintTracker({
    get: () => game.state,
    halted: () => false,
    act(body) {
      body((result) => {
        game.state = result.state;
      });
    },
  });
  const recorded = Object.fromEntries(
    Object.entries(tracker).map(([name, method]) => [
      name,
      (...args) => {
        game.calls.push([name, ...args]);
        return method(...args);
      },
    ]),
  );
  const controls = {
    togglePause() {
      game.apply(setPaused(game.state, !game.state.paused));
    },
    setPace(pace) {
      game.apply(setPace(game.state, pace));
    },
    restart() {
      game.acts.push("restart");
      game.apply(restart(game.state));
    },
    // As the game view does for a copy with unsaved changes: the question stands.
    end() {
      game.acts.push(`end ${game.chronicle.snapshot().phoneTab}`);
      game.screenState.ask(null);
    },
    saveAndEnd: noop,
    discardAndEnd: noop,
    back: () => game.screenState.closeQuestion(),
    openWindow: () => game.screenState.openWindow(),
    closeWindow: () => game.screenState.closeWindow(),
    openMap(mapId) {
      game.acts.push(`openMap ${mapId} ${game.chronicle.snapshot().phoneTab}`);
    },
    effectEnded: noop,
    ...(hints ? { hints: recorded } : {}),
  };
  const apply =
    (simulate) =>
    (...args) =>
      game.apply(simulate(game.state, ...args));
  game.panel = createProgramPanel(
    {
      editCopy: apply(setProgram),
      editProgram: noop,
      createProgram: noop,
      renameProgram: noop,
      deleteProgram: noop,
      saveCopy: noop,
      saveCopyAsNew: noop,
      discardCopy: noop,
      switchProgram: noop,
      ...(hints ? { hints: recorded } : {}),
    },
    "run",
    undefined,
    { state: game.screenState, answers: controls },
  );
  game.screen = await inAct(() =>
    createRunScreen(
      game.panel,
      controls,
      game.chronicle,
      game.screenState,
      ...(pageLayout ? [createPageLayout()] : []),
    ),
  );
  root.append(game.screen.element);
  await inAct(() => game.screen.update(game.state, game.state.run, []));
  game.element = game.screen.element;
  return game;
}

/** A program of `count` rule groups, the first holding „Zawsze → Eksploruj” where there is a first. */
function programOfGroups(count) {
  return {
    groups: Array.from({ length: count }, (_, index) => ({
      id: index + 1,
      name: `Grupa ${index + 1}`,
      condition: { kind: "always" },
      rules: index === 0 ? [{ id: 1, ...ALWAYS_EXPLORE }] : [],
    })),
    tripPlan: { take: [], bring: [] },
    nextGroupId: count + 1,
    nextRuleId: 2,
  };
}

/** Ala's map run of Las under the copy of a program of `groups` rule groups, paused. */
function pausedRun(groups = 1) {
  const game = setProgram(
    withEdgeSolved(newKnowingGame()),
    programOfGroups(groups),
  ).state;
  const sent = send(createCharacter(game, "Ala").state, SENT, REAL_MS).state;
  return setPaused(sent, true).state;
}

/** The game stopped at the first chill, game minute 84, with its band of a discovery. */
function firstChill() {
  const sent = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  );
  const state = advanceMinutes(sent.state, 100).state;
  assert.equal(state.run.minute, 84, "precondition: the first chill");
  assert.ok(state.discovery, "precondition: a discovery stands");
  return state;
}

/** The map run of `state` ended in a completion in its game minute 480, its map solved. */
const completedRun = (state) => ({
  ...state,
  paused: false,
  solvedMaps: [...state.solvedMaps, state.run.mapId],
  run: { ...state.run, minute: 480, completion: { minute: 480 } },
});

// --- the layout of the page ---------------------------------------------------------------------

// D-396. Catches the threshold read one pixel off, a store that does not follow the window's width,
// a subscriber told at every resize where the layout stays, and a listener left on the window.
test("the layout of the page is the phone below a page area of 1280 px and the computer from it on, and a subscriber hears a resize only where the layout changes", async () => {
  // decision: D-396 "A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout"
  await withPage(async ({ window }) => {
    setWidth(window, 1279);
    const layout = createPageLayout();
    assert.equal(layout.snapshot(), "phone");
    setWidth(window, 1280);
    assert.equal(layout.snapshot(), "computer");

    let heard = 0;
    const stop = layout.subscribe(() => {
      heard += 1;
    });
    await resizeTo(window, 1000);
    assert.equal(layout.snapshot(), "phone");
    assert.equal(heard, 1, "the change to the phone layout is heard");
    await resizeTo(window, 400);
    assert.equal(heard, 1, "a resize within the phone layout is not");
    await resizeTo(window, 1280);
    assert.equal(layout.snapshot(), "computer");
    assert.equal(heard, 2, "the change back is heard");
    stop();
    await resizeTo(window, 500);
    assert.equal(heard, 2, "a subscriber that stopped hears nothing");
    assert.equal(layout.snapshot(), "phone", "the layout is still read");
  });
});

// Catches a screen that leaves the listener of the layout on the window when the game is rebuilt: the
// screen has no other end than its `dispose`, so each rebuild of the game would leave one more.
test("a screen given the layout of the page listens to the resize of the window while it stands, and its dispose takes its listeners off", async () => {
  await withPage(async (page) => {
    const standing = new Set();
    const { addEventListener, removeEventListener } = page.window;
    page.window.addEventListener = (type, listener, ...rest) => {
      if (type === "resize") standing.add(listener);
      return addEventListener.call(page.window, type, listener, ...rest);
    };
    page.window.removeEventListener = (type, listener, ...rest) => {
      if (type === "resize") standing.delete(listener);
      return removeEventListener.call(page.window, type, listener, ...rest);
    };
    try {
      setWidth(page.window, PHONE);
      const { screen, panel } = await phoneScreen(page, pausedRun());
      assert.ok(standing.size > 0, "the screen listens while it stands");
      // The program panel is a root of its own that the entry of the screen disposes with the screen,
      // and its list of rules listens to the layout too.
      await inAct(() => {
        screen.dispose();
        panel.dispose();
      });
      assert.equal(standing.size, 0, "its dispose takes its listeners off");
    } finally {
      page.window.addEventListener = addEventListener;
      page.window.removeEventListener = removeEventListener;
    }
  });
});

// Catches a screen given no layout that reads the page area itself: the tests of the computer layout
// run in a window of jsdom 1024 px wide, narrower than the threshold.
test("a screen given no layout of the page shows the computer layout, whatever the width of the window", async () => {
  // decision: D-346 "The tab „Kronika” or „Teren” the player picks in the area under the world on the screen of a map run stays picked through the whole map run"
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const game = await phoneScreen(page, pausedRun(), {
      pageLayout: false,
    });
    assert.deepEqual(barsOf(game.element), [["Kronika", "Teren"]]);
  });
});

// --- the one tree of the phone layout -----------------------------------------------------------

// D-515. Catches the bar of the tabs „Kronika” and „Teren” left in the phone layout, the bar of the
// phone missing or with other tabs, „Program” not picked first, the bar standing above the band of a
// discovery or under the program, the header not told the layout, and a content of a tab not picked
// left out of the page instead of hidden.
test("in the phone layout the band of a discovery stands above the bar of the tabs „Program”, „Kronika” and „Plecak”, with „Program” picked, the program shown and the other contents in the page, hidden", async () => {
  // decision: D-515 "In the phone layout (D-396) the screen of a map run has one column, in which the header, the scene with the frame „Teraz / Potem” under it, the body row and the explanation of a value open under it (D-450) stand above the tabs „Program”, „Kronika” and „Plecak”, whichever tab is picked."
  // decision: D-515 "„Program” stands picked when the character is sent to the map and after a reload of the page"
  // decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked"
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const { element } = await phoneScreen(page, firstChill());
    assert.deepEqual(
      barsOf(element),
      [PHONE_TABS],
      "the bar of the phone alone",
    );
    assert.equal(pickedBeside(element, "Program"), "Program");
    assert.deepEqual(contentShown(element), ONLY.program);
    assert.ok(
      all(element).some(
        (part) =>
          part.localName === "button" &&
          part.getAttribute("aria-label") === "Więcej",
      ),
      "the header is the phone's, with „⋯”",
    );
    const bar = oneOf(element, "tabs");
    const order = [
      oneOf(element, "now-frame"),
      oneOf(element, "body-row"),
      oneOf(element, "discovery-band"),
      bar,
      oneOf(element, "program-panel"),
    ];
    for (let index = 1; index < order.length; index += 1)
      assert.ok(
        order[index - 1].compareDocumentPosition(order[index]) &
          element.DOCUMENT_POSITION_FOLLOWING,
        `part ${index} after part ${index - 1}`,
      );
    for (const part of order.slice(0, 4))
      assert.ok(shown(part), "the world, the band and the bar stand shown");
  });
});

// D-515. Catches a pick that does not reach the memory, a content shown under another tab, the two
// cards or the table left out of „Plecak”, and a content built anew at a return to its tab, which
// would lose the window of the chronicle's list and its scroll (D-382).
test("each tab of the phone shows its content alone, and a content left and come back to is the same element, the chronicle's list included", async () => {
  // decision: D-515 "The tabs hold one content at a time: „Program” the program, whose list of rules the editing of a rule or a rule group replaces while it stands (D-288), „Kronika” the chronicle, and „Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const game = await phoneScreen(page, exploringRun());
    await inAct(() => game.apply(advanceMinutes(game.state, 120)));
    const { element } = game;
    const chronicle = oneOf(element, "chronicle");
    const list = oneOf(element, "chronicle-list");
    const panel = oneOf(element, "program-panel");
    const goods = oneOf(element, "world-goods");
    assert.ok(list, "precondition: the chronicle holds entries");

    await press(tabNamed(element, "Kronika"));
    assert.deepEqual(contentShown(element), ONLY.chronicle);
    assert.equal(game.chronicle.snapshot().phoneTab, "chronicle");
    await press(tabNamed(element, "Plecak"));
    assert.deepEqual(contentShown(element), ONLY.backpack);
    assert.ok(
      shown(oneOf(goods, "terrain-drawing")),
      "the drawing of the map is in „Plecak”",
    );
    await press(tabNamed(element, "Kronika"));
    await press(tabNamed(element, "Program"));
    assert.deepEqual(contentShown(element), ONLY.program);
    assert.equal(pickedBeside(element, "Program"), "Program");
    assert.ok(oneOf(element, "chronicle") === chronicle, "the same chronicle");
    assert.ok(oneOf(element, "chronicle-list") === list, "the same list");
    assert.ok(oneOf(element, "program-panel") === panel, "the same panel");
    assert.ok(oneOf(element, "world-goods") === goods, "the same two cards");
  });
});

// D-515, the rule of the game for counted names (counted-name.ts). Catches the groups counted as
// rules, a name not declined by its count, a counter of „Plecak” other than the backpack's heading,
// and a counter that invites the player to act.
test("under „Program” stands the number of rule groups of the copy, declined by its count, and under „Plecak” the pieces and the cap of the backpack, in `text-label`", async () => {
  // decision: D-515 "Under the name of each tab stands its counter: the number of rule groups of the copy under „Program”, the number of entries the chronicle gained while its tab was not shown under „Kronika”, and the pieces and the cap of the backpack under „Plecak”, as its heading gives them."
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`"
  const cases = [
    [1, "1 grupa"],
    [2, "2 grupy"],
    [5, "5 grup"],
    [0, "0 grup"],
  ];
  for (const [groups, words] of cases)
    await withPage(async (page) => {
      setWidth(page.window, PHONE);
      const start = pausedRun(1);
      const copy = {
        ...start.run.copy,
        program: programOfGroups(groups),
      };
      const game = await phoneScreen(page, start);
      const state = { ...start, run: { ...start.run, copy } };
      await inAct(() => game.screen.update(state, state.run, []));
      assert.equal(counterOf(game.element, "Program"), words, `${groups}`);
    });

  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const start = pausedRun();
    // 4 sticks and 3 berries, 7 pieces, under the height of a backpack with nothing on „Plecy”, 15 (D-64).
    const run = {
      ...start.run,
      character: {
        ...start.run.character,
        backpack: { ...start.run.character.backpack, stick: 4, berry: 3 },
      },
    };
    const game = await phoneScreen(page, { ...start, run });
    assert.equal(counterOf(game.element, "Plecak"), "7/15");
    for (const name of ["Program", "Plecak"])
      assert.equal(
        tabNamed(game.element, name)
          .querySelector(".tab-counter")
          .classList.contains("invites"),
        false,
        `${name}: in text-label`,
      );
  });
});

// D-515, D-339. Catches a counter of „Kronika” that does not count while the tab is not shown, „+0”
// at zero, a counter kept after the chronicle is shown, and one that counts while it is shown.
test("under „Kronika” stands „+{n}” for the entries the chronicle gained while it was not shown, nothing at zero, and showing it clears the counter", async () => {
  // decision: D-515 "The counter of „Kronika” is a part of the chronicle and lives with its entries in the memory of the page (D-339), neither in the game state, nor in the save, nor in the storage of the browser: a new entry while its tab is not shown raises it, showing the tab clears it, a send of the character and „Restart” clear it with the entries, it starts from zero after a reload of the page, and while it stands at zero nothing stands under the name of the tab."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const game = await phoneScreen(page, exploringRun());
    const { element } = game;
    assert.equal(counterOf(element, "Kronika"), null, "nothing at zero");

    await inAct(() => game.apply(advanceMinutes(game.state, 120)));
    const gained = byClass(element, "chronicle-row").length;
    assert.ok(gained >= 1, "precondition: entries came");
    assert.equal(counterOf(element, "Kronika"), `+${gained}`);

    await press(tabNamed(element, "Kronika"));
    assert.equal(counterOf(element, "Kronika"), null, "cleared once shown");
    await inAct(() => game.apply(advanceMinutes(game.state, 120)));
    assert.equal(counterOf(element, "Kronika"), null, "none while shown");

    await press(tabNamed(element, "Plecak"));
    const seen = byClass(element, "chronicle-row").length;
    await inAct(() => game.apply(advanceMinutes(game.state, 120)));
    const more = byClass(element, "chronicle-row").length - seen;
    assert.ok(more >= 1, "precondition: more entries came");
    assert.equal(counterOf(element, "Kronika"), `+${more}`);
  });
});

/**
 * Ala's map run of Las under „Zawsze → Eksploruj”, running: 120 game minutes give the chronicle two
 * entries, and the next 123 the entry of her death by cold.
 */
function exploringRun() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(ALWAYS_EXPLORE),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 0).state;
}

// D-370, D-515. Catches the bar of the tabs or the band left standing over the window, and the pick
// lost under it.
test("while the end-of-run window stands the bar of the tabs is hidden with the rest of the screen, and after „✕” the tab picked before stands", async () => {
  // decision: D-370 "While the end-of-run window (D-368) stands, the header and the three areas of the screen of a map run are not shown, though they stay in the page with their state"
  // decision: D-515 "„Program” stands picked when the character is sent to the map and after a reload of the page, and a pick holds through the whole map run, through leaving its screen and coming back and through „Restart”."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const game = await phoneScreen(page, completedRun(pausedRun()));
    await press(tabNamed(game.element, "Plecak"));
    const bar = oneOf(game.element, "tabs");
    await inAct(() => game.screenState.entered());
    assert.ok(oneOf(game.element, "end-window"), "precondition: the window");
    assert.equal(shown(bar), false, "the bar is hidden");
    assert.ok(bar.isConnected, "and stays in the page");
    await inAct(() => game.screenState.closeWindow());
    assert.equal(pickedBeside(game.element, "Plecak"), "Plecak");
    assert.deepEqual(contentShown(game.element), ONLY.backpack);
  });
});

// --- a change of the width during a map run -----------------------------------------------------

// D-346, D-515. Catches one pick carried between the layouts, a pick going back to its first tab at
// a change of layout, a part built anew at a change of the width, and the counter of „Kronika” that
// counts nothing while „Teren” is picked in the computer layout.
test("a change of the width across 1280 px changes neither pick: each layout shows its own, „Program” where the phone has none yet, and no part is built anew", async () => {
  // decision: D-346 "The phone layout keeps a pick of its own among its tabs (D-515), and a change of the width of the browser window across the threshold of the phone layout (D-396) during a map run changes neither pick: after it the pick of the layout in force stands, „Kronika” in the computer layout and „Program” in the phone layout where the player has picked nothing in it yet, and the counter of new entries of the chronicle counts while the chronicle is not shown in the layout in force"
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const game = await phoneScreen(page, exploringRun());
    const { element } = game;
    const chronicle = oneOf(element, "chronicle");
    const panel = oneOf(element, "program-panel");
    const world = oneOf(element, "world-area");
    assert.deepEqual(barsOf(element), [["Kronika", "Teren"]]);

    await resizeTo(page.window, 1000);
    assert.deepEqual(barsOf(element), [PHONE_TABS]);
    assert.equal(pickedBeside(element, "Program"), "Program");
    assert.ok(oneOf(element, "chronicle") === chronicle, "the same chronicle");
    assert.ok(oneOf(element, "program-panel") === panel, "the same panel");
    assert.ok(oneOf(element, "world-area") === world, "the same world");

    await resizeTo(page.window, COMPUTER);
    assert.equal(pickedBeside(element, "Kronika"), "Kronika");
    assert.ok(oneOf(element, "chronicle") === chronicle, "the same chronicle");
    await press(tabNamed(element, "Teren"));
    await inAct(() => game.apply(advanceMinutes(game.state, 120)));

    await resizeTo(page.window, 1000);
    assert.equal(pickedBeside(element, "Program"), "Program");
    const gained = byClass(element, "chronicle-row").length;
    assert.ok(gained >= 1, "precondition: entries came under „Teren”");
    assert.equal(counterOf(element, "Kronika"), `+${gained}`);
    await press(tabNamed(element, "Plecak"));

    await resizeTo(page.window, COMPUTER);
    assert.equal(pickedBeside(element, "Teren"), "Teren");
    await resizeTo(page.window, PHONE);
    assert.equal(pickedBeside(element, "Plecak"), "Plecak");
    assert.deepEqual(contentShown(element), ONLY.backpack);
  });
});

// --- the hints of the program's column ----------------------------------------------------------

/**
 * Gives the page a watch of sizes that the case drives: each watch the page makes is kept with what it
 * watches, and `changed` calls those watching a frame of a hint, as a browser does when a part of the
 * page comes to be shown; the frames of the page wait in `frames` until the case runs them.
 */
function drivenSizes(window) {
  const watches = [];
  const frames = [];
  window.ResizeObserver = class {
    constructor(callback) {
      this.watched = new Set();
      watches.push({ callback, watched: this.watched });
    }
    observe(element) {
      this.watched.add(element);
    }
    disconnect() {
      this.watched.clear();
    }
  };
  window.requestAnimationFrame = (callback) => frames.push(callback);
  window.cancelAnimationFrame = noop;
  return {
    async changed() {
      await inAct(() => {
        for (const { callback, watched } of watches)
          if ([...watched].some((element) => element.matches(".hint")))
            callback([]);
      });
      await inAct(() => {
        while (frames.length > 0) frames.shift()();
      });
    },
  };
}

/** A game whose program 1 holds two rules „Zawsze → Eksploruj”, with Ala in the team, its hints brought back. */
function twoRulesSent() {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(ALWAYS_EXPLORE, ALWAYS_EXPLORE),
  ).state;
  return restoreHints(
    send(
      createCharacter(programmed, "Ala").state,
      { ...SENT, programId: 1 },
      REAL_MS,
    ).state,
  );
}

// D-482. Catches the content of „Program” shown while another tab is picked, which counts a hint the
// player never saw, and a stack that stays uncounted once „Program” is shown.
test("a hint of the program's column stands hidden under another tab and counts nothing, and once „Program” is shown it stands and counts", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const sizes = drivenSizes(page.window);
    const game = await phoneScreen(page, twoRulesSent(), {
      hints: true,
      before: (chronicle) => {
        chronicle.setLayout("phone");
        chronicle.pickPhoneTab("chronicle");
      },
    });
    const frame = byClass(game.element, "hint").find(
      (each) =>
        each.querySelector(".hint-text").textContent === HINTS.ruleOrder.text,
    );
    assert.ok(frame, "precondition: hint 5 is in the page");
    assert.equal(shown(frame), false, "hidden under „Kronika”");
    const stood = () =>
      game.calls.some(([name, id]) => name === "stood" && id === "ruleOrder");
    await sizes.changed();
    assert.equal(stood(), false, "a hidden hint counts nothing");

    await press(tabNamed(game.element, "Program"));
    assert.ok(shown(frame), "it stands under „Program”");
    await sizes.changed();
    assert.ok(stood(), "and counts once shown");
  });
});

// --- acts that pick „Program” first -------------------------------------------------------------

/** A recorder of what the screen scrolls, with whether the row stood shown at the scroll. */
function recordScrolls(window) {
  const scrolls = [];
  window.Element.prototype.scrollIntoView = function scrollIntoView() {
    scrolls.push({ rule: this.getAttribute("data-rule"), shown: shown(this) });
  };
  return scrolls;
}

// D-515, D-336. Catches a click on „Teraz” that scrolls a program hidden under another tab, and the
// question of „Zakończ” asked while „Kronika” stays picked.
test("a click on „Teraz” that names a rule and „Zakończ” pick „Program” first, so the rule and the question stand in sight", async () => {
  // decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked, and „Zakończ” with the question of D-173 and a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first, so that the question and the rule the click scrolls to stand in sight."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    const scrolls = recordScrolls(page.window);
    const game = await phoneScreen(page, pausedRun(2));
    await press(tabNamed(game.element, "Kronika"));
    await press(oneOf(game.element, "now-row"));
    assert.equal(pickedBeside(game.element, "Program"), "Program");
    assert.deepEqual(scrolls, [{ rule: "1", shown: true }]);

    await press(tabNamed(game.element, "Plecak"));
    const more = all(game.element).find(
      (part) => part.getAttribute("aria-label") === "Więcej",
    );
    await press(more);
    const ending = all(game.element).find(
      (part) => part.localName === "button" && part.textContent === "Zakończ",
    );
    await press(ending);
    assert.deepEqual(game.acts, ["end program"], "„Program” picked before");
    const question = oneOf(game.element, "end-question");
    assert.ok(question && shown(question), "the question stands in sight");
  });
});

// D-515, D-346. Catches „Zakończ” and „Otwarte: {mapa} →” of the end-of-run window, which may ask the
// question too (D-173), leaving „Kronika” picked under it, and an act of the computer layout that
// changes the pick of the phone.
test("„Zakończ” and „Otwarte: {mapa} →” of the end-of-run window pick „Program” first in the phone layout, and the acts of the computer layout leave the pick of the phone as it was", async () => {
  // decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked, and „Zakończ” with the question of D-173 and a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first, so that the question and the rule the click scrolls to stand in sight."
  // decision: D-346 "The phone layout keeps a pick of its own among its tabs (D-515), and a change of the width of the browser window across the threshold of the phone layout (D-396) during a map run changes neither pick"
  for (const button of ["Zakończ", "Otwarte: Las — głębiej →"])
    await withPage(async (page) => {
      setWidth(page.window, PHONE);
      const game = await phoneScreen(page, completedRun(pausedRun()));
      await press(tabNamed(game.element, "Kronika"));
      await inAct(() => game.screenState.entered());
      const opened = oneOf(game.element, "end-window");
      await press(
        all(opened).find(
          (part) => part.localName === "button" && part.textContent === button,
        ),
      );
      assert.deepEqual(
        game.acts,
        [button === "Zakończ" ? "end program" : "openMap forestDeep program"],
        `${button}: „Program” picked before`,
      );
    });

  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const scrolls = recordScrolls(page.window);
    const game = await phoneScreen(page, pausedRun(2), {
      before: (chronicle) => chronicle.pickPhoneTab("backpack"),
    });
    await press(oneOf(game.element, "now-row"));
    await press(
      all(game.element).find(
        (part) => part.localName === "button" && part.textContent === "Zakończ",
      ),
    );
    assert.equal(scrolls.length, 1, "precondition: the rule was scrolled to");
    assert.deepEqual(game.acts, ["end backpack"], "the phone's pick stays");
  });
});
