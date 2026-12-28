// The sentence that tells the player the cook does not cook yet (task item 9): it stands under the pick
// of the archetype in the creation of a character while the cook is picked, and on the screen Postać
// above the trees of the skills of a cook; at another archetype it stands nowhere. The sentence is held
// in the archetype's data as an optional field, so the views name no archetype. Read on jsdom through
// tests/view/page-document.mjs (D-264); the look is the browser walk's.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";

const NOTE =
  "Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.";
// The node order flag of DOM Node.compareDocumentPosition: the other node follows this one.
const FOLLOWS = 4;
const NOW = 1_800_000_000_000;
const ID = 1;

/** The team of two characters, Ala and Ola, with the Understanding holding `archetypes` in that order. */
function teamWith(archetypes) {
  let state = newGame();
  state = { ...state, understanding: { ...state.understanding, archetypes } };
  for (const name of ["Ala", "Ola"]) state = createCharacter(state, name).state;
  return state;
}

/** The new game's one character, of `archetypeId`, with the trees of `trees` known and exploration practised. */
function characterOf(archetypeId, trees) {
  const base = createCharacter(newGame(), "Ala").state;
  return {
    ...base,
    team: {
      ...base.team,
      characters: [
        {
          ...base.team.characters[0],
          archetypeId,
          skills: { exploration: { practice: 100, ranks: {} } },
        },
      ],
    },
    understanding: { ...base.understanding, trees },
  };
}

const propsOf = (state) => ({ state, nowMs: NOW });
const all = (root, selector) => [...root.querySelectorAll(selector)];
const addTile = (root) =>
  all(root, "button").find((button) => button.textContent === "+ nowa postać");
const cellsOf = (root) => all(root, ".team-add.open .pick-cell");
const noteIn = (root) => root.querySelector(".team-add-note");
const tabNamed = (root, name) =>
  all(root, ".character-tabs .tab-bar .tabs button").find((button) =>
    button.textContent.startsWith(name),
  );

/** Builds the headquarters in the page's body, the creation tile open by a press. */
async function openCreation({ root }, state) {
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({
      controls: {
        create: () => {},
        stop: () => {},
        closeReport: () => {},
        takePractice: () => {},
      },
      props: propsOf(state),
    });
    root.append(screen.element);
  });
  await press(addTile(root));
  return root.querySelector(".team-add.open");
}

/** Builds the screen Postać of the character in the page's body, its tab „Umiejętności” chosen. */
async function mountScreen({ root }, state) {
  await inAct(() => {
    const screen = createCharacterScreen({
      onBuy: () => {},
      onStop: () => {},
      onTakeBack: () => {},
      props: { state, nowMs: NOW, characterId: ID },
    });
    root.append(screen.element);
  });
  await press(tabNamed(root, "Umiejętności"));
  return root.querySelector(".character-screen");
}

test("the sentence is held in the cook's data and in no other archetype's", () => {
  // Catches the sentence written into the views instead of the data, and a note put on another archetype.
  assert.equal(ARCHETYPES.cook.note, NOTE);
  assert.equal(ARCHETYPES.elementalMage.note, undefined);
  assert.equal(ARCHETYPES.craftsman.note, undefined);
});

test("the creation shows the sentence under the picks while the cook is picked, and not before", async () => {
  // Catches a note that stands at the start with the first archetype picked, or that is not drawn at all
  // once the cook's cell is picked.
  await withPage(async (page) => {
    const open = await openCreation(page, teamWith(["elementalMage", "cook"]));
    assert.equal(noteIn(open), null, "the mage is picked first: no note");
    await press(cellsOf(open)[1]);
    const note = noteIn(open);
    assert.equal(note?.textContent, NOTE);
    const picks = open.querySelector(".team-add-picks");
    assert.ok(
      picks.compareDocumentPosition(note) & FOLLOWS,
      "the note stands after the picks",
    );
    const field = open.querySelector("input");
    assert.ok(
      note.compareDocumentPosition(field) & FOLLOWS,
      "the note stands before the field of the name",
    );
  });
});

test("a creation of the cook alone, the one archetype the Understanding holds, shows the sentence too", async () => {
  // Catches a note that only the group of several archetypes draws, and misses the line of one archetype.
  await withPage(async (page) => {
    // The team is made with the mage known, then the Understanding is left holding the cook alone.
    const state = teamWith(["elementalMage", "cook"]);
    const alone = {
      ...state,
      understanding: { ...state.understanding, archetypes: ["cook"] },
    };
    const open = await openCreation(page, alone);
    assert.equal(
      open.querySelector(".pick-cell"),
      null,
      "one archetype: no cell",
    );
    assert.equal(noteIn(open)?.textContent, NOTE);
  });
});

test("a creation of another archetype shows no sentence at all", async () => {
  // Catches a note drawn for every archetype, or one that stays drawn after the cook's cell is left.
  await withPage(async (page) => {
    const open = await openCreation(
      page,
      teamWith(["craftsman", "elementalMage"]),
    );
    assert.equal(noteIn(open), null);
    await press(cellsOf(open)[1]);
    assert.equal(noteIn(open), null, "the mage is picked: no note");
  });
});

test("the screen Postać of a cook shows the sentence above its trees in the tab „Umiejętności”", async () => {
  // Catches a note that stands in the tab „Wyposażenie” only, or below the trees instead of above them.
  await withPage(async (page) => {
    const screen = await mountScreen(
      page,
      characterOf("cook", ["exploration"]),
    );
    const note = screen.querySelector(".character-screen-skills-note");
    assert.equal(note?.textContent, NOTE);
    const tree = screen.querySelector(".character-screen-tree");
    assert.ok(tree, "a tree stands");
    assert.ok(note.compareDocumentPosition(tree) & FOLLOWS, "above the trees");
  });
});

test("the screen Postać of another archetype shows the sentence nowhere", async () => {
  // Catches a note that the views draw for a character whose archetype holds no sentence.
  await withPage(async (page) => {
    const screen = await mountScreen(
      page,
      characterOf("elementalMage", ["exploration"]),
    );
    assert.equal(screen.querySelector(".character-screen-skills-note"), null);
    assert.ok(!screen.textContent.includes(NOTE), "no sentence in any tab");
  });
});
