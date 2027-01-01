// The page's act of a reset by its scope (D-402, D-204, D-207) on jsdom through
// tests/view/page-document.mjs (D-264). The control of the screen asks for the whole game only, so
// the case calls the act itself on the places of the page and a game view built as the page builds
// it; the step that builds the next game stands here for the page's own, with the same revision,
// mark and save at once. The client holds every request until the case answers it.
import { assert, inAct, press, settle, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { newGame, send, createCharacter } from "../../dist/browser/sim/game.js";
import { startJourney } from "../../dist/browser/sim/journey.js";
import { saveJourneyWorld } from "../../dist/browser/sim/journey-world.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { whenNotBusy } from "../../dist/browser/view/page-game-acts.js";
import { createPagePlaces } from "../../dist/browser/view/page-places.js";
import { resetGame } from "../../dist/browser/view/page-swap-acts.js";
import {
  GAME_STARTS_ANEW,
  RESET_FAILED,
} from "../../dist/browser/view/previous-save-lines.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

/** The real date the page's clock reads. */
const CLOCK_MS = 1_760_000_000_000;

const NONE = {
  characters: false,
  chest: false,
  maps: false,
  discoveries: false,
  programs: false,
};

const PART_WAITS = "Poprzednia gra czeka jako poprzedni zapis.";

/** A game with a second program and berries in the chest. */
function stocked() {
  const state = createProgram(newGame()).state;
  return { ...state, team: { ...state.team, chest: { pieces: { berry: 7 } } } };
}

/** A map run whose copy outlived its program „Las nocą”, so its changes are not saved anywhere. */
function orphanedRun() {
  const state = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    CLOCK_MS,
  ).state;
  return {
    ...state,
    run: {
      ...state.run,
      copy: { ...state.run.copy, programId: null, deletedName: "Las nocą" },
    },
  };
}

/** `state` with a character „Ola” on a journey whose copy outlived its program „Nad rzekę”. */
function withJourney(state) {
  const added = createCharacter(state, "Ola").state;
  const { id } = added.team.characters.at(-1);
  // „Las — głębiej” solved, which opens the journeys.
  const made = { ...added, solvedMaps: [...added.solvedMaps, "forestDeep"] };
  const gone = startJourney(made, { characterId: id }, CLOCK_MS).state;
  const { journey } = gone;
  return {
    ...gone,
    journey: {
      ...journey,
      copy: { ...journey.copy, programId: null, deletedName: "Nad rzekę" },
    },
  };
}

const pageDocument = () => globalThis.document;
const all = (root) => [root, ...root.querySelectorAll("*")];
const pageButton = (text) =>
  all(pageDocument().body).find(
    (element) => element.localName === "button" && element.textContent === text,
  );
const resetLines = () =>
  [
    ...pageDocument().body.querySelectorAll(".program-actions .form-warning"),
  ].map((element) => element.textContent);

