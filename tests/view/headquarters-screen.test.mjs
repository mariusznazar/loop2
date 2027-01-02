// The screen Siedziba in React (D-282, D-246, D-217, D-218, D-244, D-245, D-447, D-446, D-280, D-39, D-44,
// D-184, D-51, D-330, D-502, D-1690, D-1691, D-276, D-287, D-27) on
// jsdom through tests/view/page-document.mjs (D-264): which elements the screen builds, what it
// shows of the game state and of the clock's moment, what its acts hand the page, and that
// nothing on it sends a character. Real focus order, Enter in a field and rendering are the browser
// check's (D-88), so a focus case here holds only what jsdom shows.
import {
  assert,
  drawnPictures,
  inAct,
  press,
  settle,
  typeInto,
  withPage,
} from "./page-document.mjs";
import { test } from "node:test";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { passLoops } from "../../dist/browser/sim/loop.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  createHeadquarters,
  createSession,
  createTabClosers,
} from "../../dist/browser/view/headquarters.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
import { createScreenRegistry } from "../../dist/browser/view/screen-registry.js";
import { under } from "../sim/camp-fixture.mjs";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declarationsOf } from "./rule-reading.mjs";

// --- the page ------------------------------------------------------------------------------

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const ARCHETYPE = ARCHETYPES[CREATED_ARCHETYPE].name;
const ARCHETYPE_ICON = `url("/icons/${ARCHETYPES[CREATED_ARCHETYPE].icon}.svg")`;

/** Ala (1), Ola (2) and Ela (3), in the order they were created, from the new game. */
function teamOf(count = 3) {
  let state = withEdgeSolved(newGame());
  for (const name of ["Ala", "Ola", "Ela", "Ula", "Ewa"].slice(0, count))
    state = createCharacter(state, name).state;
  return state;
}

/** `state` with the fields of the character `id` given over it. */
function withCharacter(state, id, fields) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === id ? { ...character, ...fields } : character,
      ),
    },
  };
}

/**
 * `state` with `spent` uses of the team's one resurrection not yet returned, the next of them
 * returning at the real moment `nextMs`.
 */
const withResurrection = (state, spent, nextMs) => ({
  ...state,
  team: {
    ...state.team,
    resurrectionUsesSpent: spent,
    resurrectionNextReturnAtMs: nextMs,
  },
});

const withChest = (state, pieces) => ({
  ...state,
  team: { ...state.team, chest: { pieces } },
});

/** `state` with the counts of the chest and the pieces of the kinds kept piece by piece it keeps beside them. */
const withPieces = (state, pieces, chestPieces) => ({
  ...state,
  team: { ...state.team, chest: { pieces }, chestPieces },
});

// Two clubs made apart: the first has borne 6 of its 22 blows and deals 14 damage, the second is whole,
// 18 blows, 9 damage (D-467, D-471).
const FIRST_CLUB = {
  kind: "club",
  numbers: { damage: 14, blows: 22 },
  wear: 6,
};
const SECOND_CLUB = {
  kind: "club",
  numbers: { damage: 9, blows: 18 },
  wear: 0,
};
const FIRST_CLUB_WORDS = "Tłuk — 16/22 ciosów, 14 obrażeń";
const SECOND_CLUB_WORDS = "Tłuk — 18/18 ciosów, 9 obrażeń";

const LOOP = {
  runNumber: 3,
  completed: 2,
  inARow: 0,
  loopRecord: 0,
  run: { mapId: "forest", minute: 212 },
};

const reportLine = (characterId, rest = {}) => ({
  characterId,
  minutes: 0,
  chest: {},
  resurrectionUsed: false,
  stop: null,
  ...rest,
});

const propsOf = (state, nowMs = NOW) => ({ state, nowMs });

/** Builds the screen in the page's body; `calls` records what the screen handed the page. */
async function mount({ root }, props) {
  const calls = [];
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({
      controls: {
        create: (name) => calls.push(["create", name]),
        stop: (characterId) => calls.push(["stop", characterId]),
        closeReport: () => calls.push(["closeReport"]),
        takePractice: (characterId) =>
          calls.push(["takePractice", characterId]),
      },
      props,
    });
    root.append(screen.element);
  });
  return { screen, calls };
}

/** Presses a key in a field, inside act. */
function pressKey(target, key) {
  const { KeyboardEvent } = globalThis.window;
  return inAct(() =>
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })),
  );
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const text = (root, selector) => root.querySelector(selector)?.textContent;
const buttonLabelled = (root, label) =>
  all(root, "button").find(
    (button) => button.getAttribute("aria-label") === label,
  );
const buttonNamed = (root, name) =>
  all(root, "button").find((button) => button.textContent === name);
const nameField = (root) =>
  all(root, "input").find(
    (input) => input.getAttribute("aria-label") === "Imię nowej postaci",
  );
const rowOf = (root, name) =>
  all(root, ".team-member").find(
    (row) => text(row, ".team-member-name") === name,
  );
/** The closed tile „+ nowa postać” at the end of the cards. */
const addTile = (root) => buttonNamed(root, "+ nowa postać");
/** The plaque of the resurrection: the button of the explanation kind. */
const plaqueOf = (root) => root.querySelector("button.explain");
/** The explanation of the plaque, which lies over the screen in the body of the page. */
const explanationOf = (document) =>
  document.querySelector('[role="dialog"] .resurrection-explanation');
/** The foot of a card: the row of the one button that fits the state of its character, or null. */
const footOf = (card) => card.querySelector(".team-member-foot");
/** The tab button named `name`: its text is the name, a space and the counter under it. */
const tabNamed = (root, name) =>
  all(root, ".tabs button").find((button) =>
    button.textContent.startsWith(`${name} `),
  );
/** The counter under the name of a tab. */
const counterOf = (root, name) => text(tabNamed(root, name), ".tab-counter");
/** The card of the tab „Drużyna” and that of the tab „Skrzynka”, whichever of them shows. */
const teamPanel = (root) => root.querySelector(".headquarters-team");
const chestPanel = (root) => root.querySelector(".headquarters-chest");
/** Whether `second` follows `first` in the document. */
const inOrder = (first, second) =>
  (first.compareDocumentPosition(second) & 4) !== 0;
/** The window „Autorzy grafiki” or its sheet, which lie over the screen in the body of the page. */
const creditsBlock = (document) =>
  document.querySelector(".over-screen.credits-window");
/** The tiles of the chest, in the card of the tab „Skrzynka”. */
const chestTiles = (root) => all(chestPanel(root), ".chest-grid > li > button");
/** The tile of the chest that a reader of the screen hears as `label`. */
const tileLabelled = (root, label) =>
  chestTiles(root).find((tile) => tile.getAttribute("aria-label") === label);
/** The details of an item or of a piece: the block over the screen that holds their content, or undefined. */
const detailsBlock = (document) =>
  all(document, ".over-screen").find(
    (block) => block.querySelector(".item-details") !== null,
  );
/** Which tiles of the chest stand framed as the ones whose details are open. */
const openTiles = (root) =>
  chestTiles(root).map((tile) => tile.getAttribute("aria-expanded"));

const COMPUTER = 1400;
const PHONE = 800;

/** Sets the width the layout is read from, as a browser reports the page area (D-396). */
function setWidth(window, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
}

/** The condition of the blocks of the phone layout on a device whose pointer cannot hover (D-396). */
const TOUCH = "(width < 1280px) and (hover: none)";

/**
 * The last value the plain rules of the stylesheet declare for `element` as the first of `properties`
 * that a rule holds, a longhand before its shorthand, read from the rules themselves, or null where no
 * rule declares one: jsdom drops a declaration that holds `var()` from its computed style where it
 * stands in a shorthand, such as a frame. Of two rules that match, the later one wins here; blocks of
 * `@media` are left out, as jsdom leaves them out.
 */
function lastDeclared(document, element, ...properties) {
  let last = null;
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    for (const property of properties) {
      const value = rule.style.getPropertyValue(property);
      if (value === "") continue;
      last = value;
      break;
    }
  }
  return last;
}

// --- the sections ----------------------------------------------------------------------------

// Catches a screen that stands in another order than the title with its one sentence, the row of the
// report, the tabs with the content of the chosen one and „Autorzy grafiki” last, a title with a second
// sentence, and a heading of a section left inside a tab, which would say the name of the tab twice.
test("Siedziba stands from the top as the title with one sentence under it, the row of the report, the tabs, the content of the chosen tab and „Autorzy grafiki” last, with no heading of a section", async () => {
  // decision: D-502 "Siedziba shows from the top the camp picture (D-1690) with the close-up of a character beside it or under it (D-1691), the heading „Siedziba” with one sentence under it in `text-secondary` that says what the place is, the row of the report from absence while it stands (D-246), the tabs „Drużyna” and „Skrzynka”, the content of the chosen tab, and the link „Autorzy grafiki” (D-27) as the last thing of the screen."
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab"
  await withPage(async (page) => {
    const state = {
      ...teamOf(1),
      awayReport: [reportLine(1, { minutes: 3 })],
    };
    await mount(page, propsOf(state));
    const screenElement = page.root.querySelector(".headquarters");
    const title = screenElement.querySelector("h2");
    assert.equal(title.textContent, "Siedziba");
    const lead = title.nextElementSibling;
    assert.equal(lead.localName, "p");
    assert.equal(
      lead.textContent,
      "Tu wraca drużyna: postacie wyruszają stąd na wyprawy, a to, co przyniosą, trafia do skrzynki.",
    );
    assert.equal(lead.nextElementSibling, null, "one sentence under the title");
    const camp = page.root.querySelector(".camp-view");
    const row = page.root.querySelector(".away-report");
    const bar = page.root.querySelector(".tab-bar");
    const credits = buttonNamed(page.root, "Autorzy grafiki");
    assert.equal(row.hidden, false);
    for (const [first, second] of [
      [camp, title],
      [title, row],
      [row, bar],
      [bar, teamPanel(page.root)],
      [teamPanel(page.root), credits],
    ])
      assert.ok(inOrder(first, second));
    assert.equal(
      all(screenElement, "button").at(-1),
      credits,
      "the link is the last control of the screen",
    );
    assert.equal(all(page.root, "h3").length, 0, "no heading of a section");
    assert.equal(
      all(page.root, ".card").every(
        (card) => card.querySelector("h2, h3") === null,
      ),
      true,
      "no heading in a card of a tab",
    );
    assert.equal(
      all(page.root, ".card").some(
        (card) => card.contains(bar) || card.contains(credits),
      ),
      false,
      "the bar of tabs and the link stand outside the cards",
    );
  });
});

// Catches the title left in the size of a panel's heading, the sentence under it in a role other than
// `text-secondary`, a card of a tab that lost its background, frame, corners or padding, a block round
// the cards, and a belt or a heading that came back into a card.
test("the title stands in the size of a title, the sentence under it in text-secondary, and the content of each tab in a card of a section", async () => {
  // decision: D-502 "Siedziba shows from the top the camp picture (D-1690) with the close-up of a character beside it or under it (D-1691), the heading „Siedziba” with one sentence under it in `text-secondary` that says what the place is, the row of the report from absence while it stands (D-246), the tabs „Drużyna” and „Skrzynka”, the content of the chosen tab, and the link „Autorzy grafiki” (D-27) as the last thing of the screen."
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(teamOf(1)));
    const declared = (element, ...properties) =>
      lastDeclared(page.document, element, ...properties);
    const title = page.root.querySelector(".headquarters h2");
    assert.equal(declared(title, "font-size"), "var(--font-size-title)");
    assert.equal(declared(title, "color"), "var(--text-strong)");
    assert.equal(declared(title, "border-left", "border"), null, "no belt");
    const lead = title.nextElementSibling;
    assert.equal(declared(lead, "color"), "var(--text-secondary)");
    const screenElement = page.root.querySelector(".headquarters");
    assert.equal(
      declared(screenElement, "background-color", "background"),
      null,
      "no block around the cards",
    );
    assert.match(declared(screenElement, "gap") ?? "", /var\(--space-l\)/);
    const cards = all(page.root, ".headquarters-tabs > .card");
    assert.deepEqual(
      cards.map((card) => card.className),
      [
        "headquarters-section headquarters-team card card-stack",
        "headquarters-section headquarters-chest card",
      ],
    );
    for (const card of cards) {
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
    }
  });
});

// Catches the tabs of Siedziba standing with the bar's default side padding in either layout, instead of
// the 28 px of the mockup in the computer layout and the 2 px of the tabs that share the bar in the phone
// layout, and a phone block that comes before the rule it changes.
test("the bar of tabs gives its tabs the side padding of the Siedziba mockup in each layout, the phone block after the computer rule", async () => {
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(teamOf(1)));
    const bar = page.root.querySelector(".headquarters-tabs .tab-bar");
    assert.ok(bar, "the bar of tabs stands");
    assert.deepEqual(declarationsOf(style.sheet, bar, "--tab-padding-inline"), [
      { media: null, value: "var(--tab-padding-inline-headquarters)" },
      {
        media: "(width < 1280px)",
        value: "var(--tab-padding-inline-headquarters-phone)",
      },
    ]);
  });
});

// Catches a tab without its count under the name, a count that is not declined, a counter of the chest
// that counts kinds or leaves the cap out, a counter that does not follow the game state, and two tabs
// that show at once or none that shows, in the computer layout or in the phone layout.
test("the tabs carry under their names the number of characters declined and the places the chest's things take over its cap, and one tab's content shows at a time", async () => {
  // decision: D-502 "The tab „Drużyna” has under its name the number of the characters of the team, as „1 postać”, „2 postacie” or „5 postaci”, and holds at its top the plaque of the resurrection (D-217) and under it the cards of the characters (D-447) with the closed „+ nowa postać”, the dashed button (D-44), after them; the tab „Skrzynka” has under its name the count of the chest's capacity (D-184) and holds the chest."
  // decision: D-502 "The tab „Drużyna” has under its name the number of the characters of the team, as „1 postać”, „2 postacie” or „5 postaci”"
  // decision: D-282 "Each column of a screen is an area of its own that a narrower layout can rearrange, Siedziba holds the team in a tab of its own, „Drużyna”, beside which a further section of Siedziba takes a tab of its own"
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{places} / {cap}” under the name of the tab „Skrzynka”, such as „12 / 60”"
  // decision: D-276 "The sections of a screen that the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike — Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać"
  await withPage(async (page) => {
    for (const [count, words] of [
      [0, "0 postaci"],
      [1, "1 postać"],
      [2, "2 postacie"],
      [5, "5 postaci"],
    ]) {
      const state = count === 0 ? newGame() : teamOf(count);
      page.root.replaceChildren();
      const { screen } = await mount(page, propsOf(state));
      assert.equal(counterOf(page.root, "Drużyna"), words);
      await inAct(() => screen.dispose());
    }
    page.root.replaceChildren();
    const state = teamOf(2);
    const { screen } = await mount(
      page,
      propsOf(withChest(state, { stick: 9, moss: 3 })),
    );
    assert.equal(counterOf(page.root, "Skrzynka"), "12 / 60");
    assert.equal(counterOf(page.root, "Drużyna"), "2 postacie");
    await inAct(() => screen.update(propsOf(withChest(state, { stick: 4 }))));
    assert.equal(counterOf(page.root, "Skrzynka"), "4 / 60");
    await inAct(() => screen.update(propsOf(withChest(state, {}))));
    assert.equal(counterOf(page.root, "Skrzynka"), "0 / 60");
    await inAct(() => screen.dispose());

    const pressed = () =>
      all(page.root, ".tabs button").map((tab) =>
        tab.getAttribute("aria-pressed"),
      );
    for (const width of [COMPUTER, PHONE]) {
      setWidth(page.window, width);
      page.root.replaceChildren();
      const shown = await mount(page, propsOf(state));
      assert.deepEqual(
        pressed(),
        ["true", "false"],
        `${width}: „Drużyna” is the chosen tab`,
      );
      assert.equal(teamPanel(page.root).hidden, false, `${width}`);
      assert.equal(chestPanel(page.root).hidden, true, `${width}`);
      await press(tabNamed(page.root, "Skrzynka"));
      assert.deepEqual(pressed(), ["false", "true"], `${width}`);
      assert.equal(teamPanel(page.root).hidden, true, `${width}`);
      assert.equal(chestPanel(page.root).hidden, false, `${width}`);
      await press(tabNamed(page.root, "Drużyna"));
      assert.deepEqual(pressed(), ["true", "false"], `${width}`);
      assert.equal(teamPanel(page.root).hidden, false, `${width}`);
      assert.equal(chestPanel(page.root).hidden, true, `${width}`);
      await inAct(() => shown.screen.dispose());
    }
  });
});

