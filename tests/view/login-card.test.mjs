// The login card (D-259, D-260, D-261, D-262), built through createAccountCard alone, as the page
// does. These tests run the card's logic on jsdom through tests/view/page-document.mjs (D-264):
// they prove which elements it builds and what it does with the client's answers, never real
// events, focus or rendering, which the browser check covers (D-88).
import { assert, fire, inAct, press } from "./page-document.mjs";
import {
  ACCOUNT,
  ADDRESS_SENTENCE,
  all,
  assertInOrder,
  buttonNamed,
  byClass,
  CHANGED,
  childrenOf,
  creditsIn,
  fakeAddress,
  fillIn,
  formIn,
  heldClient,
  inputsIn,
  INVALID_LINK,
  lockOf,
  NEW_PASSWORD,
  NO_CONNECTION,
  noticeTexts,
  onPage,
  pageDocument,
  RESET_LINK,
  RESET_TOKEN,
  sendForm,
  shown,
  shownAlerts,
  tagged,
  UNCONFIRMED_ACCOUNT,
  waitingCalls,
} from "./page-setup.mjs";
import { test } from "node:test";
import { createAccountCard } from "../../dist/browser/view/account-card.js";
// --- the login card -----------------------------------------------------------------------------
// D-96, D-222, D-225, D-259, D-260, D-261, D-381. These cases drive the card through createAccountCard alone, as the page does.

const RESET_SENTENCE =
  "Jeśli to konto ma potwierdzony adres, wysłaliśmy na niego odnośnik. Gdy wiadomość nie przyjdzie, spróbuj ponownie później.";

const REQUEST_REFUSED = {
  ok: false,
  failure: {
    kind: "refused",
    status: 400,
    code: "invalid-request",
    message: "Nie udało się wysłać prośby.",
  },
};
const REQUESTED = { ok: true, value: null };

/** The failures that keep the form: the client's one sentence under it and the link as it was. */
const KEEPING_FAILURES = {
  "no connection": NO_CONNECTION,
  "a timeout": {
    ok: false,
    failure: { kind: "unreachable", reason: "timeout", message: "Za długo." },
  },
  "the gate full": {
    ok: false,
    failure: {
      kind: "refused",
      status: 429,
      code: "too-many-attempts",
      message: "Za dużo prób. Spróbuj ponownie za kilka minut.",
    },
  },
  "a server error": {
    ok: false,
    failure: {
      kind: "refused",
      status: 500,
      code: null,
      message: "Serwer nie mógł.",
    },
  },
  "a password the server refuses": {
    ok: false,
    failure: {
      kind: "refused",
      status: 400,
      code: "invalid-password",
      message: "Hasło musi mieć od 12 do 128 znaków.",
    },
  },
};

/** The message standing under a field of the form, or null while it shows none. */
function fieldMessage(input) {
  const message = all(input.parentElement).find(
    (element) =>
      element.classList.contains("input-field-message") && shown(element),
  );
  return message ? message.textContent : null;
}

const GAME_NAME = "Loop";
// The sentence about the game (D-96).
const GAME_SENTENCE =
  "Napisz postaci program i sprawdź, jak długo przeżyje bez ciebie.";
const STORED_PASSWORD = "dwanaście znaków";
const OTHER_PASSWORD = "inne dwanaście znaków";

const POSITIVE_NOTICE = {
  text: "Hasło zmienione. Zaloguj się nowym hasłem.",
  role: "positive",
};
const WARNING_NOTICE = {
  text: "Gra została zaktualizowana. Odśwież stronę.",
  role: "warning",
};
const LOGIN_REFUSED = {
  ok: false,
  failure: {
    kind: "refused",
    status: 401,
    code: "invalid-credentials",
    message: "Nieprawidłowy adres e-mail lub hasło.",
  },
};
const EMAIL_FIELD = ["Adres e-mail", "adres e-mail", "email"];
const NEW_PASSWORD_REPEATED = [
  "Powtórz hasło",
  "hasło jeszcze raz",
  "new-password",
];
const REGISTERED = {
  ok: true,
  value: { ...UNCONFIRMED_ACCOUNT.value, confirmationMessage: "limited" },
};

const submitIn = (root) =>
  tagged(root, "button").find((button) => button.type === "submit");

const labelTexts = (root) =>
  tagged(root, "label").map((label) => label.textContent);

const headingTexts = (root) =>
  tagged(root, "h2").map((heading) => heading.textContent);

/** The buttons of a group, each with whether it says it is the selected one. */
const switchState = (root) =>
  tagged(root, "button")
    .filter((button) => button.hasAttribute("aria-pressed"))
    .map((button) => [button.textContent, button.getAttribute("aria-pressed")]);

const SWITCH_ON_LOGIN = [
  ["Zaloguj się", "true"],
  ["Załóż konto", "false"],
];
const SWITCH_ON_REGISTER = [
  ["Zaloguj się", "false"],
  ["Załóż konto", "true"],
];

/** The texts of the sentences under the fields, and of the warning under the form, that show. */
const shownMessages = (root) =>
  all(root)
    .filter(
      (element) =>
        shown(element) &&
        (element.classList.contains("input-field-message") ||
          element.classList.contains("form-warning") ||
          element.classList.contains("form-note")),
    )
    .map((element) => element.textContent);

/** Puts a new card in the page; `entered` holds each call of `signedIn`. */
async function openCard(root, client, options = {}) {
  const entered = [];
  const card = await inAct(() =>
    createAccountCard({
      client,
      sentence: null,
      signedIn: (account, message) => entered.push({ account, message }),
      reset: null,
      ...options,
    }),
  );
  root.append(card.element);
  return { card, entered };
}

/** The option `reset` of a page opened by a link; `steps` holds what ended it, in order. */
function resetLink() {
  const steps = [];
  const address = fakeAddress(RESET_LINK);
  const clear = address.clearFragment;
  address.clearFragment = () => {
    steps.push("fragment cleared");
    clear();
  };
  return {
    steps,
    address,
    reset: {
      token: RESET_TOKEN,
      address,
      finished: (ending) => steps.push(ending),
    },
  };
}

/** The card with a login sent and waiting for its answer. */
async function waitingLogin(root, held, options) {
  const opened = await openCard(root, held.client, options);
  await fillIn(root, "ala@example.com", STORED_PASSWORD);
  await sendForm(formIn(root));
  assert.equal(submitIn(root)?.textContent, "Logowanie…", "precondition");
  return opened;
}

