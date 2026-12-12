// The screen Mapy (D-325 to D-331, D-134, D-149, D-170, D-188, D-217, D-243, D-244, D-274,
// D-282, D-287, D-326, D-439, D-440) on jsdom through tests/view/page-document.mjs (D-264): the catalog
// of maps on the left (its own cases stand in map-catalog.test.mjs), the area on the right with no map named and with one, the card of a map from the
// data, the section „Kto idzie” with each character's lines and buttons, what the buttons hand the
// page, and the judging of a program: its button, its result and the mark beside the list „Program:”.
// Real focus order and rendering are the browser check's (D-88), so a focus case here holds only
// what jsdom shows.
import {
  assert,
  fire,
  inAct,
  press,
  typeInto,
  withPage,
} from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { contentFingerprint } from "../../dist/browser/sim/judging-record.js";
import { createProgram, editProgram } from "../../dist/browser/sim/programs.js";
import { openJudgingCache } from "../../dist/browser/view/judging-cache.js";
import { createMapsEntry } from "../../dist/browser/view/maps-entry.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import {
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";

// --- the page ------------------------------------------------------------------------------

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const WARNING = " — śmierć zabierze wprawę i wykupione stopnie";
const RUN_SENTENCE =
  "Przejście na mapie Las jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.";

/** A new game whose team holds the named characters, numbered from 1 in the order given. */
function newTeamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return state;
}

/** The same game with the first map, Skraj lasu, solved, which opens Las. */
function teamOf(...names) {
  return withEdgeSolved(newTeamOf(...names));
}

/** The state with Las solved, the one map that opens Las — głębiej, each character having completed it. */
const solved = (state) =>
  completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });

/** The state with the trip plan of the program at `index` of the list replaced. */
function withPlan(state, tripPlan, index = 0) {
  return {
    ...state,
    programs: state.programs.map((saved, at) =>
      at === index
        ? { ...saved, program: { ...saved.program, tripPlan } }
        : saved,
    ),
  };
}

/** The state with the pieces the chest holds replaced. */
const withChest = (state, pieces) => ({
  ...state,
  team: { ...state.team, chest: { ...state.team.chest, pieces } },
});

/**
 * `state` with the team's resurrection spent by `usesSpent` uses, the next of them returning at the
 * real moment `nextReturnAtMs` (null where none is spent).
 */
const withUses = (state, usesSpent, nextReturnAtMs) => ({
  ...state,
  team: {
    ...state.team,
    resurrectionUsesSpent: usesSpent,
    resurrectionNextReturnAtMs: nextReturnAtMs,
  },
});

const LOOP = {
  runNumber: 3,
  completed: 2,
  run: { mapId: "forest", minute: 212 },
};

/**
 * What the page gives the screen: the state, the moment, the map and the way to read the record of a
 * triple, from `cache` (the judging cache the entry would give) or, with none, from nowhere.
 */
const propsOf = (state, mapId = null, nowMs = NOW, cache = null) => ({
  state,
  nowMs,
  mapId,
  readRecord: (ids) => cache?.read(ids, state) ?? null,
  readMapRecord: () => null,
});

const ACCOUNT = "acct-1";
const MADE = 1_000;

/** A storage backed by a map, as the browser's `Storage` answers; `held` is the map. */
function mapStorage() {
  const held = new Map();
  return {
    held,
    get length() {
      return held.size;
    },
    key: (index) => [...held.keys()][index] ?? null,
    getItem: (key) => (held.has(key) ? held.get(key) : null),
    setItem: (key, value) => void held.set(key, String(value)),
    removeItem: (key) => void held.delete(key),
  };
}

/**
 * The judging cache of the account `accountId`'s game made at `madeAtMs`, opened on `storage` with
 * `state` as the loaded game. A read or a write the case gives no game state takes the loaded game, as at
 * a page whose game state at hand is the one it opened the cache with.
 */
function cacheOn(
  storage,
  state,
  { accountId = ACCOUNT, madeAtMs = MADE, afterRefusedSave = false } = {},
) {
  const opened = { ...state, madeAtMs };
  const cache = openJudgingCache({
    accountId,
    state: opened,
    afterRefusedSave,
    storage,
  });
  return {
    ...cache,
    read: (ids, at = opened) => cache.read(ids, at),
    remember: (ids, given, at = opened) => cache.remember(ids, given, at),
  };
}

/**
 * The record of a judging whose twelve results are of `kinds`, made for the program and the character
 * as `state` holds them.
 */
function recordIn(state, [characterId, programId], kinds, equipment = []) {
  const character = state.team.characters.find(({ id }) => id === characterId);
  const saved = state.programs.find(({ id }) => id === programId);
  return {
    results: kinds,
    equipment,
    contentRevision: saved.contentRevision,
    contentFingerprint: contentFingerprint(saved.program),
    generation: character.generation,
  };
}

/**
 * Builds the screen in the page's body. `calls` lists what the screen handed the page; `reaction`
 * names a function per control that runs after the call is recorded, as the page's answer does.
 */
async function mount({ root }, props, reaction = {}) {
  const calls = [];
  let screen = null;
  const controls = Object.fromEntries(
    ["pick", "enter", "startLoop", "stop", "judge"].map((name) => [
      name,
      (...values) => {
        calls.push([name, ...values]);
        return reaction[name]?.(screen, ...values);
      },
    ]),
  );
  await inAct(() => {
    screen = createMapsScreen({ controls, props });
    root.append(screen.element);
  });
  return { screen, calls };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const text = (root, selector) => root.querySelector(selector)?.textContent;
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);
const buttonLabelled = (root, label) =>
  all(root, "button").find(
    (button) => button.getAttribute("aria-label") === label,
  );
/** The classes an element has, the first of each child's, in the order the children stand. */
const kinds = (element) =>
  [...element.children].map((child) => child.className.split(" ")[0]);
/** The part of the card under the name given, such as „Teren”. */
const part = (root, name) =>
  all(root, ".maps-card-part").find(
    (candidate) =>
      candidate.querySelector(".maps-card-part-name").textContent === name,
  );
const members = (root) => all(root, ".maps-who-member");

/** A game where a manual map run of character 1 on Las waits in a pause. */
function waitingRun(state) {
  return setPaused(
    send(state, { mapId: "forest", characterId: 1 }, 1).state,
    true,
  ).state;
}

/** A game where the manual map run of character 1 on Las has ended in death and waits for „Zakończ”. */
function endedRun(state) {
  let ended = send(state, { mapId: "forest", characterId: 1 }, 1).state;
  for (let round = 0; round < 10 && ended.run.death === null; round += 1) {
    if (ended.paused) ended = setPaused(ended, false).state;
    ended = advanceMinutes(ended, 300).state;
  }
  assert.ok(
    ended.run.death !== null,
    "precondition: the map run ended in death",
  );
  return ended;
}

// --- the catalog and the page of a map -------------------------------------------------------

// D-325, D-331: under #/mapy the screen holds the catalog alone, with the circles of the open maps on the
// strips of the regions and the padlocks of the others, and no card and no sentence to pick from a list.
test("with no map named the screen holds the catalog alone: its title, its tabs and the circles of the open maps on the strips, and no card", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”"
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`"
  // decision: D-397 "A new game opens the map Skraj lasu, and solving it opens Las"
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(newTeamOf("Ala")));
    assert.equal(text(page.root, ".maps-catalog-title"), "Mapy");
    assert.deepEqual(
      texts(page.root, ".maps-catalog-tabs button").map((label) =>
        label.replace(/ .*/, ""),
      ),
      ["Krainy", "Co", "Postęp"],
    );
    assert.deepEqual(texts(page.root, ".region-label"), ["Skraj lasu"]);
    // The page area of a jsdom window is 1024 px, the phone layout, so the counters have no words after them.
    // Las holds fifteen maps of the game's data, the rungs counted in the region of their opener (D-464, D-466).
    assert.deepEqual(texts(page.root, ".region-count"), [
      "0 z 15",
      "0 z 6",
      "0 z 8",
    ]);
    assert.equal(page.root.querySelector(".maps-card"), null);
    assert.equal(page.root.querySelector(".maps-who"), null);
    assert.equal(page.root.querySelector(".maps-card-empty"), null);
    assert.equal(
      page.root.textContent.includes("Wybierz mapę z listy"),
      false,
      "no sentence to pick a map from a list: the circles are the pick",
    );
    assert.equal(
      page.root.querySelector(".maps-back"),
      null,
      "no way back from the catalog",
    );
    await inAct(() => screen.update(propsOf(teamOf("Ala"))));
    assert.deepEqual(texts(page.root, ".region-label"), ["Skraj lasu", "Las"]);
    await inAct(() => screen.update(propsOf(solved(teamOf("Ala")))));
    assert.deepEqual(texts(page.root, ".region-label"), [
      "Skraj lasu",
      "Las",
      "Las — głębiej",
      "Pustkowie",
    ]);
  });
});

// D-134, D-331, D-325: a circle is a link to the map's address from the data and says whether the map is
// solved; under the address of a map the page stands in place of the catalog, with „← Mapy” above it.
test("a circle is a link to the map's address and says whether its map is solved, and under that address the page stands in place of the catalog with „← Mapy” above it", async () => {
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`"
  // decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved: its circle on the strip of its region by „✓” and its frame in `positive` (D-331)"
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(solved(teamOf("Ala"))));
    const circles = all(page.root, ".region-circle:not(.padlock)");
    assert.deepEqual(
      circles.map((circle) => circle.getAttribute("href")),
      [
        "#/mapy/forestEdge",
        "#/mapy/forest",
        "#/mapy/forestDeep",
        "#/mapy/wasteland",
      ],
    );
    assert.deepEqual(
      circles.map((circle) =>
        circle.querySelector(".region-disc").getAttribute("aria-label"),
      ),
      ["Rozwiązana", "Rozwiązana", "Czeka", "Czeka"],
      "a solved map has its circle read as solved and an open map as waiting",
    );
    await inAct(() =>
      screen.update(propsOf(solved(teamOf("Ala")), "forestDeep")),
    );
    assert.equal(
      page.root.querySelector(".maps-catalog"),
      null,
      "the catalog and the page never stand side by side",
    );
    assert.equal(page.root.querySelector(".region-strips"), null);
    const back = page.root.querySelector(".maps-back");
    assert.equal(back.tagName, "A");
    assert.equal(back.textContent, "← Mapy");
    assert.equal(back.getAttribute("href"), "#/mapy");
    assert.ok(page.root.querySelector(".maps-card"), "the card of the map");
    assert.ok(
      back.compareDocumentPosition(page.root.querySelector(".maps-card")) &
        page.window.Node.DOCUMENT_POSITION_FOLLOWING,
      "the link stands above the card",
    );
    assert.equal(
      page.root.textContent.includes("Wybierz mapę z listy"),
      false,
      "with a map named the sentence to pick is gone",
    );
  });
});

// A map off the list is no map the screen draws a card for, since sending to it is refused (D-149): its
// address draws no page, and the catalog stands where it would have.
test("a map named whose opener is unsolved draws no card", async () => {
  // decision: D-397 "A new game opens the map Skraj lasu, and solving it opens Las"
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name, and under it its opening condition in `text-label`, „? · po: {mapa}”, which names the opening map where that map is open, and „?” alone where it is not opened either; the padlock opens no page, an address that names the map draws none"
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(teamOf("Ala"), "forestDeep"));
    assert.equal(page.root.querySelector(".maps-card"), null);
    assert.equal(page.root.querySelector(".maps-back"), null);
    assert.ok(page.root.querySelector(".maps-catalog"), "the catalog stands");
    assert.equal(page.root.textContent.includes("Wybierz mapę z listy"), false);
    await inAct(() => screen.update(propsOf(newTeamOf("Ala"), "forest")));
    assert.equal(page.root.querySelector(".maps-card"), null);
    assert.ok(page.root.querySelector(".maps-catalog"));
  });
});

// D-325: the tab and the text live while the screen stands, under both of its addresses, and a screen
// entered anew opens on „Krainy” with no text. Catches a tab or a text kept by the catalog alone, which
// goes when the page of a map takes its place, and state that outlives the screen.
test("the tab picked and the text typed live while the screen stands, under both addresses, and a screen built anew opens on „Krainy” with no text", async () => {
  // decision: D-325 "The tab picked and the text typed live while the screen Mapy stands, under either of its addresses, and the screen opens on „Krainy” with no text typed."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(state));
    const tabs = () =>
      all(page.root, ".maps-catalog-tabs button").map((button) =>
        button.getAttribute("aria-pressed"),
      );
    assert.deepEqual(
      tabs(),
      ["true", "false", "false"],
      "it opens on „Krainy”",
    );
    await press(
      all(page.root, ".maps-catalog-tabs button").find((button) =>
        button.textContent.startsWith("Postęp"),
      ),
    );
    await typeInto(page.root.querySelector(".input-field input"), "las");
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.equal(page.root.querySelector(".maps-catalog"), null);
    await inAct(() => screen.update(propsOf(state, "forest", NOW + HOUR)));
    await inAct(() => screen.update(propsOf(state)));
    assert.deepEqual(
      tabs(),
      ["false", "false", "true"],
      "„Postęp” stands again",
    );
    assert.equal(
      page.root.querySelector(".input-field input").value,
      "las",
      "so does the text typed",
    );
    await inAct(() => screen.dispose());
    await mount(page, propsOf(state));
    assert.deepEqual(
      tabs(),
      ["true", "false", "false"],
      "a new screen: „Krainy”",
    );
    assert.equal(page.root.querySelector(".input-field input").value, "");
  });
});

// --- the card ------------------------------------------------------------------------------

/** The rows of a table of the card as [label, value], the value with its note. */
const tableRows = (root) =>
  all(root, ".maps-card-row").map((row) => [
    text(row, ".maps-card-label"),
    text(row, ".maps-card-value"),
  ]);
/** The rows of „Leży tu” or „Czyha” as [head, detail]. */
const entries = (root) =>
  all(root, ".maps-card-entry").map((entry) => [
    text(entry, ".maps-card-entry-head"),
    texts(entry, ".maps-card-entry-text > p").slice(1).join(" | "),
  ]);
/** The names of the parts of each of the two columns of the card. */
const columns = (root) =>
  all(root, ".maps-card-column").map((column) =>
    texts(column, ".maps-card-part-name"),
  );