/** The page standing on the game of `state`, loaded at revision 3, on the screen Programy. */
async function onGame(state, body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    mock.method(Date, "now", () => CLOCK_MS);
    const calls = [];
    const log = [];
    const hold =
      (name) =>
      (...args) =>
        new Promise((resolve) => {
          log.push(name);
          calls.push({ name, args, resolve });
        });
    const client = {
      saveGame: hold("saveGame"),
      loadSavedGame: hold("loadSavedGame"),
      resetSavedGame: hold("resetSavedGame"),
    };
    const owner = {
      id: "a1",
      email: "ala@example.test",
      emailConfirmed: true,
      previousSaveAllowed: true,
    };
    const places = await inAct(() =>
      createPagePlaces({
        root: pageDocument().body,
        client,
        waiting: { kind: "asking", text: "" },
        onLogout: () => {},
        onRestoreHints: () => {},
        onRetry: () => {},
      }),
    );
    pageDocument().body.append(places.header, places.main);
    const memory = { pendingNotice: null, entry: "address" };
    const shows = [];
    const outcomes = [];

    function showGame(account, start, saveAtOnce) {
      shows.push({ start, saveAtOnce });
      places.change({
        kind: "checking",
        waiting: { kind: "asking", text: "" },
      });
      const notice = memory.pendingNotice;
      memory.pendingNotice = null;
      const view = createGameView({
        client,
        accountId: account.id,
        state: start.state,
        revision: start.revision,
        afterRefusedLoad: start.afterRefusedLoad === true,
        address: {
          hash: () => "#/programy",
          go() {},
          replace() {},
          reload() {},
          onChange: () => () => undefined,
        },
        entry: "address",
        onReset: () => {},
        onScreen: () => {},
        onConflict: () =>
          whenNotBusy(places, view, () => outcomes.push("conflict")),
        onOutdated: () => {},
        onSignedOut: () =>
          whenNotBusy(places, view, () => outcomes.push("signed-out")),
      });
      places.change({
        kind: "game",
        view,
        account,
        place: null,
        notices: [notice, start.notice].filter(Boolean),
        message: null,
        logout: { kind: "idle", sentence: null },
        reset: { kind: "idle" },
      });
      if (saveAtOnce) view.saveNow();
    }

    const page = {
      places,
      memory,
      client,
      calls: { showGame, expire: () => outcomes.push("expired") },
    };
    try {
      await inAct(() =>
        showGame(owner, { state, revision: 3, notice: null }, false),
      );
      shows.length = 0;
      await body({
        page,
        places,
        log,
        shows,
        outcomes,
        saves: () => log.filter((name) => name === "saveGame").length,
        args: (name) => calls.filter((call) => call.name === name).at(-1)?.args,
        async reset(scope) {
          await inAct(() => resetGame(page, scope));
          await settle();
        },
        async answer(name, result) {
          const index = calls.findIndex((call) => call.name === name);
          assert.notEqual(index, -1, `no ${name} call is waiting`);
          const [call] = calls.splice(index, 1);
          await inAct(() => call.resolve(result));
          await settle();
        },
      });
    } finally {
      await inAct(() =>
        places.change({ kind: "checking", waiting: { kind: "stopped" } }),
      );
      mock.timers.reset();
      mock.restoreAll();
    }
  });
}

const SAVED = { kind: "saved", revision: 4 };

// Catches a partial reset that asks the server for a reset (the whole game would go), that resets
// before or without saving the present game (the previous save would not hold it), that sends the
// reset game unmarked (the server would not put the former one away) or on the old revision.
test("a reset of „Skrzynka” saves the present game, then the game without the chest with the mark, and asks for no reset", async () => {
  // decision: D-402 "A reset of a part then makes the next game from the state just saved, at the revision that save was given, and saves it at once with the mark of D-204, one sentence above it saying that the previous game waits as the previous save."
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  // decision: D-207 "It saves at once as well after the carrying of a saved game state (D-206, D-213), a restore (D-544) and a reset of a part of the game (D-402)."
  // decision: D-544 "Every reset (D-402) puts the present game in the place of the previous save, so a restore takes the reset back."
  await onGame(stocked(), async (page) => {
    await page.reset({ ...NONE, chest: true });
    const [present] = page.args("saveGame");
    assert.equal(present.basedOn, 3);
    assert.equal("afterRefusedLoad" in present, false);
    assert.deepEqual(present.game.team.chest, { pieces: { berry: 7 } });
    assert.equal(page.shows.length, 0, "nothing before the save is answered");

    await page.answer("saveGame", SAVED);

    assert.deepEqual(page.log, ["saveGame", "saveGame"]);
    const [next] = page.args("saveGame");
    assert.equal(next.basedOn, 4);
    assert.equal(next.afterRefusedLoad, true);
    assert.deepEqual(next.game.team.chest, { pieces: {} });
    assert.deepEqual(
      next.game.programs.map((program) => program.name),
      ["Program", "Program 2"],
    );
    const [notice] = page.places.shown().notices;
    assert.deepEqual(notice, { text: PART_WAITS, role: "positive" });
    assert.equal(
      pageDocument().activeElement.classList.contains("programs-screen"),
      true,
      "the control left with the old game, so the keyboard goes on from the screen",
    );
  });
});

// Catches a reset that goes on at the revision of the save found instead of that of the save after it.
test("a reset of a part whose save finds the game's own save goes on at the revision of the save after it", async () => {
  // decision: D-402 "A reset of a part then makes the next game from the state just saved, at the revision that save was given"
  await onGame(stocked(), async (page) => {
    await page.reset({ ...NONE, chest: true });
    const [lost] = page.args("saveGame");
    await page.answer("saveGame", { kind: "failed" });
    await page.reset({ ...NONE, chest: true });
    await page.answer("saveGame", { kind: "conflict" });
    await page.answer("loadSavedGame", {
      ok: true,
      value: { version: lost.version, revision: 4, game: lost.game },
    });
    assert.equal(page.shows.length, 0, "the state goes again first");
    await page.answer("saveGame", { kind: "saved", revision: 5 });
    const [next] = page.args("saveGame");
    assert.equal(next.basedOn, 5);
    assert.equal(next.afterRefusedLoad, true);
    assert.deepEqual(next.game.team.chest, { pieces: {} });
  });
});

