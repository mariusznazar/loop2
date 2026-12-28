// The switch of the screen Mapy that picks whose solving the maps show (D-325, D-331, D-329), on jsdom
// through tests/view/page-document.mjs (D-264). The expected values are written out by hand from the data of
// Las: Skraj lasu solved opens Las, which opens Las — głębiej. Rendering is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { stripLines } from "../../dist/browser/view/strip-lines.js";
import { catalogLines } from "../../dist/browser/view/catalog-lines.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;

/** A team of the given names and archetypes with Skraj lasu solved, and nobody's completions yet. */
function teamOf(...characters) {
  const base = newGame();
  let state = {
    ...base,
    understanding: {
      ...base.understanding,
      archetypes: ["craftsman", "elementalMage"],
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
  });
});

test("with a character picked a map only somebody else solved says so on its strip and in the lists, and the counters say whose completions they count", async () => {
  // decision: D-325 "With a character picked in the switch of D-1013, the counter and the bar of a region in „Krainy” count the maps of the region that character has completed"
  // decision: D-1013 "With a character picked, every tab shows which maps that character has completed and which only somebody else has"
  // decision: D-1014 "With a character picked (D-1013), a solved map that character has not completed has on the strip of its region a circle whose frame is dashed in `positive`"
  // decision: D-1014 "In „Co daje” and „Postęp” the row of such a map has the state circle „○” in `positive`"
  // decision: D-134 "While a character is picked on the screen Mapy (D-1013), a solved map that character has not completed is marked there as D-1014 gives."
  await withPage(async (page) => {
    await mount(page, propsOf(STATE));
    await pressWho(page.root, "Kuba");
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

    const tab = (name) =>
      all(page.root, ".maps-catalog-tabs button").find((button) =>
        button.textContent.startsWith(name),
      );
    await inAct(() => press(tab("Postęp")));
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
