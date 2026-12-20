// The emailed links of the page: the confirmation from a link and the form for a password-reset
// link (D-96, D-156, D-160, D-224, D-225, D-259, D-261, D-381). These tests run the page's logic on
// jsdom through tests/view/page-document.mjs (D-264): they prove which elements it builds and what
// it does with the client's answers, never real events, focus or rendering, which the browser check
// covers (D-88).
import { assert, press, settle } from "./page-document.mjs";
import {
  ACCOUNT,
  assertAboveTheForm,
  assertInOrder,
  assertNameAloneOnBar,
  buttonNamed,
  byClass,
  CHANGED,
  childrenOf,
  CONFIRMED,
  fakeAddress,
  fillReset,
  forms,
  gameElementOf,
  gameShown,
  heldClient,
  INVALID_LINK,
  LINK,
  logoutOf,
  mainOf,
  NEW_PASSWORD,
  NO_CONNECTION,
  NO_SAVE,
  NO_SESSION,
  noticeOf,
  onPage,
  pageDocument,
  pageSentences,
  RESET_LINK,
  RESET_TOKEN,
  resetFormOf,
  sendForm,
  shown,
  shownSentences,
  startPage,
  TOKEN,
} from "./page-setup.mjs";
import { mock, test } from "node:test";

// --- the confirmation from the link ---------------------------------------------------------

test("with a token in the address the page confirms first, saying so, and checks the session only after the answer", async () => {
  // decision: D-156 "The game page the link opens sends the token to the account server in a request meeting D-104, also without a session, and shows „Potwierdzanie adresu…”"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = fakeAddress(LINK);
    await startPage(held, address);
    assert.deepEqual(
      held.calls.map(({ name, args }) => [name, ...args]),
      [["confirmEmail", TOKEN]],
    );
    const waiting = byClass(root, "session-check-text").find(shown);
    assert.equal(waiting.textContent, "Potwierdzanie adresu…");
    assert.equal(address.cleared, 0);

    await held.answer("confirmEmail", CONFIRMED);
    assert.equal(address.cleared, 1);
    assert.deepEqual(
      held.calls.map((entry) => entry.name),
      ["currentAccount"],
    );
    assert.equal(
      byClass(root, "session-check-text").find(shown).textContent,
      "Sprawdzanie logowania…",
    );
  });
});

test("the result stands as one sentence above the game for a signed-in player and leaves at the next change between forms and game", async () => {
  // decision: D-156 "The game page the link opens sends the token to the account server in a request meeting D-104, also without a session, and shows „Potwierdzanie adresu…” in `text-secondary`, then „Adres e-mail potwierdzony.” in `positive`, „Odnośnik jest nieważny albo wygasł.” in `warning`, or, when the request gets neither answer, the account client's sentence of its failure in `warning` with the token kept in the page's address for a reload, above the account forms for a signed-out player and above the game for a signed-in one"
  // decision: D-261 "It stays while the card changes state and leaves only at a change between the card and the game."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(LINK));
    await held.answer("confirmEmail", CONFIRMED);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    const [notice] = noticeOf(root);
    assert.equal(noticeOf(root).length, 1);
    assert.equal(notice.textContent, "Adres e-mail potwierdzony.");
    assert.equal(notice.classList.contains("positive"), true);
    const main = mainOf(root);
    assert.equal(shownSentences(main).indexOf(notice), 0);
    const game = gameElementOf(main);
    assertInOrder(main, [notice, game]);
    assert.equal(shown(game), true);
    assert.equal(gameShown(main), true);

    await press(await logoutOf(root));
    await settle();
    await held.answer("saveGame", { kind: "saved", revision: 1 });
    await held.answer("logout", CONFIRMED);
    assert.equal(noticeOf(root).length, 0);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
  });
});

