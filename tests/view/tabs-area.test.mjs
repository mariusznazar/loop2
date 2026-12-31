// The area under the drawing of the screen of a map run, `TabsArea` in tabs-area.tsx, in React
// (D-311, D-343, D-344, D-346, D-382, D-383, D-147, D-276, D-130) on jsdom through
// tests/view/page-document.mjs (D-264): the tabs „Kronika” and „Teren”, under „Kronika” the seven
// filter buttons and the list of the chronicle, newest first, each row the game minute alone in a
// column and the entry's text in the role of its kind, the paragraph of the last encounter at its
// place, the sentence of an empty list and the window the list draws and grows on a scroll; under
// „Teren” the table of revealed tiles. The chronicle is built and fed here as the game view feeds it,
// with events written out by hand where the case is about words, so each case states the words it
// expects (D-73). Which rows React draws again is read through the hook of React's developer tools,
// with no change of the product. Real events, the look and scrolling are checked in the browser
// (D-88). Every comparison is of plain data or of a handful of words (D-268).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import {
  createCharacter,
  end,
  newGame,
  restart,
  send,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { TabsArea } from "../../dist/browser/view/tabs-area.js";
import {
  completeRevelation,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declarationsOf } from "./rule-reading.mjs";

// The hook of React's developer tools: react-dom looks for it once, when it loads, and then hands it
// every commit, so react-dom is loaded only after the hook stands. A case that watches the commits
// sets `onCommit`.
let onCommit = null;
globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
  supportsFiber: true,
  inject: () => 1,
  onCommitFiberRoot(rendererId, root) {
    onCommit?.(root);
  },
};
const { createRoot } = await import("react-dom/client");

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000003;
const FILTERS = [
  "Wszystko",
  "Odkrycia",
  "Czynności",
  "Walka",
  "Moje zmiany",
  "Passa",
  "Świat",
];
const WOLF_BEFORE = {
  creatureId: "wolf",
  attackMinute: 212,
  resolveMinute: 215,
  result: null,
};
const WOLF_BEFORE_TEXT =
  "Napada wilk (24/24). Wilk: gryzie (zwykły cios) → skacze (mocny cios). Wilk unika ciosu bronią i kopnięcia.";
const WOLF_AFTER = {
  ...WOLF_BEFORE,
  result: {
    characterHealth: 93,
    creatureHealth: 18,
    outcome: "creatureDeparted",
    ruleStarts: { 1: 1 },
    exchanges: [
      {
        announced: 0,
        defends: false,
        characterAction: {
          ruleId: 1,
          action: { kind: "strike", item: "stick" },
          refill: false,
          damage: 6,
          creatureHealth: 18,
          characterHealth: 93,
          broke: false,
          missed: false,
          reaction: null,
        },
        creatureAction: {
          kind: "strike",
          damage: 4,
          characterHealth: 93,
          missed: false,
          defence: null,
        },
      },
    ],
  },
};
const WOLF_AFTER_TEXT = `${WOLF_BEFORE_TEXT} Wilk szykuje się do ugryzienia · Mag uderza patykiem: wilk 18/24 · Wilk gryzie: −4 · Wilk odszedł.`;

const all = (root) => [root, ...root.querySelectorAll("*")];
const byClass = (root, name) =>
  all(root).filter((element) => element.classList.contains(name));
const buttonNamed = (root, text) =>
  all(root).find(
    (element) => element.localName === "button" && element.textContent === text,
  );

/** A new game with one character, not yet sent, and the game after the send. */
const readyGame = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;
const sentGame = () => send(readyGame(), SENT, REAL_MS).state;

/** A chronicle built from a game with no map run, the send of its character recorded. */
function sentChronicle() {
  const before = readyGame();
  const chronicle = createChronicle(before);
  const sent = send(before, SENT, REAL_MS);
  chronicle.record(sent, before);
  return { chronicle, state: sent.state };
}

const started = (minute, action) => ({
  kind: "activityStarted",
  minute,
  activity: { kind: "rule", ruleId: 1, action },
  stepTo: null,
});

/** Records events on `state` inside act, as the game view records a reading of the clock. */
function record(chronicle, state, events) {
  return inAct(() => chronicle.record({ state, events }, state));
}

/**
 * Draws the area under the drawing of `state` over `chronicle` in a root of its own; `show(state)`
 * draws it again with a new props object, as the screen does at each reading of the clock.
 */
