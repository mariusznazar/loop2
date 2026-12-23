// The screen of the list of accounts (D-411, D-410, D-281, D-44) on jsdom through
// tests/view/page-document.mjs (D-264): the entry of the screen with a stand-in of the account client,
// which is outside the product (the network), so that each request the screen makes is a call with
// the address it was made for. Real focus order and rendering are the browser check's (D-88), so a
// focus case here holds only what jsdom shows. The look of the screen and of the login card in the sizes
// of the screens — cards, titles, text sizes — is read from the game's stylesheets, as the cases of the
// other screens read it.
import {
  assert,
  fire,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { test } from "node:test";
import { createAccountCard } from "../../dist/browser/view/account-card.js";
import { createAccountsEntry } from "../../dist/browser/view/accounts-entry.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";

// --- the page ------------------------------------------------------------------------------

const PORT = {
  current: () => ({ kind: "accounts" }),
  show() {},
  focusShown() {},
  focusIfLost() {},
};

const ONE = "one@example.test";
const TWO = "two@example.test";
const BOSS = "boss@example.test";

/** An account of the list, a player's unless `extra` says otherwise. */
const account = (email, extra = {}) => ({
  email,
  role: "player",
  blocked: false,
  previousSaveAllowed: false,
  ...extra,
});

const ok = (value) => ({ ok: true, value });
const refused = (status, code) => ({
  ok: false,
  failure: {
    kind: "refused",
    status,
    code,
    message: "a message of the server",
  },
});
const UNREACHABLE = {
  ok: false,
  failure: { kind: "unreachable", reason: "network", message: "no connection" },
};
const UNEXPECTED = {
  ok: false,
  failure: { kind: "unexpected", status: 200, message: "not a list" },
};

/** A promise the case settles by hand, to hold an answer while the screen waits for it. */
function deferred() {
  let resolve = () => {};
  const promise = new Promise((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

/**
 * A stand-in of the client: each call is recorded as `[name, ...arguments]` and answered with the
 * next answer queued for that method, a value or a promise.
 */
function makeClient() {
  const calls = [];
  const answers = {
    listAccounts: [],
    blockAccount: [],
    unblockAccount: [],
    grantPreviousSave: [],
    revokePreviousSave: [],
  };
  const client = Object.fromEntries(
    Object.keys(answers).map((name) => [
      name,
      (...values) => {
        calls.push([name, ...values]);
        const next = answers[name].shift();
        if (next === undefined) throw new Error(`no answer queued for ${name}`);
        return Promise.resolve(next);
      },
    ]),
  );
  return { client, calls, answers };
}

/** Builds the entry's screen in the page's body, as the registry builds it on entering `#/konta`. */
async function mount({ root }, client) {
  const signedOut = [];
  const entry = createAccountsEntry({
    client,
    onSignedOut: () => signedOut.push("signed out"),
  });
  let instance = null;
  await inAct(() => {
    instance = entry.build(PORT, { kind: "accounts" });
    root.append(instance.element);
  });
  return { instance, signedOut };
}

/** Lets the answers of a chain of requests, each waiting on the one before, reach the page. */
async function settleAll() {
  for (let round = 0; round < 4; round += 1) await settle();
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const rows = (root) => all(root, ".accounts-row");
const rowOf = (root, email) =>
  rows(root).find(
    (row) => row.querySelector(".accounts-email").textContent === email,
  );
const buttonOf = (root, text, email) =>
  root.querySelector(`button[aria-label="${text}: ${email}"]`);
const warning = (root) => root.querySelector(".form-warning");
const buttonTexts = (row) =>
  all(row, ".accounts-actions button").map((button) => button.textContent);

/**
 * Puts the game's stylesheets in the page and gives a reader of the last value their plain rules
 * declare for an element as the first of `properties` a rule holds, or null: jsdom drops a
 * declaration that holds `var()` in a shorthand from its computed style. Blocks of `@media` are
 * left out, as jsdom leaves them out.
 */
function styled({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  return (element, ...properties) => {
    let last = null;
    for (const rule of document.styleSheets[0].cssRules) {
      if (
        rule.selectorText === undefined ||
        !element.matches(rule.selectorText)
      )
        continue;
      const value = properties
        .map((property) => rule.style.getPropertyValue(property))
        .find((each) => each !== "");
      if (value !== undefined) last = value;
    }
    return last;
  };
}

/** The screen with `list` as the server's first answer, settled. */
async function mountList(page, list) {
  const stand = makeClient();
  stand.answers.listAccounts.push(ok(list));
  const mounted = await mount(page, stand.client);
  await settleAll();
  return { ...stand, ...mounted };
}

// --- reading the list ----------------------------------------------------------------------

test("the screen has the heading „Panel właściciela” while the list is read, after a failed read and with the list, as it has no item on the bar", async () => {
  await withPage(async (page) => {
    const headings = (root) =>
      all(root, "h2").map((heading) => heading.textContent);
    const stand = makeClient();
    const answer = deferred();
    stand.answers.listAccounts.push(answer.promise);
    const { instance } = await mount(page, stand.client);
    assert.deepEqual(headings(page.root), ["Panel właściciela"], "reading");
    await inAct(() => answer.resolve(ok([account(ONE)])));
    await settleAll();
    assert.deepEqual(headings(page.root), ["Panel właściciela"], "the list");
    await inAct(() => instance.dispose());

    const failing = makeClient();
    failing.answers.listAccounts.push(UNREACHABLE);
    await mount(page, failing.client);
    await settleAll();
    assert.ok(warning(page.root), "the read failed");
    assert.deepEqual(headings(page.root), ["Panel właściciela"], "failed");
  });
});

test("the list is read once when the screen is built, and a line stands in its place until the answer comes", async () => {
  await withPage(async (page) => {
    const stand = makeClient();
    const answer = deferred();
    stand.answers.listAccounts.push(answer.promise);
    await mount(page, stand.client);
    assert.deepEqual(stand.calls, [["listAccounts"]]);
    assert.equal(rows(page.root).length, 0, "no row stands before the answer");
    assert.match(
      page.root.querySelector(".accounts-loading")?.textContent,
      /Wczytywanie/,
    );
    await inAct(() => answer.resolve(ok([account(ONE)])));
    await settleAll();
    assert.equal(page.root.querySelector(".accounts-loading"), null);
    assert.equal(rows(page.root).length, 1);
    assert.deepEqual(stand.calls, [["listAccounts"]]);
  });
});

test("each account is a row with its address, blocked state, privilege and role, in the order the server gives", async () => {
  // decision: D-411 "The screen of the list of accounts, at `#/konta` for an account with the owner role (D-281), shows every account sorted by its email address, and for each account its address, its blocked state, its previous-save privilege and its role"
  await withPage(async (page) => {
    // Not in the order of the addresses: the screen keeps the server's order.
    await mountList(page, [
      account(TWO, { blocked: true, previousSaveAllowed: true }),
      account(BOSS, { role: "owner" }),
      account(ONE),
    ]);
    const shown = rows(page.root);
    assert.deepEqual(
      shown.map((row) => row.querySelector(".accounts-email").textContent),
      [TWO, BOSS, ONE],
    );
    const cells = (email) => {
      const row = rowOf(page.root, email);
      return [".accounts-state", ".accounts-privilege", ".accounts-role"].map(
        (selector) => row.querySelector(selector).textContent,
      );
    };
    assert.deepEqual(cells(TWO), ["zablokowane", "tak", "gracz"]);
    assert.deepEqual(cells(BOSS), ["odblokowane", "nie", "właściciel"]);
    assert.deepEqual(cells(ONE), ["odblokowane", "nie", "gracz"]);
  });
});

test("a list with no account says so in one sentence and shows no row", async () => {
  await withPage(async (page) => {
    await mountList(page, []);
    assert.equal(rows(page.root).length, 0);
    assert.match(
      page.root.querySelector(".accounts-empty")?.textContent,
      /Nie ma żadnych kont\./,
    );
  });
});

test("a failed read stands as one sentence in warning with a retry, which reads the list again", async () => {
  await withPage(async (page) => {
    for (const failure of [
      UNREACHABLE,
      UNEXPECTED,
      refused(500, null),
      refused(403, "previous-save-forbidden"),
    ]) {
      const stand = makeClient();
      stand.answers.listAccounts.push(failure, ok([account(ONE)]));
      const { instance } = await mount(page, stand.client);
      await settleAll();
      const sentence = warning(page.root)?.textContent;
      assert.match(sentence, /Nie udało się wczytać/);
      assert.equal(sentence.match(/[.!?]/g).length, 1, "one sentence");
      assert.equal(
        rows(page.root).length,
        0,
        "no list stands after a failed read",
      );
      const retry = page.root.querySelector(".accounts-retry button");
      assert.equal(retry?.textContent, "Spróbuj ponownie");
      assert.deepEqual(stand.calls, [["listAccounts"]]);

      await press(retry);
      await settleAll();
      assert.deepEqual(stand.calls, [["listAccounts"], ["listAccounts"]]);
      assert.equal(rows(page.root).length, 1);
      assert.equal(warning(page.root), null);
      assert.equal(page.root.querySelector(".accounts-retry"), null);
      await inAct(() => instance.dispose());
    }
  });
});

// Catches „Spróbuj ponownie” pressed from the keyboard drawing the ring round the whole screen. jsdom ignores the option
// `focusVisible`, so the case holds what the screen asks of the browser; the ring itself is checked there (D-88).
test("„Spróbuj ponownie” gives the focus to the screen and asks no ring of it, pressed from the keyboard too", async () => {
  await withPage(async (page) => {
    const stand = makeClient();
    stand.answers.listAccounts.push(UNREACHABLE, ok([account(ONE)]));
    const { instance } = await mount(page, stand.client);
    await settleAll();
    const retry = page.root.querySelector(".accounts-retry button");
    retry.focus();
    assert.ok(retry.matches(":focus-visible"), "precondition: with its ring");
    const asked = [];
    const own = instance.element.focus;
    instance.element.focus = (options) => {
      asked.push(options);
      own.call(instance.element, options);
    };
    await press(retry);
    await settleAll();
    assert.deepEqual(asked, [{ preventScroll: true, focusVisible: false }]);
    assert.equal(page.document.activeElement, instance.element);
  });
});

test("the refusal owner-forbidden of the list is said as the account having no right to it, with no retry", async () => {
  await withPage(async (page) => {
    const stand = makeClient();
    stand.answers.listAccounts.push(refused(403, "owner-forbidden"));
    await mount(page, stand.client);
    await settleAll();
    assert.match(warning(page.root)?.textContent, /nie ma prawa/);
    assert.equal(page.root.querySelector(".accounts-retry"), null);
    assert.equal(rows(page.root).length, 0);
    assert.deepEqual(stand.calls, [["listAccounts"]]);
  });
});

test("a 401 on the read goes to the page's signed-out handling once and shows no sentence of failure", async () => {
  await withPage(async (page) => {
    const stand = makeClient();
    stand.answers.listAccounts.push(refused(401, "unauthenticated"));
    const { signedOut } = await mount(page, stand.client);
    await settleAll();
    assert.equal(signedOut.length, 1);
    assert.equal(warning(page.root), null);
    assert.equal(rows(page.root).length, 0);
  });
});

// --- the buttons of a row -------------------------------------------------------------------

test("an account with the owner role has no „Zablokuj” and the other three buttons, and a player has all four", async () => {
  // decision: D-411 "Each account has four buttons: „Zablokuj” and „Odblokuj”, which block and unblock it as D-137 gives, and „Nadaj uprawnienie do poprzedniego zapisu” and „Odbierz uprawnienie do poprzedniego zapisu”, which grant and revoke the privilege as D-400 gives; an account with the owner role has no „Zablokuj”"
  await withPage(async (page) => {
    await mountList(page, [account(BOSS, { role: "owner" }), account(ONE)]);
    assert.deepEqual(buttonTexts(rowOf(page.root, BOSS)), [
      "Odblokuj",
      "Nadaj uprawnienie do poprzedniego zapisu",
      "Odbierz uprawnienie do poprzedniego zapisu",
    ]);
    assert.deepEqual(buttonTexts(rowOf(page.root, ONE)), [
      "Zablokuj",
      "Odblokuj",
      "Nadaj uprawnienie do poprzedniego zapisu",
      "Odbierz uprawnienie do poprzedniego zapisu",
    ]);
  });
});

test("of each pair of buttons the one that makes no sense for the state of the row is disabled", async () => {
  await withPage(async (page) => {
    await mountList(page, [
      account(ONE),
      account(TWO, { blocked: true, previousSaveAllowed: true }),
    ]);
    const disabled = (email) =>
      all(rowOf(page.root, email), ".accounts-actions button")
        .filter((button) => button.disabled)
        .map((button) => button.textContent);
    assert.deepEqual(disabled(ONE), [
      "Odblokuj",
      "Odbierz uprawnienie do poprzedniego zapisu",
    ]);
    assert.deepEqual(disabled(TWO), [
      "Zablokuj",
      "Nadaj uprawnienie do poprzedniego zapisu",
    ]);
  });
});

test("„Zablokuj” is a destructive button, and the confirmation's two buttons are a destructive one and a plain one, as in the confirmation of „Zacznij od nowa”", async () => {
  // decision: D-507 "„Zablokuj” of the list of accounts (D-411), which opens a confirmation, is a destructive button as well."
  // decision: D-411 "„Zablokuj” is a destructive button and opens a confirmation"
  await withPage(async (page) => {
    await mountList(page, [account(ONE)]);
    const block = buttonOf(page.root, "Zablokuj", ONE);
    assert.ok(block.classList.contains("destructive"));
    await press(block);
    const confirm = rowOf(page.root, ONE).querySelector(".accounts-confirm");
    const confirming = confirm.querySelector("button.destructive");
    assert.equal(confirming.textContent, "Tak, zablokuj");
    const withdraw = [...confirm.querySelectorAll("button")].find(
      (button) => button.textContent === "Wróć",
    );
    assert.ok(
      !withdraw.classList.contains("secondary"),
      "„Wróć” of the confirmation is no secondary action: D-275 gives that to an action under a form and to the link „Autorzy grafiki” alone",
    );
    assert.ok(!withdraw.classList.contains("destructive"));
  });
});

// --- the confirmation of „Zablokuj” -----------------------------------------------------------

test("the click on „Zablokuj” sends nothing and opens the confirmation with its one sentence of effects", async () => {
  // decision: D-411 "„Zablokuj” is a destructive button and opens a confirmation that says that the block ends the player's sessions in every browser and makes the links from emails useless, and that unblocking restores neither, and the other three operations act at once, with no confirmation"
  await withPage(async (page) => {
    const { calls } = await mountList(page, [account(ONE), account(TWO)]);
    await press(buttonOf(page.root, "Zablokuj", TWO));
    assert.deepEqual(
      calls,
      [["listAccounts"]],
      "only the read of the list so far",
    );
    const confirms = all(page.root, ".accounts-confirm");
    assert.equal(confirms.length, 1);
    assert.ok(
      rowOf(page.root, TWO).contains(confirms[0]),
      "the confirmation stands in the row that was clicked",
    );
    const sentence = confirms[0].querySelector(
      ".accounts-confirm-text",
    ).textContent;
    assert.match(sentence, /w każdej przeglądarce/);
    assert.match(sentence, /odnośniki z maili/);
    assert.match(sentence, /nie przywraca/);
    assert.equal(sentence.match(/[.!?]/g).length, 1, "one sentence");
  });
});

test("the confirmation sends the one block with the address of its row, and the list is read again", async () => {
  await withPage(async (page) => {
    const { calls, answers } = await mountList(page, [
      account(ONE),
      account(TWO),
    ]);
    const held = deferred();
    answers.blockAccount.push(held.promise);
    answers.listAccounts.push(
      ok([account(ONE), account(TWO, { blocked: true })]),
    );
    await press(buttonOf(page.root, "Zablokuj", TWO));
    const confirm = rowOf(page.root, TWO).querySelector(".accounts-confirm");
    await press(
      [...confirm.querySelectorAll("button")].find(
        (button) => button.textContent === "Tak, zablokuj",
      ),
    );
    // While the answer is awaited the confirmation is gone and „Zablokuj” waits, disabled, with its text.
    assert.equal(all(page.root, ".accounts-confirm").length, 0);
    const waiting = buttonOf(page.root, "Zablokuj", TWO);
    assert.ok(waiting.disabled);
    assert.equal(waiting.textContent, "Zablokuj");
    await inAct(() => held.resolve(ok("blocked")));
    await settleAll();
    assert.deepEqual(calls, [
      ["listAccounts"],
      ["blockAccount", TWO],
      ["listAccounts"],
    ]);
    assert.equal(all(page.root, ".accounts-confirm").length, 0);
    assert.equal(
      rowOf(page.root, TWO).querySelector(".accounts-state").textContent,
      "zablokowane",
    );
    assert.equal(
      rowOf(page.root, ONE).querySelector(".accounts-state").textContent,
      "odblokowane",
    );
  });
});

test("„Wróć” closes the confirmation, sends nothing and leaves the row as it was", async () => {
  await withPage(async (page) => {
    const { calls } = await mountList(page, [account(ONE)]);
    await press(buttonOf(page.root, "Zablokuj", ONE));
    const confirm = rowOf(page.root, ONE).querySelector(".accounts-confirm");
    await press(
      [...confirm.querySelectorAll("button")].find(
        (button) => button.textContent === "Wróć",
      ),
    );
    await settleAll();
    assert.deepEqual(calls, [["listAccounts"]]);
    assert.equal(all(page.root, ".accounts-confirm").length, 0);
    assert.equal(
      rowOf(page.root, ONE).querySelector(".accounts-state").textContent,
      "odblokowane",
    );
    assert.equal(
      page.document.activeElement,
      buttonOf(page.root, "Zablokuj", ONE),
      "focus is back on the control the player started from",
    );
  });
});

test("opening the confirmation moves focus to „Wróć”, and only one confirmation stands at a time", async () => {
  await withPage(async (page) => {
    await mountList(page, [account(ONE), account(TWO)]);
    await press(buttonOf(page.root, "Zablokuj", ONE));
    const first = rowOf(page.root, ONE).querySelector(".accounts-confirm");
    assert.equal(page.document.activeElement.textContent, "Wróć");
    assert.ok(first.contains(page.document.activeElement));
    await press(buttonOf(page.root, "Zablokuj", TWO));
    assert.equal(all(page.root, ".accounts-confirm").length, 1);
    assert.equal(
      rowOf(page.root, ONE).querySelector(".accounts-confirm"),
      null,
    );
    assert.ok(rowOf(page.root, TWO).querySelector(".accounts-confirm"));
  });
});

// --- the three operations that act at once -----------------------------------------------------

test("each of the other three buttons sends its one request at once, with the address of its row, and the list is read again", async () => {
  // decision: D-411 "„Zablokuj” is a destructive button and opens a confirmation that says that the block ends the player's sessions in every browser and makes the links from emails useless, and that unblocking restores neither, and the other three operations act at once, with no confirmation"
  await withPage(async (page) => {
    const cases = [
      [
        "Odblokuj",
        "unblockAccount",
        "unblocked",
        account(TWO, { blocked: true }),
      ],
      [
        "Nadaj uprawnienie do poprzedniego zapisu",
        "grantPreviousSave",
        "granted",
        account(TWO),
      ],
      [
        "Odbierz uprawnienie do poprzedniego zapisu",
        "revokePreviousSave",
        "revoked",
        account(TWO, { previousSaveAllowed: true }),
      ],
    ];
    for (const [text, method, outcome, second] of cases) {
      const { calls, answers, instance } = await mountList(page, [
        account(ONE),
        second,
      ]);
      answers[method].push(ok(outcome));
      answers.listAccounts.push(ok([account(ONE), account(TWO)]));
      await press(buttonOf(page.root, text, TWO));
      await settleAll();
      assert.deepEqual(
        calls,
        [["listAccounts"], [method, TWO], ["listAccounts"]],
        text,
      );
      await inAct(() => instance.dispose());
    }
  });
});

// --- waiting, focus and the answers that refuse -------------------------------------------------

test("while an operation waits its button is disabled and keeps its text, no other button of the list can be pressed, and focus comes back after the answer", async () => {
  await withPage(async (page) => {
    const { calls, answers } = await mountList(page, [
      account(ONE),
      account(TWO),
    ]);
    const held = deferred();
    answers.grantPreviousSave.push(held.promise);
    answers.listAccounts.push(
      ok([account(ONE), account(TWO, { previousSaveAllowed: true })]),
    );
    const grant = buttonOf(
      page.root,
      "Nadaj uprawnienie do poprzedniego zapisu",
      TWO,
    );
    grant.focus();
    await press(grant);
    assert.ok(grant.disabled, "the button that waits is disabled");
    assert.equal(grant.textContent, "Nadaj uprawnienie do poprzedniego zapisu");
    assert.ok(
      all(page.root, ".accounts-row button").every((button) => button.disabled),
      "no button of the list can be pressed while an answer is awaited",
    );
    // A second press of the disabled button, as a browser would not deliver, sends nothing.
    fire(grant, "click");
    assert.equal(
      calls.filter(([name]) => name === "grantPreviousSave").length,
      1,
    );

    await inAct(() => held.resolve(ok("granted")));
    await settleAll();
    assert.ok(
      buttonOf(page.root, "Zablokuj", ONE) &&
        !buttonOf(page.root, "Zablokuj", ONE).disabled,
      "the buttons are pressable again",
    );
    // The control the player started from now makes no sense for the row, so its counterpart has focus.
    assert.equal(
      page.document.activeElement,
      buttonOf(page.root, "Odbierz uprawnienie do poprzedniego zapisu", TWO),
    );
  });
});

test("the answer unknown-account is said in one sentence, and the list is read again", async () => {
  await withPage(async (page) => {
    const { calls, answers } = await mountList(page, [
      account(ONE, { blocked: true }),
      account(TWO),
    ]);
    answers.unblockAccount.push(refused(404, "unknown-account"));
    answers.listAccounts.push(ok([account(TWO)]));
    await press(buttonOf(page.root, "Odblokuj", ONE));
    await settleAll();
    assert.deepEqual(calls, [
      ["listAccounts"],
      ["unblockAccount", ONE],
      ["listAccounts"],
    ]);
    const sentence = warning(page.root);
    assert.match(sentence?.textContent, /nie ma/);
    assert.equal(
      sentence.textContent.match(/[.!?]/g).length,
      1,
      "one sentence",
    );
    assert.deepEqual(
      rows(page.root).map(
        (row) => row.querySelector(".accounts-email").textContent,
      ),
      [TWO],
      "the list stands as it was read again",
    );
  });
});

test("a block the server refuses for an owner is said in a sentence of its own after the confirmation", async () => {
  await withPage(async (page) => {
    const { calls, answers } = await mountList(page, [
      account(ONE),
      account(TWO),
    ]);
    answers.blockAccount.push(refused(409, "owner-not-blockable"));
    answers.listAccounts.push(
      ok([account(ONE), account(TWO, { role: "owner" })]),
    );
    await press(buttonOf(page.root, "Zablokuj", TWO));
    const confirm = rowOf(page.root, TWO).querySelector(".accounts-confirm");
    await press(
      [...confirm.querySelectorAll("button")].find(
        (button) => button.textContent === "Tak, zablokuj",
      ),
    );
    await settleAll();
    assert.deepEqual(calls, [
      ["listAccounts"],
      ["blockAccount", TWO],
      ["listAccounts"],
    ]);
    const sentence = warning(page.root);
    assert.match(sentence?.textContent, /właściciela/);
    assert.equal(
      sentence.textContent.match(/[.!?]/g).length,
      1,
      "one sentence",
    );
    assert.equal(
      buttonOf(page.root, "Zablokuj", TWO),
      null,
      "the row now has no „Zablokuj”",
    );
  });
});

test("a failed operation is said in one sentence in warning and the list is read again", async () => {
  await withPage(async (page) => {
    for (const failure of [UNREACHABLE, UNEXPECTED, refused(500, null)]) {
      const { calls, answers, instance } = await mountList(page, [
        account(ONE),
      ]);
      answers.grantPreviousSave.push(failure);
      answers.listAccounts.push(ok([account(ONE)]));
      const grant = buttonOf(
        page.root,
        "Nadaj uprawnienie do poprzedniego zapisu",
        ONE,
      );
      grant.focus();
      await press(grant);
      await settleAll();
      assert.deepEqual(calls, [
        ["listAccounts"],
        ["grantPreviousSave", ONE],
        ["listAccounts"],
      ]);
      const sentence = warning(page.root)?.textContent;
      assert.match(sentence, /Nie udało się/);
      assert.equal(sentence.match(/[.!?]/g).length, 1, "one sentence");
      const again = buttonOf(
        page.root,
        "Nadaj uprawnienie do poprzedniego zapisu",
        ONE,
      );
      assert.ok(!again.disabled, "the control can be used again");
      assert.equal(
        page.document.activeElement,
        again,
        "focus is on the control the player started from",
      );
      await inAct(() => instance.dispose());
    }
  });
});

test("an operation refused as owner-forbidden says the account has no right, and reads the list no more", async () => {
  await withPage(async (page) => {
    const { calls, answers } = await mountList(page, [account(ONE)]);
    answers.grantPreviousSave.push(refused(403, "owner-forbidden"));
    await press(
      buttonOf(page.root, "Nadaj uprawnienie do poprzedniego zapisu", ONE),
    );
    await settleAll();
    assert.deepEqual(calls, [["listAccounts"], ["grantPreviousSave", ONE]]);
    assert.match(warning(page.root)?.textContent, /nie ma prawa/);
  });
});

test("a 401 on an operation or on the read after it goes to the signed-out handling and reads nothing more", async () => {
  await withPage(async (page) => {
    {
      const { calls, answers, signedOut, instance } = await mountList(page, [
        account(ONE),
      ]);
      answers.grantPreviousSave.push(refused(401, "unauthenticated"));
      await press(
        buttonOf(page.root, "Nadaj uprawnienie do poprzedniego zapisu", ONE),
      );
      await settleAll();
      assert.equal(signedOut.length, 1);
      assert.deepEqual(calls, [["listAccounts"], ["grantPreviousSave", ONE]]);
      assert.equal(warning(page.root), null);
      await inAct(() => instance.dispose());
    }
    {
      const { answers, signedOut } = await mountList(page, [account(ONE)]);
      answers.grantPreviousSave.push(ok("granted"));
      answers.listAccounts.push(refused(401, "unauthenticated"));
      await press(
        buttonOf(page.root, "Nadaj uprawnienie do poprzedniego zapisu", ONE),
      );
      await settleAll();
      assert.equal(signedOut.length, 1);
      assert.equal(warning(page.root), null);
    }
  });
});

test("an answer that comes after the screen is taken down changes nothing and tells the page nothing", async () => {
  await withPage(async (page) => {
    const stand = makeClient();
    const held = deferred();
    stand.answers.listAccounts.push(held.promise);
    const { instance, signedOut } = await mount(page, stand.client);
    await inAct(() => instance.dispose());
    await inAct(() => held.resolve(refused(401, "unauthenticated")));
    await settleAll();
    assert.equal(signedOut.length, 0);
    assert.equal(page.root.children.length, 0, "the screen left the page");
  });
});

// --- the look in the sizes of the screens ---------------------------------------------------------

// Catches the title left in the size of a panel's heading, with a belt, or inside the card; the list
// left in a block that is no card; the labels of a row left in the size of the content.
test("the title „Panel właściciela” stands over the one card of the screen in the size of a title with no belt, and the card holds the list, its sentences and rows with labels in the size of a label", async () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  // decision: D-499 "In the browser view the role `accent`, amber, means that here the player acts or the game leads the player's eye, and it stands only in the uses this decision names."
  await withPage(async (page) => {
    const declared = styled(page);
    await mountList(page, [account(ONE), account(BOSS, { role: "owner" })]);
    const title = page.root.querySelector(".accounts-heading");
    assert.equal(declared(title, "font-size"), "var(--font-size-title)");
    assert.equal(declared(title, "color"), "var(--text-strong)");
    assert.equal(declared(title, "border-left", "border"), null, "no belt");
    assert.equal(
      title.classList.contains("section-heading"),
      false,
      "the title is no heading of a section",
    );
    const cards = all(page.root, ".card");
    assert.equal(cards.length, 1, "one section, one card");
    const [card] = cards;
    assert.equal(card.contains(title), false, "the title stands over the card");
    assert.equal(
      declared(card, "background-color", "background"),
      "var(--panel)",
    );
    assert.equal(
      declared(card, "border"),
      "var(--frame-width) solid var(--divider)",
    );
    assert.equal(declared(card, "border-radius"), "var(--radius-card)");
    assert.match(declared(card, "padding"), /var\(--card-padding\)/);
    assert.ok(card.contains(page.root.querySelector(".accounts-list")));
    for (const label of all(page.root, ".accounts-label")) {
      assert.equal(declared(label, "font-size"), "var(--font-size-label)");
      assert.equal(declared(label, "color"), "var(--text-label)");
    }
  });
});

// Catches a card that stands only once the list is read: the title and the card stand while the list is
// read, after a failed read and with no account, the sentences of those states in the card.
test("the card stands in every phase of the read, holding the line of the read, the sentence of a failure and the sentence of an empty list", async () => {
  await withPage(async (page) => {
    const stand = makeClient();
    const answer = deferred();
    stand.answers.listAccounts.push(answer.promise);
    const { instance } = await mount(page, stand.client);
    const cardHolding = (selector) =>
      all(page.root, ".card").filter((card) => card.querySelector(selector));
    assert.equal(cardHolding(".accounts-loading").length, 1, "reading");
    await inAct(() => answer.resolve(ok([])));
    await settleAll();
    assert.equal(cardHolding(".accounts-empty").length, 1, "no account");
    await inAct(() => instance.dispose());

    const failing = makeClient();
    failing.answers.listAccounts.push(UNREACHABLE);
    await mount(page, failing.client);
    await settleAll();
    assert.equal(cardHolding(".form-warning").length, 1, "failed");
    assert.equal(cardHolding(".accounts-retry").length, 1, "retry");
  });
});

/** The login card in a page that has the game's stylesheets, with a stand-in client no case calls. */
async function openLoginCard(page) {
  const declared = styled(page);
  let card = null;
  await inAct(() => {
    card = createAccountCard({
      client: {},
      sentence: null,
      signedIn() {},
      reset: null,
      failed: false,
      onUncaught() {},
    });
    page.root.append(card.element);
  });
  return { declared, card };
}

// Catches the login card left a block with its own padding and no corners, its sentence about the game
// in the size of the content, or a field, a button or a tab given the size of a dense place.
test("the login card is a card with its sentence about the game in the size of a description, its fields and buttons 40 px high with 16 px at the sides and its tabs 52 px", async () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    const { declared } = await openLoginCard(page);
    const card = page.root.querySelector(".account-card");
    assert.ok(card.classList.contains("card"), "the card of a section");
    assert.equal(
      declared(card, "background-color", "background"),
      "var(--panel)",
    );
    assert.equal(
      declared(card, "border"),
      "var(--frame-width) solid var(--divider)",
    );
    assert.equal(declared(card, "border-radius"), "var(--radius-card)");
    assert.match(declared(card, "padding"), /var\(--card-padding\)/);

    const name = card.querySelector("h1");
    assert.equal(declared(name, "font-size"), "var(--font-size-game-title)");
    const about = card.querySelector(".account-card-about");
    assert.equal(declared(about, "font-size"), "var(--font-size-detail)");
    assert.equal(declared(about, "color"), "var(--text-secondary)");

    for (const control of [
      ...all(card, ".input-field input"),
      card.querySelector("button[type=submit]"),
    ]) {
      assert.equal(declared(control, "min-height"), "var(--control-height)");
      assert.equal(
        declared(control, "padding"),
        "var(--space-2xs) var(--space-l)",
      );
    }
    for (const tab of all(card, ".tabs > .button.tab")) {
      assert.equal(declared(tab, "min-height"), "var(--tab-height)");
    }
    const label = card.querySelector(".input-field-label");
    assert.equal(declared(label, "font-size"), "var(--font-size-label)");
  });
});

// Catches the heading of a form left in the size of a panel's heading, drawn with the belt of a section,
// and the secondary action changed in its look or its size by the new sizes.
test("the heading of a form of the card is a title of 24 px with no belt, and the secondary actions keep their look", async () => {
  // decision: D-275 "An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card —, and „Pomiń” and „Pomiń samouczek”, which skip the steps of the tutorial beside the button that goes on in a step or a window of it (D-482), are secondary actions: underlined text in `text-secondary` without a frame, and a button still, since it changes the state of the screen and has no address."
  await withPage(async (page) => {
    const { declared } = await openLoginCard(page);
    const forgotten = [...page.root.querySelectorAll("button")].find(
      (button) => button.textContent === "Nie pamiętam hasła",
    );
    for (const secondary of [forgotten]) {
      assert.equal(declared(secondary, "color"), "var(--text-secondary)");
      assert.equal(declared(secondary, "text-decoration"), "underline");
      assert.match(declared(secondary, "border-left-width"), /^0(px)?$/);
      assert.match(declared(secondary, "padding-left"), /^0(px)?$/);
      assert.equal(declared(secondary, "font-size"), "var(--font-size-body)");
    }
    await press(forgotten);
    const heading = page.root.querySelector(".account-form h2");
    assert.equal(heading.textContent, "Nie pamiętam hasła");
    assert.equal(declared(heading, "font-size"), "var(--font-size-title)");
    assert.equal(declared(heading, "color"), "var(--text-strong)");
    assert.equal(declared(heading, "border-left", "border"), null, "no belt");
    assert.equal(heading.classList.contains("section-heading"), false);
    const back = [...page.root.querySelectorAll("button")].find(
      (button) => button.textContent === "Wróć do logowania",
    );
    assert.equal(declared(back, "color"), "var(--text-secondary)");
    assert.equal(declared(back, "text-decoration"), "underline");
    assert.match(declared(back, "padding-left"), /^0(px)?$/);
  });
});
