// The page on jsdom that the tests of the screens of the account and of the login card share
// (D-264, D-268): the page's clock, the held client of the account API, the fake address, the
// start of the page and the queries of its elements. Its first import is the harness, so that the
// limit and the window stand before react-dom loads, and it takes `assert` from there.
import {
  assert,
  fire,
  inAct,
  press,
  settle,
  typeInto,
  withPage,
} from "./page-document.mjs";
import { mock } from "node:test";
import { ABOUT } from "../../dist/browser/sim/data/about.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  settleDeath,
} from "../../dist/browser/sim/game.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { createProgram, pickProgram } from "../../dist/browser/sim/programs.js";
import { SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import {
  completedByAll,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/**
 * The intervals a game in the page keeps running: its clock and its saver's check every 30 real
 * seconds (D-207).
 */
export const GAME_INTERVALS = 2;

/** The real date the page's clock reads, unless a case moves it on; every document it saves holds it. */
export const CLOCK_MS = 1_760_000_000_000;

/**
 * Runs `body` on a window of its own, with Node's mocked intervals and the real date at
 * `CLOCK_MS`.
 */
export async function onPage(body) {
  await withPage(async ({ root }) => {
    // The window of jsdom is 1024 px wide, the phone layout; these cases drive the computer layout.
    Object.defineProperty(globalThis.window, "innerWidth", {
      value: 1280,
      configurable: true,
    });
    // The saver's retries wait on setTimeout; mocked, they run only when a case moves time on.
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const mockedSet = globalThis.setInterval;
    const mockedClear = globalThis.clearInterval;
    const live = new Set();
    globalThis.setInterval = (...args) => {
      const id = mockedSet(...args);
      live.add(id);
      return id;
    };
    globalThis.clearInterval = (id) => {
      live.delete(id);
      mockedClear(id);
    };
    try {
      await body({ root, intervals: live });
    } finally {
      globalThis.setInterval = mockedSet;
      globalThis.clearInterval = mockedClear;
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

/**
 * A stand-in for `performance` that a case moves by hand. The page's menu bar draws with React,
 * whose development build measures its renders through `measure` and `clearMeasures` of the
 * `performance` it finds, so the stand-in has both, and they do nothing.
 */
export const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/** The document of the window the running case has. */
export const pageDocument = () => globalThis.document;

export function all(root) {
  return [root, ...root.querySelectorAll("*")];
}

export const childrenOf = (element) => [...element.children];

/** Sends `form` inside act, as a browser does; true when the card stopped the page's navigation. */
export function sendForm(form) {
  assert.ok(form, "the form the case sends stands");
  return inAct(() => {
    const { Event } = globalThis.window;
    const submit = new Event("submit", { bubbles: true, cancelable: true });
    return !form.dispatchEvent(submit);
  });
}

export function byClass(root, name) {
  return all(root).filter((element) => element.classList.contains(name));
}

/** The elements of `tag` under `root`, in the order they stand. */
export const tagged = (root, tag) =>
  all(root).filter((element) => element.localName === tag);

export const inputsIn = (root) => tagged(root, "input");

export const formIn = (root) => tagged(root, "form")[0];

/** The card in the page; the page holds one at most. */
export const cardOf = (root) => byClass(root, "account-card")[0];

/**
 * The section of credits in `root` with its parts: the row of the collapser, the collapser and the
 * list of the credits; undefined where none stands.
 */
export function creditsIn(root) {
  const [section] = byClass(root, "credits-section");
  if (section === undefined) return undefined;
  return {
    section,
    row: byClass(section, "credits-row")[0],
    collapser: byClass(section, "collapser")[0],
    list: tagged(section, "ul")[0],
  };
}

/** Types into the fields of the form that stands, in their order. */
export async function fillIn(root, ...texts) {
  const inputs = inputsIn(root);
  assert.equal(inputs.length, texts.length, "as many fields as texts");
  for (const [index, text] of texts.entries())
    await typeInto(inputs[index], text);
}

/** Whether an element and every ancestor up to the page's body are shown. */
export function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === pageDocument().body) return true;
  }
  return false;
}

export function buttonNamed(root, text) {
  // Under the end-of-run window the header's buttons are hidden and the window has buttons of the
  // same names (D-368), so the one a player sees comes first.
  const named = all(root).filter(
    (element) =>
      element.localName === "button" &&
      (element.textContent === text ||
        element.getAttribute("aria-label") === text),
  );
  return named.find(shown) ?? named[0];
}

/** The button „Konto” of the menu bar, or undefined where the bar holds the game's name alone. */
export const accountButton = (root) => buttonNamed(root, "Konto");

export const menuIsOpen = (root) =>
  accountButton(root)?.getAttribute("aria-expanded") === "true";

/** Opens the menu „Konto” by a click if it stands closed; returns the button „Konto”. */
export async function openMenu(root) {
  const button = accountButton(root);
  assert.ok(button, "the bar holds „Konto”");
  if (!menuIsOpen(root)) await press(button);
  return button;
}

/** The button „Wyloguj”, which stands in the open menu „Konto” only: the menu is opened first. */
export async function logoutOf(root) {
  await openMenu(root);
  const button = buttonNamed(root, "Wyloguj");
  assert.ok(button, "the open menu holds „Wyloguj”");
  return button;
}

/** The sentences the menu „Konto” holds, in the order they stand; none while it is closed. */
export const menuSentences = (root) =>
  byClass(root, "account-menu-sentence").map(
    (sentence) => sentence.textContent,
  );

/**
 * The bar holds the game's name alone: no item and no „Konto”, so no „Wyloguj” can stand anywhere
 * (D-280).
 */
export function assertNameAloneOnBar(root, reason) {
  const bar = byClass(root, "menu-bar")[0];
  assert.ok(bar, `${reason}: the bar stands`);
  assert.deepEqual(
    byClass(bar, "menu-bar-name").map((name) => name.textContent),
    [ABOUT.name],
    reason,
  );
  assert.equal(byClass(bar, "menu-bar-item").length, 0, reason);
  assert.equal(accountButton(root), undefined, reason);
  assert.equal(buttonNamed(root, "Wyloguj"), undefined, reason);
}

export function shownAlerts(root) {
  return all(root).filter(
    (element) => element.getAttribute("role") === "alert" && shown(element),
  );
}

/** The texts of the page's sentences in `confirmation-notice`, on the card or above the game. */
export const noticeTexts = (root) =>
  byClass(root, "confirmation-notice")
    .filter(shown)
    .map((notice) => notice.textContent);

export function assertInOrder(root, elements) {
  const order = all(root);
  const places = elements.map((element) => order.indexOf(element));
  assert.ok(
    places.every(
      (place, index) =>
        place !== -1 && (index === 0 || place > places[index - 1]),
    ),
    `in the order asked for: ${places.join(", ")}`,
  );
}

/**
 * Every field and button under `root` with whether it is locked, as plain data, but the collapser of
 * the credits, which no lock holds (D-381) and which a case of its own reads.
 */
export const lockOf = (root) =>
  [...tagged(root, "input"), ...tagged(root, "button")]
    .filter((control) => control.closest(".credits-section") === null)
    .map((control) => control.disabled);

/** The game in the page: its program panel and its headquarters. */
export function gameShown(root) {
  return (
    byClass(root, "program-panel").length > 0 ||
    byClass(root, "headquarters").length > 0
  );
}

/**
 * The form the card stands in, under the name of its state: its heading, or the selected button of
 * the switch where it has none (D-259); with its inputs, button and warning.
 */
export function forms(root) {
  return Object.fromEntries(
    byClass(root, "account-form").map((section) => {
      const heading = childrenOf(section).find(
        (child) => child.localName === "h2",
      );
      const selected = all(section.parentElement).find(
        (element) => element.getAttribute("aria-pressed") === "true",
      );
      const form = all(section).find((element) => element.localName === "form");
      return [
        (heading ?? selected).textContent,
        {
          form,
          inputs: all(form).filter((element) => element.localName === "input"),
          labels: all(form).filter((element) => element.localName === "label"),
          button: all(form).find((element) => element.localName === "button"),
          warning: all(form).find(
            (element) => element.getAttribute("role") === "alert",
          ),
          note: all(form).find(
            (element) => element.getAttribute("role") === "status",
          ),
        },
      ];
    }),
  );
}

/** A client of the account API whose every answer the test gives when it chooses. */
export function heldClient() {
  const calls = [];
  const call =
    (name) =>
    (...args) =>
      new Promise((resolve) => calls.push({ name, args, answer: resolve }));
  return {
    calls,
    client: {
      register: call("register"),
      login: call("login"),
      requestPasswordReset: call("requestPasswordReset"),
      currentAccount: call("currentAccount"),
      logout: call("logout"),
      confirmEmail: call("confirmEmail"),
      sendConfirmationMessage: call("sendConfirmationMessage"),
      setPassword: call("setPassword"),
      loadSavedGame: call("loadSavedGame"),
      saveGame: call("saveGame"),
    },
    /** Gives the answer to the oldest call still waiting of the given name. */
    async answer(name, result) {
      const index = calls.findIndex((entry) => entry.name === name);
      assert.notEqual(index, -1, `no ${name} call is waiting`);
      const [entry] = calls.splice(index, 1);
      entry.answer(result);
      await settle();
    },
  };
}

export const ACCOUNT = {
  ok: true,
  value: {
    id: "a1",
    email: "ala@example.com",
    emailConfirmed: true,
    previousSaveAllowed: false,
  },
};
export const UNCONFIRMED_ACCOUNT = {
  ok: true,
  value: {
    id: "a1",
    email: "ala@example.com",
    emailConfirmed: false,
    previousSaveAllowed: false,
  },
};
export const NO_SESSION = {
  ok: false,
  failure: {
    kind: "refused",
    status: 401,
    code: "unauthenticated",
    message: "Sesja wygasła.",
  },
};
export const NO_CONNECTION = {
  ok: false,
  failure: {
    kind: "unreachable",
    reason: "network",
    message: "Brak połączenia.",
  },
};
/** The server's answer that the account has no saved game state. */
export const NO_SAVE = { ok: true, value: null };

/**
 * The page address with a fragment the test sets, counting how often it is cleared and how often
 * the page asks to reload, and with a history of its own: `go` adds an entry after the current one and drops those after it, as a
 * browser does, `replace` changes the current entry, and `back` and `forward` move along it and
 * tell every listener, as the browser's back and forward buttons do through `hashchange`.
 */
export function fakeAddress(hash = "") {
  const listeners = new Set();
  const address = {
    entries: [hash],
    index: 0,
    cleared: 0,
    reloaded: 0,
    get current() {
      return address.entries[address.index];
    },
    hash: () => address.current,
    clearFragment() {
      address.cleared += 1;
      address.entries[address.index] = "";
    },
    go(next) {
      address.entries.splice(address.index + 1);
      address.entries.push(next);
      address.index += 1;
    },
    replace(next) {
      address.entries[address.index] = next;
    },
    reload() {
      address.reloaded += 1;
    },
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    /** How many listeners the page keeps on the address. */
    listening: () => listeners.size,
    /** A click on a link to `next`: a new entry, and every listener told, as `hashchange` does. */
    follow(next) {
      address.go(next);
      for (const listener of listeners) listener();
    },
    back() {
      assert.ok(address.index > 0, "there is an entry to go back to");
      address.index -= 1;
      for (const listener of listeners) listener();
    },
    forward() {
      assert.ok(
        address.index < address.entries.length - 1,
        "there is an entry to go forward to",
      );
      address.index += 1;
      for (const listener of listeners) listener();
    },
  };
  return address;
}

export async function startPage(held, address = fakeAddress()) {
  const { startApp } = await import("../../dist/browser/view/app.js");
  const { noScene } = await import("../../dist/browser/view/run-screen.js");
  // A host of the cases' own, which shows nothing: the page's own asks jsdom for a canvas it has not.
  const { host } = noScene();
  // A page opened by a reset link places the card as it starts, and a mount goes through act.
  await inAct(() =>
    startApp(pageDocument().body, held.client, address, "", host),
  );
  await settle();
}

export async function signedOutPage(held) {
  await startPage(held);
  await held.answer("currentAccount", NO_SESSION);
  return forms(pageDocument().body);
}

/** The signed-out page with „Załóż konto” opened by the switch. */
export async function registerPage(held) {
  await signedOutPage(held);
  await press(buttonNamed(pageDocument().body, "Załóż konto"));
  return forms(pageDocument().body)["Załóż konto"];
}

/** The sentence the page shows for an address that has no valid form. */
export const ADDRESS_SENTENCE = "Podaj adres e-mail w postaci nazwa@domena.";

export const INVALID_LINK = {
  ok: false,
  failure: {
    kind: "refused",
    status: 400,
    code: "invalid-link",
    message: "Odnośnik jest nieważny albo wygasł.",
  },
};

export const RESET_TOKEN = "cmVzZXRyZXNldHJlc2V0cmVzZXRyZXNldHJlc2V0cmVzZXQ";
export const RESET_LINK = `#reset-password=${RESET_TOKEN}`;
export const NEW_PASSWORD = "nowe hasło 123";
export const CHANGED = { ok: true, value: null };

/** The names of the client's calls still waiting, oldest first. */
export const waitingCalls = (held) => held.calls.map((entry) => entry.name);

/** Signs the signed-out page in as `account`: fills the card's form, sends it and gives the answer. */
export async function signIn(held, account) {
  const page = pageDocument().body;
  await fillIn(page, account.value.email, "dwanaście znaków");
  await sendForm(forms(page)["Zaloguj się"].form);
  await held.answer("login", account);
}

export const TOKEN = "Zm9vYmFyZm9vYmFyZm9vYmFyZm9vYmFyZm9vYmFyZm9vYmE";
export const LINK = `#confirm-email=${TOKEN}`;
export const CONFIRMED = { ok: true, value: null };

export function noticeOf(root) {
  return byClass(root, "confirmation-notice").filter(shown);
}

/**
 * The page's sentences shown under `root` — a confirmation's and a refused load's — in the order of
 * the document, wherever the page places them.
 */
export const shownSentences = (root) =>
  all(root).filter(
    (element) =>
      (element.classList.contains("confirmation-notice") ||
        element.classList.contains("page-notice")) &&
      shown(element),
  );

/** The page's `<main>`, the place of the screen. */
export const mainOf = (root) =>
  childrenOf(root).find((child) => child.localName === "main");

/** The game's element, which holds its screens (D-280). */
export const gameElementOf = (root) => byClass(root, "game-view")[0];

/** The page's sentence in the card, above its switch and form (D-261). */
export function assertAboveTheForm(root, notice) {
  const card = cardOf(root);
  assert.ok(card?.contains(notice), "the sentence stands in the card");
  assertInOrder(card, [notice, tagged(card, "button")[0], formIn(card)]);
}

export const resetFormOf = (root) => forms(root)["Ustaw nowe hasło"];

/** Types the new password twice into the form. */
export async function fillReset(
  form,
  password = NEW_PASSWORD,
  repeated = password,
) {
  await typeInto(form.inputs[0], password);
  await typeInto(form.inputs[1], repeated);
}

/** The sentences the page puts above its screen, in order, with their roles. */
export function pageSentences(root) {
  return all(root)
    .filter(
      (element) =>
        shown(element) &&
        (element.classList.contains("confirmation-notice") ||
          element.classList.contains("page-notice")),
    )
    .map((element) => [
      element.textContent,
      element.classList.contains("positive") ? "positive" : "warning",
    ]);
}

export const OUTDATED = "Gra została zaktualizowana. Odśwież stronę.";

/** The version of the shape of the saved game state this game writes and loads (D-206). */
export const VERSION = SAVED_GAME_VERSION;

/** The moment the saves the server hands back were saved at; the load refuses a document without one. */
export const SAVED_MS = CLOCK_MS - 60_000;
/** A new game with Ala in its team. */
export const newWithCharacter = () => createCharacter(newGame(), "Ala").state;
/**
 * The same game with Skraj lasu solved, which opens Las, and the hints of the tutorial that stand at a first visit of
 * Siedziba, Postać and Mapy, at the first skills and at the first map run counted as shown (D-482): the cases here are
 * about the screens, and a step or a window standing over them would take their focus, hold them out of reach and
 * add a save, and a first map run that is not counted begins paused (D-519).
 */
export const withCharacter = () => {
  const state = withEdgeSolved(newWithCharacter());
  return {
    ...state,
    hints: {
      ...state.hints,
      shown: [
        "headquartersSteps",
        "characterSteps",
        "mapsSteps",
        "skillsWindow",
        "firstRunWindow",
        "firstRunSteps",
      ],
    },
  };
};
/** A game whose map run passes: Ala sent to the forest at the real date 0, unpaused. */
export const passing = () =>
  send(withCharacter(), { mapId: "forest", characterId: 1 }, 0).state;
/** A game state as plain JSON, as it travels in a save. */
export const plain = (state) => JSON.parse(JSON.stringify(state));
/** The server's answer holding a save of `game` at `revision`, stamped at its save (D-248). */
export const saveOf = (game, revision, version = VERSION) => ({
  ok: true,
  value: { version, revision, game: plain({ ...game, saveTimeMs: SAVED_MS }) },
});
/** What the page sends to save `game` on the basis of `basedOn`, stamped by the clock (D-248). */
export const submission = (game, basedOn) => ({
  version: VERSION,
  basedOn,
  game: plain({ ...game, saveTimeMs: CLOCK_MS }),
});

/** The arguments of the oldest call of `name` still waiting. */
export function argsOf(held, name) {
  const entry = held.calls.find((call) => call.name === name);
  assert.ok(entry, `no ${name} call is waiting`);
  return entry.args;
}

/**
 * The page signed in as ALA with her save of a passing map run at revision 4; the player picks 4×,
 * and the save of that answers that there is no session. Returns the state that save carried.
 */
export async function expiredPage(held) {
  await startPage(held);
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", saveOf(passing(), 4));
  await press(buttonNamed(pageDocument().body, "4×"));
  await settle();
  // The map run came back paused (D-212), and the pace is the player's change.
  const kept = { ...passing(), paused: true, pace: 4 };
  assert.deepEqual(argsOf(held, "saveGame"), [submission(kept, 4)]);
  await held.answer("saveGame", { kind: "signed-out" });
  return kept;
}

/**
 * A fault of the code inside the real load, for as long as it lasts, its error quoting `quoted`: a
 * language function fails on the saved document alone, which no value of a document can make it do.
 * Returns what `console.error` got meanwhile and the way to end the fault.
 */
export function faultInLoad(quoted) {
  const ownKeys = Reflect.ownKeys;
  const error = mock.method(console, "error", () => {});
  Reflect.ownKeys = (value) => {
    if (Object.hasOwn(value, "version") && Object.hasOwn(value, "game"))
      throw new TypeError(`a fault of the code at ${quoted}`);
    return ownKeys(value);
  };
  return {
    lines: () => error.mock.calls.map((call) => call.arguments.join(" ")),
    end() {
      Reflect.ownKeys = ownKeys;
      error.mock.restore();
    },
  };
}

/** The page signed in with a loaded map run, „Wyloguj” of the open menu clicked; returns the button. */
export async function loggingOutPage(held) {
  await startPage(held);
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", saveOf(passing(), 4));
  const logout = await logoutOf(pageDocument().body);
  await press(logout);
  assert.equal(logout.textContent, "Wylogowywanie…");
  assert.deepEqual(argsOf(held, "saveGame"), [
    submission({ ...passing(), paused: true }, 4),
  ]);
  return logout;
}

// --- what the tests of the saved game state and of the screens by address share ----------------

export const CONFLICT =
  "Gra została zapisana w innej przeglądarce. Wczytano ten zapis.";
export const OTHER_VERSION =
  "Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.";

/** The version before `VERSION`, which D-206 makes another version: the save of a game whose team held its one resurrection as a moment of readiness. */
export const OLDER_VERSION = SAVED_GAME_VERSION - 1;

/**
 * A game whose map run ended in Ala's death, the pause of each discovery lifted by the player, the
 * death settled as the game's clock settles it; the load refuses a death unsettled (D-221).
 */
/** The map run of `start`, Ala's passing one unless given, ended in a death, settled. */
export function ended(start = passing()) {
  let state = start;
  for (let round = 0; round < 50 && !mapRunEnded(state.run); round += 1)
    state = advanceMinutes(setPaused(state, false).state, 5000).state;
  assert.ok(state.run.death, "precondition: the map run ended in a death");
  return settleDeath(state, 1_760_000_000_000).state;
}

/** The header's line of saving, or null while it says nothing. */
export function saveLine(root) {
  const header = childrenOf(root).find((child) => child.localName === "header");
  return byClass(header, "save-line").find(shown) ?? null;
}

/** Ala in the team and a second program, „Program 2”, on the list. */
export const twoPrograms = () => createProgram(withCharacter()).state;
/** Ala's map run of the forest under program 1, paused, as a loaded map run comes back. */
export const pausedRun = () =>
  setPaused(
    send(twoPrograms(), { mapId: "forest", characterId: 1, programId: 1 }, 0)
      .state,
    true,
  ).state;

/** The input the page names `label` for assistive technology. */
export function inputLabelled(root, label) {
  const input = all(root).find(
    (element) =>
      element.localName === "input" &&
      element.getAttribute("aria-label") === label,
  );
  assert.ok(input, `a field „${label}” stands`);
  return input;
}

/** The button the page names `label` for assistive technology. */
export function buttonLabelled(root, label) {
  const button = all(root).find(
    (element) =>
      element.localName === "button" &&
      element.getAttribute("aria-label") === label,
  );
  assert.ok(button, `a button „${label}” stands`);
  return button;
}

/** The two programs with Ala's eating tree known and its first threshold, 15, reached. */
export const eatingPoint = () => {
  const state = twoPrograms();
  return {
    ...state,
    understanding: { ...state.understanding, trees: ["eating"] },
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: { ...character.skills, eating: { practice: 15, ranks: {} } },
      })),
    },
  };
};