// Catches the link „Autorzy grafiki” drawn as the folded section of the login card, as a link with an
// address, above the tabs, inside a card, or too near the content of the tab; and a window that stays in
// the page, which the link opens, while the section of the login card stays as it is (D-27).
test("„Autorzy grafiki” is a secondary action of the shared button, last on the screen outside the cards, 32 px under the content of the tab, in text-secondary at the size of a detail", async () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen"
  // decision: D-502 "Siedziba shows from the top the camp picture (D-1690) with the close-up of a character beside it or under it (D-1691), the heading „Siedziba” with one sentence under it in `text-secondary` that says what the place is, the row of the report from absence while it stands (D-246), the tabs „Drużyna” and „Skrzynka”, the content of the chosen tab, and the link „Autorzy grafiki” (D-27) as the last thing of the screen."
  // decision: D-275 "The link „Autorzy grafiki”, which stands alone as the last thing of Siedziba and opens the window of the credits over the screen (D-27), is a secondary action as well, its text at the small size."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(teamOf(1)));
    const declared = (element, ...properties) =>
      lastDeclared(page.document, element, ...properties);
    const link = buttonNamed(page.root, "Autorzy grafiki");
    assert.ok(link.classList.contains("button"));
    assert.ok(link.classList.contains("secondary"), "a secondary action");
    assert.equal(
      link.getAttribute("type"),
      "button",
      "a button, with no address",
    );
    assert.equal(link.getAttribute("href"), null);
    assert.equal(link.getAttribute("aria-expanded"), "false");
    assert.equal(
      all(page.root, ".credits-section, details, .collapser").length,
      0,
    );
    assert.equal(
      all(page.root, "ul.credits").length,
      0,
      "no list stands in the page",
    );
    assert.equal(
      all(page.root, ".card").some((card) => card.contains(link)),
      false,
    );
    const place = link.closest(".headquarters-credits");
    assert.equal(declared(place, "margin-top"), "var(--space-2xl)");
    assert.equal(declared(link, "color"), "var(--text-secondary)");
    assert.equal(declared(link, "font-size"), "var(--font-size-detail)");
  });
});

// Catches a window that does not open, opens folded or with its list hidden, has no „✕” or no heading,
// takes no focus, and the focus after each way of closing it: „✕”, Escape and the link to the link, a
// click outside to where the click landed, and a second click on the link, which toggles.
test("the link opens the window „Autorzy grafiki” in the middle of the screen with the heading and the list unfolded, and it closes by „✕”, Escape and a click outside, the focus following the way it closed", async () => {
  // decision: D-27 "The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape."
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    await mount(page, propsOf(teamOf(1)));
    const { document } = page;
    const link = buttonNamed(page.root, "Autorzy grafiki");
    assert.equal(creditsBlock(document), null, "closed at first");

    await press(link);
    const block = creditsBlock(document);
    assert.ok(block.classList.contains("over-screen-middle"));
    assert.equal(block.getAttribute("role"), "dialog");
    assert.equal(block.getAttribute("aria-label"), "Autorzy grafiki");
    assert.equal(block.parentElement, document.body, "lies over the screen");
    assert.equal(link.getAttribute("aria-expanded"), "true");
    assert.equal(text(block, "h2"), "Autorzy grafiki");
    const list = block.querySelector("ul.credits");
    assert.equal(list.hidden, false, "the list stands unfolded");
    assert.ok(all(list, "li").length > 0, "it holds the credit of each icon");
    assert.equal(block.querySelector(".collapser"), null, "no second folding");
    assert.equal(
      all(block, "button")
        .map((button) => button.textContent)
        .join(),
      "✕",
    );
    assert.equal(
      document.activeElement,
      block,
      "the focus moves to the window",
    );

    await press(buttonNamed(block, "✕"));
    assert.equal(creditsBlock(document), null);
    assert.equal(document.activeElement, link, "„✕” gives the link the focus");

    await press(link);
    await inAct(() =>
      document.dispatchEvent(
        new page.window.KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
        }),
      ),
    );
    assert.equal(creditsBlock(document), null);
    assert.equal(
      document.activeElement,
      link,
      "Escape gives the link the focus",
    );

    await press(link);
    await press(link);
    assert.equal(
      creditsBlock(document),
      null,
      "a second click on the link closes it",
    );
    assert.equal(document.activeElement, link);

    // A click outside acts where it landed and leaves the focus where it landed: here on a tab.
    await press(link);
    const tab = tabNamed(page.root, "Skrzynka");
    tab.focus();
    await press(tab);
    assert.equal(creditsBlock(document), null);
    assert.equal(
      tab.getAttribute("aria-pressed"),
      "true",
      "the click reached the tab",
    );
    assert.equal(
      document.activeElement,
      tab,
      "the focus stays where the click landed",
    );

    // Where the place takes no focus, the link has it.
    await press(link);
    await press(page.root.querySelector(".headquarters h2"));
    assert.equal(creditsBlock(document), null);
    assert.equal(document.activeElement, link);
  });
});

// Catches a sheet that stands as a window in the phone layout, a layer that is missing or does not
// close the sheet, and a window of the credits that does not give the focus back to the link.
test("in the phone layout the link opens the credits as a sheet over a layer, and a touch on the layer closes it and gives the focus to the link", async () => {
  // decision: D-27 "The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    await mount(page, propsOf(teamOf(1)));
    const { document } = page;
    const link = buttonNamed(page.root, "Autorzy grafiki");
    await press(link);
    const sheet = creditsBlock(document);
    assert.ok(sheet.classList.contains("over-screen-sheet"));
    assert.equal(sheet.classList.contains("over-screen-middle"), false);
    const layer = document.querySelector(".over-screen-layer");
    assert.ok(layer, "the layer stands under the sheet");
    assert.ok(inOrder(layer, sheet));
    assert.equal(document.activeElement, sheet);
    assert.equal(text(sheet, "h2"), "Autorzy grafiki");
    assert.equal(sheet.querySelector("ul.credits").hidden, false);
    await press(layer);
    assert.equal(creditsBlock(document), null);
    assert.equal(document.activeElement, link);
  });
});

// Catches the look of the window left to the part's defaults: a window not 400 px wide with the radius
// of the end-of-run window and the padding of the details window, a sheet given that width, a heading
// with a belt, and no room left for „✕” at the right of the heading.
test("the window stands 400 px wide with the radius of the end-of-run window and the padding of the details, its sheet takes none of it, and its heading has no belt", async () => {
  // decision: D-27 "The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    setWidth(page.window, COMPUTER);
    await mount(page, propsOf(teamOf(1)));
    const declared = (element, ...properties) =>
      lastDeclared(page.document, element, ...properties);
    await press(buttonNamed(page.root, "Autorzy grafiki"));
    const block = creditsBlock(page.document);
    assert.equal(declared(block, "width"), "400px");
    assert.equal(declared(block, "border-radius"), "var(--radius-end-window)");
    assert.equal(
      declared(block, "padding"),
      "var(--over-window-padding-block) var(--over-window-padding-inline)",
    );
    const heading = block.querySelector("h2");
    assert.equal(declared(heading, "color"), "var(--text-strong)");
    assert.equal(declared(heading, "font-size"), "var(--font-size-section)");
    assert.equal(declared(heading, "border-left", "border"), null, "no belt");
    assert.equal(declared(heading, "padding-right"), "var(--touch-target-min)");
    assert.equal(
      declared(block.querySelector("ul.credits"), "color"),
      "var(--text-secondary)",
    );
    assert.equal(
      declared(block.querySelector("ul.credits"), "font-size"),
      "var(--font-size-detail)",
    );

    await press(page.root.querySelector(".headquarters-credits button"));
    setWidth(page.window, PHONE);
    await press(page.root.querySelector(".headquarters-credits button"));
    const sheet = creditsBlock(page.document);
    assert.ok(sheet.classList.contains("over-screen-sheet"));
    assert.equal(declared(sheet, "width"), null);
    assert.equal(
      declared(sheet, "border-radius"),
      "var(--radius-sheet) var(--radius-sheet) 0 0",
    );
  });
});

// Catches the order of the team changed to the name's or the last created's (D-54), a card whose link
// is not its name or leads elsewhere than to the character's screen, a card with a second link besides
// its buttons, a generation label at generation 1, the picture of the character missing, drawn after the
// name or not from the character's archetype, and the archetype's icon on the card, where D-446 puts the
// picture in its place.
test("each character stands in a card in the order of creation, with its picture before its name, the name the one link of the card to its screen Postać, its generation from 2 up and its archetype, and no icon of the archetype", async () => {
  // decision: D-280 "The card of a character on Siedziba is, whole, a link named by the character's name to the screen Postać of that character"
  // decision: D-446 "The same picture of the character stands at the left of its name and archetype on its card on Siedziba, with no icon of the archetype, which stands in the header card alone."
  // decision: D-54 "The characters of the team stand on its list in the order they were created"
  // decision: D-218 "The headquarters and the screen Postać show „pokolenie {n}” beside a character's name from generation number 2 up, in `text-secondary`"
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const state = withCharacter(teamOf(), 2, { generation: 2 });
    await mount(page, propsOf(state));
    await settle();
    const rows = all(page.root, ".team-member");
    assert.deepEqual(
      rows.map((row) => text(row, ".team-member-name")),
      ["Ala", "Ola", "Ela"],
    );
    const names = all(page.root, ".team-member-name");
    assert.deepEqual(
      names.map((name) => name.localName),
      ["a", "a", "a"],
    );
    assert.deepEqual(
      names.map((name) => name.getAttribute("href")),
      ["#/postac/1", "#/postac/2", "#/postac/3"],
    );
    assert.deepEqual(
      rows.map((row) => text(row, ".team-member-generation") ?? null),
      [null, "pokolenie 2", null],
    );
    for (const row of rows) {
      assert.equal(text(row, ".team-member-archetype"), ARCHETYPE);
      assert.equal(
        all(row, "a").filter((link) => !link.classList.contains("button"))
          .length,
        1,
        "the name is the card's one link besides its buttons",
      );
      const head = row.querySelector(".team-member-head");
      const picture = head.firstElementChild;
      assert.ok(picture.classList.contains("character-portrait"));
      assert.ok(picture.classList.contains("character-portrait-card"));
      assert.equal(picture.classList.contains("card"), false);
      assert.equal(picture.getAttribute("aria-hidden"), "true");
      assert.ok(
        drawnOn(picture.querySelector("canvas")).includes("mage-body.png"),
        "the figure of the character's archetype",
      );
      assert.equal(
        picture.nextElementSibling.firstElementChild,
        row.querySelector(".team-member-name"),
        "the name stands beside the picture",
      );
      assert.equal(
        all(row, ".game-icon").length,
        0,
        "no icon of the archetype",
      );
    }
    assert.deepEqual(
      rows.map((row) => text(row, ".team-member-facts")),
      [ARCHETYPE, `pokolenie 2 · ${ARCHETYPE}`, ARCHETYPE],
    );
  });
});

// Catches a card whose picture draws the starting clothes whatever the tiles of the gear hold, or keeps the
// dress of the moment the screen was opened.
test("the picture on the card of a character wears what the tiles of its gear show, and follows a change of them", async () => {
  // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show, in the scene what the character has in that map run and in a fight what the turn shown leaves on it (D-830)."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const state = teamOf(2);
    const [{ gear }] = state.team.characters;
    const capped = withCharacter(state, 1, {
      gear: { ...gear, head: "fiberCap", secondHand: "hideShield" },
    });
    const { screen } = await mount(page, propsOf(capped));
    await settle();
    const worn = () =>
      all(page.root, ".team-member").map((row) =>
        drawnOn(row.querySelector(".character-portrait-card canvas")),
      );
    const starting = [
      "mage-body.png",
      "mage-start-head.png",
      "mage-start-legs.png",
      "mage-start-torso.png",
    ];
    assert.deepEqual(worn(), [
      [
        "mage-body.png",
        "mage-fiber-cap.png",
        "mage-hide-shield.png",
        "mage-start-legs.png",
        "mage-start-torso.png",
      ],
      starting,
    ]);
    await inAct(() => screen.update(propsOf(state)));
    assert.deepEqual(worn(), [starting, starting]);
  });
});

// Catches a camp picture or a card that draws the figure of another archetype, the mage's, for a
// craftsman.
test("a craftsman stands as the craftsman on the camp picture and on its card", async () => {
  // decision: D-550 "Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files."
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    await siedziba(
      page,
      withCharacter(teamOf(1), 1, { archetypeId: "craftsman" }),
    );
    await wait();
    const craftsman = [
      "craftsman-body.png",
      "craftsman-start-head.png",
      "craftsman-start-legs.png",
      "craftsman-start-torso.png",
    ];
    const picture = drawnOn(pictureOf(page.root));
    assert.deepEqual(
      picture.filter((file) => /^(craftsman|mage|cook)-/.test(file)),
      craftsman.map((file) => file.replace(".png", "-parts.png")),
      "the camp picture",
    );
    assert.deepEqual(
      drawnOn(page.root.querySelector(".character-portrait-card canvas")),
      craftsman,
      "the card",
    );
  });
});

// Catches the empty team drawn with no sentence, or with the sentence of the screen Mapy (D-51); the
// creation of the first character must stand beside it, its field open from the start, with no
// „Anuluj” and no closing by Escape, and with no plaque of the resurrection, which speaks of a team's characters.
test("an empty team says „Drużyna nie ma jeszcze postaci.” beside the tile „+ nowa postać” open on the field of a name, which nothing closes", async () => {
  // decision: D-51 "A new game starts with an empty team, and the player creates the first character in the headquarters before sending any character to a game map"
  await withPage(async (page) => {
    await mount(page, propsOf(newGame()));
    assert.equal(
      text(page.root, ".headquarters-empty"),
      "Drużyna nie ma jeszcze postaci.",
    );
    assert.equal(all(page.root, ".team-member").length, 0);
    assert.equal(plaqueOf(page.root), null, "no plaque of the resurrection");
    assert.equal(addTile(page.root), undefined, "no closed tile");
    const field = nameField(page.root);
    assert.ok(field, "the field of the first name stands");
    assert.ok(field.closest(".team-list .team-add.open"));
    assert.ok(buttonNamed(page.root, "Załóż"));
    assert.equal(buttonNamed(page.root, "Anuluj"), undefined);
    await typeInto(field, "Ol");
    await pressKey(field, "Escape");
    assert.equal(nameField(page.root), field, "Escape leaves the field");
    assert.equal(field.value, "Ol");
  });
});

// --- the tab „Skrzynka” ------------------------------------------------------------------------

