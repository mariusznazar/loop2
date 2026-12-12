// The card „Wyślij na wyprawę” of the page of a map (D-329, D-505, D-217, D-287, D-170, D-180, D-188, D-440,
// D-489, D-274, D-499) on jsdom through tests/view/page-document.mjs (D-264), drawn by the screen Mapy under
// `#/mapy/{map}`: a tile for each character with its picture, name and line, the pick and its passing on, the
// list „Program” with the mark of the judging remembered, „Wejdzie: …”, the clipped-plan line, the main button
// and the line of the practice, the sentence of a manual map run that waits, and the card with no pick. The
// words of the tiles and the pick are the pure functions of send-lines.test.mjs; here stand what the card
// draws of them, in which roles and with what an act hands the page. Where the card lies in a real window,
// at the two sizes, is the browser check's (D-88): jsdom lays nothing out and leaves the blocks of `@media`
// out.
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { contentFingerprint } from "../../dist/browser/sim/judging-record.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { openJudgingCache } from "../../dist/browser/view/judging-cache.js";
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

/** Builds the screen in the page's body; `calls` lists what the screen handed the page. */
async function mount({ root }, props) {
  const calls = [];
  let screen = null;
  const controls = Object.fromEntries(
    ["pick", "enter", "startLoop", "stop", "judge"].map((name) => [
      name,
      (...values) => {
        calls.push([name, ...values]);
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
// the line, and a picture drawn from a file the data do not give the archetype.
test("the card holds a tile for each character in the order of creation: its picture, its name, its line of where it is and its resurrection with no dot, and the round mark of the pick", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick"
  // decision: D-329 "The line of a tile, with the words of D-447 a tile that takes no pick shows (D-505), is no line of what the character does (D-447), so no dot „●” stands before it (D-39)."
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
      assert.match(picture.style.backgroundImage, /\/sprites\/mage-idle\.png/);
    }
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

// D-505, D-287: the words a tile that takes no pick gives of where its character is: an earning loop, a map
// run that goes on or waits, one that ended in death. Catches the words of the mockup, a minute or a number
// of the loop on the tile, and the ending of a map run left out.
test("a tile that takes no pick says where its character is: „Pętla: Las”, „Przejście: Las” and „Przejście: Las · postać zginęła”, then „ · wskrzeszenia 3 z 3”", async () => {
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop: „Przejście: {mapa}” while the manual map run of its character goes on or waits in a pause, „Przejście: {mapa} · postać zginęła” or „Przejście: {mapa} · mapa rozwiązana” once that map run has ended and waits for „Restart” or „Zakończ”,"
  await withPage(async (page) => {
    const base = solved(teamOf("Ala", "Bob"));
    const { screen } = await mount(page, propsOf(looping(base, 1), "forest"));
    const lines = () =>
      tiles(page.root).map((tile) => text(tile, ".pick-cell-line"));
    assert.deepEqual(lines(), [
      "Pętla: Las · wskrzeszenia 3 z 3",
      "W obozie · wskrzeszenia 3 z 3",
    ]);
    const running = send(base, { mapId: "forest", characterId: 1 }, 1).state;
    await inAct(() => screen.update(propsOf(running, "forest")));
    assert.equal(lines()[0], "Przejście: Las · wskrzeszenia 3 z 3");
    await inAct(() => screen.update(propsOf(waitingRun(base), "forest")));
    assert.equal(lines()[0], "Przejście: Las · wskrzeszenia 3 z 3");
    await inAct(() => screen.update(propsOf(endedRun(base), "forest")));
    assert.match(
      lines()[0],
      /^Przejście: Las · postać zginęła · wskrzeszenia \d z 3$/,
    );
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
    const state = { ...base, pickedPrograms: { 2: second.id } };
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
  // decision: D-287 "Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”"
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
      for (const gone of ["select", ".send-card-enters", ".send-card-practice"])
        assert.equal(page.root.querySelector(gone), null, `no ${gone}`);
    }
  });
});

// --- the program, what enters, the button and the practice -----------------------------------------

// D-170: the list „Program” shows the program of the picked character in the order of the player's list,
// and a change hands the page the character and the program picked. Catches a list of another character
// than the picked one, and a pick handed for the wrong character.
test("the list „Program” is the picked character's, shows its program in the order of the player's list and a change hands the page the pick", async () => {
  // decision: D-170 "The player picks the program a character enters a map with on the select list under the label „Program”, whose options are the names of the player's programs, in the card „Wyślij na wyprawę” of the page of a map, for the character picked there (D-329)."
  // decision: D-170 "The list shows the first program still on the player's list of these: the program picked for that character before it is sent, which stays with the character until it is sent; the program that character used last, the program it was switched to during a map run included; the program with which any character last entered a map; the first program of the player's list"
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [first, second] = state.programs;
    const picked = { ...state, pickedPrograms: { 2: second.id } };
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

// D-180, D-329: „Wejdzie: …” stands always, for the picked character; it is what a send takes from the chest,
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
  // decision: D-64 "The backpack's cap counts the pieces of all items together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. Carrying capacity is 15 pieces, and the character skill trees have no branch that raises it."
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64)."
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
        "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 18 sztuk.",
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
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} sztuk.” in `warning` stands when its entry cap is below the smaller of the take list's requested total in that character's chosen program and the height of the character's backpack (D-64)."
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
        "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 5 sztuk.",
      );
      assert.equal(text(card, ".send-card-enters"), "Wejdzie: patyk 5");
      assert.deepEqual(kinds(card), [
        "send-card-heading",
        "send-card-tiles",
        "send-card-program",
        "send-card-enters",
        "trip-warning",
        "send-card-enter",
        "send-card-practice",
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
  // decision: D-274 "On the page of a map the main button stands at „Wejdź jako {imię} →” of the card „Wyślij na wyprawę”"
  await withPage(async (page) => {
    const state = createProgram(teamOf("Ala", "Bob")).state;
    const [, second] = state.programs;
    const picked = { ...state, pickedPrograms: { 2: second.id } };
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
// heading takes the focus from the bar of „Wejdź — wybierz postać” though it stands in no order of the keyboard.
// Catches a card framed in divider and a heading in the keyboard's order.
test("the card is framed in accent and its heading is a section heading that stands outside the order of the keyboard", async () => {
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`"
  // decision: D-499 "On the screen Mapy it also stands around the circle of a map that waits to be solved and as its icon or „●”, around the card „Wyślij na wyprawę” of the page of a map, as the dot of the option chosen in the round mark of the pick on the tile of the picked character in that card,"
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
  // decision: D-329 "The line of the practice of the map reads „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” at a character that has not completed the map and „Tę mapę już rozwiązała: przejście nie da jej wprawy.” at one that has (D-489)."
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

/** The judging cache of the account's game made at `MADE`, opened on `storage` with `state` as the loaded game. */
function cacheOn(storage, state) {
  const opened = { ...state, madeAtMs: MADE };
  const cache = openJudgingCache({
    accountId: ACCOUNT,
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
    const picked = { ...base, pickedPrograms: { 1: second.id } };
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