// D-261: the sentence stands in the card, above the switch.
test("a refused link stands in warning above the form in the card for a player who is not signed in, and the fragment goes", async () => {
  // decision: D-156 "The game page the link opens sends the token to the account server in a request meeting D-104, also without a session, and shows „Potwierdzanie adresu…” in `text-secondary`, then „Adres e-mail potwierdzony.” in `positive`, „Odnośnik jest nieważny albo wygasł.” in `warning`, or, when the request gets neither answer, the account client's sentence of its failure in `warning` with the token kept in the page's address for a reload, above the account forms for a signed-out player and above the game for a signed-in one"
  // decision: D-160 "An emailed link of a blocked account, of an email confirmation or of a password-reset message, changes nothing and leaves the account as it is, and a player who opens such a confirmation link, or sends the form of such a password-reset link, sees „Odnośnik jest nieważny albo wygasł.” in `warning` above the account forms or above the game"
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-261 "The one sentence of the page that D-97, D-156, D-160, D-211 and D-225 put above the account forms stands in the login card, above the switch, and above the form where no switch stands."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = fakeAddress(LINK);
    await startPage(held, address);
    await held.answer("confirmEmail", INVALID_LINK);
    await held.answer("currentAccount", NO_SESSION);
    const [notice] = noticeOf(root);
    assert.equal(noticeOf(root).length, 1);
    assert.equal(notice.textContent, "Odnośnik jest nieważny albo wygasł.");
    assert.equal(notice.classList.contains("warning"), true);
    assertAboveTheForm(root, notice);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
    assert.equal(address.cleared, 1);
  });
});

test("a lost connection on the confirmation keeps the fragment and shows the client message in warning above the screen", async () => {
  // decision: D-156 "The game page the link opens sends the token to the account server in a request meeting D-104, also without a session, and shows „Potwierdzanie adresu…” in `text-secondary`, then „Adres e-mail potwierdzony.” in `positive`, „Odnośnik jest nieważny albo wygasł.” in `warning`, or, when the request gets neither answer, the account client's sentence of its failure in `warning` with the token kept in the page's address for a reload"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = fakeAddress(LINK);
    await startPage(held, address);
    await held.answer("confirmEmail", NO_CONNECTION);
    await held.answer("currentAccount", NO_SESSION);
    const [notice] = noticeOf(root);
    assert.equal(notice.textContent, NO_CONNECTION.failure.message);
    assert.equal(notice.classList.contains("warning"), true);
    assert.equal(address.cleared, 0);
    assert.equal(address.hash(), LINK);
  });
});

test("an address without a token asks only for the session and shows no notice", async () => {
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress("#other"));
    assert.deepEqual(
      held.calls.map((entry) => entry.name),
      ["currentAccount"],
    );
    await held.answer("currentAccount", NO_SESSION);
    assert.equal(noticeOf(root).length, 0);
  });
});

test("the sentence of a confirmation waits through a failed session check and shows once it passes", async () => {
  // decision: D-156 "The game page the link opens sends the token to the account server in a request meeting D-104, also without a session, and shows „Potwierdzanie adresu…” in `text-secondary`, then „Adres e-mail potwierdzony.” in `positive`, „Odnośnik jest nieważny albo wygasł.” in `warning`, or, when the request gets neither answer, the account client's sentence of its failure in `warning` with the token kept in the page's address for a reload, above the account forms for a signed-out player and above the game for a signed-in one"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(LINK));
    await held.answer("confirmEmail", CONFIRMED);
    await held.answer("currentAccount", NO_CONNECTION);
    assert.equal(noticeOf(root).length, 0);
    await press(buttonNamed(root, "Spróbuj ponownie"));
    await settle();
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(noticeOf(root).length, 1);
    assert.equal(
      held.calls.some((entry) => entry.name === "confirmEmail"),
      false,
    );
  });
});

// --- the form for a password-reset link ---------------------------------------------------------

/**
 * An address that, at the moment its fragment is cleared, notes whether the reset form still
 * stands alone in the page: the fragment must go before the page moves on.
 */
function resetAddress(root) {
  const address = fakeAddress(RESET_LINK);
  const clear = address.clearFragment;
  address.formAtClear = [];
  address.clearFragment = () => {
    const standing = Object.keys(forms(root));
    address.formAtClear.push(
      standing.length === 1 && standing[0] === "Ustaw nowe hasło",
    );
    clear();
  };
  return address;
}