// Catches a chest drawn as a list of lines, a counted item that stands as more than one tile, a piece
// that takes a count in its corner or merges with an equal piece, tiles out of the order of the data, an
// empty tile after the last one, and a heading or an empty note left in a tab that holds items.
test("the tab „Skrzynka” holds a grid of tiles, one for each counted item and each piece, in the order of the data, a count in the corner of a counted one alone, and no empty tile", async () => {
  // decision: D-502 "The tab „Drużyna” has under its name the number of the characters of the team, as „1 postać”, „2 postacie” or „5 postaci”, and holds at its top the plaque of the resurrection (D-217) and under it the cards of the characters (D-447) with the closed „+ nowa postać”, the dashed button (D-44), after them; the tab „Skrzynka” has under its name the count of the chest's capacity (D-184) and holds the chest."
  // decision: D-503 "Each tile is the item tile (D-44)."
  // decision: D-503 "The tab „Skrzynka” of Siedziba shows the chest as a grid of square tiles, each with the icon of its item (D-27): one tile for each counted item the chest holds, with its count in its corner, and one for each piece of a kind kept piece by piece (D-475), in the order of the game's data and the pieces of one kind in the order they came into the chest."
  // decision: D-475 "The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count."
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab"
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle, taking `highlight` under the pointer, its frame and text unchanged; the item tile, a square with its item's icon and count in a corner, framed in `accent` while its details stand open; and the explanation button, a pill of text that opens an explanation."
  await withPage(async (page) => {
    const state = withPieces(teamOf(1), { stick: 5, moss: 2, club: 2 }, [
      FIRST_CLUB,
      SECOND_CLUB,
    ]);
    await mount(page, propsOf(state));
    const tiles = chestTiles(page.root);
    assert.deepEqual(
      tiles.map((tile) => tile.getAttribute("aria-label")),
      ["patyk: 5", "mech: 2", FIRST_CLUB_WORDS, SECOND_CLUB_WORDS],
    );
    assert.deepEqual(
      tiles.map((tile) => tile.getAttribute("title")),
      ["Patyk", "Mech", FIRST_CLUB_WORDS, SECOND_CLUB_WORDS],
    );
    assert.deepEqual(
      tiles.map((tile) => text(tile, ".item-count") ?? null),
      ["5", "2", null, null],
    );
    assert.deepEqual(
      tiles.map((tile) =>
        tile.querySelector(".game-icon").style.getPropertyValue("--icon"),
      ),
      [
        'url("/icons/stick.svg")',
        'url("/icons/moss.svg")',
        'url("/icons/club.svg")',
        'url("/icons/club.svg")',
      ],
    );
    assert.ok(
      tiles.every((tile) => tile.matches("button.item-tile")),
      "each tile is the shared control of its kind",
    );
    assert.equal(
      all(chestPanel(page.root), ".chest-grid > li").length,
      4,
      "no tile without an item",
    );
    assert.equal(all(chestPanel(page.root), "h2, h3").length, 0);
    assert.equal(
      chestPanel(page.root).querySelector(".chest-list, .headquarters-empty"),
      null,
    );
  });
});

// Catches a bar that counts the counted items alone, that is drawn for a reader of the screen, that
// takes a least width, whose fill is not in `accent` or whose track is not in `highlight` with its 6 px and
// its radius, and one that stands under the grid.
test("the counter under „Skrzynka” and the bar count the places the things of the chest take, a thing of 5 places as 5", async (t) => {
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{places} / {cap}” under the name of the tab „Skrzynka”, such as „12 / 60”, {places} being the places its things take together, and at the top of that tab as a bar of how full the chest is"
  ITEMS.wolfHide.places = 5;
  t.after(() => delete ITEMS.wolfHide.places);
  await withPage(async (page) => {
    await mount(page, propsOf(withChest(teamOf(1), { wolfHide: 1, berry: 2 })));
    assert.equal(counterOf(page.root, "Skrzynka"), "7 / 60");
    const fill = page.root.querySelector(".chest-bar-fill");
    assert.equal(Number(fill.style.getPropertyValue("--share")), 7 / 60);
  });
});

test("the bar at the top of the tab shows the places all items take over the cap of 60, is hidden from a reader of the screen, takes no least width, and stands over the grid", async () => {
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{places} / {cap}” under the name of the tab „Skrzynka”, such as „12 / 60”, {places} being the places its things take together, and at the top of that tab as a bar of how full the chest is, its fill in `accent`; for an empty chest the counter reads „0 / 60” and the tab holds „Skrzynka jest pusta.” in place of the grid of the chest."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const state = teamOf(1);
    const { screen } = await mount(
      page,
      propsOf(
        withPieces(state, { stick: 4, club: 2 }, [FIRST_CLUB, SECOND_CLUB]),
      ),
    );
    const card = () => chestPanel(page.root);
    const bar = () => card().querySelector(".chest-bar");
    const fill = () => card().querySelector(".chest-bar-fill");
    const share = () => fill().style.getPropertyValue("--share");
    assert.equal(counterOf(page.root, "Skrzynka"), "6 / 60");
    assert.equal(bar().getAttribute("aria-hidden"), "true");
    assert.equal(share(), "0.1", "6 places of 60: the clubs count once");
    assert.ok(inOrder(bar(), chestTiles(page.root)[0]), "over the grid");
    assert.equal(card().firstElementChild, bar(), "the first thing of the tab");

    await inAct(() =>
      screen.update(propsOf(withPieces(state, { stick: 12 }, []))),
    );
    assert.equal(share(), "0.2", "12 of 60");
    await inAct(() =>
      screen.update(propsOf(withPieces(state, { stick: 1 }, []))),
    );
    assert.equal(Number(share()), 1 / 60, "no least width");
    await inAct(() =>
      screen.update(propsOf(withPieces(state, { stick: 60 }, []))),
    );
    assert.equal(share(), "1");

    const declared = (element, ...properties) =>
      lastDeclared(page.document, element, ...properties);
    assert.equal(declared(bar(), "height"), "var(--chest-bar-height)");
    assert.equal(declared(bar(), "border-radius"), "var(--radius-chest-bar)");
    assert.equal(
      declared(bar(), "background-color", "background"),
      "var(--highlight)",
    );
    assert.equal(declared(bar(), "overflow"), "hidden");
    assert.equal(
      declared(fill(), "background-color", "background"),
      "var(--accent)",
    );
    assert.equal(declared(fill(), "width"), "calc(var(--share) * 100%)");
    assert.equal(declared(fill(), "min-width"), null, "no least width");
  });
});

// Catches an empty chest with no sentence, a sentence in another role, a grid or a fill left in a chest
// with nothing in it, and a sentence that does not go once an item comes.
test("an empty chest stands as the track of the bar alone over „Skrzynka jest pusta.” in text-secondary, with no grid, and the items bring the grid back", async () => {
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{places} / {cap}” under the name of the tab „Skrzynka”, such as „12 / 60”, {places} being the places its things take together, and at the top of that tab as a bar of how full the chest is, its fill in `accent`; for an empty chest the counter reads „0 / 60” and the tab holds „Skrzynka jest pusta.” in place of the grid of the chest."
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab"
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const state = teamOf(1);
    const { screen } = await mount(page, propsOf(withChest(state, {})));
    const card = () => chestPanel(page.root);
    assert.equal(counterOf(page.root, "Skrzynka"), "0 / 60");
    const bar = card().querySelector(".chest-bar");
    assert.ok(bar, "the track stands");
    assert.equal(card().querySelector(".chest-bar-fill"), null, "no fill");
    const sentence = card().querySelector(".headquarters-empty");
    assert.equal(sentence.textContent, "Skrzynka jest pusta.");
    assert.ok(inOrder(bar, sentence), "under the track");
    assert.equal(
      lastDeclared(page.document, sentence, "color"),
      "var(--text-secondary)",
    );
    assert.equal(card().querySelector(".chest-grid"), null);
    assert.equal(all(card(), "h2, h3").length, 0);

    await inAct(() => screen.update(propsOf(withChest(state, { stick: 2 }))));
    assert.equal(card().querySelector(".headquarters-empty"), null);
    assert.equal(chestTiles(page.root).length, 1);
    assert.ok(card().querySelector(".chest-bar-fill"));
  });
});

// Catches a grid left at the five columns of the mockup or with a count of columns of its own in the
// computer layout, a gap other than 6 px, and a phone layout whose columns do not stretch to the row, which
// would leave the tiles rectangular or fixed at five. jsdom lays nothing out, so the case reads the rules
// that do it; the layout is the walk's (styleguide rule "A change is checked in both layouts").
test("the grid stands in columns of the width of a tile, as many as fit, 6 px apart, and in the phone layout in columns of at least that width stretched to the row", async () => {
  // decision: D-503 "The tab „Skrzynka” of Siedziba shows the chest as a grid of square tiles, each with the icon of its item (D-27): one tile for each counted item the chest holds, with its count in its corner, and one for each piece of a kind kept piece by piece (D-475), in the order of the game's data and the pieces of one kind in the order they came into the chest."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(withChest(teamOf(1), { stick: 3 })));
    const grid = chestPanel(page.root).querySelector(".chest-grid");
    const declared = (...properties) =>
      lastDeclared(page.document, grid, ...properties);
    assert.equal(declared("display"), "grid");
    assert.equal(
      declared("grid-template-columns"),
      "repeat(auto-fill, var(--item-tile-size))",
    );
    assert.equal(declared("gap"), "var(--item-grid-gap)");
    assert.equal(declared("list-style"), "none");
    const phone = phoneRules(page.document)
      .filter((rule) => grid.matches(rule.selectorText))
      .map((rule) => rule.style.getPropertyValue("grid-template-columns"))
      .findLast((value) => value !== "");
    assert.equal(
      phone.replace(/\s+/g, ""),
      "repeat(auto-fill,minmax(var(--item-tile-size),1fr))",
    );
  });
});

// Catches a tile that opens nothing, details beside no tile or under the screen, details that miss the
// icon, the name, the count, the description, the numbers of a piece or „✕”, a count of „1” at a piece
// of two, a tile not framed while its details stand, and a click that takes the focus off the tile.
test("a click on a tile opens its details in a window over the screen beside it with the icon, the name, how many of it the chest holds, the description and „✕”, the tile framed meanwhile and the focus on it", async () => {
  // decision: D-503 "A tile is a button that gives the name of its item under the pointer and opens its details at a click or a touch, in a window beside the tile in the computer layout and in a sheet that slides in from the bottom of the screen in the phone layout (D-396), each lying over the screen (D-40), and the tile stands framed in `accent` while its details stand open."
  // decision: D-503 "The details give how many of the item the chest holds as „w skrzynce: {n}”, {n} counting the pieces of that item in the chest, in the details of a piece too, so that the details of each of two clubs read „w skrzynce: 2”."
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const state = withPieces(teamOf(1), { stick: 5, club: 2 }, [
      FIRST_CLUB,
      SECOND_CLUB,
    ]);
    await mount(page, propsOf(state));
    const { document } = page;
    assert.equal(detailsBlock(document), undefined, "closed at first");
    assert.deepEqual(openTiles(page.root), ["false", "false", "false"]);

    await press(tabNamed(page.root, "Skrzynka"));
    const stick = tileLabelled(page.root, "patyk: 5");
    stick.focus();
    await press(stick);
    const block = detailsBlock(document);
    assert.ok(block.classList.contains("over-screen-window"));
    assert.equal(document.querySelector(".over-screen-layer"), null);
    assert.equal(block.parentElement, document.body, "lies over the screen");
    assert.equal(block.getAttribute("role"), "dialog");
    assert.equal(block.getAttribute("aria-label"), "Szczegóły: Patyk");
    assert.equal(block.style.top, "8px", "8 px under its tile");
    assert.equal(text(block, ".item-details-name"), "Patyk");
    assert.equal(text(block, ".item-details-count"), "w skrzynce: 5");
    assert.equal(
      text(block, ".item-details-description"),
      ITEMS.stick.description,
    );
    assert.ok(
      block.querySelector(".item-details-icon .game-icon"),
      "the icon in its square",
    );
    assert.equal(block.querySelector(".item-details-piece"), null);
    assert.deepEqual(
      all(block, "button").map((button) => button.textContent),
      ["Wszystkie", "Wyrzuć 1", "✕"],
    );
    assert.deepEqual(openTiles(page.root), ["true", "false", "false"]);
    assert.equal(document.activeElement, stick, "the focus stays on the tile");

    const second = tileLabelled(page.root, SECOND_CLUB_WORDS);
    second.focus();
    await press(second);
    const next = detailsBlock(document);
    assert.equal(text(next, ".item-details-name"), "Tłuk");
    assert.equal(
      text(next, ".item-details-count"),
      "w skrzynce: 2",
      "the clubs of the chest, not the one",
    );
    assert.equal(
      text(next, ".item-details-piece"),
      "18/18 ciosów, 9 obrażeń",
      "the numbers of that piece, without the name",
    );
    assert.deepEqual(openTiles(page.root), ["false", "false", "true"]);
    const first = tileLabelled(page.root, FIRST_CLUB_WORDS);
    first.focus();
    await press(first);
    assert.equal(
      text(detailsBlock(document), ".item-details-count"),
      "w skrzynce: 2",
    );
    assert.equal(
      text(detailsBlock(document), ".item-details-piece"),
      "16/22 ciosów, 14 obrażeń",
    );
  });
});

// Catches details that „✕” or Escape leaves open or leaves the focus off the tile, a click outside that
// does not close them, one that eats the click so that it acts nowhere, a focus pulled to the tile off the
// place that took the click, a place with no focus that leaves the page holding it, and a click inside
// the details that closes them.
test("the details close by „✕” and Escape and give the focus to their tile; a click outside closes them and acts where it landed, the focus staying there or going to the tile where that place takes none", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    await mount(page, propsOf(withChest(teamOf(1), { stick: 5, moss: 2 })));
    const { document } = page;
    const stick = tileLabelled(page.root, "patyk: 5");
    const open = async () => {
      stick.focus();
      await press(stick);
      assert.ok(detailsBlock(document), "the details stand");
    };

    await press(tabNamed(page.root, "Skrzynka"));
    await open();
    await press(buttonNamed(detailsBlock(document), "✕"));
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.activeElement, stick, "„✕” gives the tile the focus");
    assert.deepEqual(openTiles(page.root), ["false", "false"]);

    await open();
    await pressKey(document, "Escape");
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.activeElement, stick, "Escape too");

    await open();
    await press(detailsBlock(document).querySelector(".item-details-name"));
    assert.ok(detailsBlock(document), "a click inside leaves them open");

    // A click on a tab: it closes the details and the tab acts; the focus stays on the tab.
    const team = tabNamed(page.root, "Drużyna");
    team.focus();
    await press(team);
    assert.equal(detailsBlock(document), undefined);
    assert.equal(team.getAttribute("aria-pressed"), "true", "the tab acted");
    assert.equal(document.activeElement, team);
    await press(tabNamed(page.root, "Skrzynka"));

    // A click on a place that takes no focus: the tile has it.
    await open();
    document.activeElement.blur();
    await press(page.root.querySelector(".headquarters h2"));
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.activeElement, stick);
  });
});

// Catches details that a click on another tile closes and leaves closed, one frame left on the tile
// first opened, and a second click on the open tile that closes its details, which would be a toggle.
test("in the computer layout a click on another tile shows its details at once, and a second click on the open tile leaves them open", async () => {
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    await mount(page, propsOf(withChest(teamOf(1), { stick: 5, moss: 2 })));
    const { document } = page;
    const stick = tileLabelled(page.root, "patyk: 5");
    const moss = tileLabelled(page.root, "mech: 2");
    await press(tabNamed(page.root, "Skrzynka"));
    stick.focus();
    await press(stick);
    moss.focus();
    await press(moss);
    assert.equal(all(document, ".over-screen").length, 1, "one block stands");
    assert.equal(text(detailsBlock(document), ".item-details-name"), "Mech");
    assert.deepEqual(openTiles(page.root), ["false", "true"]);
    assert.equal(document.activeElement, moss);

    await press(moss);
    assert.equal(text(detailsBlock(document), ".item-details-name"), "Mech");
    assert.deepEqual(openTiles(page.root), ["false", "true"]);
    await press(stick);
    assert.equal(text(detailsBlock(document), ".item-details-name"), "Patyk");
    assert.deepEqual(openTiles(page.root), ["true", "false"]);
  });
});

// Catches details that stand as a window in the phone layout, a layer that is missing, one that lets a
// touch through to the tile under it or opens another tile's details, a sheet that only „✕” closes, and a
// focus that does not go back to the tile.
test("in the phone layout the details are a sheet over a layer that takes each touch outside it and only closes it, the focus going to the tile", async () => {
  // decision: D-503 "A tile is a button that gives the name of its item under the pointer and opens its details at a click or a touch, in a window beside the tile in the computer layout and in a sheet that slides in from the bottom of the screen in the phone layout (D-396), each lying over the screen (D-40), and the tile stands framed in `accent` while its details stand open."
  await withPage(async (page) => {
    setWidth(page.window, PHONE);
    await mount(page, propsOf(withChest(teamOf(1), { stick: 5, moss: 2 })));
    const { document } = page;
    const stick = tileLabelled(page.root, "patyk: 5");
    await press(tabNamed(page.root, "Skrzynka"));
    stick.focus();
    await press(stick);
    const sheet = detailsBlock(document);
    assert.ok(sheet.classList.contains("over-screen-sheet"));
    assert.equal(sheet.classList.contains("over-screen-window"), false);
    const layer = document.querySelector(".over-screen-layer");
    assert.ok(layer, "the layer stands under the sheet");
    assert.ok(inOrder(layer, sheet));
    assert.deepEqual(
      all(sheet, "button").map((button) => button.textContent),
      ["Wszystkie", "Wyrzuć 1", "✕"],
    );
    assert.equal(document.activeElement, stick, "the focus stays on the tile");

    await press(layer);
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.querySelector(".over-screen-layer"), null);
    assert.deepEqual(openTiles(page.root), ["false", "false"], "none opened");
    assert.equal(document.activeElement, stick);

    await press(stick);
    await press(buttonNamed(detailsBlock(document), "✕"));
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.activeElement, stick);
    await press(stick);
    await pressKey(document, "Escape");
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.activeElement, stick);
  });
});

