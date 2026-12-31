// The tiles of the chest of the screen Siedziba on jsdom through tests/view/page-document.mjs (D-264):
// each piece of a kind kept piece by piece stands on a tile of its own, with its numbers and its wear in
// its name and in its details, in the order the pieces came into the chest (D-475, D-474); a counted
// kind stays one tile with its count, and the counter of the tab counts every piece as one (D-184,
// D-50). The look at 360 px is the browser check's (D-88), so this file holds the names and the details
// of the tiles and the counter only.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";

const NOW = 1_800_000_000_000;

// Two clubs of the kind kept piece by piece, made apart. The first has borne 6 of its 22 blows and
// deals 14 damage; the second is whole, 18 blows, 9 damage. The words of a piece give its blows left
// out of its own blows, then its damage (D-467, D-471): „Tłuk — 16/22 ciosów, 14 obrażeń”.
const FIRST_CLUB = {
  kind: "club",
  numbers: { damage: 14, blows: 22 },
  wear: 6,
};
const SECOND_CLUB = {
  kind: "club",
  numbers: { damage: 9, blows: 18 },
  wear: 0,
};

const withChest = (state, pieces, chestPieces) => ({
  ...state,
  team: { ...state.team, chest: { pieces }, chestPieces },
});

const propsOf = (state) => ({ state, nowMs: NOW });

async function mount({ root }, props) {
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({
      controls: {
        create: () => {},
        stop: () => {},
        closeReport: () => {},
        takePractice: () => {},
      },
      props,
    });
    root.append(screen.element);
  });
  return { screen };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];

/** The card of the tab „Skrzynka”. */
const chestSection = (root) => root.querySelector(".headquarters-chest");

/** The tiles of the chest. */
const chestTiles = (root) =>
  all(chestSection(root), ".chest-grid > li > button");

/** The counter under the name of the tab „Skrzynka”, „{places} / {cap}”. */
const chestCounter = (root) =>
  all(root, ".tabs button")
    .find((tab) => tab.textContent.startsWith("Skrzynka "))
    ?.querySelector(".tab-counter")?.textContent;

/** What a reader of the screen hears of each tile: „{nazwa}: {n}” of a counted item, the words of a piece. */
const tileNames = (root) =>
  chestTiles(root).map((tile) => tile.getAttribute("aria-label"));

/** What each tile shows in its corner: the count of a counted item, none at a piece. */
const tileCounts = (root) =>
  chestTiles(root).map(
    (tile) => tile.querySelector(".item-count")?.textContent ?? null,
  );

// Catches a chest whose clubs stand as one counted tile, a tile of a club that takes a count in its
// corner, a tile that drops the numbers of its piece from its name, and a grid that orders the pieces
// against the order they came into the chest.
test("a chest with sticks and two clubs shows the sticks as one tile with their count and each club as a tile of its own with its numbers in its name, in the order the clubs came", async () => {
  // decision: D-475 "The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { stick: 5, club: 2 },
      [FIRST_CLUB, SECOND_CLUB],
    );
    await mount(page, propsOf(state));

    assert.equal(chestCounter(page.root), "7 / 60");
    assert.deepEqual(tileNames(page.root), [
      "patyk: 5",
      "Tłuk — 16/22 ciosów, 14 obrażeń",
      "Tłuk — 18/18 ciosów, 9 obrażeń",
    ]);
    assert.deepEqual(
      chestTiles(page.root).map((tile) => tile.getAttribute("title")),
      [
        "Patyk",
        "Tłuk — 16/22 ciosów, 14 obrażeń",
        "Tłuk — 18/18 ciosów, 9 obrażeń",
      ],
      "the name of the item under the pointer, the words of a piece",
    );
    assert.deepEqual(tileCounts(page.root), ["5", null, null]);
  });
});

