// The switch of the screen Mapy that picks whose solving the maps show (D-325, D-331, D-329), on jsdom
// through tests/view/page-document.mjs (D-264). The expected values are written out by hand from the data of
// Las: Skraj lasu solved opens Las, which opens Las — głębiej. Rendering is the browser check's (D-88).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { layOutStrips } from "./strip-layout.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { stripLines } from "../../dist/browser/view/strip-lines.js";
import { catalogLines } from "../../dist/browser/view/catalog-lines.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;

/**
 * A team of the given names and archetypes with Skraj lasu solved, and nobody's completions yet. The player
 * has met every archetype, so no map marks somebody not met.
 */
function teamOf(...characters) {
  const base = newGame();
  let state = {
    ...base,
    understanding: {
      ...base.understanding,
      archetypes: ["cook", "craftsman", "elementalMage"],
    },
  };
  for (const [name, archetype] of characters)
    state = createCharacter(state, name, archetype).state;
  return withEdgeSolved(state);
}

/** The state with `solvedMaps` solved and each character named in `completed` having completed those. */
function solvedBy(state, solvedMaps, completed) {
  return {
    ...state,
    solvedMaps,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        completedMaps: completed[character.name] ?? [],
      })),
    },
  };
}

// Kuba solved Skraj lasu, Ola solved Skraj lasu and Las.
const STATE = solvedBy(teamOf(["Kuba"], ["Ola"]), ["forestEdge", "forest"], {
  Kuba: ["forestEdge"],
  Ola: ["forestEdge", "forest"],
});

const propsOf = (state, mapId = null) => ({
  state,
  nowMs: NOW,
  mapId,
  readRecord: () => null,
  readMapRecord: () => null,
});

async function mount({ root }, props) {
  let screen = null;
  const controls = Object.fromEntries(
    ["pick", "enter", "startLoop", "judge"].map((name) => [name, () => {}]),
  );
  await inAct(() => {
    screen = createMapsScreen({ controls, props });
    root.append(screen.element);
  });
  return screen;
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);
const who = (root) => all(root, ".maps-who button");
const pressWho = (root, name) =>
  inAct(() => press(who(root).find((button) => button.textContent === name)));
const pickedWho = (root) =>
  who(root)
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
const circle = (root, mapId) =>
  root.querySelector(`.region-circle[href="#/mapy/${mapId}"]`);
const cardPick = (root) =>
  texts(root, '.send-card .pick-tile[aria-pressed="true"] .pick-cell-name');
const pressTile = (root, name) =>
  inAct(() =>
    press(
      all(root, ".send-card .pick-tile").find(
        (tile) => tile.querySelector(".pick-cell-name").textContent === name,
      ),
    ),
  );

test("the switch stands from the second character, with „Cała drużyna” and each character of the team in order, each with its picture, and „Cała drużyna” picked", async () => {
  // decision: D-1013 "From the second character of the team, the screen Mapy lets the player pick the whole team or one character"
  // decision: D-272 "The picture of a character stands too on its button in the switch of the screen Mapy (D-1013)."
  await withPage(async (page) => {
    const screen = await mount(page, propsOf(teamOf(["Kuba"])));
    assert.equal(page.root.querySelector(".maps-who"), null);
    await inAct(() => screen.update(propsOf(STATE)));
    assert.deepEqual(texts(page.root, ".maps-who button"), [
      "Cała drużyna",
      "Kuba",
      "Ola",
    ]);
    assert.deepEqual(
      who(page.root).map(
        (button) => button.querySelector(".character-portrait") !== null,
      ),
      [false, true, true],
    );
    assert.deepEqual(pickedWho(page.root), ["Cała drużyna"]);
    // Between the bar of tabs and the content of the tab, under every tab.
    for (const name of ["Krainy", "Co daje", "Postęp"]) {
      await inAct(() => press(tabNamed(page.root, name)));
      const switched = page.root.querySelector(".maps-who");
      assert.ok(
        switched.previousElementSibling.matches(".maps-catalog-tabs"),
        name,
      );
      assert.ok(
        switched.nextElementSibling.matches(".maps-catalog-body"),
        name,
      );
    }
  });
});

