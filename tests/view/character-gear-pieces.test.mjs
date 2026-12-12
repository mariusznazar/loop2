// The pieces of a kind kept piece by piece in the pick and in the header of the section „Wyposażenie” of
// the screen Postać (D-461, D-474, D-467, D-471): the pick holds a cell for each piece of the chest that
// fits the slot, in the order the pieces came to the chest, each with its icon and the numbers of its own
// piece; a touch on a cell sends the act with that piece and its place; the numbers of the piece a slot
// holds stand over its pick; a kind counted (the stick) keeps one cell with its count. Where the cells
// stand on the page and how they look is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const ID = 1;

const NOTHING = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};
const NO_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};

/** A club of the chest that came first: 14 damage and 22 blows, none worn. */
const FIRST_CLUB = {
  kind: "club",
  numbers: { damage: 14, blows: 22 },
  wear: 0,
};
/** A club of the chest that came second: 10 damage and 18 blows, 3 of them worn. */
const SECOND_CLUB = {
  kind: "club",
  numbers: { damage: 10, blows: 18 },
  wear: 3,
};
/** The club the hand holds: 12 damage and 20 blows, 6 of them worn. */
const HELD_CLUB = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 6 };
/** A toporek of 4 minutes of shortening and 30 uses, 6 of them worn. */
const WORN_TOPOREK = {
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses: 30 },
  wear: 6,
};
/** A toporek of 5 minutes of shortening and 33 uses, none worn. */
const NEW_TOPOREK = {
  kind: "stoneHatchet",
  numbers: { shortening: 5, uses: 33 },
  wear: 0,
};
/** A pair of leggings of fibre: 12 % of insulation and 600 minutes, 100 of them worn. */
const LEGGINGS = {
  kind: "fiberLeggings",
  numbers: { insulation: 12, minutes: 600 },
  wear: 100,
};

/**
 * The new game's state with its one character, whose gear, gear pieces and chest are given: the chest's
 * pieces stand in the list's order, and its counts say how many of each kind it holds.
 */
function stateWith({
  gear = NOTHING,
  gearPieces = NO_PIECES,
  chestPieces = [],
  counts = {},
} = {}) {
  const base = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return {
    ...base,
    team: {
      ...base.team,
      chest: { pieces: { ...counts } },
      chestPieces,
      characters: [{ ...base.team.characters[0], gear, gearPieces }],
    },
  };
}

const propsOf = (state, nowMs = NOW) => ({ state, nowMs, characterId: ID });