// Catches details left open over the tab „Drużyna” after a change of tab, ones that come back with the
// tab, details left over the next screen after the player leaves Siedziba, and a frame that stays.
test("a change of tab and a leaving of Siedziba close the details, and they do not come back", async () => {
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const registry = await inAct(() =>
      registryOn(page.root, withChest(teamOf(1), { stick: 5 })),
    );
    await inAct(() => registry.start());
    const { document } = page;
    await press(tabNamed(page.root, "Skrzynka"));
    await press(tileLabelled(page.root, "patyk: 5"));
    assert.ok(detailsBlock(document));
    await press(tabNamed(page.root, "Drużyna"));
    assert.equal(detailsBlock(document), undefined, "a change of tab");
    await press(tabNamed(page.root, "Skrzynka"));
    assert.equal(detailsBlock(document), undefined, "they do not come back");
    assert.deepEqual(openTiles(page.root), ["false"]);

    await press(tileLabelled(page.root, "patyk: 5"));
    assert.ok(detailsBlock(document));
    await inAct(() => registry.show({ kind: "maps" }, "go"));
    assert.equal(detailsBlock(document), undefined, "a leaving");
    await inAct(() => registry.show({ kind: "headquarters" }, "go"));
    assert.equal(detailsBlock(document), undefined, "they do not come back");
    await press(tabNamed(page.root, "Skrzynka"));
    assert.deepEqual(openTiles(page.root), ["false"]);
    await inAct(() => registry.dispose());
  });
});

// Catches details of a counted item that keep the count they opened with, that follow the place of the
// tile in the grid and not the item, that stay over a kind the chest no longer holds, and a frame left
// on the tile whose item moved.
test("the details of a counted item follow its kind with its new count, the frame with them, and close once the chest holds none of it", async () => {
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const state = teamOf(1);
    const { screen } = await mount(
      page,
      propsOf(withChest(state, { stick: 5, moss: 2 })),
    );
    const { document } = page;
    const redraw = (pieces) =>
      inAct(() => screen.update(propsOf(withChest(state, pieces))));
    const count = () => text(detailsBlock(document), ".item-details-count");
    await press(tabNamed(page.root, "Skrzynka"));
    await press(tileLabelled(page.root, "mech: 2"));
    assert.equal(count(), "w skrzynce: 2");

    await redraw({ stick: 5, moss: 3 });
    assert.equal(count(), "w skrzynce: 3");
    assert.deepEqual(openTiles(page.root), ["false", "true"]);

    // A kind that comes between them in the data moves the tile of moss to the third place.
    await redraw({ stick: 5, berry: 1, moss: 3 });
    assert.deepEqual(
      chestTiles(page.root).map((tile) => tile.getAttribute("aria-label")),
      ["patyk: 5", "jagoda: 1", "mech: 3"],
    );
    assert.deepEqual(openTiles(page.root), ["false", "false", "true"]);
    assert.equal(text(detailsBlock(document), ".item-details-name"), "Mech");
    assert.equal(count(), "w skrzynce: 3");

    await redraw({ stick: 5, berry: 1 });
    assert.equal(detailsBlock(document), undefined, "none of the kind is left");
    assert.deepEqual(openTiles(page.root), ["false", "false"]);
  });
});

// Catches details of a piece that stay with the place in the grid while another piece took it, or that
// follow the first equal piece where its own place still holds one, and details that stay over a piece the
// chest no longer holds.
test("the details of a piece follow that piece, at its place where it stands there and otherwise as the first equal piece, and close where there is none", async () => {
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const state = teamOf(1);
    const clubs = (...pieces) =>
      withPieces(state, { club: pieces.length }, pieces);
    const { screen } = await mount(
      page,
      propsOf(clubs(FIRST_CLUB, SECOND_CLUB)),
    );
    const { document } = page;
    const redraw = (...pieces) =>
      inAct(() => screen.update(propsOf(clubs(...pieces))));
    await press(tabNamed(page.root, "Skrzynka"));
    await press(chestTiles(page.root)[1]);
    assert.equal(
      text(detailsBlock(document), ".item-details-piece"),
      "18/18 ciosów, 9 obrażeń",
    );

    // A piece comes in at the end: the open one stays at its place, with the new count.
    await redraw(FIRST_CLUB, SECOND_CLUB, FIRST_CLUB);
    assert.deepEqual(openTiles(page.root), ["false", "true", "false"]);
    assert.equal(
      text(detailsBlock(document), ".item-details-count"),
      "w skrzynce: 3",
    );

    // The piece before it is taken: its place holds another piece, so it is found where it stands now.
    await redraw(SECOND_CLUB, FIRST_CLUB);
    assert.deepEqual(openTiles(page.root), ["true", "false"]);
    assert.equal(
      text(detailsBlock(document), ".item-details-piece"),
      "18/18 ciosów, 9 obrażeń",
    );

    // Where its own place still holds an equal piece it stays there, not at the first equal one.
    await redraw(FIRST_CLUB, SECOND_CLUB, SECOND_CLUB);
    assert.deepEqual(
      openTiles(page.root),
      ["false", "true", "false"],
      "the first equal piece, since the old place 0 holds another",
    );
    await press(chestTiles(page.root)[2]);
    assert.deepEqual(openTiles(page.root), ["false", "false", "true"]);
    await redraw(SECOND_CLUB, SECOND_CLUB, SECOND_CLUB);
    assert.deepEqual(
      openTiles(page.root),
      ["false", "false", "true"],
      "at its own place, which still holds an equal piece",
    );
    await redraw(FIRST_CLUB, SECOND_CLUB, FIRST_CLUB);
    assert.deepEqual(
      openTiles(page.root),
      ["false", "true", "false"],
      "its place holds another piece, so the first equal one",
    );

    await redraw(FIRST_CLUB);
    assert.equal(detailsBlock(document), undefined, "no equal piece is left");
    assert.deepEqual(openTiles(page.root), ["false"]);
  });
});

// Catches a focus left on the page when the tile that held it goes with its details: the keyboard would
// then start the screen from its top (styleguide, "Focus does not fall to the page").
test("where the tile that holds the focus goes, the focus goes to the tab „Skrzynka”", async () => {
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const state = teamOf(1);
    const { screen } = await mount(
      page,
      propsOf(withChest(state, { stick: 5, moss: 1 })),
    );
    const { document } = page;
    const tab = tabNamed(page.root, "Skrzynka");
    await press(tab);
    const stick = tileLabelled(page.root, "patyk: 5");
    stick.focus();
    await press(stick);
    await inAct(() => screen.update(propsOf(withChest(state, { moss: 1 }))));
    assert.equal(detailsBlock(document), undefined);
    assert.equal(document.activeElement, tab);

    // A tile that goes with no details open takes the same way, and a tile that stays takes nothing.
    const moss = tileLabelled(page.root, "mech: 1");
    moss.focus();
    await inAct(() => screen.update(propsOf(withChest(state, { moss: 2 }))));
    assert.equal(document.activeElement, moss, "the tile that stays keeps it");
    await inAct(() => screen.update(propsOf(withChest(state, {}))));
    assert.equal(document.activeElement, tab);
  });
});

// --- entering and leaving ----------------------------------------------------------------------

/**
 * A registry of screens in `root` that holds the entry of Siedziba and one stand-in entry for every
 * other kind of screen, over `state`, with `first` as the first screen; the screens' own hooks are the
 * ones the registry calls when the player moves (D-280).
 */
function registryOn(root, state, first = { kind: "headquarters" }) {
  const read = typeof state === "function" ? state : () => state;
  const others = (kinds) => ({
    kinds,
    lives: "always",
    build: () => ({
      element: root.ownerDocument.createElement("section"),
      drawResult() {},
      drawReading() {},
      dispose() {},
    }),
  });
  const store = {
    get: read,
    moment: () => NOW,
    act() {},
    actWithoutCatchUp() {},
  };
  return createScreenRegistry({
    element: root,
    entries: [
      createHeadquartersEntry({ store }),
      others([
        "character",
        "programs",
        "program",
        "function",
        "run",
        "maps",
        "map",
        "journeyPage",
        "journey",
        "knowledge",
        "accounts",
      ]),
    ],
    first,
    address: { go() {}, replace() {} },
    state: read,
    onPlace() {},
  });
}

const chosenTab = (root) =>
  all(root, ".tabs button")
    .find((tab) => tab.getAttribute("aria-pressed") === "true")
    ?.firstChild.textContent.trim();

// Catches a tab that stays where the player left it when they come back, and one that is lost at a
// redraw or at the item „Siedziba” of the menu bar on Siedziba, which changes no address.
test("every entering of Siedziba opens „Drużyna”, a change of address to it from another screen, back and forward included, and a redraw or the item of the bar on Siedziba does not", async () => {
  // decision: D-502 "Each entering of Siedziba opens the tab „Drużyna”."
  await withPage(async (page) => {
    const state = withChest(teamOf(2), { stick: 3 });
    const registry = await inAct(() => registryOn(page.root, state));
    await inAct(() => registry.start());
    assert.equal(chosenTab(page.root), "Drużyna", "the first screen opens it");

    await press(tabNamed(page.root, "Skrzynka"));
    assert.equal(chosenTab(page.root), "Skrzynka");
    // The item „Siedziba” on Siedziba shows the same screen again, with no new entry of the history; a
    // result of the simulation and a reading of the clock draw it again.
    await inAct(() => registry.show({ kind: "headquarters" }, "none"));
    await inAct(() => registry.drawResult([]));
    await inAct(() => registry.drawReading());
    assert.equal(chosenTab(page.root), "Skrzynka");

    // To another screen and back by a link, the browser's back, or „← Siedziba”: each shows the screen
    // again from another screen.
    for (const how of ["go", "none", "replace"]) {
      await press(tabNamed(page.root, "Skrzynka"));
      await inAct(() => registry.show({ kind: "maps" }, how));
      assert.equal(
        page.root.querySelector(".headquarters-screen").hidden,
        true,
      );
      await inAct(() => registry.show({ kind: "headquarters" }, how));
      assert.equal(chosenTab(page.root), "Drużyna", how);
      assert.equal(teamPanel(page.root).hidden, false);
      assert.equal(chestPanel(page.root).hidden, true);
    }
    await inAct(() => registry.dispose());
  });
});

// Catches a screen built on another screen's address, a reload on Siedziba or a page that begins on
// another screen, that shows the chest.
test("a page that begins on Siedziba, or on another screen and goes to it, shows „Drużyna”", async () => {
  // decision: D-502 "Each entering of Siedziba opens the tab „Drużyna”."
  await withPage(async (page) => {
    const state = teamOf(1);
    const registry = await inAct(() =>
      registryOn(page.root, state, { kind: "maps" }),
    );
    await inAct(() => registry.start());
    await inAct(() => registry.show({ kind: "headquarters" }, "go"));
    assert.equal(chosenTab(page.root), "Drużyna");
    await inAct(() => registry.dispose());
  });
});

// Catches the open tile of a new character, with its typed name, lost at a change of tab or at a leaving,
// and one that comes back as another element.
test("„+ nowa postać” open with its typed name stays through a change of tab and through a leaving of Siedziba", async () => {
  await withPage(async (page) => {
    const registry = await inAct(() => registryOn(page.root, teamOf(1)));
    await inAct(() => registry.start());
    await press(addTile(page.root));
    const field = nameField(page.root);
    await typeInto(field, "Ol");
    await press(tabNamed(page.root, "Skrzynka"));
    await press(tabNamed(page.root, "Drużyna"));
    assert.equal(
      nameField(page.root),
      field,
      "the same field after a change of tab",
    );
    assert.equal(field.value, "Ol");
    await inAct(() => registry.show({ kind: "maps" }, "go"));
    await inAct(() => registry.show({ kind: "headquarters" }, "go"));
    assert.equal(nameField(page.root), field, "the same field after a leaving");
    assert.equal(field.value, "Ol");
    await inAct(() => registry.dispose());
  });
});

// Catches a window „Autorzy grafiki” that stays over the next screen after the player leaves Siedziba,
// where nothing under it would close it, and one that a change of tab leaves open.
test("the window „Autorzy grafiki” closes when the player leaves Siedziba and does not come back with it", async () => {
  // decision: D-27 "The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen, as the details of an item of the chest are (D-503); it closes with „✕”, with a click outside it and with Escape."
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    const registry = await inAct(() => registryOn(page.root, teamOf(1)));
    await inAct(() => registry.start());
    const link = buttonNamed(page.root, "Autorzy grafiki");
    await press(link);
    assert.ok(creditsBlock(page.document));
    await inAct(() => registry.show({ kind: "maps" }, "go"));
    assert.equal(creditsBlock(page.document), null);
    await inAct(() => registry.show({ kind: "headquarters" }, "go"));
    assert.equal(creditsBlock(page.document), null, "it does not come back");
    assert.equal(link.getAttribute("aria-expanded"), "false");
    await press(link);
    assert.ok(creditsBlock(page.document));
    await inAct(() => registry.dispose());
  });
});

// Catches the boundary's way to close what stands open in a tab: a closer that is not called at a
// change of tab or at a leaving, one called twice, and one called after it was taken back.
test("the closers of the tabs close what is registered, each once at each closing, and none after it is taken back", () => {
  const closers = createTabClosers();
  const calls = [];
  const takeBackFirst = closers.add(() => calls.push("first"));
  closers.add(() => calls.push("second"));
  closers.closeAll();
  assert.deepEqual(calls, ["first", "second"]);
  takeBackFirst();
  closers.closeAll();
  assert.deepEqual(calls, ["first", "second", "second"]);
});

// Catches a change of tab that closes nothing, a pick of the chosen tab that closes what stands open, an
// entering that leaves the chest chosen or closes nothing, and a leaving that leaves what stands open. The
// content of a tab that registers a closer is that of the later slices; here the closers stand alone.
test("a pick of another tab closes what stands open and a pick of the chosen one does not; an entering opens „Drużyna”; a leaving closes", () => {
  // decision: D-502 "Each entering of Siedziba opens the tab „Drużyna”."
  const session = createSession();
  const calls = [];
  session.closers.add(() => calls.push("closed"));
  const changes = [];
  session.subscribe(() => changes.push(session.tab()));
  assert.equal(session.tab(), "team");
  session.pick("team");
  assert.deepEqual(calls, [], "the chosen tab picked again closes nothing");
  session.pick("chest");
  assert.deepEqual(calls, ["closed"]);
  assert.equal(session.tab(), "chest");
  session.leave();
  assert.deepEqual(calls, ["closed", "closed"]);
  assert.equal(session.tab(), "chest", "a leaving leaves the tab");
  session.enter();
  assert.deepEqual(calls, ["closed", "closed", "closed"]);
  assert.equal(session.tab(), "team");
  assert.deepEqual(
    changes,
    ["chest", "team"],
    "each change tells the screen once",
  );
  session.enter();
  assert.deepEqual(
    changes,
    ["chest", "team"],
    "an entering on „Drużyna” changes nothing",
  );
});

// --- time, earning loops -----------------------------------------------------------------------------

