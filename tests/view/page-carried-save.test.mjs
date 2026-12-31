// The opening of a saved game state that the strict load refuses (D-96, D-204, D-206, D-213, D-286):
// the carried game of an older version, the rescue of the current one, the notice above either and
// its close button. The page's logic on jsdom through tests/view/page-document.mjs (D-264): which
// elements it builds and what it does with the client's answers, never real events, focus or
// rendering, which the browser check covers (D-88).
import { assert, inAct, press, settle } from "./page-document.mjs";
import {
  ACCOUNT,
  argsOf,
  assertInOrder,
  buttonNamed,
  byClass,
  CONFIRMED,
  fakeAddress,
  follow,
  gameElementOf,
  gameShown,
  heldClient,
  LINK,
  logoutOf,
  mainOf,
  noticeTexts,
  pageDocument,
  onPage,
  saveOf,
  SAVED_MS,
  shown,
  startPage,
  VERSION,
  withCharacter,
  plain,
} from "./page-setup.mjs";
import { mock, test } from "node:test";
import { DOCUMENT_OF_24 } from "../sim/carried-documents.mjs";
import { DOCUMENT_OF_46 } from "../sim/carried-document-46.mjs";
import { send } from "../../dist/browser/sim/game.js";

const NEW_VERSION =
  "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.";
const RESCUED = "Zapis był uszkodzony. Gra wczytała z niego to, co się dało.";
const DISCARDED =
  "Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.";
const CONFIRMATION = "Adres e-mail potwierdzony.";
const FIGHT_CHANGED =
  "Czynności w walce zużywają siły, a część zwierząt broni się przed bronią: odpowiada na to warunek „Przeciwnik szykuje”.";

/** The paragraphs of the notice above a carried game, in order. */
const carriedParagraphs = (root) =>
  byClass(root, "page-notice")
    .filter(shown)
    .flatMap((notice) => byClass(notice, "page-notice-sentence"))
    .map((sentence) => sentence.textContent);

/** The page signed in, with the account's save answered by `save`. */
async function openedWith(held, save, address = fakeAddress()) {
  await startPage(held, address);
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", save);
}

// Catches a save of version 24 discarded for a new game, the notice missing, under the game or
// without a button, no save at once, a save with no mark or on another revision, and a carried game
// that lost the programs of the document.
test("a save of version 24 answered by the server opens its game under the notice and is saved once, with the mark", async () => {
  // decision: D-206 "A saved game state of an older version, from 24 up, is carried into the game in parts, for every player"
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  // decision: D-207 "It saves at once as well after the carrying of a saved game state (D-206, D-213)"
  // decision: D-96 "Above a carried game (D-206) stands once a notice that begins „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openedWith(held, {
      ok: true,
      value: { ...DOCUMENT_OF_24, revision: 7 },
    });
    assert.equal(carriedParagraphs(root)[0], NEW_VERSION);
    const main = mainOf(root);
    assertInOrder(main, [
      byClass(main, "page-notice")[0],
      buttonNamed(main, "Zamknij"),
      gameElementOf(main),
    ]);
    assert.ok(shown(byClass(root, "headquarters")[0]));
    const [saved, ...others] = held.calls;
    assert.deepEqual(others, [], "one save");
    const [submitted] = saved.args;
    assert.equal(saved.name, "saveGame");
    assert.equal(submitted.afterRefusedLoad, true);
    assert.equal(submitted.basedOn, 7);
    assert.equal(submitted.version, VERSION);
    assert.ok(
      submitted.game.programs.some(({ name }) => name === "Las nocą"),
      "the programs of the document are there",
    );
  });
});

// Catches the sentence on the changed fight missing from the page's notice, shown twice, or shown to a
// player who knows no creature.
test("a game from before the announced moves says the fight changed, once, only to a player who knows a creature", async () => {
  // decision: D-1244 "It is true for a player who knows a creature and whose game is older than the fight with announced moves"
  for (const [creatures, times] of [
    [["wolf"], 1],
    [[], 0],
  ]) {
    const document = structuredClone(DOCUMENT_OF_46);
    document.game.understanding.creatures = creatures;
    await onPage(async ({ root }) => {
      const held = heldClient();
      await openedWith(held, { ok: true, value: { ...document, revision: 7 } });
      const paragraphs = carriedParagraphs(root);
      assert.equal(paragraphs[0], NEW_VERSION, `${creatures}`);
      assert.equal(
        paragraphs.filter((text) => text === FIGHT_CHANGED).length,
        times,
        `creatures [${creatures}]`,
      );
    });
  }
});

