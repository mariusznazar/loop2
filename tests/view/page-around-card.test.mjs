// The page around the login card: the card alone in the page's body, the header and its menu bar on
// every waiting screen, the ways out of the card of a reset link, the card's focus and the sentence
// of the page that stays in the card (D-96, D-211, D-261, D-262, D-280, D-381). These tests run the
// page's logic on jsdom through tests/view/page-document.mjs (D-264): they prove which elements it
// builds and what it does with the client's answers, never real events, focus or rendering, which
// the browser check covers (D-88).
import { assert, press } from "./page-document.mjs";
import {
  ACCOUNT,
  accountButton,
  assertAboveTheForm,
  assertNameAloneOnBar,
  buttonNamed,
  byClass,
  cardOf,
  childrenOf,
  CONFIRMED,
  expiredPage,
  fakeAddress,
  faultInLoad,
  fillReset,
  gameShown,
  heldClient,
  INVALID_LINK,
  LINK,
  loggingOutPage,
  menuIsOpen,
  NO_CONNECTION,
  NO_SAVE,
  NO_SESSION,
  noticeOf,
  noticeTexts,
  onPage,
  OUTDATED,
  pageDocument,
  pageSentences,
  RESET_LINK,
  resetFormOf,
  sendForm,
  shown,
  signedOutPage,
  signIn,
  startPage,
  tagged,
} from "./page-setup.mjs";
import { test } from "node:test";

/** The page's own two parts, in the body beside the card. */
function pageParts(root) {
  const child = (name) =>
    childrenOf(root).find((element) => element.localName === name);
  return [child("header"), child("main")];
}

/** Whether the header and the place of the screen show, as the same word for each. */
const partsShown = (root) => pageParts(root).map(shown);

/** The waiting text that shows, or undefined. */
const waitingText = (root) =>
  byClass(root, "session-check-text").find(shown)?.textContent;

// D-262. Catches the card inside `main` or under the header, and a waiting screen that loses the
// header. D-27, D-262: catches a footer, whatever it holds, standing at the page's body on a waiting
// screen or over the game.
test("the card stands alone in the page's body, and the screens before and after it keep the header and have no footer", async () => {
  // decision: D-262 "Nothing stands on the screen of the login card but the card over the picture of D-272, not even the header."
  // decision: D-262 "The waiting screens — „Sprawdzanie logowania…”, „Potwierdzanie adresu…”, the warning with „Spróbuj ponownie” and the moment after a sign-in that succeeded — stand outside the card, with the header, for a signed-in player too."
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    assert.equal(waitingText(root), "Sprawdzanie logowania…");
    assert.equal(
      tagged(root, "footer").length,
      0,
      "no footer on a waiting screen",
    );
    assert.equal(
      byClass(root, "credits-section").length,
      0,
      "no credits on a waiting screen",
    );
    assert.deepEqual(partsShown(root), [true, true]);

    await held.answer("currentAccount", NO_SESSION);
    const card = byClass(root, "account-card-screen")[0];
    assert.ok(card, "the card stands");
    assert.equal(card.parentElement, root);
    assert.ok(shown(card));
    assert.deepEqual(partsShown(root), [false, false]);
    assert.equal(tagged(root, "h1").filter(shown).length, 1, "one name shows");

    await signIn(held, ACCOUNT);
    assert.equal(cardOf(root), undefined);
    assert.equal(card.parentElement, null);
    assert.equal(waitingText(root), "Sprawdzanie logowania…");
    assert.deepEqual(partsShown(root), [true, true]);
    assert.equal(tagged(root, "footer").length, 0, "no footer after sign-in");
    assert.equal(
      byClass(root, "credits-section").length,
      0,
      "no credits after sign-in",
    );

    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.deepEqual(partsShown(root), [true, true]);
    assert.equal(tagged(root, "footer").length, 0, "no footer over the game");
    assert.equal(
      byClass(root, "credits-section").length,
      0,
      "the game holds no folded section of credits: that stands on the login card alone",
    );
    assert.ok(
      tagged(root, "button").some(
        (button) => button.textContent === "Autorzy grafiki",
      ),
      "Siedziba holds the link that opens the credits in a window",
    );
    assert.equal(tagged(root, "details").length, 0, "no details element");
  });
});

