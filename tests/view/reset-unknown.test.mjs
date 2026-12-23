// A reset of the whole game whose answer is lost or does not say what happened (D-661), on the page
// started through `startApp` with a client that holds every call until the case answers it
// (tests/view/reset-page.mjs). Every expected sentence is written out here.
import { assert, inAct, press } from "./page-document.mjs";
import { test } from "node:test";
import { fillIn, forms, sendForm } from "./page-setup.mjs";
import {
  NO_CONNECTION,
  NO_SESSION,
  SERVER_ERROR,
  EXPIRED_SENTENCE,
  bodyText,
  confirmReset,
  loaded,
  onPage,
  pageButton,
  pageDocument,
  pageNotices,
  programNames,
  resetLines,
  savePresent,
  startedPage,
} from "./reset-page.mjs";

const FAILED = "Nie udało się zacząć gry od nowa. Gra zostaje bez zmian.";
const ANEW =
  "Gra zaczyna się od nowa, a poprzednia czeka jako poprzedni zapis.";
const DID_HAPPEN =
  "Gra jednak zaczęła się od nowa. To, co zdarzyło się po komunikacie, że się nie udało, przepadło. Poprzednią grę przywróci „Przywróć poprzedni zapis” na ekranie Programy.";
const OTHER_BROWSER =
  "Gra została zapisana w innej przeglądarce. Wczytano ten zapis.";

const lossSentences = () =>
  [...pageDocument().body.querySelectorAll(".page-notice-sentence")].map(
    (element) => element.textContent,
  );

/** A confirmed whole reset whose request is answered with `answer`. */
async function resetAnswered(answer = SERVER_ERROR) {
  const page = await startedPage();
  await confirmReset();
  await savePresent(page);
  await page.answer("resetSavedGame", answer);
  return page;
}

/** A reset the page took for failed, its save asked for and answered with `fetched`. */
async function resetTakenForFailed(fetched = loaded(4)) {
  const page = await resetAnswered();
  await page.answer("loadSavedGame", fetched);
  return page;
}

/** An act that saves, the save refused for another revision, and the load that follows. */
async function refusedSave(page, fetched) {
  await press(pageButton("Nowy program"));
  await page.answer("saveGame", { kind: "conflict" });
  await page.answer("loadSavedGame", fetched);
}

for (const [name, answer] of [
  ["a tunnel's error page or a 500", SERVER_ERROR],
  ["no answer at all", NO_CONNECTION],
]) {
  test(`a reset answered with ${name} asks for the save at once, and with none the new game stands`, async () => {
    // decision: D-661 "Where the answer to `POST /api/saved-game-reset` is lost or does not say what happened, the page at once asks the server for the save"
    // decision: D-661 "With no save the reset succeeded, and the page goes on as after a 204"
    // Faults: the game kept though the server holds no save; a save sent at once.
    await onPage(async () => {
      const page = await resetAnswered(answer);
      assert.equal(page.named("loadSavedGame").length, 1, "asked at once");
      assert.deepEqual(resetLines(), [], "no sentence before the save is read");
      await page.answer("loadSavedGame", loaded(null));
      assert.deepEqual(programNames(), ["Program"], "the new game");
      assert.deepEqual(pageNotices(), [[pageNotices()[0][0], ANEW]]);
      assert.match(pageNotices()[0][0], /positive/);
      assert.deepEqual(page.named("saveGame"), [], "no save at once");
    });
  });
}

for (const [name, fetched] of [
  ["the server still holds a save", loaded(4)],
  ["the save cannot be fetched", NO_CONNECTION],
]) {
  test(`where ${name}, the game goes on under the failed sentence, and a later refused save with none on the server tells that the game did start anew`, async () => {
    // decision: D-661 "Where the server still holds a save, or the save cannot be fetched, the sentence of a failed reset shows, the game goes on and it remembers that it does not know the outcome, until the server accepts its next save"
    // decision: D-661 "Where the server then refuses a save of such a game and holds no save at all, the page puts the new game of such an account in its place, without the sentence of another browser"
    // Faults: the outcome forgotten; the other-browser sentence over a reset
    // of this page; the sentence leaving at a change of screen.
    await onPage(async () => {
      const page = await resetTakenForFailed(fetched);
      assert.deepEqual(resetLines(), [FAILED]);
      assert.deepEqual(programNames(), ["Program", "Program 2"]);
      await refusedSave(page, loaded(null));
      assert.deepEqual(programNames(), ["Program"], "the new game");
      assert.deepEqual(lossSentences(), [DID_HAPPEN]);
      assert.ok(!bodyText().includes(OTHER_BROWSER));
      assert.deepEqual(page.named("saveGame"), [], "no save at once");
      await inAct(() => page.address.follow("#/"));
      assert.deepEqual(lossSentences(), [DID_HAPPEN], "until closed");
      await press(pageButton("Zamknij"));
      assert.deepEqual(lossSentences(), []);
    });
  });
}