test("with a character picked a map only somebody else solved says so on its strip and in the lists, and the counters say whose completions they count", async () => {
  // decision: D-325 "With a character picked in the switch of D-1013, the counter and the bar of a region in „Krainy” count the maps of the region that character has completed"
  // decision: D-1013 "With a character picked, every tab shows which maps that character has completed and which only somebody else has"
  // decision: D-1014 "With a character picked (D-1013), a solved map that character has not completed has on the strip of its region a circle whose frame is dashed in `positive`"
  // decision: D-1014 "In „Co daje” and „Postęp” the row of such a map has the state circle „○” in `positive`"
  // decision: D-134 "While a character is picked on the screen Mapy (D-1013), a solved map that character has not completed is marked there as D-1014 gives."
  // decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved"
  // decision: D-1014 "A reader of the screen reads „Rozwiązana przez kogoś innego” at the one and „Rozwiązana” at the other, and a map not yet solved or not yet opened stands as for the team."
  await withPage(async (page) => {
    await mount(page, propsOf(STATE));
    const rowState = (mapId) =>
      page.root.querySelector(`a[href="#/mapy/${mapId}"] .maps-catalog-state`);
    // With the whole team a solved map has its state circle filled, whoever completed it.
    await inAct(() => press(tabNamed(page.root, "Postęp")));
    assert.equal(rowState("forest").textContent, "●");
    await inAct(() => press(tabNamed(page.root, "Krainy")));
    const unsolved = () =>
      all(page.root, ".region-circle.waiting, .region-circle.padlock").map(
        (each) => each.outerHTML,
      );
    const teamUnsolved = unsolved();
    await pressWho(page.root, "Kuba");
    assert.deepEqual(unsolved(), teamUnsolved);
    assert.ok(circle(page.root, "forestEdge").classList.contains("solved"));
    const other = circle(page.root, "forest");
    assert.ok(other.classList.contains("other"));
    assert.equal(
      other.querySelector(".region-disc").getAttribute("aria-label"),
      "Rozwiązana przez kogoś innego",
    );
    assert.equal(other.querySelector(".region-disc").textContent, "✓");
    assert.equal(
      other.querySelector(".region-practice").textContent,
      "da wprawę",
    );
    assert.equal(texts(page.root, ".region-count")[0], "Kuba: 1 z 19");

    await inAct(() => press(tabNamed(page.root, "Co daje")));
    assert.equal(rowState("forest").textContent, "○");
    assert.equal(
      rowState("forest").closest("a").querySelector(".maps-catalog-practice")
        .textContent,
      "da wprawę",
    );
    await inAct(() => press(tabNamed(page.root, "Postęp")));
    assert.equal(
      texts(page.root, ".maps-catalog-counter")[0],
      "Kuba: 1 z 4 poznanych",
    );
    const row = page.root.querySelector('a[href="#/mapy/forest"]');
    const state = row.querySelector(".maps-catalog-state");
    assert.equal(state.textContent, "○");
    assert.equal(
      state.getAttribute("aria-label"),
      "Rozwiązana przez kogoś innego",
    );
    assert.equal(
      row.querySelector(".maps-catalog-practice").textContent,
      "da wprawę",
    );
    await pressWho(page.root, "Cała drużyna");
    assert.equal(rowState("forest").textContent, "●");
    assert.equal(page.root.querySelector(".maps-catalog-practice"), null);
  });
});

test("the pick of the switch lives while the screen stands, under the address of a map too, and a screen built anew shows „Cała drużyna”", async () => {
  // decision: D-325 "The screen opens with „Cała drużyna” picked, and the pick of the switch lives while the screen Mapy stands"
  await withPage(async (page) => {
    const screen = await mount(page, propsOf(STATE));
    await pressWho(page.root, "Ola");
    await inAct(() => screen.update(propsOf(STATE, "forest")));
    await inAct(() => screen.update(propsOf(STATE)));
    assert.deepEqual(pickedWho(page.root), ["Ola"]);
    page.root.replaceChildren();
    await mount(page, propsOf(STATE));
    assert.deepEqual(pickedWho(page.root), ["Cała drużyna"]);
  });
});