test("with a reset token in the address the page shows the form at once, asking nothing, building no game and saving nothing", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-224 "The game page reads the token from the fragment of its address and sends it only with the form „Ustaw nowe hasło”, in a request meeting D-104."
  // decision: D-225 "The form „Ustaw nowe hasło” holds the fields „Nowe hasło” and „Powtórz hasło” and the buttons „Ustaw hasło” and „Anuluj”, which removes the fragment of the address and opens Siedziba for a signed-in player and the account forms for a signed-out one, and the page shows it without asking the server about the link, so a player learns that a link does not work only after sending the form."
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const address = fakeAddress(RESET_LINK);
    await startPage(held, address);
    // Whoever is signed in in this browser, the page has asked nothing to know it.
    assert.deepEqual(held.calls, []);
    assert.deepEqual(Object.keys(forms(root)), ["Ustaw nowe hasło"]);
    const form = resetFormOf(root);
    assert.deepEqual(
      form.labels.map((label) => label.textContent),
      ["Nowe hasło", "Powtórz hasło"],
    );
    assert.deepEqual(
      form.inputs.map((input) => [
        input.type,
        input.getAttribute("autocomplete"),
      ]),
      [
        ["password", "new-password"],
        ["password", "new-password"],
      ],
    );
    assert.equal(form.button.textContent, "Ustaw hasło");
    assert.equal(form.button.type, "submit");
    assert.ok(buttonNamed(root, "Anuluj"), "the button „Anuluj” stands");
    assert.equal(shown(form.warning), false);
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0);
    assert.equal(
      byClass(root, "session-check").some(shown),
      false,
      "no session check is shown",
    );
    assertNameAloneOnBar(root, "no game stands");
    assert.equal(address.cleared, 0);
    assert.equal(address.hash(), RESET_LINK);
    // Time passing sends nothing either: no timer of a game or a saver exists.
    mock.timers.tick(10 * 60_000);
    await settle();
    assert.deepEqual(held.calls, []);
  });
});

// The card is given its token; only the page reads it from the address fragment.
test("the form of a reset link sends the token the page read from the address with both passwords", async () => {
  // decision: D-224 "The game page reads the token from the fragment of its address and sends it only with the form „Ustaw nowe hasło”, in a request meeting D-104."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(RESET_LINK));
    const form = resetFormOf(root);
    await fillReset(form);
    await sendForm(form.form);
    assert.deepEqual(
      held.calls.map(({ name, args }) => [name, ...args]),
      [["setPassword", RESET_TOKEN, NEW_PASSWORD, NEW_PASSWORD]],
    );
  });
});

// D-261, D-381: the card of the link closes and one new card opens on „Zaloguj się” with the sentence in
// it, above its switch.
test("a change clears the fragment first, then shows a new card with the sentence in positive above its form, asks about no session and focuses the address field", async () => {
  // decision: D-138 "The account server keeps the session record in SQLite, checks it on authenticated requests and can invalidate it on logout, on account blocking or at a password reset, which deletes every session of the account in the same operation as the change of password and signs nobody in, so the player signs in with the new password on the form"
  // decision: D-225 "After the password is set, „Hasło zmienione. Zaloguj się nowym hasłem.” stands in `positive` above the account forms and the fragment is gone; after a refusal of the link, whatever its reason, the fragment is gone and the page runs its session check and puts „Odnośnik jest nieważny albo wygasł.” in `warning` above what that leads to, the account forms or the game."
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-261 "The one sentence of the page that D-97, D-156, D-160, D-211 and D-225 put above the account forms stands in the login card, above the switch, and above the form where no switch stands."
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const address = resetAddress(root);
    await startPage(held, address);
    const form = resetFormOf(root);
    await fillReset(form);
    await sendForm(form.form);
    await held.answer("setPassword", CHANGED);

    assert.deepEqual(address.formAtClear, [true]);
    assert.equal(address.cleared, 1);
    assert.equal(address.hash(), "");
    assert.deepEqual(held.calls, []);
    assert.equal(byClass(root, "account-card").length, 1, "one card stands");
    const shownForms = forms(root);
    assert.deepEqual(Object.keys(shownForms), ["Zaloguj się"]);
    assert.deepEqual(pageSentences(root), [
      ["Hasło zmienione. Zaloguj się nowym hasłem.", "positive"],
    ]);
    const [notice] = noticeOf(root);
    assertAboveTheForm(root, notice);
    assert.equal(
      pageDocument().activeElement,
      shownForms["Zaloguj się"].inputs[0],
    );
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0);
  });
});

