// The acts of the screen of a map run in the phone layout (D-515, D-336, D-173, D-370, D-501) on jsdom
// through tests/view/page-document.mjs (D-264): the game view is built as the page builds it, in a
// window of the width of a phone or of a computer, and the acts are driven through the buttons the
// player presses. What the cases hold is that the game gives the screen the layout of the page, that
// „Zakończ” and a click on „Teraz” that names a rule pick „Program” before the question and the rule
// stand in sight, and where the focus goes after „Restart” from the menu „⋯” and from the end-of-run
// window, after „✕” and Escape. Where each part stands in the window, how the bar of the tabs keeps to
// the top of the window and what a real touch does are the browser's to check (the rule Two layouts and
// one threshold between them of the styleguide). Every comparison is of plain data or of a handful of
// words (D-268).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
  settleDeath,
} from "../../dist/browser/sim/game.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

// --- the page on jsdom --------------------------------------------------------------------------

/** The real date the page's clock reads. */
const CLOCK_MS = 1_760_000_000_000;
const RUN_ADDRESS = "#/postac/1/przejscie";
/** A page area of the phone layout, as a phone held upright gives it, and one of the computer layout. */
const PHONE = 360;
const COMPUTER = 1300;
const PHONE_TABS = ["Program", "Kronika", "Plecak", "Teren"];

/** A stand-in for `performance` that a case moves by hand (the page's React measures through it). */
const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/** Runs `body` on a window of its own with Node's mocked timers and the real date at `CLOCK_MS`. */
async function onPage(body) {
  await withPage(async ({ root }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => 0),
    });
    try {
      await body({ root });
    } finally {
      Object.defineProperty(globalThis, "performance", saved);
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

const all = (root) => [root, ...root.querySelectorAll("*")];
const byClass = (root, name) =>
  all(root).filter((element) => element.classList.contains(name));
const pageDocument = () => globalThis.document;

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === pageDocument().body) return true;
  }
  return false;
}

const buttonIn = (root, text) =>
  all(root).find(
    (element) =>
      element.localName === "button" &&
      (element.textContent === text ||
        element.getAttribute("aria-label") === text),
  );

/** Sets the width of the page area the way a browser reports it, and tells the page of a resize. */
function widthIs(width) {
  const { window } = globalThis;
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  return inAct(() => window.dispatchEvent(new window.Event("resize")));
}

/** The address of the page with a history of its own, as the page's tests build it. */
function fakeAddress(hash) {
  const listeners = new Set();
  const address = {
    entries: [hash],
    index: 0,
    hash: () => address.entries[address.index],
    go(next) {
      address.entries.splice(address.index + 1);
      address.entries.push(next);
      address.index += 1;
    },
    replace(next) {
      address.entries[address.index] = next;
    },
    reload: () => undefined,
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    follow(next) {
      address.go(next);
      for (const listener of listeners) listener();
    },
  };
  return address;
}

/** The game of `state` built in the page at `RUN_ADDRESS` in a window `width` px wide. */
async function viewOf(state, width = PHONE) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  Object.defineProperty(globalThis.window, "innerWidth", {
    value: width,
    configurable: true,
  });
  const address = fakeAddress(RUN_ADDRESS);
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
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
  return { view, address };
}

const heldState = (view) => inAct(() => view.keep().document.game);
const follow = (address, hash) => inAct(() => address.follow(hash));
const runScreenOf = (root) => byClass(root, "run-screen")[0];
const headerOf = (root) => byClass(runScreenOf(root), "run-header")[0];
const windowOf = (root) => byClass(runScreenOf(root), "end-window").find(shown);
const questionOf = (root) =>
  byClass(runScreenOf(root), "end-question").find(shown);
const panelOf = (root) => byClass(runScreenOf(root), "program-panel")[0];
/** „⋯” of the header, and the actions of its menu, which stand only while it is open. */
const moreOf = (root) => buttonIn(headerOf(root), "Więcej");
/** The tab buttons of every bar of the screen, by their names before the counters. */
const tabButtons = (root) =>
  byClass(runScreenOf(root), "tabs").flatMap((bar) => [...bar.children]);
const barsOf = (root) =>
  byClass(runScreenOf(root), "tabs").map((bar) =>
    [...bar.children].map((tab) => tab.firstChild.textContent),
  );
const tabNamed = (root, name) =>
  tabButtons(root).find((tab) => tab.firstChild.textContent === name);
const pickedTab = (root) =>
  tabButtons(root)
    .filter((tab) => tab.getAttribute("aria-pressed") === "true")
    .map((tab) => tab.firstChild.textContent);