// D-280. Catches the game's name left as a title of its own beside the bar, an item
// or „Konto” on a waiting screen, and a bar over the game that lacks its items or its menu.
test("the header holds the menu bar: the game's name alone on every waiting screen, the items and „Konto” over the game", async () => {
  // decision: D-277 "The menu bar marks the place the player is at"
  // decision: D-280 "The menu bar holds at its left the game's name, which stands alone on the waiting screens (D-262), and over the game the items Siedziba, Mapy, Programy and Wiedza, with no icons, and the menu „Konto” with the address and „Wyloguj”, and outside the screen of a manual map run that goes on, or that has ended and waits for „Restart” or „Zakończ”, it also holds „Wróć do przejścia · {mapa} · minuta {m}”, which leads to the screen of that map run, its minute being the map run's game minute as the clock in the header of that screen writes it"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    assertNameAloneOnBar(root, "the session check");
    await held.answer("currentAccount", NO_CONNECTION);
    assertNameAloneOnBar(root, "the warning with its retry");
    await press(buttonNamed(root, "Spróbuj ponownie"));
    await held.answer("currentAccount", ACCOUNT);
    assertNameAloneOnBar(root, "the wait for the saved game state");
    await held.answer("loadSavedGame", NO_SAVE);

    const header = pageParts(root)[0];
    const bars = byClass(root, "menu-bar");
    assert.equal(bars.length, 1, "one bar stands");
    assert.ok(header.contains(bars[0]), "the bar stands in the header");
    assert.equal(tagged(header, "h1").length, 0, "no title beside the bar");
    const items = byClass(bars[0], "menu-bar-item");
    assert.deepEqual(
      items.map((item) => [item.textContent, item.getAttribute("href")]),
      [
        ["Siedziba", "#/"],
        ["Mapy", "#/mapy"],
        ["Programy", "#/programy"],
        ["Wiedza", "#/wiedza"],
      ],
    );
    assert.deepEqual(
      items.map((item) => item.getAttribute("aria-current")),
      ["page", null, null, null],
      "the bar marks Siedziba",
    );
    assert.ok(accountButton(root), "„Konto” stands");
    assert.equal(menuIsOpen(root), false, "the menu stands closed");
  });
});

// D-96, D-225, D-262, D-381 (on what closes a card). Catches a card left
// standing over a waiting screen, or under it the page still hidden.
test("the card of a reset link stands alone at once, and each way out of it shows the page again", async () => {
  // decision: D-262 "Nothing stands on the screen of the login card but the card over the picture of D-272, not even the header."
  // decision: D-262 "The waiting screens — „Sprawdzanie logowania…”, „Potwierdzanie adresu…”, the warning with „Spróbuj ponownie” and the moment after a sign-in that succeeded — stand outside the card, with the header, for a signed-in player too."
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(RESET_LINK));
    assert.deepEqual(partsShown(root), [false, false]);
    assert.ok(shown(cardOf(root)));

    await press(buttonNamed(root, "Anuluj"));
    assert.equal(cardOf(root), undefined);
    assert.deepEqual(partsShown(root), [true, true]);
    assert.equal(waitingText(root), "Sprawdzanie logowania…");

    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.deepEqual(partsShown(root), [true, true]);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(RESET_LINK));
    const form = resetFormOf(root);
    await fillReset(form);
    await sendForm(form.form);
    await held.answer("setPassword", INVALID_LINK);
    assert.equal(cardOf(root), undefined);
    assert.equal(waitingText(root), "Sprawdzanie logowania…");
    assert.deepEqual(partsShown(root), [true, true]);
  });
});