// D-327: the card of Skraj lasu, the map a new game opens on, with sticks and berries alone: the name
// with the tag „otwarta”, no opener, no button, the one short sentence of the demand, the
// tables „Żąda” and „Teren” on the left, „Żąda” closing with the whole sentence of the condition, and
// „Leży tu” alone on the right.
test("the card of Skraj lasu holds its heading with „otwarta” and no button, the short sentence of the demand, the tables „Żąda” with the condition and „Teren”, and its sticks and berries alone", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  // decision: D-327 "The card of a map follows the card of the predecessor game"
  // decision: D-327 "It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only"
  // decision: D-327 "The heading holds no button."
  // decision: D-328 "The card of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it"
  // decision: D-133 "The card of each open map shows the sentence of its solving condition from the map's data"
  await withPage(async (page) => {
    await mount(page, propsOf(newTeamOf("Ala"), "forestEdge"));
    assert.equal(text(page.root, ".maps-card-name"), "Skraj lasu");
    assert.equal(text(page.root, ".maps-card-state"), "otwarta");
    assert.equal(
      page.root.querySelector(".maps-card-state").classList.contains("solved"),
      false,
    );
    assert.equal(page.root.querySelector(".maps-card-opened-by"), null);
    assert.deepEqual(
      texts(page.root, ".maps-card button"),
      [],
      "no button stands on the card, at its top neither",
    );
    assert.equal(
      text(page.root, ".maps-card-goal"),
      "Osiem godzin bez jednej zmiany programu.",
      "the short sentence of the map's data under the heading",
    );
    assert.deepEqual(columns(page.root), [["Żąda", "Teren"], ["Leży tu"]]);
    assert.deepEqual(tableRows(part(page.root, "Żąda")), [["passa", "8 h"]]);
    assert.equal(
      text(part(page.root, "Żąda"), ".maps-card-condition"),
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
      "the whole sentence of the condition from the data closes „Żąda”",
    );
    assert.deepEqual(tableRows(part(page.root, "Teren")), [
      ["siatka", "4 × 4"],
      ["wejście", "stałe"],
      ["krok", "5 min"],
      ["bez ognia", "83 min — otoczenie 25 °C"],
    ]);
    assert.deepEqual(entries(part(page.root, "Leży tu")), [
      ["patyk", "≈ 16 z 16 kafelków · po 12 · +1 co 30 min"],
      ["jagoda", "≈ 16 z 16 kafelków · po 8 · +1 co 40 min"],
    ]);
  });
});

// D-327: the card of Las, an unsolved Las with neither „Czyha” nor „Odbiera”, which Skraj lasu opens.
test("the card of Las holds its heading, what it asks, its terrain and what lies there, and no part Las lacks", async () => {
  // decision: D-43 "None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — in the badge over the mage's head, on the plaque of the icon flying to the mage and in the drawing of the map — from `text-strong`"
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  // decision: D-327 "The card of a map follows the card of the predecessor game"
  // decision: D-327 "It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only"
  // decision: D-328 "The card of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it"
  // decision: D-133 "The card of each open map shows the sentence of its solving condition from the map's data"
  await withPage(async (page) => {
    await mount(page, propsOf(teamOf("Ala"), "forest"));
    assert.equal(text(page.root, ".maps-card-name"), "Las");
    assert.equal(text(page.root, ".maps-card-state"), "otwarta");
    assert.equal(
      text(page.root, ".maps-card-opened-by"),
      "odsłania ją Skraj lasu",
    );
    assert.deepEqual(columns(page.root), [["Żąda", "Teren"], ["Leży tu"]]);
    assert.equal(
      text(page.root, ".maps-card-goal"),
      "Osiem godzin bez jednej zmiany programu.",
    );
    assert.equal(
      text(part(page.root, "Żąda"), ".maps-card-condition"),
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    );
    assert.deepEqual(tableRows(part(page.root, "Teren")), [
      ["siatka", "4 × 4"],
      ["wejście", "stałe"],
      ["krok", "5 min"],
      ["bez ognia", "83 min — otoczenie 25 °C"],
    ]);
    const lying = part(page.root, "Leży tu");
    assert.deepEqual(entries(lying), [
      ["patyk", "≈ 11 z 16 kafelków · po 12 · +1 co 30 min"],
      ["jagoda", "≈ 8 z 16 kafelków · po 8 · +1 co 40 min"],
      ["mech", "≈ 6 z 16 kafelków · po 6 · +1 co 60 min"],
      ["włókno", "≈ 6 z 16 kafelków · po 6 · +1 co 60 min"],
    ]);
    // Each resource has the icon its data names, drawn as the mask of the file at the icons'
    // address, in the colour of the text beside it, and as no picture of the file.
    assert.deepEqual(
      all(lying, ".icon-mask").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      [
        'url("/icons/wood-stick.svg")',
        'url("/icons/berry-bush.svg")',
        'url("/icons/fern.svg")',
        'url("/icons/flax.svg")',
      ],
    );
    assert.equal(lying.querySelector("img"), null, "no icon is a picture");
  });
});

// D-327, D-328: a solved Las shows the tag „rozwiązana”, and Las — głębiej shows its opener, the attacks
// to beat with the wolf's icon, the wolf and the one total number, to a player whose Understanding holds
// no wolf.
test("the card of Las — głębiej names its opener, asks for the attacks to beat, shows the wolf and the mean gap, and the Understanding stays as it was", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  // decision: D-327 "The card of a map follows the card of the predecessor game"
  // decision: D-327 "It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only"
  // decision: D-328 "The card of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it"
  // decision: D-134 "From the first completion of a map by any of the player's characters, the list and the card on the screen Mapy show that map as „rozwiązana”"
  // decision: D-149 "In „Co daje” and „Postęp” such a map has no name and no row, „Postęp” showing an empty place with no name for it, and it counts in the counter of its region (D-325); from the opening map's first completion it stands with its circle and its page for every character"
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const understanding = JSON.stringify(state.understanding);
    const { screen } = await mount(page, propsOf(state, "forest"));
    assert.equal(text(page.root, ".maps-card-state"), "rozwiązana");
    assert.equal(
      page.root.querySelector(".maps-card-state").classList.contains("solved"),
      true,
      "the tag of a solved map stands in its role",
    );
    // The name, the tag and the opener stand in the heading in that order, as the old Loop has them.
    const heading = page.root.querySelector(".maps-card-heading");
    assert.deepEqual(
      [
        ...heading.querySelectorAll(
          ".maps-card-name, .maps-card-state, .maps-card-sep, .maps-card-opened-by",
        ),
      ].map((part) => part.className),
      [
        "maps-card-name",
        "maps-card-state solved",
        "maps-card-sep",
        "maps-card-opened-by",
      ],
    );
    // The tag, the separator and the opener are one item of the heading, so that a narrow heading
    // breaks its line before them as a whole and leaves no separator at the end of a line.
    assert.equal(
      heading.querySelector(".maps-card-state").parentElement,
      heading.querySelector(".maps-card-opened-by").parentElement,
    );
    assert.notEqual(
      heading.querySelector(".maps-card-state").parentElement,
      heading,
    );
    assert.equal(text(page.root, ".maps-card-name"), "Las");
    assert.equal(
      text(page.root, ".maps-card-opened-by"),
      "odsłania ją Skraj lasu",
    );
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.equal(text(page.root, ".maps-card-name"), "Las — głębiej");
    assert.equal(text(page.root, ".maps-card-state"), "otwarta");
    assert.equal(
      text(page.root, ".maps-card-goal"),
      "Dziewięć godzin bez zmiany programu i dwa pokonane wilki.",
    );
    assert.equal(text(page.root, ".maps-card-opened-by"), "odsłania ją Las");
    assert.deepEqual(columns(page.root), [
      ["Żąda", "Teren"],
      ["Czyha", "Leży tu"],
    ]);
    const asks = part(page.root, "Żąda");
    assert.deepEqual(tableRows(asks), [
      ["passa", "9 h"],
      ["do pokonania", "2"],
    ]);
    assert.deepEqual(
      all(asks, ".icon-mask").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      ['url("/icons/wolf-head.svg")'],
      "the attacks to beat stand with the icon of the creature that attacks",
    );
    assert.deepEqual(tableRows(part(page.root, "Teren")), [
      ["siatka", "5 × 5"],
      ["wejście", "losowe"],
      ["krok", "5 min"],
      ["bez ognia", "33 min — otoczenie 7 °C"],
    ]);
    assert.deepEqual(entries(part(page.root, "Leży tu"))[0], [
      "patyk",
      "≈ 18 z 25 kafelków · po 12 · +1 co 30 min",
    ]);
    const lurking = part(page.root, "Czyha");
    assert.deepEqual(entries(lurking), [
      [
        "wilk · 24 zdrowia · cios 7",
        "1 % szansy na minutę, 180 min spokoju od wejścia i po każdej walce — średnio co ≈ 280 min",
      ],
    ]);
    // The creature stands with the icon its data names, drawn as a mask like a resource's icon.
    assert.deepEqual(
      all(lurking, ".icon-mask").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      ['url("/icons/wolf-head.svg")'],
    );
    assert.equal(lurking.querySelector("img"), null, "no icon is a picture");
    assert.equal(
      JSON.stringify(state.understanding),
      understanding,
      "drawing the card writes nothing into the Understanding",
    );
  });
});

// D-327, D-43: the heading of a card holds the small icon of each creature that attacks on the map,
// between the name and the tag of its state, drawn as the mask of the creature's file in the colour of
// the name beside it, `text-strong`; a map without an attacker has none there. Catches an icon left
// out of the heading, one drawn after the tag, one drawn as a picture or in a colour of its own, and
// an icon given to a map that has no attacker.
test("the heading of the card of Las — głębiej holds the wolf's icon between the name and the tag in the colour of the name, and the headings of Skraj lasu and of Las hold none", async () => {
  // decision: D-327 "Beside the name and the tag of its state the heading holds the small icon of each creature that attacks on the map, and a map without an attacker has none there"
  // decision: D-43 "None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — in the badge over the mage's head, on the plaque of the icon flying to the mage and in the drawing of the map — from `text-strong`"
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const state = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(state, "forestDeep"));
    const heading = page.root.querySelector(".maps-card-heading");
    assert.deepEqual(
      [
        ...heading.querySelectorAll(
          ".maps-card-name, .icon-mask, .maps-card-state, .maps-card-sep, .maps-card-opened-by",
        ),
      ].map((part) =>
        part.classList.contains("icon-mask")
          ? `icon ${part.style.getPropertyValue("--icon")}`
          : part.className,
      ),
      [
        "maps-card-name",
        'icon url("/icons/wolf-head.svg")',
        "maps-card-state",
        "maps-card-sep",
        "maps-card-opened-by",
      ],
      "the name, the wolf's icon, the tag, the opener",
    );
    const icon = heading.querySelector(".icon-mask");
    assert.equal(
      icon.getAttribute("aria-hidden"),
      "true",
      "a mark, not a word",
    );
    assert.equal(heading.querySelector("img"), null, "no icon is a picture");
    assert.equal(
      page.window.getComputedStyle(icon).color,
      page.window.getComputedStyle(heading.querySelector(".maps-card-name"))
        .color,
      "the icon stands in the colour of the name beside it",
    );
    assert.equal(
      page.window.getComputedStyle(icon).color,
      "var(--text-strong)",
    );
    for (const mapId of ["forest", "forestEdge"]) {
      await inAct(() => screen.update(propsOf(state, mapId)));
      assert.equal(
        page.root.querySelector(".maps-card-heading .icon-mask"),
        null,
        `${mapId} has no attacker, so its heading holds no icon`,
      );
    }
  });
});

// D-327: where the solving condition asks pieces of an item in the backpack, „Żąda” holds, after its table
// and before the sentence of the condition, a row „{n} × {przedmiot} w plecaku” with the item's icon and
// under it the sentence of the same minute; the count, the item's name and its icon come from the data.
// Zbocze asks 10 stones, Las — głębiej asks none. Catches a card that drops the row, one that draws the
// count with no item, no icon or no sentence under it, one that draws the row at another place of „Żąda”,
// and a row on the card of a map that asks no pieces.
test("the card of Zbocze draws „10 × kamień w plecaku” with the stone's icon and under it the sentence of the minute of the streak, and the card of Las — głębiej draws neither", async () => {
  // decision: D-327 "„Żąda” holds the streak in hours, or in minutes where it is not a whole number of hours, the attacks to beat with the icon of the attacking creature, and a row „{n} × {przedmiot} w plecaku” with the item's icon over „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”, and under them the sentence of the solving condition (D-133)"
  // decision: D-327 "The card of a map follows the card of the predecessor game, loop, with its numbers taken from the map's data, and a part the map lacks stands nowhere"
  const { item, count } = MAPS.slope.solving.backpackItem;
  const words = `${count} × ${ITEMS[item].name} w plecaku`;
  const icon = `url("/icons/${ITEMS[item].icon}.svg")`;
  const sentence =
    "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz";
  const state = {
    ...teamOf("Ala"),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  };
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(state, "slope"));
    assert.equal(text(page.root, ".maps-card-name"), "Zbocze");
    const asks = part(page.root, "Żąda");
    assert.deepEqual(
      kinds(asks),
      [
        "maps-card-part-name",
        "maps-card-table",
        "maps-card-lines",
        "maps-card-condition",
      ],
      "the row stands after the table and before the sentence of the condition",
    );
    assert.deepEqual(tableRows(asks), [["passa", "8 h"]]);
    assert.deepEqual(entries(asks), [[words, sentence]]);
    const hold = asks.querySelector(".maps-card-hold");
    assert.deepEqual(
      all(hold, ".icon-mask").map((mark) =>
        mark.style.getPropertyValue("--icon"),
      ),
      [icon],
      "the row stands with the item's icon, drawn as a mask",
    );
    assert.equal(hold.querySelector("img"), null, "the icon is no picture");
    assert.deepEqual(
      [...hold.querySelector(".maps-card-entry-text").children].map((line) => [
        line.className,
        line.textContent,
      ]),
      [
        ["maps-card-entry-head", words],
        ["maps-card-detail", sentence],
      ],
      "the sentence stands under the words of the row",
    );
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.equal(text(page.root, ".maps-card-name"), "Las — głębiej");
    const deep = part(page.root, "Żąda");
    assert.deepEqual(kinds(deep), [
      "maps-card-part-name",
      "maps-card-table",
      "maps-card-condition",
    ]);
    assert.equal(page.root.querySelector(".maps-card-hold"), null);
    assert.equal(
      deep.querySelector(".maps-card-lines"),
      null,
      "no row of pieces stands on a card of a map that asks none",
    );
    assert.ok(
      !page.root.querySelector(".maps-card").textContent.includes(sentence),
      "nor the sentence of the minute",
    );
  });
});

/**
 * The browser's watch of what lies in the window (IntersectionObserver), which jsdom lacks, put on
 * `window`: each watch made is kept with its callback and its targets, `targets()` gives the targets of the
 * watches not ended, and `tell(inWindow)` hands each such watch the entry of each of its targets, as the
 * browser does when a target leaves the window or comes into it.
 */
function watchOfWindow(window) {
  const made = [];
  window.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
      this.targets = [];
      this.ended = false;
      made.push(this);
    }
    observe(target) {
      this.targets.push(target);
    }
    disconnect() {
      this.ended = true;
    }
  };
  const live = () => made.filter((watch) => !watch.ended);
  return {
    targets: () => live().flatMap((watch) => watch.targets),
    tell: (isIntersecting) =>
      inAct(() => {
        for (const watch of live())
          watch.callback(
            watch.targets.map((target) => ({ target, isIntersecting })),
            watch,
          );
      }),
  };
}

const CHOOSE = "Wejdź — wybierz postać";
const chooseButtons = (root) =>
  all(root, "button").filter((button) => button.textContent === CHOOSE);

