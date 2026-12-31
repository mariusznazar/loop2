// The card „Wyślij na wyprawę” of the page of a map (D-329, D-505, D-217, D-287, D-170, D-180, D-188, D-440,
// D-441, D-439, D-506, D-489, D-274, D-499, D-243, D-490, D-326, D-327) on jsdom through tests/view/page-document.mjs (D-264), drawn by the
// screen Mapy under `#/mapy/{map}`: a tile for each character with its picture, name and line, the pick and
// its passing on, the list „Program” with the mark of the judging remembered, „Wejdzie: …”, the `warning`
// lines (the clipped plan, the items that do not go in and what the picked character cannot make of the
// order, the last two held by entry-warnings.test.mjs and order-maker-warning.test.mjs), the main button, the line of the practice with „Oceń na 12 ziarnach” and „Puść w pętlę” beside it and
// the result under the buttons, the earning loop at once or at the second click, „Puść mimo to”, the pick that
// passes on and the focus after the loop, the sentence of a manual map run that waits, and the card with no
// pick, and the card held in the window with the area of its result (D-504) and the bar of the phone (D-329),
// which replaces the bar „Wejdź — wybierz postać” whose cases maps-screen.test.mjs lost. The words of the
// tiles and the pick are the pure functions of send-lines.test.mjs and those of the
// judging of judging-lines.test.mjs; here stand what the card draws of them, in which roles and with what an
// act hands the page. Where the card lies in a real window, at the two sizes, is the browser check's (D-88): jsdom
// lays nothing out and leaves the blocks of `@media` out.
import {
  assert,
  drawnPictures,
  fire,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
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
  completedByAll,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const HOUR = 60 * 60_000;
const RUN_SENTENCE =
  "Przejście na mapie Las jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.";
const RUN_LINK = "Wróć do niego i je zakończ, żeby wysłać postać.";
const PAYS = "Za pierwsze rozwiązanie tej mapy dostanie wprawę.";
const PAID = "Tę mapę już rozwiązała: przejście nie da jej wprawy.";

// --- the page ------------------------------------------------------------------------------

/** A new game whose team holds the named characters, numbered from 1 in the order given. */
function newTeamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return state;
}

/** The same game with the first map, Skraj lasu, solved, which opens Las. */
const teamOf = (...names) => withEdgeSolved(newTeamOf(...names));

/** The state with Las solved, each character having completed it. */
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

/** `state` with the team's resurrection spent by `usesSpent` uses, the next returning at `nextReturnAtMs`. */
const withUses = (state, usesSpent, nextReturnAtMs) => ({
  ...state,
  team: {
    ...state.team,
    resurrectionUsesSpent: usesSpent,
    resurrectionNextReturnAtMs: nextReturnAtMs,
  },
});

/** The earning loop of a character on Las. */
const LOOP = {
  runNumber: 3,
  completed: 2,
  run: { mapId: "forest", minute: 212 },
};

/** `state` with the characters of the given ids in an earning loop. */
const looping = (state, ...ids) => ({
  ...state,
  loops: Object.fromEntries(ids.map((id) => [id, LOOP])),
});

/** What the page gives the screen: the state, the moment, the map and the way to read a judging remembered. */
const propsOf = (state, mapId = null, nowMs = NOW, cache = null) => ({
  state,
  nowMs,
  mapId,
  readRecord: (ids) => cache?.read(ids, state) ?? null,
  readMapRecord: () => null,
});

/** A game where a manual map run of character 1 on Las waits in a pause. */
const waitingRun = (state) =>
  setPaused(send(state, { mapId: "forest", characterId: 1 }, 1).state, true)
    .state;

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

/**
 * Builds the screen in the page's body; `calls` lists what the screen handed the page, and `reaction` names a
 * function per control that runs after the call is recorded and gives the control's answer, as the page does.
 */
async function mount({ root }, props, reaction = {}) {
  const calls = [];
  let screen = null;
  const controls = Object.fromEntries(
    ["pick", "enter", "startLoop", "judge"].map((name) => [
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
const tiles = (root) => all(root, ".send-card .pick-tile");
const tileOf = (root, name) =>
  tiles(root).find((tile) => text(tile, ".pick-cell-name") === name);
/** The classes of the children of an element, the first of each, in the order they stand. */
const kinds = (element) =>
  [...element.children].map((child) => child.className.split(" ")[0]);
const mainButton = (root) => root.querySelector(".send-card-enter button");
/** The names of the tiles that stand picked. */
const pickedNames = (root) =>
  tiles(root)
    .filter((tile) => tile.getAttribute("aria-pressed") === "true")
    .map((tile) => text(tile, ".pick-cell-name"));

/**
 * Puts the game's stylesheets in the page and gives a reader of the last value their plain rules declare
 * for an element as the first of `properties` a rule holds, or null: jsdom drops a declaration that holds
 * `var()` in a shorthand from its computed style. Blocks of `@media` are left out, as jsdom leaves them out.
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

/**
 * As the reader `styledBy` gives, over the stylesheets `styledBy` put in the page, for a window that meets
 * each condition of `medias`: the rules of the blocks of `@media` with those conditions count with the plain
 * rules, in the order they stand, as a browser counts them in such a window; jsdom applies none of them.
 */
function declaredIn({ document }, medias) {
  const rules = [...document.styleSheets[0].cssRules].flatMap((rule) => {
    if (rule.media === undefined) return [rule];
    return medias.includes(rule.media.mediaText) ? [...rule.cssRules] : [];
  });
  return (element, ...properties) => {
    let last = null;
    for (const rule of rules) {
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

// --- the empty team and the card with no pick --------------------------------------------------

// D-329: a team with no character has the sentence in the card and the inactive „Wejdź →”, with no list of a
// program and no line of a picked character. Catches a card that stands with no sentence, a list or a line
// drawn for nobody, and a main button that stands active or carries a name.
test("a team with no character reads the sentence of D-329 under the heading and the main button stands inactive as „Wejdź →”, with no list and no lines of a character", async () => {
  // decision: D-329 "„Wejdź jako {imię} →” opens the screen of the map run of the picked character, „Puść w pętlę” leaves the player on the page, and a team with no character has in the card the sentence „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”"
  // decision: D-329 "Where no character takes a pick, or the team has none, the card holds no pick, no list of the program and none of the lines of a picked character"
  // decision: D-51 "A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map"
  await withPage(async (page) => {
    await mount(page, propsOf(withEdgeSolved(newGame()), "forest"));
    assert.equal(text(page.root, ".send-card-heading"), "Wyślij na wyprawę");
    assert.equal(
      text(page.root, ".send-card-empty"),
      "Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.",
    );
    assert.deepEqual(tiles(page.root), []);
    for (const gone of [
      "select",
      ".send-card-enters",
      ".send-card-practice",
      ".send-card-judge",
      ".send-card-run-note",
    ])
      assert.equal(page.root.querySelector(gone), null, `no ${gone}`);
    const button = mainButton(page.root);
    assert.equal(button.textContent, "Wejdź →");
    assert.equal(button.disabled, true);
  });
});

// D-329, D-505: where each character is in an earning loop or in the manual map run the card holds no pick:
// the tiles stand dimmed, each with where its character is, and the main button stands inactive as „Wejdź →”.
// Catches a card that picks a tile that takes no pick, a list or a line left for nobody, and a main button
// that names a character.
test("where no character takes a pick the card holds no list and no lines, the tiles stand dimmed and the main button stands inactive as „Wejdź →”", async () => {
  // decision: D-329 "Where no character takes a pick, or the team has none, the card holds no pick, no list of the program and none of the lines of a picked character"
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop: „Przejście: {mapa}” while the manual map run of its character goes on or waits in a pause, „Przejście: {mapa} · postać zginęła” or „Przejście: {mapa} · mapa rozwiązana” once that map run has ended and waits for „Restart” or „Zakończ”,"
  await withPage(async (page) => {
    const state = solved(looping(teamOf("Ala", "Bob"), 1, 2));
    const { calls } = await mount(page, propsOf(state, "forest"));
    assert.deepEqual(pickedNames(page.root), []);
    assert.deepEqual(
      tiles(page.root).map((tile) => tile.classList.contains("greyed")),
      [true, true],
    );
    assert.deepEqual(
      tiles(page.root).map((tile) => text(tile, ".pick-cell-line")),
      ["Pętla: Las · wskrzeszenia 3 z 3", "Pętla: Las · wskrzeszenia 3 z 3"],
    );
    for (const gone of [
      "select",
      ".send-card-enters",
      ".send-card-practice",
      ".send-card-judge",
      ".send-card-run-note",
      ".pick-cell-mark-dot",
    ])
      assert.equal(page.root.querySelector(gone), null, `no ${gone}`);
    assert.equal(mainButton(page.root).textContent, "Wejdź →");
    assert.equal(mainButton(page.root).disabled, true);
    await press(tiles(page.root)[0]);
    assert.deepEqual(
      pickedNames(page.root),
      [],
      "a tile that takes no pick takes none",
    );
    assert.deepEqual(calls, []);
  });
});

// --- the tiles ---------------------------------------------------------------------------------

// D-329, D-54, D-217, D-272: a tile for each character in the order of creation, a button with the picture,
// the name, the line of where the character is and the round mark at the right, the line with no dot before
// it. Catches a tile missing, tiles out of the order of creation, a line of another character, a dot before
// the line, and a tile with no picture or one read aloud.
test("the card holds a tile for each character in the order of creation: its picture, its name, its line of where it is and its resurrection with no dot, and the round mark of the pick", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick"
  // decision: D-329 "The line of a tile, with the words of D-447 a tile that takes no pick shows (D-505), is no line of what the character does (D-447), so no dot „●” stands before it (D-447)."
  // decision: D-54 "The characters of the team stand on its list in the order they were created"
  // decision: D-217 "The tile of a character in the card „Wyślij na wyprawę” of the page of a map (D-329) shows, from the character's creation, „wskrzeszenia {u} z {c}” after its state, as „W obozie · wskrzeszenia 3 z 3”, in `text-secondary` while a use is left and in `danger` at zero uses."
  await withPage(async (page) => {
    await mount(page, propsOf(solved(teamOf("Ala", "Bob", "Cyryl")), "forest"));
    const list = tiles(page.root);
    assert.deepEqual(
      list.map((tile) => text(tile, ".pick-cell-name")),
      ["Ala", "Bob", "Cyryl"],
    );
    for (const tile of list) {
      assert.equal(tile.tagName, "BUTTON");
      assert.equal(tile.getAttribute("type"), "button");
      assert.equal(
        text(tile, ".pick-cell-line"),
        "W obozie · wskrzeszenia 3 z 3",
      );
      assert.equal(
        tile.textContent.includes("●"),
        false,
        "no dot before the line",
      );
      assert.ok(tile.querySelector(".pick-cell-mark"), "the round mark");
      const picture = tile.querySelector(
        ".pick-cell-picture .character-portrait.character-portrait-tile",
      );
      assert.ok(picture, "the picture of the character on the tile");
      assert.equal(picture.getAttribute("aria-hidden"), "true");
      assert.equal(picture.style.backgroundImage, "", "no sheet behind it");
    }
  });
});

// Catches a tile that draws the figure of another archetype, the mage's, for a craftsman.
test("a craftsman stands as the craftsman on its tile", async () => {
  // decision: D-550 "Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const state = teamOf("Ala");
    const [ala] = state.team.characters;
    const characters = [{ ...ala, archetypeId: "craftsman" }];
    const craftsman = { ...state, team: { ...state.team, characters } };
    await mount(page, propsOf(craftsman, "forest"));
    await settle();
    assert.deepEqual(drawnOn(tiles(page.root)[0].querySelector("canvas")), [
      "craftsman-body.png",
      "craftsman-start-head.png",
      "craftsman-start-legs.png",
      "craftsman-start-torso.png",
    ]);
  });
});

// Catches a tile whose picture draws the starting clothes whatever the tiles of the gear hold, keeps the
// dress of the moment the card was first drawn, shows one character's gear on another's tile, or leaves a
// tile that takes no pick undressed.
test("the picture on each tile wears what the tiles of that character's gear show, on a tile that takes no pick too, and follows a change of them", async () => {
  // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run and in a fight what the turn shown leaves on it (D-830)."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const state = looping(teamOf("Ala", "Bob"), 2);
    const [ala, bob] = state.team.characters;
    const geared = (first, second) => ({
      ...state,
      team: {
        ...state.team,
        characters: [
          { ...ala, gear: { ...ala.gear, ...first } },
          { ...bob, gear: { ...bob.gear, ...second } },
        ],
      },
    });
    const { screen } = await mount(
      page,
      propsOf(geared({}, { head: "fiberCap" }), "forest"),
    );
    await settle();
    const worn = () =>
      tiles(page.root).map((tile) =>
        drawnOn(tile.querySelector(".character-portrait-tile canvas")),
      );
    const starting = [
      "mage-body.png",
      "mage-start-head.png",
      "mage-start-legs.png",
      "mage-start-torso.png",
    ];
    const capped = [
      "mage-body.png",
      "mage-fiber-cap.png",
      "mage-start-legs.png",
      "mage-start-torso.png",
    ];
    assert.deepEqual(worn(), [starting, capped]);
    await inAct(() =>
      screen.update(propsOf(geared({ head: "fiberCap" }, {}), "forest")),
    );
    assert.deepEqual(worn(), [capped, starting]);
  });
});

// D-217, D-505, D-42: a tile that takes a pick reads its line in text-secondary and „wskrzeszenia 0 z {c}”
// in danger; a tile that takes none reads the whole line in text-disabled, at zero uses too. Catches a
// tile dimmed by opacity, a line in text-secondary or danger on a tile that takes no pick, and a zero in
// text-secondary on a tile that takes one.
test("the line of a tile that takes a pick stands in text-secondary and in danger at zero uses, and the whole line of a tile that takes none in text-disabled, at zero uses too", async () => {
  // decision: D-217 "The tile of a character in the card „Wyślij na wyprawę” of the page of a map (D-329) shows, from the character's creation, „wskrzeszenia {u} z {c}” after its state, as „W obozie · wskrzeszenia 3 z 3”, in `text-secondary` while a use is left and in `danger` at zero uses."
  // decision: D-217 "Those two roles hold on a tile that takes a pick; on a tile that takes no pick (D-505) the whole line of where the character is, „wskrzeszenia {u} z {c}” included, stands in `text-disabled`, as every text of that tile does, at zero uses too."
  await withPage(async (page) => {
    const declared = styledBy(page);
    const state = looping(teamOf("Ala", "Bob"), 2);
    const { screen } = await mount(page, propsOf(state, "forest"));
    const [ala, bob] = tiles(page.root);
    assert.equal(
      declared(ala.querySelector(".pick-cell-line"), "color"),
      "var(--text-secondary)",
    );
    assert.equal(
      bob.querySelector(".send-card-line-part.danger"),
      null,
      "uses are left",
    );
    assert.equal(
      declared(bob.querySelector(".send-card-line-part"), "color"),
      "var(--text-disabled)",
    );
    const spent = withUses(state, 3, NOW + 8 * HOUR);
    await inAct(() => screen.update(propsOf(spent, "forest")));
    const [aliceAtZero, bobAtZero] = tiles(page.root);
    assert.equal(
      text(aliceAtZero, ".pick-cell-line"),
      "W obozie · wskrzeszenia 0 z 3",
    );
    assert.equal(
      text(aliceAtZero, ".send-card-line-part.danger"),
      "wskrzeszenia 0 z 3",
      "the zero alone stands in danger",
    );
    assert.equal(
      declared(
        aliceAtZero.querySelector(".send-card-line-part.danger"),
        "color",
      ),
      "var(--danger)",
    );
    assert.equal(
      text(bobAtZero, ".pick-cell-line"),
      "Pętla: Las · wskrzeszenia 0 z 3",
    );
    assert.equal(bobAtZero.querySelector(".send-card-line-part.danger"), null);
    for (const part of all(bobAtZero, ".send-card-line-part"))
      assert.equal(declared(part, "color"), "var(--text-disabled)");
  });
});

// D-505, D-42: the tile that takes no pick is dimmed by its roles: its name and frame in text-disabled and
// its picture darkened, on the same background as every tile, with no opacity anywhere. Catches a tile
// dimmed by the opacity of the whole tile, which takes its line below 4.5:1.
test("a tile that takes no pick stands dimmed by its roles with its picture darkened, on the background every tile has, and no rule gives it an opacity", async () => {
  // decision: D-505 "The tile of a character that takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329) stands dimmed by its roles, with no opacity: its texts and its frame stand in `text-disabled` and the picture of its character darkened."
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick; the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands."
  await withPage(async (page) => {
    const declared = styledBy(page);
    await mount(page, propsOf(looping(teamOf("Ala", "Bob"), 2), "forest"));
    const [ala, bob] = tiles(page.root);
    assert.ok(bob.classList.contains("greyed"));
    assert.equal(bob.getAttribute("aria-disabled"), "true");
    assert.equal(declared(bob, "color"), "var(--text-disabled)");
    assert.equal(declared(bob, "border-color"), "var(--text-disabled)");
    assert.equal(
      declared(bob.querySelector(".pick-cell-picture"), "filter"),
      "brightness(var(--character-tile-picture-dim))",
    );
    assert.equal(
      declared(ala.querySelector(".pick-cell-picture"), "filter"),
      null,
    );
    for (const tile of [ala, bob]) {
      assert.equal(declared(tile, "--pick-cell-fill"), "var(--highlight)");
      for (const part of [tile, ...all(tile, "*")])
        assert.equal(declared(part, "opacity"), null, "no opacity");
    }
  });
});

// D-505, D-287, D-329: the words a tile that takes no pick gives of where its character is: an earning loop, a
// map run that goes on or waits, one that ended in death, with no dot „●” anywhere on the tile. Catches the
// words of the mockup, a minute or a number of the loop on the tile, the ending of a map run left out, and a
// dot before the line of a tile that takes no pick.
test("a tile that takes no pick says where its character is: „Pętla: Las”, „Przejście: Las” and „Przejście: Las · postać zginęła”, then „ · wskrzeszenia 3 z 3”, with no dot", async () => {
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop: „Przejście: {mapa}” while the manual map run of its character goes on or waits in a pause, „Przejście: {mapa} · postać zginęła” or „Przejście: {mapa} · mapa rozwiązana” once that map run has ended and waits for „Restart” or „Zakończ”,"
  // decision: D-329 "The line of a tile, with the words of D-447 a tile that takes no pick shows (D-505), is no line of what the character does (D-447), so no dot „●” stands before it (D-447)."
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const { screen } = await mount(page, propsOf(looping(base, 1), "forest"));
    const lines = () =>
      tiles(page.root).map((tile) => text(tile, ".pick-cell-line"));
    /** Ala's tile, which takes no pick, stands with no dot anywhere on it. */
    const noDot = (state) => {
      const ala = tileOf(page.root, "Ala");
      assert.ok(ala.classList.contains("greyed"), `${state}: it takes no pick`);
      assert.equal(ala.textContent.includes("●"), false, `${state}: no dot`);
    };
    assert.deepEqual(lines(), [
      "Pętla: Las · wskrzeszenia 3 z 3",
      "W obozie · wskrzeszenia 3 z 3",
    ]);
    noDot("in an earning loop");
    const running = send(base, { mapId: "forest", characterId: 1 }, 1).state;
    await inAct(() => screen.update(propsOf(running, "forest")));
    assert.equal(lines()[0], "Przejście: Las · wskrzeszenia 3 z 3");
    noDot("in a map run that goes on");
    await inAct(() => screen.update(propsOf(waitingRun(base), "forest")));
    assert.equal(lines()[0], "Przejście: Las · wskrzeszenia 3 z 3");
    noDot("in a map run that waits");
    await inAct(() => screen.update(propsOf(endedRun(base), "forest")));
    assert.match(
      lines()[0],
      /^Przejście: Las · postać zginęła · wskrzeszenia \d z 3$/,
    );
    noDot("in a map run that ended");
    assert.equal(lines()[1], "W obozie · wskrzeszenia 3 z 3");
  });
});