// Catches the plaque of the resurrection drawn in each card again, or anywhere but at the right at the top
// of the tab „Drużyna” and above the cards, standing under a heading of a section that D-287 takes out of
// the tab, drawn as the line of text it replaces, or drawn a second time (D-217).
test("the team's plaque of the resurrection stands once, at the right at the top of the tab „Drużyna” with no heading over it and above the cards, and in no card", async () => {
  // decision: D-502 "The tab „Drużyna” has under its name the number of the characters of the team, as „1 postać”, „2 postacie” or „5 postaci”, and holds at its top the plaque of the resurrection (D-217) and under it the cards of the characters (D-447)"
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab"
  // decision: D-217 "The screen Postać, in the header card of a character (D-446), and Siedziba, once at the top of the tab „Drużyna” while the team holds a character, show the resurrection of the team as the plaque „♥ Wskrzeszenia {u} z {c}”, its text in `danger` at zero uses and in `text` otherwise, the count {c} coming from the balance data, and the card of a character on Siedziba holds none of it."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(teamOf(3)));
    const plaques = all(page.root, "button.explain");
    assert.equal(plaques.length, 1);
    const [plaque] = plaques;
    assert.equal(plaque.textContent, "♥ Wskrzeszenia 3 z 3 ⓘ");
    assert.equal(plaque.getAttribute("aria-expanded"), "false");
    const row = plaque.parentElement;
    assert.equal(row, teamPanel(page.root).firstElementChild);
    assert.equal(row.children.length, 1);
    assert.ok(row.nextElementSibling.classList.contains("team-list"));
    assert.equal(
      lastDeclared(page.document, row, "justify-content"),
      "flex-end",
      "at the right of the card",
    );
    assert.equal(page.root.querySelector(".team-resurrection"), null);
    for (const card of all(page.root, ".team-member"))
      assert.equal(card.textContent.includes("Wskrzeszen"), false);
  });
});

// Catches a plaque drawn once and left, one that loses `danger` late or early, one rebuilt as a new
// element at every reading, which would drop what stands on it, and an explanation that is not rewritten at
// the clock's moment while it stands open (D-217).
test("the plaque follows the clock's moment in the very same element, in danger at zero uses, and its open explanation is rewritten with it", async () => {
  // decision: D-217 "A click or a touch on the plaque opens beside it, over the screen (D-40), its explanation „Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem.”, followed by „Następne za {g} godz. {m} min czasu realnego.” while the stock is not full, reading „Następne za {m} min czasu realnego.” below one hour, and at zero uses by „Śmierć zabierze wprawę i wykupione stopnie.” in `danger`."
  await withPage(async (page) => {
    const nextAt = NOW + 8 * HOUR;
    const state = withResurrection(teamOf(1), 3, nextAt);
    const { screen } = await mount(page, propsOf(state));
    const plaque = plaqueOf(page.root);
    assert.equal(plaque.textContent, "♥ Wskrzeszenia 0 z 3 ⓘ");
    assert.ok(plaque.classList.contains("danger"));

    await press(plaque);
    assert.equal(plaque.getAttribute("aria-expanded"), "true");
    assert.ok(
      explanationOf(page.document).textContent.includes(
        "Następne za 8 godz. 0 min czasu realnego.",
      ),
    );

    await inAct(() => screen.update(propsOf(state, nextAt - 30 * MINUTE)));
    assert.ok(
      explanationOf(page.document).textContent.includes(
        "Następne za 30 min czasu realnego.",
      ),
      "the explanation open is rewritten at the reading",
    );
    assert.ok(
      explanationOf(page.document).textContent.includes(
        "Śmierć zabierze wprawę i wykupione stopnie.",
      ),
    );

    await inAct(() => screen.update(propsOf(state, nextAt)));
    assert.equal(plaqueOf(page.root), plaque, "the very same element");
    assert.equal(plaque.textContent, "♥ Wskrzeszenia 1 z 3 ⓘ");
    assert.equal(plaque.classList.contains("danger"), false);
    assert.equal(plaque.getAttribute("aria-expanded"), "true");
    const text = explanationOf(page.document).textContent;
    assert.ok(text.includes("Następne za 4 godz. 0 min czasu realnego."));
    assert.equal(
      text.includes("Śmierć zabierze"),
      false,
      "the sentence of a death only at zero uses",
    );
  });
});

// Catches an explanation that stays over the screen after a change of tab or after the player leaves
// Siedziba, where nothing under it would close it, and one that comes back open with the screen (D-502,
// task To do 1). A click on a tab is a click outside the explanation, which closes it as well; a leaving
// by a change of address has no click, so only the closer the screen registers closes it there.
test("the explanation of the plaque closes at a change of tab and at a leaving of Siedziba and does not come back with it", async () => {
  // decision: D-217 "The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”."
  // decision: D-502 "Each entering of Siedziba opens the tab „Drużyna”."
  await withPage(async (page) => {
    const registry = await inAct(() => registryOn(page.root, teamOf(2)));
    await inAct(() => registry.start());
    await press(plaqueOf(page.root));
    assert.ok(explanationOf(page.document), "the explanation stands open");

    await press(tabNamed(page.root, "Skrzynka"));
    assert.equal(
      explanationOf(page.document),
      null,
      "a change of tab closes it",
    );
    await press(tabNamed(page.root, "Drużyna"));
    assert.equal(explanationOf(page.document), null, "it does not come back");
    assert.equal(plaqueOf(page.root).getAttribute("aria-expanded"), "false");

    await press(plaqueOf(page.root));
    assert.ok(explanationOf(page.document));
    await inAct(() => registry.show({ kind: "maps" }, "go"));
    assert.equal(explanationOf(page.document), null, "a leaving closes it");
    await inAct(() => registry.show({ kind: "headquarters" }, "go"));
    assert.equal(explanationOf(page.document), null, "it does not come back");
    assert.equal(plaqueOf(page.root).getAttribute("aria-expanded"), "false");
    await press(plaqueOf(page.root));
    assert.ok(explanationOf(page.document), "the plaque opens it again");
    await inAct(() => registry.dispose());
  });
});

// Catches an earning loop line and „Zatrzymaj” drawn at a character that has no earning loop, a button that does not
// reach the page's `stop` with the character's number, and the line of a stop missing after it (D-244,
// D-245).
test("a running earning loop shows its line with „Zatrzymaj”, which asks the page to stop that character; a stopped earning loop shows „W obozie” with its line under it", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell"
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too, and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons (D-44)"
  // decision: D-244 "A running earning loop shows on the card and the screen of its character as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”"
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  await withPage(async (page) => {
    const state = teamOf(2);
    const looping = { ...state, loops: { 2: LOOP } };
    const { screen, calls } = await mount(page, propsOf(looping));
    assert.equal(
      text(rowOf(page.root, "Ola"), ".team-member-loop"),
      "Pętla: Las · przejście 3 · minuta 212 · domknięte 2",
    );
    const ala = rowOf(page.root, "Ala");
    assert.equal(ala.querySelector(".team-member-loop"), null);
    assert.equal(buttonLabelled(ala, "Zatrzymaj: Ala"), undefined);
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ola");
    assert.ok(stop.classList.contains("destructive"));
    await press(stop);
    assert.deepEqual(calls, [["stop", 2]]);

    await inAct(() =>
      screen.update(propsOf({ ...state, stoppedLoops: { 2: { eating: 4 } } })),
    );
    const ola = rowOf(page.root, "Ola");
    assert.equal(ola.querySelector(".team-member-loop"), null);
    assert.equal(buttonLabelled(ola, "Zatrzymaj: Ola"), undefined);
    assert.deepEqual(
      all(ola.querySelector(".team-member-status"), "p").map(
        (line) => `${line.className}: ${line.textContent}`,
      ),
      [
        "team-member-state: W obozie",
        "team-member-stopped: Pętla zatrzymana · wprawa: Jedzenie +4",
      ],
    );
    assert.equal(
      rowOf(page.root, "Ala").querySelector(".team-member-stopped"),
      null,
    );
  });
});

// Catches a card that says nothing of a character in the camp or in a manual map run, a line other
// than the one of the frame of the screen Postać, and a card not drawn anew when the minute of the
// map run, its death or its completion changes while nothing else does (D-447).
test("each card shows what its character does: „W obozie”, „Przejście: {mapa} · minuta {m}” with its end, drawn anew at each minute, death and completion", async () => {
  // decision: D-447 "The card of a character on Siedziba shows that same line, always, under the character's name and archetype: „W obozie” with its work there after it, „Przejście: {mapa} · minuta {m}” with its ending, or the line of its earning loop with „Zatrzymaj”, and after a stop of its earning loop „W obozie” with the line of the stop under it (D-245)."
  await withPage(async (page) => {
    const state = teamOf(2);
    const { screen } = await mount(page, propsOf(state));
    const stateOf = (name) =>
      text(rowOf(page.root, name), ".team-member-state");
    assert.equal(stateOf("Ala"), "W obozie");
    assert.equal(stateOf("Ola"), "W obozie");

    const entered = sentInto(state, 2);
    await inAct(() => screen.update(propsOf(entered)));
    assert.equal(stateOf("Ala"), "W obozie");
    assert.equal(stateOf("Ola"), "Przejście: Las · minuta 0");

    const at = (run) =>
      propsOf({ ...entered, run: { ...entered.run, ...run } });
    // Nothing but the run's minute changes: the card is drawn anew all the same.
    await inAct(() => screen.update(at({ minute: 17 })));
    assert.equal(stateOf("Ola"), "Przejście: Las · minuta 17");
    await inAct(() =>
      screen.update(at({ minute: 17, death: { minute: 17, cause: "cold" } })),
    );
    assert.equal(stateOf("Ola"), "Przejście: Las · minuta 17 · postać zginęła");
    await inAct(() =>
      screen.update(at({ minute: 30, completion: { minute: 30 } })),
    );
    assert.equal(
      stateOf("Ola"),
      "Przejście: Las · minuta 30 · mapa rozwiązana",
    );
  });
});

// Catches the button that fits the state missing from the foot of a card or standing in a state it does
// not fit: „Wybierz mapę →” as the main button, the link to the maps, at a character in the camp also
// after a stop, „Podejrzyj wyprawę” as the plain button, the link to the screen of the map run, at the
// character of a manual map run going, paused or ended, and neither at a character in an earning loop;
// the foot standing above the report or above the card's own lines (D-447, D-330).
test("the foot of a card holds „Wybierz mapę →” at a character in the camp, „Podejrzyj wyprawę” at the character of a manual map run and nothing at one in an earning loop, under the report", async () => {
  // decision: D-447 "While the character is at the camp, the main button of the screen Postać (D-274), „Wybierz mapę →”, a link to the catalog of maps, stands at the right of its header card, under the facts in the phone layout, and the same main button stands at the foot of its card on Siedziba, one on the card of each character at the camp; each leads to `#/mapy` (D-280)."
  // decision: D-447 "In a manual map run and in an earning loop neither stands, and the card on Siedziba of the character of a manual map run holds at its foot the plain button „Podejrzyj wyprawę”, which leads to the screen of that map run (D-280)."
  // decision: D-280 "„Wybierz mapę →”, the main button (D-274) of the header card of a character at the camp on the screen Postać and of its card on Siedziba (D-447), is a link to `#/mapy` that picks no map and no character."
  // decision: D-280 "„Podejrzyj wyprawę” on the card on Siedziba of the character of a manual map run (D-447) leads to the screen of that map run"
  await withPage(async (page) => {
    const state = { ...reported(), loops: {} };
    const { screen } = await mount(page, propsOf(state));
    const buttonOf = (name) =>
      footOf(rowOf(page.root, name))?.firstElementChild;

    for (const name of ["Ala", "Ola"]) {
      const card = rowOf(page.root, name);
      const link = buttonOf(name);
      assert.equal(link.localName, "a");
      assert.equal(link.textContent, "Wybierz mapę →");
      assert.equal(link.getAttribute("href"), "#/mapy");
      assert.ok(link.classList.contains("button"));
      assert.ok(link.classList.contains("main"));
      assert.equal(
        link.classList.contains("large"),
        false,
        "a plain button's height",
      );
      assert.equal(
        card.lastElementChild,
        footOf(card),
        "the foot ends the card",
      );
      assert.equal(
        footOf(card).previousElementSibling,
        card.querySelector(".team-member-report"),
        "the foot stands under the report",
      );
    }

    // A stop of its earning loop leaves it in the camp, with the same button.
    await inAct(() =>
      screen.update(propsOf({ ...state, stoppedLoops: { 2: { eating: 4 } } })),
    );
    assert.equal(buttonOf("Ola").textContent, "Wybierz mapę →");

    // An earning loop: no button of the foot, and no foot.
    await inAct(() => screen.update(propsOf({ ...state, loops: { 2: LOOP } })));
    assert.equal(footOf(rowOf(page.root, "Ola")), null);
    assert.equal(buttonOf("Ala").textContent, "Wybierz mapę →");

    // The manual map run: „Podejrzyj wyprawę” to its screen, going, paused and ended.
    const entered = sentInto(teamOf(2), 2);
    const at = (run) =>
      propsOf({ ...entered, run: { ...entered.run, ...run } });
    for (const run of [
      {},
      { minute: 9 },
      { minute: 17, death: { minute: 17, cause: "cold" } },
      { minute: 30, completion: { minute: 30 } },
    ]) {
      await inAct(() => screen.update(at(run)));
      const peek = buttonOf("Ola");
      assert.equal(peek.localName, "a");
      assert.equal(peek.textContent, "Podejrzyj wyprawę");
      assert.equal(peek.getAttribute("href"), "#/postac/2/przejscie");
      assert.ok(peek.classList.contains("button"));
      assert.equal(peek.classList.contains("main"), false, "the plain button");
      assert.equal(buttonOf("Ala").textContent, "Wybierz mapę →");
    }
    await inAct(() => screen.update(propsOf({ ...entered, paused: true })));
    assert.equal(buttonOf("Ola").textContent, "Podejrzyj wyprawę");
  });
});

// Catches the green frame and the dot left on a card whose character is in the camp, missing on one that
// is on a map run, in an earning loop or in a manual map run, or drawn in another role than `positive`; the
// dot of the camp in another role than `text-secondary`; the dot standing beside the name and not before
// the line of what the character does; and the card with a background of its own, a frame in `divider`,
// or another radius, padding or gap between its rows than the card's (D-39, D-42; styleguide rule
// "The screen Siedziba").
test("a card whose character is in an earning loop or a manual map run has its frame and dot in positive, the dot before the line of what it does; a card in the camp has its frame in control-border and its dot in text-secondary", async () => {
  // decision: D-447 "`positive` also stands as the frame of a character's card on Siedziba and as the dot „●” before the line of what it does, wherever that line stands, while it is not at the camp, the dot in `text-secondary` at the camp; that frame is no frame at a text (D-279), takes no colour from the text beside it and has a contrast ratio of at least 3:1 against `panel` and `highlight`, the colours it touches."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText().replaceAll(
      ":hover",
      ".is-hovered",
    );
    page.document.head.append(style);
    const state = sentInto(teamOf(3), 3);
    await mount(page, propsOf({ ...state, loops: { 2: LOOP } }));
    const declared = (element, ...properties) =>
      lastDeclared(page.document, element, ...properties);
    const [ala, ola, ela] = ["Ala", "Ola", "Ela"].map((name) =>
      rowOf(page.root, name),
    );
    for (const [card, line, color, frame] of [
      [ala, ".team-member-state", "var(--text-secondary)", null],
      [ola, ".team-member-loop", "var(--positive)", "var(--positive)"],
      [ela, ".team-member-state", "var(--positive)", "var(--positive)"],
    ]) {
      const dots = all(card, ".team-member-dot");
      assert.equal(dots.length, 1);
      const [dot] = dots;
      assert.equal(dot.textContent, "●");
      assert.equal(dot.getAttribute("aria-hidden"), "true");
      assert.equal(dot.nextElementSibling, card.querySelector(line));
      assert.equal(
        card.querySelector(".team-member-head").contains(dot),
        false,
        "the dot is not beside the name",
      );
      assert.equal(declared(dot, "color"), color);
      assert.equal(
        declared(card, "border-color", "border"),
        frame ?? "var(--frame-width) solid var(--control-border)",
      );
      assert.equal(
        declared(card, "background-color", "background"),
        null,
        "no background of its own",
      );
      assert.equal(
        declared(card, "border-radius"),
        "var(--radius-character-card)",
      );
      assert.equal(declared(card, "gap"), "var(--space-s)");
      assert.match(declared(card, "padding"), /var\(--card-padding\)/);
    }
  });
});