async function draw(document, chronicle, state, extra = {}) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const hovers = [];
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(TabsArea, {
          state: next,
          chronicle,
          hovered: extra.hovered ?? null,
          onHover: (key) => hovers.push(key),
        }),
      ),
    );
  await show(state);
  return { container, show, hovers };
}

/** A tab of the bar by its name, the first text of the button; what stands under the name is not read. */
const tabNamed = (root, name) =>
  all(root).find(
    (element) =>
      element.localName === "button" &&
      element.classList.contains("tab") &&
      element.firstChild?.textContent === name,
  );
const counterOf = (tab) =>
  tab.querySelector(".tab-counter")?.textContent ?? null;
const descriptionOf = (tab) =>
  tab.querySelector(".tab-description")?.textContent ?? null;

const rowsOf = (container) =>
  byClass(container, "chronicle-row").map((row) => ({
    minute: row.querySelector(".chronicle-minute")?.textContent,
    text: row.querySelector(".chronicle-text")?.textContent,
    textClass: row.querySelector(".chronicle-text")?.className,
    minuteClass: row.querySelector(".chronicle-minute")?.className,
  }));
const textsOf = (container) => rowsOf(container).map((row) => row.text);
const emptyOf = (container) => byClass(container, "chronicle-empty")[0];
const pressedIn = (container) =>
  byClass(container, "chronicle-filters")[0]
    ? [...byClass(container, "chronicle-filters")[0].children]
        .filter((button) => button.getAttribute("aria-pressed") === "true")
        .map((button) => button.textContent)
    : null;

// Catches the tabs of the area under the drawing keeping the bar's default side padding in the phone
// layout, where the mockup shares the bar among them with 2 px (`przejscie.html` line 123), and one that stands
// in the computer layout too. The computer layout keeps the default, 16 px, which the
// same mockup draws (line 122).
test("the area under the drawing gives its tabs the side padding of the mockup of the screen of a map run in the phone layout alone", async () => {
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const bar = byClass(container, "run-tabs-row")[0];
    assert.deepEqual(declarationsOf(style.sheet, bar, "--tab-padding-inline"), [
      {
        media: "(width < 1280px)",
        value: "var(--tab-padding-inline-run-phone)",
      },
    ]);
  });
});

// D-311, D-346. Catches the tabs missing or in another order, „Teren” picked at the
// start, both contents standing at once, a pick the memory is not told, and a pick that does not
// bring the other content.
test("the area under the drawing holds the tabs Kronika and Teren with Kronika picked first, and a click on a tab tells the chronicle and shows its content alone", async () => {
  // decision: D-276 "The sections of a screen that the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike — Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać, Krainy, Co daje and Postęp of Mapy, Czynności, Przedmioty, Stworzenia and Umiejętności of Wiedza, Kronika and Teren under the world of a map run and, in the phone layout, Program, Kronika, Plecak and Teren of a map run —, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another."
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group"
  // decision: D-311 "In the computer layout (D-396) the screen of a map run has two columns under one header"
  // decision: D-346 "The tab „Kronika” or „Teren” the player picks"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const tabs = byClass(container, "tabs")[0];
    assert.equal(
      tabs.parentElement.className,
      "tab-bar on-panel dense run-tabs-row",
      "the shared bar of tabs, dense, on the panel of the area",
    );
    assert.deepEqual(
      [...tabs.children].map((tab) => [
        tab.firstChild.textContent,
        tab.className,
        tab.getAttribute("aria-pressed"),
      ]),
      [
        ["Kronika", "button tab selected", "true"],
        ["Teren", "button tab", "false"],
      ],
    );
    assert.equal(byClass(container, "chronicle").length, 1);
    assert.equal(byClass(container, "tile-list").length, 0);

    await press(tabNamed(tabs, "Teren"));
    assert.equal(chronicle.snapshot().tab, "terrain");
    assert.equal(byClass(container, "chronicle").length, 0);
    assert.equal(byClass(container, "tile-list").length, 1);
    assert.deepEqual(
      [...tabs.children].map((tab) => tab.getAttribute("aria-pressed")),
      ["false", "true"],
    );

    await press(tabNamed(tabs, "Kronika"));
    assert.equal(chronicle.snapshot().tab, "chronicle");
    assert.equal(byClass(container, "chronicle").length, 1);
    assert.equal(byClass(container, "tile-list").length, 0);
  });
});