// Catches a grid that sorts the pieces of a kind by their numbers, instead of by the order they came.
test("the pieces of a kind stand in the order they came into the chest, not by their numbers", async () => {
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place"
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { club: 2 },
      [SECOND_CLUB, FIRST_CLUB],
    );
    await mount(page, propsOf(state));

    assert.deepEqual(tileNames(page.root), [
      "Tłuk — 18/18 ciosów, 9 obrażeń",
      "Tłuk — 16/22 ciosów, 14 obrażeń",
    ]);
  });
});

// Catches two clubs of equal numbers that merge into one tile with the count 2, a tile of a club that
// carries a count, and a counter that counts the kind once for all its pieces (D-50).
test("two clubs of equal numbers stand as two tiles with no count, and the counter of the tab counts them as two", async () => {
  // decision: D-475 "The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count."
  // decision: D-50 "The chest belongs to a team and has a cap on the places that all its things take together, by the same rule of capacity as the backpack (D-64)."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { club: 2 },
      [SECOND_CLUB, { ...SECOND_CLUB, numbers: { ...SECOND_CLUB.numbers } }],
    );
    await mount(page, propsOf(state));

    assert.equal(chestCounter(page.root), "2 / 60");
    assert.deepEqual(tileNames(page.root), [
      "Tłuk — 18/18 ciosów, 9 obrażeń",
      "Tłuk — 18/18 ciosów, 9 obrażeń",
    ]);
    assert.deepEqual(tileCounts(page.root), [null, null]);
  });
});

// Catches a toporek of the chest that stands as one counted tile, one with the words of a weapon, with
// damage a tool has none of, and details that say nothing of its uses.
test("a toporek of the chest stands on a tile of its own named with the uses it has left and the minutes by which it shortens, and its details give the same", async () => {
  // decision: D-475 "The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count."
  // decision: D-467 "Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line beside the tiles of the gear in the computer layout and under them in the phone layout for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the name and the details of its tile in the chest of Siedziba (D-475)."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { stick: 1, stoneHatchet: 1 },
      [{ kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 6 }],
    );
    await mount(page, propsOf(state));

    assert.deepEqual(tileNames(page.root), [
      "patyk: 1",
      "Toporek — 24/30 użyć, 4 min szybciej",
    ]);
    const tile = chestTiles(page.root)[1];
    assert.equal(
      tile.getAttribute("title"),
      "Toporek — 24/30 użyć, 4 min szybciej",
    );
    await press(tile);
    assert.equal(
      page.document.querySelector(".item-details-piece")?.textContent,
      "24/30 użyć, 4 min szybciej",
      "the details give the uses and the minutes, without the name above them",
    );
  });
});

// Catches two flints merged into one tile with a count, a flint named with minutes that it does not
// shorten, and a name or details that drop the uses left of a flint's own pieces.
test("each flint of the chest stands on a tile of its own named with its uses left, and the minutes of shortening come only where its piece shortens", async () => {
  // decision: D-467 "A flint, which lies in the backpack, gives „Krzesiwo — {n}/{limit} użyć” in the name and the details of its tile in the chest, and „, {m} min szybciej” after it only where its piece shortens something"
  // decision: D-475 "The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { flint: 2 },
      [
        { kind: "flint", numbers: { shortening: 0, uses: 18 }, wear: 6 },
        { kind: "flint", numbers: { shortening: 1, uses: 20 }, wear: 17 },
      ],
    );
    await mount(page, propsOf(state));

    assert.equal(chestCounter(page.root), "2 / 60");
    assert.deepEqual(tileNames(page.root), [
      "Krzesiwo — 12/18 użyć",
      "Krzesiwo — 3/20 użyć, 1 min szybciej",
    ]);
    assert.deepEqual(
      chestTiles(page.root).map((tile) => tile.getAttribute("title")),
      ["Krzesiwo — 12/18 użyć", "Krzesiwo — 3/20 użyć, 1 min szybciej"],
    );
    assert.deepEqual(tileCounts(page.root), [null, null]);
    await press(chestTiles(page.root)[1]);
    assert.equal(
      page.document.querySelector(".item-details-piece")?.textContent,
      "3/20 użyć, 1 min szybciej",
    );
  });
});
