// The choice of the archetype on the open tile „+ nowa postać” of the screen Siedziba (D-52, D-541,
// D-502, D-44, D-40) on jsdom through tests/view/page-document.mjs (D-264): with one archetype the tile
// looks as it did, with two or more the tile holds one cell per archetype in the order of the
// Understanding, the first picked at the start, and the choice goes back to the first with every
// closing and creation. The look and the real focus order are the browser walk's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";

const NOW = 1_800_000_000_000;

/** The team of two characters, Ala and Ola, with the Understanding holding `archetypes` in that order. */
function teamWith(archetypes) {
  let state = newGame();
  state = { ...state, understanding: { ...state.understanding, archetypes } };
  for (const name of ["Ala", "Ola"]) state = createCharacter(state, name).state;
  return state;
}

/** A state with an empty team, the Understanding holding `archetypes`. */
function emptyTeamWith(archetypes) {
  const state = newGame();
  return {
    ...state,
    team: { ...state.team, characters: [] },
    understanding: { ...state.understanding, archetypes },
  };
}

const propsOf = (state) => ({ state, nowMs: NOW });
const nameOf = (archetype) => ARCHETYPES[archetype].name;

/** Builds the screen in the page's body; `calls` records what the screen handed the page. */
async function mount({ root }, state) {
  const calls = [];
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({
      controls: {
        create: (name, archetype) => calls.push(["create", name, archetype]),
        stop: () => {},
        closeReport: () => {},
        takePractice: () => {},
      },
      props: propsOf(state),
    });
    root.append(screen.element);
  });
  return { screen, calls };
}

/** Presses a key on an element inside act, as a browser sends it a keydown. */
function pressKey(target, key) {
  const { KeyboardEvent } = globalThis.window;
  return inAct(() =>
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })),
  );
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const buttonNamed = (root, name) =>
  all(root, "button").find((button) => button.textContent === name);
const nameField = (root) =>
  all(root, "input").find(
    (input) => input.getAttribute("aria-label") === "Imię nowej postaci",
  );
const addTile = (root) => buttonNamed(root, "+ nowa postać");
/** The cells of the choice in the open tile, in their order. */
const cellsOf = (root) => all(root, ".team-add.open .pick-cell");
/** The one chosen cell of the open tile, or undefined. */
const chosenOf = (root) =>
  cellsOf(root).filter((cell) => cell.getAttribute("aria-pressed") === "true");

async function openTile(page) {
  await press(addTile(page.root));
  return page.root.querySelector(".team-add.open");
}

// Catches a tile that shows a choice where the Understanding holds one archetype: with the mage alone
// the tile keeps its line of the archetype's icon and name, with no cell and no group.
test("with one archetype the open tile keeps its line and holds no choice", async () => {
  // decision: D-52 "The player picks the archetype of a new character among those the Understanding holds (D-541)."
  await withPage(async (page) => {
    await mount(page, teamWith(["elementalMage"]));
    const open = await openTile(page);
    assert.equal(open.querySelector(".pick-cell"), null, "no cell");
    assert.equal(open.querySelector('[role="group"]'), null, "no group");
    assert.equal(
      open.querySelector(".team-add-archetype").textContent,
      nameOf("elementalMage"),
    );
    assert.deepEqual(
      all(open, "button").map((button) => button.textContent),
      ["Załóż", "Anuluj"],
    );
  });
});

// Catches a choice that lists the archetypes in the order of the data instead of the order of the
// Understanding, and one that starts with no cell picked.
test("with two archetypes the open tile holds one cell each in the order of the Understanding, the first picked", async () => {
  // decision: D-52 "The player picks the archetype of a new character among those the Understanding holds (D-541)."
  await withPage(async (page) => {
    await mount(page, teamWith(["craftsman", "elementalMage"]));
    const open = await openTile(page);
    const cells = cellsOf(open);
    assert.deepEqual(
      cells.map((cell) => cell.textContent),
      [nameOf("craftsman"), nameOf("elementalMage")],
    );
    assert.equal(cells[0].getAttribute("aria-pressed"), "true");
    assert.equal(cells[1].getAttribute("aria-pressed"), "false");
    assert.equal(chosenOf(open).length, 1, "one cell picked");
    assert.equal(
      cells[0].querySelector(".icon-mask").style.getPropertyValue("--icon"),
      `url("/icons/${ARCHETYPES.craftsman.icon}.svg")`,
      "each cell holds the icon of its archetype",
    );
    assert.ok(open.querySelector('[role="group"]'), "the cells form a group");
  });
});