/** Presses „⋯” and then the action of its menu named `text`. */
async function fromMenu(root, text) {
  await press(moreOf(root));
  await press(buttonIn(headerOf(root), text));
}

/** Presses the key `name` on `target` inside act, as a keyboard does. */
function key(target, name) {
  const { KeyboardEvent } = globalThis.window;
  return inAct(() =>
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key: name, bubbles: true }),
    ),
  );
}

/** A recorder of what the screen scrolls, with whether the row stood shown at the scroll. */
function recordScrolls() {
  const scrolls = [];
  globalThis.window.Element.prototype.scrollIntoView =
    function scrollIntoView() {
      scrolls.push(shown(this));
    };
  return scrolls;
}

// --- the states ---------------------------------------------------------------------------------

const SENT = { mapId: "forest", characterId: 1, programId: 1 };
/** Ala with „Program”, whose one rule is „Zawsze → Eksploruj”, and „Program 2” on the list. */
const twoPrograms = () =>
  createProgram(
    createCharacter(
      setProgram(
        withEdgeSolved(newKnowingGame()),
        programFromRules({
          condition: { kind: "always" },
          action: { kind: "explore" },
        }),
      ).state,
      "Ala",
    ).state,
  ).state;
/** Ala's map run of the forest under program 1, going on, the copy the program as it stands. */
const going = () => send(twoPrograms(), SENT, 0).state;
/** The same map run some game minutes on, so that „Teraz” names a rule of the program. */
const underway = () => advanceMinutes(going(), 3).state;
/** The copy's group renamed „Zmieniony”: a change of the copy alone, so the copy holds unsaved changes. */
const renamed = (state) => {
  const program = structuredClone(state.run.copy.program);
  program.groups[0].name = "Zmieniony";
  return setProgram(state, program).state;
};
/** The map run of `start` ended in Ala's death, the pauses of discoveries lifted, the death settled. */
function dead(start) {
  let state = start;
  for (let round = 0; round < 50 && !mapRunEnded(state.run); round += 1)
    state = advanceMinutes(setPaused(state, false).state, 5000).state;
  assert.ok(state.run.death, "precondition: the map run ended in a death");
  return settleDeath(state, CLOCK_MS).state;
}

// --- the layout of the page in the game ---------------------------------------------------------

// D-396, D-515. Catches a game that gives the screen no layout of the page, so that the screen stands
// in the computer layout in a window of a phone, and a layout read once at the build and not followed.
test("the game shows the phone layout in a window under 1280 px and the computer layout from it on, and follows the width of the window", async () => {
  // decision: D-396 "A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout"
  await onPage(async ({ root }) => {
    const { view } = await viewOf(going(), COMPUTER);
    assert.deepEqual(barsOf(root), [["Kronika", "Teren"]]);
    assert.equal(moreOf(root), undefined, "the header of the computer");
    await widthIs(PHONE);
    assert.deepEqual(barsOf(root), [PHONE_TABS]);
    assert.ok(moreOf(root), "the header of the phone, with „⋯”");
    await widthIs(COMPUTER);
    assert.deepEqual(barsOf(root), [["Kronika", "Teren"]]);
    await inAct(() => view.dispose());
  });
});

// --- „Program” first ----------------------------------------------------------------------------

// D-515, D-173. Catches „Zakończ” of the menu that asks the question while another tab is picked,
// which leaves the question hidden with the focus on nothing; the focus goes to its first answer.
test("„Zakończ” from the menu „⋯” picks „Program” before the question stands, and the question takes the focus", async () => {
  // decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked, and „Zakończ” with the question of D-173 and a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first, so that the question and the rule the click scrolls to stand in sight."
  await onPage(async ({ root }) => {
    const { view } = await viewOf(renamed(going()));
    await press(tabNamed(root, "Plecak"));
    assert.deepEqual(pickedTab(root), ["Plecak"], "precondition");
    await fromMenu(root, "Zakończ");
    assert.deepEqual(pickedTab(root), ["Program"]);
    const question = questionOf(root);
    assert.ok(question, "the question stands in sight");
    assert.ok(
      question.contains(pageDocument().activeElement),
      "the focus is in the question",
    );
    assert.equal(
      moreOf(root).getAttribute("aria-expanded"),
      "false",
      "the menu is closed",
    );
    await inAct(() => view.dispose());
  });
});

