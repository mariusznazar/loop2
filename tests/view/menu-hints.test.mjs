// The shared button „Pokaż podpowiedzi od nowa” in the menu „Konto” (D-280, D-285) on jsdom through
// tests/view/page-document.mjs (D-264): which controls the open menu holds for each account, how the
// button looks and what a click hands the page and leaves on the menu. Its place in the Tab order of
// the whole bar is held by menu-bar.test.mjs; real focus and rendering are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createMenuBar } from "../../dist/browser/view/menu-bar.js";

// --- the page ------------------------------------------------------------------------------

const SIGNED_IN = { id: "a1", email: "ala@example.com", emailConfirmed: true };
const UNCONFIRMED = { ...SIGNED_IN, emailConfirmed: false };
const OWNER = { ...SIGNED_IN, role: "owner" };
const HEADQUARTERS = { kind: "headquarters" };
const NO_LOGOUT = { waiting: false, sentence: null, unavailable: false };
const PANEL_TEXT = "Panel właściciela";
const RESTORE = "Pokaż podpowiedzi od nowa";
const RESTORE_SENTENCE = "Podpowiedzi wrócą, gdy przyjdzie ich chwila.";

function propsOf(overrides = {}) {
  return {
    account: SIGNED_IN,
    screen: HEADQUARTERS,
    returnEntry: null,
    registrationMessage: null,
    logout: NO_LOGOUT,
    ...overrides,
  };
}

/** A client that never answers; no case here sends a message. */
const SILENT_CLIENT = {
  sendConfirmationMessage: () => new Promise(() => {}),
};