test("each opening of the page of a map picks in the card the character picked over the maps, and a pick in the card changes neither that pick nor the one of „Cała drużyna”", async () => {
  // decision: D-1015 "With a character picked in the switch of the screen Mapy (D-1013), each opening of the page of a map picks that character in the card"
  // decision: D-1015 "A pick made then in the card lasts until the player leaves the page"
  await withPage(async (page) => {
    const screen = await mount(page, propsOf(STATE, "forest"));
    assert.deepEqual(cardPick(page.root), ["Kuba"]);
    const open = () => inAct(() => screen.update(propsOf(STATE, "forest")));
    const close = () => inAct(() => screen.update(propsOf(STATE)));
    await close();
    await pressWho(page.root, "Ola");
    await open();
    assert.deepEqual(cardPick(page.root), ["Ola"]);
    await pressTile(page.root, "Kuba");
    assert.deepEqual(cardPick(page.root), ["Kuba"]);
    await close();
    assert.deepEqual(pickedWho(page.root), ["Ola"]);
    await open();
    assert.deepEqual(cardPick(page.root), ["Ola"]);
    await close();
    await pressWho(page.root, "Cała drużyna");
    await open();
    assert.deepEqual(cardPick(page.root), ["Kuba"]);
    await pressTile(page.root, "Ola");
    await close();
    await pressWho(page.root, "Kuba");
    await open();
    assert.deepEqual(cardPick(page.root), ["Kuba"]);
    await close();
    // A pick on the page of a character picked over the maps that differs from the one „Cała drużyna”
    // holds, which a pick leaking into it would overwrite.
    await close();
    await pressWho(page.root, "Ola");
    await open();
    await pressTile(page.root, "Kuba");
    await close();
    await pressWho(page.root, "Cała drużyna");
    await open();
    assert.deepEqual(cardPick(page.root), ["Ola"]);
  });
});

const openAt = (state, name) =>
  stripLines(
    state.solvedMaps,
    "computer",
    state.understanding.archetypes,
    name === null
      ? null
      : state.team.characters.find((character) => character.name === name),
  ).regions[0];

test("with a character picked a strip opens at the first open map it has not completed, and with none at the first that waits", () => {
  // decision: D-1014 "With a character picked, a strip opens at the first open map of its region that the character has not completed and can solve"
  assert.equal(openAt(STATE, null).openAt, "forestDeep");
  assert.equal(openAt(STATE, "Kuba").openAt, "forest");
  assert.equal(openAt(STATE, "Ola").openAt, "forestDeep");
});

test("a strip skips a map the picked character can never solve and opens at the next it can", () => {
  // decision: D-1014 "A map the picked character can never solve, the one whose card says so (D-327), keeps its mark with no „da wprawę”, and no strip opens at it for that character"
  const every = Object.keys(MAPS);
  const skipped = ["forestGlade", "forestRavine"];
  const state = solvedBy(teamOf(["Kuba"], ["Mag", "elementalMage"]), every, {
    Mag: every.filter((id) => !skipped.includes(id)),
  });
  assert.equal(openAt(state, "Mag").openAt, "forestRavine");
});

test("a map the picked character can never solve carries no „da wprawę” and opens no strip", () => {
  // decision: D-1014 "A map the picked character can never solve, the one whose card says so (D-327), keeps its mark with no „da wprawę”"
  const state = solvedBy(
    teamOf(["Kuba"], ["Mag", "elementalMage"]),
    ["forestEdge", "forest", "slope", "forestGlade"],
    { Kuba: ["forestEdge", "forest", "slope", "forestGlade"] },
  );
  const mag = openAt(state, "Mag");
  const glade = mag.circles.find((each) => each.id === "forestGlade");
  assert.equal(glade.state, "other");
  assert.equal(glade.practice, false);
  assert.equal(mag.circles.find((each) => each.id === "forest").practice, true);
  assert.equal(mag.openAt, "forestEdge");
  const lines = catalogLines({
    solvedMaps: state.solvedMaps,
    query: "",
    view: "postep",
    viewer: state.team.characters[1],
    recordOf: () => null,
  });
  const rows = lines.regions.flatMap((region) => region.rows);
  assert.deepEqual(rows.find((row) => row.id === "forestGlade").byOther, {
    practice: false,
  });
});

