// „Zostaw co najmniej” in the details of a thing of the chest of the screen Siedziba (D-999, D-503),
// on jsdom through tests/view/page-document.mjs (D-264). The screen is built by its entry of the
// registry over a store that stands for the game's: its `act` first passes the time and then runs the
// act (D-409). The look in both layouts is the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";

const NOW = 1_800_000_000_000;
const CAPACITY = BALANCE.chestCapacity;
const LABEL = "Zostaw co najmniej";

const CLUB = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
const OTHER_CLUB = { kind: "club", numbers: { damage: 9, blows: 18 }, wear: 0 };

function game(pieces, chestPieces = [], leaveAtLeast = {}) {
  const state = createCharacter(newGame(1), "Ala").state;
  return {
    ...state,
    team: { ...state.team, chest: { pieces }, chestPieces },
    camp: { ...state.camp, leaveAtLeast },
  };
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
    leave: () => state.camp.leaveAtLeast,
    tab: () =>
      [...root.querySelectorAll(".tabs button")].find((tab) =>
        tab.textContent.startsWith("Skrzynka "),
      ),
    tiles: () => [...root.querySelectorAll(".chest-grid > li > button")],
    details: () => document.querySelector(".over-screen"),
    field() {
      const found = screen
        .details()
        .querySelector(`input[aria-label="${LABEL}"]`);
      assert.equal(found !== null, true, "the details have the field");
      return found;
    },
    /** The message under the field, or null where none shows. */
    message() {
      const shown = screen
        .details()
        .querySelector(".chest-leave .input-field-message");
      return shown.hidden ? null : shown.textContent;
    },
    async close() {
      await press(
        screen.details().querySelector('button[aria-label="Zamknij"]'),
      );
    },
  };
  await press(screen.tab());
  return screen;
}

async function type(screen, text) {
  await inAct(() => screen.field().focus());
  await typeInto(screen.field(), text);
}

async function leaveField(screen) {
  await inAct(() => screen.field().blur());
}

/** Presses a key in the field. */
function pressKey(screen, key) {
  const { KeyboardEvent } = globalThis.window;
  return inAct(() =>
    screen
      .field()
      .dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })),
  );
}

// Breaks: a field missing or under the controls that throw out, a number kept in the field alone, a
// number taken past the time that goes by before the act, and a closed and opened field back at 0.
test("a counted item has the field at 0 above the controls that throw out, and a number it takes goes to the camp after the time and stands at the next opening", async () => {
  await withPage(async (page) => {
    const screen = await mount(page, game({ stick: 40 }), (state) => ({
      ...state,
      team: { ...state.team, chest: { pieces: { stick: 30 } } },
    }));
    await press(screen.tiles()[0]);
    assert.equal(screen.field().value, "0");
    assert.equal(screen.field().getAttribute("min"), "0");
    assert.equal(screen.field().getAttribute("max"), String(CAPACITY));
    const note = screen.details().querySelector(".chest-leave-note");
    assert.equal(
      note.textContent,
      "Praca w obozie nie weźmie ostatnich sztuk. Wyprawy biorą bez tego ograniczenia.",
    );
    const blocks = [
      ...screen.details().querySelector(".over-screen-content").children,
    ].map((block) => block.classList[0]);
    assert.deepEqual(blocks, ["item-details", "chest-leave", "chest-discard"]);

    await type(screen, "10");
    await pressKey(screen, "Enter");
    await leaveField(screen);
    assert.deepEqual(screen.leave(), { stick: 10 });
    assert.deepEqual(screen.state().team.chest.pieces, { stick: 30 });
    assert.equal(screen.field().value, "10");
    // The chest and its counter count all pieces, those to leave too.
    assert.equal(screen.tab().textContent.includes(`30 / ${CAPACITY}`), true);

    await screen.close();
    await press(screen.tiles()[0]);
    assert.equal(screen.field().value, "10");

    await type(screen, "0");
    await leaveField(screen);
    assert.deepEqual(screen.leave(), {});
    assert.equal(screen.field().value, "0");
  });
});

// Breaks: a number of its own for each piece, and a piece's details without the field.
test("the pieces of one kind share one number, and another kind has its own", async () => {
  // decision: D-503 "The details of an item of the chest hold also „Zostaw co najmniej”, one number for the kind of the item, its pieces with numbers of their own included, which binds the work at the camp alone (D-999)."
  await withPage(async (page) => {
    const screen = await mount(
      page,
      game({ stick: 4, club: 2 }, [CLUB, OTHER_CLUB]),
    );
    const clubs = () =>
      screen.tiles().filter((tile) => tile.title.startsWith("Tłuk"));
    await press(clubs()[0]);
    await type(screen, "1");
    await leaveField(screen);
    await press(clubs()[1]);
    assert.equal(screen.field().value, "1");
    assert.deepEqual(screen.leave(), { club: 1 });

    await press(screen.tiles().find((tile) => /^patyk/i.test(tile.title)));
    assert.equal(screen.field().value, "0");
  });
});

// Breaks: a wrong entry that reaches the camp or is silently replaced, and a message that stays over a
// right number or over another thing.
test("a wrong entry changes nothing and says so under the field, until a right number or another thing", async () => {
  await withPage(async (page) => {
    const screen = await mount(
      page,
      game({ stick: 4, stone: 2 }, [], {
        stick: 3,
      }),
    );
    const [first, second] = screen.tiles();
    await press(first);
    const kind = Object.keys(screen.leave())[0];
    assert.equal(kind, "stick", "precondition");
    const message = `Wpisz liczbę całkowitą od 0 do ${CAPACITY}.`;
    for (const wrong of ["", "-1", "2.5", String(CAPACITY + 1)]) {
      await type(screen, wrong);
      await leaveField(screen);
      assert.deepEqual(screen.leave(), { stick: 3 }, wrong);
      assert.equal(screen.message(), message, wrong);
      assert.equal(screen.field().getAttribute("aria-invalid"), "true", wrong);
    }

    await type(screen, String(CAPACITY));
    await leaveField(screen);
    assert.deepEqual(screen.leave(), { stick: CAPACITY });
    assert.equal(screen.message(), null);

    await type(screen, "-1");
    await leaveField(screen);
    await press(second);
    assert.equal(screen.message(), null);
    assert.equal(screen.field().value, "0");
  });
});

// Breaks: a number typed and lost because the details closed before the player left the field.
test("a number typed when „✕” or Escape closes the details is taken", async () => {
  await withPage(async (page) => {
    const screen = await mount(page, game({ stick: 40 }));
    await press(screen.tiles()[0]);
    await type(screen, "7");
    await screen.close();
    assert.deepEqual(screen.leave(), { stick: 7 });

    await press(screen.tiles()[0]);
    await type(screen, "8");
    const { KeyboardEvent } = globalThis.window;
    await inAct(() =>
      page.document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      ),
    );
    assert.equal(screen.details(), null);
    assert.deepEqual(screen.leave(), { stick: 8 });
  });
});

// Breaks: a number of a loaded game above the capacity shown past the range of the field (D-386).
test("a number above the capacity reads as full", async () => {
  await withPage(async (page) => {
    const screen = await mount(
      page,
      game({ stick: 4 }, [], { stick: CAPACITY + 5 }),
    );
    await press(screen.tiles()[0]);
    assert.equal(screen.field().value, String(CAPACITY));
  });
});