// Catches a card that takes no background under the pointer over its link, or one that keeps it on a
// device whose pointer cannot hover, where a tap would leave it lit (D-40; styleguide rule "The screen
// Siedziba").
test("under the pointer over its link a card takes the background highlight, and on a device that cannot hover it keeps none", async () => {
  // decision: D-280 "The card of a character on Siedziba is, whole, a link named by the character's name to the screen Postać of that character"
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText().replaceAll(
      ":hover",
      ".is-hovered",
    );
    page.document.head.append(style);
    await mount(page, propsOf(teamOf(1)));
    const card = rowOf(page.root, "Ala");
    card.querySelector(".team-member-name").classList.add("is-hovered");
    assert.equal(
      lastDeclared(page.document, card, "background-color", "background"),
      "var(--highlight)",
    );
    const touch = [...page.document.styleSheets[0].cssRules]
      .filter((rule) => rule.media?.mediaText === TOUCH)
      .flatMap((rule) => [...rule.cssRules])
      .filter((rule) => card.matches(rule.selectorText))
      .map((rule) => rule.style.getPropertyValue("background"));
    assert.deepEqual(touch, ["transparent"]);
  });
});

// Catches the card's link left the size of the name, so a touch on the card beside the name would open
// nothing, and its buttons under the link's area, so a touch on „Zatrzymaj” would open the screen
// Postać instead (D-280): the stylesheet stretches the name's area over the card and lifts the buttons
// above it. jsdom lays nothing out, so the case reads the rules that do it.
test("the stylesheet stretches the area of the name's link over its card and sets the card's buttons above it", async () => {
  // decision: D-280 "The card of a character on Siedziba is, whole, a link named by the character's name to the screen Postać of that character, on which the menu bar marks Siedziba, on the screen Mapy under each of its addresses the menu bar marks Mapy, and on the screen of a map run the menu bar marks no item; „Zatrzymaj” and „Odbierz” on that card are buttons of their own and open no screen."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf({ ...teamOf(2), loops: { 1: LOOP } }));
    const card = rowOf(page.root, "Ala");
    const rules = [...page.document.styleSheets[0].cssRules];
    const stretch = rules.find(
      (rule) => rule.selectorText === ".team-member-name::after",
    );
    assert.equal(stretch.style.getPropertyValue("position"), "absolute");
    assert.equal(stretch.style.getPropertyValue("inset"), "0px");
    assert.equal(lastDeclared(page.document, card, "position"), "relative");
    const name = card.querySelector(".team-member-name");
    assert.equal(lastDeclared(page.document, name, "position"), null);
    const stop = buttonLabelled(card, "Zatrzymaj: Ala");
    assert.equal(lastDeclared(page.document, stop, "position"), "relative");
    assert.equal(lastDeclared(page.document, stop, "z-index"), "1");
    const maps = footOf(rowOf(page.root, "Ola")).firstElementChild;
    assert.equal(lastDeclared(page.document, maps, "position"), "relative");
    assert.equal(lastDeclared(page.document, maps, "z-index"), "1");
  });
});

// Catches a bar of tabs that stays at the top of the window and is drawn under a positioned part of the
// card that scrolls beneath it: a button of a card of a character sits on the layer 1 and the cards and the
// tiles stand later in the page, so a bar with no layer of its own, or a card that does not keep its layer to
// itself, lets the content show over the bar. jsdom paints nothing, so the case reads the rules that order
// the layers; the order itself is the walk's.
test("the bar of tabs has a layer above the content that scrolls under it, and a card of a character keeps the layer of its buttons to itself", async () => {
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf({ ...teamOf(2), loops: { 1: LOOP } }));
    const bar = page.root.querySelector(".headquarters-tabs .tab-bar");
    assert.ok(bar, "the bar of tabs stands");
    assert.equal(lastDeclared(page.document, bar, "z-index"), "1");
    const card = rowOf(page.root, "Ala");
    assert.equal(lastDeclared(page.document, card, "isolation"), "isolate");
    const stop = buttonLabelled(card, "Zatrzymaj: Ala");
    assert.equal(lastDeclared(page.document, stop, "z-index"), "1");
  });
});

/** The rules of the phone layout that the stylesheet holds in its block `@media (width < 1280px)`. */
const phoneRules = (document) =>
  [...document.styleSheets[0].cssRules]
    .filter((rule) => rule.media?.mediaText === "(width < 1280px)")
    .flatMap((rule) => [...rule.cssRules]);

// Catches the grid left at its five columns of 250 px or its two columns on a phone, the gap of the cards
// set apart from the gap of the cards of a section, the buttons of a card standing under its text instead of
// at its bottom, and the button at the bottom not across the card in the phone layout. jsdom lays nothing
// out, so the case reads the rules that do it; the layout itself is the walk's (styleguide rule "A change
// is checked in both layouts").
test("the cards stand in columns 260 to 320 px wide, one a row on a phone, apart by the gap of the cards, with the foot of a card at its bottom and across it on a phone", async () => {
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    await mount(page, propsOf(teamOf(2)));
    const declared = (element, ...properties) =>
      lastDeclared(page.document, element, ...properties);
    const list = page.root.querySelector(".team-list");
    assert.equal(
      declared(list, "grid-template-columns"),
      "repeat(auto-fill, minmax(260px, 320px))",
    );
    assert.ok(list.classList.contains("card-stack"), "the gap of the cards");
    assert.match(
      declared(list, "gap"),
      /var\(--space-l\)/,
      "the gap of the cards, none of its own",
    );
    assert.ok(teamPanel(page.root).classList.contains("card-stack"));
    const picture = rowOf(page.root, "Ala").querySelector(
      ".character-portrait",
    );
    assert.equal(
      picture.matches(".card"),
      false,
      "no rule of a card of a section",
    );
    assert.equal(declared(picture, "padding"), null, "no padding of a card");
    assert.equal(declared(picture, "border-radius"), null, "a square field");
    const foot = footOf(rowOf(page.root, "Ala"));
    assert.equal(declared(foot, "margin-top"), "auto");
    const phone = phoneRules(page.document);
    const phoneValue = (element, property) =>
      phone
        .filter((rule) => element.matches(rule.selectorText))
        .map((rule) => rule.style.getPropertyValue(property))
        .findLast((value) => value !== "");
    assert.equal(phoneValue(list, "grid-template-columns"), "minmax(0, 1fr)");
    // jsdom writes the shorthand `flex: 1` out whole.
    assert.equal(phoneValue(foot.firstElementChild, "flex"), "1 1 0%");
    assert.equal(
      declared(foot.firstElementChild, "flex"),
      null,
      "the button keeps its width in the computer layout",
    );
  });
});

// Catches the focus left on the page once „Zatrzymaj” takes its button away: the keyboard would then
// start the screen again from its top (styleguide, "Focus does not fall to the page").
test("after „Zatrzymaj” the focus stands on the name of that character once its earning loop has stopped", async () => {
  await withPage(async (page) => {
    const state = { ...teamOf(2), loops: { 2: LOOP } };
    let screen = null;
    await inAct(() => {
      screen = createHeadquarters({
        controls: {
          create: () => {},
          // The page stops the earning loop and gives the screen the state at once.
          stop: (characterId) =>
            screen.update(
              propsOf({
                ...state,
                loops: {},
                stoppedLoops: { [characterId]: { eating: 4 } },
              }),
            ),
          closeReport: () => {},
          takePractice: () => {},
        },
        props: propsOf(state),
      });
      page.root.append(screen.element);
    });
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ola");
    stop.focus();
    await press(stop);
    assert.equal(
      globalThis.document.activeElement,
      rowOf(page.root, "Ola").querySelector(".team-member-name"),
    );
  });
});

// Catches a focus moved although the page refused the stop and the button stays where it stood.
test("a stop the page refuses leaves the focus on „Zatrzymaj”", async () => {
  await withPage(async (page) => {
    const state = { ...teamOf(2), loops: { 2: LOOP } };
    await mount(page, propsOf(state));
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ola");
    stop.focus();
    await press(stop);
    assert.equal(globalThis.document.activeElement, stop);
  });
});

// --- the report ------------------------------------------------------------------------------

const reported = () => ({
  ...teamOf(2),
  awayReport: [
    reportLine(1, { minutes: 5, chest: { stick: 3 } }),
    reportLine(2, { minutes: 2, stop: { generation: 2, away: true } }),
  ],
});

/** The texts of the lines of the report in the card of `name`, with whether each stands in danger. */
const reportIn = (root, name) =>
  all(rowOf(root, name), ".away-report-line").map((line) => [
    line.textContent,
    line.classList.contains("danger"),
  ]);

// Catches the lines drawn above the tabs or in another character's card, with the name before them,
// a line not under the character's own lines, `danger` missing or on the wrong line, and the row above
// the tabs missing its sentence or holding a title (D-246).
test("each line of a report stands in its character's card, under its own lines, with no name, the stopped one in danger; above the tabs stands the sentence that counts them", async () => {
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  // decision: D-246 "While the report holds a line, one row above the tabs of Siedziba holds a sentence that counts its lines of earning loops, each line of an earning loop a death stopped as a loop that stopped and every other such line as a loop that went on, in `danger` where a loop stopped and in `positive` otherwise, then „Skrzynka jest pełna.” in `warning` where the chest is full, and one button „Zamknij” that closes the whole report."
  await withPage(async (page) => {
    await mount(page, propsOf(reported()));
    assert.deepEqual(reportIn(page.root, "Ala"), [
      ["5 min · skrzynka: patyk +3", false],
    ]);
    assert.deepEqual(reportIn(page.root, "Ola"), [
      [
        "pętla stanęła po 2 min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie 2.",
        true,
      ],
    ]);
    const ola = rowOf(page.root, "Ola");
    const report = ola.querySelector(".team-member-report");
    assert.equal(
      report.previousElementSibling,
      ola.querySelector(".team-member-status"),
      "the report stands under the card's own lines",
    );
    assert.equal(
      report.nextElementSibling,
      footOf(ola),
      "the foot of the card stands under the report",
    );

    const row = page.root.querySelector(".away-report");
    assert.equal(row.hidden, false);
    assert.equal(row.querySelector("h3"), null, "no title");
    const sentence = row.querySelector(".away-report-summary");
    assert.equal(
      sentence.textContent,
      "Bez ciebie 1 pętla stanęła, 1 chodziła bez przeszkód.",
    );
    assert.ok(sentence.classList.contains("danger"));
    assert.equal(row.querySelectorAll(".away-report-line").length, 0);
    assert.equal(all(row, ".away-report-full").length, 0);
    assert.deepEqual(
      all(row, "button").map((button) => button.textContent),
      ["Zamknij"],
    );
    const bar = page.root.querySelector(".tab-bar");
    assert.ok(inOrder(row, bar), "the row stands above the tabs");
    assert.equal(
      row.nextElementSibling.contains(bar),
      true,
      "the tabs stand right under the row",
    );
    assert.ok(row.parentElement.classList.contains("headquarters"));
  });
});

// Catches „Bez ciebie” said of a stop in the open game, a sentence in danger with no loop that stopped,
// and a full chest that is not said once, in the row after the sentence (D-246).
test("a stop in the open game opens the sentence with its count, a report with no stop stands in positive, and a full chest adds „Skrzynka jest pełna.” after the sentence", async () => {
  // decision: D-246 "The sentence reads „Bez ciebie {s} pętla stanęła, {k} chodziła bez przeszkód.” with each count declined — „1 pętla stanęła”, „2 pętle stanęły”, „5 pętli stanęło”, then „1 chodziła”, „2 chodziły”, „5 chodziło” — and a part of zero left out, the part of the loops that went on then reading „{k} pętla chodziła bez przeszkód”, „2 pętle chodziły”, „5 pętli chodziło”; „Bez ciebie” opens it only where every line is a line of a return, and otherwise the sentence opens with its first count."
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”"
  // decision: D-246 "While the report holds a line, one row above the tabs of Siedziba holds a sentence that counts its lines of earning loops, each line of an earning loop a death stopped as a loop that stopped and every other such line as a loop that went on, in `danger` where a loop stopped and in `positive` otherwise, then „Skrzynka jest pełna.” in `warning` where the chest is full, and one button „Zamknij” that closes the whole report."
  await withPage(async (page) => {
    const state = withChest(
      {
        ...teamOf(2),
        awayReport: [reportLine(2, { stop: { generation: 3, away: false } })],
      },
      { stick: 60 },
    );
    const { screen } = await mount(page, propsOf(state));
    const row = page.root.querySelector(".away-report");
    const sentence = () => row.querySelector(".away-report-summary");
    assert.equal(sentence().textContent, "1 pętla stanęła.");
    assert.ok(sentence().classList.contains("danger"));
    assert.deepEqual(reportIn(page.root, "Ola"), [
      [
        "pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie 3.",
        true,
      ],
    ]);
    const full = all(page.root, ".away-report-full");
    assert.equal(full.length, 1, "said once");
    assert.equal(full[0].textContent, "Skrzynka jest pełna.");
    assert.equal(full[0].previousElementSibling, sentence());

    await inAct(() =>
      screen.update(
        propsOf({
          ...teamOf(2),
          awayReport: [
            reportLine(1, { minutes: 4 }),
            reportLine(2, { minutes: 4 }),
          ],
        }),
      ),
    );
    assert.equal(
      sentence().textContent,
      "Bez ciebie 2 pętle chodziły bez przeszkód.",
    );
    assert.ok(sentence().classList.contains("positive"));
    assert.equal(sentence().classList.contains("danger"), false);
    assert.equal(all(page.root, ".away-report-full").length, 0);
  });
});

// Catches a „Zamknij” that does not reach the page's `closeReport`, a row or lines that stay once the
// page has emptied the report, and focus left on the body once the button is gone, which the next key
// press would lose (D-246).
test("„Zamknij” asks the page to close the report; once the report is empty the row and the lines in the cards go and the focus stands on the chosen tab", async () => {
  // decision: D-246 "While the report holds a line, one row above the tabs of Siedziba holds a sentence that counts its lines of earning loops, each line of an earning loop a death stopped as a loop that stopped and every other such line as a loop that went on, in `danger` where a loop stopped and in `positive` otherwise, then „Skrzynka jest pełna.” in `warning` where the chest is full, and one button „Zamknij” that closes the whole report."
  await withPage(async (page) => {
    const open = reported();
    let screen = null;
    const calls = [];
    await inAct(() => {
      screen = createHeadquarters({
        controls: {
          create: () => calls.push("create"),
          stop: () => calls.push("stop"),
          // The page empties the report and gives the screen the state at once.
          closeReport: () => {
            calls.push("closeReport");
            screen.update(propsOf({ ...open, awayReport: [] }));
          },
          takePractice: () => calls.push("takePractice"),
        },
        props: propsOf(open),
      });
      page.root.append(screen.element);
    });
    const close = buttonNamed(page.root, "Zamknij");
    close.focus();
    assert.equal(globalThis.document.activeElement, close);
    await press(close);
    assert.deepEqual(calls, ["closeReport"]);
    assert.equal(page.root.querySelector(".away-report").hidden, true);
    assert.equal(all(page.root, ".team-member-report").length, 0);
    assert.equal(
      globalThis.document.activeElement,
      tabNamed(page.root, "Drużyna"),
    );
  });
});

// Catches the focus sent to the first tab whichever tab is chosen: the tab that stood under the player's
// hand is the one that keeps it, since the heading that took it before is gone from the tab (D-287).
test("„Zamknij” gives the focus to the chosen tab, „Skrzynka” where the player chose it", async () => {
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab"
  await withPage(async (page) => {
    const open = reported();
    let screen = null;
    await inAct(() => {
      screen = createHeadquarters({
        controls: {
          create: () => {},
          stop: () => {},
          closeReport: () =>
            screen.update(propsOf({ ...open, awayReport: [] })),
          takePractice: () => {},
        },
        props: propsOf(open),
      });
      page.root.append(screen.element);
    });
    await press(tabNamed(page.root, "Skrzynka"));
    await press(buttonNamed(page.root, "Zamknij"));
    assert.equal(page.root.querySelector(".away-report").hidden, true);
    assert.equal(
      globalThis.document.activeElement,
      tabNamed(page.root, "Skrzynka"),
    );
  });
});

// Catches the focus moved to the heading although the report stays (a page that refuses the close).
test("„Zamknij” leaves the focus on its button when the report is still there", async () => {
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(reported()));
    const close = buttonNamed(page.root, "Zamknij");
    close.focus();
    await press(close);
    assert.deepEqual(calls, [["closeReport"]]);
    assert.equal(globalThis.document.activeElement, close);
  });
});