/** The `overflow-wrap` the game's stylesheets give `element` outside the blocks of one layout. */
function wrapOf(element) {
  const style = pageDocument().createElement("style");
  style.textContent = gameStylesheetText();
  pageDocument().head.append(style);
  return [...style.sheet.cssRules]
    .filter((rule) => rule.selectorText && element.matches(rule.selectorText))
    .map((rule) => rule.style.getPropertyValue("overflow-wrap"))
    .filter(Boolean)
    .at(-1);
}

// Catches a sentence that does not say where the unsaved changes of a closed map run went.
test("a reset that keeps the copy of the closed map run as a program names that program", async () => {
  await onGame(orphanedRun(), async (page) => {
    await page.reset({ ...NONE, maps: true });
    await page.answer("saveGame", SAVED);
    const [notice] = page.places.shown().notices;
    assert.equal(
      notice.text,
      "Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z wyprawy zapisano jako program „Las nocą (z wyprawy)”.",
    );
    // The player typed the name, which may hold no space: it breaks in its row in both layouts.
    const sentence = pageDocument().body.querySelector(".confirmation-notice");
    assert.equal(wrapOf(sentence), "anywhere");
  });
});

// Catches the unsaved changes of a journey kept without a word, and a journey that outlives „Mapy”.
// decision: D-1451 "The sentence above the game after the reset names the program kept from a journey"
test("a reset that closes a journey names the program of its copy, alone and beside that of a map run", async () => {
  const cases = [
    [
      withJourney(withEdgeSolved(newGame())),
      "Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z podróży zapisano jako program „Nad rzekę (z podróży)”.",
    ],
    [
      withJourney(orphanedRun()),
      "Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany zapisano jako programy „Las nocą (z wyprawy)” i „Nad rzekę (z podróży)”.",
    ],
  ];
  for (const [state, sentence] of cases)
    await onGame(state, async (page) => {
      await page.reset({ ...NONE, maps: true });
      await page.answer("saveGame", SAVED);
      const [notice] = page.places.shown().notices;
      assert.equal(notice.text, sentence);
      assert.equal("journey" in page.shows[0].start.state, false);
    });
});

// Catches a journey that the page loses or moves where the reset leaves it.
// decision: D-1451 "„Mapy” of a reset (D-402) closes a journey as D-546 gives, „Postacie” takes it with its character and backpack, and „Skrzynka” and „Programy” alone leave it going on"
test("a reset of „Skrzynka” leaves the journey with its world as it stood", async () => {
  const state = withJourney(stocked());
  await onGame(state, async (page) => {
    await page.reset({ ...NONE, chest: true });
    await page.answer("saveGame", SAVED);
    const [{ start }] = page.shows;
    assert.deepEqual(
      saveJourneyWorld(start.state.journey.world),
      saveJourneyWorld(state.journey.world),
    );
    assert.deepEqual(start.state.journey.copy, state.journey.copy);
  });
});

// Catches a loss the reset computes and the player never reads.
test("a reset of „Mapy” names what does not fit in the chest, apart from the sentence about the previous game", async () => {
  // decision: D-402 "That sentence names as well the program kept from the copy of a map run, and what did not fit in the chest is named in a notice of its own above the game, which stands as D-286 gives (D-546)."
  // decision: D-546 "The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then that of a journey, then those of the loops in the order of the characters; what does not fit is lost and named, and a chest over its capacity takes nothing and loses nothing (D-386)."
  const state = orphanedRun();
  const full = {
    ...state,
    team: { ...state.team, chest: { pieces: { berry: 60 } } },
    run: {
      ...state.run,
      character: { ...state.run.character, backpack: { stick: 4 } },
    },
  };
  await onGame(full, async (page) => {
    await page.reset({ ...NONE, maps: true });
    await page.answer("saveGame", SAVED);
    const [notice, loss] = page.places.shown().notices;
    assert.equal(
      notice.text,
      "Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z wyprawy zapisano jako program „Las nocą (z wyprawy)”.",
    );
    assert.deepEqual(loss, {
      role: "carried",
      sentences: ["Przepadło: patyk × 4."],
    });
  });
});