// D-96, D-213, D-381. Catches a failed load of the kept state that leaves the card
// standing, its sentence and „Spróbuj ponownie” out of sight, since no waiting screen comes first.
test("an error of the code in the load of the kept state closes the card, so its warning and retry show", async () => {
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  // decision: D-262 "The waiting screens — „Sprawdzanie logowania…”, „Potwierdzanie adresu…”, the warning with „Spróbuj ponownie” and the moment after a sign-in that succeeded — stand outside the card, with the header, for a signed-in player too."
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await expiredPage(held);
    const fault = faultInLoad("the-quoted-value");
    try {
      await signIn(held, ACCOUNT);
    } finally {
      fault.end();
    }
    assert.equal(cardOf(root), undefined);
    assert.deepEqual(partsShown(root), [true, true]);
    assert.ok(shown(buttonNamed(root, "Spróbuj ponownie")));
  });
});

// D-211, D-381. Catches a sign-in with a kept state, the one that shows the game with no
// waiting screen before it, leaving the card over the game.
test("a sign-in that goes straight back to the kept game closes the card", async () => {
  // decision: D-211 "After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give"
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await expiredPage(held);
    await signIn(held, ACCOUNT);
    assert.equal(cardOf(root), undefined);
    assert.equal(gameShown(root), true);
    assert.deepEqual(partsShown(root), [true, true]);
  });
});

// D-381: focus() is called after a confirmed logout and after a password was set, and no other
// opening of the card moves focus. Catches a call of focus() added to `showForms` itself.
test("a card opened by the session check or by an expired save takes no focus", async () => {
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async () => {
    const held = heldClient();
    await signedOutPage(held);
    assert.equal(pageDocument().activeElement, pageDocument().body);
  });
  await onPage(async () => {
    const held = heldClient();
    await expiredPage(held);
    assert.equal(pageDocument().activeElement, pageDocument().body);
  });
});

// D-261: „Gra została zaktualizowana. Odśwież stronę.” stays when the visitor switches, and
// a sentence leaves at a change between the card and the game. Catches a warning in another role,
// a sentence lost at a press, and a pending sentence that also comes back above the game.
test("the page's sentence stays in the card through a press of the switch, in warning as an alert, and leaves when the game comes", async () => {
  // decision: D-260 "A change of state at the switch of the login card empties every field and removes every message of the card's forms and moves focus to the address field of the form it opened, as the button „Nie pamiętam hasła” does, and the page's one sentence (D-261) stays."
  // decision: D-261 "The one sentence of the page that D-97, D-156, D-160, D-211 and D-225 put above the account forms stands in the login card, above the switch, and above the form where no switch stands."
  // decision: D-261 "It stays while the card changes state and leaves only at a change between the card and the game."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await loggingOutPage(held);
    await held.answer("saveGame", { kind: "outdated" });
    await held.answer("logout", { ok: true, value: null });
    const [notice] = noticeOf(root);
    assert.equal(notice.textContent, OUTDATED);
    assert.equal(notice.getAttribute("role"), "alert");
    assert.equal(notice.classList.contains("warning"), true);

    await press(buttonNamed(root, "Załóż konto"));
    assert.deepEqual(noticeTexts(root), [OUTDATED]);
    assertAboveTheForm(root, noticeOf(root)[0]);

    await press(buttonNamed(root, "Zaloguj się"));
    await signIn(held, ACCOUNT);
    assert.deepEqual(noticeTexts(root), []);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.deepEqual(pageSentences(root), []);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(LINK));
    await held.answer("confirmEmail", CONFIRMED);
    await held.answer("currentAccount", NO_SESSION);
    assert.deepEqual(noticeTexts(root), ["Adres e-mail potwierdzony."]);
    await signIn(held, ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.deepEqual(pageSentences(root), []);
  });
});
