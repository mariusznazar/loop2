// The page's session check, its forms, the form „Nie pamiętam hasła”, logout and the sentence of an
// unconfirmed address in the menu „Konto” (D-96, D-97, D-157, D-222, D-259, D-381). These tests run
// the page's logic on jsdom through tests/view/page-document.mjs (D-264): they prove which elements
// it builds and what it does with the client's answers, never real events, focus or rendering, which
// the browser check covers (D-88).
import { assert, press, settle } from "./page-document.mjs";
import {
  ACCOUNT,
  accountButton,
  ADDRESS_SENTENCE,
  all,
  assertInOrder,
  assertNameAloneOnBar,
  buttonNamed,
  byClass,
  childrenOf,
  fillIn,
  forms,
  GAME_INTERVALS,
  gameShown,
  heldClient,
  inputsIn,
  logoutOf,
  menuIsOpen,
  menuSentences,
  NO_CONNECTION,
  NO_SAVE,
  NO_SESSION,
  onPage,
  openMenu,
  pageDocument,
  registerPage,
  sendForm,
  shown,
  shownAlerts,
  signedOutPage,
  signIn,
  startPage,
  tagged,
  UNCONFIRMED_ACCOUNT,
} from "./page-setup.mjs";
import { test } from "node:test";
import { ABOUT } from "../../dist/browser/sim/data/about.js";
import {
  addressProblem,
  passwordProblems,
  registrationProblems,
} from "../../dist/browser/view/account-rules.js";

// --- the session check ----------------------------------------------------------------------

test("until the server names an account the page has neither the game nor a running clock", async () => {
  // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”"
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    await startPage(held);
    assert.deepEqual(
      held.calls.map((entry) => entry.name),
      ["currentAccount"],
    );
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0);
    assert.deepEqual(forms(root), {});
    // D-97: „Wyloguj” stands in the menu „Konto”, so before the game the bar's name alone stands,
    // with no „Konto” to hold it.
    assertNameAloneOnBar(root, "while the page asks");

    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.equal(intervals.size, GAME_INTERVALS);
    const header = childrenOf(root).find(
      (child) => child.localName === "header",
    );
    assert.ok(shown(accountButton(header)), "„Konto” stands in the header");
    assert.equal(
      buttonNamed(header, "Wyloguj"),
      undefined,
      "the closed menu holds no „Wyloguj”",
    );
    assert.ok(
      shown(await logoutOf(root)),
      "„Wyloguj” stands in the open menu „Konto”",
    );
  });
});

// D-259: one form at a time, the card opening on „Zaloguj się” with „Załóż konto” behind the switch.
test("an answer of no session shows the card on „Zaloguj się”, and the switch „Załóż konto”, each with visible labels, and no game", async () => {
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  await onPage(async ({ root, intervals }) => {
    const shownForms = await signedOutPage(heldClient());
    assert.deepEqual(Object.keys(shownForms), ["Zaloguj się"]);
    const login = shownForms["Zaloguj się"];
    assert.deepEqual(
      login.inputs.map((input) => input.type),
      ["text", "password"],
    );
    assert.deepEqual(
      login.labels.map((label) => label.htmlFor),
      login.inputs.map((input) => input.id),
    );
    await press(buttonNamed(root, "Załóż konto"));
    const afterSwitch = forms(root);
    assert.deepEqual(Object.keys(afterSwitch), ["Załóż konto"]);
    const register = afterSwitch["Załóż konto"];
    assert.deepEqual(
      register.inputs.map((input) => input.type),
      ["text", "password", "password"],
    );
    assert.deepEqual(
      register.labels.map((label) => label.htmlFor),
      register.inputs.map((input) => input.id),
    );
    assert.equal(gameShown(root), false);
    assert.equal(intervals.size, 0);
    assertNameAloneOnBar(root, "no game stands");
  });
});