// D-259. Catches a state other than „Zaloguj się” at the opening, a
// heading beside the switch, a request sent by the opening and another order in the card.
test("the card opens on „Zaloguj się” with the name, the sentence, the switch, a form without a heading, „Nie pamiętam hasła” and the folded credits, in that order", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-259 "The login card opens on „Zaloguj się”."
  // decision: D-259 "The switch stands only in „Zaloguj się” and „Załóż konto”, where the form has no heading; „Nie pamiętam hasła” and „Ustaw nowe hasło” have a heading and no switch, and the ways out of them are „Wróć do logowania” and „Anuluj”."
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card"
  // decision: D-275 "An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card —, and „Pomiń” and „Pomiń samouczek”, which skip the steps of the tutorial beside the button that goes on in a step or a window of it (D-482), are secondary actions: underlined text in `text-secondary` without a frame, and a button still, since it changes the state of the screen and has no address"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    const names = tagged(root, "h1");
    assert.deepEqual(
      names.map((name) => name.textContent),
      [GAME_NAME],
    );
    const about = tagged(root, "p").find(
      (paragraph) => paragraph.textContent === GAME_SENTENCE,
    );
    assert.ok(about, "the sentence about the game stands");
    assert.deepEqual(switchState(root), SWITCH_ON_LOGIN);
    assert.deepEqual(headingTexts(root), []);
    assert.deepEqual(labelTexts(root), ["Adres e-mail", "Hasło"]);
    assert.deepEqual(
      inputsIn(root).map((input) => input.type),
      ["text", "password"],
    );
    assert.equal(submitIn(root)?.textContent, "Zaloguj się");
    const opener = buttonNamed(root, "Nie pamiętam hasła");
    assert.ok(opener, "the button „Nie pamiętam hasła” stands");
    assert.equal(formIn(root).contains(opener), false);
    const { section: credits } = creditsIn(root);
    const [firstSwitch] = tagged(root, "button");
    assertInOrder(root, [
      names[0],
      about,
      firstSwitch,
      formIn(root),
      opener,
      credits,
    ]);
    assert.deepEqual(noticeTexts(root), []);
    assert.deepEqual(held.calls, []);
  });
});

// D-96, D-259. Catches the form of another state, a heading under the switch, and
// „Nie pamiętam hasła” standing under „Załóż konto”.
test("„Załóż konto” shows address, password and repeated password, with no heading and no „Nie pamiętam hasła”, and the switch says so", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-259 "The switch stands only in „Zaloguj się” and „Załóż konto”, where the form has no heading; „Nie pamiętam hasła” and „Ustaw nowe hasło” have a heading and no switch, and the ways out of them are „Wróć do logowania” and „Anuluj”."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await press(buttonNamed(root, "Załóż konto"));
    assert.deepEqual(switchState(root), SWITCH_ON_REGISTER);
    assert.deepEqual(headingTexts(root), []);
    assert.deepEqual(labelTexts(root), [
      "Adres e-mail",
      "Hasło",
      "Powtórz hasło",
    ]);
    assert.deepEqual(
      inputsIn(root).map((input) => input.type),
      ["text", "password", "password"],
    );
    assert.equal(submitIn(root)?.textContent, "Załóż konto");
    assert.equal(buttonNamed(root, "Nie pamiętam hasła"), undefined);
    assert.deepEqual(held.calls, []);
  });
});

// D-96, D-259. Catches the switch in the state, a field not empty, the heading or a
// way back missing, and a way back to another state than „Zaloguj się”.
test("„Nie pamiętam hasła” shows its heading and an empty address with „Wyślij odnośnik” and „Wróć do logowania”, no switch, and the way back opens „Zaloguj się”", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-259 "The switch stands only in „Zaloguj się” and „Załóż konto”, where the form has no heading; „Nie pamiętam hasła” and „Ustaw nowe hasło” have a heading and no switch, and the ways out of them are „Wróć do logowania” and „Anuluj”."
  // decision: D-260 "A change of state at the switch of the login card empties every field and removes every message of the card's forms and moves focus to the address field of the form it opened, as the button „Nie pamiętam hasła” does, and the page's one sentence (D-261) stays."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await fillIn(root, "ala@example.com", STORED_PASSWORD);
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    assert.deepEqual(headingTexts(root), ["Nie pamiętam hasła"]);
    assert.deepEqual(switchState(root), []);
    assert.deepEqual(labelTexts(root), ["Adres e-mail"]);
    assert.equal(inputsIn(root)[0]?.value, "");
    assert.equal(submitIn(root)?.textContent, "Wyślij odnośnik");
    assert.equal(pageDocument().activeElement, inputsIn(root)[0]);
    assert.deepEqual(held.calls, [], "no request was made by the opening");

    await press(buttonNamed(root, "Wróć do logowania"));
    assert.deepEqual(switchState(root), SWITCH_ON_LOGIN);
    assert.deepEqual(headingTexts(root), []);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["", ""],
    );
    assert.equal(pageDocument().activeElement, inputsIn(root)[0]);
  });
});

// D-225, D-259. Catches the switch in the form of a link, whose press would have to
// remove the link, the heading or „Anuluj” missing, and a request sent at the opening.
test("a card opened with a reset link shows „Ustaw nowe hasło” with its heading, its two fields, „Ustaw hasło” and „Anuluj”, no switch, and asks nothing", async () => {
  // decision: D-224 "The game page reads the token from the fragment of its address and sends it only with the form „Ustaw nowe hasło”, in a request meeting D-104."
  // decision: D-225 "The form „Ustaw nowe hasło” holds the fields „Nowe hasło” and „Powtórz hasło” and the buttons „Ustaw hasło” and „Anuluj”, which removes the fragment of the address and opens Siedziba for a signed-in player and the account forms for a signed-out one, and the page shows it without asking the server about the link, so a player learns that a link does not work only after sending the form."
  // decision: D-259 "The switch stands only in „Zaloguj się” and „Załóż konto”, where the form has no heading; „Nie pamiętam hasła” and „Ustaw nowe hasło” have a heading and no switch, and the ways out of them are „Wróć do logowania” and „Anuluj”."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { address, reset } = resetLink();
    await openCard(root, held.client, { reset });
    assert.deepEqual(headingTexts(root), ["Ustaw nowe hasło"]);
    assert.deepEqual(switchState(root), []);
    assert.deepEqual(labelTexts(root), ["Nowe hasło", "Powtórz hasło"]);
    assert.deepEqual(
      inputsIn(root).map((input) => input.type),
      ["password", "password"],
    );
    assert.equal(submitIn(root)?.textContent, "Ustaw hasło");
    assert.ok(buttonNamed(root, "Anuluj"), "the button „Anuluj” stands");
    assert.deepEqual(held.calls, []);
    assert.equal(address.cleared, 0);
  });
});