// D-327: „Wejdź — wybierz postać” stands only while the section „Kto idzie” lies wholly out of the window,
// so it never stands where its click moves nothing. Catches a button that stands while the section is in
// sight, one that stays after the section comes back, one that watches another element than the section,
// a click that neither brings the heading to the top nor gives it the focus, and a heading that stands in
// the keyboard's order.
test("„Wejdź — wybierz postać” stands in a bar pinned at the bottom only while no part of „Kto idzie” lies in the window, and its click brings the heading of „Kto idzie” to the top and gives it the focus", async () => {
  // decision: D-327 "„Wejdź — wybierz postać” stands in a bar pinned at the bottom of the screen, in every layout and every window, only while no part of the section „Kto idzie” lies in the window; its click or tap brings the heading of „Kto idzie” into sight and gives it the focus, and the bar comes and goes without moving anything of the screen"
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const watch = watchOfWindow(page.window);
    const scrolled = [];
    page.window.Element.prototype.scrollIntoView = function scroll(options) {
      scrolled.push([this.className, options]);
    };
    await mount(page, propsOf(teamOf("Ala", "Ola"), "forest"));
    const heading = page.root.querySelector(".maps-who-heading");
    assert.equal(heading.getAttribute("tabindex"), "-1");
    const targets = watch.targets();
    assert.equal(targets.length, 1);
    assert.equal(
      targets[0] === page.root.querySelector(".maps-who"),
      true,
      "the watch reads the section „Kto idzie”, its heading and its characters",
    );
    assert.deepEqual(
      chooseButtons(page.root),
      [],
      "no bar before the window tells anything",
    );
    await watch.tell(false);
    const [choose] = chooseButtons(page.root);
    assert.ok(
      choose,
      "the bar stands while the section lies out of the window",
    );
    assert.equal(choose.className, "button", "the plain shared button");
    const bar = choose.closest(".maps-choose-bar");
    assert.equal(page.window.getComputedStyle(bar).position, "fixed");
    assert.equal(page.window.getComputedStyle(bar).bottom, "0px");
    await press(choose);
    assert.deepEqual(scrolled, [
      ["maps-who-heading section-heading", { block: "start" }],
    ]);
    assert.equal(page.document.activeElement, heading);
    await watch.tell(true);
    assert.deepEqual(
      chooseButtons(page.root),
      [],
      "the bar is gone while any part of the section lies in the window",
    );
  });
});

// The styleguide rule "Focus does not fall to the page": the bar leaves the moment „Kto idzie” comes into the
// window, by a scroll of the wheel or a finger too. Catches a bar that takes the focus of its button away with
// it, and a focus given back with a scroll that moves the screen under the player's scroll.
test("where „Kto idzie” comes into the window while the bar's button holds the focus, the focus goes to the heading of „Kto idzie”, with no scroll", async () => {
  // decision: D-327 "„Wejdź — wybierz postać” stands in a bar pinned at the bottom of the screen, in every layout and every window, only while no part of the section „Kto idzie” lies in the window"
  await withPage(async (page) => {
    const watch = watchOfWindow(page.window);
    const scrolled = [];
    page.window.Element.prototype.scrollIntoView = function scroll(options) {
      scrolled.push(options);
    };
    await mount(page, propsOf(teamOf("Ala"), "forest"));
    await watch.tell(false);
    const [choose] = chooseButtons(page.root);
    choose.focus();
    assert.equal(
      page.document.activeElement,
      choose,
      "precondition: the button holds the focus",
    );
    await watch.tell(true);
    assert.deepEqual(
      chooseButtons(page.root),
      [],
      "precondition: the bar left",
    );
    assert.equal(
      page.document.activeElement,
      page.root.querySelector(".maps-who-heading"),
    );
    assert.deepEqual(scrolled, [], "nothing scrolled");
  });
});

// D-327: the bar's coming and going moves nothing of the screen. Catches a bar drawn in the flow of the
// screen, which pushes what stands under it, and a place for it that stands only while the bar does.
test("the bar of „Wejdź — wybierz postać” comes and goes in a place at the end of the screen that stands either way, and no other part of the screen changes", async () => {
  // decision: D-327 "„Wejdź — wybierz postać” stands in a bar pinned at the bottom of the screen, in every layout and every window, only while no part of the section „Kto idzie” lies in the window; its click or tap brings the heading of „Kto idzie” into sight and gives it the focus, and the bar comes and goes without moving anything of the screen"
  await withPage(async (page) => {
    const watch = watchOfWindow(page.window);
    await mount(page, propsOf(teamOf("Ala"), "forest"));
    const screen = page.root.querySelector(".maps-screen");
    const outsideTheDock = () =>
      all(screen, "*")
        .filter((element) => element.closest(".maps-choose-dock") === null)
        // The attribute, since `className` of a drawing, such as the chevron of the collapser, is no text.
        .map((element) => element.getAttribute("class"));
    const before = outsideTheDock();
    assert.equal(screen.lastElementChild.className, "maps-choose-dock");
    await watch.tell(false);
    assert.equal(screen.lastElementChild.className, "maps-choose-dock");
    assert.ok(
      screen.lastElementChild.querySelector(".maps-choose-bar"),
      "precondition: the bar stands, in its place",
    );
    assert.deepEqual(outsideTheDock(), before);
    await watch.tell(true);
    assert.equal(screen.lastElementChild.className, "maps-choose-dock");
    assert.deepEqual(outsideTheDock(), before);
  });
});

// D-327: the parts that no map of the data reaches today still stand in their roles when a map
// reaches them. The case changes the data of the two maps for its length and restores them.
test("a step other than the usual one, a resource that does not renew and the entry and exit caps stand in their roles", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  // decision: D-327 "The card of a map follows the card of the predecessor game"
  // decision: D-328 "The card of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it"
  const copies = Object.entries(MAPS).map(([id, map]) => [
    id,
    structuredClone(map),
  ]);
  try {
    MAPS.forestDeep.stepMinutes = 10;
    delete MAPS.forest.resources[0].renewMinutes;
    MAPS.forest.carryIn = 5;
    MAPS.forest.carryOut = 3;
    await withPage(async (page) => {
      const { screen } = await mount(
        page,
        propsOf(solved(teamOf("Ala")), "forest"),
      );
      const [sticks, berries] = all(
        part(page.root, "Leży tu"),
        ".maps-card-entry",
      );
      assert.equal(
        text(sticks, ".maps-card-detail"),
        "≈ 11 z 16 kafelków · po 12 · nie odnawia się",
      );
      assert.equal(
        sticks.querySelector(".maps-card-warning").textContent,
        "nie odnawia się",
        "the words that say it does not renew stand in the element of the role warning",
      );
      assert.equal(
        berries.querySelector(".maps-card-warning"),
        null,
        "a resource that renews has no such element",
      );
      assert.deepEqual(
        texts(part(page.root, "Odbiera"), ".maps-card-warning"),
        ["wnosisz najwyżej 5", "wynosisz najwyżej 3"],
      );
      await inAct(() =>
        screen.update(propsOf(solved(teamOf("Ala")), "forestDeep")),
      );
      const step = all(part(page.root, "Teren"), ".maps-card-row")[2];
      assert.equal(
        text(step, ".maps-card-value"),
        "10 min — drożej niż zwykle",
      );
      assert.equal(
        step.querySelector(".maps-card-note").textContent,
        " — drożej niż zwykle",
      );
      assert.equal(
        part(page.root, "Odbiera"),
        undefined,
        "a map with no cap has no part „Odbiera”",
      );
    });
  } finally {
    for (const [id, copy] of copies) {
      for (const key of Object.keys(MAPS[id])) delete MAPS[id][key];
      Object.assign(MAPS[id], copy);
    }
  }
});

// --- headings and cards ----------------------------------------------------------------------

/**
 * Puts the game's stylesheets in the page and gives a reader of the last value their plain rules
 * declare for an element as the first of `properties` a rule holds, or null: jsdom drops a
 * declaration that holds `var()` in a shorthand from its computed style. Blocks of `@media` are
 * left out, as jsdom leaves them out.
 */
function styledBy({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  return (element, ...properties) => {
    let last = null;
    for (const rule of document.styleSheets[0].cssRules) {
      if (
        rule.selectorText === undefined ||
        !element.matches(rule.selectorText)
      )
        continue;
      const value = properties
        .map((property) => rule.style.getPropertyValue(property))
        .find((each) => each !== "");
      if (value !== undefined) last = value;
    }
    return last;
  };
}

// Catches a catalog drawn in a card or in two columns, an area of the page of a map that is no card, a part of
// the card of a map or „Kto idzie” left in the grey of labels, with no belt or not in the size of a section's
// heading, a card inside a card, and the name of the map, a title, drawn as the heading of a section.
test("the catalog is no card and stands in one column, the page of a map is one card in the screen's stack of cards, and the names of the parts of the map card and „Kto idzie” are section headings with no card of their own, the name of the map a title", async () => {
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading"
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    const declared = styledBy(page);
    const catalog = await mount(page, propsOf(solved(teamOf("Ala"))));
    assert.deepEqual(
      all(page.root, ".card").map((card) => card.className),
      [],
      "the catalog stands on the page, in no card",
    );
    assert.equal(
      declared(
        page.root.querySelector(".maps-screen"),
        "grid-template-columns",
      ),
      "minmax(0, 1fr)",
      "one column: no area beside another",
    );
    await inAct(() => catalog.screen.dispose());
    await mount(page, propsOf(solved(teamOf("Ala")), "forestDeep"));
    const screen = page.root.querySelector(".maps-screen");
    assert.match(declared(screen, "gap"), /var\(--space-l\)/);
    const cards = all(page.root, ".card");
    assert.deepEqual(
      cards.map((card) => card.className),
      ["screen-area card maps-card-area"],
    );
    for (const card of cards) {
      assert.equal(
        declared(card, "border"),
        "var(--frame-width) solid var(--divider)",
      );
      assert.equal(declared(card, "border-radius"), "var(--radius-card)");
      assert.match(declared(card, "padding"), /var\(--card-padding\)/);
    }
    const headings = all(page.root, ".maps-card-part-name, .maps-who-heading");
    assert.deepEqual(
      headings.map((heading) => heading.textContent),
      ["Żąda", "Teren", "Czyha", "Leży tu", "Kto idzie"],
    );
    for (const heading of headings) {
      assert.equal(heading.classList.contains("section-heading"), true);
      assert.equal(declared(heading, "color"), "var(--text-strong)");
      assert.equal(declared(heading, "font-size"), "var(--font-size-section)");
      assert.equal(
        declared(heading, "border-left", "border"),
        "var(--section-belt-width) solid var(--accent)",
      );
    }
    const name = page.root.querySelector(".maps-card-name");
    assert.equal(
      declared(name, "font-size"),
      "var(--font-size-map-card-title)",
    );
    assert.equal(declared(name, "border-left", "border"), null, "no belt");
  });
});

// --- „Kto idzie” -----------------------------------------------------------------------------

// D-329: the sentence of an empty team stands under the heading.
test("a team with no character reads the sentence under the heading of „Kto idzie”", async () => {
  // decision: D-329 "A team with no character has in the section the sentence"
  // decision: D-51 "A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map"
  await withPage(async (page) => {
    await mount(page, propsOf(withEdgeSolved(newGame()), "forest"));
    assert.equal(text(page.root, ".maps-who-heading"), "Kto idzie");
    assert.equal(
      text(page.root, ".maps-who-empty"),
      "Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.",
    );
    assert.deepEqual(members(page.root), []);
  });
});

// D-489, D-490: what the card says of the practice of the map and where „Puść w pętlę” stands go by
// the maps each character completed itself, not by what the account solved.
test("each character reads whether its completion of the map would still pay practice, in text-secondary, and „Puść w pętlę” stands only at a character that completed the map", async () => {
  // decision: D-489 "The card of a map shows at each character whether its completion would still pay practice."
  // decision: D-490 "„Puść w pętlę” stands in the section „Kto idzie” of the card of a map only at such a character."
  // decision: D-329 "On the card of every open map, at each character, whether it has completed the map or not, the line of the practice of the map stands in `text-secondary` right above „Wejdź”"
  const PAYS = "Za pierwsze rozwiązanie tej mapy dostanie wprawę.";
  const PAID = "Tę mapę już rozwiązała: przejście nie da jej wprawy.";
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const unsolved = teamOf("Ala", "Bob");
    const { screen } = await mount(page, propsOf(unsolved, "forest"));
    const notes = () => texts(page.root, ".maps-who-practice");
    const loops = () =>
      ["Ala", "Bob"].map(
        (name) =>
          buttonLabelled(page.root, `Puść w pętlę: ${name}, mapa Las`) !==
          undefined,
      );
    assert.deepEqual(notes(), [PAYS, PAYS], "a map no character completed");
    assert.deepEqual(loops(), [false, false]);

    // Ala has completed Las, which solves it for the account; Bob has not.
    const byAla = {
      ...unsolved,
      solvedMaps: ["forestEdge", "forest"],
      team: {
        ...unsolved.team,
        characters: unsolved.team.characters.map((character) =>
          character.id === 1
            ? { ...character, completedMaps: ["forest"] }
            : character,
        ),
      },
    };
    await inAct(() => screen.update(propsOf(byAla, "forest")));
    assert.deepEqual(notes(), [PAID, PAYS]);
    assert.deepEqual(loops(), [true, false]);
    for (const line of all(page.root, ".maps-who-practice"))
      assert.equal(
        page.window.getComputedStyle(line).color,
        "var(--text-secondary)",
      );
  });
});

// D-54, D-329, D-217, D-170: the characters stand in the order of their creation, and each one's
// lines stand from the top in the order D-329 gives.
test("the characters stand in the order of their creation, each with its lines from the top", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  // decision: D-170 "The player picks the program a character enters a map with on the select list beside the label „Program:”, whose options are the names of the player's programs, at that character in the section „Kto idzie” of the card of a map"
  // decision: D-180 "The card of a map shows what of the plan enters"
  // decision: D-54 "The characters of the team stand on its list in the order they were created"
  // decision: D-217 "A character in the section „Kto idzie” of the card of a map shows, from its creation, „Wskrzeszenie drużyny: użycia {u} z {c}” in `text-secondary` while the stock of uses is full, „Wskrzeszenie drużyny: użycia {u} z {c}, następne za {g} godz. {m} min czasu realnego” in `text-secondary` while the stock is not full and a use is left, and „Wskrzeszenie drużyny: użycia 0 z {c}, następne za {g} godz. {m} min czasu realnego — śmierć zabierze wprawę i wykupione stopnie” in `danger` at zero uses, the count {c} coming from the balance data and the time reading „następne za {m} min czasu realnego” below one hour"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands beside „Wejdź” at a character in the section „Kto idzie” of the card of a map where that character may run one (D-490), and takes the program of that character's list „Program:”, which its click first judges anew (D-439)."
  await withPage(async (page) => {
    const state = solved(
      withChest(
        withPlan(teamOf("Ala", "Bob"), {
          take: [
            { item: "stick", count: 6 },
            { item: "berry", count: 4 },
          ],
          bring: [{ item: "stick", count: 1 }],
        }),
        { stick: 10, berry: 10 },
      ),
    );
    await mount(page, propsOf(state, "forest"));
    assert.deepEqual(texts(page.root, ".maps-who-name"), ["Ala", "Bob"]);
    assert.deepEqual(
      all(page.root, ".maps-who-name").map((link) => link.getAttribute("href")),
      ["#/postac/1", "#/postac/2"],
    );
    const [ala] = members(page.root);
    assert.deepEqual(kinds(ala), [
      "maps-who-name",
      "maps-who-resurrection",
      "maps-who-program",
      "maps-who-enters",
      "maps-who-practice",
      "maps-who-actions",
    ]);
    assert.equal(
      text(ala, ".maps-who-resurrection"),
      "Wskrzeszenie drużyny: użycia 3 z 3",
    );
    assert.equal(
      ala.querySelector(".maps-who-resurrection").classList.contains("danger"),
      false,
    );
    assert.equal(text(ala, ".maps-who-program-label"), "Program:");
    assert.equal(text(ala, ".maps-who-enters"), "Wejdzie: patyk 6, jagoda 4");
    // The button of a judging stands in the row of the buttons, between „Wejdź” and „Puść w pętlę”
    // (D-329); the case held the two sending buttons alone before it.
    assert.deepEqual(kinds(ala.querySelector(".maps-who-actions")), [
      "maps-who-enter",
      "maps-who-judge",
      "maps-who-loop-start",
    ]);
  });
});