// D-515, D-336. Catches a click on „Teraz” that scrolls a program hidden under another tab, and one
// that leaves the tab as it was; Enter and Space on the row come through the same act.
test("a click on „Teraz” that names a rule picks „Program” before the program scrolls, from „Kronika”, from „Plecak” and from „Teren”", async () => {
  // decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked, and „Zakończ” with the question of D-173 and a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first, so that the question and the rule the click scrolls to stand in sight."
  await onPage(async ({ root }) => {
    const { view } = await viewOf(underway());
    const scrolls = recordScrolls();
    const now = byClass(runScreenOf(root), "now-row")[0];
    assert.equal(now.tabIndex, 0, "precondition: „Teraz” names a rule");
    for (const name of ["Kronika", "Plecak", "Teren"]) {
      await press(tabNamed(root, name));
      assert.deepEqual(pickedTab(root), [name], "precondition");
      scrolls.length = 0;
      await press(now);
      assert.deepEqual(pickedTab(root), ["Program"], `from ${name}`);
      assert.deepEqual(scrolls, [true], "the row stood shown at the scroll");
    }
    await press(tabNamed(root, "Plecak"));
    await key(now, "Enter");
    assert.deepEqual(pickedTab(root), ["Program"], "Enter");
    await inAct(() => view.dispose());
  });
});

// D-515, D-336. Catches „Program” left unpicked where the panel shows a saved program: the click
// scrolls nothing there (D-336), yet the player is led to the program the panel shows.
test("while the program panel shows a saved program a click on „Teraz” picks „Program”, scrolls nothing, and the saved program stays shown", async () => {
  // decision: D-336 "While the program panel shows a saved program in place of the copy, however it came to be shown — picked on its list (D-174) or made with „Nowy program” (D-167) — the click scrolls nothing and the saved program stays shown."
  await onPage(async ({ root }) => {
    const { view } = await viewOf(underway());
    const scrolls = recordScrolls();
    const list = all(panelOf(root)).find(
      (element) =>
        element.localName === "select" &&
        element.getAttribute("aria-label") === "Program:",
    );
    list.value = "2";
    await inAct(() => fire(list, "change"));
    assert.equal(
      byClass(panelOf(root), "copy-heading").length,
      0,
      "precondition: the copy is not shown",
    );
    await press(tabNamed(root, "Plecak"));
    await press(byClass(runScreenOf(root), "now-row")[0]);
    assert.deepEqual(pickedTab(root), ["Program"]);
    assert.deepEqual(scrolls, [], "nothing scrolls");
    assert.equal(list.value, "2", "the saved program stays shown");
    assert.ok(shown(list), "and stands in sight");
    await inAct(() => view.dispose());
  });
});

// D-515, D-288. Catches a click on „Teraz” that closes the editing of a rule being edited, or leaves
// it hidden under the tab picked: the edit stays open and in sight.
test("while a rule group stands open for editing a click on „Teraz” picks „Program” and the edit stays open", async () => {
  // decision: D-515 "The tabs hold one content at a time: „Program” the program, whose list of rules the editing of a rule or a rule group replaces while it stands (D-288)"
  await onPage(async ({ root }) => {
    const { view } = await viewOf(underway());
    recordScrolls();
    await press(
      panelOf(root).querySelector('[data-group="1"] .rule-list-header'),
    );
    const edit = byClass(panelOf(root), "rule-panel")[0];
    assert.ok(edit, "precondition: the group stands open for editing");
    await press(tabNamed(root, "Kronika"));
    assert.equal(shown(edit), false, "precondition: hidden under „Kronika”");
    await press(byClass(runScreenOf(root), "now-row")[0]);
    assert.deepEqual(pickedTab(root), ["Program"]);
    assert.ok(
      byClass(panelOf(root), "rule-panel")[0] === edit && shown(edit),
      "the same edit stands open, in sight",
    );
    await inAct(() => view.dispose());
  });
});

// --- the focus after „Restart” ------------------------------------------------------------------

// D-501 (row 16), D-515. Catches „Restart” of the menu that leaves the focus on the body once the
// menu goes, the menu left open, and a pick of the tab lost through the restart.
test("„Restart” from the menu „⋯” restarts the map run, closes the menu, leaves the focus on „⋯” and the tab picked as it was", async () => {
  // decision: D-515 "„Program” stands picked when the character is sent to the map and after a reload of the page, and a pick holds through the whole map run, through leaving its screen and coming back and through „Restart”."
  await onPage(async ({ root }) => {
    const { view } = await viewOf(underway());
    assert.ok((await heldState(view)).run.minute > 0, "precondition: minute");
    await press(tabNamed(root, "Plecak"));
    await fromMenu(root, "Restart");
    assert.equal((await heldState(view)).run.minute, 0, "restarted");
    assert.equal(moreOf(root).getAttribute("aria-expanded"), "false");
    assert.ok(
      pageDocument().activeElement === moreOf(root),
      "the focus is on „⋯”",
    );
    assert.deepEqual(pickedTab(root), ["Plecak"]);
    await inAct(() => view.dispose());
  });
});