// Each break here lets a browser correct or refuse an address, or fill the wrong password, with
// nothing else showing it.
test("every field keeps its label, hint and autocomplete token, the address its keyboard and no spell check, and no form checks itself", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-225 "The form „Ustaw nowe hasło” holds the fields „Nowe hasło” and „Powtórz hasło” and the buttons „Ustaw hasło” and „Anuluj”, which removes the fragment of the address and opens Siedziba for a signed-in player and the account forms for a signed-out one, and the page shows it without asking the server about the link, so a player learns that a link does not work only after sending the form."
  const states = [
    {
      name: "„Zaloguj się”",
      fields: [EMAIL_FIELD, ["Hasło", "hasło", "current-password"]],
    },
    {
      name: "„Załóż konto”",
      opener: "Załóż konto",
      fields: [
        EMAIL_FIELD,
        ["Hasło", "hasło", "new-password"],
        NEW_PASSWORD_REPEATED,
      ],
    },
    {
      name: "„Nie pamiętam hasła”",
      opener: "Nie pamiętam hasła",
      fields: [EMAIL_FIELD],
    },
    {
      name: "„Ustaw nowe hasło”",
      withLink: true,
      fields: [
        ["Nowe hasło", "nowe hasło", "new-password"],
        NEW_PASSWORD_REPEATED,
      ],
    },
  ];
  for (const { name, opener, withLink, fields } of states) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      const options = withLink ? { reset: resetLink().reset } : {};
      await openCard(root, held.client, options);
      if (opener) await press(buttonNamed(root, opener));
      assert.deepEqual(
        inputsIn(root).map((input) => [
          tagged(root, "label").find((label) => label.htmlFor === input.id)
            ?.textContent,
          input.placeholder,
          input.getAttribute("autocomplete"),
        ]),
        fields,
        name,
      );
      assert.equal(formIn(root).noValidate, true, name);
      for (const input of inputsIn(root)) {
        const address = input.type === "text";
        assert.equal(
          input.getAttribute("inputmode"),
          address ? "email" : null,
          name,
        );
        assert.equal(
          input.getAttribute("spellcheck"),
          address ? "false" : null,
          name,
        );
      }
    });
  }
});

// D-260. Catches a password kept for the way back, a refusal or a field's message left
// standing after the switch, focus left behind, and a press that takes the page's sentence too.
test("a press of the switch empties every field, removes every message, moves focus to the address field and leaves the page's sentence", async () => {
  // decision: D-260 "A change of state at the switch of the login card empties every field and removes every message of the card's forms and moves focus to the address field of the form it opened, as the button „Nie pamiętam hasła” does, and the page's one sentence (D-261) stays."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client, { sentence: POSITIVE_NOTICE });
    await fillIn(root, "ala@example.com", STORED_PASSWORD);
    await sendForm(formIn(root));
    await held.answer("login", LOGIN_REFUSED);
    assert.deepEqual(shownMessages(root), [LOGIN_REFUSED.failure.message]);

    await press(buttonNamed(root, "Załóż konto"));
    assert.deepEqual(switchState(root), SWITCH_ON_REGISTER);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["", "", ""],
    );
    assert.deepEqual(shownMessages(root), []);
    assert.equal(pageDocument().activeElement, inputsIn(root)[0]);
    assert.deepEqual(noticeTexts(root), [POSITIVE_NOTICE.text]);

    await fillIn(root, "ala", "krótkie", "inne");
    await sendForm(formIn(root));
    assert.equal(shownMessages(root).length, 3, "precondition: three messages");

    await press(buttonNamed(root, "Zaloguj się"));
    assert.deepEqual(switchState(root), SWITCH_ON_LOGIN);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["", ""],
    );
    assert.deepEqual(shownMessages(root), []);
    assert.equal(pageDocument().activeElement, inputsIn(root)[0]);
    assert.deepEqual(noticeTexts(root), [POSITIVE_NOTICE.text]);
  });
});

// D-381. Catches a press that clears what is typed although nothing was
// switched, and one that takes focus.
test("a press of the state already shown clears nothing and moves no focus", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await fillIn(root, "ala@example.com", STORED_PASSWORD);
    await sendForm(formIn(root));
    await held.answer("login", LOGIN_REFUSED);
    const [, password] = inputsIn(root);
    password.focus();

    await press(buttonNamed(root, "Zaloguj się"));
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["ala@example.com", STORED_PASSWORD],
    );
    assert.deepEqual(shownMessages(root), [LOGIN_REFUSED.failure.message]);
    assert.equal(pageDocument().activeElement, password);
  });
});