// D-246, D-189: practice waits at the earning loop of a line that went on, and „Odbierz” stands beside
// that line alone.
const waiting = (practice, runPractice = {}) => ({
  ...teamOf(2),
  loops: {
    1: {
      ...LOOP,
      practice,
      run: { ...LOOP.run, practice: runPractice, death: null },
    },
  },
  awayReport: [reportLine(1, { minutes: 5 }), reportLine(2, { minutes: 3 })],
});

// Catches the practice of the earning loop and the map run going on not both in the line, a button on a
// line with nothing waiting, a button that does not carry the name of its character, and one that opens
// the screen Postać: it is a button of its own, not a link (D-280).
test("practice waiting at an earning loop reads in its line in the card with „Odbierz” in `positive` beside it, and a line with none waiting has no button", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the destructive buttons (D-507) have their text and their frame in `danger` at rest, in every layout, and the background `highlight` besides under the pointer, and the button in `positive` has its text in `positive` at rest and under the pointer (D-39) and is the plain button in all else"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  await withPage(async (page) => {
    await mount(
      page,
      propsOf(waiting({ eating: 4 }, { eating: 1, exploration: 2 })),
    );
    const lines = ["Ala", "Ola"].map((name) =>
      rowOf(page.root, name).querySelector(".away-report-line"),
    );
    assert.deepEqual(
      lines.map((line) => text(line, ".away-report-text")),
      ["5 min · wprawa do odebrania: Eksploracja +2, Jedzenie +5", "3 min"],
    );
    assert.deepEqual(
      lines.map((line) =>
        all(line, "button").map((button) => button.textContent),
      ),
      [["Odbierz"], []],
    );
    const take = buttonLabelled(page.root, "Odbierz: Ala");
    assert.equal(take.getAttribute("class"), "button positive");
    assert.equal(take.getAttribute("type"), "button");
    assert.equal(take.closest("a"), null, "no link holds the button");
  });
});

// Catches an „Odbierz” that does not reach the page with its character, and a focus left on the
// body once the button is gone with the practice it paid (D-246; styleguide, "Focus does not fall to
// the page"): the name of the card, the element of the card that stays, takes it.
test("„Odbierz” hands the page its character; once nothing waits the button goes and the focus stands on the name of its card", async () => {
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  await withPage(async (page) => {
    const before = waiting({ eating: 4 });
    let screen = null;
    const calls = [];
    await inAct(() => {
      screen = createHeadquarters({
        controls: {
          create: () => calls.push("create"),
          stop: () => calls.push("stop"),
          closeReport: () => calls.push("closeReport"),
          takePractice: (characterId) => {
            calls.push(["takePractice", characterId]);
            // The page pays the practice and gives the screen the state at once.
            screen.update(
              propsOf({
                ...before,
                loops: { 1: { ...before.loops[1], practice: {} } },
              }),
            );
          },
        },
        props: propsOf(before),
      });
      page.root.append(screen.element);
    });
    const take = buttonLabelled(page.root, "Odbierz: Ala");
    take.focus();
    await press(take);
    assert.deepEqual(calls, [["takePractice", 1]]);
    assert.equal(buttonNamed(page.root, "Odbierz"), undefined);
    // The line stays with its minutes, only the part about practice has gone.
    assert.deepEqual(
      all(page.root, ".away-report-text").map((line) => line.textContent),
      ["5 min", "3 min"],
    );
    assert.equal(
      globalThis.document.activeElement,
      rowOf(page.root, "Ala").querySelector(".team-member-name"),
    );
  });
});

// Catches practice that is back after a redraw with the earning loop gathering more (D-246): the button
// returns at the next change of the earning loop.
test("the part about practice and „Odbierz” come back when the earning loop gathers more", async () => {
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(waiting({})));
    assert.equal(buttonNamed(page.root, "Odbierz"), undefined);
    await inAct(() => screen.update(propsOf(waiting({ eating: 1 }))));
    assert.equal(
      text(rowOf(page.root, "Ala"), ".away-report-text"),
      "5 min · wprawa do odebrania: Jedzenie +1",
    );
    assert.ok(buttonLabelled(page.root, "Odbierz: Ala"));
  });
});

// D-246: a line of an earning loop a death stopped has no practice waiting, so it has no button either.
test("a line of an earning loop a death stopped has no „Odbierz”", async () => {
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  await withPage(async (page) => {
    const state = {
      ...waiting({ eating: 4 }),
      awayReport: [
        reportLine(1, { minutes: 5, stop: { generation: 2, away: true } }),
      ],
    };
    await mount(page, propsOf(state));
    assert.equal(buttonNamed(page.root, "Odbierz"), undefined);
  });
});

// --- the creation of a character ----------------------------------------------------------------

// Catches a name handed to the page untrimmed, a field that keeps its text after a creation and a
// creation that does not reach the page at all.
test("„Załóż” hands the page the trimmed name and empties the field; Enter in the field does the same", async () => {
  // decision: D-52 "A character has a name, which the player types when creating it; a name that is empty, also once the white space at its start and end is trimmed, creates no character, and two characters may bear the same name"
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(newGame()));
    assert.equal(text(page.root, ".team-add-archetype"), ARCHETYPE);
    await typeInto(nameField(page.root), "  Ola ");
    await press(buttonNamed(page.root, "Załóż"));
    assert.deepEqual(calls, [["create", "Ola"]]);
    assert.equal(nameField(page.root).value, "");

    await typeInto(nameField(page.root), "Ela");
    await pressKey(nameField(page.root), "Enter");
    assert.deepEqual(calls, [
      ["create", "Ola"],
      ["create", "Ela"],
    ]);
    assert.equal(nameField(page.root).value, "");
  });
});

// Catches a character created from a name that is empty once trimmed, a message missing under the
// field or standing after the player has begun to type (the field's error state, D-44).
test("a name empty once trimmed creates nothing and says „Wpisz imię postaci.” under the field until the player types", async () => {
  // decision: D-52 "A character has a name, which the player types when creating it; a name that is empty, also once the white space at its start and end is trimmed, creates no character, and two characters may bear the same name"
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(newGame()));
    await typeInto(nameField(page.root), "   ");
    await press(buttonNamed(page.root, "Załóż"));
    assert.deepEqual(calls, []);
    const message = () => page.root.querySelector(".input-field-message");
    assert.equal(message().hidden, false);
    assert.equal(message().textContent, "Wpisz imię postaci.");
    assert.equal(nameField(page.root).getAttribute("aria-invalid"), "true");

    await typeInto(nameField(page.root), "O");
    assert.equal(message().hidden, true);
    assert.equal(nameField(page.root).getAttribute("aria-invalid"), null);
  });
});

// Catches a tile that does not open the field in its place, a focus left on the closed tile that a
// touch took away, the field opened anywhere but at the end of the cards (D-54), and „Anuluj” missing
// or drawn as another look than the secondary action (D-275).
test("„+ nowa postać” at the end of the cards opens in its place the field of a name, „Załóż” and „Anuluj”, and the focus moves to the field", async () => {
  // decision: D-502 "The tab „Drużyna” has under its name the number of the characters of the team, as „1 postać”, „2 postacie” or „5 postaci”, and holds at its top the plaque of the resurrection (D-217) and under it the cards of the characters (D-447) with the closed „+ nowa postać”, the dashed button (D-44), after them"
  // decision: D-275 "An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card —, and „Pomiń” and „Pomiń samouczek”, which skip the steps of the tutorial beside the button that goes on in a step or a window of it (D-482), are secondary actions"
  // decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), a square button with the icon of the piece its slot holds, or the pale name of the slot where it holds none, selected in its group while the pick of the slot stands open beside it, and buttons of kinds of their own: the dashed button, framed dashed in `control-border` with its text in the middle"
  await withPage(async (page) => {
    await mount(page, propsOf(teamOf(2)));
    const list = page.root.querySelector(".team-list");
    assert.equal(nameField(page.root), undefined, "closed at first");
    const add = addTile(page.root);
    assert.equal(add.getAttribute("class"), "button dashed tall");
    assert.equal(add.closest("li"), list.lastElementChild);
    await press(add);
    const field = nameField(page.root);
    assert.ok(field);
    assert.equal(field.closest("li"), list.lastElementChild);
    assert.equal(globalThis.document.activeElement, field);
    assert.equal(addTile(page.root), undefined);
    assert.equal(text(list.lastElementChild, ".team-add-archetype"), ARCHETYPE);
    assert.equal(
      list.lastElementChild
        .querySelector(".team-add-archetype .game-icon")
        .style.getPropertyValue("--icon"),
      ARCHETYPE_ICON,
      "the open tile holds the sign of the archetype of the new character",
    );
    const cancel = buttonNamed(list.lastElementChild, "Anuluj");
    assert.equal(cancel.getAttribute("class"), "button secondary");
    assert.deepEqual(
      [...list.lastElementChild.children].map(
        (child) =>
          child.querySelector("input")?.getAttribute("aria-label") ??
          child.textContent,
      ),
      [ARCHETYPE, "Imię nowej postaci", "Załóż", "Anuluj"],
    );
  });
});

// Catches the button that sends the form of the open tile drawn as a plain button: the tile stands in
// no `form` element, so the button takes the main kind of the shared button, while „Anuluj” beside it
// stays the secondary action.
test("„Załóż” of the open tile is the main button of its form, and „Anuluj” stays secondary", async () => {
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and „Wejdź →” in the bar pinned to the bottom of the screen in the phone layout, and „Pauza” or „Wznów” in the header of a map run —, at the one main action of a part with a task of its own, such as „Gotowe” of the editing of a rule, „Zapisz w programie” of the unsaved changes of a copy and the button that leads on in a step or a window of the tutorial, and at the button that sends a form, one to a form."
  await withPage(async (page) => {
    await mount(page, propsOf(teamOf(1)));
    await press(addTile(page.root));
    const open = page.root.querySelector(".team-add.open");
    const create = buttonNamed(open, "Załóż");
    assert.equal(create.className, "button main");
    assert.equal(create.getAttribute("type"), "button");
    assert.equal(
      open.querySelectorAll(".button.main").length,
      1,
      "one main button to the form",
    );
    assert.equal(buttonNamed(open, "Anuluj").className, "button secondary");
  });
  await withPage(async (page) => {
    await mount(page, propsOf(newGame()));
    const create = buttonNamed(page.root, "Załóż");
    assert.equal(create.className, "button main", "also in an empty team");
  });
});

// Catches a tile that „Anuluj” or Escape leaves open, a text kept in a field opened again, a character
// created by them, and the focus left on the page once the field is gone (styleguide, "Focus does not
// fall to the page"): the closed „+ nowa postać” in the field's place takes it.
test("„Anuluj” and Escape in the field close the tile with nothing created and the field emptied, and the focus stands on the closed „+ nowa postać”", async () => {
  await withPage(async (page) => {
    const { calls } = await mount(page, propsOf(teamOf(1)));
    for (const leave of [
      () => press(buttonNamed(page.root, "Anuluj")),
      () => pressKey(nameField(page.root), "Escape"),
    ]) {
      await press(addTile(page.root));
      await typeInto(nameField(page.root), "Ol");
      await leave();
      assert.equal(nameField(page.root), undefined, "closed");
      assert.equal(globalThis.document.activeElement, addTile(page.root));
      await press(addTile(page.root));
      assert.equal(nameField(page.root).value, "", "the field is empty again");
      await pressKey(nameField(page.root), "Escape");
    }
    assert.deepEqual(calls, []);
  });
});

// Catches a tile left open once a character is created, and the focus left on the page once the field is
// gone: the closed „+ nowa postać” in its place takes it, the new card standing before it.
test("„Załóż” with a name closes the tile, and the focus stands on the closed „+ nowa postać”, after the new card", async () => {
  // decision: D-54 "The characters of the team stand on its list in the order they were created"
  await withPage(async (page) => {
    let screen = null;
    const calls = [];
    const state = teamOf(1);
    await inAct(() => {
      screen = createHeadquarters({
        controls: {
          // The page creates the character and gives the screen the state at once.
          create: (name) => {
            calls.push(name);
            screen.update(propsOf(createCharacter(state, name).state));
          },
          stop: () => {},
          closeReport: () => {},
          takePractice: () => {},
        },
        props: propsOf(state),
      });
      page.root.append(screen.element);
    });
    await press(addTile(page.root));
    await typeInto(nameField(page.root), "Ola");
    await press(buttonNamed(page.root, "Załóż"));
    assert.deepEqual(calls, ["Ola"]);
    assert.equal(nameField(page.root), undefined);
    const list = page.root.querySelector(".team-list");
    assert.deepEqual(
      all(list, ".team-member-name").map((name) => name.textContent),
      ["Ala", "Ola"],
    );
    assert.equal(addTile(page.root).closest("li"), list.lastElementChild);
    assert.equal(globalThis.document.activeElement, addTile(page.root));
  });
});

// Catches an Enter in the field left to the browser: the closed „+ nowa postać” takes the focus at once, and a
// browser presses the focused button with the same key, so the tile would open again at once. jsdom has
// no such default act, so the case reads whether the key's default was spent.
test("Enter in the field creates as „Załóż” does and spends the key, so the closed „+ nowa postać” that takes the focus is not pressed by it", async () => {
  await withPage(async (page) => {
    let screen = null;
    const state = newGame();
    await inAct(() => {
      screen = createHeadquarters({
        controls: {
          create: (name) =>
            screen.update(propsOf(createCharacter(state, name).state)),
          stop: () => {},
          closeReport: () => {},
          takePractice: () => {},
        },
        props: propsOf(state),
      });
      page.root.append(screen.element);
    });
    await typeInto(nameField(page.root), "Ala");
    const { KeyboardEvent } = globalThis.window;
    const enter = new KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true,
      cancelable: true,
    });
    await inAct(() => nameField(page.root).dispatchEvent(enter));
    assert.equal(enter.defaultPrevented, true);
    assert.equal(nameField(page.root), undefined, "the tile is closed");
    assert.equal(globalThis.document.activeElement, addTile(page.root));
  });
});

// Catches the field and the button rebuilt at a refresh of the game state: they would lose the text
// typed and the focus the player has in them, at every game minute; and the open tile closed by a
// refresh, which the player did not ask for.
test("the open field keeps its element, its text and its focus, and the button its focus, through every refresh of the state and of the moment", async () => {
  await withPage(async (page) => {
    const state = teamOf(1);
    const { screen } = await mount(page, propsOf(state));
    await press(addTile(page.root));
    const field = nameField(page.root);
    const button = buttonNamed(page.root, "Załóż");
    await typeInto(field, "Ol");
    field.focus();
    const refreshes = [
      propsOf({ ...state, loops: { 1: LOOP } }, NOW + MINUTE),
      propsOf(withChest(createCharacter(state, "Ola").state, { stick: 1 })),
      propsOf({ ...state, awayReport: [reportLine(1, { minutes: 3 })] }),
      propsOf({ ...state, awayReport: [] }, NOW + HOUR),
    ];
    for (const props of refreshes) {
      await inAct(() => screen.update(props));
      assert.equal(nameField(page.root), field, "the same field");
      assert.equal(field.value, "Ol");
      assert.equal(globalThis.document.activeElement, field);
    }
    button.focus();
    await inAct(() => screen.update(propsOf(newGame(), NOW + 2 * HOUR)));
    assert.equal(buttonNamed(page.root, "Załóż"), button, "the same button");
    assert.equal(globalThis.document.activeElement, button);
  });
});

// --- the camp picture ------------------------------------------------------------------------

/** `state` with its character `id` sent into a map run, going. */
const sentInto = (state, id) =>
  send(state, { mapId: "forest", characterId: id }, NOW).state;

/** `state` with the entry of the character `id` at the camp holding `current`. */
const working = (state, id, current) => ({
  ...state,
  camp: {
    ...state.camp,
    characters: {
      ...state.camp.characters,
      [id]: { ...state.camp.characters[id], current, stop: null },
    },
  },
});

const burning = (state, campfireMinutes) => ({
  ...state,
  camp: { ...state.camp, campfireMinutes },
});