// D-501 (row 16), D-324. Catches „Zakończ” of the menu whose act asks nothing — a second „Zakończ”
// while the question stands, which leaves the question as it was, and „Zakończ” after `halt()`, which
// asks none — and leaves the focus on the body as the menu goes, since the action is marked as one
// whose result takes the focus.
test("„Zakończ” from the menu „⋯” whose result takes no focus — a second one while the question stands, and one after halt — leaves the focus on „⋯”", async () => {
  // decision: D-501 "Focus returns as from the menu „Konto” (D-285), and after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does."
  for (const [name, before] of [
    [
      "a second „Zakończ”",
      async (root) => {
        await fromMenu(root, "Zakończ");
        assert.ok(questionOf(root), "precondition: the question stands");
      },
    ],
    ["„Zakończ” after halt", async (_root, view) => view.halt()],
  ])
    await onPage(async ({ root }) => {
      const { view } = await viewOf(renamed(going()));
      await before(root, view);
      const asked = questionOf(root);
      // The keyboard's way: the focus on „⋯”, then on „Zakończ” of the open menu, which goes with it.
      moreOf(root).focus();
      await press(moreOf(root));
      const end = buttonIn(headerOf(root), "Zakończ");
      end.focus();
      await press(end);
      assert.equal(questionOf(root), asked, `${name}: the question as it was`);
      assert.equal(moreOf(root).getAttribute("aria-expanded"), "false", name);
      assert.ok(
        pageDocument().activeElement === moreOf(root),
        `${name}: the focus is on „⋯”`,
      );
      await inAct(() => view.dispose());
    });
});

// D-368, D-62, D-515. Catches „Restart” of the window that looks for a „Restart” of the header, finds
// none in the phone layout and leaves the focus on the body.
test("„Restart” of the end-of-run window leaves the focus on „⋯” in the phone layout, and on „Restart” in the header of the computer", async () => {
  for (const [width, target] of [
    [PHONE, "Więcej"],
    [COMPUTER, "Restart"],
  ])
    await onPage(async ({ root }) => {
      const { view } = await viewOf(dead(going()), width);
      assert.ok(windowOf(root), "precondition: the window stands");
      await press(buttonIn(windowOf(root), "Restart"));
      assert.equal(windowOf(root), undefined, "the window went");
      assert.equal((await heldState(view)).run.minute, 0, "restarted");
      const focused = pageDocument().activeElement;
      assert.ok(
        focused !== null && focused === buttonIn(headerOf(root), target),
        `the focus is on ${target}`,
      );
      await inAct(() => view.dispose());
    });
});

// --- „✕” and Escape of the window ---------------------------------------------------------------

// D-370. Catches „✕” and Escape that give the focus to „⋯” in the phone layout, and a menu „⋯” open
// as the window opens that stands open again after „✕”.
test("„✕” and Escape of the window move the focus to „Koniec przejścia” in the header of the phone, and a menu „⋯” open as the window opens stands closed after it", async () => {
  // decision: D-370 "A menu „⋯” of the header (D-501) that stands open when the window opens closes, so after „✕” the header stands with „⋯” closed and the focus on „Koniec przejścia”."
  for (const close of [
    (root) => press(buttonIn(windowOf(root), "✕")),
    (root) => key(windowOf(root), "Escape"),
  ])
    await onPage(async ({ root }) => {
      const { view, address } = await viewOf(dead(going()));
      await close(root);
      assert.equal(windowOf(root), undefined, "closed");
      await press(moreOf(root));
      assert.equal(moreOf(root).getAttribute("aria-expanded"), "true");
      assert.ok(buttonIn(headerOf(root), "Zakończ"), "precondition: menu open");
      await follow(address, "#/");
      await follow(address, RUN_ADDRESS);
      assert.ok(windowOf(root), "the window opens again at the return");
      await close(root);
      assert.equal(windowOf(root), undefined, "closed again");
      assert.equal(moreOf(root).getAttribute("aria-expanded"), "false");
      assert.equal(buttonIn(headerOf(root), "Zakończ"), undefined, "no menu");
      assert.ok(
        pageDocument().activeElement ===
          buttonIn(headerOf(root), "Koniec przejścia"),
        "the focus is on „Koniec przejścia”",
      );
      await inAct(() => view.dispose());
    });
});