// Kuba, Ola and Iza; Skraj lasu and Las solved, Iza having completed Skraj lasu.
const THREE = solvedBy(
  teamOf(["Kuba"], ["Ola"], ["Iza"]),
  ["forestEdge", "forest"],
  { Ola: ["forestEdge"], Iza: ["forestEdge"] },
);
const IZA = THREE.team.characters[2].id;
const AWAY = {
  "an earning loop": startLoop(
    THREE,
    { mapId: "forestEdge", characterId: IZA },
    NOW,
  ).state,
  "the manual map run": send(
    THREE,
    { mapId: "forestEdge", characterId: IZA },
    NOW,
  ).state,
};

test("where the character picked over the maps takes no pick, the card picks the first character of the team that takes one, not the one it holds for „Cała drużyna”", async () => {
  // decision: D-1013 "Any character can be picked, one in an earning loop or in the manual map run (D-55) included."
  // decision: D-1015 "With a character picked in the switch of the screen Mapy (D-1013), each opening of the page of a map picks that character in the card, or, where it takes no pick, the first character of D-54 that takes one."
  for (const [where, state] of Object.entries(AWAY)) {
    await withPage(async (page) => {
      const screen = await mount(page, propsOf(state, "forest"));
      await pressTile(page.root, "Ola");
      await inAct(() => screen.update(propsOf(state)));
      await pressWho(page.root, "Iza");
      assert.deepEqual(pickedWho(page.root), ["Iza"], where);
      await inAct(() => screen.update(propsOf(state, "forest")));
      assert.deepEqual(cardPick(page.root), ["Kuba"], where);
    });
  }
});

const VIEW = 300;
const lasBox = (root) => root.querySelector(".region-scroll");
const scrollTo = async (root, left) => {
  const box = lasBox(root);
  box.scrollLeft = left;
  await inAct(() => fire(box, "scroll"));
};

test("each change of the pick, the return to „Cała drużyna” included, opens a strip anew, and between changes it stays where the player left it", async () => {
  // decision: D-1014 "Each change of the pick of the switch, the return to „Cała drużyna” included, opens every strip anew, and from then on the strip stays where the player leaves it, as D-331 gives."
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const screen = await mount(page, propsOf(STATE));
    // In the phone layout a circle stands 56 px and 96 px for each place before it from the start of the
    // path, and a strip opens one and a half steps before its circle: the second circle at 8 px, the third
    // at 104 px.
    assert.equal(lasBox(page.root).scrollLeft, 104);
    for (const [name, opening] of [
      ["Kuba", 8],
      ["Ola", 104],
      ["Cała drużyna", 104],
      ["Kuba", 8],
    ]) {
      await scrollTo(page.root, 500);
      await pressWho(page.root, name);
      assert.equal(lasBox(page.root).scrollLeft, opening, name);
    }
    await scrollTo(page.root, 500);
    await inAct(() => screen.update(propsOf(STATE, "forest")));
    await inAct(() => screen.update(propsOf(STATE)));
    await pressWho(page.root, "Kuba");
    assert.equal(lasBox(page.root).scrollLeft, 500);
  });
});

test("where the picked character has no open map of a region left, the strip opens where it opens with „Cała drużyna”", () => {
  // decision: D-1014 "With a character picked, a strip opens at the first open map of its region that the character has not completed and can solve, and where none stands, where it opens with „Cała drużyna” picked (D-331)."
  const every = Object.keys(MAPS);
  const state = solvedBy(teamOf(["Kuba"], ["Ola"]), every, { Kuba: every });
  const team = openAt(state, null).openAt;
  assert.notEqual(team, null);
  assert.equal(openAt(state, "Kuba").openAt, team);
});