// Catches a reset that goes on after the present game was not saved, which loses it, and a game left
// standing still or without its sentence.
test("a save of the present game that does not succeed resets nothing, and the game goes on with one sentence", async () => {
  // decision: D-402 "After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so."
  const cases = [
    ["failed", []],
    ["too-large", []],
    ["conflict", ["conflict"]],
    ["outdated", []],
    ["signed-out", ["signed-out"]],
  ];
  for (const [kind, outcomes] of cases) {
    for (const scope of [
      { ...NONE, chest: true },
      { ...NONE, discoveries: true, chest: true, maps: true, programs: true },
    ]) {
      await onGame(stocked(), async (page) => {
        await page.reset(scope);
        await page.answer("saveGame", { kind });
        assert.deepEqual(page.log, ["saveGame"], kind);
        assert.equal(page.shows.length, 0, kind);
        assert.deepEqual(resetLines(), [RESET_FAILED], kind);
        assert.deepEqual(page.outcomes, outcomes, kind);
        assert.equal(page.places.shown().reset.kind, "idle", kind);
        // A saver that is not stopped takes the next act's moment.
        if (kind === "failed" || kind === "too-large") {
          await press(pageButton("Nowy program"));
          assert.equal(page.saves(), 2, kind);
        }
      });
    }
  }
});

// Catches a whole game made of the parts, saved by the page and never asked of the server (no event
// of a reset, and the privilege not asked), and „Odkrycia” that does not take „Postacie” with it.
test("all the fields with „Postacie” left to „Odkrycia” are the whole game: the reset request follows the save", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”, which ticks all five and which all five ticked by hand equal; „Odkrycia” ticks and locks „Postacie”, and the window says why."
  // decision: D-402 "For „Wszystko” the page then sends `POST /api/saved-game-reset`"
  await onGame(stocked(), async (page) => {
    await page.reset({
      ...NONE,
      discoveries: true,
      chest: true,
      maps: true,
      programs: true,
    });
    assert.deepEqual(page.log, ["saveGame"]);
    await page.answer("saveGame", SAVED);
    assert.deepEqual(page.log, ["saveGame", "resetSavedGame"]);
    await page.answer("resetSavedGame", { ok: true, value: null });
    assert.equal(page.shows.length, 1);
    assert.equal(page.shows[0].start.revision, 0);
    assert.equal(page.shows[0].saveAtOnce, false);
    const [notice] = page.places.shown().notices;
    assert.equal(notice.text, GAME_STARTS_ANEW);
    assert.equal(page.saves(), 1, "no save of the new game at once");
  });
});

// Catches a reset that takes the answer of the logout's save for its own: nothing would hold the game
// still, and the reset would act on a game the logout is about to end.
test("a reset confirmed while the save before a logout waits sends nothing and says so", async () => {
  await onGame(stocked(), async (page) => {
    const current = page.places.shown();
    await inAct(() =>
      page.places.change({ ...current, logout: { kind: "saving" } }),
    );
    await page.reset({ ...NONE, chest: true });
    assert.deepEqual(page.log, []);
    assert.deepEqual(resetLines(), [RESET_FAILED]);
  });
});

// Catches a game left standing when the session ends, whose kept state then lacks the time the
// request took.
test("a whole reset answered with no session lets the game go on before it keeps its state", async () => {
  await onGame(orphanedRun(), async (page) => {
    let now = 1_000;
    mock.method(performance, "now", () => now);
    let kept = null;
    page.page.calls.expire = () => {
      kept = page.places.shown().view.keep().document.game;
    };
    await page.reset({
      characters: true,
      chest: true,
      maps: true,
      discoveries: true,
      programs: true,
    });
    const [present] = page.args("saveGame");
    await page.answer("saveGame", SAVED);
    now += 5_000;
    await page.answer("resetSavedGame", {
      ok: false,
      failure: {
        kind: "refused",
        status: 401,
        code: "unauthenticated",
        message: "Odmowa.",
      },
    });
    assert.ok(JSON.stringify(kept.run) !== JSON.stringify(present.game.run));
  });
});