/** Builds the bar in the page's body; `restores` and `logouts` count what the bar handed the page. */
async function openBar({ root }, { props = propsOf() } = {}) {
  const restores = [];
  const logouts = [];
  let bar = null;
  await inAct(() => {
    bar = createMenuBar({
      client: SILENT_CLIENT,
      onLogout: () => {
        logouts.push(true);
      },
      onRestoreHints: () => {
        restores.push(true);
      },
      props,
    });
    root.prepend(bar.element);
  });
  return { bar, restores, logouts };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const buttonNamed = (root, text) =>
  all(root, "button").find((button) => button.textContent === text);
const isOpen = (root) =>
  buttonNamed(root, "Konto").getAttribute("aria-expanded") === "true";
const blockOf = (root) => root.querySelector(".account-menu-block");
const sentenceOf = (root) => root.querySelector(".account-menu-sentence");
const isWarning = (sentence) => sentence.classList.contains("warning");

test("every account's menu holds „Pokaż podpowiedzi od nowa” after „Wyślij ponownie” where that stands and right above „Wyloguj”, which stays last", async () => {
  // decision: D-280 "The menu „Konto” of every account holds the button „Pokaż podpowiedzi od nowa” too, after „Wyślij ponownie” where that button stands and right above „Wyloguj”, which stays last, and the button brings back every hint of the tutorial (D-482)."
  // Fault: the button missing for one kind of account, or standing after „Wyloguj”, or above „Wyślij ponownie”.
  const cases = [
    [SIGNED_IN, ["Pokaż podpowiedzi od nowa", "Wyloguj"]],
    [UNCONFIRMED, ["Wyślij ponownie", "Pokaż podpowiedzi od nowa", "Wyloguj"]],
    [OWNER, [PANEL_TEXT, "Pokaż podpowiedzi od nowa", "Wyloguj"]],
  ];
  for (const [account, expected] of cases) {
    await withPage(async (page) => {
      await openBar(page, { props: propsOf({ account }) });
      await press(buttonNamed(page.root, "Konto"));
      const controls = all(blockOf(page.root), "a, button").map(
        (each) => each.textContent,
      );
      assert.deepEqual(controls, expected);
    });
  }
});

test("„Pokaż podpowiedzi od nowa” is a shared plain button, drawn as „Wyloguj” is", async () => {
  // decision: D-280 "The menu „Konto” of every account holds the button „Pokaż podpowiedzi od nowa” too, after „Wyślij ponownie” where that button stands and right above „Wyloguj”, which stays last, and the button brings back every hint of the tutorial (D-482)."
  // Fault: the item drawn as a link or in another kind of button (secondary, main), so it looks like an action of its own and not the plain shared button of the menu.
  await withPage(async (page) => {
    await openBar(page);
    await press(buttonNamed(page.root, "Konto"));
    const restore = buttonNamed(blockOf(page.root), RESTORE);
    const logout = buttonNamed(blockOf(page.root), "Wyloguj");
    assert.ok(restore, "the button stands");
    assert.equal(restore.className, logout.className);
  });
});

test("„Pokaż podpowiedzi od nowa” is never disabled, neither while „Wyloguj” waits nor while the page says it is unavailable", async () => {
  // decision: D-285 "After a click on „Pokaż podpowiedzi od nowa” (D-280) the menu stays open too, and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under that button in `text-secondary` until the player closes the menu; the button is never disabled."
  // Fault: the button taking „Wyloguj”'s state of waiting or unavailability and being disabled with it.
  await withPage(async (page) => {
    const { bar } = await openBar(page);
    await press(buttonNamed(page.root, "Konto"));
    for (const logout of [
      { waiting: true, sentence: null, unavailable: false },
      { waiting: false, sentence: null, unavailable: true },
    ]) {
      await inAct(() => {
        bar.update(propsOf({ logout }));
      });
      const restore = buttonNamed(blockOf(page.root), RESTORE);
      assert.ok(restore, "the button stands");
      assert.equal(restore.disabled, false);
    }
  });
});

test("a click on „Pokaż podpowiedzi od nowa” hands the page one request and leaves the menu open", async () => {
  // decision: D-285 "After a click on „Pokaż podpowiedzi od nowa” (D-280) the menu stays open too, and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under that button in `text-secondary` until the player closes the menu; the button is never disabled."
  // Fault: a click that asks the page nothing or twice, asks for a logout, or closes the menu.
  await withPage(async (page) => {
    const { restores, logouts } = await openBar(page);
    await press(buttonNamed(page.root, "Konto"));
    await press(buttonNamed(page.root, RESTORE));
    assert.equal(restores.length, 1, "one request to the page");
    assert.equal(logouts.length, 0, "no logout asked");
    assert.equal(isOpen(page.root), true, "the menu stays open");
  });
});

test("after the click „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under the button in text-secondary until the menu closes, and is gone when it opens again", async () => {
  // decision: D-285 "After a click on „Pokaż podpowiedzi od nowa” (D-280) the menu stays open too, and „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under that button in `text-secondary` until the player closes the menu; the button is never disabled."
  // Fault: the sentence standing before the click, above the button, as a warning, or still there after the menu closed and opened again.
  await withPage(async (page) => {
    await openBar(page);
    await press(buttonNamed(page.root, "Konto"));
    assert.equal(sentenceOf(page.root), null, "no sentence before the click");
    await press(buttonNamed(page.root, RESTORE));
    const sentence = sentenceOf(page.root);
    assert.ok(sentence, "the sentence stands");
    assert.equal(sentence.textContent, RESTORE_SENTENCE);
    assert.equal(
      isWarning(sentence),
      false,
      "a sentence of an outcome, not a warning",
    );
    assert.ok(
      buttonNamed(page.root, RESTORE).compareDocumentPosition(sentence) &
        globalThis.window.Node.DOCUMENT_POSITION_FOLLOWING,
      "the sentence stands under the button",
    );
    await press(buttonNamed(page.root, "Konto"));
    assert.equal(isOpen(page.root), false, "the menu closes");
    await press(buttonNamed(page.root, "Konto"));
    assert.equal(isOpen(page.root), true, "the menu opens again");
    assert.equal(sentenceOf(page.root), null, "the sentence is gone");
  });
});