// D-261, and the roles of the page's sentence. Catches a sentence outside the card,
// below the switch or the heading, gone at a change of state, or in another role.
test("the page's sentence stands in the card above the switch, or above the form where none stands, in its role, through every change of state", async () => {
  // decision: D-260 "A change of state at the switch of the login card empties every field and removes every message of the card's forms and moves focus to the address field of the form it opened, as the button „Nie pamiętam hasła” does, and the page's one sentence (D-261) stays."
  // decision: D-261 "The one sentence of the page that D-97, D-156, D-160, D-211 and D-225 put above the account forms stands in the login card, above the switch, and above the form where no switch stands."
  // decision: D-261 "It stays while the card changes state and leaves only at a change between the card and the game."
  for (const [notice, role] of [
    [POSITIVE_NOTICE, "status"],
    [WARNING_NOTICE, "alert"],
  ]) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      await openCard(root, held.client, { sentence: notice });
      const [card] = byClass(root, "account-card");
      const [sentence] = byClass(root, "confirmation-notice");
      assert.ok(card?.contains(sentence), "the sentence stands in the card");
      assert.equal(sentence.textContent, notice.text);
      assert.equal(sentence.getAttribute("role"), role);
      assert.equal(sentence.classList.contains(notice.role), true);
      assertInOrder(root, [sentence, tagged(root, "button")[0], formIn(root)]);

      await press(buttonNamed(root, "Załóż konto"));
      assertInOrder(root, [sentence, tagged(root, "button")[0], formIn(root)]);
      assert.deepEqual(noticeTexts(root), [notice.text]);

      await press(buttonNamed(root, "Zaloguj się"));
      await press(buttonNamed(root, "Nie pamiętam hasła"));
      assert.deepEqual(noticeTexts(root), [notice.text]);
      assertInOrder(root, [sentence, tagged(root, "h2")[0], formIn(root)]);
    });
  }
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client, {
      sentence: WARNING_NOTICE,
      reset: resetLink().reset,
    });
    const [sentence] = byClass(root, "confirmation-notice");
    assert.deepEqual(noticeTexts(root), [WARNING_NOTICE.text]);
    assertInOrder(root, [sentence, tagged(root, "h2")[0], formIn(root)]);
  });
});

// D-96, D-27, D-500. Catches credits missing from a state, not last, unfolded at the opening, a
// section that folds on the collapser alone or twice on one click, remounted by a change of state,
// which folds them again, or caught by the lock.
test("the folded credits stand last in all four states as the row of a collapser, fold on a click anywhere on the row, stay open across a change of state and stay usable while the card waits", async () => {
  // decision: D-96 "A signed-out visitor sees one card on a picture of the game: the game's name, one sentence about the game from the game's data, a switch between „Zaloguj się” and „Załóż konto”, the form of the state picked — email and password with the button „Nie pamiętam hasła”, or email, password and repeated password — and the folded credits, with neither headquarters nor program panel visible; that button puts in the card the form „Nie pamiętam hasła” with an empty field „Adres e-mail” and the buttons „Wyślij odnośnik” and „Wróć do logowania”, the last of which brings back „Zaloguj się”, and a page opened by a password-reset link shows the form „Ustaw nowe hasło” (D-225) in the card, for a signed-in player too, and builds no game while that form stands."
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-27 "On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    const [card] = byClass(root, "account-card");
    const credits = creditsIn(root);
    assert.ok(credits, "the credits stand");
    const { section, row, collapser, list } = credits;
    assert.equal(tagged(root, "details").length, 0, "no details element");
    assert.equal(row.textContent, "Autorzy grafiki", "the caption of the row");
    assert.equal(collapser.getAttribute("aria-label"), "Autorzy grafiki");
    assert.equal(collapser.getAttribute("aria-expanded"), "false", "folded");
    assert.equal(list.hidden, true, "the list is hidden while folded");
    assert.ok(tagged(list, "a").length > 0, "the credits hold their links");
    assert.equal(collapser.getAttribute("aria-controls"), list.id);
    assert.equal(childrenOf(card).at(-1), section);

    // A click on the caption, outside the collapser, unfolds the section; a click on the collapser
    // folds it once, the click bubbling to the row, which holds the one handler.
    await press(row.querySelector(".credits-caption"));
    assert.equal(collapser.getAttribute("aria-expanded"), "true", "unfolded");
    assert.equal(list.hidden, false);
    await press(collapser);
    assert.equal(collapser.getAttribute("aria-expanded"), "false", "folded");
    assert.equal(list.hidden, true);
    await press(row);
    assert.equal(list.hidden, false, "a click on the row itself unfolds it");

    for (const opener of ["Załóż konto", "Zaloguj się", "Nie pamiętam hasła"]) {
      await press(buttonNamed(root, opener));
      assert.equal(creditsIn(root).section, section, opener);
      assert.equal(creditsIn(root).list.hidden, false, opener);
      assert.equal(childrenOf(card).at(-1), section, opener);
    }

    await fillIn(root, "ala@example.com");
    await sendForm(formIn(root));
    assert.equal(submitIn(root).textContent, "Wysyłanie…", "precondition");
    assert.equal(creditsIn(root).section, section);
    assert.equal(list.hidden, false);
    assert.equal(
      section.closest("fieldset, [inert]"),
      null,
      "no lock holds it",
    );
    assert.equal(collapser.disabled, false, "the collapser is not locked");
    await press(collapser);
    assert.equal(list.hidden, true, "the section folds while the card waits");
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client, { reset: resetLink().reset });
    const [card] = byClass(root, "account-card");
    const credits = creditsIn(root);
    assert.ok(credits, "the credits stand");
    assert.equal(childrenOf(card).at(-1), credits.section);
    assert.equal(credits.list.hidden, true, "folded under the reset form too");
  });
});

// D-381: the page places the card and calls focus() at once. Catches an asynchronous
// render, which leaves the element empty when the function returns.
test("the card stands in its element when createAccountCard returns", async () => {
  // decision: D-381 "The page opens the login card as an object it creates, focuses and closes: an element that holds the whole card from the moment the card is created, a call that moves focus to the first field of the form the card stands on, and a call that closes the card and takes the element out of the page with whatever it holds; every opening is a new card, so nothing typed, a password included, outlives the card and an answer awaited by a closed card changes nothing."
  await onPage(async () => {
    const held = heldClient();
    const inputs = await inAct(() => {
      const card = createAccountCard({
        client: held.client,
        sentence: null,
        signedIn: () => {},
        reset: null,
      });
      return inputsIn(card.element).length;
    });
    assert.equal(inputs, 2);
  });
});

// D-381: no opening of the card moves focus but a call of focus(). Catches an autofocus,
// and a focus() that holds the first state's field after a change of state.
test("the card takes no focus when it opens, and focus() moves it to the first field of the state it stands in", async () => {
  // decision: D-381 "The page opens the login card as an object it creates, focuses and closes: an element that holds the whole card from the moment the card is created, a call that moves focus to the first field of the form the card stands on, and a call that closes the card and takes the element out of the page with whatever it holds; every opening is a new card, so nothing typed, a password included, outlives the card and an answer awaited by a closed card changes nothing."
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const outside = pageDocument().createElement("button");
    root.append(outside);
    outside.focus();
    const { card } = await openCard(root, held.client);
    assert.equal(pageDocument().activeElement, outside);

    card.focus();
    assert.equal(pageDocument().activeElement, inputsIn(card.element)[0]);
    assert.notEqual(pageDocument().activeElement, outside);

    await press(buttonNamed(root, "Załóż konto"));
    outside.focus();
    card.focus();
    assert.equal(pageDocument().activeElement, inputsIn(card.element)[0]);
    assert.notEqual(pageDocument().activeElement, outside);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    const { card } = await openCard(root, held.client, {
      reset: resetLink().reset,
    });
    card.focus();
    assert.equal(inputsIn(card.element).length, 2, "precondition");
    assert.equal(pageDocument().activeElement, inputsIn(card.element)[0]);
  });
});