test("an answer that names no account and is not a refusal of the session shows one warning with retry, neither forms nor game", async () => {
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  const answers = {
    "no connection": NO_CONNECTION,
    "a server error": {
      ok: false,
      failure: {
        kind: "refused",
        status: 500,
        code: null,
        message: "Serwer nie mógł.",
      },
    },
    "a transport refusal": {
      ok: false,
      failure: {
        kind: "refused",
        status: 400,
        code: null,
        message: "Serwer nie mógł.",
      },
    },
    "an unexpected answer": {
      ok: false,
      failure: { kind: "unexpected", status: 200, message: "Serwer nie mógł." },
    },
  };
  for (const [name, answer] of Object.entries(answers)) {
    await onPage(async ({ root, intervals }) => {
      const held = heldClient();
      await startPage(held);
      await held.answer("currentAccount", answer);
      const alerts = shownAlerts(root);
      assert.deepEqual(
        alerts.map((alert) => alert.textContent),
        [answer.failure.message],
        name,
      );
      assert.deepEqual(forms(root), {}, name);
      assert.equal(gameShown(root), false, name);
      assert.equal(intervals.size, 0, name);

      const retry = buttonNamed(root, "Spróbuj ponownie");
      assert.ok(retry && shown(retry), `${name}: a retry button is shown`);
      await press(retry);
      await settle();
      assert.equal(
        held.calls.filter((entry) => entry.name === "currentAccount").length,
        1,
        name,
      );
      await held.answer("currentAccount", ACCOUNT);
      await held.answer("loadSavedGame", NO_SAVE);
      assert.equal(gameShown(root), true, name);
    });
  }
});