/** The select list the page names `label` for assistive technology. */
export const listLabelled = (root, label) =>
  all(root).find(
    (element) =>
      element.localName === "select" &&
      element.getAttribute("aria-label") === label,
  );

export function pickOn(list, value) {
  list.value = value;
  fire(list, "change");
}

/** Ala with the forest solved and the second program picked on her row (D-170). */
export const solvedAla = () =>
  pickProgram(
    completedByAll({
      ...twoPrograms(),
      solvedMaps: ["forestEdge", "forest"],
    }),
    1,
    2,
  ).state;

/** The screen Programy, shown or not. */
export const programsScreenOf = (root) => byClass(root, "programs-screen")[0];

/** The row of the character named `name` in the headquarters under `root`. */
export function rowOf(root, name) {
  const row = byClass(root, "team-member").find(
    (candidate) =>
      byClass(candidate, "team-member-name")[0].textContent === name,
  );
  assert.ok(row, `a row of ${name} stands`);
  return row;
}

/** The card „Wyślij na wyprawę” of the page of a map of the screen Mapy under `root`. */
export function sendCardOf(root) {
  const [card] = byClass(root, "send-card");
  assert.ok(card, "the card „Wyślij na wyprawę” stands");
  return card;
}

/** The tile of the character named `name` in the card `card`, the button of its pick. */
export function tileOf(card, name) {
  const tile = byClass(card, "pick-tile").find(
    (candidate) => byClass(candidate, "pick-cell-name")[0].textContent === name,
  );
  assert.ok(tile, `a tile of ${name} stands in the card`);
  return tile;
}