// D-381. Catches an element left in the page, a typed password left behind in it, and an
// answer that still signs in, ends the form or clears the link's fragment after the card has gone.
test("dispose() takes the element out with what it holds, and an answer still awaited is ignored", async () => {
  // decision: D-381 "The page opens the login card as an object it creates, focuses and closes: an element that holds the whole card from the moment the card is created, a call that moves focus to the first field of the form the card stands on, and a call that closes the card and takes the element out of the page with whatever it holds; every opening is a new card, so nothing typed, a password included, outlives the card and an answer awaited by a closed card changes nothing."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { card, entered } = await waitingLogin(root, held);
    await inAct(() => card.dispose());
    assert.equal(card.element.parentElement, null);
    assert.equal(card.element.children.length, 0);
    await held.answer("login", ACCOUNT);
    assert.deepEqual(entered, []);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    const { steps, address, reset } = resetLink();
    const { card } = await openCard(root, held.client, { reset });
    await fillIn(root, NEW_PASSWORD, NEW_PASSWORD);
    await sendForm(formIn(root));
    assert.equal(submitIn(root)?.textContent, "Ustawianie…", "precondition");
    await inAct(() => card.dispose());
    await held.answer("setPassword", INVALID_LINK);
    assert.deepEqual(steps, []);
    assert.equal(address.cleared, 0);
  });
});

// D-381: the page closes the card from signedIn and finished. React reports a root
// unmounted while it renders, and the harness fails the case on that report; called from render or
// an effect these would do so. Catches those two places.
test("signedIn and finished may dispose the card, from the answer and from the click", async () => {
  // decision: D-381 "The card takes no focus when it opens — the page moves focus to it only after a confirmed logout, after a logout the server answers with no session, after a password was set, after an emailed link the server refused and after „Anuluj” of the form „Ustaw nowe hasło” — and the card closes from its own handlers of an answer and of a click, never while it is being drawn."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const opened = await waitingLogin(root, held, {
      signedIn: () => opened.card.dispose(),
    });
    await held.answer("login", ACCOUNT);
    assert.equal(opened.card.element.parentElement, null);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    const { reset } = resetLink();
    const opened = await openCard(root, held.client, {
      reset: { ...reset, finished: () => opened.card.dispose() },
    });
    await press(buttonNamed(root, "Anuluj"));
    assert.equal(opened.card.element.parentElement, null);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    const { reset } = resetLink();
    const opened = await openCard(root, held.client, {
      reset: { ...reset, finished: () => opened.card.dispose() },
    });
    await fillIn(root, NEW_PASSWORD, NEW_PASSWORD);
    await sendForm(formIn(root));
    await held.answer("setPassword", CHANGED);
    assert.equal(opened.card.element.parentElement, null);
  });
});

// D-44, D-381. Catches a page reloaded by the send, a trimmed password (D-98), a
// control left open by the lock, a second request, a warning elsewhere, and focus lost at the
// unlock: it may return only after the commit, since a disabled control cannot take it.
test("a sent login locks the whole card, and a refusal leaves one warning under the form and focus where the player sent it from", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-514 "The button that sends a form reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” while the form waits for the server, for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło”"
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled"
  // decision: D-44 "A form's server refusal and loss of connection appear as one sentence"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { entered } = await openCard(root, held.client);
    await fillIn(root, " ala@example.com ", `  ${STORED_PASSWORD}  `);
    const [, password] = inputsIn(root);
    password.focus();
    assert.equal(await sendForm(formIn(root)), true, "the page stays");
    assert.deepEqual(
      held.calls.map(({ name, args }) => [name, ...args]),
      [["login", " ala@example.com ", `  ${STORED_PASSWORD}  `]],
    );
    assert.equal(submitIn(root).textContent, "Logowanie…");
    assert.deepEqual(new Set(lockOf(root)).size, 1, "all alike");
    assert.equal(lockOf(root)[0], true);
    assert.equal(lockOf(root).length, 6, "two fields and four buttons");

    await sendForm(formIn(root));
    await press(buttonNamed(root, "Załóż konto"));
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    assert.equal(held.calls.length, 1, "nothing is sent twice");
    assert.deepEqual(switchState(root), SWITCH_ON_LOGIN);
    assert.equal(inputsIn(root).length, 2, "the state stays while it waits");

    await held.answer("login", LOGIN_REFUSED);
    assert.deepEqual(
      shownAlerts(root).map((alert) => alert.textContent),
      [LOGIN_REFUSED.failure.message],
    );
    assert.equal(formIn(root).contains(shownAlerts(root)[0]), true);
    assert.deepEqual(entered, [], "a refusal hands no account on");
    assert.equal(submitIn(root).textContent, "Zaloguj się");
    assert.deepEqual(new Set(lockOf(root)).size, 1, "all alike");
    assert.equal(lockOf(root)[0], false);
    assert.equal(pageDocument().activeElement, password);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      [" ala@example.com ", `  ${STORED_PASSWORD}  `],
    );
  });
});

// D-381: state shows only after a commit. Catches the guard
// held in state alone, which lets a second send through before the lock is drawn.
test("two sends and a switch before the lock is drawn send once and change nothing", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await fillIn(root, "ala@example.com", STORED_PASSWORD);
    await inAct(() => {
      fire(formIn(root), "submit");
      fire(formIn(root), "submit");
      fire(buttonNamed(root, "Załóż konto"), "click");
    });
    assert.deepEqual(waitingCalls(held), ["login"]);
    assert.deepEqual(switchState(root), SWITCH_ON_LOGIN);
    await held.answer("login", NO_CONNECTION);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["ala@example.com", STORED_PASSWORD],
    );
  });
});