// D-217, D-190: the team's resurrection at zero uses reads the time to the next use in danger at every
// character, and once a use returns it reads the uses left in text-secondary with the next return.
test("a resurrection at zero uses reads the time to the next use in danger at each character, and a returned use turns it to text-secondary", async () => {
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  // decision: D-217 "A character in the section „Kto idzie” of the card of a map shows, from its creation, „Wskrzeszenie drużyny: użycia {u} z {c}” in `text-secondary` while the stock of uses is full, „Wskrzeszenie drużyny: użycia {u} z {c}, następne za {g} godz. {m} min czasu realnego” in `text-secondary` while the stock is not full and a use is left, and „Wskrzeszenie drużyny: użycia 0 z {c}, następne za {g} godz. {m} min czasu realnego — śmierć zabierze wprawę i wykupione stopnie” in `danger` at zero uses, the count {c} coming from the balance data and the time reading „następne za {m} min czasu realnego” below one hour"
  await withPage(async (page) => {
    // All three uses spent; the first returns in 8 hours, each next one 4 hours after the one before.
    const state = withUses(teamOf("Ala", "Bob"), 3, NOW + 8 * HOUR);
    const { screen } = await mount(page, propsOf(state, "forest"));
    const lines = () => all(page.root, ".maps-who-resurrection");
    assert.equal(
      lines()[0].textContent,
      `Wskrzeszenie drużyny: użycia 0 z 3, następne za 8 godz. 0 min czasu realnego${WARNING}`,
    );
    assert.ok(lines()[0].classList.contains("danger"));
    assert.equal(lines()[1].textContent, lines()[0].textContent);
    assert.ok(lines()[1].classList.contains("danger"));
    // At 9 hours one use has returned, so the next returns 12 hours from the start: 3 hours on.
    await inAct(() => screen.update(propsOf(state, "forest", NOW + 9 * HOUR)));
    for (const line of lines()) {
      assert.equal(
        line.textContent,
        "Wskrzeszenie drużyny: użycia 1 z 3, następne za 3 godz. 0 min czasu realnego",
      );
      assert.equal(line.classList.contains("danger"), false);
    }
  });
});

// D-170: the list shows the program of the row, in the list's order, and a change hands the page
// the character and the program picked.
test("the list „Program:” shows the program of the row in the order of the player's list and a change hands the page the pick", async () => {
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  // decision: D-170 "The player picks the program a character enters a map with on the select list beside the label „Program:”, whose options are the names of the player's programs, at that character in the section „Kto idzie” of the card of a map"
  // decision: D-170 "The list shows the first program still on the player's list of these: the program picked for that character before it is sent, which stays with the character until it is sent; the program that character used last, the program it was switched to during a map run included; the program with which any character last entered a map; the first program of the player's list"
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [first, second] = state.programs;
    // Bob's row shows the second program because it was picked for him.
    const picked = { ...state, pickedPrograms: { 2: second.id } };
    const { calls } = await mount(page, propsOf(picked, "forest"));
    const lists = all(page.root, "select");
    assert.deepEqual(
      lists.map((list) => list.getAttribute("aria-label")),
      ["Program: Ala", "Program: Bob"],
    );
    assert.deepEqual(
      [...lists[0].options].map((option) => option.textContent),
      [first.name, second.name],
    );
    assert.equal(lists[0].value, String(first.id));
    assert.equal(lists[1].value, String(second.id));
    await inAct(() => {
      lists[0].value = String(second.id);
      fire(lists[0], "change");
    });
    assert.deepEqual(calls, [["pick", 1, second.id]]);
  });
});

// D-180, D-329, D-189: „Wejdzie: …” stands always; it is what the send takes, cut by the chest at every
// map, a solved one included.
test("„Wejdzie: …” is what a send takes from the chest, at an unsolved map and at a solved one alike, and „nic” where it takes none", async () => {
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  // decision: D-180 "The card of a map shows what of the plan enters"
  // decision: D-189 "A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179)."
  await withPage(async (page) => {
    const plan = {
      take: [
        { item: "stick", count: 6 },
        { item: "berry", count: 4 },
      ],
      bring: [],
    };
    const bare = withPlan(teamOf("Ala"), plan);
    const entering = () => text(page.root, ".maps-who-enters");
    const { screen } = await mount(
      page,
      propsOf(withChest(bare, { stick: 2 }), "forest"),
    );
    assert.equal(entering(), "Wejdzie: patyk 2", "the chest holds two sticks");
    await inAct(() => screen.update(propsOf(withChest(bare, {}), "forest")));
    assert.equal(entering(), "Wejdzie: nic", "an empty chest gives nothing");
    await inAct(() =>
      screen.update(propsOf(solved(withChest(bare, { stick: 2 })), "forest")),
    );
    assert.equal(
      entering(),
      "Wejdzie: patyk 2",
      "a solved map takes from the chest, as every map does",
    );
    await inAct(() =>
      screen.update(
        propsOf(withPlan(teamOf("Ala"), { take: [], bring: [] }), "forest"),
      ),
    );
    assert.equal(
      entering(),
      "Wejdzie: nic",
      "an empty take list gives nothing",
    );
  });
});

// D-188: no map of the data cuts a plan today, so the case gives Las an entry cap for its length.
test("the height of the backpack, raised by the item worn on „Plecy”, is what „Wejdzie: …” and the clipped-plan warning read", async () => {
  // decision: D-64 "The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. Carrying capacity is 15 pieces, and the character skill trees have no branch that raises it."
  // decision: D-188 "On the card of a map, at a character, „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64)"
  await withPage(async (page) => {
    const map = MAPS.forest;
    MAPS.forest = { ...map, carryIn: 18 };
    try {
      const plan = { take: [{ item: "stick", count: 20 }], bring: [] };
      const bare = withPlan(withChest(teamOf("Ala"), { stick: 25 }), plan);
      const wearing = {
        ...bare,
        team: {
          ...bare.team,
          characters: bare.team.characters.map((character) => ({
            ...character,
            gear: { ...character.gear, back: "hideCarrier" },
          })),
        },
      };
      const enters = () => text(page.root, ".maps-who-enters");
      const warning = () =>
        page.root.querySelector(".maps-who-member .trip-warning")?.textContent;
      const { screen } = await mount(page, propsOf(bare, "forest"));
      assert.equal(
        enters(),
        "Wejdzie: patyk 15",
        "bare, the height is the carrying capacity",
      );
      assert.equal(
        warning(),
        undefined,
        "the map's cap 18 is above 15, so no line",
      );
      await inAct(() => screen.update(propsOf(wearing, "forest")));
      assert.equal(
        enters(),
        "Wejdzie: patyk 18",
        "worn, the height is 20, and the map lets 18 in",
      );
      assert.equal(
        warning(),
        "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 18 sztuk.",
      );
    } finally {
      MAPS.forest = map;
    }
  });
});

test("a map that cuts the plan shows the clipped-plan line and what enters cut", async () => {
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  // decision: D-179 "The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand"
  // decision: D-180 "The card of a map shows what of the plan enters"
  // decision: D-188 "On the card of a map, at a character, „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64)"
  const copy = structuredClone(MAPS.forest);
  try {
    MAPS.forest.carryIn = 5;
    await withPage(async (page) => {
      const state = withChest(
        withPlan(teamOf("Ala"), {
          take: [
            { item: "stick", count: 6 },
            { item: "berry", count: 4 },
          ],
          bring: [],
        }),
        { stick: 10, berry: 10 },
      );
      const { screen } = await mount(page, propsOf(state, "forest"));
      const member = members(page.root)[0];
      assert.equal(
        text(member, ".trip-warning"),
        "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 5 sztuk.",
      );
      assert.equal(text(member, ".maps-who-enters"), "Wejdzie: patyk 5");
      assert.deepEqual(kinds(member), [
        "maps-who-name",
        "maps-who-resurrection",
        "maps-who-program",
        "maps-who-enters",
        "trip-warning",
        "maps-who-practice",
        "maps-who-actions",
      ]);
      await inAct(() =>
        screen.update(
          propsOf(withPlan(state, { take: [], bring: [] }), "forest"),
        ),
      );
      assert.equal(
        members(page.root)[0].querySelector(".trip-warning"),
        null,
        "a plan that fits stands with no line",
      );
    });
  } finally {
    for (const key of Object.keys(MAPS.forest)) delete MAPS.forest[key];
    Object.assign(MAPS.forest, copy);
  }
});

// D-243, D-274: „Wejdź” in the main look at each map, „Puść w pętlę” the action of a section and only
// at a map the character completed; both act with the program the row shows. „Puść w pętlę” judges the program first
// (D-243), so the page is asked to judge before it is asked to start the earning loop.
test("„Wejdź” is the main button at each map, „Puść w pętlę” the action of a section at a map the character completed alone, and both hand the page the row's program", async () => {
  // decision: D-490 "„Puść w pętlę” stands in the section „Kto idzie” of the card of a map only at such a character."
  // decision: D-274 "„Wejdź” at each character in the section „Kto idzie” of the card of a map has the same main look though it sends no form."
  // decision: D-274 "The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ dodaj grupę” of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card of a map."
  // decision: D-53 "The player sends a character to a game map from the card of the map on the screen Mapy, and „Zakończ” returns to the screen Postać of that character"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands beside „Wejdź” at a character in the section „Kto idzie” of the card of a map where that character may run one (D-490), and takes the program of that character's list „Program:”, which its click first judges anew (D-439)."
  await withPage(async (page) => {
    const unsolved = teamOf("Ala");
    const { screen, calls } = await mount(page, propsOf(unsolved, "forest"), {
      judge: () => judgedOf(),
    });
    const enter = buttonLabelled(page.root, "Wejdź: Ala, mapa Las");
    assert.equal(enter.textContent, "Wejdź");
    assert.ok(enter.classList.contains("main"), "the main look");
    assert.equal(enter.getAttribute("type"), "button", "it submits no form");
    assert.equal(
      buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las"),
      undefined,
      "a map not yet solved has no earning loop",
    );
    await press(enter);
    const programId = unsolved.programs[0].id;
    assert.deepEqual(calls, [["enter", 1, "forest", programId]]);
    await inAct(() => screen.update(propsOf(solved(unsolved), "forest")));
    const loop = buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las");
    assert.equal(loop.textContent, "Puść w pętlę");
    assert.equal(loop.className, "button action", "the action of a section");
    await press(loop);
    await until(() => calls.length === 3);
    assert.deepEqual(calls.slice(1), [
      ["judge", 1, "forest", programId],
      ["startLoop", 1, "forest", programId],
    ]);
  });
});

// D-326: an empty list „Wynieś” says so beside „Puść w pętlę” in warning, and the button acts.
test("an empty list „Wynieś” puts „Pętla nic nie zarobi do skrzynki” beside „Puść w pętlę”, which still acts", async () => {
  // decision: D-326 "Where the bring list of the program picked is empty"
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  await withPage(async (page) => {
    const empty = solved(teamOf("Ala"));
    const { screen, calls } = await mount(page, propsOf(empty, "forest"), {
      judge: () => judgedOf(),
    });
    const mark = page.root.querySelector(".maps-who-empty-loop");
    assert.equal(mark.textContent, "Pętla nic nie zarobi do skrzynki");
    const loop = buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las");
    assert.equal(
      mark.parentElement,
      loop.parentElement,
      "the mark stands beside the button",
    );
    assert.equal(loop.disabled, false);
    await press(loop);
    await until(() => calls.length === 2);
    assert.deepEqual(
      calls.map(([name]) => name),
      ["judge", "startLoop"],
      "the button acts, after its judging",
    );
    await inAct(() =>
      screen.update(
        propsOf(
          withPlan(empty, { take: [], bring: [{ item: "stick", count: 1 }] }),
          "forest",
        ),
      ),
    );
    assert.equal(page.root.querySelector(".maps-who-empty-loop"), null);
    // At a map not yet solved there is no earning loop, so there is no mark either.
    await inAct(() => screen.update(propsOf(teamOf("Ala"), "forest")));
    assert.equal(page.root.querySelector(".maps-who-empty-loop"), null);
  });
});

// D-243, D-244: a character in an earning loop shows its line with „Zatrzymaj”, which acts, and
// both sending buttons stand inactive; the line of a stopped earning loop does not stand here (D-245).
test("a character in an earning loop shows its line and „Zatrzymaj”, its sending buttons stand inactive, and no stopped-loop line stands", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od zera” (D-402), and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons"
  // decision: D-329 "At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać"
  // decision: D-243 "At a character in an earning loop „Wejdź” and „Puść w pętlę” are inactive, and the player stops the earning loop first"
  // decision: D-244 "A running earning loop shows on the card and the screen of its character, and at that character in the section „Kto idzie” of the card of a map, as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”"
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  await withPage(async (page) => {
    const state = solved({
      ...teamOf("Ala", "Bob"),
      loops: { 1: LOOP },
      stoppedLoops: { 2: { eating: 4 } },
    });
    const { calls } = await mount(page, propsOf(state, "forest"));
    const [ala, bob] = members(page.root);
    assert.equal(
      text(ala, ".maps-who-loop-line"),
      "Pętla: Las · przejście 3 · minuta 212 · domknięte 2",
    );
    assert.deepEqual(kinds(ala), [
      "maps-who-name",
      "maps-who-resurrection",
      "maps-who-loop",
      "maps-who-program",
      "maps-who-enters",
      "maps-who-practice",
      "maps-who-actions",
    ]);
    const stop = buttonLabelled(ala, "Zatrzymaj: Ala");
    assert.equal(stop.textContent, "Zatrzymaj");
    assert.ok(stop.classList.contains("destructive"));
    assert.equal(buttonLabelled(ala, "Wejdź: Ala, mapa Las").disabled, true);
    assert.equal(
      buttonLabelled(ala, "Puść w pętlę: Ala, mapa Las").disabled,
      true,
    );
    // Bob is not in an earning loop: his buttons act and no earning loop line stands at him.
    assert.equal(bob.querySelector(".maps-who-loop"), null);
    assert.equal(buttonLabelled(bob, "Wejdź: Bob, mapa Las").disabled, false);
    assert.equal(
      buttonLabelled(bob, "Puść w pętlę: Bob, mapa Las").disabled,
      false,
    );
    assert.doesNotMatch(page.root.textContent, /Pętla zatrzymana/);
    await press(stop);
    assert.deepEqual(calls, [["stop", 1]]);
  });
});

