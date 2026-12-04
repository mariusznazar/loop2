// The chest list of the screen Siedziba on jsdom through tests/view/page-document.mjs (D-264): each
// piece of a kind kept piece by piece stands on a line of its own, with its numbers and its wear, in
// the order the pieces came into the chest (D-475, D-474); a counted kind stays one line with its
// count, and the heading counts every piece as one (D-184, D-50). The look at 360 px is the browser
// check's (D-88), so this file holds the lines and the heading only.
import { assert, inAct, withPage } from "./page-document.mjs";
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

/** The section of the chest: the one whose heading starts with „Skrzynka”. */
const chestSection = (root) =>
  all(root, "h3").find((heading) => heading.textContent.startsWith("Skrzynka"))
    ?.parentElement;

const chestHeading = (root) =>
  all(root, "h3")
    .map((heading) => heading.textContent)
    .find((heading) => heading.startsWith("Skrzynka"));

const chestItems = (root) =>
  all(chestSection(root), ".chest-list li").map((item) => item.textContent);

// Catches a chest whose clubs stand as one counted line, or a list that drops the pieces' numbers, or a
// list that orders the pieces against the order they came into the chest.
test("a chest with sticks and two clubs lists the sticks by count and each club on its own line with its numbers, in the order the clubs came", async () => {
  // decision: D-475 "The chest list of Siedziba under the heading of D-184 names each piece of a kind kept piece by piece on a line of its own, with its numbers, in the order the pieces came into the chest, and a counted item as one kind with its count."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { stick: 5, club: 2 },
      [FIRST_CLUB, SECOND_CLUB],
    );
    await mount(page, propsOf(state));

    assert.equal(chestHeading(page.root), "Skrzynka 7/60");
    assert.deepEqual(chestItems(page.root), [
      "patyk: 5",
      "Tłuk — 16/22 ciosów, 14 obrażeń",
      "Tłuk — 18/18 ciosów, 9 obrażeń",
    ]);
  });
});

// Catches a list that sorts the pieces of a kind by their numbers, instead of by the order they came.
test("the pieces of a kind stand in the order they came into the chest, not by their numbers", async () => {
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place"
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { club: 2 },
      [SECOND_CLUB, FIRST_CLUB],
    );
    await mount(page, propsOf(state));

    assert.deepEqual(chestItems(page.root), [
      "Tłuk — 18/18 ciosów, 9 obrażeń",
      "Tłuk — 16/22 ciosów, 14 obrażeń",
    ]);
  });
});

// Catches a heading that counts the kinds kept piece by piece once for all their pieces, instead of
// one for each piece (D-50), and a chest of clubs alone that shows a counted line for them.
test("a chest of two clubs alone counts them as two in its heading, and no counted line names them", async () => {
  // decision: D-50 "The chest belongs to a team and has a cap on the total count of pieces, by the same rule of capacity as the backpack."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { club: 2 },
      [FIRST_CLUB, SECOND_CLUB],
    );
    await mount(page, propsOf(state));

    assert.equal(chestHeading(page.root), "Skrzynka 2/60");
    assert.deepEqual(chestItems(page.root), [
      "Tłuk — 16/22 ciosów, 14 obrażeń",
      "Tłuk — 18/18 ciosów, 9 obrażeń",
    ]);
  });
});

// Catches a toporek of the chest that stands as one counted line, and one with the words of a weapon,
// with damage a tool has none of.
test("a toporek of the chest stands on its own line with the uses it has left and the minutes by which it shortens", async () => {
  // decision: D-475 "The chest list of Siedziba under the heading of D-184 names each piece of a kind kept piece by piece on a line of its own, with its numbers, in the order the pieces came into the chest, and a counted item as one kind with its count."
  // decision: D-467 "Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line under the tiles of the gear for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the chest list of Siedziba (D-475)."
  await withPage(async (page) => {
    const state = withChest(
      createCharacter(newGame(), "Ala").state,
      { stick: 1, stoneHatchet: 1 },
      [{ kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 6 }],
    );
    await mount(page, propsOf(state));

    assert.deepEqual(chestItems(page.root), [
      "patyk: 1",
      "Toporek — 24/30 użyć, 4 min szybciej",
    ]);
  });
});