// D-276. Catches the area made a scroll container for the sake of a wide table, against which the
// bar of tabs would stick in place of the window, so it would leave with the page; and a table that
// widens the page.
test("the table of revealed tiles scrolls to the side in a box of its own, and the area with the tabs is no scroll container", async () => {
  // decision: D-276 "The bar of tabs stays at the top of the window while the content under it scrolls."
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    container.className = "screen-area run-tabs";
    await inAct(() => chronicle.pickTab("terrain"));
    const scrolling = (element) => {
      const { overflow, overflowX, overflowY } =
        window.getComputedStyle(element);
      return [overflow, overflowX, overflowY].filter(
        (value) => value !== "" && value !== "visible",
      );
    };
    assert.deepEqual(scrolling(container), [], "the area");
    const box = byClass(container, "tile-list")[0].parentElement;
    assert.equal(box.className, "run-tabs-table");
    assert.deepEqual(scrolling(box), ["auto"]);
  });
});

// D-276, D-515. Catches a counter under „Kronika” that stands at zero, one that counts while the
// chronicle is shown, one that does not grow with the entries gained while „Teren” is picked, one that
// stays once „Kronika” is picked, and one in another wording than „+{n} nowe”.
test("under Kronika stands „+{n} nowe” for the entries gained while Teren is picked, and nothing at zero or once Kronika is picked", async () => {
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`"
  // decision: D-515 "The counter of „Kronika” is a part of the chronicle and lives with its entries in the memory of the page (D-339), neither in the game state, nor in the save, nor in the storage of the browser: a new entry while its tab is not shown raises it, showing the tab clears it"
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const tabs = byClass(container, "tabs")[0];
    const explore = { kind: "explore" };

    assert.equal(counterOf(tabNamed(tabs, "Kronika")), null, "none at zero");
    await record(chronicle, state, [started(3, explore)]);
    assert.equal(
      counterOf(tabNamed(tabs, "Kronika")),
      null,
      "an entry while Kronika is shown",
    );

    await press(tabNamed(tabs, "Teren"));
    await record(chronicle, state, [started(4, explore), started(5, explore)]);
    assert.equal(counterOf(tabNamed(tabs, "Kronika")), "+2 nowe");
    const counter = tabNamed(tabs, "Kronika").querySelector(".tab-counter");
    assert.deepEqual(
      declarationsOf(style.sheet, counter, "color"),
      [{ media: null, value: "var(--text-label)" }],
      "in text-label, not the accent that invites",
    );

    await record(chronicle, state, [started(6, explore)]);
    assert.equal(counterOf(tabNamed(tabs, "Kronika")), "+3 nowe", "it grows");

    await press(tabNamed(tabs, "Kronika"));
    assert.equal(counterOf(tabNamed(tabs, "Kronika")), null, "gone once shown");
    assert.equal(counterOf(tabNamed(tabs, "Teren")), null, "none under Teren");
  });
});

// D-276 (the sentence the task adds). Catches a description missing under „Teren”, one under
// „Kronika”, one in other words, one in the grey of the counters, and one that goes with the pick.
test("under Teren stands the description „tabela odkrytych kafelków” in text-secondary, whichever tab is picked, and none under Kronika", async () => {
  // decision: D-276 "A tab is a button selected in its group drawn without a frame, the chosen one with its text in `text-strong` and a line in `accent` at its bottom, and under its name a tab may carry a counter in `text-label`, such as „51 / 60” or „4 z 9 miejsc”, and a description in `text-secondary`."
  await withPage(async ({ document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const tabs = byClass(container, "tabs")[0];

    for (const picked of ["Kronika", "Teren", "Kronika"]) {
      await press(tabNamed(tabs, picked));
      assert.equal(
        descriptionOf(tabNamed(tabs, "Teren")),
        "tabela odkrytych kafelków",
        `${picked} picked`,
      );
      assert.equal(descriptionOf(tabNamed(tabs, "Kronika")), null);
    }
    const description = tabNamed(tabs, "Teren").querySelector(
      ".tab-description",
    );
    assert.deepEqual(declarationsOf(style.sheet, description, "color"), [
      { media: null, value: "var(--text-secondary)" },
    ]);
  });
});

// D-346. Catches the tab picked outside the area under the drawing (a click on the memory made elsewhere) not
// reaching the screen, which reads the memory.
test("a tab picked in the memory outside the screen is the tab the area shows", async () => {
  // decision: D-346 "The tab „Kronika” or „Teren” the player picks"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    await inAct(() => chronicle.pickTab("terrain"));
    assert.equal(byClass(container, "tile-list").length, 1);
    assert.equal(byClass(container, "chronicle").length, 0);
  });
});

// D-311, D-346 (its cost). Catches the table kept under „Kronika”, the hover link standing without
// the table, and a hovered tile left marked after the tab it was hovered under went.
test("the link between a hovered tile and its row of the table stands only while Teren is picked", async () => {
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    // The tile (1, 1) revealed, so the table holds its row.
    const revealed = {
      col: 1,
      row: 1,
      at: { q: 1, r: 1 },
      revealed: true,
      stepMinutes: 5,
      stock: {},
    };
    const { container, hovers } = await draw(
      document,
      chronicle,
      { ...state, run: { ...state.run, tiles: [revealed] } },
      { hovered: "1,1" },
    );
    assert.equal(byClass(container, "tile-list").length, 0);
    assert.equal(byClass(container, "hovered").length, 0);

    await press(tabNamed(container, "Teren"));
    assert.deepEqual(
      hovers,
      [null],
      "a tab picked clears the hover of the tile",
    );
    const marked = byClass(container, "hovered");
    assert.equal(marked.length, 1, "one row marked");
    assert.equal(marked[0].getAttribute("data-tile"), "1,1");
  });
});

// D-343. Catches a filter missing or renamed, the buttons in another order, Wszystko not
// picked first, two buttons picked at once, the filters drawn as tabs, and a pick not told to the
// memory.
test("the filter row holds the seven buttons with Wszystko picked first, one picked at a time, as pills selected in their group", async () => {
  // decision: D-338 "The player filters it by these kinds in the area with the tabs under the world"
  // decision: D-343 "Over the list of the chronicle stands a row of small rounded filter buttons, one picked at a time"
  // decision: D-383 "The filter the player picks above the list of the chronicle stays picked"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const row = byClass(container, "chronicle-filters")[0];
    assert.deepEqual(
      [...row.children].map((button) => button.textContent),
      FILTERS,
    );
    assert.deepEqual(pressedIn(container), ["Wszystko"]);
    assert.ok(
      [...row.children].every((button) => !button.classList.contains("tab")),
      "no filter is a tab",
    );
    assert.equal(
      buttonNamed(row, "Wszystko").className,
      "button filter-pill selected",
      "a pill selected in its group",
    );
    assert.ok(
      [...row.children].every((button) =>
        button.classList.contains("filter-pill"),
      ),
      "every filter is a pill",
    );

    await press(buttonNamed(row, "Passa"));
    assert.deepEqual(pressedIn(container), ["Passa"]);
    assert.equal(chronicle.snapshot().filter, "streak");
    await press(buttonNamed(row, "Świat"));
    assert.deepEqual(pressedIn(container), ["Świat"]);
    assert.equal(chronicle.snapshot().filter, "world");
    await press(buttonNamed(row, "Wszystko"));
    assert.deepEqual(pressedIn(container), ["Wszystko"]);
    assert.equal(chronicle.snapshot().filter, "all");
  });
});

// D-343, D-344, D-338. Catches the oldest entry on top, the minute with a word
// beside it or in the colour of the text, the minute not in a column of its own, an entry in the
// role of another kind, the filter showing another kind's entries, and the row of a filter not
// following the entries recorded under it.
test("the list holds the entries newest first, each the minute alone beside the text in the role of its kind, and a filter shows its kind alone", async () => {
  // decision: D-338 "The player filters it by these kinds in the area with the tabs under the world"
  // decision: D-343 "Over the list of the chronicle stands a row of small rounded filter buttons, one picked at a time"
  // decision: D-343 "The entries stand newest at the top"
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own"
  // decision: D-344 "The entry of a completion stands in the role `positive`"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    await record(chronicle, state, [
      started(10, { kind: "gather", resource: "stick" }),
      { kind: "campfireExtinguished", minute: 12, at: { q: 1, r: 1 } },
      { kind: "streakLost", minute: 391, streak: 391, cause: "cold" },
      { kind: "mapRunCompleted", minute: 480 },
    ]);
    const wait = {
      minute: "0",
      text: "Czeka — żadna reguła nie pasuje",
      textClass: "chronicle-text",
      minuteClass: "chronicle-minute",
    };
    assert.deepEqual(rowsOf(container), [
      {
        minute: "480",
        text: "Las rozwiązany",
        textClass: "chronicle-text positive",
        minuteClass: "chronicle-minute",
      },
      {
        minute: "391",
        text: "Passa 391 przerwana: zdrowie spadło od zimna",
        textClass: "chronicle-text danger",
        minuteClass: "chronicle-minute",
      },
      {
        minute: "12",
        text: "Ognisko wygasło",
        textClass: "chronicle-text",
        minuteClass: "chronicle-minute",
      },
      {
        minute: "10",
        text: "Zbierz — Patyk",
        textClass: "chronicle-text",
        minuteClass: "chronicle-minute",
      },
      wait,
    ]);

    await press(buttonNamed(container, "Passa"));
    assert.deepEqual(textsOf(container), [
      "Passa 391 przerwana: zdrowie spadło od zimna",
    ]);
    await press(buttonNamed(container, "Świat"));
    assert.deepEqual(textsOf(container), ["Las rozwiązany", "Ognisko wygasło"]);
    await press(buttonNamed(container, "Czynności"));
    assert.deepEqual(textsOf(container), [
      "Zbierz — Patyk",
      "Czeka — żadna reguła nie pasuje",
    ]);
    await record(chronicle, state, [started(20, { kind: "explore" })]);
    assert.deepEqual(textsOf(container), [
      "Eksploruj",
      "Zbierz — Patyk",
      "Czeka — żadna reguła nie pasuje",
    ]);
  });
});

// D-343, D-338. Catches a discovery not in the role `discovery`, and a change of the
// player not in `player-change`.
test("a discovery stands in the role discovery and a change of the player in player-change", async () => {
  // decision: D-343 "The entries stand newest at the top"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    await record(chronicle, state, [
      {
        kind: "discovered",
        minute: 84,
        ...completeRevelation({ actions: ["explore"] }),
      },
    ]);
    await inAct(() =>
      chronicle.record({ state, events: [] }, state, { kind: "discard" }),
    );
    const roles = rowsOf(container).map((row) => row.textClass);
    assert.deepEqual(roles.slice(0, 2), [
      "chronicle-text player-change",
      "chronicle-text discovery",
    ]);
  });
});

// D-343. Catches an empty chronicle or an empty filter drawn as nothing, the sentence
// kept after an entry arrives, and the sentence in the wrong words.
test("an empty chronicle and a filter that shows nothing say „Nic tu jeszcze nie ma.”, and the sentence goes where an entry comes", async () => {
  // decision: D-343 "An empty chronicle and a filter that shows no entry read"
  await withPage(async ({ document }) => {
    const empty = createChronicle(readyGame());
    const { container } = await draw(document, empty, sentGame());
    assert.equal(emptyOf(container).textContent, "Nic tu jeszcze nie ma.");
    assert.equal(rowsOf(container).length, 0);

    const { chronicle, state } = sentChronicle();
    const full = await draw(document, chronicle, state);
    assert.equal(emptyOf(full.container), undefined, "the wait stands");
    await press(buttonNamed(full.container, "Walka"));
    assert.equal(
      emptyOf(full.container).textContent,
      "Nic tu jeszcze nie ma.",
      "Walka before any attack",
    );
    await press(buttonNamed(full.container, "Passa"));
    assert.equal(emptyOf(full.container).textContent, "Nic tu jeszcze nie ma.");
    await record(chronicle, state, [
      { kind: "streakLost", minute: 5, streak: 5, cause: "hunger" },
    ]);
    assert.equal(emptyOf(full.container), undefined);
    assert.equal(rowsOf(full.container).length, 1);
  });
});

// D-147, D-339, D-382. Catches the paragraph missing from its place among the entries, standing
// at the end, its minute not the attack's, the paragraph kept when the state holds no record of an
// encounter, and the paragraph not growing when the turns are resolved.
test("the paragraph of the last encounter stands at its minute among the entries, under Walka alone, and grows when the turns are resolved", async () => {
  // decision: D-141 "An encounter is scheduled for five game minutes after its attack minute M, with its turns resolved together in M+5 using the program as it stands then, unless the map run completes earlier as D-71 gives, and the player reads their record afterwards"
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result"
  // decision: D-343 "Over the list of the chronicle stands a row of small rounded filter buttons, one picked at a time"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  // decision: D-382 "The text of an entry is composed once"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const fighting = {
      ...state,
      run: { ...state.run, lastCombat: WOLF_BEFORE },
    };
    const { container, show } = await draw(document, chronicle, state);
    assert.deepEqual(textsOf(container), ["Czeka — żadna reguła nie pasuje"]);

    await record(chronicle, state, [started(200, { kind: "explore" })]);
    await record(chronicle, fighting, [
      { kind: "attacked", minute: 212, creature: "wolf" },
    ]);
    await record(chronicle, fighting, [
      started(230, { kind: "eat", item: "berry" }),
    ]);
    await show(fighting);
    assert.deepEqual(
      rowsOf(container).map((row) => [row.minute, row.text, row.textClass]),
      [
        ["230", "Zjedz — Jagoda", "chronicle-text"],
        ["212", WOLF_BEFORE_TEXT, "chronicle-text"],
        ["200", "Eksploruj", "chronicle-text"],
        ["0", "Czeka — żadna reguła nie pasuje", "chronicle-text"],
      ],
    );

    await press(buttonNamed(container, "Walka"));
    assert.deepEqual(
      rowsOf(container).map((row) => [row.minute, row.text]),
      [["212", WOLF_BEFORE_TEXT]],
    );

    const resolved = {
      ...state,
      run: { ...state.run, lastCombat: WOLF_AFTER },
    };
    await show(resolved);
    assert.deepEqual(textsOf(container), [WOLF_AFTER_TEXT]);

    await show(state);
    assert.equal(
      emptyOf(container).textContent,
      "Nic tu jeszcze nie ma.",
      "a state with no record of an encounter draws no paragraph",
    );
  });
});

// D-339. Catches a chronicle built from a loaded state drawn with anything but the paragraph alone.
test("a chronicle built from a loaded state draws the paragraph alone", async () => {
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result"
  // decision: D-147 "The paragraph stands through „Wznów”, editing, a load of the saved game state and the frozen death or completion screen until another attack replaces it as the last one or „Restart” or „Zakończ” removes its map run; a completion before the turns keeps the attack description and leaves the outcome absent"
  // decision: D-339 "After a load of a saved game state"
  await withPage(async ({ document }) => {
    const loaded = {
      ...sentGame(),
      paused: true,
      run: { ...sentGame().run, minute: 300, lastCombat: WOLF_BEFORE },
    };
    const { container } = await draw(document, createChronicle(loaded), loaded);
    assert.deepEqual(
      rowsOf(container).map((row) => [row.minute, row.text]),
      [["212", WOLF_BEFORE_TEXT]],
    );
  });
});

/** Gives the list the geometry a browser would: jsdom lays nothing out. */
function scrollTo(list, { top, height, client }) {
  Object.defineProperty(list, "scrollTop", { value: top, configurable: true });
  Object.defineProperty(list, "scrollHeight", {
    value: height,
    configurable: true,
  });
  Object.defineProperty(list, "clientHeight", {
    value: client,
    configurable: true,
  });
  return inAct(() => fire(list, "scroll"));
}

// D-382. Catches every entry drawn at once (the draw growing with the chronicle), a list
// that cannot reach its older entries, a window that grows on a scroll far from its end, and a
// window that does not start anew with a filter picked.
test("the list draws a bounded window of the newest entries, grows it on a scroll near its end until every entry is reachable, and starts it anew with a filter", async () => {
  // decision: D-382 "The list of the chronicle draws the entries of the filter picked"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const TOTAL = 400;
    const events = [];
    for (let minute = 1; minute <= TOTAL; minute += 1)
      events.push(
        started(
          minute,
          minute % 2 === 0
            ? { kind: "explore" }
            : { kind: "gather", resource: "stick" },
        ),
      );
    await record(chronicle, state, events);
    // The wait of the send and the 400 starts: 401 entries.
    const drawnAtFirst = rowsOf(container).length;
    assert.ok(drawnAtFirst > 0 && drawnAtFirst < TOTAL, "a bounded window");
    assert.equal(rowsOf(container)[0].minute, String(TOTAL), "the newest");

    const list = byClass(container, "chronicle-list")[0];
    await scrollTo(list, { top: 0, height: 5000, client: 300 });
    assert.equal(rowsOf(container).length, drawnAtFirst, "far from the end");
    await scrollTo(list, { top: 4700, height: 5000, client: 300 });
    const grown = rowsOf(container).length;
    assert.ok(grown > drawnAtFirst, "grown near the end");
    assert.equal(rowsOf(container)[0].minute, String(TOTAL));

    for (let round = 0; round < 50; round += 1)
      await scrollTo(list, { top: 4700, height: 5000, client: 300 });
    assert.equal(
      rowsOf(container).length,
      TOTAL + 1,
      "every entry reachable, the oldest the wait of the send",
    );
    assert.equal(rowsOf(container).at(-1).minute, "0");

    await press(buttonNamed(container, "Czynności"));
    assert.equal(
      rowsOf(container).length,
      drawnAtFirst,
      "a filter picked starts the window anew",
    );
  });
});

// D-382, D-383. Catches a window grown in one map run staying as large in the next one, started by
// a send or by „Restart” (the list would draw rows the player has not scrolled to), and a window that
// starts anew whenever an entry arrives (the list would jump back while the player reads).
test("the grown window starts anew at a send and at „Restart”, and stays where an entry only arrives", async () => {
  // decision: D-382 "The list of the chronicle draws the entries of the filter picked"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const { container } = await draw(document, chronicle, state);
    const manyStarts = (count) =>
      Array.from({ length: count }, (_, index) =>
        started(index + 1, { kind: "explore" }),
      );
    // The wait of the send and 400 starts: 401 entries in the map run.
    await record(chronicle, state, manyStarts(400));
    const drawnAtFirst = rowsOf(container).length;
    assert.ok(drawnAtFirst > 0 && drawnAtFirst < 400, "a bounded window");

    const growOnce = () =>
      scrollTo(byClass(container, "chronicle-list")[0], {
        top: 4700,
        height: 5000,
        client: 300,
      });
    await growOnce();
    const grown = rowsOf(container).length;
    assert.ok(grown > drawnAtFirst, "precondition: the window has grown");

    await record(chronicle, state, [started(401, { kind: "explore" })]);
    assert.equal(rowsOf(container).length, grown, "an entry arrives");
    assert.equal(rowsOf(container)[0].minute, "401");

    const restarted = restart(state);
    await inAct(() => chronicle.record(restarted, state));
    await record(chronicle, restarted.state, manyStarts(400));
    assert.equal(
      rowsOf(container).length,
      drawnAtFirst,
      "the new map run started by „Restart”",
    );

    await growOnce();
    assert.ok(rowsOf(container).length > drawnAtFirst, "grown again");
    const ended = end(restarted.state);
    await inAct(() => chronicle.record(ended, restarted.state));
    const sent = send(ended.state, SENT, REAL_MS + 1);
    await inAct(() => chronicle.record(sent, ended.state));
    await record(chronicle, sent.state, manyStarts(400));
    assert.equal(
      rowsOf(container).length,
      drawnAtFirst,
      "the new map run started by a send",
    );
  });
});

// D-382. Catches the paragraph of the last encounter composed again whenever the list draws
// again (an entry recorded, a scroll), not only when the encounter changed. The encounter is a plain
// record whose read of the creature is counted.
test("the paragraph is composed once for an encounter however often the list draws again", async () => {
  // decision: D-382 "The text of an entry is composed once"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    let reads = 0;
    const encounter = new Proxy(WOLF_BEFORE, {
      get(target, key) {
        if (key === "creatureId") reads += 1;
        return target[key];
      },
    });
    const fighting = { ...state, run: { ...state.run, lastCombat: encounter } };
    await record(chronicle, fighting, [
      { kind: "attacked", minute: 212, creature: "wolf" },
    ]);
    const { container } = await draw(document, chronicle, fighting);
    assert.ok(textsOf(container).includes(WOLF_BEFORE_TEXT), "precondition");
    const afterFirst = reads;
    assert.ok(afterFirst >= 1, "precondition: the encounter is read");

    await record(chronicle, fighting, [
      started(230, { kind: "eat", item: "berry" }),
    ]);
    await record(chronicle, fighting, [started(240, { kind: "explore" })]);
    assert.equal(rowsOf(container).length, 4, "the entries arrived");
    assert.equal(reads, afterFirst, "two entries recorded, none composed");
  });
});

// D-382. Catches the window read again at each reading of the clock, which redraws every row of a
// long chronicle five times a second.
test("a draw with nothing changed reads no window again, and a recorded entry reads it once", async () => {
  // decision: D-382 "A draw in which neither the chronicle, nor the filter, nor the window, nor the last encounter changed draws no row again"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    let reads = 0;
    const counted = {
      ...chronicle,
      window(filter, size) {
        reads += 1;
        return chronicle.window(filter, size);
      },
    };
    const { show } = await draw(document, counted, state);
    const afterFirst = reads;
    assert.ok(afterFirst >= 1);
    await show({ ...state });
    await show({ ...state });
    assert.equal(reads, afterFirst, "draws with nothing changed");
    await record(chronicle, state, [started(5, { kind: "explore" })]);
    assert.equal(reads, afterFirst + 1, "one entry recorded, one read");
  });
});

/** The flag React sets on a component whose function ran in a render; its developer tools read it. */
const PERFORMED_WORK = 1;

/** The component of each row of the chronicle in a committed tree of React, by the row's element. */
function rowComponents(root) {
  const rows = new Map();
  const waiting = [root.current];
  while (waiting.length > 0) {
    const fiber = waiting.pop();
    if (fiber === null) continue;
    if (fiber.stateNode?.classList?.contains("chronicle-row"))
      rows.set(fiber.stateNode, fiber.return);
    waiting.push(fiber.child, fiber.sibling);
  }
  return rows;
}

/**
 * Watches React's commits from the next one on. `drawn(container)` gives the minutes of the rows of
 * the chronicle drawn since its last call, in the order they stand. A row is drawn in a commit where
 * its element is new, or where React rendered its component again: React copies each component its
 * render reaches and leaves a part it skips as it was, and marks a copy whose function ran.
 */
function watchRows() {
  let last = new Map();
  const drawn = new Set();
  onCommit = (root) => {
    const rows = rowComponents(root);
    for (const [element, row] of rows) {
      const before = last.get(element);
      if (
        before === undefined ||
        (before !== row && (row.flags & PERFORMED_WORK) !== 0)
      )
        drawn.add(element);
    }
    last = rows;
  };
  return (container) => {
    const minutes = byClass(container, "chronicle-row")
      .filter((row) => drawn.has(row))
      .map((row) => row.querySelector(".chronicle-minute").textContent);
    drawn.clear();
    return minutes;
  };
}

// D-382. Catches the rows already drawn drawn again when an entry is recorded above them, which
// draws every row of a grown window again at each entry. That the watch sees a row drawn again is
// shown first on the paragraph's row, whose encounter changes.
test("an entry recorded above the rows drawn draws its own row alone", async () => {
  // decision: D-382 "A draw in which neither the chronicle, nor the filter, nor the window, nor the last encounter changed draws no row again, and a row already drawn is not drawn again when an entry is added above it"
  await withPage(async ({ document }) => {
    const { chronicle, state } = sentChronicle();
    const fighting = {
      ...state,
      run: { ...state.run, lastCombat: WOLF_BEFORE },
    };
    await record(chronicle, fighting, [started(200, { kind: "explore" })]);
    await record(chronicle, fighting, [
      { kind: "attacked", minute: 212, creature: "wolf" },
    ]);
    const drawn = watchRows();
    try {
      const { container, show } = await draw(document, chronicle, fighting);
      assert.deepEqual(
        drawn(container),
        ["212", "200", "0"],
        "precondition: the watch sees the rows drawn first",
      );
      await show({ ...state, run: { ...state.run, lastCombat: WOLF_AFTER } });
      assert.ok(
        drawn(container).includes("212"),
        "precondition: the watch sees the paragraph's row drawn again, its encounter changed",
      );

      await record(chronicle, fighting, [
        started(230, { kind: "eat", item: "berry" }),
      ]);
      assert.deepEqual(
        rowsOf(container).map((row) => row.minute),
        ["230", "212", "200", "0"],
        "the entry stands above the rows drawn",
      );
      assert.deepEqual(drawn(container), ["230"], "the new row alone drawn");
    } finally {
      onCommit = null;
    }
  });
});