// D-96: the entry to the game. Catches a confirmation's outcome lost or invented, a field
// of the answer passed on beyond the account, a value trimmed, and a password left in the field.
test("a sign-in and a registration hand the account on with the outcome of the message, and keep no password", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-514 "The button that sends a form reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” while the form waits for the server, for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło”"
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { entered } = await waitingLogin(root, held);
    await held.answer("login", {
      ok: true,
      value: { ...ACCOUNT.value, role: "admin" },
    });
    // A role other than `owner` is a player's: the page hands on `player` (D-410).
    assert.deepEqual(entered, [
      { account: { ...ACCOUNT.value, role: "player" }, message: null },
    ]);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["", ""],
    );
    assert.equal(lockOf(root)[0], false);
  });

  await onPage(async ({ root }) => {
    const held = heldClient();
    const { entered } = await openCard(root, held.client);
    await press(buttonNamed(root, "Załóż konto"));
    await fillIn(root, " Ala@Example.com ", STORED_PASSWORD, STORED_PASSWORD);
    await sendForm(formIn(root));
    assert.deepEqual(held.calls[0].args, [
      " Ala@Example.com ",
      STORED_PASSWORD,
      STORED_PASSWORD,
    ]);
    assert.equal(submitIn(root).textContent, "Zakładanie konta…");
    assert.equal(lockOf(root).length, 6, "three fields and three buttons");
    assert.equal(new Set(lockOf(root)).size, 1, "all alike");
    assert.equal(lockOf(root)[0], true);
    await held.answer("register", REGISTERED);
    assert.deepEqual(entered, [
      {
        account: { ...UNCONFIRMED_ACCOUNT.value, role: "player" },
        message: "limited",
      },
    ]);
    assert.deepEqual(
      inputsIn(root).map((input) => input.value),
      ["", "", ""],
    );
  });
});

// D-44. Catches a warning that does not show, a warning kept through the next send, and
// focus not returned to the button, which is the origin when the field holds no focus.
test("a lost connection on a registration leaves one warning, removed by the next send, and focus on the button it was sent from", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-44 "A form's server refusal and loss of connection appear as one sentence"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await press(buttonNamed(root, "Załóż konto"));
    await fillIn(root, "ala@example.com", STORED_PASSWORD, STORED_PASSWORD);
    const button = submitIn(root);
    button.focus();
    await sendForm(formIn(root));
    await held.answer("register", NO_CONNECTION);
    assert.deepEqual(
      shownAlerts(root).map((alert) => alert.textContent),
      [NO_CONNECTION.failure.message],
    );
    assert.equal(button.textContent, "Załóż konto");
    assert.equal(pageDocument().activeElement, button);

    await sendForm(formIn(root));
    assert.deepEqual(shownAlerts(root), []);
  });
});

// D-98, D-99. Catches a request sent past a local check, a field marked other than the one
// at fault, and focus left where it was; the sentences are the server's (account-rules.ts).
test("a registration the server would refuse sends nothing, marks each field at fault and takes focus to the first", async () => {
  const CASES = [
    {
      name: "the password alone",
      texts: ["ala@example.com", "za krótkie", "za krótkie"],
      marked: [null, "true", null],
      messages: ["Hasło musi mieć od 12 do 128 znaków."],
      focused: 1,
    },
    {
      name: "the repetition alone",
      texts: ["ala@example.com", STORED_PASSWORD, OTHER_PASSWORD],
      marked: [null, null, "true"],
      messages: ["Powtórzone hasło różni się od hasła."],
      focused: 2,
    },
    {
      name: "all three",
      texts: ["ala", "krótkie", "inne"],
      marked: ["true", "true", "true"],
      messages: [
        ADDRESS_SENTENCE,
        "Hasło musi mieć od 12 do 128 znaków.",
        "Powtórzone hasło różni się od hasła.",
      ],
      focused: 0,
    },
  ];
  for (const { name, texts, marked, messages, focused } of CASES) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      await openCard(root, held.client);
      await press(buttonNamed(root, "Załóż konto"));
      await fillIn(root, ...texts);
      await sendForm(formIn(root));
      assert.deepEqual(held.calls, [], name);
      assert.deepEqual(
        inputsIn(root).map((input) => input.getAttribute("aria-invalid")),
        marked,
        name,
      );
      assert.deepEqual(shownMessages(root), messages, name);
      assert.equal(pageDocument().activeElement, inputsIn(root)[focused], name);
      assert.equal(lockOf(root).includes(true), false, name);
    });
  }
});

// D-222. Catches a badly written address sent, its sentence missing, and the lock of the
// state: the field, „Wyślij odnośnik” and „Wróć do logowania” alike.
test("a request checks its address first and waits with its field and every button locked", async () => {
  // decision: D-222 "An address not so written gets „Podaj adres e-mail w postaci nazwa@domena.” under the field and nothing is sent: the form holds that condition"
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-514 "The button that sends a form reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” while the form waits for the server, for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło”"
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    await fillIn(root, "ala.example.com");
    submitIn(root).focus();
    await sendForm(formIn(root));
    assert.deepEqual(held.calls, []);
    assert.deepEqual(shownMessages(root), [ADDRESS_SENTENCE]);
    assert.equal(inputsIn(root)[0].value, "ala.example.com");
    assert.equal(pageDocument().activeElement, inputsIn(root)[0]);

    await fillIn(root, "ala@example.com");
    await sendForm(formIn(root));
    assert.deepEqual(
      held.calls.map(({ name, args }) => [name, ...args]),
      [["requestPasswordReset", "ala@example.com"]],
    );
    assert.equal(submitIn(root).textContent, "Wysyłanie…");
    assert.equal(lockOf(root).length, 3, "a field and two buttons");
    assert.equal(new Set(lockOf(root)).size, 1, "all alike");
    assert.equal(lockOf(root)[0], true);
    await sendForm(formIn(root));
    assert.equal(held.calls.length, 1, "nothing is sent twice");
    await press(buttonNamed(root, "Wróć do logowania"));
    assert.deepEqual(headingTexts(root), ["Nie pamiętam hasła"]);
  });
});

