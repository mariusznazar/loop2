// The throwing out of things in the details of the chest of the screen Siedziba (D-983, D-984, D-985,
// D-507), on jsdom through tests/view/page-document.mjs (D-264). The screen is built by its entry of the
// registry over a store that stands for the game's: its `act` first passes the time, which a case uses
// for an earning loop that takes from the chest, and then runs the act (D-409). The look at 360 px is the
// browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";

const NOW = 1_800_000_000_000;

const CLUB = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
const OTHER_CLUB = { kind: "club", numbers: { damage: 9, blows: 18 }, wear: 0 };

const withChest = (state, pieces, chestPieces = []) => ({
  ...state,
  team: { ...state.team, chest: { pieces }, chestPieces },
});

function game(pieces, chestPieces) {
  const state = createCharacter(newGame(1), "Ala").state;
  return withChest(state, pieces, chestPieces);
}

/**
 * The entry of Siedziba on the tab „Skrzynka” over `start`; `passTime` is what the time that goes by
 * before an act does to the state.
 */
async function mount({ root, document }, start, passTime = (state) => state) {
  let state = start;
  let view = null;
  const store = {
    get: () => state,
    moment: () => NOW,
    act(body) {
      state = passTime(state);
      body((result) => {
        state = result.state;
        view.drawResult();
      });
    },
    actWithoutCatchUp() {},
  };
  await inAct(() => {
    view = createHeadquartersEntry({ store }).build();
    root.append(view.element);
  });
  const screen = {
    state: () => state,
    tab: () =>
      [...root.querySelectorAll(".tabs button")].find((tab) =>
        tab.textContent.startsWith("Skrzynka "),
      ),
    tiles: () => [...root.querySelectorAll(".chest-grid > li > button")],
    details: () => document.querySelector(".over-screen"),
    button: (name) =>
      [...(screen.details()?.querySelectorAll("button") ?? [])].find(
        (button) => button.textContent === name,
      ),
    /** The names of the buttons under the content of the details. */
    buttons: () =>
      [...screen.details().querySelectorAll(".chest-discard button")].map(
        (button) => button.textContent,
      ),
    field: () => screen.details().querySelector(".chest-discard input"),
    count: () =>
      screen.details().querySelector(".item-details-count").textContent,
    /** Changes the state from outside the screen, as a reading of the clock does. */
    async change(next) {
      state = next(state);
      await inAct(() => view.drawResult());
    },
  };
  await press(screen.tab());
  return screen;
}

async function type(screen, text) {
  await inAct(() => screen.field().focus());
  await typeInto(screen.field(), text);
}

// Breaks: a button that follows the field only once it is left, so it shows and throws out the number of
// before; a button that asks; details that close with pieces left; a field that keeps the old number.
test("the button follows the number as it is typed and throws that many out at once, and the details stay with the new count and 1 in the field", async () => {
  // decision: D-983 "The player throws a counted item out of the chest of Siedziba in its details (D-503): a number field starts at 1 and takes from 1 to as many as the chest holds, a plain button „Wszystkie” only writes that whole number into the field, and a destructive button „Wyrzuć {n}” throws {n} pieces out at once, with no question."
  // decision: D-983 "After a part of the pieces is thrown out the details stay open with the new count and the field at 1 again, and after the last piece they close."
  // decision: D-507 "„Wyrzuć” in the details of an item of the chest of Siedziba, with its number or without, and „Tak, wyrzuć” of the question there (D-983, D-984) are destructive buttons as well."
  // decision: D-503 "The details of an item of the chest hold as well the controls that throw it out of the chest (D-983, D-984), which the card of the screen Wiedza, though its content is shared, does not have."
  await withPage(async (page) => {
    const screen = await mount(page, game({ stick: 40 }));
    await press(screen.tiles()[0]);
    assert.equal(screen.field().value, "1");
    assert.equal(screen.field().getAttribute("max"), "40");
    assert.deepEqual(screen.buttons(), ["Wszystkie", "Wyrzuć 1"]);
    assert.equal(screen.button("Wszystkie").className, "button");

    await type(screen, "15");
    const discard = screen.button("Wyrzuć 15");
    assert.equal(discard.classList.contains("destructive"), true);
    // The field still holds the focus: the click leaves it, as a browser's press does.
    await inAct(() => screen.field().blur());
    await press(discard);
    assert.equal(screen.state().team.chest.pieces.stick, 25);
    assert.equal(screen.count(), "w skrzynce: 25");
    assert.equal(screen.field().value, "1");
    assert.deepEqual(screen.buttons(), ["Wszystkie", "Wyrzuć 1"]);
  });
});