/** Builds the screen in the page's body; the acts it is given record what the screen sends out, as they are given. */
async function mount({ root }, props) {
  const sent = [];
  let screen = null;
  await inAct(() => {
    screen = createCharacterScreen({
      onBuy: () => {},
      onStop: () => {},
      onPutOn: (...args) => sent.push(["putOn", ...args]),
      onTakeOff: (slot) => sent.push(["takeOff", slot]),
      props,
    });
    root.append(screen.element);
  });
  return { screen, sent };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const everyTile = (root) => all(root, ".character-screen-gear .button.tile");
const TILE_AT = {
  head: 0,
  torso: 1,
  legs: 2,
  mainHand: 3,
  secondHand: 4,
  back: 5,
  pocket1: 6,
  pocket2: 7,
  pocket3: 8,
};
const tile = (root, slot) => everyTile(root)[TILE_AT[slot]];

const pickOf = (root) => root.querySelector(".character-gear-pick");
const headingOf = (root) =>
  pickOf(root)?.querySelector(".character-gear-pick-heading")?.textContent;
const cellsOf = (root) => all(root, ".character-gear-pick .pick-cell");

/** What a pick cell shows: its name, the file of its icon where it has one, and whether it is greyed. */
function cellFace(cell) {
  return {
    name: cell.querySelector(".pick-cell-name").textContent,
    icon:
      cell.querySelector(".icon-mask")?.style.getPropertyValue("--icon") ??
      null,
    greyed: cell.getAttribute("aria-disabled") === "true",
  };
}
const facesOf = (root) => cellsOf(root).map(cellFace);
const iconOf = (file) => `url("/icons/${file}.svg")`;

// Catches a pick that merges two clubs of the chest into one cell with a count, which would leave the game
// to take the piece itself, and a pick that orders the cells by their numbers instead of the order they
// came to the chest, and a cell that shows no numbers of its own piece.
test("two clubs of different numbers in the chest give two cells in the order they came, each with the icon and the numbers of its own club", async () => {
  // decision: D-461 "Above the pick of a slot that holds a piece stand the numbers of that piece."
  await withPage(async (page) => {
    await mount(
      page,
      propsOf(
        stateWith({
          chestPieces: [FIRST_CLUB, SECOND_CLUB],
          counts: { club: 2 },
        }),
      ),
    );
    await press(tile(page.root, "mainHand"));
    assert.equal(headingOf(page.root), "Ręka główna: nic");
    assert.deepEqual(facesOf(page.root), [
      {
        name: "Tłuk — 22/22 ciosów, 14 obrażeń",
        icon: iconOf("wood-club"),
        greyed: false,
      },
      {
        name: "Tłuk — 15/18 ciosów, 10 obrażeń",
        icon: iconOf("wood-club"),
        greyed: false,
      },
    ]);
  });
});

// Catches a touch on the second cell that puts the first club on, or that sends a count or a place alone
// instead of the piece the cell showed, so that the act cannot tell the club the player chose from the
// club that stands at its place after the chest has changed.
test("a touch on the second club's cell sends the act with that club and its place, so that the second club goes on", async () => {
  // decision: D-461 "Of an item kept piece by piece the pick holds a cell for each piece of the chest that fits the slot, in place of one cell for the item, each with the icon, the name and the numbers of that piece, in the order the pieces came into the chest (D-474), and choosing a cell moves that piece."
  await withPage(async (page) => {
    const { sent } = await mount(
      page,
      propsOf(
        stateWith({
          chestPieces: [FIRST_CLUB, SECOND_CLUB],
          counts: { club: 2 },
        }),
      ),
    );
    await press(tile(page.root, "mainHand"));
    await press(cellsOf(page.root)[1]);
    assert.deepEqual(sent, [
      ["putOn", "mainHand", "club", { piece: SECOND_CLUB, place: 1 }],
    ]);
    assert.equal(pickOf(page.root), null, "the pick closes after the act");
  });
});

// Catches the numbers of the club the hand holds missing over its pick, or those of another club of the
// chest standing there, or a pick that shows the held club's numbers without its own wear.
test("the numbers of the club the hand holds stand over its pick, with the club's own wear, beside the two clubs of the chest and „Zdejmij”", async () => {
  // decision: D-461 "Above the pick of a slot that holds a piece stand the numbers of that piece."
  await withPage(async (page) => {
    await mount(
      page,
      propsOf(
        stateWith({
          gear: { ...NOTHING, mainHand: "club" },
          gearPieces: { ...NO_PIECES, mainHand: HELD_CLUB },
          chestPieces: [FIRST_CLUB, SECOND_CLUB],
          counts: { club: 2 },
        }),
      ),
    );
    await press(tile(page.root, "mainHand"));
    assert.equal(
      headingOf(page.root),
      "Ręka główna: Tłuk — 14/20 ciosów, 12 obrażeń",
    );
    assert.deepEqual(
      facesOf(page.root).map((face) => face.name),
      [
        "Tłuk — 22/22 ciosów, 14 obrażeń",
        "Tłuk — 15/18 ciosów, 10 obrażeń",
        "Zdejmij",
      ],
    );
  });
});

// Catches a stick offered as one cell per piece, which would be a cell for each of its two, or a stick
// that loses its one cell with its count, or whose touch sends a place the count does not need.
test("a stick of the chest keeps one cell with its count, and a touch on it sends the act without a place", async () => {
  // decision: D-461 "The player changes the gear by touching the tile of a slot, which opens, beside the tiles of the slots in the computer layout and under them in the phone layout, a pick in the cells of the pick of an action in the program editor: the items of the chest that fit the slot, each with its icon, its name and the number of its pieces in the chest, and „Zdejmij” where the slot holds something."
  await withPage(async (page) => {
    const { sent } = await mount(
      page,
      propsOf(stateWith({ counts: { stick: 2 } })),
    );
    await press(tile(page.root, "mainHand"));
    assert.deepEqual(facesOf(page.root), [
      { name: "2 × patyk", icon: iconOf("wood-stick"), greyed: false },
    ]);
    await press(cellsOf(page.root)[0]);
    assert.deepEqual(sent, [["putOn", "mainHand", "stick"]]);
  });
});

/** The state of a character with the club in its hand, leggings on, a toporek in the first and the third pocket and a bandage in the second. */
const withToporeks = () =>
  stateWith({
    gear: {
      ...NOTHING,
      mainHand: "club",
      legs: "fiberLeggings",
      pocket1: "stoneHatchet",
      pocket2: "bandage",
      pocket3: "stoneHatchet",
    },
    gearPieces: {
      ...NO_PIECES,
      mainHand: HELD_CLUB,
      legs: LEGGINGS,
      pocket1: WORN_TOPOREK,
      pocket3: NEW_TOPOREK,
    },
  });

// Catches the line of a toporek missing under the tiles, one standing before that of „Nogi” or out of the
// order of the pockets, and a line of a pocket whose item is counted.
test("each pocket that holds a toporek gives a line under the tiles after that of „Nogi”, in the order of the pockets, and a pocket with a bandage none", async () => {
  // decision: D-467 "Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line beside the tiles of the gear in the computer layout and under them in the phone layout for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the name and the details of its tile in the chest of Siedziba (D-475)."
  await withPage(async (page) => {
    await mount(page, propsOf(withToporeks()));
    assert.deepEqual(
      all(page.root, ".character-gear-wear").map(
        (line) => line.querySelector(".character-gear-wear-words").textContent,
      ),
      [
        "Tłuk — 14/20 ciosów, 12 obrażeń",
        "Nogawice z włókna — 500/600 min, −12 % chłodu",
        "Toporek — 24/30 użyć, 4 min szybciej",
        "Toporek — 33/33 użyć, 5 min szybciej",
      ],
    );
  });
});

// Catches a tile of a pocket that shows the words beside the icon, one whose name for a reader of the
// screen has no numbers, and a header of the pick or a cell of the chest without them.
test("the tile of a pocket with a toporek keeps its icon alone and names the toporek by its words, as the header of its pick and a cell of the chest do", async () => {
  // decision: D-467 "Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line beside the tiles of the gear in the computer layout and under them in the phone layout for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the name and the details of its tile in the chest of Siedziba (D-475)."
  await withPage(async (page) => {
    const state = withToporeks();
    await mount(page, {
      ...propsOf({
        ...state,
        team: {
          ...state.team,
          chest: { pieces: { stoneHatchet: 1 } },
          chestPieces: [NEW_TOPOREK],
        },
      }),
    });
    const pocket = tile(page.root, "pocket1");
    assert.equal(
      pocket.getAttribute("aria-label"),
      "Kieszeń 1: Toporek — 24/30 użyć, 4 min szybciej",
    );
    assert.equal(pocket.textContent, "", "no words stand on the tile");
    assert.equal(
      pocket.querySelector(".icon-mask")?.style.getPropertyValue("--icon"),
      iconOf("hatchet"),
    );
    await press(pocket);
    assert.equal(
      headingOf(page.root),
      "Kieszeń 1: Toporek — 24/30 użyć, 4 min szybciej",
    );
    assert.deepEqual(
      facesOf(page.root).map((face) => face.name),
      ["Toporek — 33/33 użyć, 5 min szybciej", "Zdejmij"],
    );
  });
});