/** The canvas of the whole camp picture. */
const pictureOf = (root) => root.querySelector(".camp-view-stage canvas");

/** Lets the painter's own timers run, which paint the picture. */
const wait = (ms = 100) =>
  inAct(() => new Promise((done) => setTimeout(done, ms)));

/** The names the controls of the characters on the picture are read with. */
const onPicture = (root) =>
  all(root, ".camp-view-figure").map((one) => one.getAttribute("aria-label"));

/** Where the control of the character `name` lies on the picture. */
const placeOf = (root, name) => {
  const { style } = all(root, ".camp-view-figure").find((one) =>
    one.getAttribute("aria-label").startsWith(`${name},`),
  );
  return [style.left, style.top];
};

const chosenName = (root) => text(root, ".camp-view-name") ?? null;

/**
 * Siedziba entered through its real entry in the registry of screens, in the computer layout, over
 * `state`. `draw` gives the screen a new result of the game, `quiet` the same outside act, so that
 * React reports a drawing, and `go` changes the screen.
 */
async function siedziba(page, state) {
  setWidth(page.window, COMPUTER);
  let current = state;
  const registry = await inAct(() => registryOn(page.root, () => current));
  await inAct(() => registry.start());
  return {
    draw(next) {
      current = next;
      return inAct(() => registry.drawResult([]));
    },
    quiet(next) {
      current = next;
      registry.drawResult([]);
    },
    go: (kind) => inAct(() => registry.show({ kind }, "go")),
  };
}

/**
 * Records what the painter paints: each picture file with the point it lands on across the canvas and
 * the filter it is drawn with.
 */
function paintings(window) {
  drawnPictures(window);
  const painted = [];
  window.HTMLCanvasElement.prototype.getContext = function () {
    let moved = 0;
    const nothing = () => {};
    return {
      canvas: this,
      filter: "none",
      clearRect: nothing,
      save: nothing,
      restore: nothing,
      beginPath: nothing,
      ellipse: nothing,
      fill: nothing,
      resetTransform: () => (moved = 0),
      setTransform: (...matrix) => (moved = matrix[4]),
      drawImage(picture, ...at) {
        painted.push({
          canvas: this.canvas,
          file: picture.getAttribute("src").replace("/sprites/", ""),
          x: moved || at[4],
          filter: this.filter,
        });
      },
    };
  };
  const last = (root, file) =>
    painted.findLast(
      (one) => one.canvas === pictureOf(root) && file.test(one.file),
    );
  return { painted, last };
}

// Catches the picture standing under the title or inside a tab, the picture band left beside it, and a
// computer layout that enters with no close-up.
test("the camp picture stands with its close-up at the top of Siedziba, over the title and the cards", async () => {
  // decision: D-502 "Siedziba shows from the top the camp picture (D-1690) with the close-up of a character beside it or under it (D-1691), the heading „Siedziba” with one sentence under it in `text-secondary` that says what the place is, the row of the report from absence while it stands (D-246), the tabs „Drużyna” and „Skrzynka”, the content of the chosen tab, and the link „Autorzy grafiki” (D-27) as the last thing of the screen."
  // decision: D-1690 "The camp picture stands at the top of Siedziba as one picture of the whole camp"
  await withPage(async (page) => {
    await siedziba(page, teamOf(2));
    const host = page.root.querySelector(".headquarters-host");
    const picture = host.firstElementChild;
    assert.ok(picture.classList.contains("camp-view"));
    assert.equal(
      picture.nextElementSibling,
      page.root.querySelector(".headquarters"),
    );
    assert.equal(page.root.querySelector(".camp"), null, "no picture band");
    assert.equal(chosenName(page.root), "Ala");
  });
});

// Catches a screen that gives the picture no new state at „Wejdź”, „Zakończ”, „Puść w pętlę” or
// „Zatrzymaj”, and a picture with a character of a map run or of an earning loop on it.
test("the camp picture holds every character of the camp and nobody away from it, and follows each leaving and coming", async () => {
  // decision: D-1690 "Every character at the camp stands on the picture, one whose earning loop waits for the things of its list „Zabierz” (D-179) among them, each in what it wears (D-540), and no character on a journey, in a manual map run or in a map run of an earning loop does."
  await withPage(async (page) => {
    const state = teamOf(3);
    const screen = await siedziba(page, state);
    const here = (...names) => names.map((name) => `${name}, W obozie`);
    assert.deepEqual(onPicture(page.root), here("Ala", "Ola", "Ela"));

    const entered = sentInto(state, 2);
    await screen.draw(entered);
    assert.deepEqual(onPicture(page.root), here("Ala", "Ela"));
    await screen.draw({ ...entered, run: null });
    assert.deepEqual(onPicture(page.root), here("Ala", "Ola", "Ela"));

    await screen.draw({ ...state, loops: { 3: LOOP } });
    assert.deepEqual(onPicture(page.root), here("Ala", "Ola"));
    await screen.draw({ ...state, stoppedLoops: { 3: { eating: 4 } } });
    assert.deepEqual(onPicture(page.root), here("Ala", "Ola", "Ela"));
    assert.equal(all(page.root, ".team-member-name").length, 3);
  });
});

// Catches a picture that keeps the dress of the moment the screen was entered.
test("a character of the camp picture is painted in what it wears, and a change of it shows at once", async () => {
  // decision: D-1690 "Every character at the camp stands on the picture, one whose earning loop waits for the things of its list „Zabierz” (D-179) among them, each in what it wears (D-540), and no character on a journey, in a manual map run or in a map run of an earning loop does."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const state = teamOf(1);
    const [{ gear }] = state.team.characters;
    const capped = withCharacter(state, 1, {
      gear: { ...gear, head: "fiberCap", secondHand: "hideShield" },
    });
    const screen = await siedziba(page, capped);
    await wait();
    const worn = () =>
      drawnOn(pictureOf(page.root)).filter((file) => file.startsWith("mage-"));
    assert.deepEqual(worn(), [
      "mage-body-parts.png",
      "mage-fiber-cap-parts.png",
      "mage-hide-shield-parts.png",
      "mage-start-legs-parts.png",
      "mage-start-torso-parts.png",
    ]);
    await screen.draw(state);
    await wait();
    assert.deepEqual(worn(), [
      "mage-body-parts.png",
      "mage-start-head-parts.png",
      "mage-start-legs-parts.png",
      "mage-start-torso-parts.png",
    ]);
  });
});

// Catches a screen that does not draw where another fire stands, which leaves a burning campfire on
// the picture after that of the camp went out.
test("the campfire of the camp picture follows that of the camp: full, small and extinguished", async () => {
  // decision: D-1690 "Its campfire is the campfire of the camp: it burns with a full flame, with a small one through the last 60 minutes of its burning, and extinguished, embers included, it stands as the extinguished campfire of the scene does (D-316), so in a new game it is extinguished until somebody lights it."
  await withPage(async (page) => {
    const { last } = paintings(page.window);
    const state = teamOf(1);
    const screen = await siedziba(page, burning(state, 61));
    const fire = async () => {
      await wait();
      const { file, filter } = last(page.root, /^fire/);
      return [file, filter === "none"];
    };
    assert.deepEqual(await fire(), ["fire.png", true]);
    await screen.draw(burning(state, 60));
    assert.deepEqual(await fire(), ["fire-small.png", true]);
    await screen.draw(burning(state, 0));
    assert.deepEqual(await fire(), ["fire.png", false]);
  });
});

// Catches a minute of a work that draws the screen anew, and a screen that does not draw where the
// same work starts again, which leaves the character at its place with no walk to the chest.
test("a minute of a work draws nothing anew, and the same work started again walks to the chest", async () => {
  // decision: D-1690 "At the start of an action that takes something from the chest the character walks to the chest and back to its place in a few seconds"
  await withPage(async (page) => {
    let clock = 10_000;
    Object.defineProperty(page.window.performance, "now", {
      value: () => clock,
      configurable: true,
    });
    const { last } = paintings(page.window);
    const state = teamOf(1);
    const rope = (left) =>
      working(state, 1, under({ kind: "craft", item: "rope" }, 30, left));
    const screen = await siedziba(page, state);
    const after = async (ms) => {
      clock += ms;
      await wait(700);
      return last(page.root, /-body(-parts)?\.png$/).x;
    };

    await screen.draw(rope(30));
    const walking = await after(600);
    const atWork = await after(10_000);
    assert.ok(Math.abs(walking - atWork) > 15, "the first start walks");

    screen.quiet(rope(29));
    await screen.draw(rope(30));
    const again = await after(600);
    assert.ok(Math.abs(again - atWork) > 15, "a start of the same work walks");
  });
});

// Catches a choice lost at a change of tab, and one that stays over a leaving of Siedziba.
test("the chosen character stays across a change of tab and is chosen anew at an entering of Siedziba", async () => {
  // decision: D-1691 "The choice lasts until the player leaves Siedziba, across a change of its tab too"
  await withPage(async (page) => {
    const screen = await siedziba(page, teamOf(3));
    await press(buttonLabelled(page.root, "Następna postać"));
    assert.equal(chosenName(page.root), "Ola");
    await press(tabNamed(page.root, "Skrzynka"));
    assert.equal(chosenName(page.root), "Ola");
    await screen.go("maps");
    await screen.go("headquarters");
    assert.equal(chosenName(page.root), "Ala");
  });
});

// Catches a leaving of Siedziba that leaves the painter running behind another screen.
test("the camp picture is painted only while Siedziba shows", async () => {
  await withPage(async (page) => {
    const { painted } = paintings(page.window);
    const screen = await siedziba(page, burning(teamOf(1), 100));
    const during = async () => {
      const before = painted.length;
      await wait(700);
      return painted.length - before;
    };
    assert.ok((await during()) > 0, "the burning fire is painted again");
    await screen.go("maps");
    assert.equal(await during(), 0);
    await screen.go("headquarters");
    assert.ok((await during()) > 0);
  });
});

// Catches a memory of the picture that hears of no result while another screen shows.
test("a character keeps its place by what happens while another screen shows", async () => {
  // decision: D-1690 "A character keeps its place while it is at the camp and the page is open, a freed place goes to the next character that comes"
  await withPage(async (page) => {
    const state = teamOf(2);
    const screen = await siedziba(page, state);
    const first = placeOf(page.root, "Ala");
    await screen.go("maps");
    await screen.draw({ ...state, loops: { 1: LOOP, 2: LOOP } });
    await screen.draw({ ...state, loops: { 1: LOOP } });
    await screen.go("headquarters");
    assert.deepEqual(placeOf(page.root, "Ola"), first);
  });
});

test("using the camp picture leaves the saved document of the state as it was", async () => {
  // decision: D-1690 "Outside the game state and the save the page keeps for the picture its previous reading of the state, by which it knows that an action has just started, where a walking character stands and which place each character takes."
  // decision: D-1691 "The choice lasts until the player leaves Siedziba, across a change of its tab too, and the page keeps the chosen character outside the game state and the save."
  await withPage(async (page) => {
    const state = teamOf(2);
    const before = JSON.stringify(savedGame(state));
    const screen = await siedziba(page, state);
    await press(all(page.root, ".camp-view-figure")[1]);
    await press(buttonLabelled(page.root, "Następna postać"));
    await screen.go("maps");
    await screen.go("headquarters");
    assert.equal(JSON.stringify(savedGame(state)), before);
  });
});

// --- what the screen does not do -------------------------------------------------------------

// Catches a control of sending left on Siedziba (D-330): the list „Program”, „Wejdź”, „Puść w pętlę”,
// a way to the maps that is not the main link „Wybierz mapę →” of the card of a character in the camp
// (which opens the screen Mapy with no map and no character picked), and a link other than the names of
// the cards and the foot of the cards of the characters in the camp.
test("the way to the maps on the screen is „Wybierz mapę →” on the card of a character in the camp, and nothing on it sends a character", async () => {
  // decision: D-330 "The first of the three clicks from Siedziba to a first map run (D-280) is the main button „Wybierz mapę →” on the card of a character at the camp, or the item „Mapy” of the menu bar, and the circle of the map on the screen Mapy and „Wejdź jako {imię} →” in the card „Wyślij na wyprawę” of the page of that map follow it."
  // decision: D-53 "The player sends a character to a game map from the card „Wyślij na wyprawę” of the page of that map on the screen Mapy (D-329), and „Zakończ” returns to the screen Postać of that character"
  await withPage(async (page) => {
    const state = { ...reported(), loops: { 2: LOOP } };
    await mount(page, propsOf(state));
    assert.equal(all(page.root, "select").length, 0);
    assert.deepEqual(
      all(page.root, "button")
        .map(
          (button) => button.getAttribute("aria-label") ?? button.textContent,
        )
        .sort(),
      [
        "+ nowa postać",
        "Autorzy grafiki",
        "Drużyna 2 postacie",
        "Skrzynka 0 / 60",
        "Zamknij",
        "Zatrzymaj: Ola",
        "♥ Wskrzeszenia 3 z 3 ⓘ",
      ],
    );
    // The links on the screen are the names of the cards and „Wybierz mapę →” of the card of the one
    // character in the camp; the credits open in a window and lead outside the game only from there.
    assert.deepEqual(
      all(page.root, ".headquarters a").map((link) => [
        link.getAttribute("href"),
        link.textContent,
      ]),
      [
        ["#/postac/1", "Ala"],
        ["#/mapy", "Wybierz mapę →"],
        ["#/postac/2", "Ola"],
      ],
    );
    const words = all(page.root, ".headquarters")
      .map((part) => part.textContent)
      .join(" ");
    for (const word of [
      "Wyślij",
      "Wejdź",
      "Puść w pętlę",
      "Program:",
      "Wejdzie",
    ])
      assert.equal(words.includes(word), false, word);
  });
});

// --- the boundary ----------------------------------------------------------------------------

// Catches a reading of the clock that redraws the screen when it changes nothing the screen shows:
// the page calls `update` at every reading and every game minute of a map run, and React reports an
// update outside act, which the page's cases make with a bare tick of the clock.
test("an update that changes nothing the screen shows draws nothing, so it needs no act", async () => {
  await withPage(async (page) => {
    const state = teamOf(1);
    const { screen } = await mount(page, propsOf(state));
    // A new state object of the same team, earning loops, report and moment: only a map run would differ.
    screen.update(propsOf({ ...state, paused: !state.paused }, NOW + 1));
    screen.update(propsOf(state, NOW + 2));
  });
});

// Catches a screen drawn again at every minute of the camp, which changes its state and no line a card
// shows, and a card not drawn anew where the line of its character changes.
test("a minute at the camp that changes satiety alone draws nothing, and a changed line of the camp is drawn", async () => {
  await withPage(async (page) => {
    const state = passLoops(teamOf(2), NOW, NOW + 60_000).state;
    const { screen } = await mount(page, propsOf(state));
    const next = passLoops(state, NOW, NOW + 60_000).state;
    assert.ok(
      next.camp.characters[1].satiety < state.camp.characters[1].satiety,
      "precondition: the minute lowers satiety",
    );
    assert.notEqual(next.team, state.team, "precondition: a new team object");
    // Outside act, so React reports a drawing.
    screen.update(propsOf(next, NOW + 1));

    const stop = { kind: "fire", noEnergy: false };
    const standing = {
      ...next,
      camp: {
        ...next.camp,
        characters: {
          ...next.camp.characters,
          1: { ...next.camp.characters[1], stop },
        },
      },
    };
    await inAct(() => screen.update(propsOf(standing)));
    assert.equal(
      text(rowOf(page.root, "Ala"), ".team-member-state"),
      "W obozie · praca stoi: ognisko zgasło",
    );
  });
});

// Catches an unmount that leaves the screen in the page or its handlers working after the page has
// let it go.
test("dispose takes the screen out of the page and later updates change nothing", async () => {
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(teamOf(1)));
    await inAct(() => screen.dispose());
    assert.equal(page.root.querySelector(".headquarters"), null);
    await inAct(() => screen.update(propsOf(teamOf(2))));
    assert.equal(page.root.querySelector(".headquarters"), null);
  });
});

// Catches a `focus()` that moves nothing; the page gives the screen focus when a link opens it.
test("focus puts the keyboard's focus on the screen's element", async () => {
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(teamOf(1)));
    screen.focus();
    assert.equal(globalThis.document.activeElement, screen.element);
  });
});