// Catches a damaged save of the current version lost whole, the sentence of a new version for it,
// no line in the console, and a line that quotes the document.
test("a save of the current version the load refuses is rescued, with one console line of its version and the kind of the refusal", async () => {
  // decision: D-213 "A document of the current version that the load refuses goes, unless D-206 discards it whole, to the reader of D-206, which puts what it understands into a new game and names what was lost, and the page writes one line to the console with the fact, the version and the kind of the refusal and nothing of the document."
  // decision: D-96 "Above a carried game (D-206) stands once a notice that begins „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”, or, where the saved game state was one of the current version that the load refused (D-213), „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”."
  const foreign = plain(withCharacter());
  foreign.team.characters[0].archetypeId = "no-such-archetype";
  for (const [kind, save] of [
    [
      "archetype",
      { ok: true, value: { version: VERSION, revision: 7, game: foreign } },
    ],
    ["shape", { ok: true, value: { version: VERSION, revision: 7, game: {} } }],
  ]) {
    const errors = mock.method(console, "error", () => {});
    try {
      await onPage(async ({ root }) => {
        const held = heldClient();
        await openedWith(held, save);
        assert.equal(carriedParagraphs(root)[0], RESCUED, kind);
        assert.equal(gameShown(root), true, kind);
        assert.equal(argsOf(held, "saveGame")[0].afterRefusedLoad, true, kind);
      });
      assert.deepEqual(
        errors.mock.calls.map((call) => call.arguments.join(" ")),
        [
          `saved-game-rescue version=${VERSION} kind=${kind} place=view/app.startFrom accountId=a1`,
        ],
        kind,
      );
    } finally {
      errors.mock.restore();
    }
  }
});

// Catches the notice gone at the first change of screen, a close that takes every sentence or none,
// a confirmation sentence that gains a button or stays, the focus left on the page, and the closed
// notice back on the return to the first screen.
test("the notice stands through a change of screen until „Zamknij”, which takes it alone and leaves the focus on the screen", async () => {
  // decision: D-286 "A sentence that says what the player has lost or has to fix — the notice of a carried game and the sentence of a discarded saved game state (D-96) — stands instead above every screen, through each change of screen, until the player closes it with a button of its own, or until the game it stands above is no longer on the page."
  // decision: D-286 "A sentence the page puts above the game, such as „Adres e-mail potwierdzony.”, stands above the first screen the game opens on and leaves at the first change of screen."
  // decision: D-96 "This notice and the sentence of a saved game state discarded whole stand until the player closes them, as D-286 gives."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = fakeAddress(LINK);
    await startPage(held, address);
    await held.answer("confirmEmail", CONFIRMED);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", {
      ok: true,
      value: { ...DOCUMENT_OF_24, revision: 7 },
    });
    assert.deepEqual(noticeTexts(root), [CONFIRMATION]);
    assert.equal(carriedParagraphs(root)[0], NEW_VERSION);
    assert.equal(
      byClass(root, "page-loss").length,
      1,
      "the confirmation sentence has no button",
    );

    await follow(address, "#/programy");
    assert.deepEqual(noticeTexts(root), [], "the confirmation sentence left");
    assert.equal(carriedParagraphs(root)[0], NEW_VERSION);

    // The focus stands on the button before the press, as a browser leaves it: the change of screen has
    // put it on the screen already, so that without this the focus would be there whatever the close did.
    const close = buttonNamed(mainOf(root), "Zamknij");
    close.focus();
    await press(close);
    await settle();
    assert.deepEqual(carriedParagraphs(root), []);
    assert.equal(
      pageDocument().activeElement,
      byClass(root, "programs-screen")[0],
    );

    await follow(address, "#/");
    assert.deepEqual(carriedParagraphs(root), []);
  });
});