// Catches a creation that takes the first archetype whatever the player picked.
test("Załóż creates a character of the archetype picked", async () => {
  // decision: D-52 "The player picks the archetype of a new character among those the Understanding holds (D-541)."
  await withPage(async (page) => {
    const { calls } = await mount(
      page,
      teamWith(["craftsman", "elementalMage"]),
    );
    const open = await openTile(page);
    await press(cellsOf(open)[1]);
    assert.equal(cellsOf(open)[1].getAttribute("aria-pressed"), "true");
    await typeInto(nameField(page.root), "Ewa");
    await press(buttonNamed(page.root, "Załóż"));
    assert.deepEqual(calls, [["create", "Ewa", "elementalMage"]]);
  });
});

// Catches a choice that outlives „Anuluj”, Escape from the field or a creation: the first archetype
// must be picked again at every opening.
test("„Anuluj”, Escape in the field and a creation bring the choice back to the first archetype", async () => {
  // D-52 holds the first archetype picked each time the tile opens, after „Anuluj”, Escape and a creation.
  await withPage(async (page) => {
    await mount(page, teamWith(["craftsman", "elementalMage"]));
    const leavers = [
      async (open) => press(buttonNamed(open, "Anuluj")),
      async () => pressKey(nameField(page.root), "Escape"),
      async (open) => {
        await typeInto(nameField(open), "Ewa");
        await press(buttonNamed(open, "Załóż"));
      },
    ];
    for (const leave of leavers) {
      let open = await openTile(page);
      await press(cellsOf(open)[1]);
      await leave(open);
      open = await openTile(page);
      assert.equal(cellsOf(open)[0].getAttribute("aria-pressed"), "true");
      assert.equal(cellsOf(open)[1].getAttribute("aria-pressed"), "false");
      await pressKey(nameField(page.root), "Escape");
    }
  });
});

// Catches an Escape from a cell left without closing the tile, and one that closes an empty team's tile,
// which stays open with no way out.
test("Escape on a cell closes the tile, but not in an empty team", async () => {
  // Escape from a cell closes the tile as Escape from the field does, but not with an empty team (D-52).
  await withPage(async (page) => {
    await mount(page, teamWith(["craftsman", "elementalMage"]));
    const open = await openTile(page);
    await pressKey(cellsOf(open)[1], "Escape");
    assert.equal(nameField(page.root), undefined, "closed");
    assert.equal(globalThis.document.activeElement, addTile(page.root));
  });
  await withPage(async (page) => {
    await mount(page, emptyTeamWith(["craftsman", "elementalMage"]));
    const open = page.root.querySelector(".team-add.open");
    assert.ok(open, "open from the start");
    await pressKey(cellsOf(open)[1], "Escape");
    assert.ok(nameField(page.root), "still open");
  });
});

// Catches a pick that creates a character on the key: a cell chooses, and does not create.
test("a press on a cell chooses the archetype and creates nothing", async () => {
  // Enter on a cell is the browser's click on it: it chooses the archetype and creates nothing.
  await withPage(async (page) => {
    const { calls } = await mount(
      page,
      teamWith(["craftsman", "elementalMage"]),
    );
    const open = await openTile(page);
    await press(cellsOf(open)[1]);
    assert.deepEqual(calls, []);
    assert.equal(chosenOf(open)[0], cellsOf(open)[1]);
    assert.ok(nameField(page.root), "the tile stays open");
  });
});

// Catches a tile that keeps the one-archetype look after the Understanding learns a second archetype
// while the tile stands closed.
test("an archetype learned while the tile is closed shows as a cell when it opens", async () => {
  // The cells keep the order in which the Understanding learned the archetypes (D-52).
  await withPage(async (page) => {
    const { screen } = await mount(page, teamWith(["elementalMage"]));
    const learned = teamWith(["elementalMage", "craftsman"]);
    await inAct(() => screen.update(propsOf(learned)));
    const open = await openTile(page);
    assert.deepEqual(
      cellsOf(open).map((cell) => cell.textContent),
      [nameOf("elementalMage"), nameOf("craftsman")],
    );
  });
});