// D-287, D-55: while a manual map run waits or has ended, every „Wejdź” is inactive, „Puść w pętlę”
// is inactive at the run's character alone, and each character says why.
test("a manual map run going on, waiting and ended keeps „Wejdź” inactive and „Puść w pętlę” inactive at its character alone, with the sentence at each character", async () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź” and, at that map run's character, „Puść w pętlę” stand inactive"
  // decision: D-287 "Under the inactive buttons of each character in the section „Kto idzie” of the card of a map stands „Przejście na mapie {mapa} jest niezakończone"
  // decision: D-55 "The game holds one manual map run at a time: while one character is in a manual map run, the game sends no other on a manual map run"
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const running = send(base, { mapId: "forest", characterId: 1 }, 1).state;
    const { screen } = await mount(page, propsOf(running, "forest"));
    for (const state of [running, waitingRun(base), endedRun(base)]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      for (const name of ["Ala", "Bob"]) {
        assert.equal(
          buttonLabelled(page.root, `Wejdź: ${name}, mapa Las`).disabled,
          true,
          `„Wejdź” of ${name} stands inactive`,
        );
      }
      assert.equal(
        buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las").disabled,
        true,
        "the earning loop of the run's character is inactive",
      );
      assert.equal(
        buttonLabelled(page.root, "Puść w pętlę: Bob, mapa Las").disabled,
        false,
        "another character can still start its earning loop",
      );
      assert.deepEqual(texts(page.root, ".maps-who-run-note"), [
        RUN_SENTENCE,
        RUN_SENTENCE,
      ]);
      // The sentence stands under the buttons of each character.
      for (const member of members(page.root))
        assert.equal(kinds(member).at(-1), "maps-who-run-note");
    }
    await inAct(() => screen.update(propsOf(base, "forest")));
    assert.equal(page.root.querySelector(".maps-who-run-note"), null);
    assert.equal(
      buttonLabelled(page.root, "Wejdź: Ala, mapa Las").disabled,
      false,
    );
  });
});

// D-287, D-281. Catches a sentence that stays plain text, a link that leads to the screen Postać of the
// character of its row instead of the map run's character, a link that covers the first part of the
// sentence or none of it, a link that goes on standing after „Zakończ”, and a link that takes another
// role than the sentence's `text-secondary`.
test("while a manual map run waits and after it ended, the second part of the sentence at every character is a link to the screen of that map run, and „Zakończ” takes it away", async () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź” and, at that map run's character, „Puść w pętlę” stand inactive. Under the inactive buttons of each character in the section „Kto idzie” of the card of a map stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”, and at the section „Umiejętności” of the screen Postać of that map run's character alone „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” Wherever the sentence under the buttons of a character stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run"
  // decision: D-281 "An address names a screen in the fragment after `#`: `#/`, `#/postac/{n}`, `#/mapy`, `#/mapy/{map}`, `#/programy`, `#/programy/{n}`, `#/wiedza` and `#/postac/{n}/przejscie`"
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const base = solved(teamOf("Ala", "Bob"));
    const bobsRun = send(base, { mapId: "forest", characterId: 2 }, 1).state;
    const { screen } = await mount(page, propsOf(bobsRun, "forest"));
    const cases = [
      [waitingRun(base), "#/postac/1/przejscie"],
      [endedRun(base), "#/postac/1/przejscie"],
      [setPaused(bobsRun, true).state, "#/postac/2/przejscie"],
    ];
    for (const [state, address] of cases) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      assert.equal(members(page.root).length, 2, "both characters stand");
      for (const member of members(page.root)) {
        const note = member.querySelector(".maps-who-run-note");
        assert.equal(note.textContent, RUN_SENTENCE);
        const links = all(note, "a");
        assert.equal(links.length, 1, "one link in the sentence");
        assert.equal(
          links[0].textContent,
          "Wróć do niego i je zakończ, żeby wysłać postać.",
        );
        assert.equal(
          links[0].getAttribute("href"),
          address,
          "the same screen in every row: the map run's, not the row's character",
        );
        assert.equal(
          page.window.getComputedStyle(links[0]).color,
          "var(--text-secondary)",
          "the link keeps the sentence's role",
        );
      }
    }
    await inAct(() => screen.update(propsOf(base, "forest")));
    assert.equal(page.root.querySelector(".maps-who-run-note"), null);
    assert.deepEqual(
      all(page.root, ".maps-who-member a").map((link) =>
        link.getAttribute("href"),
      ),
      ["#/postac/1", "#/postac/2"],
      "no run, so no link but the names of the characters",
    );
  });
});

// --- the judging of a program --------------------------------------------------------------

const SOLVED = { kind: "solved" };
const UNDECIDED = { kind: "undecided" };
const death = (cause, minute) => ({ kind: "death", cause, minute });

/** A judging whose first results are `results`, the rest of the twelve solved. */
function judgedOf(...results) {
  return {
    results: [...results, ...Array(12 - results.length).fill(SOLVED)],
    equipment: [],
  };
}

/** The judging of three kinds: a death by cold, one by hunger, one by combat, an undecided seed and seven solved. */
const MIXED = judgedOf(
  death("cold", 37),
  death("hunger", 412),
  death("combat", 5),
  UNDECIDED,
);

/** The kinds of twelve results, `solvedCount` of them solved and the rest undecided. */
const kindsOf = (solvedCount) =>
  Array.from({ length: 12 }, (_, at) =>
    at < solvedCount ? "solved" : "undecided",
  );

const judgeButton = (member) => member.querySelector(".maps-who-judge button");
const resultOf = (member) => member.querySelector(".judging-result");
const ROLES = ["positive", "danger", "warning"];
const roleOf = (element) =>
  ROLES.filter((role) => element.classList.contains(role)).join(" ");

/**
 * Lets the page's timers run, inside one act, until `done()` holds: the screen draws the waiting
 * button and gives the browser a frame to paint it before it judges, so the judging comes later.
 */
async function until(done) {
  await inAct(async () => {
    for (let round = 0; round < 400 && !done(); round += 1)
      await new Promise((resolve) => setTimeout(resolve, 5));
  });
  assert.ok(done(), "the awaited moment came");
}

/**
 * Holds the animation frames of the page's window until the returned `release` runs them and lets the
 * page's timers run for 80 ms, inside one act. The screen asks the page to judge only after the browser has
 * painted the waiting button, a frame and then a task, and the frames come from the browser's clock, not
 * the game's: holding them makes a judging not yet made a state the case sets, which a slow run cannot
 * pass before the case acts (a frame of jsdom comes every 16 ms of real time).
 */
function holdFrames(window) {
  const held = [];
  const own = window.requestAnimationFrame;
  window.requestAnimationFrame = (callback) => held.push(callback);
  return () =>
    inAct(async () => {
      window.requestAnimationFrame = own;
      for (const callback of held.splice(0)) callback(window.performance.now());
      await new Promise((resolve) => setTimeout(resolve, 80));
    });
}

// D-329, D-439, D-325: the button of a judging stands beside „Wejdź” at each character, on a map
// not yet solved and on a solved one, as the action of a section (D-274).
test("„Oceń na 12 ziarnach” stands beside „Wejdź” at each character on a map not yet solved and on a solved one, as the action of a section", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  // decision: D-329 "The button of a judging, „Oceń na 12 ziarnach”, judges the program of the character's list „Program:” on the map of the card (D-439)"
  // decision: D-439 "A program can be judged on every map open to the player, a map not yet solved included, and for a character in an earning loop or in a manual map run"
  // decision: D-274 "The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ dodaj grupę” of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card of a map."
  await withPage(async (page) => {
    const open = teamOf("Ala", "Bob");
    const { screen } = await mount(page, propsOf(open, "forest"));
    for (const [state, kindsInRow] of [
      [open, ["maps-who-enter", "maps-who-judge"]],
      [
        solved(open),
        ["maps-who-enter", "maps-who-judge", "maps-who-loop-start"],
      ],
    ]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      for (const member of members(page.root)) {
        const button = judgeButton(member);
        assert.equal(button.textContent, "Oceń na 12 ziarnach");
        assert.equal(
          button.className,
          "button action",
          "the action of a section",
        );
        assert.equal(button.getAttribute("type"), "button");
        assert.equal(button.disabled, false);
        assert.equal(
          button.getAttribute("aria-label"),
          `Oceń na 12 ziarnach: ${text(member, ".maps-who-name")}, mapa Las`,
        );
        assert.deepEqual(
          kinds(member.querySelector(".maps-who-actions")),
          kindsInRow,
          "it stands in the row of the buttons, after „Wejdź”",
        );
      }
    }
  });
});

// D-439, D-287: a judging changes nothing in an earning loop or a manual map run, so the button
// stays active at a character in either, in every state of the map run.
test("the button of a judging stays active at a character in an earning loop and while a manual map run goes on, waits or has ended", async () => {
  // decision: D-439 "A program can be judged on every map open to the player, a map not yet solved included, and for a character in an earning loop or in a manual map run"
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź” and, at that map run's character, „Puść w pętlę” stand inactive"
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const looping = { ...base, loops: { 1: LOOP } };
    const running = send(base, { mapId: "forest", characterId: 1 }, 1).state;
    const { screen } = await mount(page, propsOf(looping, "forest"));
    for (const state of [looping, running, waitingRun(base), endedRun(base)]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      assert.deepEqual(
        members(page.root).map((member) => judgeButton(member).disabled),
        [false, false],
      );
    }
    assert.equal(
      buttonLabelled(page.root, "Wejdź: Ala, mapa Las").disabled,
      true,
      "precondition: the map run still keeps „Wejdź” inactive",
    );
  });
});

// D-329: the click draws the button disabled as „Oceniam…” first, and only then the page's call
// runs; the result then stands under that character alone.
test("a click draws the button disabled as „Oceniam…” before the page judges, and the result then stands under that character alone", async () => {
  // decision: D-329 "The button of a judging, „Oceń na 12 ziarnach”, judges the program of the character's list „Program:” on the map of the card (D-439) and reads „Oceniam…” while the judging counts"
  // decision: D-329 "Its result unfolds under the character as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program on that list, judges again or leaves the card."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    const [ala, bob] = members(page.root);
    await press(judgeButton(ala));
    const waiting = judgeButton(ala);
    assert.equal(waiting.textContent, "Oceniam…");
    assert.equal(waiting.disabled, true);
    assert.equal(waiting.getAttribute("aria-busy"), "true");
    assert.deepEqual(calls, [], "the screen is drawn before the page is asked");
    assert.equal(resultOf(ala), null);
    assert.equal(
      judgeButton(bob).textContent,
      "Oceń na 12 ziarnach",
      "another character's button waits for nothing",
    );
    assert.equal(judgeButton(bob).disabled, false);

    await until(() => calls.length > 0);
    assert.deepEqual(calls, [["judge", 1, "forest", state.programs[0].id]]);
    assert.equal(judgeButton(ala).textContent, "Oceń na 12 ziarnach");
    assert.equal(judgeButton(ala).disabled, false);
    assert.equal(resultOf(bob), null, "the result is not at another character");
    const result = resultOf(ala);
    assert.equal(
      kinds(ala).at(-1),
      "judging-result",
      "the result stands under the buttons",
    );
    assert.equal(
      text(result, ".judging-heading"),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
    );
    const rows = all(result, ".judging-row");
    assert.deepEqual(
      rows.map((row) => row.textContent),
      [
        "Ziarno 1: mag zamarzł w 37. minucie",
        "Ziarno 2: mag umarł z głodu w 412. minucie",
        "Ziarno 3: mag zginął w walce w 5. minucie",
        `Ziarno 4: bez rozstrzygnięcia po 4000 minutach`,
        ...[5, 6, 7, 8, 9, 10, 11, 12].map((i) => `Ziarno ${i}: rozwiązane`),
      ],
    );
    assert.deepEqual(
      rows.map(roleOf),
      ["danger", "danger", "danger", "warning", ...Array(8).fill("positive")],
      "a death in danger, an undecided seed in warning, a solved one in positive",
    );
    assert.equal(
      text(result, ".judging-note"),
      "Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.",
    );
    assert.deepEqual(kinds(result), [
      "judging-heading",
      "judging-rows",
      "judging-note",
    ]);
  });
});

// D-329: the result stands through the draws of the screen, and goes at a pick on the character's
// list, at a new judging's replacing it and where the player leaves the card.
test("a result stands through draws, goes where another program is picked at its character, is replaced by a new judging and goes where the player leaves the card", async () => {
  // decision: D-329 "Its result unfolds under the character as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program on that list, judges again or leaves the card."
  await withPage(async (page) => {
    const state = solved(createProgram(teamOf("Ala", "Bob")).state);
    const [first, second] = state.programs;
    const answers = [MIXED, judgedOf(), MIXED, MIXED];
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => answers.shift(),
      pick: (shown, characterId, programId) =>
        shown.update(
          propsOf(
            { ...state, pickedPrograms: { [characterId]: programId } },
            "forest",
          ),
        ),
    });
    const heading = (index) =>
      text(members(page.root)[index], ".judging-heading");
    const judged = () => calls.filter(([name]) => name === "judge").length;
    const judgeAt = async (index, count) => {
      await press(judgeButton(members(page.root)[index]));
      await until(() => judged() === count);
    };
    await judgeAt(0, 1);
    await judgeAt(1, 2);
    assert.equal(heading(0), "Ocena na 12 ziarnach: 8 z 12 rozwiązanych");
    assert.equal(heading(1), "Ocena na 12 ziarnach: 12 z 12 rozwiązanych");

    await inAct(() => screen.update(propsOf(state, "forest", NOW + HOUR)));
    assert.equal(
      heading(0),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
      "a draw of the screen leaves the result",
    );

    // Bob's list shows another program: his result goes, Ala's stays.
    const bobsList = page.root.querySelector(
      'select[aria-label="Program: Bob"]',
    );
    await inAct(() => {
      bobsList.value = String(second.id);
      fire(bobsList, "change");
    });
    assert.equal(resultOf(members(page.root)[1]), null);
    assert.equal(heading(0), "Ocena na 12 ziarnach: 8 z 12 rozwiązanych");
    // Picked back, the old result does not come back: it was judged for a program the list left.
    await inAct(() => {
      bobsList.value = String(first.id);
      fire(bobsList, "change");
    });
    assert.equal(resultOf(members(page.root)[1]), null);

    // A new judging replaces the result that stands.
    await judgeAt(0, 3);
    assert.equal(
      all(page.root, ".judging-result").length,
      1,
      "one result stands at Ala, none at Bob",
    );
    assert.equal(heading(0), "Ocena na 12 ziarnach: 8 z 12 rozwiązanych");

    // Another map of the list is leaving the card; coming back finds no result.
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.equal(page.root.querySelector(".judging-result"), null);
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.equal(page.root.querySelector(".judging-result"), null);
  });
});