test("a save of another browser still wins over a reset of unknown outcome", async () => {
  // decision: D-661 "A save of another browser still wins as D-209 gives"
  await onPage(async () => {
    const page = await resetTakenForFailed();
    await refusedSave(page, loaded(9));
    assert.deepEqual(programNames(), ["Program", "Program 2"]);
    assert.deepEqual(lossSentences(), []);
    assert.ok(bodyText().includes(OTHER_BROWSER));
  });
});

test("after the server accepts a save, a refused save with none on the server is taken as before", async () => {
  // decision: D-661 "Where the server still holds a save, or the save cannot be fetched, the sentence of a failed reset shows, the game goes on and it remembers that it does not know the outcome, until the server accepts its next save"
  await onPage(async () => {
    const page = await resetTakenForFailed();
    await press(pageButton("Nowy program"));
    await savePresent(page, 5);
    await refusedSave(page, loaded(null));
    assert.deepEqual(lossSentences(), []);
    assert.ok(bodyText().includes(OTHER_BROWSER));
  });
});

test("the save before a repeated „Zacznij od nowa” brings the new game with its sentence, and no second reset is sent", async () => {
  // decision: D-661 "The save before a logout ends the logout as D-97 gives, and after a save before a repeated „Zacznij od nowa” or „Przywróć poprzedni zapis” the repeated act is not carried out"
  await onPage(async () => {
    const page = await resetTakenForFailed();
    await confirmReset();
    await page.answer("saveGame", { kind: "conflict" });
    await page.answer("loadSavedGame", loaded(null));
    assert.deepEqual(programNames(), ["Program"]);
    assert.deepEqual(lossSentences(), [DID_HAPPEN]);
    assert.deepEqual(page.named("resetSavedGame"), []);
    assert.deepEqual(page.named("saveGame"), []);
  });
});

test("the save before „Przywróć poprzedni zapis” brings the new game with its sentence, and the restore is not carried out", async () => {
  // decision: D-661 "The save before a logout ends the logout as D-97 gives, and after a save before a repeated „Zacznij od nowa” or „Przywróć poprzedni zapis” the repeated act is not carried out"
  await onPage(async () => {
    const page = await resetTakenForFailed();
    await press(pageButton("Przywróć poprzedni zapis"));
    await press(pageButton("Przywróć"));
    await page.answer("saveGame", { kind: "conflict" });
    await page.answer("loadSavedGame", loaded(null));
    assert.deepEqual(programNames(), ["Program"]);
    assert.deepEqual(lossSentences(), [DID_HAPPEN]);
    assert.deepEqual(page.named("loadPreviousSavedGame"), []);
    assert.deepEqual(page.named("saveGame"), []);
  });
});

test("the save before „Wyloguj” ends the logout as after any refused save", async () => {
  // decision: D-661 "The save before a logout ends the logout as D-97 gives"
  await onPage(async () => {
    const page = await resetTakenForFailed();
    await press(pageButton("Konto"));
    await press(pageButton("Wyloguj"));
    await page.answer("saveGame", { kind: "conflict" });
    assert.equal(page.named("logout").length, 1);
    await page.answer("logout", { ok: true, value: null });
    assert.ok(pageButton("Zaloguj się"), "the login card");
    assert.equal(page.named("loadSavedGame").length, 0);
  });
});

test("a load that finds no session keeps the unknown outcome for the same account", async () => {
  // decision: D-661 "A missing session leads where it leads for any request"
  // Fault: the state kept for a new sign-in forgets the unknown outcome.
  await onPage(async () => {
    const page = await resetTakenForFailed(NO_SESSION);
    assert.ok(bodyText().includes(EXPIRED_SENTENCE));
    const body = pageDocument().body;
    await fillIn(body, "ala@example.test", "dwanaście znaków");
    await sendForm(forms(body)["Zaloguj się"].form);
    await page.answer("login", {
      ok: true,
      value: {
        id: "a1",
        email: "ala@example.test",
        emailConfirmed: true,
        previousSaveAllowed: true,
      },
    });
    // The kept state is saved at once, and the server, which did reset, refuses it.
    await page.answer("saveGame", { kind: "conflict" });
    await page.answer("loadSavedGame", loaded(null));
    assert.deepEqual(lossSentences(), [DID_HAPPEN]);
    assert.ok(!bodyText().includes(OTHER_BROWSER));
  });
});