/** The line under the name on the tile of the character named `name`: where it is, and the resurrection. */
export const tileLineOf = (card, name) =>
  byClass(tileOf(card, name), "pick-cell-line")[0];

/** Ala, the first character, and Ola, the second, with the forest solved and Ala in an earning loop in it. */
export function alaLoopingOlaFree() {
  const solved = { ...eatingPoint(), solvedMaps: ["forestEdge", "forest"] };
  const team = completedByAll(createCharacter(solved, "Ola").state);
  return startLoop(team, { mapId: "forest", characterId: 1 }, 5).state;
}

/**
 * The game of `state` built in the page without the account page around it, as a reload at
 * `address` builds it; its element stands in the body.
 */
export async function viewOf(state, address = fakeAddress()) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const held = heldClient();
  const view = await inAct(() =>
    createGameView({
      client: held.client,
      state,
      revision: 1,
      address,
      entry: "address",
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  pageDocument().body.append(view.element);
  return { view, held };
}

/** The one screen of the game that shows, by what stands on it; null while none does. */
export function shownScreen(root) {
  const shows = (name) => {
    const element = byClass(root, name)[0];
    return element !== undefined && shown(element);
  };
  if (shows("character-screen")) return "character";
  if (shows("maps-screen")) return "maps";
  if (shows("run-screen")) return "run";
  if (shows("headquarters")) return "headquarters";
  if (shows("programs-screen")) return "programs";
  if (shows("knowledge-view")) return "knowledge";
  return null;
}

/** A click on the link to `hash`, inside act: the bar redraws at a change of screen. */
export const follow = (address, hash) => inAct(() => address.follow(hash));

/** The page signed in by a reload at `hash`, with `game` as the account's save at revision 4. */
export async function reloadedAt(held, hash, game) {
  const address = fakeAddress(hash);
  await startPage(held, address);
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", saveOf(game, 4));
  return address;
}

/** The address of the screen of the map run of character 1. */
export const RUN_ADDRESS = "#/postac/1/przejscie";