// D-222. Catches the sentence in the role of a refusal, an address left in the field, the
// form closed after the answer, and a sentence kept through the next send.
test("a well-formed address gets the one sentence under the form in a status, with the field empty and focus back, and the form stays", async () => {
  // decision: D-222 "Every request for a password-reset link whose address is well formed under D-99 gets one and the same answer, which leaves before any work on an account and without waiting for the mail server, so neither its content nor its time tells what became of the request; the page then shows „Jeśli to konto ma potwierdzony adres, wysłaliśmy na niego odnośnik."
  // decision: D-222 "Every request for a password-reset link whose address is well formed under D-99 gets one and the same answer, which leaves before any work on an account and without waiting for the mail server, so neither its content nor its time tells what became of the request; the page then shows „Jeśli to konto ma potwierdzony adres, wysłaliśmy na niego odnośnik. Gdy wiadomość nie przyjdzie, spróbuj ponownie później.” under the form „Nie pamiętam hasła”, in `text` with a bar on its left in its own colour (D-279) and never in `positive`, and the form stays with its address field empty and with „Wróć do logowania”"
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    await fillIn(root, "  nieznany@example.com ");
    const [email] = inputsIn(root);
    email.focus();
    await sendForm(formIn(root));
    await held.answer("requestPasswordReset", REQUESTED);

    const [note] = byClass(root, "form-note");
    assert.equal(note.getAttribute("role"), "status");
    assert.equal(formIn(root).contains(note), true);
    assert.deepEqual(shownMessages(root), [RESET_SENTENCE]);
    assert.deepEqual(shownAlerts(root), []);
    assert.equal(email.value, "");
    assert.equal(email.disabled, false);
    assert.equal(submitIn(root).textContent, "Wyślij odnośnik");
    assert.equal(buttonNamed(root, "Wróć do logowania").disabled, false);
    assert.equal(pageDocument().activeElement, email);

    await fillIn(root, "ala@example.com");
    await sendForm(formIn(root));
    assert.deepEqual(shownMessages(root), []);
  });
});

// D-44. Catches a refusal taken for the sentence of the reset, an address lost, and focus
// not back on the control the player sent from, field or button.
test("a refusal or a lost connection on a request stands as the warning, keeps the address and returns focus", async () => {
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-44 "A form's server refusal and loss of connection appear as one sentence"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    await fillIn(root, "ala@example.com");
    const [email] = inputsIn(root);
    email.focus();
    await sendForm(formIn(root));
    await held.answer("requestPasswordReset", REQUEST_REFUSED);
    assert.deepEqual(
      shownAlerts(root).map((alert) => alert.textContent),
      [REQUEST_REFUSED.failure.message],
    );
    assert.deepEqual(shownMessages(root), [REQUEST_REFUSED.failure.message]);
    assert.equal(email.value, "ala@example.com");
    assert.equal(email.disabled, false);
    assert.equal(submitIn(root).textContent, "Wyślij odnośnik");
    assert.equal(pageDocument().activeElement, email);

    const button = submitIn(root);
    button.focus();
    await sendForm(formIn(root));
    assert.deepEqual(shownMessages(root), [], "the next send removes it");
    await held.answer("requestPasswordReset", NO_CONNECTION);
    assert.deepEqual(shownMessages(root), [NO_CONNECTION.failure.message]);
    assert.equal(email.value, "ala@example.com");
    assert.equal(pageDocument().activeElement, button);
  });
});

// D-260, „as the button „Nie pamiętam hasła” does”. Catches a typed address or a sentence that
// comes back at the next visit to the state.
test("nothing typed and no sentence survives leaving „Nie pamiętam hasła” and coming back", async () => {
  // decision: D-260 "A change of state at the switch of the login card empties every field and removes every message of the card's forms and moves focus to the address field of the form it opened, as the button „Nie pamiętam hasła” does, and the page's one sentence (D-261) stays."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await openCard(root, held.client);
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    await fillIn(root, "ala@example.com");
    await sendForm(formIn(root));
    await held.answer("requestPasswordReset", REQUESTED);
    await fillIn(root, "druga@example.com");
    assert.deepEqual(shownMessages(root), [RESET_SENTENCE]);
    await sendForm(formIn(root));
    await held.answer("requestPasswordReset", REQUEST_REFUSED);
    await fillIn(root, "trzecia@example.com");
    assert.deepEqual(shownMessages(root), [REQUEST_REFUSED.failure.message]);

    await press(buttonNamed(root, "Wróć do logowania"));
    await press(buttonNamed(root, "Nie pamiętam hasła"));
    assert.equal(inputsIn(root)[0].value, "");
    assert.deepEqual(shownMessages(root), []);
  });
});

// D-44, D-225. Catches a token left out of the request, a second request, „Anuluj” open
// while the form waits, and a fragment cleared before the answer.
test("a sent „Ustaw nowe hasło” waits with the whole card locked, sends the token and both passwords once and keeps the fragment", async () => {
  // decision: D-224 "The game page reads the token from the fragment of its address and sends it only with the form „Ustaw nowe hasło”, in a request meeting D-104."
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  // decision: D-514 "The button that sends a form reads „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” or „Ustawianie…” while the form waits for the server, for the corresponding form — „Zaloguj się”, „Załóż konto”, „Nie pamiętam hasła” or „Ustaw nowe hasło”"
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { steps, address, reset } = resetLink();
    await openCard(root, held.client, { reset });
    await fillIn(root, NEW_PASSWORD, NEW_PASSWORD);
    await sendForm(formIn(root));
    assert.deepEqual(
      held.calls.map(({ name, args }) => [name, ...args]),
      [["setPassword", RESET_TOKEN, NEW_PASSWORD, NEW_PASSWORD]],
    );
    assert.equal(submitIn(root).textContent, "Ustawianie…");
    assert.equal(lockOf(root).length, 4, "two fields and two buttons");
    assert.equal(new Set(lockOf(root)).size, 1, "all alike");
    assert.equal(lockOf(root)[0], true);

    await sendForm(formIn(root));
    await press(buttonNamed(root, "Anuluj"));
    assert.equal(held.calls.length, 1);
    assert.deepEqual(headingTexts(root), ["Ustaw nowe hasło"]);
    assert.deepEqual(steps, []);
    assert.equal(address.hash(), RESET_LINK);
  });
});