// D-329: a result speaks of the program the list showed when it was judged; where the list shows
// another program, whatever the reason, the result does not stand.
test("a result stands only while the list shows the program it was judged for, whoever changed what the list shows", async () => {
  // decision: D-329 "Its result unfolds under the character as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program on that list, judges again or leaves the card."
  await withPage(async (page) => {
    const state = solved(createProgram(teamOf("Ala")).state);
    const [, second] = state.programs;
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    await press(judgeButton(members(page.root)[0]));
    await until(() => calls.length === 1);
    assert.ok(resultOf(members(page.root)[0]));
    await inAct(() =>
      screen.update(
        propsOf({ ...state, pickedPrograms: { 1: second.id } }, "forest"),
      ),
    );
    assert.equal(resultOf(members(page.root)[0]), null);
  });
});

// D-440: the mark beside the list „Program:” is the judging remembered for the program the list
// shows at that character on the map of the card.
test("beside the list „Program:” stands the badge for twelve of twelve and „{n} z 12” for less, for the program the list shows at that character on that map", async () => {
  // decision: D-440 "Beside the list „Program:” of a character in „Kto idzie” stands the judging remembered for that character, the program the list shows and the map of the card: the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const base = solved(createProgram(teamOf("Ala", "Bob")).state);
    const [first, second] = base.programs;
    const marks = () =>
      members(page.root).map((member) => {
        const mark = member.querySelector(".maps-who-program .maps-who-mark");
        return mark === null ? null : [mark.textContent, roleOf(mark)];
      });
    const cache = cacheOn(mapStorage(), base);
    const on = (state, mapId) => propsOf(state, mapId, NOW, cache);
    const ids = (programId) => ({ characterId: 1, programId, mapId: "forest" });
    cache.remember(ids(first.id), recordIn(base, [1, first.id], kindsOf(12)));
    const { screen } = await mount(page, on(base, "forest"));
    assert.deepEqual(
      marks(),
      [["szczelny: 12 z 12", "positive"], null],
      "Ala's list shows the judged program, Bob's has no judging",
    );
    assert.equal(
      members(page.root)[0].querySelector(".maps-who-mark-note"),
      null,
    );

    cache.remember(ids(first.id), recordIn(base, [1, first.id], kindsOf(9)));
    await inAct(() => screen.update(on(base, "forest")));
    assert.deepEqual(marks(), [["9 z 12", ""], null], "„{n} z 12” in text");

    // The list shows another program: the mark of the program judged does not stand, and the other
    // program has none.
    const picked = { ...base, pickedPrograms: { 1: second.id } };
    await inAct(() => screen.update(on(picked, "forest")));
    assert.deepEqual(marks(), [null, null]);
    cache.remember(ids(second.id), recordIn(base, [1, second.id], kindsOf(12)));
    await inAct(() => screen.update(on(picked, "forest")));
    assert.deepEqual(marks(), [["szczelny: 12 z 12", "positive"], null]);

    // The judging was made on Las: no mark on another map, none on Siedziba's lists, which this
    // screen alone draws.
    await inAct(() => screen.update(on(picked, "forestDeep")));
    assert.deepEqual(marks(), [null, null]);
  });
});

// D-440: where the chest holds less than the judging took, the result stays with the note and the
// badge goes out; with more, the mark stands as it was.
test("where the chest holds less than the judging took the mark keeps its count with the note and loses its badge, and with more it stands as it was", async () => {
  // decision: D-440 "Where the chest holds less of an item than the judging took, the result stays with „oceniono z zapasem, którego dziś nie ma w skrzynce” beside it and the badge goes out, „12 z 12” standing in its place."
  await withPage(async (page) => {
    const base = solved(teamOf("Ala"));
    const cache = cacheOn(mapStorage(), base);
    const programId = base.programs[0].id;
    cache.remember(
      { characterId: 1, programId, mapId: "forest" },
      recordIn(base, [1, programId], kindsOf(12), [
        { item: "berry", count: 4 },
      ]),
    );
    const remembered = base;
    const on = (state) => propsOf(state, "forest", NOW, cache);
    const mark = () => text(page.root, ".maps-who-program .maps-who-mark");
    const note = () =>
      page.root.querySelector(".maps-who-program .maps-who-mark-note");
    const { screen } = await mount(
      page,
      on(withChest(remembered, { berry: 10 })),
    );
    assert.equal(mark(), "szczelny: 12 z 12");
    assert.equal(note(), null);
    await inAct(() => screen.update(on(withChest(remembered, { berry: 4 }))));
    assert.equal(
      mark(),
      "szczelny: 12 z 12",
      "the chest holds just what it took",
    );
    assert.equal(note(), null);
    await inAct(() => screen.update(on(withChest(remembered, { berry: 3 }))));
    assert.equal(mark(), "12 z 12", "the badge goes out, the count stays");
    assert.equal(
      text(page.root, ".maps-who-mark-note"),
      "oceniono z zapasem, którego dziś nie ma w skrzynce",
    );
    assert.equal(
      roleOf(page.root.querySelector(".maps-who-mark-note")),
      "warning",
    );
    assert.equal(
      roleOf(page.root.querySelector(".maps-who-mark")),
      "",
      "the count is in text, the badge's role gone",
    );
    await inAct(() => screen.update(on(withChest(remembered, { berry: 9 }))));
    assert.equal(mark(), "szczelny: 12 z 12");
    assert.equal(note(), null);
  });
});

// The styleguide's rule „The screen Mapy”: each part of the judging stands in the role it gives. jsdom
// does not resolve a custom property, so the case reads which token each rule lands on, through the
// real stylesheet.
test("the parts of the judging take the role of the styleguide from the stylesheet: heading text-strong, rows positive, danger and warning, sentence text-secondary, badge positive, count text, note warning", async () => {
  // decision: D-329 "Its result unfolds under the character as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program on that list, judges again or leaves the card."
  // decision: D-440 "Beside the list „Program:” of a character in „Kto idzie” stands the judging remembered for that character, the program the list shows and the map of the card: the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  const base = solved(teamOf("Ala"));
  const programId = base.programs[0].id;
  /** The props of the screen on `state`, its cache holding a judging of `kinds` for Ala's program on Las. */
  const remembered = (kinds, equipment = [], state = base) => {
    const cache = cacheOn(mapStorage(), base);
    cache.remember(
      { characterId: 1, programId, mapId: "forest" },
      recordIn(base, [1, programId], kinds, equipment),
    );
    return propsOf(state, "forest", NOW, cache);
  };
  /** Mounts the screen on a page that has the game's stylesheets and gives `colour(selector)`. */
  async function styled(page, props, reaction) {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const mounted = await mount(page, props, reaction);
    const colour = (selector, from = page.root) =>
      page.window.getComputedStyle(from.querySelector(selector)).color;
    return { ...mounted, colour, ala: () => members(page.root)[0] };
  }
  await withPage(async (page) => {
    const { colour, ala, calls } = await styled(page, remembered(kindsOf(12)), {
      judge: () => MIXED,
    });
    assert.equal(colour(".maps-who-mark"), "var(--positive)", "the badge");
    await press(judgeButton(ala()));
    await until(() => calls.length === 1);
    const rows = all(ala(), ".judging-row");
    assert.equal(colour(".judging-heading", ala()), "var(--text-strong)");
    assert.deepEqual(
      [rows[0], rows[3], rows[4]].map(
        (row) => page.window.getComputedStyle(row).color,
      ),
      ["var(--danger)", "var(--warning)", "var(--positive)"],
      "a death, an undecided seed, a solved seed",
    );
    assert.equal(colour(".judging-note", ala()), "var(--text-secondary)");
  });
  await withPage(async (page) => {
    const { colour } = await styled(page, remembered(kindsOf(9)));
    assert.equal(colour(".maps-who-mark"), "var(--text)", "the count");
  });
  await withPage(async (page) => {
    const { colour } = await styled(
      page,
      remembered(
        kindsOf(12),
        [{ item: "berry", count: 4 }],
        withChest(base, {}),
      ),
    );
    assert.equal(colour(".maps-who-mark"), "var(--text)", "no badge");
    assert.equal(
      colour(".maps-who-mark-note"),
      "var(--warning)",
      "the note on the stock is a warning of the card",
    );
  });
});

// D-329 (the styleguide's rule "Focus does not fall to the page"): the button that turns disabled
// at the click gets the focus back with the result, and a focus the player moved meanwhile stays.
test("the focus stays on the button of a judging through its waiting, and a focus that stood elsewhere at the click is not taken", async () => {
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { document } = page;
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    const [ala, bob] = members(page.root);
    judgeButton(ala).focus();
    assert.equal(document.activeElement, judgeButton(ala));
    await press(judgeButton(ala));
    await until(() => calls.length === 1);
    assert.equal(
      document.activeElement,
      judgeButton(members(page.root)[0]),
      "the focus is on the button again, not on the page",
    );

    const bobsList = bob.querySelector("select");
    bobsList.focus();
    await press(judgeButton(members(page.root)[0]));
    await until(() => calls.length === 2);
    assert.equal(
      document.activeElement,
      bobsList,
      "a focus the click did not leave on the button stays where it was",
    );
  });
});

// D-407: the result lives in the screen: a screen taken down while the judging waits asks the page
// for nothing, and fails nothing.
test("a screen taken down while its button waits never asks the page to judge", async () => {
  await withPage(async (page) => {
    const { screen, calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => MIXED },
    );
    const release = holdFrames(page.window);
    await press(judgeButton(members(page.root)[0]));
    await inAct(() => screen.dispose());
    await release();
    assert.deepEqual(calls, []);
  });
});

// --- the judging remembered in the cache ---------------------------------------------------

/**
 * A stand-in of the state store: `act` runs its body with a `take` that records what is taken, and
 * `halted` answers as the store does after `halt()` (D-323). `log` lists the calls the entry made.
 */
function standInStore(initial, { halted = false } = {}) {
  const log = [];
  const taken = [];
  let state = initial;
  return {
    log,
    taken,
    get: () => state,
    moment: () => NOW,
    halted: () => halted,
    act(body) {
      log.push("act");
      body((result) => {
        taken.push(result);
        state = result.state;
      });
    },
    send: () => log.push("send"),
    startLoop: (ids) => log.push(["startLoop", ids]),
  };
}

/** Builds the entry of Mapy on Las in the page, with the judging cache `cache`. */
async function enterMaps(page, store, cache) {
  let instance = null;
  await inAct(() => {
    instance = createMapsEntry({ store, judgingCache: cache }).build(
      {
        current: () => ({ kind: "map", mapId: "forest" }),
        show() {},
        focusShown() {},
        focusIfLost() {},
      },
      { kind: "map", mapId: "forest" },
    );
    page.root.append(instance.element);
  });
  return instance;
}

const markOf = (member) =>
  text(member, ".maps-who-program .maps-who-mark") ?? null;

/** Presses the judge button of the first character and waits until the store has been asked to act. */
async function judgeFirst(page, store) {
  const before = store.log.length;
  await press(judgeButton(members(page.root)[0]));
  await until(() => store.log.length > before);
}

// D-409, D-170, D-439: the entry makes the judging an act of the store, which counts the time
// first; the act gives the record of the judging to the cache and takes no result into the store.
test("the entry judges through the store's act, gives the record of the judging for the character, program and map to the cache, and takes no result into the store", async () => {
  // decision: D-409 "An act of the player that depends on the passing of time goes through the store of the game state, which reads the clock and passes the time elapsed to the simulation before the act runs, so no act reads the clock itself before it calls the simulation."
  // decision: D-440 "A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map."
  // decision: D-170 "The player picks the program a character enters a map with on the select list beside the label „Program:”, whose options are the names of the player's programs, at that character in the section „Kto idzie” of the card of a map."
  await withPage(async (page) => {
    const before = createProgram(teamOf("Ala")).state;
    const state = { ...before, pickedPrograms: { 1: before.programs[1].id } };
    const store = standInStore(state);
    const storage = mapStorage();
    const cache = cacheOn(storage, state);
    const instance = await enterMaps(page, store, cache);
    assert.equal(markOf(members(page.root)[0]), null, "no judging yet");
    await judgeFirst(page, store);

    assert.deepEqual(
      store.log,
      ["act"],
      "one act of the store, no send, no loop",
    );
    assert.equal(
      store.taken.length,
      0,
      "no result is taken, so nothing is saved",
    );
    assert.ok(store.get() === state, "the game state is the very state it was");
    const remembered = cache.read({
      characterId: 1,
      programId: before.programs[1].id,
      mapId: "forest",
    });
    assert.equal(remembered.results.length, 12);
    assert.equal(
      remembered.contentRevision,
      before.programs[1].contentRevision,
      "the record holds the content revision of the program judged",
    );
    assert.equal(
      remembered.generation,
      state.team.characters[0].generation,
      "the record holds the generation number of the character judged",
    );
    assert.equal(storage.held.size, 1, "one stored value for the triple");
    const shown = all(resultOf(members(page.root)[0]), ".judging-row").map(
      (row) =>
        ({ positive: "solved", danger: "death", warning: "undecided" })[
          roleOf(row)
        ],
    );
    assert.deepEqual(
      shown,
      remembered.results,
      "the result under the character is the judging the cache holds",
    );
    const solvedCount = shown.filter((kind) => kind === "solved").length;
    assert.equal(
      text(members(page.root)[0], ".judging-heading"),
      `Ocena na 12 ziarnach: ${solvedCount} z 12 rozwiązanych`,
    );
    assert.equal(
      markOf(members(page.root)[0]),
      solvedCount === 12 ? "szczelny: 12 z 12" : `${solvedCount} z 12`,
      "the act gave the record to the cache before the screen's draw, so the mark stands beside the list",
    );
    await inAct(() => instance.dispose());
  });
});

// D-441: the stored judging is read again by a screen built anew on the same storage, and an empty
// storage shows no mark until a judging is made.
test("a judging remembered is shown again by a screen built anew on the same storage, and an empty storage shows no mark until a judging", async () => {
  // decision: D-440 "Beside the list „Program:” of a character in „Kto idzie” stands the judging remembered for that character, the program the list shows and the map of the card: the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const firstStore = standInStore(state);
    const judged = await enterMaps(page, firstStore, cacheOn(storage, state));
    assert.equal(markOf(members(page.root)[0]), null, "an empty storage");
    await judgeFirst(page, firstStore);
    const mark = markOf(members(page.root)[0]);
    assert.ok(mark !== null, "precondition: the judging gives a mark");
    await inAct(() => judged.dispose());

    // A reload: a new cache is opened on the same storage, a new store and a new screen are built.
    const reloadedStore = standInStore(state);
    const reloaded = await enterMaps(
      page,
      reloadedStore,
      cacheOn(storage, state),
    );
    assert.equal(markOf(members(page.root)[0]), mark);
    assert.deepEqual(reloadedStore.log, [], "no judging was made again");
    await inAct(() => reloaded.dispose());
  });
});