test("„Wszystkie” writes the whole stock into the field and throws nothing out, also over an empty field, and the last piece takes the details and gives the focus to the tab", async () => {
  // decision: D-983 "The player throws a counted item out of the chest of Siedziba in its details (D-503): a number field starts at 1 and takes from 1 to as many as the chest holds, a plain button „Wszystkie” only writes that whole number into the field, and a destructive button „Wyrzuć {n}” throws {n} pieces out at once, with no question."
  // decision: D-983 "After a part of the pieces is thrown out the details stay open with the new count and the field at 1 again, and after the last piece they close."
  await withPage(async (page) => {
    const screen = await mount(page, game({ stick: 40 }));
    await press(screen.tiles()[0]);
    await type(screen, "");
    await inAct(() => screen.field().blur());
    await press(screen.button("Wszystkie"));
    assert.equal(screen.field().value, "40");
    assert.equal(screen.state().team.chest.pieces.stick, 40);

    await inAct(() => screen.button("Wyrzuć 40").focus());
    await press(screen.button("Wyrzuć 40"));
    assert.deepEqual(screen.state().team.chest.pieces, {});
    assert.equal(screen.details(), null);
    assert.equal(
      page.document.activeElement.textContent.startsWith("Skrzynka"),
      true,
    );
  });
});

// Breaks: a number above the stock shown as it stands, and an empty field, a zero or a fraction that
// throws a piece out.
test("the button lowers a number to the stock and is inactive at an empty field, a zero and a fraction", async () => {
  // decision: D-983 "The button is inactive at an empty field, a zero and a fraction."
  await withPage(async (page) => {
    const screen = await mount(page, game({ stick: 40 }));
    await press(screen.tiles()[0]);
    await type(screen, "45");
    assert.deepEqual(screen.buttons(), ["Wszystkie", "Wyrzuć 40"]);
    for (const wrong of ["", "0", "2.5", "-3"]) {
      await type(screen, wrong);
      const [, discard] = screen
        .details()
        .querySelectorAll(".chest-discard button");
      assert.equal(discard.disabled, true, wrong);
      assert.equal(discard.textContent, "Wyrzuć", wrong);
    }
    assert.equal(screen.state().team.chest.pieces.stick, 40);
  });
});

test("after an earning loop took a part of the stock the button shows at most what is left, and no more goes where the loop takes more before the click", async () => {
  // decision: D-983 "{n} is the number in the field as it is typed, lowered to what the chest holds, and the game throws out as many as the button showed at the click, or what the chest still holds where that is fewer."
  // decision: D-985 "The player may throw things out of the chest at any time, while a manual map run goes on and while an earning loop runs included, and the game gives no warning that a loop then takes less: at its next sending the loop takes what is left."
  await withPage(async (page) => {
    const takes = (count) => (state) => withChest(state, { stick: count });
    const screen = await mount(page, game({ stick: 40 }), takes(4));
    await press(screen.tiles()[0]);
    await type(screen, "30");
    await screen.change(takes(10));
    assert.deepEqual(screen.buttons(), ["Wszystkie", "Wyrzuć 10"]);
    await press(screen.button("Wyrzuć 10"));
    assert.deepEqual(screen.state().team.chest.pieces, {});
    assert.equal(screen.details(), null);
  });
});

// Breaks: a piece gone at the first click, the numbers hidden by the question, „Wróć” that throws it out,
// and a focus that falls to the page.
test("„Wyrzuć” of a piece only asks in its place, „Wróć” brings it back and „Tak, wyrzuć” throws the piece out", async () => {
  // decision: D-984 "The details of a piece of a kind kept piece by piece in the chest (D-475) have a destructive button „Wyrzuć”, which throws nothing out: in its place it shows the sentence „Ta sztuka przepadnie na zawsze.” in `warning` with a destructive „Tak, wyrzuć”, which throws the piece out, and a plain „Wróć”, which brings the button back, while the rest of the details stays in sight."
  // decision: D-507 "„Wyrzuć” in the details of an item of the chest of Siedziba, with its number or without, and „Tak, wyrzuć” of the question there (D-983, D-984) are destructive buttons as well."
  await withPage(async (page) => {
    const screen = await mount(page, game({ club: 2 }, [CLUB, OTHER_CLUB]));
    await press(screen.tiles()[1]);
    assert.deepEqual(screen.buttons(), ["Wyrzuć"]);
    assert.equal(
      screen.button("Wyrzuć").classList.contains("destructive"),
      true,
    );
    const numbers = () =>
      screen.details().querySelector(".item-details-piece").textContent;
    const shown = numbers();

    await press(screen.button("Wyrzuć"));
    assert.equal(screen.state().team.chestPieces.length, 2);
    assert.deepEqual(screen.buttons(), ["Tak, wyrzuć", "Wróć"]);
    assert.equal(
      screen.details().querySelector(".confirm-row-text").textContent,
      "Ta sztuka przepadnie na zawsze.",
    );
    assert.equal(numbers(), shown);
    assert.equal(
      screen.button("Tak, wyrzuć").classList.contains("destructive"),
      true,
    );
    assert.equal(page.document.activeElement.textContent, "Wróć");

    assert.equal(screen.button("Wróć").className, "button");

    await press(screen.button("Wróć"));
    assert.deepEqual(screen.buttons(), ["Wyrzuć"]);
    assert.equal(page.document.activeElement.textContent, "Wyrzuć");

    await press(screen.button("Wyrzuć"));
    await press(screen.button("Tak, wyrzuć"));
    assert.deepEqual(screen.state().team.chestPieces, [CLUB]);
    assert.equal(screen.details(), null);
  });
});