// Catches the sentence of a discarded save gone at a change of screen, with no button, or left above
// the next game.
test("the sentence of a discarded save stands through a change of screen and leaves with its game", async () => {
  // decision: D-286 "A sentence that says what the player has lost or has to fix — the notice of a carried game and the sentence of a discarded saved game state (D-96) — stands instead above every screen, through each change of screen, until the player closes it with a button of its own, or until the game it stands above is no longer on the page."
  // decision: D-206 "The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = fakeAddress();
    await openedWith(held, saveOf(withCharacter(), 7, 23), address);
    await follow(address, "#/programy");
    assert.deepEqual(
      byClass(root, "page-notice")
        .filter(shown)
        .map((notice) => notice.textContent),
      [DISCARDED],
    );
    assert.ok(buttonNamed(mainOf(root), "Zamknij"));
    await held.answer("saveGame", { kind: "saved", revision: 8 });
    await press(await logoutOf(root));
    await settle();
    await held.answer("saveGame", { kind: "saved", revision: 9 });
    await held.answer("logout", { ok: true, value: null });
    assert.deepEqual(byClass(root, "page-loss"), []);
  });
});

test("„Zamknij” above the first screen takes the notice and leaves the confirmation sentence", async () => {
  // decision: D-286 "A sentence that says what the player has lost or has to fix — the notice of a carried game and the sentence of a discarded saved game state (D-96) — stands instead above every screen, through each change of screen, until the player closes it with a button of its own, or until the game it stands above is no longer on the page."
  await onPage(async ({ root }) => {
    const held = heldClient();
    // A token of its own: the page never sends one it has spent again.
    await startPage(held, fakeAddress(`${LINK}-first-screen`));
    await held.answer("confirmEmail", CONFIRMED);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", {
      ok: true,
      value: { ...DOCUMENT_OF_24, revision: 7 },
    });
    await press(buttonNamed(mainOf(root), "Zamknij"));
    await settle();
    assert.deepEqual(carriedParagraphs(root), []);
    assert.deepEqual(noticeTexts(root), [CONFIRMATION]);
  });
});

/** Ala on a map run with four sticks in her backpack and a chest with no room for them. */
function fullChestRun() {
  const state = send(
    withCharacter(),
    { mapId: "forest", characterId: 1 },
    SAVED_MS,
  ).state;
  return {
    ...state,
    team: { ...state.team, chest: { pieces: { berry: 60 } } },
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        backpack: { ...state.run.character.backpack, stick: 4 },
      },
    },
  };
}

// Catches a loss at a reset shown as a result that succeeded, which leaves at the next screen.
test("what a reset of „Mapy” loses stands as a notice of its own through a change of screen, until „Zamknij”", async () => {
  // decision: D-286 "The notice of what a reset of a part of the game lost (D-546) stands the same way."
  // decision: D-286 "A sentence that says what the player has lost or has to fix — the notice of a carried game and the sentence of a discarded saved game state (D-96) — stands instead above every screen, through each change of screen, until the player closes it with a button of its own, or until the game it stands above is no longer on the page."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = fakeAddress();
    await startPage(held, address);
    await held.answer("currentAccount", {
      ok: true,
      value: { ...ACCOUNT.value, previousSaveAllowed: true },
    });
    await held.answer("loadSavedGame", saveOf(fullChestRun(), 3));
    assert.deepEqual(carriedParagraphs(root), [], "the save loads as it is");
    await follow(address, "#/programy");
    await press(buttonNamed(mainOf(root), "Zacznij od nowa"));
    const [opened] = byClass(pageDocument().body, "start-anew");
    const maps = [...opened.querySelectorAll("label")].find(
      (label) => label.textContent === "Mapy",
    );
    await inAct(() => maps.querySelector("input").click());
    await press(buttonNamed(opened, "Zacznij od nowa"));
    await settle();
    await held.answer("saveGame", { kind: "saved", revision: 4 });

    const waits = ["Poprzednia gra czeka jako poprzedni zapis."];
    assert.deepEqual(noticeTexts(root), waits);
    assert.deepEqual(carriedParagraphs(root), ["Przepadło: patyk × 4."]);

    await follow(address, "#/");
    assert.deepEqual(noticeTexts(root), [], "the sentence of the reset left");
    assert.deepEqual(carriedParagraphs(root), ["Przepadło: patyk × 4."]);

    await press(buttonNamed(mainOf(root), "Zamknij"));
    await settle();
    assert.deepEqual(carriedParagraphs(root), []);
  });
});