// --- the pick ------------------------------------------------------------------------------------

// D-329: the card opens with the first character that takes a pick, stands it in the frame `selected` with the
// dot in the round mark, and a click on a tile that takes a pick picks it. Catches a card that picks the
// first character whatever it takes, a pick that leaves two tiles picked, and a frame of the wrong role.
test("the card opens with the first character that takes a pick and a click on a tile that takes one picks it, the picked tile in the frame selected with the dot in its mark", async () => {
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick; the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands."
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`"
  await withPage(async (page) => {
    const declared = styledBy(page);
    await mount(
      page,
      propsOf(solved(looping(teamOf("Ala", "Bob", "Cyryl"), 1)), "forest"),
    );
    assert.deepEqual(pickedNames(page.root), ["Bob"], "Ala takes no pick");
    assert.deepEqual(
      tiles(page.root).map(
        (tile) => tile.querySelector(".pick-cell-mark-dot") !== null,
      ),
      [false, true, false],
    );
    await press(tileOf(page.root, "Cyryl"));
    assert.deepEqual(pickedNames(page.root), ["Cyryl"]);
    const picked = tileOf(page.root, "Cyryl");
    assert.ok(picked.classList.contains("selected"));
    assert.equal(declared(picked, "border-color"), "var(--selected)");
    assert.equal(
      tileOf(page.root, "Bob").classList.contains("selected"),
      false,
    );
    assert.deepEqual(
      tiles(page.root).map(
        (tile) => tile.querySelector(".pick-cell-mark-dot") !== null,
      ),
      [false, false, true],
    );
    assert.equal(
      declared(picked.querySelector(".pick-cell-mark-dot"), "background"),
      "var(--accent)",
    );
  });
});

// D-329: the pick lives while the screen Mapy stands, under both addresses, and a screen built anew opens
// with the first character that takes a pick. Catches a pick kept by the card alone, which goes with the
// page of the map, and a pick that outlives the screen.
test("the pick lives while the screen stands, under both addresses, and a screen built anew picks the first character again", async () => {
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick; the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { screen } = await mount(page, propsOf(state, "forest"));
    await press(tileOf(page.root, "Bob"));
    await inAct(() => screen.update(propsOf(state)));
    assert.equal(
      page.root.querySelector(".send-card"),
      null,
      "the catalog stands",
    );
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.deepEqual(
      pickedNames(page.root),
      ["Bob"],
      "Bob is picked at another map",
    );
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.deepEqual(pickedNames(page.root), ["Bob"]);
    await inAct(() => screen.dispose());
    await mount(page, propsOf(state, "forest"));
    assert.deepEqual(pickedNames(page.root), ["Ala"]);
  });
});

// D-329: where the picked character stops taking a pick the pick passes to the first character that takes
// one, and does not go back to the first when it takes a pick again. Catches a pick left on a dimmed tile,
// a pick that never passes, and a pick that jumps back to a character the player left.
test("where the picked character stops taking a pick the pick passes to the first character that takes one, with its program and its lines, and it does not go back", async () => {
  // decision: D-329 "Where the picked character stops taking a pick, as after „Puść w pętlę”, the pick passes to the first character of D-54 that takes one, with its program and lines."
  await withPage(async (page) => {
    const base = solved(createProgram(teamOf("Ala", "Bob", "Cyryl")).state);
    const [, second] = base.programs;
    const state = { ...base, mapPrograms: { 2: second.id } };
    const { screen } = await mount(page, propsOf(state, "forest"));
    await press(tileOf(page.root, "Bob"));
    assert.deepEqual(pickedNames(page.root), ["Bob"]);
    assert.equal(page.root.querySelector("select").value, String(second.id));
    await inAct(() => screen.update(propsOf(looping(state, 2), "forest")));
    assert.deepEqual(
      pickedNames(page.root),
      ["Ala"],
      "the first that takes a pick",
    );
    assert.equal(mainButton(page.root).textContent, "Wejdź jako Ala →");
    assert.equal(
      page.root.querySelector("select").value,
      String(state.programs[0].id),
      "the program of the character the pick passed to",
    );
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.deepEqual(
      pickedNames(page.root),
      ["Ala"],
      "Bob takes a pick again and stays unpicked",
    );
  });
});

// --- a manual map run that waits ---------------------------------------------------------------

// D-287, D-55: while a manual map run goes on, waits or has ended, the main button stands inactive whichever
// character is picked, the character of the map run takes no pick, and the sentence stands under the button
// with its second part a link to the screen of the map run. Catches a button that stays active, a sentence
// with no link or one that leads to the picked character, and a sentence that stays after „Zakończ”.
test("while a manual map run waits or has ended „Wejdź jako {imię} →” stands inactive for the character picked and the sentence under it links to the screen of that map run", async () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive and that map run's character takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329)."
  // decision: D-287 "Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”, and in the tab „Umiejętności” of the screen Postać of that map run's character alone „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” Wherever the sentence under „Wejdź jako {imię} →” stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run, `#/postac/{n}/przejscie` with {n} the number of the map run's character (D-281)."
  // decision: D-287 "„{imię}” in „Wejdź jako {imię} →” is the name of the character picked in the card."
  await withPage(async (page) => {
    const declared = styledBy(page);
    const base = solved(teamOf("Ala", "Bob"));
    const running = send(base, { mapId: "forest", characterId: 1 }, 1).state;
    const { screen } = await mount(page, propsOf(running, "forest"));
    for (const state of [running, waitingRun(base), endedRun(base)]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      assert.deepEqual(
        pickedNames(page.root),
        ["Bob"],
        "the map run's character takes no pick",
      );
      assert.equal(tileOf(page.root, "Ala").classList.contains("greyed"), true);
      assert.equal(mainButton(page.root).textContent, "Wejdź jako Bob →");
      assert.equal(mainButton(page.root).disabled, true);
      const note = page.root.querySelector(".send-card-run-note");
      assert.equal(note.textContent, RUN_SENTENCE);
      const links = all(note, "a");
      assert.equal(links.length, 1, "one link in the sentence");
      assert.equal(links[0].textContent, RUN_LINK);
      assert.equal(
        links[0].getAttribute("href"),
        "#/postac/1/przejscie",
        "the map run's character, not the one picked",
      );
      assert.equal(declared(links[0], "color"), "var(--text-secondary)");
      assert.equal(declared(note, "color"), "var(--text-secondary)");
      assert.equal(
        note.previousElementSibling.classList.contains("send-card-enter"),
        true,
        "the sentence stands under the main button",
      );
    }
    await inAct(() => screen.update(propsOf(base, "forest")));
    assert.equal(page.root.querySelector(".send-card-run-note"), null);
    assert.equal(mainButton(page.root).disabled, false);
  });
});

// D-287, D-329: where the character of the map run is the only one of the team, or every other is in an
// earning loop, the card holds no pick, the inactive „Wejdź →” stands with no name and the same sentence,
// its link included, under it. Catches a button named after the character that cannot be sent and a card
// that drops the sentence where no character is picked.
test("where the character of a waiting map run is the one that would be picked the card holds no pick and the sentence and its link stand under the inactive „Wejdź →”", async () => {
  // decision: D-287 "Where the card holds no picked character while such a map run waits or has ended, as where its character is the only one of the team or each other character is in an earning loop, the same sentence, its link included, stands under the inactive „Wejdź →” of the card (D-329)."
  await withPage(async (page) => {
    const alone = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(waitingRun(alone), "forest"));
    for (const state of [
      waitingRun(alone),
      endedRun(alone),
      looping(waitingRun(solved(teamOf("Ala", "Bob"))), 2),
    ]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      assert.deepEqual(pickedNames(page.root), []);
      assert.equal(mainButton(page.root).textContent, "Wejdź →");
      assert.equal(mainButton(page.root).disabled, true);
      assert.equal(text(page.root, ".send-card-run-note"), RUN_SENTENCE);
      assert.equal(
        page.root.querySelector(".send-card-run-note a").getAttribute("href"),
        "#/postac/1/przejscie",
      );
      for (const gone of [
        "select",
        ".send-card-enters",
        ".send-card-practice",
        ".send-card-judge",
      ])
        assert.equal(page.root.querySelector(gone), null, `no ${gone}`);
    }
  });
});

// --- the program, what enters, the button and the practice -----------------------------------------