test("throwing out one of two identical pieces closes the details, though the other lies in the chest", async () => {
  // decision: D-984 "The piece thrown out is the one the details show, found as a pick of the gear finds it (D-461), and the details then close."
  await withPage(async (page) => {
    const screen = await mount(page, game({ club: 2 }, [CLUB, { ...CLUB }]));
    await press(screen.tiles()[0]);
    await press(screen.button("Wyrzuć"));
    await press(screen.button("Tak, wyrzuć"));
    assert.equal(screen.state().team.chestPieces.length, 1);
    assert.equal(screen.details(), null);
    assert.equal(page.document.activeElement, screen.tiles()[0]);
  });
});

test("the question does not carry to the details of another piece", async () => {
  await withPage(async (page) => {
    const screen = await mount(page, game({ club: 2 }, [CLUB, OTHER_CLUB]));
    await press(screen.tiles()[0]);
    await press(screen.button("Wyrzuć"));
    await press(screen.tiles()[1]);
    assert.deepEqual(screen.buttons(), ["Wyrzuć"]);
  });
});

test("where the time passed before the act leaves no equal piece, nothing is thrown out and the details close with no message", async () => {
  // decision: D-984 "Where no piece equal to it is left in the chest, nothing is thrown out and the details close with no message."
  await withPage(async (page) => {
    const screen = await mount(page, game({ club: 1 }, [CLUB]), (state) =>
      withChest(state, { club: 1 }, [OTHER_CLUB]),
    );
    await press(screen.tiles()[0]);
    await press(screen.button("Wyrzuć"));
    await press(screen.button("Tak, wyrzuć"));
    assert.deepEqual(screen.state().team.chestPieces, [OTHER_CLUB]);
    assert.equal(screen.details(), null);
  });
});

// Breaks: details that close by themselves under the focus in their controls and leave it on the page.
test("where the chest changes under the focused number field and the details close, the tab takes the focus", async () => {
  await withPage(async (page) => {
    const screen = await mount(page, game({ stick: 4, stone: 2 }));
    await press(screen.tiles()[0]);
    await type(screen, "3");
    await screen.change((state) => withChest(state, { stone: 2 }));
    assert.equal(screen.details(), null);
    assert.equal(page.document.activeElement, screen.tab());
  });
});

test("where the piece leaves the chest while its question stands and holds the focus, the tab takes the focus", async () => {
  await withPage(async (page) => {
    const screen = await mount(page, game({ club: 1, stone: 2 }, [CLUB]));
    await press(screen.tiles()[1]);
    await press(screen.button("Wyrzuć"));
    assert.equal(page.document.activeElement.textContent, "Wróć");
    await screen.change((state) => withChest(state, { stone: 2 }));
    assert.equal(screen.details(), null);
    assert.equal(page.document.activeElement, screen.tab());
  });
});

// Breaks: a tile told apart by the place of its piece among all the pieces, which the grid does not show:
// a piece of another kind that came between two clubs would drop the tile the focus belongs to.
test("a piece of another kind that came between two clubs does not keep the focus from the club left in the place of the thrown one", async () => {
  await withPage(async (page) => {
    const cap = {
      kind: "fiberCap",
      numbers: { insulation: 9, minutes: 500 },
      wear: 0,
    };
    const screen = await mount(
      page,
      game({ club: 2, fiberCap: 1 }, [CLUB, cap, OTHER_CLUB]),
    );
    await press(screen.tiles()[0]);
    await press(screen.button("Wyrzuć"));
    await press(screen.button("Tak, wyrzuć"));
    assert.deepEqual(screen.state().team.chestPieces, [cap, OTHER_CLUB]);
    assert.equal(page.document.activeElement, screen.tiles()[0]);
  });
});