// D-98, D-225. Catches a request sent past a local check, the message under the wrong
// field, a warning left from the check before, and the link spent or cleared by it.
test("a new password the server would refuse sends nothing, stands under its field, takes focus there and keeps the link", async () => {
  // decision: D-98 "Registration's repeated password and the repeated new password of a password reset equal the password exactly, a new password keeps to these rules with registration's sentences"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { steps, address, reset } = resetLink();
    await openCard(root, held.client, { reset });

    await fillIn(root, "krótkie", "krótkie");
    await sendForm(formIn(root));
    assert.equal(
      fieldMessage(inputsIn(root)[0]),
      "Hasło musi mieć od 12 do 128 znaków.",
    );
    assert.equal(fieldMessage(inputsIn(root)[1]), null);
    assert.equal(pageDocument().activeElement, inputsIn(root)[0]);

    await fillIn(root, NEW_PASSWORD, "inne hasło 123");
    await sendForm(formIn(root));
    assert.equal(fieldMessage(inputsIn(root)[0]), null);
    assert.equal(
      fieldMessage(inputsIn(root)[1]),
      "Powtórzone hasło różni się od hasła.",
    );
    assert.equal(pageDocument().activeElement, inputsIn(root)[1]);

    assert.deepEqual(held.calls, []);
    assert.deepEqual(steps, []);
    assert.equal(address.hash(), RESET_LINK);
    assert.equal(lockOf(root).includes(true), false);
  });
});

// D-225: the fragment goes first, so neither a reload nor the back button returns to the
// token. Catches the order turned, a refusal read by its sentence instead of its code, and the
// ending of a change told as a refusal.
test("a change and a refused link, whatever its reason, clear the fragment first and then end the form with their ending", async () => {
  // decision: D-160 "An emailed link of a blocked account, of an email confirmation or of a password-reset message, changes nothing and leaves the account as it is, and a player who opens such a confirmation link, or sends the form of such a password-reset link, sees „Odnośnik jest nieważny albo wygasł.”"
  // decision: D-225 "After the password is set, „Hasło zmienione. Zaloguj się nowym hasłem.” stands in `positive` above the account forms and the fragment is gone; after a refusal of the link, whatever its reason, the fragment is gone and the page runs its session check and puts „Odnośnik jest nieważny albo wygasł.” in `warning` above what that leads to, the account forms or the game."
  const refused = (message) => ({
    ok: false,
    failure: { kind: "refused", status: 400, code: "invalid-link", message },
  });
  for (const [name, answer, ending] of [
    ["a change", CHANGED, "changed"],
    ["a dead link", INVALID_LINK, "refused"],
    ["a blocked account", refused("Konto jest zablokowane."), "refused"],
  ]) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      const { steps, address, reset } = resetLink();
      await openCard(root, held.client, { reset });
      await fillIn(root, NEW_PASSWORD, NEW_PASSWORD);
      await sendForm(formIn(root));
      await held.answer("setPassword", answer);
      assert.deepEqual(steps, ["fragment cleared", ending], name);
      assert.equal(address.hash(), "", name);
    });
  }
});

// D-225; the form's own `ended`. Catches „Anuluj” that leaves the fragment, and a form
// that ends twice or sends after its end while the page has not yet closed the card.
test("„Anuluj” clears the fragment first and ends the form, which then ends no second time and sends nothing", async () => {
  // decision: D-225 "The form „Ustaw nowe hasło” holds the fields „Nowe hasło” and „Powtórz hasło” and the buttons „Ustaw hasło” and „Anuluj”, which removes the fragment of the address and opens Siedziba for a signed-in player and the account forms for a signed-out one, and the page shows it without asking the server about the link, so a player learns that a link does not work only after sending the form."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const { steps, address, reset } = resetLink();
    await openCard(root, held.client, { reset });
    await press(buttonNamed(root, "Anuluj"));
    assert.deepEqual(steps, ["fragment cleared", "cancelled"]);
    assert.equal(address.hash(), "");
    assert.deepEqual(held.calls, []);

    await press(buttonNamed(root, "Anuluj"));
    await fillIn(root, NEW_PASSWORD, NEW_PASSWORD);
    await sendForm(formIn(root));
    assert.deepEqual(steps, ["fragment cleared", "cancelled"]);
    assert.deepEqual(held.calls, []);
  });
});

// D-225: no connection or a full gate leaves the form, one sentence and the link working.
// Catches a failure read as an end, a lost field, focus not returned, and a token not sent again.
test("a failure that is no change and no refused link keeps the form and the link, with the sentence under the form and focus back", async () => {
  // decision: D-225 "No connection or a full password gate leaves the form, one sentence under it and the link working."
  // decision: D-381 "While a form waits for the server's answer the whole card is locked, every field and button, the switch and „Nie pamiętam hasła” included, with the folded credits alone staying usable; a second send before the lock is drawn changes nothing, a press of the switch at the state already shown clears nothing and moves no focus, and when the lock lifts focus returns to the control the player sent from, or to the button of the form."
  for (const [name, failure] of Object.entries(KEEPING_FAILURES)) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      const { steps, address, reset } = resetLink();
      await openCard(root, held.client, { reset });
      await fillIn(root, NEW_PASSWORD, NEW_PASSWORD);
      const [, repeated] = inputsIn(root);
      repeated.focus();
      await sendForm(formIn(root));
      await held.answer("setPassword", failure);

      assert.deepEqual(steps, [], name);
      assert.equal(address.hash(), RESET_LINK, name);
      assert.deepEqual(headingTexts(root), ["Ustaw nowe hasło"], name);
      assert.deepEqual(held.calls, [], name);
      assert.deepEqual(shownMessages(root), [failure.failure.message], name);
      assert.equal(pageDocument().activeElement, repeated, name);
      assert.equal(submitIn(root).textContent, "Ustaw hasło", name);
      assert.equal(lockOf(root).includes(true), false, name);
      assert.deepEqual(
        inputsIn(root).map((input) => input.value),
        [NEW_PASSWORD, NEW_PASSWORD],
        name,
      );

      const button = submitIn(root);
      button.focus();
      await sendForm(formIn(root));
      assert.deepEqual(
        held.calls.map(({ name: call, args }) => [call, ...args]),
        [["setPassword", RESET_TOKEN, NEW_PASSWORD, NEW_PASSWORD]],
        name,
      );
      assert.deepEqual(shownMessages(root), [], name);
      await held.answer("setPassword", failure);
      assert.equal(pageDocument().activeElement, button, name);
    });
  }
});