test("with a character picked the rows of the lists keep the order of the team's, and a map it completed is read „Rozwiązana” on the strip and in the list", async () => {
  // decision: D-1014 "A reader of the screen reads „Rozwiązana przez kogoś innego” at the one and „Rozwiązana” at the other"
  // decision: D-1014 "In „Co daje” and „Postęp” the row of such a map has the state circle „○” in `positive`, read as „Rozwiązana przez kogoś innego”, and „da wprawę” in `accent` beside the name, the order of the rows as for the team."
  const state = solvedBy(
    teamOf(["Kuba"], ["Ola"]),
    ["forestEdge", "forest", "forestDeep"],
    { Kuba: ["forestDeep"], Ola: ["forestEdge", "forest", "forestDeep"] },
  );
  for (const view of ["coDaje", "postep"]) {
    const ids = (viewer) => {
      const lines = catalogLines({
        solvedMaps: state.solvedMaps,
        query: "",
        view,
        viewer,
        recordOf: () => null,
      });
      return (lines.groups ?? lines.regions).map((group) =>
        group.rows.map((row) => row.id),
      );
    };
    assert.deepEqual(ids(state.team.characters[0]), ids(null), view);
  }
  await withPage(async (page) => {
    await mount(page, propsOf(state));
    await pressWho(page.root, "Kuba");
    assert.equal(
      circle(page.root, "forestDeep")
        .querySelector(".region-disc")
        .getAttribute("aria-label"),
      "Rozwiązana",
    );
    await inAct(() => press(tabNamed(page.root, "Postęp")));
    const row = page.root.querySelector(
      'a[href="#/mapy/forestDeep"] .maps-catalog-state',
    );
    assert.equal(row.textContent, "●");
    assert.equal(row.getAttribute("aria-label"), "Rozwiązana");
  });
});

const tabNamed = (root, name) =>
  all(root, ".maps-catalog-tabs button").find((button) =>
    button.textContent.startsWith(name),
  );

test("with a character picked the bar of a region and the counter of a region in „Postęp” count its completions, and the counters of the tabs and of the resources stay the team's", async () => {
  // decision: D-325 "With a character picked in the switch of D-1013, the counter and the bar of a region in „Krainy” count the maps of the region that character has completed, and the counters of „Postęp”, at a region and over its list, count its completed maps among those they count for the team"
  // decision: D-325 "The counters under the names of the tabs and the counter of the resources of „Co daje” stay the team's."
  await withPage(async (page) => {
    await mount(page, propsOf(STATE));
    const bar = () =>
      Math.round(
        Number.parseFloat(
          page.root.querySelector(".region-bar-fill").style.width,
        ),
      );
    const tabs = () => texts(page.root, ".maps-catalog-tabs button");
    const counter = () =>
      page.root.querySelector(".maps-catalog-counter").textContent;
    // Las holds nineteen maps: two solved by the team, one of them completed by Kuba.
    assert.equal(bar(), 11);
    const teamTabs = tabs();
    await inAct(() => press(tabNamed(page.root, "Co daje")));
    const teamResources = counter();
    await inAct(() => press(tabNamed(page.root, "Krainy")));
    await pressWho(page.root, "Kuba");
    assert.equal(bar(), 5);
    assert.deepEqual(tabs(), teamTabs);
    await inAct(() => press(tabNamed(page.root, "Co daje")));
    assert.equal(counter(), teamResources);
    await inAct(() => press(tabNamed(page.root, "Postęp")));
    assert.equal(
      texts(page.root, ".maps-catalog-region-count")[0],
      "· Kuba: 1 z 19",
    );
  });
});

test("a long name breaks in the counters of „Postęp” that carry it", async () => {
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(STATE));
    await pressWho(page.root, "Kuba");
    await inAct(() => press(tabNamed(page.root, "Postęp")));
    const read = (selector) =>
      page.window.getComputedStyle(page.root.querySelector(selector));
    for (const selector of [
      ".maps-catalog-counter",
      ".maps-catalog-region-count",
    ])
      assert.equal(read(selector).overflowWrap, "anywhere", selector);
    // A part of the flex row of the heading, which without this keeps the width of its longest word.
    assert.equal(read(".maps-catalog-region-count").minWidth, "0px");
  });
});