// D-170: the list „Program” shows the program of the picked character in the order of the player's list,
// and a change hands the page the character and the program picked. Catches a list of another character
// than the picked one, and a pick handed for the wrong character.
test("the list „Program” is the picked character's, shows its program in the order of the player's list and a change hands the page the pick", async () => {
  // decision: D-170 "The map program is the one the character enters a map with, and the select list under the label „Program” in the card „Wyślij na wyprawę” of the page of a map shows and changes the same assignment for the character picked there (D-329)."
  // decision: D-170 "A character with no map program assigned to it, or with one gone from the list, has the first still on the player's list of these: the map program with which any character last entered a map; the first map program of the list"
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [first, second] = state.programs;
    const picked = { ...state, mapPrograms: { 2: second.id } };
    const { calls } = await mount(page, propsOf(picked, "forest"));
    assert.equal(
      all(page.root, "select").length,
      1,
      "one list, the picked character's",
    );
    assert.equal(text(page.root, ".send-card-program-label"), "Program");
    // The list stands under its label, as the mockup draws it, with the judging remembered beside the list.
    assert.deepEqual(kinds(page.root.querySelector(".send-card-program")), [
      "send-card-program-label",
      "send-card-program-pick",
    ]);
    assert.deepEqual(
      kinds(page.root.querySelector(".send-card-program-pick")),
      ["select-list"],
    );
    let list = page.root.querySelector("select");
    assert.equal(list.getAttribute("aria-label"), "Program: Ala");
    assert.deepEqual(
      [...list.options].map((option) => option.textContent),
      [first.name, second.name],
    );
    assert.equal(list.value, String(first.id));
    await inAct(() => {
      list.value = String(second.id);
      fire(list, "change");
    });
    assert.deepEqual(calls, [["pick", 1, second.id]]);
    await press(tileOf(page.root, "Bob"));
    list = page.root.querySelector("select");
    assert.equal(list.getAttribute("aria-label"), "Program: Bob");
    assert.equal(list.value, String(second.id), "the program picked for Bob");
  });
});

// D-180, D-329: „Wejdzie: …” stands for the picked character, save while a program that waits for its whole
// set lacks a part of it (D-1022); it is what a send takes from the chest,
// at a map solved or not, and „nic” where it takes none. Catches a line that stands only where less enters,
// one that reads the plan and not the chest, and one for another character than the picked one.
test("„Wejdzie: …” is what a send takes from the chest for the picked character, at an unsolved map and at a solved one alike, and „nic” where it takes none", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included"
  // decision: D-180 "The page of a map shows what of the plan enters (D-329)."
  // decision: D-189 "A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179)."
  await withPage(async (page) => {
    const declared = styledBy(page);
    const plan = {
      take: [
        { item: "stick", count: 6 },
        { item: "berry", count: 4 },
      ],
      bring: [],
    };
    const bare = withPlan(teamOf("Ala"), plan);
    const entering = () => text(page.root, ".send-card-enters");
    const { screen } = await mount(
      page,
      propsOf(withChest(bare, { stick: 2 }), "forest"),
    );
    assert.equal(entering(), "Wejdzie: patyk 2", "the chest holds two sticks");
    assert.equal(
      declared(page.root.querySelector(".send-card-enters"), "color"),
      "var(--text-secondary)",
    );
    await inAct(() => screen.update(propsOf(withChest(bare, {}), "forest")));
    assert.equal(entering(), "Wejdzie: nic", "an empty chest gives nothing");
    await inAct(() =>
      screen.update(propsOf(solved(withChest(bare, { stick: 2 })), "forest")),
    );
    assert.equal(
      entering(),
      "Wejdzie: patyk 2",
      "a solved map takes from the chest too",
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

// D-188, D-64: the height of the backpack, raised by the item worn on „Plecy”, is what „Wejdzie: …” and the
// clipped-plan line read; no map of the data cuts a plan today, so the case gives Las an entry cap for its
// length. Catches a line that reads the carrying capacity alone.
test("the height of the backpack, raised by the item worn on „Plecy”, is what „Wejdzie: …” and the clipped-plan warning read", async () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  // decision: D-64 "The carrying capacity of a new character is 15 places"
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} miejsc.” in `warning`, „miejsc” taking the form its number asks for, stands when its entry cap is below the smaller of the places that the things of the take list of that character's chosen program take together, without the items the map's list keeps out (D-187), and the height of the character's backpack (D-64)."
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
      const enters = () => text(page.root, ".send-card-enters");
      const warning = () =>
        page.root.querySelector(".trip-warning")?.textContent;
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
        "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 18 miejsc.",
      );
    } finally {
      MAPS.forest = map;
    }
  });
});

// D-188, D-179: a map that cuts the plan shows the line and what enters cut, between „Wejdzie: …” and the
// main button, and a plan that fits shows no line. Catches a line in the wrong place and one that stays.
test("a map that cuts the plan shows the clipped-plan line and what enters cut, in the order of the card", async () => {
  // decision: D-179 "The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand"
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} miejsc.” in `warning`, „miejsc” taking the form its number asks for, stands when its entry cap is below the smaller of the places that the things of the take list of that character's chosen program take together, without the items the map's list keeps out (D-187), and the height of the character's backpack (D-64)."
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
      const card = page.root.querySelector(".send-card");
      assert.equal(
        text(card, ".trip-warning"),
        "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 5 miejsc.",
      );
      assert.equal(text(card, ".send-card-enters"), "Wejdzie: patyk 5");
      assert.deepEqual(kinds(card), [
        "send-card-heading",
        "send-card-tiles",
        "send-card-program",
        "send-card-enters",
        "trip-warning",
        "send-card-enter",
        "send-card-foot",
      ]);
      await inAct(() =>
        screen.update(
          propsOf(withPlan(state, { take: [], bring: [] }), "forest"),
        ),
      );
      assert.equal(
        page.root.querySelector(".trip-warning"),
        null,
        "a plan that fits stands with no line",
      );
    });
  } finally {
    for (const key of Object.keys(MAPS.forest)) delete MAPS.forest[key];
    Object.assign(MAPS.forest, copy);
  }
});

// D-329, D-274, D-53: „Wejdź jako {imię} →” is the main button in the larger size, a button that sends no form;
// its click hands the page the picked character, the map and the program its list shows, and a character that
// is not picked is not sent. Catches a button of another look, one that sends the first character whoever is
// picked, and one active while a character takes no pick.
test("„Wejdź jako {imię} →” is the large main button, and its click hands the page the picked character, the map and the program its list shows", async () => {
  // decision: D-329 "„Wejdź jako {imię} →” opens the screen of the map run of the picked character"
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę”"
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [, second] = state.programs;
    const picked = { ...state, mapPrograms: { 2: second.id } };
    const { calls } = await mount(page, propsOf(picked, "forest"));
    const button = mainButton(page.root);
    assert.equal(button.textContent, "Wejdź jako Ala →");
    assert.ok(button.classList.contains("main"), "the main look");
    assert.ok(button.classList.contains("large"), "in the larger size");
    assert.equal(button.getAttribute("type"), "button", "it submits no form");
    assert.equal(button.disabled, false);
    await press(tileOf(page.root, "Bob"));
    assert.equal(mainButton(page.root).textContent, "Wejdź jako Bob →");
    await press(mainButton(page.root));
    assert.deepEqual(calls, [["enter", 2, "forest", second.id]]);
  });
});