// D-441: a judging of another account, or of another game of the account, stands beside no list.
test("the same triple judged under another account or in another game made at another moment shows no mark", async () => {
  // decision: D-440 "Beside the list „Program:” of a character in „Kto idzie” stands the judging remembered for that character, the program the list shows and the map of the card: the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const ids = {
      characterId: 1,
      programId: state.programs[0].id,
      mapId: "forest",
    };
    cacheOn(storage, state).remember(
      ids,
      recordIn(state, [1, state.programs[0].id], kindsOf(12)),
    );
    const { screen } = await mount(
      page,
      propsOf(state, "forest", NOW, cacheOn(storage, state)),
    );
    assert.equal(
      markOf(members(page.root)[0]),
      "szczelny: 12 z 12",
      "precondition: the same account and game see the judging",
    );
    for (const other of [{ accountId: "acct-2" }, { madeAtMs: MADE + 1 }]) {
      await inAct(() =>
        screen.update(
          propsOf(state, "forest", NOW, cacheOn(storage, state, other)),
        ),
      );
      assert.equal(markOf(members(page.root)[0]), null, JSON.stringify(other));
    }
  });
});

// D-441, D-442: an edit of the program that changes its content raises its content revision, and the
// judging made for the earlier revision stands no more, also where the content is changed back.
test("no mark stands after an edit of the program that changes its content, also after the content is changed back, nor after the character's generation number grows", async () => {
  // decision: D-441 "A remembered judging stands beside the list „Program:” only while its character is on the team at its generation number and its program is on the player's list at its content revision."
  await withPage(async (page) => {
    const base = solved(teamOf("Ala"));
    const saved = base.programs[0];
    const cache = cacheOn(mapStorage(), base);
    cache.remember(
      { characterId: 1, programId: saved.id, mapId: "forest" },
      recordIn(base, [1, saved.id], kindsOf(12)),
    );
    const on = (state) => propsOf(state, "forest", NOW, cache);
    const { screen } = await mount(page, on(base));
    assert.equal(
      markOf(members(page.root)[0]),
      "szczelny: 12 z 12",
      "precondition: the judging stands for the revision it was made at",
    );
    const changed = editProgram(base, saved.id, {
      ...saved.program,
      tripPlan: { take: [{ item: "stick", count: 1 }], bring: [] },
    }).state;
    await inAct(() => screen.update(on(changed)));
    assert.equal(markOf(members(page.root)[0]), null, "the content changed");
    const back = editProgram(changed, saved.id, saved.program).state;
    assert.deepEqual(back.programs[0].program, saved.program);
    await inAct(() => screen.update(on(back)));
    assert.equal(
      markOf(members(page.root)[0]),
      null,
      "the content changed back",
    );

    const died = {
      ...base,
      team: {
        ...base.team,
        characters: base.team.characters.map((character) => ({
          ...character,
          generation: character.generation + 1,
        })),
      },
    };
    await inAct(() => screen.update(on(died)));
    assert.equal(
      markOf(members(page.root)[0]),
      null,
      "the character's generation grew",
    );
  });
});

// D-441: the screen reads the cache at each draw, so a judging another tab wrote shows at the next draw.
test("a judging another tab wrote to the storage shows at the screen's next draw", async () => {
  // decision: D-440 "Beside the list „Program:” of a character in „Kto idzie” stands the judging remembered for that character, the program the list shows and the map of the card: the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const instance = await enterMaps(
      page,
      standInStore(state),
      cacheOn(storage, state),
    );
    assert.equal(markOf(members(page.root)[0]), null);
    cacheOn(storage, state).remember(
      { characterId: 1, programId: state.programs[0].id, mapId: "forest" },
      recordIn(state, [1, state.programs[0].id], kindsOf(12)),
    );
    await inAct(() => instance.drawReading());
    assert.equal(markOf(members(page.root)[0]), "szczelny: 12 z 12");
    await inAct(() => instance.dispose());
  });
});

// D-323: after the store has halted nothing is remembered; the result still shows under the character.
test("a judging made after the store has halted is shown under the character and remembered nowhere", async () => {
  // decision: D-323 "After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded"
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const store = standInStore(state, { halted: true });
    const instance = await enterMaps(page, store, cacheOn(storage, state));
    await judgeFirst(page, store);
    assert.equal(storage.held.size, 0, "nothing stored");
    assert.equal(
      markOf(members(page.root)[0]),
      null,
      "no mark beside the list",
    );
    assert.equal(
      all(resultOf(members(page.root)[0]), ".judging-row").length,
      12,
      "the result of the judging still stands under the character",
    );
    await inAct(() => instance.dispose());
  });
});

// A browser that refuses its lasting storage gives the entry a cache with no storage (D-441): the
// judging stands for the open page, and a screen built anew, as after a reload, shows none.
test("an entry given a cache with no storage shows the result and the mark of a judging for the open page, and a screen built anew shows none", async () => {
  // decision: D-441 "Where the browser refuses its lasting storage, or refuses to write a value, the judging stands for the open page alone, the stored value of its triple being removed where the browser allows it, and no exception of the storage reaches the screen or the handling of an error no code of the game handled (D-323)."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const store = standInStore(state);
    const cache = cacheOn(null, state);
    const instance = await enterMaps(page, store, cache);
    assert.equal(markOf(members(page.root)[0]), null, "no judging yet");
    await judgeFirst(page, store);
    assert.ok(markOf(members(page.root)[0]) !== null, "the mark stands");
    assert.equal(
      all(resultOf(members(page.root)[0]), ".judging-row").length,
      12,
    );
    await inAct(() => instance.dispose());

    const reloaded = await enterMaps(
      page,
      standInStore(state),
      cacheOn(null, state),
    );
    assert.equal(markOf(members(page.root)[0]), null);
    await inAct(() => reloaded.dispose());
  });
});

// --- „Puść w pętlę” judges first ----------------------------------------------------------

const loopButton = (member) =>
  member.querySelector(".maps-who-loop-start button");
const loopSentence = (member) =>
  member.querySelector(".maps-who-loop-unsolved");
const countOf = (calls, name) =>
  calls.filter(([called]) => called === name).length;
/** The label and text of the button as the player meets it: what it reads and the sentence over it. */
const loopStand = (member) => ({
  text: loopButton(member).textContent,
  sentence: loopSentence(member)?.textContent ?? null,
});
const ORDINARY = { text: "Puść w pętlę", sentence: null };
const SECOND_CLICK = {
  text: "Puść mimo to",
  sentence: "Na 4 z 12 ziaren program mapy nie rozwiązuje.",
};

// D-243: the click draws the button inactive with its own text before the page judges; where all twelve
// seeds are solved the earning loop starts at once, with no sentence and no second click.
test("„Puść w pętlę” judges the program the list shows on the map of the card with its text kept, and where all twelve seeds are solved starts the earning loop at once", async () => {
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands beside „Wejdź” at a character in the section „Kto idzie” of the card of a map where that character may run one (D-490), and takes the program of that character's list „Program:”, which its click first judges anew (D-439)."
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands under the character."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => judgedOf(),
    });
    const [ala, bob] = members(page.root);
    await press(loopButton(ala));
    assert.deepEqual(
      loopStand(ala),
      ORDINARY,
      "the text stays while it counts",
    );
    assert.equal(
      loopButton(ala).disabled,
      true,
      "and no second click is taken",
    );
    assert.equal(
      judgeButton(ala).textContent,
      "Oceń na 12 ziarnach",
      "the button of a judging waits for nothing: the click is not its own",
    );
    assert.equal(loopButton(bob).disabled, false);
    assert.deepEqual(calls, [], "the screen is drawn before the page is asked");

    await until(() => calls.length === 2);
    const programId = state.programs[0].id;
    assert.deepEqual(calls, [
      ["judge", 1, "forest", programId],
      ["startLoop", 1, "forest", programId],
    ]);
    assert.equal(loopSentence(members(page.root)[0]), null);
    assert.equal(
      resultOf(members(page.root)[0]),
      null,
      "no result is shown where the earning loop starts at once",
    );
    assert.equal(loopButton(members(page.root)[0]).disabled, false);
  });
});

// D-243: with a seed unsolved the result stands under the character, the sentence over the button, the
// button reads „Puść mimo to”, and the second click starts the earning loop without judging again.
test("a seed unsolved shows the result under the character and the sentence over the button, the button reads „Puść mimo to”, and the second click starts the earning loop", async () => {
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  // decision: D-326 "Where the bring list of the program picked is empty, „Pętla nic nie zarobi do skrzynki” stands in `warning` beside „Puść w pętlę”, and the button still acts."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const looping = { ...state, loops: { 1: LOOP } };
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
      startLoop: (shown) => shown.update(propsOf(looping, "forest")),
      stop: (shown) => shown.update(propsOf(state, "forest")),
    });
    await press(loopButton(members(page.root)[0]));
    await until(() => calls.length === 1);
    const [ala, bob] = members(page.root);
    assert.deepEqual(calls, [["judge", 1, "forest", state.programs[0].id]]);
    assert.equal(
      text(resultOf(ala), ".judging-heading"),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
      "the result stands under the character",
    );
    assert.equal(kinds(ala).at(-1), "judging-result");
    assert.equal(resultOf(bob), null, "and at no other character");
    assert.deepEqual(loopStand(ala), SECOND_CLICK);
    assert.deepEqual(loopStand(bob), ORDINARY);

    const sentence = loopSentence(ala);
    const button = loopButton(ala);
    assert.equal(roleOf(sentence), "warning", "the sentence is in warning");
    assert.equal(button.className, "button action", "the action of a section");
    assert.equal(button.disabled, false);
    assert.equal(
      button.getAttribute("aria-label"),
      "Puść mimo to: Ala, mapa Las",
      "the name of the button says what it reads",
    );
    assert.equal(
      sentence.parentElement,
      button.closest(".maps-who-loop-start"),
      "the sentence stands in the place of the button",
    );
    assert.ok(
      sentence.compareDocumentPosition(button) &
        sentence.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING,
      "above the button",
    );
    // D-326: the sentence of an empty list stands beside the button, which acts.
    const empty = ala.querySelector(".maps-who-empty-loop");
    assert.equal(empty.textContent, "Pętla nic nie zarobi do skrzynki");
    assert.equal(empty.parentElement, button.parentElement);

    await press(button);
    assert.deepEqual(calls.slice(1), [
      ["startLoop", 1, "forest", state.programs[0].id],
    ]);
    assert.equal(countOf(calls, "judge"), 1, "the second click judges no more");

    // The loop runs and the second click is spent: once it is stopped the button is „Puść w pętlę” again.
    assert.equal(loopButton(members(page.root)[0]).disabled, true);
    await press(buttonLabelled(page.root, "Zatrzymaj: Ala"));
    assert.deepEqual(loopStand(members(page.root)[0]), ORDINARY);
    assert.ok(
      resultOf(members(page.root)[0]),
      "the result stands until the player leaves the card",
    );
  });
});

// D-243: only a result from the button of a judging counts as seen. A result a first click of
// „Puść w pętlę” left under the character, its second click pressed and the loop stopped, is no such result:
// the next click of „Puść w pętlę” whose judging gives the same twelve rows waits for „Puść mimo to”.
test("a result left under the character by an earlier „Puść w pętlę” is no result of the button of a judging: the same rows wait for the second click again", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands under the character."
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala"));
    const looping = { ...idle, loops: { 1: LOOP } };
    const { calls } = await mount(page, propsOf(idle, "forest"), {
      judge: () => MIXED,
      startLoop: (shown) => shown.update(propsOf(looping, "forest")),
      stop: (shown) => shown.update(propsOf(idle, "forest")),
    });
    const ala = () => members(page.root)[0];
    const names = () => calls.map(([name]) => name);

    await press(loopButton(ala()));
    await until(() => countOf(calls, "judge") === 1);
    assert.deepEqual(loopStand(ala()), SECOND_CLICK);
    await press(loopButton(ala()));
    await press(buttonLabelled(page.root, "Zatrzymaj: Ala"));
    assert.ok(resultOf(ala()), "the result of the first click still stands");
    assert.deepEqual(loopStand(ala()), ORDINARY);

    await press(loopButton(ala()));
    await until(() => countOf(calls, "judge") === 2);
    assert.deepEqual(
      names(),
      ["judge", "startLoop", "stop", "judge"],
      "the same rows start no earning loop: the result that stood came from „Puść w pętlę”",
    );
    assert.deepEqual(loopStand(ala()), SECOND_CLICK);

    await press(loopButton(ala()));
    assert.deepEqual(
      names().slice(4),
      ["startLoop"],
      "the second click starts it",
    );
  });
});

// D-243: the waiting second click goes with what makes the result go; the chest changing alone is no
// such thing, for the second click starts the loop on what the chest holds then.
test("the waiting second click goes where another program is picked, a new judging is made or the player leaves the card, and stays where the chest or the time changes alone", async () => {
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const state = solved(createProgram(teamOf("Ala")).state);
    const [first, second] = state.programs;
    const answers = [];
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => answers.shift(),
      pick: (shown, characterId, programId) =>
        shown.update(
          propsOf(
            { ...state, pickedPrograms: { [characterId]: programId } },
            "forest",
          ),
        ),
    });
    const ala = () => members(page.root)[0];
    /** The first click with `answer` as the result of the judging, awaited until the page has judged. */
    const clickLoop = async (answer) => {
      answers.push(answer);
      const before = countOf(calls, "judge");
      await press(loopButton(ala()));
      await until(() => countOf(calls, "judge") === before + 1);
    };

    await clickLoop(MIXED);
    assert.deepEqual(loopStand(ala()), SECOND_CLICK);

    // The chest and the time change: the second click stays, with the result.
    await inAct(() =>
      screen.update(
        propsOf(withChest(state, { stick: 3 }), "forest", NOW + HOUR),
      ),
    );
    assert.deepEqual(loopStand(ala()), SECOND_CLICK);
    assert.ok(resultOf(ala()));

    // Another program picked on the list: the result and the second click go, and they stay gone.
    const list = page.root.querySelector('select[aria-label="Program: Ala"]');
    await inAct(() => {
      list.value = String(second.id);
      fire(list, "change");
    });
    assert.deepEqual(loopStand(ala()), ORDINARY);
    assert.equal(resultOf(ala()), null);
    await inAct(() => {
      list.value = String(first.id);
      fire(list, "change");
    });
    assert.deepEqual(
      loopStand(ala()),
      ORDINARY,
      "picked back it is not asked again",
    );

    // A new judging by the button of a judging replaces the result: no second click is left.
    await clickLoop(MIXED);
    assert.deepEqual(loopStand(ala()), SECOND_CLICK);
    answers.push(judgedOf());
    await press(judgeButton(ala()));
    await until(() => countOf(calls, "judge") === 3);
    assert.deepEqual(loopStand(ala()), ORDINARY);
    assert.equal(
      text(resultOf(ala()), ".judging-heading"),
      "Ocena na 12 ziarnach: 12 z 12 rozwiązanych",
    );
    assert.equal(countOf(calls, "startLoop"), 0, "no earning loop was started");

    // Leaving the card: coming back finds neither.
    await clickLoop(MIXED);
    assert.deepEqual(loopStand(ala()), SECOND_CLICK);
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.deepEqual(loopStand(ala()), ORDINARY);
    assert.equal(resultOf(ala()), null);
  });
});