// D-261: where the check leads to the forms, the sentence stands in the card.
test("a refused link, whatever its reason, clears the fragment first and then checks the session: the card or the game with the sentence in warning above the form or the game", async () => {
  // decision: D-160 "An emailed link of a blocked account, of an email confirmation or of a password-reset message, changes nothing and leaves the account as it is, and a player who opens such a confirmation link, or sends the form of such a password-reset link, sees „Odnośnik jest nieważny albo wygasł.” in `warning` above the account forms or above the game"
  // decision: D-225 "After the password is set, „Hasło zmienione. Zaloguj się nowym hasłem.” stands in `positive` above the account forms and the fragment is gone; after a refusal of the link, whatever its reason, the fragment is gone and the page runs its session check and puts „Odnośnik jest nieważny albo wygasł.” in `warning` above what that leads to, the account forms or the game."
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-261 "The one sentence of the page that D-97, D-156, D-160, D-211 and D-225 put above the account forms stands in the login card, above the switch, and above the form where no switch stands."
  const reasons = {
    "an unknown or spent link": "Odnośnik jest nieważny albo wygasł.",
    "a link of a blocked account": "Konto jest zablokowane.",
  };
  for (const [name, message] of Object.entries(reasons)) {
    const refused = {
      ok: false,
      failure: { kind: "refused", status: 400, code: "invalid-link", message },
    };
    await onPage(async ({ root }) => {
      const held = heldClient();
      const address = resetAddress(root);
      await startPage(held, address);
      const form = resetFormOf(root);
      await fillReset(form);
      await sendForm(form.form);
      await held.answer("setPassword", refused);
      assert.deepEqual(address.formAtClear, [true], name);
      assert.equal(address.hash(), "", name);
      assert.deepEqual(
        held.calls.map((entry) => entry.name),
        ["currentAccount"],
        name,
      );
      await held.answer("currentAccount", NO_SESSION);
      assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
      assert.deepEqual(
        pageSentences(root),
        [["Odnośnik jest nieważny albo wygasł.", "warning"]],
        name,
      );
      const [notice] = noticeOf(root);
      assertAboveTheForm(root, notice);
    });
    await onPage(async ({ root }) => {
      const held = heldClient();
      await startPage(held, fakeAddress(RESET_LINK));
      const form = resetFormOf(root);
      await fillReset(form);
      await sendForm(form.form);
      await held.answer("setPassword", refused);
      await held.answer("currentAccount", ACCOUNT);
      await held.answer("loadSavedGame", NO_SAVE);
      assert.equal(gameShown(root), true, name);
      assert.deepEqual(
        pageSentences(root),
        [["Odnośnik jest nieważny albo wygasł.", "warning"]],
        name,
      );
      const [notice] = noticeOf(root);
      assert.equal(childrenOf(notice.parentElement).indexOf(notice), 0, name);
    });
  }
});

test("„Anuluj” clears the fragment first and opens the page as usual with the session check and no sentence", async () => {
  // decision: D-225 "The form „Ustaw nowe hasło” holds the fields „Nowe hasło” and „Powtórz hasło” and the buttons „Ustaw hasło” and „Anuluj”, which removes the fragment of the address and opens Siedziba for a signed-in player and the account forms for a signed-out one, and the page shows it without asking the server about the link, so a player learns that a link does not work only after sending the form."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const address = resetAddress(root);
    await startPage(held, address);
    await press(buttonNamed(root, "Anuluj"));
    assert.deepEqual(address.formAtClear, [true]);
    assert.equal(address.hash(), "");
    assert.deepEqual(
      held.calls.map((entry) => entry.name),
      ["currentAccount"],
    );
    await held.answer("currentAccount", NO_SESSION);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
    assert.deepEqual(pageSentences(root), []);
  });
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held, fakeAddress(RESET_LINK));
    await press(buttonNamed(root, "Anuluj"));
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.deepEqual(pageSentences(root), []);
  });
});