// D-499: the card stands framed in accent, a card of the screen's stack with the heading of a section, and the
// heading takes the focus once an earning loop starts where no character takes a pick, though it stands in no
// order of the keyboard.
// Catches a card framed in divider and a heading in the keyboard's order.
test("the card is framed in accent and its heading is a section heading that stands outside the order of the keyboard", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`"
  await withPage(async (page) => {
    const declared = styledBy(page);
    await mount(page, propsOf(teamOf("Ala"), "forest"));
    const card = page.root.querySelector(".send-card");
    assert.ok(card.classList.contains("card"));
    assert.equal(declared(card, "border-color"), "var(--accent)");
    assert.equal(
      card.closest(".map-page-side") !== null,
      true,
      "the right column",
    );
    assert.equal(
      card.parentElement.closest(".card"),
      null,
      "no card inside another",
    );
    const heading = card.querySelector(".send-card-heading");
    assert.equal(heading.tagName, "H3");
    assert.ok(heading.classList.contains("section-heading"));
    assert.equal(heading.getAttribute("tabindex"), "-1");
  });
});

// D-489, D-329: the line of the practice of the map stands under the button for the picked character, in
// text-secondary, in the form of that character's own completion of the map, not of what the account solved.
// Catches a line that reads the account's solved maps and one that reads the first character.
test("the line of the practice reads the picked character's own completion of the map, in text-secondary", async () => {
  // decision: D-489 "The page of a map shows, for the character picked in its card „Wyślij na wyprawę” (D-329), whether its completion would still pay practice."
  // decision: D-489 "In that card the line of the practice of the map reads „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” at a character that has not completed the map and „Tę mapę już rozwiązała: przejście nie da jej wprawy.” at one that has."
  await withPage(async (page) => {
    const declared = styledBy(page);
    const unsolved = teamOf("Ala", "Bob");
    const { screen } = await mount(page, propsOf(unsolved, "forest"));
    const practice = () => text(page.root, ".send-card-practice");
    assert.equal(practice(), PAYS, "a map no character completed");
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
    assert.equal(practice(), PAID);
    assert.equal(
      declared(page.root.querySelector(".send-card-practice"), "color"),
      "var(--text-secondary)",
    );
    await press(tileOf(page.root, "Bob"));
    assert.equal(practice(), PAYS, "Bob has not completed it");
  });
});

// --- the mark of the judging remembered beside the list ---------------------------------------------

const ACCOUNT = "acct-1";
const MADE = 1_000;

/** A storage backed by a map, as the browser's `Storage` answers. */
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
 * The judging cache of the account's game made at `MADE`, opened on `storage` with `state` as the loaded game; the
 * account and the moment the game was made may be given another, as another account or another game has them.
 */
function cacheOn(
  storage,
  state,
  { accountId = ACCOUNT, madeAtMs = MADE } = {},
) {
  const opened = { ...state, madeAtMs };
  const cache = openJudgingCache({
    accountId,
    state: opened,
    afterRefusedSave: false,
    storage,
  });
  return {
    ...cache,
    read: (ids, at = opened) => cache.read(ids, at),
    remember: (ids, given, at = opened) => cache.remember(ids, given, at),
  };
}

/** The record of a judging whose twelve results are of `kinds`, made for the program and the character as `state` holds them. */
function recordIn(state, [characterId, programId], kindList, equipment = []) {
  const character = state.team.characters.find(({ id }) => id === characterId);
  const saved = state.programs.find(({ id }) => id === programId);
  return {
    results: kindList,
    equipment,
    contentRevision: saved.contentRevision,
    contentFingerprint: contentFingerprint(saved.program),
    generation: character.generation,
  };
}

/** The kinds of twelve results, `solvedCount` of them solved and the rest undecided. */
const kindsOf = (solvedCount) =>
  Array.from({ length: 12 }, (_, at) =>
    at < solvedCount ? "solved" : "undecided",
  );

const ROLES = ["positive", "danger", "warning"];
const roleOf = (element) =>
  ROLES.filter((role) => element.classList.contains(role)).join(" ");
const markOf = (root) => {
  const mark = root.querySelector(".send-card-program .maps-who-mark");
  return mark === null ? null : [mark.textContent, roleOf(mark)];
};

// D-440: beside the list stands the judging remembered for the picked character, the program the list shows
// and the map of the page: the badge for twelve of twelve and „{n} z 12” for less. Catches a mark of another
// character, of another program or of another map, and a badge at less than twelve.
test("beside the list „Program” stands the badge for twelve of twelve and „{n} z 12” for less, for the picked character, the program the list shows and the map of the page", async () => {
  // decision: D-440 "Beside the list „Program” in the card „Wyślij na wyprawę” stands the judging remembered for the picked character, the program the list shows and the map of the page (D-329): the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const base = solved(createProgram(teamOf("Ala", "Bob")).state);
    const [first, second] = base.programs;
    const cache = cacheOn(mapStorage(), base);
    const on = (state, mapId) => propsOf(state, mapId, NOW, cache);
    const ids = (characterId, programId) => ({
      characterId,
      programId,
      mapId: "forest",
    });
    cache.remember(
      ids(1, first.id),
      recordIn(base, [1, first.id], kindsOf(12)),
    );
    const { screen } = await mount(page, on(base, "forest"));
    assert.deepEqual(
      markOf(page.root),
      ["szczelny: 12 z 12", "positive"],
      "Ala's list shows the judged program",
    );
    assert.equal(page.root.querySelector(".maps-who-mark-note"), null);
    await press(tileOf(page.root, "Bob"));
    assert.equal(markOf(page.root), null, "Bob has no judging");
    await press(tileOf(page.root, "Ala"));

    cache.remember(ids(1, first.id), recordIn(base, [1, first.id], kindsOf(9)));
    await inAct(() => screen.update(on(base, "forest")));
    assert.deepEqual(markOf(page.root), ["9 z 12", ""], "„{n} z 12” in text");

    // The list shows another program: the mark of the program judged does not stand.
    const picked = { ...base, mapPrograms: { 1: second.id } };
    await inAct(() => screen.update(on(picked, "forest")));
    assert.equal(markOf(page.root), null);
    cache.remember(
      ids(1, second.id),
      recordIn(base, [1, second.id], kindsOf(12)),
    );
    await inAct(() => screen.update(on(picked, "forest")));
    assert.deepEqual(markOf(page.root), ["szczelny: 12 z 12", "positive"]);

    // The judging was made on Las: no mark on another map.
    await inAct(() => screen.update(on(picked, "forestDeep")));
    assert.equal(markOf(page.root), null);
  });
});

// D-440: where the chest holds less than the judging took, the result stays with the note and the badge goes
// out; with more, the mark stands as it was. Catches a badge that stays over a stock the chest lacks.
test("where the chest holds less than the judging took the mark keeps its count with the note and loses its badge, and with more it stands as it was", async () => {
  // decision: D-440 "Where the chest holds less of an item than the judging took, the result stays with „oceniono z zapasem, którego dziś nie ma w skrzynce” beside it and the badge goes out, „12 z 12” standing in its place."
  await withPage(async (page) => {
    const declared = styledBy(page);
    const base = solved(teamOf("Ala"));
    const cache = cacheOn(mapStorage(), base);
    const programId = base.programs[0].id;
    cache.remember(
      { characterId: 1, programId, mapId: "forest" },
      recordIn(base, [1, programId], kindsOf(12), [
        { item: "berry", count: 4 },
      ]),
    );
    const on = (state) => propsOf(state, "forest", NOW, cache);
    const note = () =>
      page.root.querySelector(".send-card-program .maps-who-mark-note");
    const { screen } = await mount(page, on(withChest(base, { berry: 10 })));
    assert.deepEqual(markOf(page.root), ["szczelny: 12 z 12", "positive"]);
    assert.equal(
      declared(page.root.querySelector(".maps-who-mark"), "color"),
      "var(--positive)",
    );
    assert.equal(note(), null);
    await inAct(() => screen.update(on(withChest(base, { berry: 4 }))));
    assert.deepEqual(
      markOf(page.root),
      ["szczelny: 12 z 12", "positive"],
      "the chest holds just what it took",
    );
    await inAct(() => screen.update(on(withChest(base, { berry: 3 }))));
    assert.deepEqual(
      markOf(page.root),
      ["12 z 12", ""],
      "the badge goes out, the count stays",
    );
    assert.equal(
      note().textContent,
      "oceniono z zapasem, którego dziś nie ma w skrzynce",
    );
    assert.equal(roleOf(note()), "warning");
    assert.equal(declared(note(), "color"), "var(--warning)");
    assert.equal(
      declared(page.root.querySelector(".maps-who-mark"), "color"),
      "var(--text)",
    );
    await inAct(() => screen.update(on(withChest(base, { berry: 9 }))));
    assert.deepEqual(markOf(page.root), ["szczelny: 12 z 12", "positive"]);
    assert.equal(note(), null);
  });
});

// --- the judging of the program the list shows -----------------------------------------------------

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

/** The judging of three kinds: a death by cold, one by hunger, one by combat, an undecided seed and eight solved. */
const MIXED = judgedOf(
  death("cold", 37),
  death("hunger", 412),
  death("combat", 5),
  UNDECIDED,
);

const judgeButton = (root) => root.querySelector(".send-card-judge button");
const resultOf = (root) => root.querySelector(".judging-result");
const headingOf = (root) => text(root, ".judging-heading");

/**
 * Lets the page's timers run, inside one act, until `done()` holds: the screen draws the waiting button and
 * gives the browser a frame to paint it before it judges, so the judging comes later.
 */
async function until(done) {
  await inAct(async () => {
    for (let round = 0; round < 400 && !done(); round += 1)
      await new Promise((resolve) => setTimeout(resolve, 5));
  });
  assert.ok(done(), "the awaited moment came");
}

/**
 * Holds the animation frames of the page's window until the returned `release` runs them and lets the page's
 * timers run for 80 ms, inside one act. The screen asks the page to judge only after the browser has painted
 * the waiting button, a frame and then a task, and the frames come from the browser's clock, not the game's:
 * holding them makes a judging not yet made a state the case sets, which a slow run cannot pass before the
 * case acts (a frame of jsdom comes every 16 ms of real time). `release` fails where no frame was held, since
 * a case then set no such state.
 */
function holdFrames(window) {
  const held = [];
  const own = window.requestAnimationFrame;
  window.requestAnimationFrame = (callback) => held.push(callback);
  return () =>
    inAct(async () => {
      window.requestAnimationFrame = own;
      assert.ok(held.length > 0, "a frame of the page was held");
      for (const callback of held.splice(0)) callback(window.performance.now());
      await new Promise((resolve) => setTimeout(resolve, 80));
    });
}

// D-329, D-439, D-274: under the main button, in one row with the line of the practice, stands the button of a
// judging of the picked character, on a map not yet solved and on a solved one, as the action of a section.
// Catches a button at each character, one that stands only at a solved map, one that is no action of a
// section, one at the wrong place of the card, and one that names another character than the picked.
test("„Oceń na 12 ziarnach” stands under the main button beside the line of the practice at the picked character, on a map not yet solved and on a solved one, as the action of a section", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warnings of D-188 and D-327, the rules of the program the character will not carry out (D-1020), the main button „Wejdź jako {imię} →”, and under it the line of the practice of the map in `text-secondary` beside „Oceń na 12 ziarnach”"
  // decision: D-439 "A program can be judged on every map open to the player, a map not yet solved included"
  // decision: D-274 "The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ grupa” (D-304) of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card „Wyślij na wyprawę”."
  await withPage(async (page) => {
    const open = teamOf("Ala", "Bob");
    const { screen } = await mount(page, propsOf(open, "forest"));
    for (const state of [open, solved(open)]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      const buttons = all(page.root, ".send-card-judge button");
      assert.equal(buttons.length, 1, "one button, the picked character's");
      const [button] = buttons;
      assert.equal(button.textContent, "Oceń na 12 ziarnach");
      assert.equal(button.className, "button action", "an action of a section");
      assert.equal(button.getAttribute("type"), "button");
      assert.equal(button.disabled, false);
      assert.equal(
        button.getAttribute("aria-label"),
        "Oceń na 12 ziarnach: Ala, mapa Las",
      );
      const foot = page.root.querySelector(".send-card-foot");
      assert.deepEqual(
        kinds(foot).slice(0, 2),
        ["send-card-practice", "send-card-judge"],
        "the line of the practice and the button, in one row, „Puść w pętlę” after them where the character completed the map",
      );
      assert.equal(
        foot.previousElementSibling.classList.contains("send-card-enter"),
        true,
        "under the main button",
      );
      assert.equal(resultOf(page.root), null, "no result before a judging");
    }
    await press(tileOf(page.root, "Bob"));
    assert.equal(
      judgeButton(page.root).getAttribute("aria-label"),
      "Oceń na 12 ziarnach: Bob, mapa Las",
      "the button is the picked character's",
    );
  });
});

// D-329: the line of the practice stands beside the button, so it takes the room left of the button in the row
// and breaks inside its own area, in each of its two forms; the button keeps its own width and stays at the
// right. Catches a line whose width is its text's, which fills the narrow column and pushes the button under
// it, and a line that may shrink to nothing: with „Puść w pętlę” in the row, both buttons fit beside a line
// 4 px wide at 360 px, which no one reads, so the line keeps a floor and the buttons wrap under one another.
// jsdom lays nothing out, so the case reads the rules the real stylesheet gives the two; the width the row
// really takes is the browser check's (D-88).
test("the line of the practice takes the room left of the button of a judging and breaks inside its own area, so the button stands beside it", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warnings of D-188 and D-327, the rules of the program the character will not carry out (D-1020), the main button „Wejdź jako {imię} →”, and under it the line of the practice of the map in `text-secondary` beside „Oceń na 12 ziarnach”"
  await withPage(async (page) => {
    const declared = styledBy(page);
    const unsolved = teamOf("Ala");
    const { screen } = await mount(page, propsOf(unsolved, "forest"));
    for (const state of [unsolved, solved(unsolved)]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      const practice = page.root.querySelector(".send-card-practice");
      const foot = practice.parentElement;
      assert.ok(foot.classList.contains("send-card-foot"));
      assert.equal(
        declared(foot, "display"),
        "flex",
        "the line and the button stand in one row",
      );
      assert.equal(
        declared(practice, "flex-basis"),
        "0px",
        "the line takes what is left, not the width of its text",
      );
      assert.equal(declared(practice, "flex-grow"), "1");
      // With „Puść w pętlę” in the row the two buttons fit beside a line shrunk to nothing, so the line keeps
      // a floor, a share of the row, under which the buttons wrap under one another instead.
      const floor = declared(practice, "min-width");
      assert.match(
        floor,
        /^\d+(\.\d+)?%$/,
        "the line keeps a share of the row, not a length and not nothing",
      );
      assert.ok(
        parseFloat(floor) > 0 && parseFloat(floor) <= 50,
        "a share that leaves the buttons room beside it",
      );
      assert.notEqual(
        declared(judgeButton(page.root).parentElement, "flex-grow"),
        "1",
        "the button keeps its own width",
      );
    }
  });
});

// D-287: the screen Mapy keeps active what the simulation allows, and a judging is allowed while a manual map
// run waits or has ended, so the button of the picked character stays active while another character is in an
// earning loop or a manual map run, in every state of the map run. Catches a button that follows „Wejdź jako
// {imię} →” into its inactive states.
test("the button of a judging stays active at the picked character while another character is in an earning loop or in a manual map run that goes on, waits or has ended", async () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows"
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const running = send(base, { mapId: "forest", characterId: 1 }, 1).state;
    const { screen } = await mount(page, propsOf(looping(base, 1), "forest"));
    for (const state of [
      looping(base, 1),
      running,
      waitingRun(base),
      endedRun(base),
    ]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      assert.deepEqual(pickedNames(page.root), ["Bob"]);
      assert.equal(judgeButton(page.root).disabled, false);
    }
    assert.equal(
      mainButton(page.root).disabled,
      true,
      "precondition: the map run still keeps „Wejdź jako {imię} →” inactive",
    );
  });
});

// D-506, D-329: the card judges for the picked character alone, and a character in an earning loop or in the
// manual map run takes no pick, so the page judges no program for it, though the simulation would (D-439). Catches a
// button of a judging at a dimmed tile, a click on such a tile that hands the button to its character, and a
// judging the page asks for that character.
test("the page judges no program for a character in an earning loop or in the manual map run, while another character is picked and while none is", async () => {
  // decision: D-506 "The page of a map judges a program for the character picked in the card „Wyślij na wyprawę” (D-329) alone, so for no character in an earning loop or in the manual map run, which takes no pick; here this decision prevails over D-439, which lets a program be judged for such a character, and over D-287, which keeps active on the screen Mapy what the simulation allows."
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const { screen, calls } = await mount(page, propsOf(base, "forest"), {
      judge: () => MIXED,
    });
    /** The characters of the judgings the page was asked for, in order. */
    const judged = () =>
      calls
        .filter(([name]) => name === "judge")
        .map(([, characterId]) => characterId);
    for (const state of [
      looping(base, 1),
      send(base, { mapId: "forest", characterId: 1 }, 1).state,
      waitingRun(base),
      endedRun(base),
    ]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      await press(tileOf(page.root, "Ala"));
      assert.deepEqual(
        all(page.root, ".send-card-judge button").map((button) =>
          button.getAttribute("aria-label"),
        ),
        ["Oceń na 12 ziarnach: Bob, mapa Las"],
        "one button, Bob's, after a click on Ala's tile",
      );
      const asked = judged().length;
      await press(judgeButton(page.root));
      await until(() => judged().length > asked);
    }
    assert.deepEqual(
      judged(),
      [2, 2, 2, 2],
      "each judging the page asks for is Bob's",
    );
    for (const state of [looping(base, 1, 2), looping(waitingRun(base), 2)]) {
      await inAct(() => screen.update(propsOf(state, "forest")));
      await press(tileOf(page.root, "Ala"));
      await press(tileOf(page.root, "Bob"));
      assert.equal(
        page.root.querySelector(".send-card-judge"),
        null,
        "no button of a judging where no character takes a pick",
      );
    }
  });
});

// D-329: the click draws the button disabled as „Oceniam…” first, and only then the page's call runs; the
// result then stands under the buttons of the card. Catches a button that waits for nothing, a page asked
// before the screen is drawn, a result of other words, and a result above the buttons.
test("a click draws the button disabled as „Oceniam…” before the page judges, and the result then stands under the buttons of the card", async () => {
  // decision: D-329 "„Oceń na 12 ziarnach” judges the program of the list on the map of the page for the picked character (D-439) and reads „Oceniam…” while the judging counts."
  // decision: D-329 "Its result unfolds under the buttons of the card as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program or another character, judges again or leaves the page."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    await press(judgeButton(page.root));
    const waiting = judgeButton(page.root);
    assert.equal(waiting.textContent, "Oceniam…");
    assert.equal(waiting.disabled, true);
    assert.equal(waiting.getAttribute("aria-busy"), "true");
    assert.equal(
      loopButton(page.root).disabled,
      true,
      "„Puść w pętlę” takes no click while the page counts, so two judgings are never asked for at once",
    );
    assert.deepEqual(calls, [], "the screen is drawn before the page is asked");
    assert.equal(resultOf(page.root), null);

    await until(() => calls.length > 0);
    assert.deepEqual(calls, [["judge", 1, "forest", state.programs[0].id]]);
    assert.equal(judgeButton(page.root).textContent, "Oceń na 12 ziarnach");
    assert.equal(judgeButton(page.root).disabled, false);
    const result = resultOf(page.root);
    const card = page.root.querySelector(".send-card");
    assert.equal(
      kinds(card).at(-1),
      "send-card-result",
      "the result stands under the buttons, in the card's area of it (D-504)",
    );
    assert.equal(
      kinds(card).at(-2),
      "send-card-foot",
      "directly under the row of the buttons",
    );
    assert.equal(
      headingOf(result),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
    );
    const rows = all(result, ".judging-row");
    assert.deepEqual(
      rows.map((row) => row.textContent),
      [
        "Ziarno 1: mag zamarzł w 37. minucie",
        "Ziarno 2: mag umarł z głodu w 412. minucie",
        "Ziarno 3: mag zginął w walce w 5. minucie",
        "Ziarno 4: bez rozstrzygnięcia po 4000 minutach",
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

// D-329: the result stands through the draws of the screen, and goes at a pick of another program, at a pick
// of another character, at a new judging replacing it and where the player leaves the page. Catches a result
// that goes with a draw, one that stays for a program or a character it does not speak of, one that comes
// back with the program or the character, two results at once and one that outlives the page.
test("a result stands through draws and goes where another program or another character is picked, is replaced by a new judging and goes where the player leaves the page", async () => {
  // decision: D-329 "Its result unfolds under the buttons of the card as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program or another character, judges again or leaves the page."
  await withPage(async (page) => {
    const state = solved(createProgram(teamOf("Ala", "Bob")).state);
    const [first, second] = state.programs;
    const answers = [MIXED, judgedOf(), MIXED];
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => answers.shift(),
      pick: (shown, characterId, programId) =>
        shown.update(
          propsOf(
            { ...state, mapPrograms: { [characterId]: programId } },
            "forest",
          ),
        ),
    });
    const judged = () => calls.filter(([name]) => name === "judge").length;
    const judgeAt = async (count) => {
      await press(judgeButton(page.root));
      await until(() => judged() === count);
    };
    await judgeAt(1);
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
    );

    await inAct(() => screen.update(propsOf(state, "forest", NOW + HOUR)));
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
      "a draw of the screen leaves the result",
    );

    // The list shows another program: the result goes, and does not come back with the program.
    const list = () => page.root.querySelector("select");
    await inAct(() => {
      list().value = String(second.id);
      fire(list(), "change");
    });
    assert.equal(resultOf(page.root), null);
    await inAct(() => {
      list().value = String(first.id);
      fire(list(), "change");
    });
    assert.equal(
      resultOf(page.root),
      null,
      "judged for a program the list left",
    );

    // A new judging replaces the result that stands.
    await judgeAt(2);
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 12 z 12 rozwiązanych",
    );
    await judgeAt(3);
    assert.equal(all(page.root, ".judging-result").length, 1, "one result");
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
    );

    // Another character is picked: the result goes, and does not come back with the character.
    await press(tileOf(page.root, "Bob"));
    assert.equal(resultOf(page.root), null);
    await press(tileOf(page.root, "Ala"));
    assert.equal(
      resultOf(page.root),
      null,
      "judged for a character that was left",
    );
  });
  await withPage(async (page) => {
    // Another map of the list is leaving the page, and so is the catalog: coming back finds no result.
    const state = solved(teamOf("Ala"));
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    await press(judgeButton(page.root));
    await until(() => calls.length === 1);
    assert.ok(resultOf(page.root), "precondition: the result stands");
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.equal(resultOf(page.root), null);
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.equal(resultOf(page.root), null);
    await press(judgeButton(page.root));
    await until(() => calls.length === 2);
    assert.ok(resultOf(page.root), "precondition: a new judging stands");
    await inAct(() => screen.update(propsOf(state)));
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.equal(resultOf(page.root), null, "no result outlives the page");
  });
});

// D-329: a result speaks of the program the list showed and of the character picked when it was judged;
// where the list shows another program, or the pick passes to another character, whatever the reason, the
// result does not stand. Catches a result left beside a program or a character it does not speak of.
test("a result stands only while the list shows the program it was judged for and the character is picked, whoever changed what the list shows or who is picked", async () => {
  // decision: D-329 "Its result unfolds under the buttons of the card as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program or another character, judges again or leaves the page."
  // decision: D-329 "Where the picked character stops taking a pick, as after „Puść w pętlę”, the pick passes to the first character of D-54 that takes one, with its program and lines."
  await withPage(async (page) => {
    const state = solved(createProgram(teamOf("Ala", "Bob")).state);
    const [, second] = state.programs;
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    await press(judgeButton(page.root));
    await until(() => calls.length === 1);
    assert.ok(resultOf(page.root), "precondition: the result stands");
    await inAct(() =>
      screen.update(
        propsOf({ ...state, mapPrograms: { 1: second.id } }, "forest"),
      ),
    );
    assert.equal(resultOf(page.root), null, "the list shows another program");
    await inAct(() => screen.update(propsOf(state, "forest")));
    await press(judgeButton(page.root));
    await until(() => calls.length === 2);
    assert.ok(resultOf(page.root), "precondition: a new judging stands");
    await inAct(() => screen.update(propsOf(looping(state, 1), "forest")));
    assert.deepEqual(pickedNames(page.root), ["Bob"], "the pick passed on");
    assert.equal(resultOf(page.root), null, "the result was Ala's");
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.equal(resultOf(page.root), null, "it does not come back");
  });
});

// D-329: each part of the result stands in the role the styleguide gives it, read from the real stylesheet:
// the heading text-strong, a solved row positive, a death danger, an undecided seed warning, the sentence
// text-secondary. Catches a role of another part and a part with no role of its own.
test("the parts of the result take the role of the styleguide from the stylesheet: heading text-strong, rows positive, danger and warning, sentence text-secondary", async () => {
  // decision: D-329 "Its result unfolds under the buttons of the card as „Ocena na 12 ziarnach: {n} z 12 rozwiązanych”, twelve lines „Ziarno {i}: …” and „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.”, and stands until the player picks another program or another character, judges again or leaves the page."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const { calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => MIXED },
    );
    await press(judgeButton(page.root));
    await until(() => calls.length === 1);
    const colour = (element) => page.window.getComputedStyle(element).color;
    const rows = all(page.root, ".judging-row");
    assert.equal(
      colour(page.root.querySelector(".judging-heading")),
      "var(--text-strong)",
    );
    assert.deepEqual(
      [rows[0], rows[3], rows[4]].map(colour),
      ["var(--danger)", "var(--warning)", "var(--positive)"],
      "a death, an undecided seed, a solved seed",
    );
    assert.equal(
      colour(page.root.querySelector(".judging-note")),
      "var(--text-secondary)",
    );
  });
});

// The styleguide's rule "Focus does not fall to the page": the button that turns disabled at the click gets
// the focus back with the result, and a focus the player moved meanwhile stays. Catches a focus left on the
// page after the button waited, and a focus taken from the list the player moved to.
test("the focus stays on the button of a judging through its waiting, and a focus that stood elsewhere at the click is not taken", async () => {
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const { document } = page;
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    judgeButton(page.root).focus();
    assert.equal(document.activeElement, judgeButton(page.root));
    await press(judgeButton(page.root));
    await until(() => calls.length === 1);
    assert.equal(
      document.activeElement,
      judgeButton(page.root),
      "the focus is on the button again, not on the page",
    );

    const list = page.root.querySelector("select");
    list.focus();
    await press(judgeButton(page.root));
    await until(() => calls.length === 2);
    assert.equal(
      document.activeElement,
      list,
      "a focus the click did not leave on the button stays where it was",
    );
  });
});

// D-407: the result lives in the screen: a screen taken down while the judging waits asks the page for
// nothing, and fails nothing.
test("a screen taken down while its button waits never asks the page to judge", async () => {
  // decision: D-329 "„Oceń na 12 ziarnach” judges the program of the list on the map of the page for the picked character (D-439) and reads „Oceniam…” while the judging counts."
  await withPage(async (page) => {
    const { screen, calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => MIXED },
    );
    const release = holdFrames(page.window);
    await press(judgeButton(page.root));
    await inAct(() => screen.dispose());
    await release();
    assert.deepEqual(calls, []);
  });
});

// D-329: the judging is of the program, the character and the map of the card at the click; where the player
// has picked another character or opened another map before the page judges, the page is asked nothing, and
// the button of the card that stands then waits for nothing. Catches a judging of a map the player left.
test("a click whose judging is not yet made when another map opens or another character is picked asks the page to judge nothing", async () => {
  // decision: D-329 "„Oceń na 12 ziarnach” judges the program of the list on the map of the page for the picked character (D-439) and reads „Oceniam…” while the judging counts."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    for (const leave of [
      () => inAct(() => screen.update(propsOf(state, "forestDeep"))),
      () => press(tileOf(page.root, "Bob")),
    ]) {
      const release = holdFrames(page.window);
      await press(judgeButton(page.root));
      await leave();
      assert.equal(
        judgeButton(page.root).textContent,
        "Oceń na 12 ziarnach",
        "the button of the card now standing does not wait for the click it did not get",
      );
      assert.equal(judgeButton(page.root).disabled, false);
      await release();
      assert.deepEqual(calls, []);
      assert.equal(resultOf(page.root), null);
      await inAct(() => screen.update(propsOf(state, "forest")));
      await press(tileOf(page.root, "Ala"));
      assert.equal(judgeButton(page.root).disabled, false, "waits for nothing");
    }
  });
});

// --- the judging remembered, through the entry ------------------------------------------------

/**
 * A stand-in of the state store: `act` runs its body with a `take` that records what is taken, and `halted`
 * answers as the store does after `halt()` (D-323). `log` lists the calls the entry made.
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

const markText = (root) =>
  text(root, ".send-card-program .maps-who-mark") ?? null;

/** Presses the judge button of the picked character and waits until the store has been asked to act. */
async function judgeFirst(page, store) {
  const before = store.log.length;
  await press(judgeButton(page.root));
  await until(() => store.log.length > before);
}

// D-409, D-170, D-439: the entry makes the judging an act of the store, which counts the time first; the act
// gives the record of the judging to the cache and takes no result into the store. Catches a judging that
// reads the clock itself, one that takes a result into the store and so saves it, a record that holds the
// wrong revision or generation, and a mark that stands only at the next draw.
test("the entry judges through the store's act, gives the record of the judging for the character, program and map to the cache, and takes no result into the store", async () => {
  // decision: D-409 "An act of the player that depends on the passing of time goes through the store of the game state, which reads the clock and passes the time elapsed to the simulation before the act runs, so no act reads the clock itself before it calls the simulation."
  // decision: D-440 "A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map."
  // decision: D-170 "The map program is the one the character enters a map with, and the select list under the label „Program” in the card „Wyślij na wyprawę” of the page of a map shows and changes the same assignment for the character picked there (D-329)."
  await withPage(async (page) => {
    const before = createProgram(teamOf("Ala")).state;
    const state = { ...before, mapPrograms: { 1: before.programs[1].id } };
    const store = standInStore(state);
    const storage = mapStorage();
    const cache = cacheOn(storage, state);
    const instance = await enterMaps(page, store, cache);
    assert.equal(markText(page.root), null, "no judging yet");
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
    const shown = all(resultOf(page.root), ".judging-row").map(
      (row) =>
        ({ positive: "solved", danger: "death", warning: "undecided" })[
          roleOf(row)
        ],
    );
    assert.deepEqual(
      shown,
      remembered.results,
      "the result under the buttons is the judging the cache holds",
    );
    const solvedCount = shown.filter((kind) => kind === "solved").length;
    assert.equal(
      headingOf(page.root),
      `Ocena na 12 ziarnach: ${solvedCount} z 12 rozwiązanych`,
    );
    assert.equal(
      markText(page.root),
      solvedCount === 12 ? "szczelny: 12 z 12" : `${solvedCount} z 12`,
      "the act gave the record to the cache before the screen's draw, so the mark stands beside the list",
    );
    await inAct(() => instance.dispose());
  });
});

// D-441: the stored judging is read again by a screen built anew on the same storage, and an empty storage
// shows no mark until a judging is made. Catches a mark that does not outlive a reload.
test("a judging remembered is shown again by a screen built anew on the same storage, and an empty storage shows no mark until a judging", async () => {
  // decision: D-440 "Beside the list „Program” in the card „Wyślij na wyprawę” stands the judging remembered for the picked character, the program the list shows and the map of the page (D-329): the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const firstStore = standInStore(state);
    const judged = await enterMaps(page, firstStore, cacheOn(storage, state));
    assert.equal(markText(page.root), null, "an empty storage");
    await judgeFirst(page, firstStore);
    const mark = markText(page.root);
    assert.ok(mark !== null, "precondition: the judging gives a mark");
    await inAct(() => judged.dispose());

    // A reload: a new cache is opened on the same storage, a new store and a new screen are built.
    const reloadedStore = standInStore(state);
    const reloaded = await enterMaps(
      page,
      reloadedStore,
      cacheOn(storage, state),
    );
    assert.equal(markText(page.root), mark);
    assert.deepEqual(reloadedStore.log, [], "no judging was made again");
    assert.equal(
      resultOf(page.root),
      null,
      "the result does not outlive the page",
    );
    await inAct(() => reloaded.dispose());
  });
});

// D-441: a judging of another account, or of another game of the account, stands beside no list. Catches a
// key that does not name the account or the game, at the screen that reads it.
test("the same triple judged under another account or in another game made at another moment shows no mark", async () => {
  // decision: D-440 "Beside the list „Program” in the card „Wyślij na wyprawę” stands the judging remembered for the picked character, the program the list shows and the map of the page (D-329): the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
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
      markText(page.root),
      "szczelny: 12 z 12",
      "precondition: the same account and game see the judging",
    );
    for (const other of [{ accountId: "acct-2" }, { madeAtMs: MADE + 1 }]) {
      await inAct(() =>
        screen.update(
          propsOf(state, "forest", NOW, cacheOn(storage, state, other)),
        ),
      );
      assert.equal(markText(page.root), null, JSON.stringify(other));
    }
  });
});

// D-441, D-442: an edit of the program that changes its content raises its content revision, and the judging
// made for the earlier revision stands no more, also where the content is changed back; nor does it after the
// character's generation number grows. Catches a mark that survives an edit, a change back or a death.
test("no mark stands after an edit of the program that changes its content, also after the content is changed back, nor after the character's generation number grows", async () => {
  // decision: D-441 "A remembered judging stands beside the list „Program” only while its character is on the team at its generation number and its program is on the player's list at its content revision."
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
      markText(page.root),
      "szczelny: 12 z 12",
      "precondition: the judging stands for the revision it was made at",
    );
    const changed = editProgram(base, saved.id, {
      ...saved.program,
      tripPlan: { take: [{ item: "stick", count: 1 }], bring: [] },
    }).state;
    await inAct(() => screen.update(on(changed)));
    assert.equal(markText(page.root), null, "the content changed");
    const back = editProgram(changed, saved.id, saved.program).state;
    assert.deepEqual(back.programs[0].program, saved.program);
    await inAct(() => screen.update(on(back)));
    assert.equal(markText(page.root), null, "the content changed back");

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
    assert.equal(markText(page.root), null, "the character's generation grew");
  });
});

// D-441: the screen reads the cache at each draw, so a judging another tab wrote shows at the next draw.
test("a judging another tab wrote to the storage shows at the screen's next draw", async () => {
  // decision: D-440 "Beside the list „Program” in the card „Wyślij na wyprawę” stands the judging remembered for the picked character, the program the list shows and the map of the page (D-329): the badge „szczelny: 12 z 12” in `positive` where it solved all twelve seeds, and „{n} z 12” in `text` otherwise."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const instance = await enterMaps(
      page,
      standInStore(state),
      cacheOn(storage, state),
    );
    assert.equal(markText(page.root), null);
    cacheOn(storage, state).remember(
      { characterId: 1, programId: state.programs[0].id, mapId: "forest" },
      recordIn(state, [1, state.programs[0].id], kindsOf(12)),
    );
    await inAct(() => instance.drawReading());
    assert.equal(markText(page.root), "szczelny: 12 z 12");
    await inAct(() => instance.dispose());
  });
});

// D-323: after the store has halted nothing is remembered; the result still shows under the buttons.
test("a judging made after the store has halted is shown under the buttons and remembered nowhere", async () => {
  // decision: D-323 "After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded"
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const storage = mapStorage();
    const store = standInStore(state, { halted: true });
    const instance = await enterMaps(page, store, cacheOn(storage, state));
    await judgeFirst(page, store);
    assert.equal(storage.held.size, 0, "nothing stored");
    assert.equal(markText(page.root), null, "no mark beside the list");
    assert.equal(
      all(resultOf(page.root), ".judging-row").length,
      12,
      "the result of the judging still stands under the buttons",
    );
    await inAct(() => instance.dispose());
  });
});

// A browser that refuses its lasting storage gives the entry a cache with no storage (D-441): the judging
// stands for the open page, and a screen built anew, as after a reload, shows none.
test("an entry given a cache with no storage shows the result and the mark of a judging for the open page, and a screen built anew shows none", async () => {
  // decision: D-441 "Where the browser refuses its lasting storage, or refuses to write a value, the judging stands for the open page alone, the stored value of its triple being removed where the browser allows it, and no exception of the storage reaches the screen or the handling of an error no code of the game handled (D-323)."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const store = standInStore(state);
    const cache = cacheOn(null, state);
    const instance = await enterMaps(page, store, cache);
    assert.equal(markText(page.root), null, "no judging yet");
    await judgeFirst(page, store);
    assert.ok(markText(page.root) !== null, "the mark stands");
    assert.equal(all(resultOf(page.root), ".judging-row").length, 12);
    await inAct(() => instance.dispose());

    const reloaded = await enterMaps(
      page,
      standInStore(state),
      cacheOn(null, state),
    );
    assert.equal(markText(page.root), null);
    await inAct(() => reloaded.dispose());
  });
});

// --- „Puść w pętlę”: the earning loop, the second click and the focus ------------------------------

const loopButton = (root) => root.querySelector(".send-card-loop button");
const loopSentence = (root) => root.querySelector(".send-card-loop-unsolved");
const countOf = (calls, name) =>
  calls.filter(([called]) => called === name).length;
/** The button as the player meets it: what it reads and the sentence over it. */
const loopStand = (root) => ({
  text: loopButton(root)?.textContent ?? null,
  sentence: loopSentence(root)?.textContent ?? null,
});
const ORDINARY = { text: "Puść w pętlę", sentence: null };
const SECOND_CLICK = {
  text: "Puść mimo to",
  sentence: "Na 4 z 12 ziaren program mapy nie rozwiązuje.",
};
const headingOfCard = (root) => root.querySelector(".send-card-heading");

/** `state` with the characters of the given ids having completed `mapId`, and no other character having. */
const completedBy = (state, mapId, ...ids) => ({
  ...state,
  solvedMaps: [...new Set([...state.solvedMaps, mapId])],
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      completedMaps: ids.includes(character.id) ? [mapId] : [],
    })),
  },
});

// D-490, D-243, D-274: „Puść w pętlę” stands in the row of the buttons only while the picked character has
// completed the map itself, as the action of a section; another character of the account having completed it
// is no reason. Catches a button at a character that has not completed the map, one that follows the account's
// solved maps, one at no character picked, and one that is no action of a section.
test("„Puść w pętlę” stands in the row of the buttons only while the picked character has completed the map itself, as the action of a section", async () => {
  // decision: D-490 "„Puść w pętlę” stands in the card „Wyślij na wyprawę” of the page of a map only while such a character is picked there."
  // decision: D-490 "A character runs an earning loop only on a map it has completed itself."
  // decision: D-274 "The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ grupa” (D-304) of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card „Wyślij na wyprawę”."
  await withPage(async (page) => {
    const state = completedBy(teamOf("Ala", "Bob"), "forest", 1);
    const { screen } = await mount(page, propsOf(state, "forest"));
    assert.deepEqual(pickedNames(page.root), ["Ala"]);
    const buttons = all(page.root, ".send-card-loop button");
    assert.equal(buttons.length, 1, "one button, the picked character's");
    const [button] = buttons;
    assert.equal(button.textContent, "Puść w pętlę");
    assert.equal(button.className, "button action", "an action of a section");
    assert.equal(button.getAttribute("type"), "button");
    assert.equal(button.disabled, false);
    assert.equal(
      button.getAttribute("aria-label"),
      "Puść w pętlę: Ala, mapa Las",
    );
    assert.deepEqual(
      kinds(page.root.querySelector(".send-card-foot")),
      ["send-card-practice", "send-card-judge", "send-card-loop"],
      "in the row of the line of the practice and the button of a judging",
    );

    await press(tileOf(page.root, "Bob"));
    assert.equal(
      loopButton(page.root),
      null,
      "Ala completed Las, Bob did not: the account's solved map is no reason",
    );
    assert.equal(
      judgeButton(page.root).disabled,
      false,
      "the button of a judging stands at him all the same",
    );

    await inAct(() => screen.update(propsOf(teamOf("Ala", "Bob"), "forest")));
    assert.equal(loopButton(page.root), null, "a map no character completed");
    await inAct(() =>
      screen.update(
        propsOf(looping(completedBy(state, "forest", 1, 2), 1, 2), "forest"),
      ),
    );
    assert.equal(
      loopButton(page.root),
      null,
      "no character picked, no row of buttons",
    );
  });
});

// D-326, D-243: the sentence of an empty list „Wynieś” stands beside „Puść w pętlę” in warning, and the button
// acts. Catches a sentence in another role, one that stands elsewhere or at a list that is not empty, and a
// button that does not act with it.
test("an empty list „Wynieś” puts „Pętla nic nie zarobi do skrzynki” in warning beside „Puść w pętlę”, which still acts", async () => {
  // decision: D-326 "Where the bring list of the program picked is empty, „Pętla nic nie zarobi do skrzynki” stands in `warning` beside „Puść w pętlę”, and the button still acts."
  await withPage(async (page) => {
    const empty = solved(teamOf("Ala"));
    const { screen, calls } = await mount(page, propsOf(empty, "forest"), {
      judge: () => judgedOf(),
    });
    const mark = page.root.querySelector(".send-card-loop-empty");
    assert.equal(mark.textContent, "Pętla nic nie zarobi do skrzynki");
    assert.equal(roleOf(mark), "warning");
    assert.equal(
      mark.parentElement,
      loopButton(page.root).parentElement,
      "the mark stands beside the button",
    );
    assert.equal(loopButton(page.root).disabled, false);
    await press(loopButton(page.root));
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
    assert.equal(page.root.querySelector(".send-card-loop-empty"), null);
  });
});

// D-243, D-329: the click draws the button inactive with its own text before the page judges, and where all
// twelve seeds are solved the earning loop starts at once, with no sentence, no second click and no result.
// Catches a button that waits for nothing or changes its words, a page asked before the screen is drawn, a
// loop that waits for a second click on a result with no failure, and a result left standing.
test("„Puść w pętlę” judges the program the list shows on the map of the page with its text kept, and where all twelve seeds are solved starts the earning loop at once", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands in the card."
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439)."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => judgedOf(),
    });
    await press(loopButton(page.root));
    assert.deepEqual(
      loopStand(page.root),
      ORDINARY,
      "the text stays while it counts",
    );
    assert.equal(
      loopButton(page.root).disabled,
      true,
      "and no second click is taken",
    );
    assert.equal(
      judgeButton(page.root).textContent,
      "Oceń na 12 ziarnach",
      "the button of a judging waits for nothing: the click is not its own",
    );
    assert.equal(
      judgeButton(page.root).disabled,
      true,
      "and takes no click while the page counts, so two judgings are never asked for at once",
    );
    assert.deepEqual(calls, [], "the screen is drawn before the page is asked");

    await until(() => calls.length === 2);
    const programId = state.programs[0].id;
    assert.deepEqual(calls, [
      ["judge", 1, "forest", programId],
      ["startLoop", 1, "forest", programId],
    ]);
    assert.equal(loopSentence(page.root), null);
    assert.equal(
      resultOf(page.root),
      null,
      "no result is shown where the earning loop starts at once",
    );
    assert.equal(loopButton(page.root).disabled, false);
  });
});

// D-243: with a seed unsolved the new result stands in the card, the sentence over the button in warning, the
// button reads „Puść mimo to”, and the second click starts the earning loop with no judging, and the player
// stays on the page. Catches a loop started on a result with a failure, a sentence in another role or place,
// a button of another words or look, and a second click that judges again.
test("a seed unsolved shows the result in the card and the sentence over the button, the button reads „Puść mimo to”, and the second click starts the earning loop", async () => {
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  // decision: D-326 "Where the bring list of the program picked is empty, „Pętla nic nie zarobi do skrzynki” stands in `warning` beside „Puść w pętlę”, and the button still acts."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    await press(loopButton(page.root));
    await until(() => calls.length === 1);
    assert.deepEqual(calls, [["judge", 1, "forest", state.programs[0].id]]);
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
      "the result stands in the card",
    );
    assert.equal(
      kinds(page.root.querySelector(".send-card")).at(-1),
      "send-card-result",
      "under the buttons, in the card's area of the result (D-504)",
    );
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);

    const sentence = loopSentence(page.root);
    const button = loopButton(page.root);
    assert.equal(roleOf(sentence), "warning", "the sentence is in warning");
    assert.equal(button.className, "button action", "the action of a section");
    assert.equal(button.disabled, false);
    assert.equal(
      button.getAttribute("aria-label"),
      "Puść mimo to: Ala, mapa Las",
      "the name of the button says what it reads",
    );
    assert.ok(
      sentence.parentElement.contains(button),
      "the sentence stands in the place of the button",
    );
    assert.ok(
      sentence.compareDocumentPosition(button) &
        page.window.Node.DOCUMENT_POSITION_FOLLOWING,
      "above the button",
    );
    assert.equal(
      text(page.root, ".send-card-loop-empty"),
      "Pętla nic nie zarobi do skrzynki",
      "the sentence of an empty list stands beside the button of the second click too",
    );

    await press(button);
    assert.deepEqual(calls.slice(1), [
      ["startLoop", 1, "forest", state.programs[0].id],
    ]);
    assert.equal(countOf(calls, "judge"), 1, "the second click judges no more");
    assert.equal(
      loopSentence(page.root),
      null,
      "the sentence is spent with the second click",
    );
  });
});

// D-243, D-329: once the earning loop starts, the tile of its character dims and the pick passes to the next
// character that takes one, which shows its own program and lines, with no result of the character left; with
// no such character the card stands with no pick. Catches a result or a sentence kept for the next character,
// and a card that keeps the list and the buttons of a character in a loop.
test("once the earning loop starts the tile of its character dims and the pick passes on, and where no character takes a pick the card stands with no pick", async () => {
  // decision: D-329 "Where the picked character stops taking a pick, as after „Puść w pętlę”, the pick passes to the first character of D-54 that takes one, with its program and lines."
  // decision: D-243 "A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first."
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob"));
    const { screen } = await mount(page, propsOf(idle, "forest"), {
      judge: () => MIXED,
      startLoop: (shown) => shown.update(propsOf(looping(idle, 1), "forest")),
    });
    await press(loopButton(page.root));
    await until(() => resultOf(page.root) !== null);
    await press(loopButton(page.root));
    assert.deepEqual(pickedNames(page.root), ["Bob"], "the pick passed on");
    assert.equal(
      tileOf(page.root, "Ala").classList.contains("greyed"),
      true,
      "the tile of the character in the loop is dimmed",
    );
    assert.equal(
      text(tileOf(page.root, "Ala"), ".pick-cell-line"),
      "Pętla: Las · wskrzeszenia 3 z 3",
    );
    assert.equal(mainButton(page.root).textContent, "Wejdź jako Bob →");
    assert.equal(
      judgeButton(page.root).getAttribute("aria-label"),
      "Oceń na 12 ziarnach: Bob, mapa Las",
    );
    assert.equal(resultOf(page.root), null, "the result was Ala's");
    assert.deepEqual(loopStand(page.root), ORDINARY, "Bob's own button");

    await press(loopButton(page.root));
    await until(() => resultOf(page.root) !== null);
    await inAct(() => screen.update(propsOf(looping(idle, 1, 2), "forest")));
    assert.deepEqual(pickedNames(page.root), []);
    for (const gone of [
      "select",
      ".send-card-foot",
      ".send-card-loop",
      ".judging-result",
    ])
      assert.equal(page.root.querySelector(gone), null, `no ${gone}`);
    assert.equal(mainButton(page.root).textContent, "Wejdź →");
    assert.equal(mainButton(page.root).disabled, true);
  });
});

// D-243: only a result of the button of a judging counts as seen. The result an earlier first click of „Puść
// w pętlę” left in the card, its second click pressed, is none: the next click whose judging gives the same
// twelve rows waits for „Puść mimo to” again. Catches a result of the loop itself taken for a seen one.
test("a result left in the card by an earlier „Puść w pętlę” is no result of the button of a judging: the same rows wait for the second click again", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands in the card."
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    // The page leaves the character in the card, as a start the store refused would.
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    const names = () => calls.map(([name]) => name);
    await press(loopButton(page.root));
    await until(() => countOf(calls, "judge") === 1);
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);
    await press(loopButton(page.root));
    assert.deepEqual(
      loopStand(page.root),
      ORDINARY,
      "the second click is spent",
    );
    assert.ok(resultOf(page.root), "the result of the first click stands");

    await press(loopButton(page.root));
    await until(() => countOf(calls, "judge") === 2);
    assert.deepEqual(
      names(),
      ["judge", "startLoop", "judge"],
      "the same rows start no earning loop: the result that stood came from „Puść w pętlę”",
    );
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);
  });
});

// D-243: the waiting second click goes with what makes the result go; the chest changing alone is no such
// thing, for the second click starts the earning loop on what the chest holds then. Catches a second click
// that outlives another program, a new judging or the page, and one that goes with the chest or the time.
test("the waiting second click goes where another program is picked, a new judging is made or the player leaves the page, and stays where the chest or the time changes alone", async () => {
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const state = solved(createProgram(teamOf("Ala")).state);
    const [first, second] = state.programs;
    const answers = [];
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => answers.shift(),
      pick: (shown, characterId, programId) =>
        shown.update(
          propsOf(
            { ...state, mapPrograms: { [characterId]: programId } },
            "forest",
          ),
        ),
    });
    /** The first click with `answer` as the result of the judging, awaited until the page has judged. */
    const clickLoop = async (answer) => {
      answers.push(answer);
      const before = countOf(calls, "judge");
      await press(loopButton(page.root));
      await until(() => countOf(calls, "judge") === before + 1);
    };

    await clickLoop(MIXED);
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);

    // The chest and the time change: the second click stays, with the result.
    await inAct(() =>
      screen.update(
        propsOf(withChest(state, { stick: 3 }), "forest", NOW + HOUR),
      ),
    );
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);
    assert.ok(resultOf(page.root));

    // Another program picked on the list: the result and the second click go, and they stay gone.
    const list = () => page.root.querySelector("select");
    await inAct(() => {
      list().value = String(second.id);
      fire(list(), "change");
    });
    assert.deepEqual(loopStand(page.root), ORDINARY);
    assert.equal(resultOf(page.root), null);
    await inAct(() => {
      list().value = String(first.id);
      fire(list(), "change");
    });
    assert.deepEqual(
      loopStand(page.root),
      ORDINARY,
      "picked back it is not asked again",
    );

    // A new judging by the button of a judging replaces the result: no second click is left.
    await clickLoop(MIXED);
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);
    answers.push(judgedOf());
    await press(judgeButton(page.root));
    await until(() => countOf(calls, "judge") === 3);
    assert.deepEqual(loopStand(page.root), ORDINARY);
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 12 z 12 rozwiązanych",
    );
    assert.equal(countOf(calls, "startLoop"), 0, "no earning loop was started");

    // Leaving the page: coming back finds neither.
    await clickLoop(MIXED);
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.deepEqual(loopStand(page.root), ORDINARY);
    assert.equal(resultOf(page.root), null);
  });
});

// D-243: a result with a failure that stands from the button of a judging does not count as seen: „Puść w
// pętlę” judges anew, starts at once on the same twelve rows and waits for the second click on different ones.
// Catches a start on a different result, a wait on the same one, and a result of another character taken as seen.
test("where a result with a failure already stands in the card, „Puść w pętlę” judges anew, starts at once on the same twelve rows and waits for the second click on a different result", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands in the card."
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const answers = [];
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => answers.shift(),
    });
    const judgeWith = async (button, answer, count) => {
      answers.push(answer);
      await press(button);
      await until(() => countOf(calls, "judge") === count);
    };

    // Bob's result stands from the button of a judging, and Ala is picked after it: a result seen at another
    // character is no result seen at this one.
    await press(tileOf(page.root, "Bob"));
    await judgeWith(judgeButton(page.root), MIXED, 1);
    await press(tileOf(page.root, "Ala"));
    await judgeWith(loopButton(page.root), MIXED, 2);
    assert.equal(countOf(calls, "startLoop"), 0, "Bob's result is not Ala's");
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);

    // The button of a judging replaces the result with one of its own, which asks for no second click.
    await judgeWith(judgeButton(page.root), MIXED, 3);
    assert.deepEqual(loopStand(page.root), ORDINARY, "the second click went");

    // The same twelve rows: the earning loop starts at once.
    await judgeWith(
      loopButton(page.root),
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
    assert.equal(
      headingOf(page.root),
      "Ocena na 12 ziarnach: 8 z 12 rozwiązanych",
      "the result that stood stays where the new one gives the same rows",
    );

    // A different result (a death a minute later): it replaces the one that stands and waits.
    await judgeWith(judgeButton(page.root), MIXED, 5);
    await judgeWith(
      loopButton(page.root),
      judgedOf(
        death("cold", 38),
        death("hunger", 412),
        death("combat", 5),
        UNDECIDED,
      ),
      6,
    );
    assert.equal(countOf(calls, "startLoop"), 1, "no new start");
    assert.deepEqual(loopStand(page.root), SECOND_CLICK);
    assert.equal(
      text(page.root, ".judging-row"),
      "Ziarno 1: mag zamarzł w 38. minucie",
      "the new result stands in place of the old",
    );
    assert.equal(all(page.root, ".judging-result").length, 1);

    // A different result where the old one failed and the new one solves all twelve: no failure, so no wait.
    await judgeWith(judgeButton(page.root), MIXED, 7);
    await judgeWith(loopButton(page.root), judgedOf(), 8);
    await until(() => countOf(calls, "startLoop") === 2);
    assert.equal(loopSentence(page.root), null);
    assert.equal(
      resultOf(page.root),
      null,
      "the result that stood is gone where the new judging solves all twelve seeds",
    );
  });
});

// The styleguide's rule "Focus does not fall to the page": the button that turns inactive while „Puść w
// pętlę” judges gets the focus back as „Puść mimo to”; a focus the player moved meanwhile stays.
test("the focus stays on „Puść w pętlę” through its judging and comes back to it as „Puść mimo to”, and a focus that stood elsewhere at the click is not taken", async () => {
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { document } = page;
    const { calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    loopButton(page.root).focus();
    await press(loopButton(page.root));
    assert.equal(loopButton(page.root).disabled, true);
    await until(() => calls.length === 1);
    assert.equal(
      document.activeElement,
      loopButton(page.root),
      "the focus is on the button again, which now reads „Puść mimo to”",
    );
    assert.equal(loopButton(page.root).textContent, "Puść mimo to");

    // A focus the click left on the list: the judging that ends there does not take it.
    await press(tileOf(page.root, "Bob"));
    const list = page.root.querySelector("select");
    list.focus();
    await press(loopButton(page.root));
    await until(() => calls.length === 2);
    assert.equal(document.activeElement, list);
  });
});

// The wait lives in the screen (D-407): one taken down while „Puść w pętlę” judges asks the page for nothing,
// and one whose page the player has left for another map asks for nothing either, nor starts a loop.
test("a screen taken down while „Puść w pętlę” judges never asks the page to judge or to start the earning loop, and nor does a click whose map the player has left", async () => {
  // decision: D-243 "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment, and the earning loop starts at once where it solves all twelve seeds, or where it gives each seed the same line as the result of the button of a judging (D-329) that stands in the card."
  await withPage(async (page) => {
    const { screen, calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => judgedOf() },
    );
    const release = holdFrames(page.window);
    await press(loopButton(page.root));
    await inAct(() => screen.dispose());
    await release();
    assert.deepEqual(calls, []);
  });
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { screen, calls } = await mount(page, propsOf(state, "forest"), {
      judge: () => judgedOf(),
    });
    for (const leave of [
      () => inAct(() => screen.update(propsOf(state, "forestEdge"))),
      () => press(tileOf(page.root, "Bob")),
    ]) {
      const release = holdFrames(page.window);
      await press(loopButton(page.root));
      await leave();
      assert.deepEqual(
        loopStand(page.root),
        ORDINARY,
        "the button of the card now standing waits for nothing",
      );
      assert.equal(loopButton(page.root).disabled, false);
      await release();
      assert.deepEqual(calls, []);
      await inAct(() => screen.update(propsOf(state, "forest")));
      await press(tileOf(page.root, "Ala"));
    }
  });
});

// D-243 (the sentence over „Puść mimo to” is warning) and the styleguide's rule „Main button, secondary
// action and tab” (the button keeps the look of the action of a section). jsdom resolves no custom
// property, so the case reads the token each rule lands on. Catches a sentence in text-secondary and a
// button of another look.
test("the sentence over „Puść mimo to” takes the role warning from the stylesheet, and the button keeps the look of the action of a section", async () => {
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const { calls } = await mount(
      page,
      propsOf(solved(teamOf("Ala")), "forest"),
      { judge: () => MIXED },
    );
    await press(loopButton(page.root));
    await until(() => calls.length === 1);
    const colourOf = (element) => page.window.getComputedStyle(element).color;
    assert.equal(colourOf(loopSentence(page.root)), "var(--warning)");
    assert.equal(colourOf(loopButton(page.root)), "var(--accent)");
    assert.equal(
      colourOf(loopButton(page.root)),
      colourOf(judgeButton(page.root)),
      "as the button of a judging beside it",
    );
    assert.equal(
      colourOf(page.root.querySelector(".send-card-loop-empty")),
      "var(--warning)",
      "and the sentence of an empty list beside it",
    );
  });
});

// D-243: the click acts on the state at its moment through the act of the store, as the button of a judging
// does; the second click is a start of the store and judges nothing. Catches a first click that starts a loop
// at once where the default program leaves a seed unsolved, and a second click that judges again.
test("the entry judges and remembers through one act of the store at the first click, and at the second click starts the loop with no judging", async () => {
  // decision: D-409 "An act of the player that depends on the passing of time goes through the store of the game state, which reads the clock and passes the time elapsed to the simulation before the act runs, so no act reads the clock itself before it calls the simulation."
  // decision: D-440 "A judging, the one „Puść w pętlę” runs included (D-243), replaces the judging remembered for its character, program and map."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const store = standInStore(state);
    const { log } = store;
    const cache = cacheOn(mapStorage(), state);
    const instance = await enterMaps(page, store, cache);
    const programId = state.programs[0].id;
    await press(loopButton(page.root));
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
      markText(page.root),
      `${12 - unsolvedSeeds} z 12`,
      "the judging is remembered beside the list",
    );
    assert.deepEqual(loopStand(page.root), {
      text: "Puść mimo to",
      sentence: `Na ${unsolvedSeeds} z 12 ziaren program mapy nie rozwiązuje.`,
    });

    await press(loopButton(page.root));
    assert.deepEqual(
      log,
      ["act", ["startLoop", { mapId: "forest", characterId: 1, programId }]],
      "the second click is a start of the store and no judging",
    );
    await inAct(() => instance.dispose());
  });
});

// The screen asks the page for no „Zatrzymaj”: the card has none, and the page's controls for the screen hold
// no `stop`. Catches a card that draws the button of an earning loop for a character in one.
test("the card of a character in an earning loop holds no „Zatrzymaj”, and the screen works with controls that have no stop", async () => {
  // decision: D-243 "A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first."
  await withPage(async (page) => {
    const state = looping(solved(teamOf("Ala", "Bob")), 1);
    await mount(page, propsOf(state, "forest"));
    assert.equal(
      all(page.root, "button").some((button) =>
        button.textContent.includes("Zatrzymaj"),
      ),
      false,
    );
    assert.equal(
      all(page.root, "button").some((button) =>
        (button.getAttribute("aria-label") ?? "").includes("Zatrzymaj"),
      ),
      false,
    );
  });
});

// The rule "Focus does not fall to the page" with the choice „focus after the loop”: after „Puść w pętlę” or
// „Puść mimo to” starts the earning loop, the focus stands on the tile of the character the pick passed to,
// and where no character takes a pick on the heading of the card, which stands in no order of the keyboard
// otherwise. Catches a focus left on the page when the pressed button goes, one on a tile that takes no pick,
// and a heading that is a stop of Tab.
test("after „Puść w pętlę” and after „Puść mimo to” start the earning loop the focus goes to the tile of the character the pick passed to, and with no character to take it to the heading of the card", async () => {
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob"));
    const { document } = page;
    const answers = [judgedOf(), MIXED];
    const loops = [];
    const { screen, calls } = await mount(page, propsOf(idle, "forest"), {
      judge: () => answers.shift(),
      startLoop: (shown, characterId) => {
        loops.push(characterId);
        shown.update(propsOf(looping(idle, ...loops), "forest"));
      },
    });
    // All twelve seeds solved: the loop starts at once, and Bob's tile takes the focus.
    loopButton(page.root).focus();
    await press(loopButton(page.root));
    await until(() => countOf(calls, "startLoop") === 1);
    assert.deepEqual(pickedNames(page.root), ["Bob"]);
    assert.equal(
      document.activeElement,
      tileOf(page.root, "Bob"),
      "the tile of the character the pick passed to",
    );

    // „Puść mimo to” of Bob, the last character that takes a pick: the heading takes the focus.
    loopButton(page.root).focus();
    await press(loopButton(page.root));
    await until(() => countOf(calls, "judge") === 2);
    assert.equal(loopButton(page.root).textContent, "Puść mimo to");
    loopButton(page.root).focus();
    await press(loopButton(page.root));
    assert.equal(countOf(calls, "startLoop"), 2);
    assert.deepEqual(pickedNames(page.root), []);
    assert.equal(
      document.activeElement,
      headingOfCard(page.root),
      "no character takes a pick: the heading of the card",
    );
    assert.equal(
      headingOfCard(page.root).getAttribute("tabindex"),
      "-1",
      "the heading stands in no order of the keyboard",
    );
    await inAct(() => screen.update(propsOf(idle, "forest")));
    assert.equal(headingOfCard(page.root).getAttribute("tabindex"), "-1");
  });
});

// The same rule: the focus follows only a button that held it. Catches a focus taken from the list the
// player moved to before the loop started, by the first click and by the second.
test("an earning loop that „Puść w pętlę” or „Puść mimo to” starts takes no focus that stood elsewhere at the click", async () => {
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob", "Cyryl"));
    const { document } = page;
    const answers = [judgedOf(), MIXED];
    const loops = [];
    const { calls } = await mount(page, propsOf(idle, "forest"), {
      judge: () => answers.shift(),
      startLoop: (shown, characterId) => {
        loops.push(characterId);
        shown.update(propsOf(looping(idle, ...loops), "forest"));
      },
    });
    const list = () => page.root.querySelector("select");
    list().focus();
    await press(loopButton(page.root));
    await until(() => countOf(calls, "startLoop") === 1);
    assert.equal(document.activeElement, list());

    await press(loopButton(page.root));
    await until(() => countOf(calls, "judge") === 2);
    list().focus();
    await press(loopButton(page.root));
    assert.equal(countOf(calls, "startLoop"), 2);
    assert.equal(document.activeElement, list());
  });
});

// The same rule: the page's store redraws the other screens with `flushSync` while it starts the earning loop,
// and that flush takes the screen's own queued updates with it, so neither click may leave an update queued
// before the loop is drawn. Catches a focus that goes to the page where another root is redrawn on the way.
test("the focus goes to the tile of the character the pick passed to after the second click too, where starting the earning loop redraws another screen on its way", async () => {
  await withPage(async (page) => {
    const idle = solved(teamOf("Ala", "Bob"));
    const { document } = page;
    const host = document.createElement("div");
    page.root.append(host);
    const other = createRoot(host);
    const { calls } = await mount(page, propsOf(idle, "forest"), {
      judge: () => MIXED,
      startLoop: (shown) => {
        // What the store does on its way: it redraws another root synchronously, which flushes what the maps
        // screen has queued, before it draws the maps screen itself.
        flushSync(() => other.render(createElement("p", null, "redrawn")));
        shown.update(propsOf(looping(idle, 1), "forest"));
      },
    });
    loopButton(page.root).focus();
    await press(loopButton(page.root));
    await until(() => calls.length === 1);
    assert.equal(loopButton(page.root).textContent, "Puść mimo to");
    loopButton(page.root).focus();
    await press(loopButton(page.root));
    assert.equal(countOf(calls, "startLoop"), 1);
    assert.equal(document.activeElement, tileOf(page.root, "Bob"));
  });
});

// --- the card held in the window and the bar of the phone ----------------------------------------------

/** The bar pinned at the bottom of the screen in the phone layout, of the page of a map. */
const phoneBar = (root) => root.querySelector(".maps-phone-bar");
const phoneBarButton = (root) => phoneBar(root)?.querySelector("button");
const barName = (root) =>
  phoneBar(root)?.querySelector(".maps-phone-bar-name")?.textContent;
const barProgram = (root) =>
  phoneBar(root)?.querySelector(".maps-phone-bar-program")?.textContent;

// D-329, D-274: in the phone layout a bar stands on the page of a map, after the card, with the name and the
// program of the picked character and „Wejdź →” in the main look at the height of a plain button, the larger
// size of the card kept to the card's own button. Catches a page with no bar, one with two, a bar that names
// another character or program than the picked, a „Wejdź →” of the card's larger size and one that is a
// plain button.
test("the bar of the phone stands on the page of a map after the card, with the name and the program of the picked character and „Wejdź →” in the main look, as large as a plain button", async () => {
  // decision: D-329 "In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times, with the name and the program of the picked character, under the program in `warning` how many of its rules the character will not carry out there (D-1020), and „Wejdź →” in the main look, which does what „Wejdź jako {imię} →” does."
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and „Wejdź →” in the bar pinned to the bottom of the screen in the phone layout"
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [first, second] = state.programs;
    const picked = { ...state, mapPrograms: { 2: second.id } };
    await mount(page, propsOf(picked, "forest"));
    assert.equal(all(page.root, ".maps-phone-bar").length, 1, "one bar");
    assert.ok(
      page.root
        .querySelector(".send-card")
        .compareDocumentPosition(phoneBar(page.root)) &
        page.window.Node.DOCUMENT_POSITION_FOLLOWING,
      "the bar follows the card in the document",
    );
    assert.equal(barName(page.root), "Ala");
    assert.equal(barProgram(page.root), first.name);
    const button = phoneBarButton(page.root);
    assert.ok(button, "the bar holds a button");
    assert.equal(button.textContent, "Wejdź →");
    assert.ok(button.classList.contains("main"), "the main look");
    assert.equal(
      button.classList.contains("large"),
      false,
      "no larger size: that is the card's own button",
    );
    assert.equal(button.getAttribute("type"), "button", "it submits no form");
    assert.equal(button.disabled, false);
    await press(tileOf(page.root, "Bob"));
    assert.equal(barName(page.root), "Bob", "the bar follows the pick");
    assert.equal(
      barProgram(page.root),
      second.name,
      "the program of the picked character as its list shows it",
    );
  });
});

// D-329: the bar's „Wejdź →” does what „Wejdź jako {imię} →” does: it hands the page the picked character, the
// map and the program the list shows. Catches a bar button that sends the first character whoever is picked,
// one that sends no program of the list and one that does nothing.
test("the click on „Wejdź →” of the bar hands the page the picked character, the map and the program its list shows, as the card's button does", async () => {
  // decision: D-329 "In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times, with the name and the program of the picked character, under the program in `warning` how many of its rules the character will not carry out there (D-1020), and „Wejdź →” in the main look, which does what „Wejdź jako {imię} →” does."
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [, second] = state.programs;
    const picked = { ...state, mapPrograms: { 2: second.id } };
    const { calls } = await mount(page, propsOf(picked, "forest"));
    assert.ok(phoneBar(page.root), "precondition: the bar stands");
    await press(phoneBarButton(page.root));
    assert.deepEqual(calls, [["enter", 1, "forest", state.programs[0].id]]);
    await press(tileOf(page.root, "Bob"));
    assert.equal(barName(page.root), "Bob");
    await press(phoneBarButton(page.root));
    assert.deepEqual(calls.at(-1), ["enter", 2, "forest", second.id]);
    assert.equal(calls.length, 2, "one act for each click");
  });
});

// D-329, D-287: where no character takes a pick, or the team has none, or a manual map run waits or has ended,
// the bar stays on the page, with „Wejdź →” inactive and, where no character is picked, no name and no
// program. Catches a bar that goes with the pick, one that names a character that is not picked, and one that
// stays active where the card's button is inactive.
test("with no character picked the bar stands with „Wejdź →” inactive and no name and no program, and while a manual map run waits or has ended it stands inactive with the character picked", async () => {
  // decision: D-329 "Where no character takes a pick, or the team has none, the card holds no pick, no list of the program and none of the lines of a picked character — „Wejdzie: …”, the rules it will not carry out, the line of the practice, „Oceń na 12 ziarnach”, „Puść w pętlę” — and its main button, as „Wejdź →” of the bar of the phone, stands in its place inactive as „Wejdź →”, with no name and no program."
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive"
  await withPage(async (page) => {
    const empty = await mount(
      page,
      propsOf(withEdgeSolved(newGame()), "forest"),
    );
    assert.ok(phoneBar(page.root), "the bar stands over an empty team");
    assert.equal(phoneBarButton(page.root)?.textContent, "Wejdź →");
    assert.equal(phoneBarButton(page.root)?.disabled, true);
    assert.equal(page.root.querySelector(".maps-phone-bar-name"), null);
    assert.equal(page.root.querySelector(".maps-phone-bar-program"), null);
    await inAct(() => empty.screen.dispose());

    const loops = await mount(
      page,
      propsOf(solved(looping(teamOf("Ala", "Bob"), 1, 2)), "forest"),
    );
    assert.deepEqual(pickedNames(page.root), []);
    assert.equal(phoneBarButton(page.root)?.disabled, true);
    assert.equal(page.root.querySelector(".maps-phone-bar-name"), null);
    assert.equal(page.root.querySelector(".maps-phone-bar-program"), null);
    await inAct(() => loops.screen.dispose());

    for (const run of [waitingRun, endedRun]) {
      const waiting = run(solved(teamOf("Ala", "Bob")));
      const { screen } = await mount(page, propsOf(waiting, "forest"));
      assert.equal(barName(page.root), "Bob");
      assert.equal(barProgram(page.root), waiting.programs[0].name);
      assert.equal(phoneBarButton(page.root)?.textContent, "Wejdź →");
      assert.equal(phoneBarButton(page.root)?.disabled, true);
      await inAct(() => screen.dispose());
    }
  });
});

// D-499, D-40, D-329: the bar stands on `panel` with a line in `accent` at its top and its name in
// `text-strong` over its program in `text-secondary`; the computer layout shows no bar and the block of
// `@media` of the phone layout shows it. Catches a bar on another background, a line of another role, a name
// in the colour of the program, a bar drawn beside the card at 1280 px, and a bar that the phone layout leaves
// hidden.
test("the bar of the phone stands on panel with a line in accent at its top, its name in text-strong over its program in text-secondary, and is drawn only in the phone layout", async () => {
  // decision: D-533 "On the page of a map (D-329), in the phone layout, `accent` stands as the line at the top of the bar pinned to the bottom of the screen."
  // decision: D-329 "In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times"
  await withPage(async (page) => {
    const declared = styledBy(page);
    await mount(page, propsOf(teamOf("Ala"), "forest"));
    const bar = phoneBar(page.root);
    assert.ok(bar, "precondition: the bar stands");
    assert.equal(declared(bar, "background"), "var(--panel)");
    assert.match(
      declared(bar, "border-top"),
      /var\(--frame-width\) solid var\(--accent\)/,
    );
    assert.equal(
      declared(bar, "display"),
      "none",
      "no bar where the block of the phone layout does not apply",
    );
    const phone = declaredIn(page, ["(width < 1280px)"]);
    assert.notEqual(
      phone(bar, "display"),
      "none",
      "the block of the phone layout shows the bar",
    );
    assert.equal(phone(bar, "position"), "sticky", "pinned in the window");
    assert.match(phone(bar, "bottom"), /^0(px)?$/, "at its bottom");
    assert.equal(
      declared(page.root.querySelector(".maps-phone-bar-name"), "color"),
      "var(--text-strong)",
    );
    assert.equal(
      declared(page.root.querySelector(".maps-phone-bar-program"), "color"),
      "var(--text-secondary)",
    );
  });
});

// D-504: the result of a judging stands in an area of its own, the last of the card, and where no result
// stands there is none. Catches a result drawn straight into the card, which the card cannot give the rest of
// its height, an area that outlives its result, and an area drawn before the buttons.
test("the result of a judging stands in an area of the card that is its last and holds the result alone, and with no result there is no area", async () => {
  // decision: D-504 "Its upper part — the tiles, the list „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, the line of the practice, „Oceń na 12 ziarnach” and „Puść w pętlę” — stands whole in the window, and the result of a judging under the buttons takes the rest of the window's height and scrolls in its own area where it is longer"
  await withPage(async (page) => {
    const state = solved(teamOf("Ala", "Bob"));
    const { screen } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    assert.equal(page.root.querySelector(".send-card-result"), null);
    await press(judgeButton(page.root));
    await until(() => resultOf(page.root) !== null);
    const card = page.root.querySelector(".send-card");
    assert.equal(kinds(card).at(-1), "send-card-result", "the card's last");
    assert.equal(kinds(card).at(-2), "send-card-foot", "under the buttons");
    const area = card.lastElementChild;
    assert.deepEqual(kinds(area), ["judging-result"], "the result alone");
    await press(tileOf(page.root, "Bob"));
    assert.equal(page.root.querySelector(".send-card-result"), null);
    await inAct(() => screen.dispose());
  });
});

// D-504: in the computer layout the card is held in the window and never taller than it, its result in an
// area of its own that takes the rest and scrolls, the whole card scrolling in itself where its upper part
// does not fit. Where the card lies in a real window is the browser check's: jsdom lays nothing out, so this
// holds only what the stylesheet declares. Catches a card with no hold, one that is not bounded by the window,
// a result that scrolls nowhere or does not give way to the upper part, a card that cannot scroll in itself
// and a column of the card shorter than the row, which ends the hold at the end of the left column.
test("the stylesheet holds the card in the window, bounds it by the window's height and gives the result an area that takes the rest and scrolls", async () => {
  // decision: D-504 "In the computer layout the card „Wyślij na wyprawę” of the page of a map (D-329) stays held in the window while the page scrolls on from the moment the page has scrolled it to the top of the window, whatever the height of the left column of the page, and is never taller than the window."
  // decision: D-504 "Its upper part — the tiles, the list „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, the line of the practice, „Oceń na 12 ziarnach” and „Puść w pętlę” — stands whole in the window, and the result of a judging under the buttons takes the rest of the window's height and scrolls in its own area where it is longer; where the upper part alone does not fit the window, the whole card scrolls in itself."
  await withPage(async (page) => {
    const declared = styledBy(page);
    const state = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(state, "forest"), {
      judge: () => MIXED,
    });
    await press(judgeButton(page.root));
    await until(() => resultOf(page.root) !== null);
    const card = page.root.querySelector(".send-card");
    assert.equal(declared(card, "position"), "sticky");
    assert.match(declared(card, "top"), /var\(--space-/);
    assert.match(declared(card, "max-height"), /100vh/);
    assert.equal(declared(card, "overflow-y"), "auto", "the card scrolls");
    const area = card.querySelector(".send-card-result");
    assert.equal(declared(area, "overflow-y"), "auto", "the result scrolls");
    assert.match(
      declared(area, "min-height"),
      /^\d/,
      "it can be cut below its content: an item of a column that keeps its own height as its floor never scrolls",
    );
    assert.match(declared(area, "flex"), /^1 1 /, "and takes the rest");
    assert.equal(
      declared(card.closest(".map-page-side"), "align-self"),
      "stretch",
      "the column is as tall as the row, so the hold does not end with the left column",
    );
    await inAct(() => screen.dispose());
  });
});

// The styleguide rule "A name typed by the player breaks in its row": the main button names the picked
// character, so a name with no space breaks inside it and the page does not grow to the side. Catches a button
// that keeps a long name in one piece and widens the card past a phone.
test("a name with no space breaks inside the main button of the card", async () => {
  await withPage(async (page) => {
    const declared = styledBy(page);
    const name = "Bartłomiejnadzwyczajniedługieimię";
    await mount(page, propsOf(teamOf(name), "forest"));
    assert.equal(mainButton(page.root).textContent, `Wejdź jako ${name} →`);
    assert.equal(
      declared(mainButton(page.root), "overflow-wrap"),
      "anywhere",
      "the word breaks where it must",
    );
  });
});

// The screen draws anew from what the page gives and keeps the card's controls, and takes it out when disposed.
test("update draws the card anew and keeps its controls, and dispose takes the card out of the page", async () => {
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(state, "forest"));
    const list = page.root.querySelector("select");
    const enter = mainButton(page.root);
    assert.ok(
      list && enter,
      "precondition: the card stands with its list and its button",
    );
    await inAct(() => screen.update(propsOf(state, "forest", NOW + HOUR)));
    assert.equal(
      page.root.querySelector("select"),
      list,
      "the same list stays",
    );
    assert.equal(mainButton(page.root), enter, "the same button stays");
    await inAct(() => screen.dispose());
    assert.equal(page.root.querySelector(".send-card"), null);
    assert.equal(screen.element.isConnected, false);
    await inAct(() => screen.update(propsOf(state, "forest")));
    assert.equal(screen.element.querySelector(".send-card"), null);
  });
});