// D-243: a result with a failure that stands from the button of a judging does not count as
// seen: „Puść w pętlę” judges anew, starts at once on the same result and waits on a different one.
test("where a result with a failure already stands under the character, „Puść w pętlę” judges anew, starts at once on the same twelve rows and waits for the second click on a different result", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands under the character."
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const answers = [];
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => answers.shift(),
    });
    const at = (index) => members(page.root)[index];
    const judgeWith = async (button, answer, count) => {
      answers.push(answer);
      await press(button);
      await until(() => countOf(calls, "judge") === count);
    };
    const heading = (index) => text(at(index), ".judging-heading");

    // Bob's result stands from the button of a judging, Ala's from nowhere: a result at another
    // character is no result seen at this one.
    await judgeWith(judgeButton(at(1)), MIXED, 1);
    await judgeWith(loopButton(at(0)), MIXED, 2);
    assert.equal(countOf(calls, "startLoop"), 0, "Bob's result is not Ala's");
    assert.deepEqual(loopStand(at(0)), SECOND_CLICK);
    assert.equal(heading(0), "Ocena na 12 ziarnach: 8 z 12 rozwiązanych");

    // The button of a judging replaces Ala's result with one of its own, which asks for no second click.
    await judgeWith(judgeButton(at(0)), MIXED, 3);
    assert.deepEqual(loopStand(at(0)), ORDINARY, "the second click went");

    // The same twelve rows: the earning loop starts at once, and the result stays.
    await judgeWith(
      loopButton(at(0)),
      judgedOf(...MIXED.results.slice(0, 4)),
      4,
    );
    await until(() => countOf(calls, "startLoop") === 1);
    assert.deepEqual(calls.at(-2), [
      "judge",
      1,
      "forest",
      state.programs[0].id,
    ]);
    assert.deepEqual(calls.at(-1), [
      "startLoop",
      1,
      "forest",
      state.programs[0].id,
    ]);
    assert.deepEqual(loopStand(at(0)), ORDINARY);
    assert.equal(heading(0), "Ocena na 12 ziarnach: 8 z 12 rozwiązanych");

    // A different result (a death a minute later): it replaces the one that stands and waits.
    const other = judgedOf(
      death("cold", 38),
      death("hunger", 412),
      death("combat", 5),
      UNDECIDED,
    );
    await judgeWith(judgeButton(at(0)), MIXED, 5);
    await judgeWith(loopButton(at(0)), other, 6);
    assert.equal(countOf(calls, "startLoop"), 1, "no new start");
    assert.deepEqual(loopStand(at(0)), SECOND_CLICK);
    assert.equal(
      text(at(0), ".judging-row"),
      "Ziarno 1: mag zamarzł w 38. minucie",
      "the new result stands in place of the old",
    );
    assert.equal(all(page.root, ".judging-result").length, 2);

    // A different result where the old one failed and the new one solves all twelve: no failure, so no wait.
    await judgeWith(judgeButton(at(1)), MIXED, 7);
    await judgeWith(loopButton(at(1)), judgedOf(), 8);
    await until(() => countOf(calls, "startLoop") === 2);
    assert.equal(loopSentence(at(1)), null);
    assert.equal(
      resultOf(at(1)),
      null,
      "the result that stood is gone where the new judging solves all twelve seeds",
    );
  });
});

// D-243 (the styleguide's rule "Focus does not fall to the page"): the button that turns inactive while
// „Puść w pętlę” judges gets the focus back as „Puść mimo to”; a focus the player moved meanwhile stays.
test("the focus stays on „Puść w pętlę” through its judging and comes back to it as „Puść mimo to”, and a focus that stood elsewhere at the click is not taken", async () => {
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { document } = page;
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    const [ala, bob] = members(page.root);
    loopButton(ala).focus();
    await press(loopButton(ala));
    assert.equal(loopButton(ala).disabled, true);
    await until(() => calls.length === 1);
    assert.equal(
      document.activeElement,
      loopButton(members(page.root)[0]),
      "the focus is on the button again, which now reads „Puść mimo to”",
    );

    // Bob's click leaves the focus on his list: the judging that ends there does not take it.
    const bobsList = bob.querySelector("select");
    bobsList.focus();
    await press(loopButton(members(page.root)[1]));
    await until(() => calls.length === 2);
    assert.equal(document.activeElement, bobsList);
  });
});

// D-407: the wait lives in the screen: one taken down while „Puść w pętlę” judges asks the page for nothing.
test("a screen taken down while „Puść w pętlę” judges never asks the page to judge or to start the earning loop", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands under the character."
  await withPage(async (page) => {
    const { screen, calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => judgedOf() },
    );
    const release = holdFrames(page.window);
    await press(loopButton(members(page.root)[0]));
    await inAct(() => screen.dispose());
    await release();
    assert.deepEqual(calls, []);
  });
});

// D-243, D-329: a click acts on the map of the card it was made on. The player who opens another map
// before the judging is made has left that card, as one who leaves the screen, so the click asks the page
// for nothing and the buttons of the new card wait for nothing.
test("a click whose judging is not yet made when another map of the list opens asks the page to judge nothing and starts no earning loop", async () => {
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands beside „Wejdź” at a character in the section „Kto idzie” of the card of a map where that character may run one (D-490), and takes the program of that character's list „Program:”, which its click first judges anew (D-439)."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => judgedOf(),
    });
    const ala = members(page.root)[0];
    const release = holdFrames(page.window);
    await press(loopButton(ala));
    await press(judgeButton(ala));
    await inAct(() => screen.update(propsOf(state, "forestEdge")));
    await release();
    assert.deepEqual(calls, []);
    const onEdge = members(page.root)[0];
    assert.deepEqual(loopStand(onEdge), ORDINARY);
    assert.equal(loopButton(onEdge).disabled, false);
    assert.equal(judgeButton(onEdge).textContent, "Oceń na 12 ziarnach");
    assert.equal(judgeButton(onEdge).disabled, false);
  });
});

// The styleguide's rule „The screen Mapy”: the sentence over „Puść mimo to” is `warning` and the button
// the action of a section (D-274). jsdom resolves no custom property, so the case reads the token the rule lands on.
test("the sentence over „Puść mimo to” takes the role warning from the stylesheet, and the button keeps the look of the action of a section", async () => {
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const { calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => MIXED },
    );
    await press(loopButton(members(page.root)[0]));
    await until(() => calls.length === 1);
    const ala = members(page.root)[0];
    const colourOf = (element) => page.window.getComputedStyle(element).color;
    assert.equal(colourOf(loopSentence(ala)), "var(--warning)");
    assert.equal(colourOf(loopButton(ala)), "var(--accent)");
    assert.equal(
      colourOf(loopButton(ala)),
      colourOf(judgeButton(ala)),
      "as the button of a judging beside it",
    );
  });
});

// D-243: the click acts on the state at its moment through the act of the store, as the button of a
// judging does; the second click is a start of the store and judges nothing.
test("the entry judges and remembers through one act of the store at the first click, starts the loop where the judging solves all twelve, and at the second click starts it with no judging", async () => {
  // decision: D-409 "An act of the player that depends on the passing of time goes through the store of the game state, which reads the clock and passes the time elapsed to the simulation before the act runs, so no act reads the clock itself before it calls the simulation."
  // decision: D-440 "A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const store = standInStore(state);
    const { log } = store;
    const cache = cacheOn(mapStorage(), state);
    const instance = await enterMaps(page, store, cache);
    const programId = state.programs[0].id;
    await press(loopButton(members(page.root)[0]));
    await until(() => log.length > 0);
    const remembered = cache.read({
      characterId: 1,
      programId,
      mapId: "forest",
    });
    const unsolvedSeeds = remembered.results.filter(
      (kind) => kind !== "solved",
    ).length;
    assert.ok(
      unsolvedSeeds > 0,
      "precondition: the default program does not solve all twelve seeds of Las",
    );
    assert.deepEqual(
      log,
      ["act"],
      "one act judges and remembers, nothing starts",
    );
    assert.equal(store.taken.length, 0, "the judging takes no result");
    assert.equal(remembered.results.length, 12);
    assert.equal(
      markOf(members(page.root)[0]),
      `${12 - unsolvedSeeds} z 12`,
      "the judging is remembered beside the list",
    );
    assert.deepEqual(loopStand(members(page.root)[0]), {
      text: "Puść mimo to",
      sentence: `Na ${unsolvedSeeds} z 12 ziaren program mapy nie rozwiązuje.`,
    });

    await press(loopButton(members(page.root)[0]));
    assert.deepEqual(
      log,
      ["act", ["startLoop", { mapId: "forest", characterId: 1, programId }]],
      "the second click is a start of the store and no judging",
    );
    await inAct(() => instance.dispose());
  });
});

// --- focus and the screen's life -----------------------------------------------------------

// The button that was pressed turns inactive or leaves, so the focus goes to its neighbour. „Puść w
// pętlę” judges first (D-243), so the loop starts, and „Zatrzymaj” stands, after the judging.
test("after „Puść w pętlę” the focus goes to that character's „Zatrzymaj”, and after „Zatrzymaj” to its „Wejdź”", async () => {
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob"));
    const looping = { ...idle, loops: { 1: LOOP } };
    const { document } = page;
    const { screen } = await mount(page, propsOf(idle, "forest"), {
      judge: () => judgedOf(),
      startLoop: (shown) => shown.update(propsOf(looping, "forest")),
      stop: (shown) => shown.update(propsOf(idle, "forest")),
    });
    const loop = buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las");
    loop.focus();
    assert.equal(document.activeElement, loop);
    await press(loop);
    await until(
      () => buttonLabelled(page.root, "Zatrzymaj: Ala") !== undefined,
    );
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ala");
    assert.ok(stop, "„Zatrzymaj” stands once the earning loop runs");
    assert.equal(document.activeElement, stop);
    await press(stop);
    assert.equal(
      document.activeElement,
      buttonLabelled(page.root, "Wejdź: Ala, mapa Las"),
    );
    // A later draw does not pull the focus back.
    const bobsList = page.root.querySelector(
      'select[aria-label="Program: Bob"]',
    );
    bobsList.focus();
    await inAct(() => screen.update(propsOf(idle, "forest", NOW + MINUTE)));
    assert.equal(document.activeElement, bobsList);
  });
});

// The styleguide's rule "Focus does not fall to the page" gives the focus back only where the pressed
// button held it: the earning loop the judging starts at once takes no focus that stood elsewhere at the
// click, as the judging that does not start takes none.
test("an earning loop that „Puść w pętlę” starts at once takes no focus that stood elsewhere at the click", async () => {
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob"));
    const looping = { ...idle, loops: { 1: LOOP } };
    const { document } = page;
    await mount(page, propsOf(idle, "forest"), {
      judge: () => judgedOf(),
      startLoop: (shown) => shown.update(propsOf(looping, "forest")),
    });
    const bobsList = page.root.querySelector(
      'select[aria-label="Program: Bob"]',
    );
    bobsList.focus();
    await press(buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las"));
    await until(
      () => buttonLabelled(page.root, "Zatrzymaj: Ala") !== undefined,
    );
    assert.equal(document.activeElement, bobsList);
  });
});

// D-243 (the styleguide's rule "Focus does not fall to the page"): the page's store redraws the other
// screens with `flushSync` while it starts the earning loop, and that flush takes the screen's own queued
// updates with it, so the second click must not leave an update queued before the loop is drawn.
test("the focus goes to „Zatrzymaj” after the second click, „Puść mimo to”, also where starting the earning loop redraws another screen on its way", async () => {
  // decision: D-243 "Otherwise the new result stands under the character in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob"));
    const looping = { ...idle, loops: { 1: LOOP } };
    const { document } = page;
    const host = document.createElement("div");
    page.root.append(host);
    const other = createRoot(host);
    const { calls } = await mount(page, propsOf(idle, "forest"), {
      judge: () => MIXED,
      startLoop: (shown) => {
        // What the store does on its way: it redraws another root synchronously, which flushes what
        // the maps screen has queued, before it draws the maps screen itself.
        flushSync(() => other.render(createElement("p", null, "redrawn")));
        shown.update(propsOf(looping, "forest"));
      },
    });
    const loop = buttonLabelled(page.root, "Puść w pętlę: Ala, mapa Las");
    loop.focus();
    await press(loop);
    await until(() => calls.length === 1);
    const second = buttonLabelled(page.root, "Puść mimo to: Ala, mapa Las");
    assert.ok(second, "precondition: the second click stands");
    second.focus();
    await press(second);
    assert.equal(countOf(calls, "startLoop"), 1);
    assert.equal(
      document.activeElement,
      buttonLabelled(page.root, "Zatrzymaj: Ala"),
      "the focus is on „Zatrzymaj”, not on the page",
    );
  });
});

// Another character's manual map run keeps „Wejdź” inactive after the stop, which no focus can reach.
test("after „Zatrzymaj” with „Wejdź” inactive the focus goes to the character's list „Program:”", async () => {
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const running = send(base, { mapId: "forest", characterId: 2 }, 1).state;
    const looping = { ...running, loops: { 1: LOOP } };
    const { document } = page;
    await mount(page, propsOf(looping, "forest"), {
      stop: (shown) => shown.update(propsOf(running, "forest")),
    });
    await press(buttonLabelled(page.root, "Zatrzymaj: Ala"));
    assert.equal(
      document.activeElement,
      page.root.querySelector('select[aria-label="Program: Ala"]'),
    );
  });
});

test("update draws the screen anew and keeps the controls, focus, and dispose takes the screen out of the page", async () => {
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(state, "forest"));
    const list = page.root.querySelector("select");
    const enter = buttonLabelled(page.root, "Wejdź: Ala, mapa Las");
    await inAct(() => screen.update(propsOf(state, "forest", NOW + HOUR)));
    assert.equal(
      page.root.querySelector("select"),
      list,
      "the same list stays",
    );
    assert.equal(
      buttonLabelled(page.root, "Wejdź: Ala, mapa Las"),
      enter,
      "the same button stays",
    );
    await inAct(() => screen.focus());
    assert.equal(page.document.activeElement, screen.element);
    await inAct(() => screen.dispose());
    assert.equal(page.root.querySelector(".maps-who"), null);
    assert.equal(screen.element.isConnected, false);
    // An update after the disposal draws nothing and fails nothing.
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.equal(screen.element.querySelector(".maps-who"), null);
  });
});