// Catches a „Spróbuj ponownie” that is drawn again as a new element between the refusal and the
// retry or back (the page then holds a button that is gone), and one that is left without focus at
// a refusal, the first or one after a retry (the button lost focus while it waited disabled).
test("„Spróbuj ponownie” is one button through a refusal, a retry and a next refusal, waiting as „Sprawdzanie…”, and takes the focus at each refusal", async () => {
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`"
  // decision: D-262 "At each entry into the warning with „Spróbuj ponownie”, the first and one after a retry, focus moves to that button."
  // decision: D-262 "The button is one element through the refusal, the retry, in which it reads „Sprawdzanie…” and is disabled, and the next refusal."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    const session = byClass(root, "session-check")[0];
    assert.equal(
      tagged(session, "button").length,
      0,
      "precondition: no button while the page asks",
    );

    await held.answer("currentAccount", NO_CONNECTION);
    assert.equal(
      tagged(session, "button").length,
      1,
      "one button at the first refusal",
    );
    const retry = tagged(session, "button")[0];
    assert.equal(retry.textContent, "Spróbuj ponownie");
    assert.equal(retry.disabled, false);
    assert.equal(
      pageDocument().activeElement,
      retry,
      "focus at the first refusal",
    );

    await press(retry);
    assert.equal(tagged(session, "button").length, 1, "one button retries");
    assert.equal(
      tagged(session, "button")[0],
      retry,
      "the same button while it retries",
    );
    assert.equal(retry.textContent, "Sprawdzanie…");
    assert.equal(retry.disabled, true);

    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_CONNECTION);
    assert.equal(tagged(session, "button").length, 1, "one button refused");
    assert.equal(
      tagged(session, "button")[0],
      retry,
      "the same button at the refusal after the retry",
    );
    assert.equal(retry.textContent, "Spróbuj ponownie");
    assert.equal(retry.disabled, false);
    assert.equal(
      pageDocument().activeElement,
      retry,
      "focus back on it at the refusal after the retry",
    );
  });
});

// --- the forms ------------------------------------------------------------------------------

// D-381: no state outlives the card, so a typed password leaves with it; the next card opens with empty
// fields.
test("a created account enters the game at once, and the page keeps no password", async () => {
  // decision: D-202 "Anyone can create a player account and start playing without approval"
  // decision: D-381 "The page opens the login card as an object it creates, focuses and closes: an element that holds the whole card from the moment the card is created, a call that moves focus to the first field of the form the card stands on, and a call that closes the card and takes the element out of the page with whatever it holds; every opening is a new card, so nothing typed, a password included, outlives the card and an answer awaited by a closed card changes nothing."
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const register = await registerPage(held);
    await fillIn(
      root,
      " Ala@Example.com ",
      "dwanaście znaków",
      "dwanaście znaków",
    );
    await sendForm(register.form);
    assert.deepEqual(held.calls[0].args, [
      " Ala@Example.com ",
      "dwanaście znaków",
      "dwanaście znaków",
    ]);
    await held.answer("register", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(gameShown(root), true);
    assert.equal(intervals.size, GAME_INTERVALS);
    assert.deepEqual(forms(root), {});
    assert.equal(
      inputsIn(root).some((input) => input.type === "password"),
      false,
    );

    await press(await logoutOf(root));
    await settle();
    await held.answer("saveGame", { kind: "saved", revision: 1 });
    await held.answer("logout", { ok: true, value: null });
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["", ""],
    );
  });
});

// The card hands nothing on after a refusal; only the page can show that it builds no game then.
test("a login the server refuses leaves the page on the card with no game", async () => {
  // decision: D-96 "The browser constructs the game only after the server confirms the session and then answers with the account's saved game state or that it has none, and an unavailable or uncertain answer to either request shows a warning and retry rather than an anonymous game or a new one, as does a load that meets an error of the code (D-213), which discards nothing, with „Nie udało się wczytać gry."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { "Zaloguj się": login } = await signedOutPage(held);
    await fillIn(root, "ala@example.com", "dwanaście znaków");
    await sendForm(login.form);
    await held.answer("login", {
      ok: false,
      failure: {
        kind: "refused",
        status: 401,
        code: "invalid-credentials",
        message: "Nieprawidłowy adres e-mail lub hasło.",
      },
    });
    assert.equal(gameShown(root), false);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
  });
});

test("registration problems follow the server's rules, counting a password in code points", () => {
  // decision: D-98 "Registration's repeated password and the repeated new password of a password reset equal the password exactly, a new password keeps to these rules with registration's sentences and is never compared with the account's old password, and browser validation uses the same code-point interpretation"
  // decision: D-99 "It imposes no dot, DNS or ASCII restriction"
  const twelve = "a".repeat(12);
  // Each of these emoji is one code point and two UTF-16 units.
  const emoji = (count) => "😀".repeat(count);
  const cases = [
    ["a valid registration", "ala@example.com", twelve, twelve, []],
    [
      "spaces and capitals around a valid address",
      "  Ala@X.pl ",
      twelve,
      twelve,
      [],
    ],
    ["an address of any characters on both sides", "ą ę@ł", twelve, twelve, []],
    ["no „@”", "ala.example.com", twelve, twelve, ["email"]],
    ["two „@”", "a@b@c", twelve, twelve, ["email"]],
    ["nothing before „@”", "@example.com", twelve, twelve, ["email"]],
    ["nothing after „@”", "ala@ ", twelve, twelve, ["email"]],
    ["11 characters", "a@b", "a".repeat(11), "a".repeat(11), ["password"]],
    ["12 emoji, 24 UTF-16 units", "a@b", emoji(12), emoji(12), []],
    ["11 emoji, 22 UTF-16 units", "a@b", emoji(11), emoji(11), ["password"]],
    ["128 emoji, 256 UTF-16 units", "a@b", emoji(128), emoji(128), []],
    ["129 characters", "a@b", "a".repeat(129), "a".repeat(129), ["password"]],
    ["spaces kept as typed", "a@b", "           x", "           x", []],
    [
      "a repetition differing in a trailing space",
      "a@b",
      twelve,
      `${twelve} `,
      ["confirmation"],
    ],
    [
      "everything wrong at once",
      "ala",
      "krótkie",
      "inne",
      ["email", "password", "confirmation"],
    ],
  ];
  for (const [name, email, password, confirmation, expected] of cases) {
    const problems = registrationProblems(email, password, confirmation);
    assert.deepEqual(Object.keys(problems).sort(), [...expected].sort(), name);
    for (const field of expected)
      assert.ok(problems[field], `${name}: ${field} has a message`);
  }
});

// --- the form „Nie pamiętam hasła” (D-96, D-222) ---------------------------------------------

/** Whether the form shows a sentence of the reset under it. */
const noteShown = (form) => form.note !== undefined && shown(form.note);

/** The signed-out page with the request form opened by its button. */
async function requestPage(held) {
  await signedOutPage(held);
  await press(buttonNamed(pageDocument().body, "Nie pamiętam hasła"));
  return forms(pageDocument().body)["Nie pamiętam hasła"];
}

// D-96: the button puts the form in the card, in place of the one form that stands.
test("the button under „Zaloguj się” puts in its place one form with an empty address, „Wyślij odnośnik” and „Wróć do logowania”", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-260 "A change of state at the switch of the login card empties every field and removes every message of the card's forms and moves focus to the address field of the form it opened, as the button „Nie pamiętam hasła” does, and the page's one sentence (D-261) stays."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const before = await signedOutPage(held);
    assert.deepEqual(Object.keys(before), ["Zaloguj się"]);
    const opener = buttonNamed(root, "Nie pamiętam hasła");
    assert.ok(opener, "the button stands under „Zaloguj się”");
    assert.ok(before["Zaloguj się"].form.parentElement.contains(opener));
    assert.equal(before["Zaloguj się"].form.contains(opener), false);
    // What was typed in the form must not come back in the new state.
    await fillIn(root, "ala@example.com", "dwanaście znaków");

    await press(opener);
    const after = forms(root);
    assert.deepEqual(Object.keys(after), ["Nie pamiętam hasła"]);
    const request = after["Nie pamiętam hasła"];
    assert.equal(request.inputs.length, 1);
    assert.equal(request.inputs[0].value, "");
    assert.deepEqual(
      request.labels.map((label) => label.textContent),
      ["Adres e-mail"],
    );
    assert.equal(request.button.textContent, "Wyślij odnośnik");
    assert.ok(buttonNamed(root, "Wróć do logowania"));
    assert.equal(shown(request.warning), false);
    assert.equal(noteShown(request), false);
    assert.equal(pageDocument().activeElement, request.inputs[0]);
    assert.equal(held.calls.length, 0, "no request was made by the opening");
  });
});

// D-381: one form stands, so the button locks with it.
test("while a login waits, the button „Nie pamiętam hasła” is locked with the form and opens nothing", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { "Zaloguj się": login } = await signedOutPage(held);
    await fillIn(root, "ala@example.com", "dwanaście znaków");
    await sendForm(login.form);
    const opener = buttonNamed(root, "Nie pamiętam hasła");
    assert.equal(opener.disabled, true);
    await press(opener);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);

    await held.answer("login", NO_CONNECTION);
    assert.equal(opener.disabled, false);
  });
});

test("an address not written as name@domain gets its sentence under the field, nothing is sent and the field takes focus", async () => {
  // decision: D-222 "An address not so written gets „Podaj adres e-mail w postaci nazwa@domena.” under the field and nothing is sent: the form holds that condition"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const request = await requestPage(held);
    const [email] = request.inputs;
    await fillIn(root, "ala.example.com");
    request.button.focus();
    await sendForm(request.form);

    assert.equal(held.calls.length, 0);
    assert.equal(email.getAttribute("aria-invalid"), "true");
    const message = all(request.form).find(
      (element) =>
        element.classList.contains("input-field-message") && shown(element),
    );
    assert.equal(message.textContent, ADDRESS_SENTENCE);
    assert.equal(email.value, "ala.example.com");
    assert.equal(request.button.disabled, false);
    assert.equal(pageDocument().activeElement, email);
    assert.equal(noteShown(request), false);
  });
});

test("the address rule and the password rules each give registration's result alone", () => {
  // decision: D-98 "Registration's repeated password and the repeated new password of a password reset equal the password exactly, a new password keeps to these rules with registration's sentences"
  const twelve = "a".repeat(12);
  assert.equal(addressProblem(" ala@example.com "), null);
  assert.equal(addressProblem("ala"), ADDRESS_SENTENCE);
  assert.equal(addressProblem("a@b@c"), ADDRESS_SENTENCE);
  assert.equal(addressProblem("@b"), ADDRESS_SENTENCE);
  assert.equal(addressProblem("a@ "), ADDRESS_SENTENCE);
  assert.deepEqual(passwordProblems(twelve, twelve), {});
  assert.deepEqual(Object.keys(passwordProblems("krótkie", "krótkie")), [
    "password",
  ]);
  assert.deepEqual(Object.keys(passwordProblems(twelve, `${twelve} `)), [
    "confirmation",
  ]);
  assert.deepEqual(registrationProblems("ala", "krótkie", "inne"), {
    email: ADDRESS_SENTENCE,
    ...passwordProblems("krótkie", "inne"),
  });
});

// --- logout ---------------------------------------------------------------------------------

/** The page signed in; returns the button „Wyloguj”, which stands in the menu „Konto”, opened first. */
async function signedInPage(held) {
  await startPage(held);
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", NO_SAVE);
  return logoutOf(pageDocument().body);
}

// The page calls focus() on the card here (D-381).
test("a confirmed logout or an expired session removes the game and its clock and brings back the card, with focus in its first field", async () => {
  // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”, first saves the current game state on the server"
  // decision: D-97 "A confirmed logout returns to the account forms and hides the game, while a failed server operation keeps the game with a warning instead of claiming that logout succeeded; logout disposes the mounted game's timers"
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  // decision: D-259 "The login card opens on „Zaloguj się”."
  for (const [name, answer] of Object.entries({
    "a confirmed logout": { ok: true, value: null },
    "an expired session": NO_SESSION,
  })) {
    await onPage(async ({ root, intervals }) => {
      const held = heldClient();
      const logout = await signedInPage(held);
      logout.focus();
      await press(logout);
      assert.equal(logout.disabled, true, name);
      assert.equal(logout.getAttribute("aria-busy"), "true", name);
      assert.equal(menuIsOpen(root), true, `${name}: the menu stays open`);
      assert.equal(
        gameShown(root),
        true,
        `${name}: the game stays while the server answers`,
      );
      // Logout saves the game state first (D-97).
      await held.answer("saveGame", { kind: "saved", revision: 1 });
      await held.answer("logout", answer);
      assert.equal(gameShown(root), false, name);
      assert.equal(intervals.size, 0, name);
      const shownForms = forms(root);
      assert.deepEqual(Object.keys(shownForms), ["Zaloguj się"], name);
      assert.equal(
        pageDocument().activeElement,
        shownForms["Zaloguj się"].inputs[0],
        name,
      );
      assert.ok(!shown(logout), name);
      assertNameAloneOnBar(root, name);
    });
  }
});

// D-97 and D-285: the one warning stands as the sentence of the menu „Konto”, which stays open.
test("a logout whose outcome is uncertain keeps the game with its sentence in the open menu „Konto”, and „Wyloguj” stays usable", async () => {
  // decision: D-97 "A confirmed logout returns to the account forms and hides the game, while a failed server operation keeps the game with a warning instead of claiming that logout succeeded"
  // decision: D-285 "It stays open while „Wyloguj” or „Wyślij ponownie” waits for the server, and after the answer until the player closes it, so the sentence of the outcome can be read"
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const logout = await signedInPage(held);
    logout.focus();
    await press(logout);
    await held.answer("saveGame", { kind: "saved", revision: 1 });
    await held.answer("logout", NO_CONNECTION);
    assert.equal(gameShown(root), true);
    assert.equal(intervals.size, GAME_INTERVALS);
    assert.equal(menuIsOpen(root), true, "the menu stays open");
    assert.deepEqual(menuSentences(root), [NO_CONNECTION.failure.message]);
    assert.equal(
      byClass(root, "account-menu-sentence")[0].classList.contains("warning"),
      true,
    );
    assert.deepEqual(shownAlerts(root), [], "the header holds no alert");
    assert.equal(logout.disabled, false);
    assert.ok(shown(logout));
    assert.equal(pageDocument().activeElement, logout);
    assert.deepEqual(forms(root), {});

    // A new request clears the sentence while it waits, and the page logs out when it ends.
    await press(logout);
    assert.deepEqual(menuSentences(root), []);
    await held.answer("saveGame", { kind: "saved", revision: 2 });
    await held.answer("logout", { ok: true, value: null });
    assert.equal(gameShown(root), false);
    assert.deepEqual(Object.keys(forms(root)), ["Zaloguj się"]);
  });
});

test("signing in and out again and again keeps at most one clock running", async () => {
  // decision: D-97 "A confirmed logout returns to the account forms and hides the game, while a failed server operation keeps the game with a warning instead of claiming that logout succeeded; logout disposes the mounted game's timers"
  await onPage(async ({ root, intervals }) => {
    const held = heldClient();
    const logout = await signedInPage(held);
    for (let round = 0; round < 3; round += 1) {
      assert.equal(intervals.size, GAME_INTERVALS);
      // Each sign-in builds the bar's menu anew, closed, so the button is looked up again.
      await press(round === 0 ? logout : await logoutOf(root));
      await held.answer("saveGame", { kind: "saved", revision: round + 1 });
      await held.answer("logout", { ok: true, value: null });
      assert.equal(intervals.size, 0);
      await signIn(held, ACCOUNT);
      await held.answer("loadSavedGame", NO_SAVE);
    }
    assert.equal(intervals.size, GAME_INTERVALS);
    // The game holds several screens (D-280), so one game is one element of the game.
    assert.equal(byClass(root, "game-view").length, 1);
  });
});

// --- the sentence of an unconfirmed address, in the menu „Konto” ---------------------------
// D-157: the sentence with „Wyślij ponownie” stands in the menu „Konto”, closed until the player
// opens it.

/** The sentence and the button of an unconfirmed address in the opened menu, or null where none stand. */
async function unconfirmedPart(root) {
  await openMenu(root);
  const part = byClass(root, "account-menu-unconfirmed")[0];
  if (!part) return null;
  const [sentence, button] = part.children;
  return { block: part.parentElement, sentence, button };
}

/** What the closed bar holds: the name, the three items and „Konto”, with no mark of the address. */
const barText = (root) => byClass(root, "menu-bar")[0].textContent;

test("a reload or sign-in with an unconfirmed address shows the sentence and Wyślij ponownie in the open menu „Konto”, before Wyloguj, and leaves them at logout", async () => {
  // decision: D-157 "A signed-in player whose email address is unconfirmed sees in the menu „Konto” „Adres e-mail niepotwierdzony.” in `text-secondary` and the shared button „Wyślij ponownie”, both gone once the address is confirmed."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", UNCONFIRMED_ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    // The closed menu shows nothing of the address, and no row of it stands in the header.
    assert.equal(barText(root), `${ABOUT.name}SiedzibaMapyProgramyWiedzaKonto`);
    assert.deepEqual(menuSentences(root), []);
    assert.equal(buttonNamed(root, "Wyślij ponownie"), undefined);
    assert.equal(byClass(root, "email-status").length, 0);

    const { block, sentence, button } = await unconfirmedPart(root);
    assert.equal(sentence.textContent, "Adres e-mail niepotwierdzony.");
    assert.equal(sentence.classList.contains("warning"), false);
    assert.equal(button.textContent, "Wyślij ponownie");
    const logout = buttonNamed(root, "Wyloguj");
    assert.equal(
      byClass(block, "account-menu-address")[0].textContent,
      "ala@example.com",
    );
    assertInOrder(block, [sentence, button, logout]);

    await press(logout);
    await held.answer("saveGame", { kind: "saved", revision: 1 });
    await held.answer("logout", { ok: true, value: null });
    assert.equal(byClass(root, "account-menu-unconfirmed").length, 0);
    assert.deepEqual(menuSentences(root), []);

    // Signing in again with the same account brings a menu of its own back: closed, one sentence.
    await signIn(held, UNCONFIRMED_ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(byClass(root, "account-menu").length, 1);
    assert.equal(menuIsOpen(root), false);
    assert.deepEqual(menuSentences(root), []);
    assert.equal(
      (await unconfirmedPart(root)).sentence.textContent,
      "Adres e-mail niepotwierdzony.",
    );
    assert.equal(byClass(root, "account-menu-unconfirmed").length, 1);
  });
});

test("a confirmed address shows no sentence and no Wyślij ponownie in the open menu, which holds the address and Wyloguj", async () => {
  // decision: D-157 "A signed-in player whose email address is unconfirmed sees in the menu „Konto” „Adres e-mail niepotwierdzony.” in `text-secondary` and the shared button „Wyślij ponownie”, both gone once the address is confirmed."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    assert.equal(await unconfirmedPart(root), null);
    assert.equal(buttonNamed(root, "Wyślij ponownie"), undefined);
    assert.deepEqual(menuSentences(root), []);
    assert.equal(
      byClass(root, "account-menu-address")[0].textContent,
      "ala@example.com",
    );
    assert.ok(buttonNamed(root, "Wyloguj"));
  });
});

test("a created account starts the sentence of its menu with the outcome of its first message, and the closed bar shows no mark of it", async () => {
  // decision: D-105 "Above either limit no message is sent and the player is told to try later, by the sentence of D-157 for a confirmation message"
  // decision: D-157 "Right after registration and after each sending asked for, the sentence in that place gives the outcome of the sending: „Wysłaliśmy odnośnik potwierdzający na <adres>.” in `text-secondary` when the message was sent, „Za dużo wiadomości. Spróbuj ponownie za godzinę.” above a limit of D-105, „Nie udało się wysłać wiadomości. Spróbuj ponownie później.” when the sending failed and the account client's sentence of its failure when the request for a message fails for another reason than an address already confirmed, the last three in `warning`, each beside „Wyślij ponownie”."
  const outcomes = {
    sent: "Wysłaliśmy odnośnik potwierdzający na ala@example.com.",
    limited: "Za dużo wiadomości. Spróbuj ponownie za godzinę.",
    failed: "Nie udało się wysłać wiadomości. Spróbuj ponownie później.",
  };
  for (const [message, sentence] of Object.entries(outcomes)) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      const register = await registerPage(held);
      await fillIn(
        root,
        "ala@example.com",
        "dwanaście znaków",
        "dwanaście znaków",
      );
      await sendForm(register.form);
      await held.answer("register", {
        ok: true,
        value: {
          ...UNCONFIRMED_ACCOUNT.value,
          confirmationMessage: message,
        },
      });
      await held.answer("loadSavedGame", NO_SAVE);
      assert.equal(
        barText(root),
        `${ABOUT.name}SiedzibaMapyProgramyWiedzaKonto`,
        message,
      );
      const opened = await unconfirmedPart(root);
      assert.equal(opened.sentence.textContent, sentence, message);
      assert.equal(
        opened.sentence.classList.contains("warning"),
        message !== "sent",
        message,
      );
    });
  }
});

test("Wyślij ponownie sends one request for the signed-in account and shows its outcome in the menu, which stays open", async () => {
  // decision: D-105 "Above either limit no message is sent and the player is told to try later, by the sentence of D-157 for a confirmation message"
  // decision: D-157 "Right after registration and after each sending asked for, the sentence in that place gives the outcome of the sending: „Wysłaliśmy odnośnik potwierdzający na <adres>.” in `text-secondary` when the message was sent, „Za dużo wiadomości. Spróbuj ponownie za godzinę.” above a limit of D-105, „Nie udało się wysłać wiadomości."
  // decision: D-514 "The button „Wyślij ponownie” reads „Wysyłanie…” while it waits"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await startPage(held);
    await held.answer("currentAccount", UNCONFIRMED_ACCOUNT);
    await held.answer("loadSavedGame", NO_SAVE);
    const { button } = await unconfirmedPart(root);
    await press(button);
    assert.deepEqual(
      held.calls.map((entry) => entry.name),
      ["sendConfirmationMessage"],
    );
    assert.equal(button.textContent, "Wysyłanie…");
    assert.equal(menuIsOpen(root), true);
    await held.answer("sendConfirmationMessage", {
      ok: true,
      value: "limited",
    });
    const { sentence } = await unconfirmedPart(root);
    assert.equal(
      sentence.textContent,
      "Za dużo wiadomości. Spróbuj ponownie za godzinę.",
    );
    assert.equal(sentence.classList.contains("warning"), true);
    assert.equal(
      menuIsOpen(root),
      true,
      "the menu stays open after the answer",
    );
    assert.equal(button.textContent, "Wyślij ponownie");
    assert.equal(pageDocument().activeElement, button);
  });
});
