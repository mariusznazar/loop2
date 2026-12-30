// The screen Postać (D-445, D-446, D-447, D-199, D-200, D-217, D-244, D-245, D-287) on jsdom through
// tests/view/page-document.mjs (D-264): which elements the screen builds, what it shows of the game
// state and of the moment, what its purchase and stop hand to the page, and which buttons refuse.
// Real focus order, rendering and motion are the browser check's (D-88), so a focus case here holds
// only what jsdom shows, and a colour case reads which token a rule of the real stylesheet lands on.
import {
  assert,
  drawnPictures,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declarationsOf } from "./rule-reading.mjs";
import { test } from "node:test";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../../dist/browser/sim/data/archetypes.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { CHARACTER_FIGURE } from "../../dist/browser/sim/data/scene.js";
import { campDrawing } from "../../dist/browser/view/camp-picture.js";
import { standingStrip } from "../../dist/browser/view/standing-strip.js";
import { createCharacterEntry } from "../../dist/browser/view/character-entry.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { SCREEN_KINDS } from "../../dist/browser/view/screen-address.js";
import { createScreenRegistry } from "../../dist/browser/view/screen-registry.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

// --- the page ------------------------------------------------------------------------------

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const ID = 1;

/** The new game's state with its one character, the character's fields given over it. */
function stateWith(character = {}, patch = {}) {
  const base = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return {
    ...base,
    team: {
      ...base.team,
      characters: [{ ...base.team.characters[0], ...character }],
    },
    ...patch,
  };
}

/**
 * The new game's team with `spent` uses of its one resurrection not yet returned, the next of them
 * returning at the real moment `nextMs`.
 */
function teamWithUses(spent, nextMs) {
  const { team } = stateWith();
  return {
    ...team,
    resurrectionUsesSpent: spent,
    resurrectionNextReturnAtMs: nextMs,
  };
}

/** A state where the player knows the tree of exploration, with 100 practice in it. */
function knowingExploration(extra = {}) {
  return knowingExplorationAt(100, extra);
}

/** A state where the player knows the tree of exploration, with `practice` in it. */
function knowingExplorationAt(practice, extra = {}) {
  return stateWith(
    {
      skills: {
        exploration: { practice, ranks: {} },
        smallItemGathering: { practice: 160, ranks: {} },
      },
      ...extra,
    },
    {},
  );
}

const withTrees = (state, trees) => ({
  ...state,
  understanding: { ...state.understanding, trees },
});

const propsOf = (state, nowMs = NOW) => ({ state, nowMs, characterId: ID });

/** Builds the screen in the page's body; `calls` counts what the screen handed the page. */
async function mount({ root }, props) {
  const calls = [];
  let screen = null;
  await inAct(() => {
    screen = createCharacterScreen({
      onBuy: (branch) => {
        calls.push(["buy", branch]);
      },
      onStop: () => {
        calls.push(["stop"]);
      },
      onTakeBack: (branch) => {
        calls.push(["takeBack", branch]);
      },
      props,
    });
    root.append(screen.element);
  });
  return { screen, calls };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const buttonLabelled = (root, label) =>
  all(root, "button").find(
    (button) => button.getAttribute("aria-label") === label,
  );
const text = (root, selector) => root.querySelector(selector)?.textContent;
const LOOP = {
  runNumber: 3,
  completed: 2,
  run: { mapId: "forest", minute: 212 },
};

/** Opens the tree whose fold the screen labels with the tree's name, by a click on that fold. */
const openTree = (root, name) => press(buttonLabelled(root, name));

/** The canvases of the screen's two standing figures: the header card's and the one among the slots. */
const headerCanvas = (root) =>
  root.querySelector(".character-header .standing-figure canvas");
const slotsCanvas = (root) =>
  root.querySelector(".character-figure .standing-figure canvas");

/** The layers of a mage in the starting clothes. */
const STARTING_MAGE = [
  "mage-body.png",
  "mage-start-head.png",
  "mage-start-legs.png",
  "mage-start-torso.png",
];

/** The tile of the branch named `name`, found by its „Kup”. */
const tileOf = (root, name) =>
  buttonLabelled(root, `Kup: ${name}`).closest(".character-screen-branch");

/** The words of a tile above its buttons, in the order they stand: name, dots, description and, where given, value and price. */
const linesOf = (tile) =>
  all(tile, ".character-branch-name, .character-branch-dots, p").map(
    (line) => line.textContent,
  );

/**
 * A property of an element as the game's stylesheets, laid on its page, give it: jsdom resolves the
 * cascade and leaves a custom property unresolved, so the value is the token a rule lands on.
 */
function computed(element, property) {
  const { getComputedStyle } = element.ownerDocument.defaultView;
  styleSheetOf(element);
  return getComputedStyle(element).getPropertyValue(property);
}

/** The game's stylesheets on the page of an element, laid there once. */
function styleSheetOf(element) {
  const { document } = element.ownerDocument.defaultView;
  let style = document.querySelector("style[data-test-styles]");
  if (style === null) {
    style = document.createElement("style");
    style.setAttribute("data-test-styles", "");
    style.textContent = gameStylesheetText();
    document.head.append(style);
  }
  return style.sheet;
}

/**
 * The value the last rule outside a media query declares for an element, of the first of `properties`
 * a rule declares, or null: jsdom does not expand a shorthand that holds var(), so a frame or a belt
 * is read as the rules write it.
 */
function declared(element, ...properties) {
  let last = null;
  for (const rule of styleSheetOf(element).cssRules) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const property = properties.find(
      (each) => rule.style.getPropertyValue(each) !== "",
    );
    if (property !== undefined) last = rule.style.getPropertyValue(property);
  }
  return last;
}

/** A card of a section: on `panel`, with a thin frame in `divider`, its corners and its padding. */
function assertCard(card) {
  assert.equal(
    declared(card, "background-color", "background"),
    "var(--panel)",
  );
  assert.equal(
    declared(card, "border"),
    "var(--frame-width) solid var(--divider)",
  );
  assert.equal(declared(card, "border-radius"), "var(--radius-card)");
  assert.match(declared(card, "padding") ?? "", /var\(--card-padding\)/);
}

// --- the screen -----------------------------------------------------------------------------

/** The header card of the screen: the card across the content under „← Siedziba”. */
const headerOf = (root) => {
  const header = root.querySelector(".character-header");
  assert.ok(header, "the header card stands");
  return header;
};
/** The plaque of the resurrection: the button of the explanation kind. */
const plaqueOf = (root) => root.querySelector("button.explain");
/** The explanation of the plaque, which lies over the screen in the body of the page. */
const explanationOf = (document) =>
  document.querySelector('[role="dialog"] .resurrection-explanation');
/** The tab buttons under the header card, in the order they stand. */
const tabButtons = (root) => all(root, ".character-tabs .tab-bar .tabs button");
/** The facts of a tab button: its name, the counter under it, whether the counter invites and whether it is chosen. */
function tabFacts(button) {
  assert.ok(button, "the tab stands");
  const counter = button.querySelector(".tab-counter");
  return {
    name: button.textContent.replace(counter?.textContent ?? "", "").trim(),
    counter: counter?.textContent ?? null,
    invites: counter?.classList.contains("invites") ?? false,
    chosen: button.getAttribute("aria-pressed") === "true",
  };
}
const tabNames = (root) => tabButtons(root).map((b) => tabFacts(b).name);
/** The tab button named `name`, or undefined. */
const tabNamed = (root, name) =>
  tabButtons(root).find((button) => tabFacts(button).name === name);
/** The counter under the name of the tab `name`: its element, which says its words and its colour. */
const counterElement = (root, name) => {
  const button = tabNamed(root, name);
  assert.ok(button, `the tab ${name} stands`);
  return button.querySelector(".tab-counter");
};
/** The box of a tab, which holds its content: the gear's or the skills'. */
const gearPanel = (root) =>
  root.querySelector(".character-screen-gear")?.closest(".character-tab");
const skillsPanel = (root) =>
  root.querySelector(".character-screen-skills")?.closest(".character-tab");
/** Whether `second` follows `first` in the document. */
const inOrder = (first, second) =>
  (first.compareDocumentPosition(second) & 4) !== 0;

// Catches the header card missing or drawn as the two cards of today, the picture, the name, the line of facts, the
// plaque and the button standing in another order or another place than the decision gives, a line of facts
// without the archetype's icon, an icon not taken from the archetype's data, a generation shown at 1, and the
// frame of the character's state standing on.
test("under „← Siedziba” stands the header card: the picture, the name as the title of the screen, the line of the generation from 2 up, the archetype's icon from its data, the archetype's name and what the character does, and the plaque under it", async () => {
  // decision: D-446 "At the top of the screen Postać, under „← Siedziba”, stands across the content the header card of the character: the character's picture, cut from the frames of its figure (D-445), beside it the character's name as the heading of the screen, under the name one line with „pokolenie {n}” from generation number 2 up (D-218), the icon of the character's archetype, the archetype's name and what the character does (D-447), under that line the plaque of the resurrection (D-217), and at the right of the card, under the facts in the phone layout, the button of D-447."
  // decision: D-446 "The icon of an archetype is a drawing of the product's own (D-27) whose file the archetype's data names, and it stands before the archetype's name in its own colours."
  // decision: D-218 "The headquarters and the screen Postać show „pokolenie {n}” beside a character's name from generation number 2 up, in `text-secondary`."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(stateWith()));
    const content = page.root.querySelector(".character-screen");
    assert.deepEqual(
      [...content.children].map((child) => child.className),
      [
        "character-screen-back",
        "card character-header",
        "character-tabs card-stack",
      ],
      "„← Siedziba”, then the card across the content, then the tabs with their content",
    );
    assert.equal(
      page.root.querySelector(".character-identity"),
      null,
      "no card of the character's state apart from the header card",
    );
    assert.equal(page.root.querySelector(".character-screen-status"), null);
    const header = headerOf(page.root);
    assert.deepEqual(
      [...header.children].map((child) => child.className),
      [
        "character-portrait character-portrait-head",
        "character-header-who",
        "character-header-act",
        "character-programs",
      ],
      "the picture at the left, the facts beside it, the button at the right and the lists of programs under them",
    );
    const who = header.querySelector(".character-header-who");
    assert.deepEqual(
      [...who.children].map((child) => child.className),
      [
        "character-screen-name",
        "character-screen-facts",
        "character-header-plaque",
      ],
    );
    assert.equal(text(page.root, ".character-screen-name"), "Ala");
    assert.equal(
      who.querySelector(".character-screen-name").localName,
      "h2",
      "the name is the heading of the screen",
    );
    const archetype = page.root.querySelector(".character-screen-archetype");
    assert.equal(archetype.textContent, ARCHETYPES[CREATED_ARCHETYPE].name);
    const icon = archetype.firstElementChild;
    assert.ok(
      icon.classList.contains("game-icon"),
      "the icon is an icon of the game",
    );
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      `url("/icons/${ARCHETYPES[CREATED_ARCHETYPE].icon}.svg")`,
    );
    assert.equal(
      text(page.root, ".character-screen-facts"),
      "Mag żywiołów · ● W obozie",
    );
    assert.equal(page.root.querySelector(".character-screen-generation"), null);
    await inAct(() => screen.update(propsOf(stateWith({ generation: 2 }))));
    assert.equal(
      text(page.root, ".character-screen-generation"),
      "pokolenie 2",
    );
    assert.equal(
      text(page.root, ".character-screen-facts"),
      "pokolenie 2 · Mag żywiołów · ● W obozie",
    );
    assert.equal(
      computed(
        page.root.querySelector(".character-screen-generation"),
        "color",
      ),
      "var(--text-secondary)",
    );
    assert.equal(
      computed(page.root.querySelector(".character-screen-archetype"), "color"),
      "var(--text-secondary)",
    );
  });
});

// Catches a card of the header that lost the background, frame, corners or padding of a card of a section, and
// a heading of a section standing in it.
test("the header card stands as a card of a section, on panel with its frame in divider, and holds no heading of a section", async () => {
  // decision: D-446 "At the top of the screen Postać, under „← Siedziba”, stands across the content the header card of the character"
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith()));
    assertCard(headerOf(page.root));
    assert.equal(headerOf(page.root).querySelector("h3"), null);
  });
});

// Catches the picture drawn at the size of the card on Siedziba, as the sheet of another archetype or of
// the starting clothes behind a dressed figure, moving, read aloud, or taking a click or a key.
test("the picture in the header card is the one of the shared part at its larger size, the standing figure in the character's gear, hidden from a reader of the screen with no control", async () => {
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const camp = stateWith();
    await mount(page, propsOf(camp));
    await settle();
    const picture = headerOf(page.root).firstElementChild;
    assert.ok(picture.classList.contains("character-portrait-head"));
    assert.equal(picture.getAttribute("aria-hidden"), "true");
    assert.equal(picture.textContent, "");
    assert.equal(picture.querySelector("button, a, input, [tabindex]"), null);
    assert.equal(picture.style.backgroundImage, "", "no sheet behind it");
    assert.deepEqual(drawnOn(headerCanvas(page.root)), STARTING_MAGE);
    assert.equal(picture.querySelector(".standing-figure-moving"), null);
    assert.equal(
      declared(picture, "width"),
      "var(--portrait-head-size)",
      "the field of 96 px",
    );
    assert.equal(
      declared(picture.querySelector(".standing-figure"), "height"),
      "var(--portrait-head-sheet-height)",
      "the frame at the scale 2.25",
    );
    assert.equal(declared(picture, "animation-name"), null, "it stands still");
  });
});

// Catches the plaque missing from the header card, drawn as the line of text it replaces, in `positive` or in `danger`
// while a use is left, with the sign „ⓘ” read as part of its name, a team's line standing beside it, and the plaque
// standing anywhere but under the line of what the character does (and under the line of a stop where one stands).
test("the plaque of the resurrection stands in the header card under the line of what the character does, and the line of the team's resurrection stands nowhere on the screen", async () => {
  // decision: D-217 "The screen Postać, in the header card of a character (D-446), and Siedziba, once at the top of the tab „Drużyna” while the team holds a character, show the resurrection of the team as the plaque „♥ Wskrzeszenia {u} z {c}”, its text in `danger` at zero uses and in `text` otherwise, the count {c} coming from the balance data, and the card of a character on Siedziba holds none of it."
  // decision: D-217 "After the text of the plaque stands the sign „ⓘ”, which says that the plaque can be clicked and which a reader of the screen skips, beside that text and no part of it."
  await withPage(async (page) => {
    const full = stateWith();
    const { screen } = await mount(page, propsOf(full));
    const plaques = all(page.root, "button.explain");
    assert.equal(plaques.length, 1, "one plaque, for the whole team");
    const [plaque] = plaques;
    assert.equal(plaque.textContent, "♥ Wskrzeszenia 3 z 3 ⓘ");
    assert.equal(plaque.getAttribute("aria-expanded"), "false");
    assert.equal(
      plaque.querySelector('[aria-hidden="true"]').textContent.trim(),
      "ⓘ",
      "the sign is no part of the name",
    );
    assert.ok(
      headerOf(page.root)
        .querySelector(".character-header-who")
        .lastElementChild.contains(plaque),
      "the plaque ends the facts",
    );
    assert.equal(computed(plaque, "color"), "var(--text)");
    assert.equal(page.root.textContent.includes("Wskrzeszenie drużyny"), false);
    assert.equal(
      page.root.querySelector(".character-screen-resurrection"),
      null,
    );

    // The plaque stands under the line of a stop where one stands.
    await inAct(() =>
      screen.update(
        propsOf(stateWith({}, { stoppedLoops: { [ID]: { eating: 4 } } })),
      ),
    );
    const who = headerOf(page.root).querySelector(".character-header-who");
    assert.deepEqual(
      [...who.children].map((child) => child.className),
      [
        "character-screen-name",
        "character-screen-facts",
        "character-screen-stopped",
        "character-header-plaque",
      ],
    );

    // At zero uses its text is in `danger`.
    await inAct(() =>
      screen.update(
        propsOf(stateWith({}, { team: teamWithUses(3, NOW + HOUR) })),
      ),
    );
    assert.equal(plaqueOf(page.root).textContent, "♥ Wskrzeszenia 0 z 3 ⓘ");
    assert.ok(plaqueOf(page.root).classList.contains("danger"));
  });
});

// Catches a plaque that opens nothing, an explanation that stays after a second click on the plaque, after a click
// outside it or after Escape, an explanation with a „✕”, one that is not rewritten at the reading of the clock while it
// stands open, and a plaque built anew at each reading, which would drop it.
test("a click on the plaque opens its explanation over the screen, a second click on it, a click outside it and Escape close it, and its time is rewritten at each reading of the clock while it stands open", async () => {
  // decision: D-217 "A click or a touch on the plaque opens beside it, over the screen (D-40), its explanation „Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem.”, followed by „Następne za {g} godz. {m} min czasu realnego.” while the stock is not full, reading „Następne za {m} min czasu realnego.” below one hour, and at zero uses by „Śmierć zabierze wprawę i wykupione stopnie.” in `danger`."
  // decision: D-217 "The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”."
  await withPage(async (page) => {
    const nextAt = NOW + 8 * HOUR;
    const state = stateWith({}, { team: teamWithUses(3, nextAt) });
    const { screen } = await mount(page, propsOf(state));
    const plaque = plaqueOf(page.root);
    assert.equal(explanationOf(page.document), null, "closed at the start");

    await press(plaque);
    assert.equal(plaque.getAttribute("aria-expanded"), "true");
    const open = explanationOf(page.document);
    assert.ok(
      open.textContent.startsWith(
        "Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem. Następne za 8 godz. 0 min czasu realnego. Śmierć zabierze wprawę i wykupione stopnie.",
      ),
    );
    assert.equal(
      all(page.document, '[role="dialog"] button').length,
      0,
      "no „✕” in it",
    );

    await inAct(() => screen.update(propsOf(state, nextAt - 30 * MINUTE)));
    assert.ok(
      explanationOf(page.document).textContent.includes(
        "Następne za 30 min czasu realnego.",
      ),
      "rewritten at the reading while it stands open",
    );
    await inAct(() => screen.update(propsOf(state, nextAt)));
    assert.equal(plaqueOf(page.root), plaque, "the very same element");
    assert.equal(plaque.getAttribute("aria-expanded"), "true");
    assert.ok(
      explanationOf(page.document).textContent.includes(
        "Następne za 4 godz. 0 min czasu realnego.",
      ),
    );
    assert.equal(
      explanationOf(page.document).textContent.includes("Śmierć zabierze"),
      false,
      "the sentence of a death only at zero uses",
    );

    await press(plaque);
    assert.equal(explanationOf(page.document), null, "a second click closes");
    assert.equal(plaque.getAttribute("aria-expanded"), "false");

    await press(plaque);
    await press(page.root.querySelector(".character-screen-name"));
    assert.equal(explanationOf(page.document), null, "a click outside closes");

    await press(plaque);
    await inAct(() =>
      page.document.dispatchEvent(
        new page.window.KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
        }),
      ),
    );
    assert.equal(explanationOf(page.document), null, "Escape closes");
  });
});

// Catches an explanation that stays over the screen after the player leaves it, where nothing under it would close
// it: the screen is taken down at a leaving, and with it the plaque and what it opened.
test("the explanation of the plaque goes with the screen when the screen is taken down", async () => {
  // decision: D-217 "The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(stateWith()));
    await press(plaqueOf(page.root));
    assert.ok(explanationOf(page.document), "it stands open");
    await inAct(() => screen.dispose());
    assert.equal(explanationOf(page.document), null);
  });
});

test("a running earning loop shows its line with „Zatrzymaj”, which acts through onStop; a stopped earning loop shows its line in its place", async () => {
  // decision: D-244 "A running earning loop shows on the card and the screen of its character as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”"
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  await withPage(async (page) => {
    // The line reads the map, the run number, the minute and the runs completed of the earning loop.
    const loop = {
      runNumber: 3,
      completed: 2,
      run: { mapId: "forest", minute: 212 },
    };
    const { screen, calls } = await mount(
      page,
      propsOf(stateWith({}, { loops: { [ID]: loop } })),
    );
    assert.equal(
      text(page.root, ".character-screen-state"),
      "Pętla: Las · przejście 3 · minuta 212 · domknięte 2",
    );
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ala");
    assert.ok(stop, "„Zatrzymaj” stands beside a running earning loop");
    await press(stop);
    assert.deepEqual(calls, [["stop"]]);
    await inAct(() =>
      screen.update(
        propsOf(stateWith({}, { stoppedLoops: { [ID]: { eating: 4 } } })),
      ),
    );
    assert.equal(buttonLabelled(page.root, "Zatrzymaj: Ala"), undefined);
    assert.equal(
      text(page.root, ".character-screen-stopped"),
      "Pętla zatrzymana · wprawa: Jedzenie +4",
    );
  });
});

// Catches the focus left on the page once „Zatrzymaj” takes its button away: the keyboard would then
// start the screen again from its top (styleguide, "Focus does not fall to the page"), and a focus moved to the
// name of the character, which no control stands at, in place of the button that takes the place of „Zatrzymaj”.
test("after „Zatrzymaj” in the header card the focus stands on „Wybierz mapę →”, which takes its place", async () => {
  await withPage(async (page) => {
    const loop = {
      runNumber: 3,
      completed: 2,
      run: { mapId: "forest", minute: 212 },
    };
    let screen = null;
    await inAct(() => {
      screen = createCharacterScreen({
        onBuy: () => {},
        // The page stops the earning loop and gives the screen the state at once.
        onStop: () =>
          screen.update(
            propsOf(stateWith({}, { stoppedLoops: { [ID]: { eating: 4 } } })),
          ),
        props: propsOf(stateWith({}, { loops: { [ID]: loop } })),
      });
      page.root.append(screen.element);
    });
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ala");
    const place = stop.parentElement;
    stop.focus();
    await press(stop);
    const next = page.root.querySelector('a[href="#/mapy"]');
    assert.equal(next.textContent, "Wybierz mapę →");
    assert.equal(
      next.parentElement,
      place,
      "it stands where „Zatrzymaj” stood",
    );
    assert.equal(globalThis.document.activeElement, next);
  });
});

// Catches a focus moved although the page refused the stop and the button stays where it stood.
test("a stop the page refuses leaves the focus on „Zatrzymaj”", async () => {
  await withPage(async (page) => {
    const loop = {
      runNumber: 3,
      completed: 2,
      run: { mapId: "forest", minute: 212 },
    };
    await mount(page, propsOf(stateWith({}, { loops: { [ID]: loop } })));
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ala");
    stop.focus();
    await press(stop);
    assert.equal(globalThis.document.activeElement, stop);
  });
});

// Changed with D-199, whose wording now names a tab, no longer a section: the tab „Umiejętności”, with its
// content, is absent before the first known tree, not only the section.
test("the tab „Umiejętności” is absent before a tree is known, then stands with the known tree's row alone", async () => {
  // decision: D-199 "The screen Postać shows the tab „Umiejętności” after a tree is known, with „{k} pkt do wydania” under its name in `accent` while the character has points to spend and the number of its known trees otherwise, as „4 drzewa”, and before the first known tree the tab is absent."
  await withPage(async (page) => {
    const state = knowingExploration();
    const { screen } = await mount(page, propsOf(withTrees(state, [])));
    assert.deepEqual(tabNames(page.root), ["Wyposażenie"]);
    assert.equal(page.root.querySelector(".character-screen-skills"), null);
    await inAct(() =>
      screen.update(propsOf(withTrees(state, ["exploration"]))),
    );
    assert.deepEqual(tabNames(page.root), ["Wyposażenie", "Umiejętności"]);
    assert.ok(
      page.root.querySelector(".character-screen-skills"),
      "its content stands",
    );
    assert.equal(all(page.root, ".character-screen-tree").length, 1);
  });
});

test("unknown trees are hidden, purchases update existing buttons and refuse unaffordable and maximum ranks", async () => {
  // decision: D-199 "Within a tier the tiles stand side by side, as many as the area holds, and one under another in the phone layout, and a tile gives the branch's name, its ranks bought and not bought as dots, such as ●●○, its description from data, „teraz → po kupnie” at a numerical branch, its price, „Kup”, disabled also where points are insufficient, all ranks are bought or the game refuses a purchase (D-200), and „Cofnij”."
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  await withPage(async (page) => {
    let state = withTrees(knowingExplorationAt(200), ["exploration"]);
    const { screen, calls } = await mount(page, propsOf(state));
    await openTree(page.root, "Eksploracja");
    const scout = buttonLabelled(page.root, "Kup: Zwiad");
    const step = buttonLabelled(page.root, "Kup: Wprawny krok");
    assert.equal(scout.disabled, false, "4 points buy Zwiad at 3");
    assert.equal(step.disabled, false, "4 points buy Wprawny krok at 1");
    await press(scout);
    assert.deepEqual(calls, [["buy", "scout"]]);
    state = buyBranch(state, ID, "scout").state;
    await inAct(() => screen.update(propsOf(state)));
    assert.equal(
      buttonLabelled(page.root, "Kup: Zwiad"),
      scout,
      "the same button stays",
    );
    assert.equal(scout.disabled, true, "a maximum rank refuses");
    assert.equal(
      step.disabled,
      false,
      "the one point left buys Wprawny krok at 1",
    );
    assert.deepEqual(linesOf(tileOf(page.root, "Zwiad")), [
      "Zwiad",
      "●",
      "Odkrywa również sąsiednie pola",
    ]);
  });
});

// Catches a unit of a branch drawn in one form whatever its number on the screen as the player sees it:
// „Cięższy kop” from 3 to 5 damage reads „3 obrażenia → 4 obrażenia”, then „4 obrażenia → 5 obrażeń”, and
// „Głębsza odnowa” at 4 blows reads „4 ciosy → 6 ciosów”.
test("a branch writes its unit in the form of its value on the screen: 3 and 4 obrażenia, 5 obrażeń, 4 ciosy and 6 ciosów", async () => {
  // decision: D-199 "A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch"
  await withPage(async (page) => {
    const state = withTrees(
      stateWith({
        skills: {
          kicking: { practice: 30, ranks: {} },
          renewSpell: { practice: 35, ranks: {} },
        },
      }),
      ["kicking", "renewSpell"],
    );
    const { screen } = await mount(page, propsOf(state));
    await openTree(page.root, "Kopanie");
    await openTree(page.root, "Rzucanie czaru Odnowa");
    const valueOf = (name) =>
      tileOf(page.root, name).querySelector(".character-branch-value")
        .textContent;
    assert.equal(
      valueOf("Cięższy kop"),
      "teraz 3 obrażenia → po kupnie 4 obrażenia",
    );
    assert.equal(
      valueOf("Głębsza odnowa"),
      "teraz 4 ciosy → po kupnie 6 ciosów",
    );
    const bought = buyBranch(state, ID, "heavierKick").state;
    await inAct(() => screen.update(propsOf(bought)));
    assert.equal(
      valueOf("Cięższy kop"),
      "teraz 4 obrażenia → po kupnie 5 obrażeń",
    );
  });
});

/**
 * Ala, who knows exploration with 4 points, sent to the forest, and Ola with the same points beside
 * her; the map run goes on, unpaused.
 */
function alaRunningBesideOla() {
  const ala = withTrees(knowingExplorationAt(200), ["exploration"]);
  const both = createCharacter(ala, "Ola").state;
  const team = {
    ...both.team,
    characters: both.team.characters.map((character) => ({
      ...character,
      skills: ala.team.characters[0].skills,
    })),
  };
  return send({ ...both, team }, { mapId: "forest", characterId: ID }, 1).state;
}

const RANK_NOTE =
  "Przejście na mapie Las jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.";

// D-287 and D-200. Catches „Kup” left inactive beside a map run that waits or has ended, a purchase
// that does not reach the page, the sentence at „Umiejętności” standing at a character the map run
// is not of, and the old sentence that ranks are bought after the end.
test("„Kup” is active beside a map run that waits in a pause and beside an ended one, and the sentence of when a rank acts stands at that map run's character alone", async () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows"
  // decision: D-287 "Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.”, and in the tab „Umiejętności” of the screen Postać of that map run's character alone „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”"
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”"
  await withPage(async (page) => {
    const started = alaRunningBesideOla();
    const waiting = setPaused(started, true).state;
    const { screen, calls } = await mount(page, propsOf(waiting));
    await openTree(page.root, "Eksploracja");
    const note = () => text(page.root, ".character-screen-skills-note");
    assert.equal(note(), RANK_NOTE);
    const scout = buttonLabelled(page.root, "Kup: Zwiad");
    assert.equal(scout.disabled, false);
    await press(scout);
    assert.deepEqual(calls, [["buy", "scout"]]);
    // Ola is not the map run's character: „Restart” is nothing to her, so no sentence stands.
    await inAct(() => screen.update({ ...propsOf(waiting), characterId: 2 }));
    // The screen keeps which trees stand open across updates, so the tree of exploration stands open.
    assert.equal(note(), undefined, "no sentence at another character");
    assert.equal(buttonLabelled(page.root, "Kup: Zwiad").disabled, false);
    // The run dies of cold in game minute 243 and waits for „Zakończ”; a discovery pauses it on the
    // way, so the case resumes it until the death.
    let ended = started;
    for (let round = 0; round < 10 && ended.run.death === null; round += 1) {
      if (ended.paused) ended = setPaused(ended, false).state;
      ended = advanceMinutes(ended, 300).state;
    }
    assert.ok(ended.run.death !== null, "the run has ended by death");
    await inAct(() => screen.update(propsOf(ended)));
    assert.equal(note(), RANK_NOTE);
    assert.equal(buttonLabelled(page.root, "Kup: Zwiad").disabled, false);
  });
});

// D-200. Catches „Kup” active while the map run goes on, which the simulation refuses: the screen
// does not show it then, since leaving the run's screen pauses it, but its „Kup” follows the simulation.
test("„Kup” is inactive while the map run goes on, neither paused nor ended", async () => {
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces, or, after a death that took the character's practice and ranks, with what the character was left with, so not with a rank bought in that wait; while a manual map run goes on, neither paused nor ended, the game refuses a purchase"
  await withPage(async (page) => {
    await mount(page, propsOf(alaRunningBesideOla()));
    await openTree(page.root, "Eksploracja");
    assert.equal(buttonLabelled(page.root, "Kup: Zwiad").disabled, true);
  });
});

// D-447, D-280, D-274. Catches „Wybierz mapę →” missing in the camp, leading anywhere but the catalogue of
// maps, standing anywhere but at the right of the header card, and drawn as a plain link, without the fill of
// the main button, at the size of a plain button or under an underline at rest.
test("„Wybierz mapę →” is a link to the catalogue of maps with the look of the larger main button, at the right of the header card of a character in the camp", async () => {
  // decision: D-447 "While the character is at the camp, the main button of the screen Postać (D-274), „Wybierz mapę →”, a link to the catalog of maps, stands at the right of its header card, under the facts in the phone layout, and the same main button stands at the foot of its card on Siedziba, one on the card of each character at the camp; each leads to `#/mapy` (D-280)."
  // decision: D-280 "„Wybierz mapę →”, the main button (D-274) of the header card of a character at the camp on the screen Postać and of its card on Siedziba (D-447), is a link to `#/mapy` that picks no map and no character."
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać"
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith()));
    const place = headerOf(page.root).children[2];
    assert.equal(place.className, "character-header-act");
    const link = place.firstElementChild;
    assert.equal(place.children.length, 1);
    assert.equal(link.localName, "a");
    assert.equal(link.textContent, "Wybierz mapę →");
    assert.equal(link.getAttribute("href"), "#/mapy");
    assert.equal(
      page.root.querySelectorAll('a[href="#/mapy"]').length,
      1,
      "no other link to the maps stands on the screen",
    );
    // The look of the main button, in the larger size, on a link that stays a link.
    assert.equal(computed(link, "color"), "var(--on-accent)");
    assert.equal(
      declared(link, "background-color", "background"),
      "var(--accent)",
    );
    assert.equal(declared(link, "min-height"), "var(--control-height-large)");
    assert.equal(declared(link, "font-size"), "var(--font-size-button-large)");
    assert.equal(computed(link, "text-decoration"), "none");
  });
});

// D-280. Catches „← Siedziba” missing, standing inside an area rather than at the top of the screen,
// leading anywhere but Siedziba, left in another role than that of an item of the menu bar that does not
// mark the place, underlined, or without a height of its own.
test("„← Siedziba” stands at the top of the screen, above the header card, as a link to Siedziba", async () => {
  // decision: D-280 "The character's name at the start of the header of the screen of a map run is the link „← {imię postaci}” to the screen Postać of that map run's character, and the link „← Siedziba” at the top of the screen Postać leads to Siedziba"
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith()));
    const screen = page.root.querySelector(".character-screen");
    const [first, second, third] = [...screen.children];
    assert.equal(first.localName, "a");
    assert.equal(first.textContent, "← Siedziba");
    assert.equal(first.getAttribute("href"), "#/");
    assert.equal(computed(first, "color"), "var(--text-secondary)");
    assert.equal(computed(first, "text-decoration"), "none");
    assert.equal(declared(first, "min-height"), "var(--back-link-height)");
    assert.ok(
      second.classList.contains("character-header"),
      "the header card stands under it",
    );
    assert.ok(
      third.classList.contains("character-tabs"),
      "the tabs stand under the card",
    );
  });
});

test("a purchase leaves focus on its button, which stays buyable after it", async () => {
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  await withPage(async (page) => {
    let state = withTrees(knowingExploration(), ["exploration"]);
    const { screen, calls } = await mount(page, propsOf(state));
    // The tab that holds the trees shows, as a hidden tab takes no focus.
    await press(tabNamed(page.root, "Umiejętności"));
    await openTree(page.root, "Eksploracja");
    const step = buttonLabelled(page.root, "Kup: Wprawny krok");
    step.focus();
    assert.equal(globalThis.document.activeElement, step);
    await press(step);
    assert.deepEqual(calls, [["buy", "practicedStep"]]);
    state = buyBranch(state, ID, "practicedStep").state;
    await inAct(() => screen.update(propsOf(state)));
    assert.equal(
      step.disabled,
      false,
      "2 points left still buy the next rank at 1",
    );
    assert.equal(globalThis.document.activeElement, step);
  });
});

/** The rank of a branch the character of ID holds, read from the state the screen draws. */
function branchRankOf(state, branch) {
  const character = state.team.characters.find((entry) => entry.id === ID);
  return character.skills.exploration.ranks[branch] ?? 0;
}

/** The state given with the character of ID holding `branch` bought in its skill `skill`, by its rank alone. */
function withRank(state, skill, branch) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === ID
          ? {
              ...character,
              skills: {
                ...character.skills,
                [skill]: {
                  ...character.skills[skill],
                  ranks: { [branch]: 1 },
                },
              },
            }
          : character,
      ),
    },
  };
}

// D-199, D-492. Catches „Cofnij” missing beside „Kup”, standing at a branch only once it has a rank,
// inactive at a branch with a bought rank, and a take-back that does not reach the page or does not give
// the points back.
test("„Cofnij” stands beside „Kup” at every branch, inactive with no rank bought and active with one, and takes the rank back", async () => {
  // decision: D-199 "„Cofnij”, which takes back the last bought rank of the branch (D-492), is an ordinary button beside „Kup”, standing at every branch and disabled at a branch with no bought rank and wherever the game refuses a purchase (D-200)."
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
  await withPage(async (page) => {
    let state = withTrees(knowingExplorationAt(200), ["exploration"]);
    const { screen, calls } = await mount(page, propsOf(state));
    await openTree(page.root, "Eksploracja");
    const back = buttonLabelled(page.root, "Cofnij: Zwiad");
    assert.ok(back, "„Cofnij” stands at every branch");
    assert.equal(back.textContent, "Cofnij");
    assert.equal(
      back.parentElement,
      buttonLabelled(page.root, "Kup: Zwiad").parentElement,
      "„Cofnij” stands beside „Kup”",
    );
    assert.equal(back.disabled, true, "no rank bought, nothing to take back");
    assert.equal(
      buttonLabelled(page.root, "Cofnij: Wprawny krok").disabled,
      true,
    );
    state = buyBranch(state, ID, "scout").state;
    await inAct(() => screen.update(propsOf(state)));
    assert.equal(
      buttonLabelled(page.root, "Cofnij: Zwiad").disabled,
      false,
      "a bought rank can be taken back",
    );
    await press(buttonLabelled(page.root, "Cofnij: Zwiad"));
    assert.deepEqual(calls, [["takeBack", "scout"]]);
    state = takeBackBranch(state, ID, "scout").state;
    await inAct(() => screen.update(propsOf(state)));
    assert.equal(buttonLabelled(page.root, "Cofnij: Zwiad").disabled, true);
    assert.equal(
      buttonLabelled(page.root, "Kup: Zwiad").disabled,
      false,
      "the 3 points come back, so Zwiad is buyable again",
    );
  });
});

// D-199, D-274. Catches „Kup” drawn as a plain button or filled as a main one, „Cofnij” accented beside
// it, and a disabled „Kup” that keeps the accent.
test("„Kup” of a branch is the action of its section, in accent with no fill, „Cofnij” beside it is a plain button, and a disabled „Kup” takes no accent", async () => {
  // decision: D-199 "„Kup” is the action of its section (D-274)."
  // decision: D-274 "The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ grupa” (D-304) of a program, and „Oceń na 12 ziarnach” and „Puść w pętlę”, also as „Puść mimo to” (D-243), of the card „Wyślij na wyprawę”."
  // decision: D-274 "A disabled main button or action of a section takes no `accent` and looks as every disabled button does (D-44), and the frame of an action of a section is a frame at its text (D-279)."
  await withPage(async (page) => {
    // 100 practice is level 4: Wprawny krok can be bought again and taken back, the tier of Zwiad is
    // not reached.
    const state = withRank(
      withTrees(knowingExplorationAt(100), ["exploration"]),
      "exploration",
      "practicedStep",
    );
    await mount(page, propsOf(state));
    await openTree(page.root, "Eksploracja");
    const open = buttonLabelled(page.root, "Kup: Wprawny krok");
    assert.equal(open.disabled, false);
    assert.equal(computed(open, "color"), "var(--accent)");
    assert.equal(
      declared(open, "background-color", "background"),
      "transparent",
    );
    assert.match(declared(open, "border-color") ?? "", /^currentcolor$/i);
    const back = buttonLabelled(page.root, "Cofnij: Wprawny krok");
    assert.equal(back.disabled, false);
    assert.equal(computed(back, "color"), "var(--text)");
    const closed = buttonLabelled(page.root, "Kup: Zwiad");
    assert.equal(closed.disabled, true);
    assert.equal(computed(closed, "color"), "var(--text-disabled)");
    assert.equal(declared(closed, "border-color"), "var(--control-border)");
  });
});

// A button that disables itself by its own act would leave the keyboard's focus on the page. Catches a
// focus lost after „Kup” or „Cofnij” disables itself, and one moved although the button still stands.
test("„Kup” or „Cofnij” that disables itself hands the focus to the other button of its tile", async () => {
  await withPage(async (page) => {
    let state = withTrees(knowingExplorationAt(200), ["exploration"]);
    let screen = null;
    const took = (result) => {
      state = result.state;
      screen.update(propsOf(state));
    };
    await inAct(() => {
      screen = createCharacterScreen({
        onBuy: (branch) => took(buyBranch(state, ID, branch)),
        onTakeBack: (branch) => took(takeBackBranch(state, ID, branch)),
        onStop: () => {},
        onPutOn: () => {},
        onTakeOff: () => {},
        props: propsOf(state),
      });
      page.root.append(screen.element);
    });
    // The tab that holds the trees shows, as a hidden tab takes no focus.
    await press(tabNamed(page.root, "Umiejętności"));
    await openTree(page.root, "Eksploracja");
    const focused = () => globalThis.document.activeElement;
    const buy = (name) => buttonLabelled(page.root, `Kup: ${name}`);
    const back = (name) => buttonLabelled(page.root, `Cofnij: ${name}`);

    buy("Wprawny krok").focus();
    await press(buy("Wprawny krok"));
    assert.equal(focused(), buy("Wprawny krok"), "„Kup” still stands");

    back("Wprawny krok").focus();
    await press(back("Wprawny krok"));
    assert.equal(back("Wprawny krok").disabled, true, "„Cofnij” closed");
    assert.equal(focused(), buy("Wprawny krok"));

    buy("Zwiad").focus();
    await press(buy("Zwiad"));
    assert.equal(buy("Zwiad").disabled, true, "„Kup” closed");
    assert.equal(focused(), back("Zwiad"));
  });
});

// D-492, D-200. Catches „Cofnij” active while the map run goes on, which the game refuses, and „Cofnij”
// inactive beside a map run that waits in a pause, which the game allows.
test("„Cofnij” is inactive while the map run goes on, and active beside a map run that waits in a pause", async () => {
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces, or, after a death that took the character's practice and ranks, with what the character was left with, so not with a rank bought in that wait; while a manual map run goes on, neither paused nor ended, the game refuses a purchase."
  await withPage(async (page) => {
    const running = withRank(alaRunningBesideOla(), "exploration", "scout");
    const { screen, calls } = await mount(page, propsOf(running));
    await openTree(page.root, "Eksploracja");
    assert.equal(
      buttonLabelled(page.root, "Cofnij: Zwiad").disabled,
      true,
      "the map run goes on, so the game refuses the take-back",
    );
    const waiting = setPaused(running, true).state;
    await inAct(() => screen.update(propsOf(waiting)));
    assert.equal(buttonLabelled(page.root, "Cofnij: Zwiad").disabled, false);
    await press(buttonLabelled(page.root, "Cofnij: Zwiad"));
    assert.deepEqual(calls, [["takeBack", "scout"]]);
  });
});

// D-199, D-494. Catches „Kup” active at a branch whose tier the character's level of its skill does not
// reach, while its points would buy it.
test("„Kup” is inactive at a branch whose tier the level of its skill does not reach, though its points would buy it", async () => {
  // decision: D-199 "The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494)."
  await withPage(async (page) => {
    // 100 practice is level 4, below Zwiad's tier 5, while its 3 points are enough for its cost.
    await mount(
      page,
      propsOf(withTrees(knowingExplorationAt(100), ["exploration"])),
    );
    await openTree(page.root, "Eksploracja");
    assert.equal(buttonLabelled(page.root, "Kup: Zwiad").disabled, true);
    assert.equal(
      buttonLabelled(page.root, "Kup: Wprawny krok").disabled,
      false,
    );
  });
});

/**
 * A store of the test that holds one state, records which of its two acts each call of the screen goes
 * through, and takes the result of each act into the state.
 */
function recordingStore(state) {
  const log = [];
  let current = state;
  return {
    log,
    get: () => current,
    moment: () => NOW,
    after: () => {},
    act(body) {
      log.push("act");
      body((result) => {
        current = result.state;
      });
    },
    actWithoutCatchUp(body) {
      log.push("actWithoutCatchUp");
      body((result) => {
        current = result.state;
      });
    },
  };
}

// D-199, D-492. Catches „Cofnij” going through the store's act, which catches the game's time up, where a
// take-back does not catch it up, as „Kup” does not; and a take-back that does not reach the state.
test("„Cofnij” takes its rank back through the store's act without catch-up, as „Kup” buys through it, and the state the screen draws loses the rank", async () => {
  // decision: D-409 "A new character, the purchase of a branch rank and the take-back of a rank (D-492) do not catch up time"
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
  await withPage(async (page) => {
    const bought = buyBranch(
      withTrees(knowingExplorationAt(200), ["exploration"]),
      ID,
      "scout",
    ).state;
    const store = recordingStore(bought);
    let instance = null;
    await inAct(() => {
      instance = createCharacterEntry({ store }).build(
        {
          current: () => ({ kind: "character", characterId: ID }),
          show() {},
          focusShown() {},
          focusIfLost() {},
        },
        { kind: "character", characterId: ID },
      );
      page.root.append(instance.element);
    });
    await openTree(page.root, "Eksploracja");
    await press(buttonLabelled(page.root, "Cofnij: Zwiad"));
    assert.deepEqual(store.log, ["actWithoutCatchUp"]);
    assert.equal(
      branchRankOf(store.get(), "scout"),
      0,
      "the rank is taken back",
    );
  });
});

// --- the tab „Wyposażenie”: the figure --------------------------------------------------------

// Catches a figure drawn from other frames or at another scale than twice the character's in the
// picture band (the band draws a pixel of its pictures at 2 px, so the figure's pixel is 4 px), a
// figure at the top of the screen beside the name, a figure gone while the character is away from
// the camp, and a figure that takes the keyboard or holds text.
test("the figure stands in the tab „Wyposażenie”, in the frames the picture band draws it in, at twice its size, in the camp, in a map run going, paused or ended, and in an earning loop, a picture with no control and no text", async () => {
  // decision: D-445 "In the tab „Wyposażenie” of the screen Postać (D-446), in the middle of the tiles of the slots of the gear (D-461), stands the figure of the character: the same picture as that character in the picture band of Siedziba (D-389), at twice its size, moving in its frames of standing at the scene's fixed beat with no loop of drawing and standing still under the system's setting for reduced motion"
  // decision: D-445 "It stands whatever the character does — in the camp, in a manual map run going, paused or ended, and in an earning loop — always in the same pose, with no clearing under it, on the flat background of its area"
  // decision: D-445 "It is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it"
  // decision: D-272 "A picture of the game stands behind the login card, in a band at the top of Siedziba, as the scene, as the figure of a character in the header card of Postać, among the tiles of its gear (D-445), on its card on Siedziba and on its tile in the card „Wyślij na wyprawę”"
  // decision: D-550 "Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const camp = stateWith();
    // The picture band draws the character, which is at the camp, at the size of this strip's frame.
    const strip = standingStrip(campDrawing(camp).members[0].archetypeId);
    const { screen } = await mount(page, propsOf(camp));
    await settle();
    const figure = () => page.root.querySelector(".character-figure");
    const check = () => {
      const gear = page.root.querySelector(".character-screen-gear");
      assert.equal(gear.querySelector("h3"), null, "no heading in the tab");
      assert.ok(
        gear.contains(figure()),
        "the figure stands in the tab „Wyposażenie”",
      );
      assert.equal(
        page.root.querySelectorAll(".character-figure").length,
        1,
        "and nowhere else",
      );
      assert.ok(
        figure().querySelector(".standing-figure-moving"),
        "it moves in its standing frames",
      );
      assert.deepEqual(drawnOn(slotsCanvas(page.root)), STARTING_MAGE);
      // The band draws a pixel of its pictures at 2 px; the figure at twice that, 4 px.
      const sprite = figure().querySelector(".character-figure-sprite");
      assert.equal(sprite.style.width, `${strip.frameWidth * 4}px`);
      assert.equal(sprite.style.height, `${strip.height * 4}px`);
      assert.equal(figure().style.width, `${CHARACTER_FIGURE.width * 4}px`);
      assert.equal(figure().style.height, `${CHARACTER_FIGURE.height * 4}px`);
      assert.equal(
        sprite.style.left,
        `${((CHARACTER_FIGURE.width - strip.frameWidth) / 2) * 4}px`,
        "the frame stands centred across the box",
      );
      assert.equal(sprite.style.bottom, "0px");
      assert.equal(figure().getAttribute("aria-hidden"), "true");
      assert.equal(figure().textContent, "");
      assert.equal(
        figure().querySelectorAll("button, a, input, select, [tabindex]")
          .length,
        0,
      );
    };
    check();
    const started = send(camp, { mapId: "forest", characterId: ID }, 1).state;
    await inAct(() => screen.update(propsOf(started)));
    check();
    const paused = setPaused(started, true).state;
    assert.equal(paused.paused, true, "precondition: the map run waits");
    await inAct(() => screen.update(propsOf(paused)));
    check();
    const dead = {
      ...started,
      run: { ...started.run, death: { minute: 243, cause: "cold" } },
    };
    await inAct(() => screen.update(propsOf(dead)));
    check();
    await inAct(() =>
      screen.update(propsOf(stateWith({}, { loops: { [ID]: LOOP } }))),
    );
    check();
  });
});

// Changed with D-287, whose wording says that the name of a tab is the heading of the section in it and no
// section heading stands inside the tab, and with the mockup of Postać, which draws the content of a tab
// directly under the bar of tabs with no card: the case held a card of its own with a heading of a section for
// „Wyposażenie” and for „Umiejętności”, and now holds the content of each tab with neither. Catches a tab
// „Wyposażenie” that waits for something to stand — a known tree, a piece held —, a heading of a section or a
// card of a section inside a tab, a card round the content of a tab, and a bar of tabs inside a card.
test("the tabs „Wyposażenie”, from the creation of the character, and „Umiejętności” each hold their content directly under the bar of tabs, with no heading of a section and no card", async () => {
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab, so the sentence that stands under the heading „Wyposażenie” stands at the top of the tab „Wyposażenie”, right under its name, and that of „Umiejętności” at the top of the tab „Umiejętności”."
  await withPage(async (page) => {
    const bare = withTrees(stateWith(), []);
    const { screen } = await mount(page, propsOf(bare));
    assert.equal(page.root.querySelector(".character-screen-skills"), null);
    const check = (panel, content) => {
      assert.ok(panel, "the box of the tab stands");
      assert.ok(panel.contains(content));
      assert.equal(panel.parentElement.className, "character-tabs card-stack");
      assert.ok(
        inOrder(page.root.querySelector(".tab-bar"), panel),
        "directly under the bar of tabs",
      );
      assert.equal(panel.querySelector("h3"), null, "no heading of a section");
      assert.equal(panel.querySelector(".section-heading"), null);
      assert.equal(panel.querySelector(".card"), null, "no card in it");
      assert.equal(panel.closest(".card"), null, "and none round it");
      assert.equal(
        declared(panel, "border"),
        null,
        "no frame of a card of its own",
      );
    };
    check(
      gearPanel(page.root),
      page.root.querySelector(".character-screen-gear"),
    );
    await inAct(() => screen.update(propsOf(knowingTwo())));
    check(
      gearPanel(page.root),
      page.root.querySelector(".character-screen-gear"),
    );
    check(
      skillsPanel(page.root),
      page.root.querySelector(".character-screen-skills"),
    );
    assert.equal(
      page.root.querySelector(".tab-bar").closest(".card"),
      null,
      "the bar of tabs stands outside the cards",
    );
  });
});

// Catches the name of the character left in the size of a panel's heading, or drawn with the belt of a
// section's heading.
test("the name of the character, the title of the screen, stands in the size of a title in text-strong with no belt", async () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith()));
    const title = page.root.querySelector(".character-screen-name");
    assert.equal(declared(title, "font-size"), "var(--font-size-title)");
    assert.equal(computed(title, "color"), "var(--text-strong)");
    assert.equal(declared(title, "border-left", "border"), null, "no belt");
  });
});

/** What the header card holds besides the picture: the line of what the character does, and its button. */
function doingOf(root) {
  const header = headerOf(root);
  const stateElement = header.querySelector(".character-screen-state");
  const dot = header.querySelector(".character-screen-dot");
  return {
    line: stateElement?.textContent ?? null,
    dot: dot === null ? null : dot.textContent,
    stop: header.querySelector(".character-screen-stopped")?.textContent,
    buttons: [...header.querySelectorAll(".character-header-act > *")].map(
      (button) => `${button.localName}: ${button.textContent}`,
    ),
    others: [...header.querySelectorAll("button, a")]
      .filter((element) => !element.closest(".character-header-act"))
      .map((element) => element.textContent),
  };
}

// Catches a card that stands only for an earning loop, as before, a character taken for the map run's though
// another character makes it, a map run's line without its end, a minute other than the clock's of its end, a card
// that offers buttons beside „Zatrzymaj” and „Wybierz mapę →”, the main button missing in the camp, standing in a
// map run or an earning loop, or standing under the line of a stop instead of „W obozie”.
test("the header card says always what the character does, with the dot before the line: in the camp, in a map run going, paused or ended, in an earning loop and after its stop, and holds the button of that state alone", async () => {
  // decision: D-447 "In the header card of the screen Postać (D-446), after the archetype's name, stands always one line in the role `text` that says what the character does: „W obozie”, with its work there after it, where the character is neither the character of a manual map run nor in an earning loop; „Przejście: {mapa} · minuta {m}” while its manual map run goes on or waits in a pause, that line followed by „ · postać zginęła” or „ · mapa rozwiązana” once the map run has ended and waits for „Restart” or „Zakończ”, {m} being the minute the clock in the header of that map run writes; and the line of its earning loop (D-244) while it is in one, with „Zatrzymaj” at the right of the card."
  // decision: D-447 "After a stop of its earning loop the line reads „W obozie” with the line of the stop under it (D-245)."
  // decision: D-447 "The card shows no current action of a character in a map run or an earning loop and holds no button but „Zatrzymaj”, „Wybierz mapę →” and the plaque of the resurrection (D-217)."
  // decision: D-447 "In a manual map run and in an earning loop neither stands, and the card on Siedziba of the character of a manual map run holds at its foot the plain button „Podejrzyj wyprawę”, which leads to the screen of that map run (D-280)."
  await withPage(async (page) => {
    const camp = stateWith();
    const { screen } = await mount(page, propsOf(camp));
    const show = (state) => inAct(() => screen.update(propsOf(state)));
    const maps = "a: Wybierz mapę →";

    assert.deepEqual(doingOf(page.root), {
      line: "W obozie",
      dot: "●",
      stop: undefined,
      buttons: [maps],
      others: ["♥ Wskrzeszenia 3 z 3 ⓘ"],
    });
    const line = headerOf(page.root).querySelector(".character-screen-state");
    assert.equal(computed(line, "color"), "var(--text)");
    assert.equal(
      headerOf(page.root)
        .querySelector(".character-screen-dot")
        .getAttribute("aria-hidden"),
      "true",
      "the dot is skipped by a reader of the screen: the line names the state",
    );

    // Another character's map run leaves this one in the camp.
    const two = createCharacter(camp, "Ola").state;
    const theOther = send(two, { mapId: "forest", characterId: 2 }, 1).state;
    await show(theOther);
    assert.deepEqual(
      [doingOf(page.root).line, doingOf(page.root).buttons],
      ["W obozie", [maps]],
    );

    // The manual map run of this character: the line with its end, and no button.
    const started = send(camp, { mapId: "forest", characterId: ID }, 1).state;
    const inRun = async (state, line) => {
      await show(state);
      const doing = doingOf(page.root);
      assert.equal(doing.line, line);
      assert.equal(doing.dot, "●");
      assert.deepEqual(doing.buttons, [], "no button of the state");
      assert.deepEqual(doing.others, ["♥ Wskrzeszenia 3 z 3 ⓘ"]);
    };
    await inRun(started, "Przejście: Las · minuta 0");
    await inRun(
      { ...started, paused: true, run: { ...started.run, minute: 37 } },
      "Przejście: Las · minuta 37",
    );
    await inRun(
      {
        ...started,
        run: {
          ...started.run,
          minute: 244,
          death: { minute: 243, cause: "cold" },
        },
      },
      "Przejście: Las · minuta 243 · postać zginęła",
    );
    await inRun(
      {
        ...started,
        run: { ...started.run, minute: 480, completion: { minute: 480 } },
      },
      "Przejście: Las · minuta 480 · mapa rozwiązana",
    );

    // An earning loop: its line, and „Zatrzymaj” where the main button stood.
    await show(stateWith({}, { loops: { [ID]: LOOP } }));
    assert.deepEqual(doingOf(page.root), {
      line: "Pętla: Las · przejście 3 · minuta 212 · domknięte 2",
      dot: "●",
      stop: undefined,
      buttons: ["button: Zatrzymaj"],
      others: ["♥ Wskrzeszenia 3 z 3 ⓘ"],
    });

    // After its stop: „W obozie” with the line of the stop right under it, and the main button again.
    await show(stateWith({}, { stoppedLoops: { [ID]: { eating: 4 } } }));
    assert.deepEqual(doingOf(page.root), {
      line: "W obozie",
      dot: "●",
      stop: "Pętla zatrzymana · wprawa: Jedzenie +4",
      buttons: [maps],
      others: ["♥ Wskrzeszenia 3 z 3 ⓘ"],
    });
    const facts = headerOf(page.root).querySelector(".character-screen-facts");
    assert.equal(
      facts.nextElementSibling.className,
      "character-screen-stopped",
      "the line of the stop stands right under the line of what the character does",
    );
  });
});

// Catches a dot in `positive` at the camp, a dot that stays grey while the character is on a map, the dot standing
// beside the name instead of before the line of what the character does, and a header card framed as the card on
// Siedziba of a character not at the camp is.
test("the dot before the line stands in positive while the character is in a map run or an earning loop and in text-secondary at the camp, and the card stays framed in divider", async () => {
  // decision: D-447 "`positive` also stands as the frame of a character's card on Siedziba and as the dot „●” before the line of what it does, wherever that line stands, while it is not at the camp, the dot in `text-secondary` at the camp"
  await withPage(async (page) => {
    const camp = stateWith();
    const { screen } = await mount(page, propsOf(camp));
    const dot = () =>
      headerOf(page.root).querySelector(".character-screen-dot");
    const colourAt = async (state) => {
      await inAct(() => screen.update(propsOf(state)));
      return computed(dot(), "color");
    };
    assert.equal(await colourAt(camp), "var(--text-secondary)");
    assert.equal(
      await colourAt(send(camp, { mapId: "forest", characterId: ID }, 1).state),
      "var(--positive)",
      "a manual map run",
    );
    assert.equal(
      await colourAt(stateWith({}, { loops: { [ID]: LOOP } })),
      "var(--positive)",
      "an earning loop",
    );
    assert.equal(
      await colourAt(stateWith({}, { stoppedLoops: { [ID]: { eating: 4 } } })),
      "var(--text-secondary)",
      "after a stop the character is at the camp",
    );
    assert.equal(
      dot().nextElementSibling.className,
      "character-screen-state",
      "the line follows the dot",
    );
    assert.ok(
      headerOf(page.root)
        .querySelector(".character-screen-facts")
        .contains(dot()),
      "the dot stands in the line, not beside the name",
    );
    assert.equal(
      declared(headerOf(page.root), "border"),
      "var(--frame-width) solid var(--divider)",
    );
  });
});

// Catches „Zatrzymaj” drawn in a size or kind of its own in the header card.
test("„Zatrzymaj” in the header card is the destructive button of the shared controls at its ordinary size", async () => {
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too, and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons (D-44)"
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell — and the destructive buttons (D-507) have their text and their frame in `danger` at rest, in every layout, and the background `highlight` besides under the pointer, and the button in `positive` has its text in `positive` at rest and under the pointer (D-39)"
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith({}, { loops: { [ID]: LOOP } })));
    const stop = buttonLabelled(page.root, "Zatrzymaj: Ala");
    assert.ok(stop.classList.contains("destructive"));
    assert.equal(stop.classList.contains("large"), false);
    assert.equal(stop.parentElement.className, "character-header-act");
  });
});

// --- the right area: the rows of the trees ---------------------------------------------------

/** A state knowing the trees of exploration and gathering, the character in an earning loop where given. */
const knowingTwo = (patch = {}) =>
  withTrees(stateWith(knowingExploration().team.characters[0], patch), [
    "exploration",
    "smallItemGathering",
  ]);

// Catches trees open when the screen is built, a click on the row that opens no tree or every tree,
// a collapser that does not say whether its tree stands open, and the open trees kept by a new screen.
test("the trees stand folded when the screen is built; a click on a tree's row opens it to its branches, a click on its collapser folds it, and a new screen starts folded", async () => {
  // decision: D-199 "The trees stand folded, a click on the row of a tree or the keyboard opens it, and each entering of the screen starts with the trees folded; the row of a tree starts with its collapser (D-500), at which the keyboard stops."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(knowingTwo()));
    const branches = () =>
      all(page.root, ".character-branch-name").map(
        (name) => name.textContent.split(" ")[0],
      );
    const fold = (name) => buttonLabelled(page.root, name);
    assert.deepEqual(branches(), []);
    assert.equal(fold("Eksploracja").getAttribute("aria-expanded"), "false");

    const row = all(page.root, ".character-tree-row").find(
      (each) =>
        each.querySelector(".character-tree-name").textContent ===
        "Eksploracja",
    );
    await press(row.querySelector(".character-tree-level"));
    assert.deepEqual(branches(), ["Wprawny", "Długi", "Zwiad", "Czujny"]);
    assert.equal(fold("Eksploracja").getAttribute("aria-expanded"), "true");
    assert.equal(
      fold("Zbieranie małych przedmiotów").getAttribute("aria-expanded"),
      "false",
    );

    await press(fold("Eksploracja"));
    assert.deepEqual(branches(), []);
    assert.equal(fold("Eksploracja").getAttribute("aria-expanded"), "false");

    await press(fold("Eksploracja"));
    assert.deepEqual(branches(), ["Wprawny", "Długi", "Zwiad", "Czujny"]);
    await inAct(() => screen.dispose());
    await mount(page, propsOf(knowingTwo()));
    assert.deepEqual(
      branches(),
      [],
      "a new screen starts with its trees folded",
    );
  });
});

// Catches a tree folded by a button with a sign „▸” or „▾” in place of the collapser, a collapser that
// does not start its row or is named by another word than the tree, a row that is not the row of its
// collapser, so it takes no `highlight` and holds no touch target, and a row with a second stop of the
// keyboard.
test("the row of a tree starts with its collapser, named by the tree, the one stop of the keyboard in it, and no „▸” or „▾” stands on the screen", async () => {
  // decision: D-199 "The trees stand folded, a click on the row of a tree or the keyboard opens it, and each entering of the screen starts with the trees folded; the row of a tree starts with its collapser (D-500), at which the keyboard stops."
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open"
  // decision: D-500 "No fold of a tree, a rule group, a section or a list stands as a bare sign „▸” or „▾” or as the marker of a `details` element, while a pick or a select that opens its choices keeps its sign."
  await withPage(async (page) => {
    await mount(page, propsOf(knowingTwo()));
    const rows = () => all(page.root, ".character-tree-row");
    const shows = () => {
      assert.equal(rows().length, 2);
      for (const row of rows()) {
        assert.equal(row.classList.contains("collapser-row"), true);
        const collapser = row.firstElementChild;
        assert.equal(collapser.className, "button collapser");
        assert.equal(
          collapser.getAttribute("aria-label"),
          row.querySelector(".character-tree-name").firstChild.textContent,
        );
        assert.ok(collapser.querySelector("svg.collapser-chevron"), "chevron");
        assert.equal(collapser.textContent, "");
        const stops = all(row, "button, a, input, select, [tabindex]");
        assert.equal(stops.length, 1);
        assert.equal(stops[0], collapser);
        assert.equal(row.hasAttribute("tabindex"), false);
      }
      assert.doesNotMatch(page.root.textContent, /[▸▾]/);
    };
    shows();
    await openTree(page.root, "Eksploracja");
    assert.equal(
      rows()[0].firstElementChild.getAttribute("aria-expanded"),
      "true",
    );
    shows();
  });
});

// Catches a row that is a sentence again, a bar whose share is not the practice against the threshold,
// points shown at zero, and a mark of the waiting practice that leaves out the map run going on or
// stands at a character in no earning loop.
test("a tree's row stands in its columns, with „+{n} pkt czeka w pętli” after the name where the practice waiting in the earning loop, its map run going on included, gives new points", async () => {
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend; right after the name, in the role `text`, stands „+{n} pkt czeka w pętli” where the practice waiting in the character's earning loop, the practice „Odbierz” would pay at that moment, gives the tree {n} new points to spend"
  await withPage(async (page) => {
    // 100 practice of Eksploracja: the thresholds 15, 45 and 100 reached, level 4, three points, and
    // 100 of the 200 the next threshold asks. 60 waits from the completions of the earning loop and 50
    // from its map run going on: 210 passes 200, one new point; 60 alone, 160, passes none.
    const loopWith = (runPractice) => ({
      ...LOOP,
      practice: { exploration: 60 },
      run: { ...LOOP.run, death: null, practice: runPractice },
    });
    const { screen } = await mount(
      page,
      propsOf(knowingTwo({ loops: { [ID]: loopWith({ exploration: 50 }) } })),
    );
    const row = () => page.root.querySelector(".character-tree-row");
    const cells = () =>
      [...row().children].slice(1).map((cell) => cell.textContent);
    assert.deepEqual(cells(), [
      "Eksploracja+1 pkt czeka w pętli",
      "poziom 4",
      "",
      "100 / 200",
      "3 pkt",
    ]);
    assert.equal(
      row()
        .querySelector(".character-tree-fill")
        .style.getPropertyValue("--share"),
      "0.5",
    );
    await inAct(() =>
      screen.update(
        propsOf(knowingTwo({ loops: { [ID]: loopWith({ exploration: 0 }) } })),
      ),
    );
    assert.equal(row().querySelector(".character-tree-waiting"), null);
    await inAct(() => screen.update(propsOf(knowingTwo())));
    assert.equal(row().querySelector(".character-tree-waiting"), null);
    // Gathering, at 160 of its thresholds 30, 80 and 160, has three points and 160 of 280.
    const gathering = page.root.querySelectorAll(".character-tree-row")[1];
    assert.deepEqual(
      [...gathering.children].slice(1).map((cell) => cell.textContent),
      ["Zbieranie małych przedmiotów", "poziom 4", "", "160 / 280", "3 pkt"],
    );
  });
});

// Catches a bar in green, a track in `highlight`, which can hardly be seen on the panel of the area,
// points that are not the light text of names, and a mark of the waiting practice in green.
test("the bar of a tree has its track in text-disabled and its fill in text, its points stand in text-strong and the mark of the waiting practice in text", async () => {
  // decision: D-513 "The bar of the practice of a tree on the screen Postać has a darker track and a light fill with no green, as the bar of a requirement that is not met has, its track in `text-disabled`, with a contrast ratio of at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, pairs of its own and a floor of the product that no criterion of WCAG sets, and its fill in `text`, though neither is text, and the points of that tree to spend stand beside it in `text-strong`"
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend; right after the name, in the role `text`, stands „+{n} pkt czeka w pętli”"
  await withPage(async (page) => {
    const loop = {
      ...LOOP,
      practice: { exploration: 120 },
      run: { ...LOOP.run, death: null, practice: {} },
    };
    await mount(page, propsOf(knowingTwo({ loops: { [ID]: loop } })));
    const row = page.root.querySelector(".character-tree-row");
    const of = (selector) => row.querySelector(selector);
    assert.equal(
      computed(of(".character-tree-bar"), "background-color"),
      "var(--text-disabled)",
    );
    assert.equal(
      computed(of(".character-tree-fill"), "background-color"),
      "var(--text)",
    );
    assert.equal(
      computed(of(".character-tree-points"), "color"),
      "var(--text-strong)",
    );
    assert.equal(
      computed(of(".character-tree-waiting"), "color"),
      "var(--text)",
    );
  });
});

/**
 * The value the phone layout's rules (`@media (width < 1280px)`) declare for an element, of the first of
 * `properties` a rule declares, or null: the last such rule wins, as the cascade gives it.
 */
function inPhone(element, ...properties) {
  let last = null;
  for (const rule of styleSheetOf(element).cssRules) {
    if (rule.cssRules === undefined || !/1280px/.test(String(rule.media)))
      continue;
    for (const inner of rule.cssRules) {
      if (
        inner.selectorText === undefined ||
        !element.matches(inner.selectorText)
      )
        continue;
      const property = properties.find(
        (each) => inner.style.getPropertyValue(each) !== "",
      );
      if (property !== undefined) last = inner.style.getPropertyValue(property);
    }
  }
  return last;
}

// Catches a row whose columns, gaps, padding or line under it are not the task's, a branch indented
// otherwise than 38 px, a row that keeps the line of the tree above it, and the phone layout that
// shows the level, the numbers or the points of a row, or sets the bar beside the name instead of under it.
test("the row of a tree has the columns, the gaps, the padding and the line under it that the task gives, and the phone layout keeps the bar under the name", async () => {
  // decision: D-199 "In the phone layout the row of a tree leaves out the level, the numbers of the practice and the points, and sets the bar under the name."
  await withPage(async (page) => {
    await mount(page, propsOf(knowingTwo()));
    const row = page.root.querySelector(".character-tree-row");
    const tree = page.root.querySelector(".character-screen-tree");
    assert.equal(
      (declared(row, "grid-template-columns") ?? "").replace(/\s+/g, " "),
      "36px minmax(160px, 1.4fr) auto minmax(120px, 1fr) auto auto",
    );
    assert.equal(declared(row, "gap"), "var(--tree-gap)");
    assert.equal(declared(row, "padding"), "var(--space-m) 0");
    assert.equal(
      declared(row, "border-bottom"),
      "var(--frame-width) solid var(--divider)",
    );
    assert.equal(declared(tree, "border-top"), null, "no line above a row");
    await openTree(page.root, "Eksploracja");
    const branches = page.root.querySelector(".character-branches");
    assert.ok(branches, "the branches of the open tree stand");
    assert.equal(
      declared(branches, "padding"),
      "var(--space-xs) 0 var(--space-m) var(--tree-indent)",
    );
    assert.equal(
      declared(row.querySelector(".character-tree-bar"), "height"),
      "calc(var(--bar-width) * 3)",
    );
    assert.equal(
      declared(row.querySelector(".character-tree-bar"), "border-radius"),
      "var(--radius-tree-bar)",
    );
    assert.equal(inPhone(row, "grid-template-columns"), "36px 1fr auto");
    assert.equal(inPhone(row, "gap"), "var(--tree-row-gap) var(--tree-gap)");
    assert.match(
      inPhone(row, "grid-template-areas") ?? "",
      /collapser bar bar/,
    );
    assert.equal(
      inPhone(row.querySelector(".character-tree-bar"), "grid-area"),
      "bar",
    );
    for (const cell of [
      ".character-tree-level",
      ".character-tree-amount",
      ".character-tree-points",
    ]) {
      assert.equal(inPhone(row.querySelector(cell), "display"), "none", cell);
    }
    assert.match(inPhone(branches, "padding-left") ?? "", /^0(px)?$/);
  });
});

// Catches a tree named at the weight of the body where the mockup names it in emphasis, a level drawn at the
// size of a detail where the mockup draws it at the size of the body, and points to spend drawn at the size and
// weight of the body where the mockup draws them as a detail in emphasis (`postac.html` lines 87–88 and 91).
test("the row of a tree names the tree in the weight of emphasis, says its level at the size of the body and its points at the size of a detail in the weight of emphasis", async () => {
  await withPage(async (page) => {
    await mount(page, propsOf(knowingTwo()));
    const row = page.root.querySelector(".character-tree-row");
    assert.equal(
      declared(row.querySelector(".character-tree-name"), "font-weight"),
      "var(--font-weight-emphasis)",
    );
    assert.equal(
      declared(row.querySelector(".character-tree-level"), "font-size"),
      null,
      "the level keeps the size of the body",
    );
    const points = row.querySelector(".character-tree-points");
    assert.equal(declared(points, "font-size"), "var(--font-size-detail)");
    assert.equal(
      declared(points, "font-weight"),
      "var(--font-weight-emphasis)",
    );
  });
});

// Catches the name of the character held 4 px off the line of facts under it, where the mockup sets the
// line right under the name, the phone layout keeping the 16 px of the computer layout between the picture,
// the facts and the button where the mockup takes 12 px, and a bar of tabs with no layer above the content
// that scrolls under it (`postac.html` lines 113 and 15).
test("the name stands flush over the line of facts, the header card has 12 px between its parts in the phone layout, and the bar of tabs lies over the content", async () => {
  await withPage(async (page) => {
    await mount(page, propsOf(knowingTwo()));
    const header = headerOf(page.root);
    assert.equal(declared(header.querySelector("h2"), "margin"), "0px");
    assert.equal(declared(header, "gap"), "var(--space-l)");
    assert.equal(inPhone(header, "gap"), "var(--space-m)");
    // A block of the phone layout that stands before the rule it changes loses to it.
    const rules = [...styleSheetOf(header).cssRules];
    const base = rules.findIndex(
      (rule) => rule.selectorText === ".character-header",
    );
    const phone = rules.findIndex(
      (rule) =>
        rule.cssRules !== undefined &&
        /1280px/.test(String(rule.media)) &&
        [...rule.cssRules].some(
          (inner) => inner.selectorText === ".character-header",
        ),
    );
    assert.ok(phone > base, "the phone block comes after the rule it changes");
    const bar = page.root.querySelector(".character-tabs .tab-bar");
    assert.ok(bar, "the bar of tabs stands");
    assert.equal(declared(bar, "z-index"), "1");
  });
});

// Catches the tabs of Postać standing with the bar's default side padding in either layout, instead of
// the 20 px of the mockup in the computer layout and the 4 px of the tabs that share the bar in the phone
// layout, and a phone block that comes before the rule it changes.
test("the bar of tabs gives its tabs the side padding of the Postać mockup in each layout, the phone block after the computer rule", async () => {
  await withPage(async (page) => {
    await mount(page, propsOf(knowingTwo()));
    const bar = page.root.querySelector(".character-tabs .tab-bar");
    assert.ok(bar, "the bar of tabs stands");
    assert.deepEqual(
      declarationsOf(styleSheetOf(bar), bar, "--tab-padding-inline"),
      [
        { media: null, value: "var(--tab-padding-inline-character)" },
        {
          media: "(width < 1280px)",
          value: "var(--tab-padding-inline-character-phone)",
        },
      ],
    );
  });
});

// Changed with D-276, whose wording stands „Wyposażenie” and „Umiejętności” of Postać as two tabs and calls
// the two sections side by side in the computer layout a violation: the case held two areas side by side.
// Catches the screen drawn with the gear and the skills in two areas side by side, both contents shown at
// once, the tab „Umiejętności” standing before a tree is known, and a tab that does not switch the content.
test("the gear and the skills stand as two tabs, one content shown at once, the tab „Umiejętności” absent before a tree is known", async () => {
  // decision: D-276 "The sections of a screen that the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike — Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać"
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(withTrees(stateWith(), [])));
    const tabs = page.root.querySelector(".character-tabs");
    assert.ok(tabs, "the tabs stand");
    assert.deepEqual(
      [...tabs.children].map((child) => child.className),
      ["tab-bar", "character-tab"],
      "the bar and the one content",
    );
    assert.equal(page.root.querySelector(".character-areas"), null);
    assert.deepEqual(tabNames(page.root), ["Wyposażenie"]);
    await inAct(() => screen.update(propsOf(knowingTwo())));
    assert.deepEqual(
      [...tabs.children].map((child) => child.className),
      ["tab-bar", "character-tab", "character-tab"],
    );
    assert.deepEqual(tabNames(page.root), ["Wyposażenie", "Umiejętności"]);
    const shown = () =>
      [gearPanel(page.root), skillsPanel(page.root)].map(
        (panel) => !panel.hidden,
      );
    assert.deepEqual(shown(), [true, false], "„Wyposażenie” shows first");
    await press(tabNamed(page.root, "Umiejętności"));
    assert.deepEqual(shown(), [false, true]);
    assert.deepEqual(
      tabButtons(page.root).map((button) => tabFacts(button).chosen),
      [false, true],
    );
    await press(tabNamed(page.root, "Wyposażenie"));
    assert.deepEqual(shown(), [true, false]);
  });
});

// Catches a counter of „Wyposażenie” that counts the pieces and not the slots, one that counts all nine slots
// as held or none, and one that does not follow the gear after a change.
test("the tab „Wyposażenie” carries „{n} z {m} miejsc” under its name, {n} the slots of the gear that hold something and {m} all nine", async () => {
  // decision: D-446 "Under the header card stand the tabs „Wyposażenie”, with „{n} z {m} miejsc” under its name, {n} being the slots of the gear that hold something and {m} all its slots (D-461), and, from the first known tree, „Umiejętności” (D-199); each entering of the screen opens the tab „Wyposażenie”."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(stateWith()));
    const gear = () => tabFacts(tabNamed(page.root, "Wyposażenie"));
    assert.equal(gear().counter, "0 z 9 miejsc", "nothing held");
    // A stick in the main hand and a bandage in each of two pockets: three slots hold something.
    const held = stateWith({
      gear: {
        ...stateWith().team.characters[0].gear,
        mainHand: "stick",
        pocket1: "bandage",
        pocket2: "bandage",
      },
    });
    await inAct(() => screen.update(propsOf(held)));
    assert.equal(gear().counter, "3 z 9 miejsc");
    assert.equal(gear().invites, false, "no invitation to act in it");
    assert.equal(
      computed(counterElement(page.root, "Wyposażenie"), "color"),
      "var(--text-label)",
    );
  });
});

// Catches a counter of „Umiejętności” that stays the number of trees while points wait, one in `text-label`
// while it invites the player to act, one that counts the points of trees the player does not know, a number of
// trees in one form for every count, and a counter that does not follow the points after a purchase.
test("the tab „Umiejętności” carries „{k} pkt do wydania” in accent while the character has points to spend, and otherwise the number of its known trees declined, in text-label", async () => {
  // decision: D-199 "The screen Postać shows the tab „Umiejętności” after a tree is known, with „{k} pkt do wydania” under its name in `accent` while the character has points to spend and the number of its known trees otherwise, as „4 drzewa”, and before the first known tree the tab is absent."
  // decision: D-276 "A tab keeps the HTML element, `aria-pressed` and keyboard of the button selected in its group — Tab reaches each, Enter or Space switches — with neither arrow keys nor the roles of tabs."
  // decision: D-499 "As text it stands on `page`, `panel` and `highlight`, as the text and the frame of an action within a section, as the counter under the name of a tab or the chip beside a heading while it invites the player to act, such as „3 pkt do wydania”"
  await withPage(async (page) => {
    const skills = () => tabFacts(tabNamed(page.root, "Umiejętności"));
    const colour = () =>
      computed(counterElement(page.root, "Umiejętności"), "color");
    // 100 practice of exploration is three points; gathering holds 160 practice, three points more.
    const state = knowingExploration();
    const { screen } = await mount(
      page,
      propsOf(withTrees(state, ["exploration"])),
    );
    assert.equal(
      skills().counter,
      "3 pkt do wydania",
      "the known tree's points alone",
    );
    assert.equal(skills().invites, true);
    assert.equal(colour(), "var(--accent)");
    await inAct(() =>
      screen.update(
        propsOf(withTrees(state, ["exploration", "smallItemGathering"])),
      ),
    );
    assert.equal(
      skills().counter,
      "6 pkt do wydania",
      "the points of the known trees together",
    );
    const bought = buyBranch(
      withTrees(state, ["exploration"]),
      ID,
      "practicedStep",
    ).state;
    await inAct(() => screen.update(propsOf(bought)));
    assert.equal(
      skills().counter,
      "2 pkt do wydania",
      "a rank bought takes its point",
    );

    // With no point to spend the counter is the number of known trees, in the form the number takes.
    const FIVE = [
      "exploration",
      "smallItemGathering",
      "campfireCrafting",
      "eating",
      "flameSpell",
    ];
    for (const [count, words] of [
      [1, "1 drzewo"],
      [4, "4 drzewa"],
      [5, "5 drzew"],
    ]) {
      await inAct(() =>
        screen.update(propsOf(withTrees(stateWith(), FIVE.slice(0, count)))),
      );
      assert.equal(skills().counter, words);
      assert.equal(skills().invites, false);
      assert.equal(colour(), "var(--text-label)");
    }

    // The last point spent turns the counter from the points to the tree: 15 practice is one point, and
    // „Wprawny krok” costs one.
    const one = withTrees(knowingExplorationAt(15), ["exploration"]);
    await inAct(() => screen.update(propsOf(one)));
    assert.equal(skills().counter, "1 pkt do wydania");
    await inAct(() =>
      screen.update(propsOf(buyBranch(one, ID, "practicedStep").state)),
    );
    assert.equal(skills().counter, "1 drzewo");
  });
});

// Catches a pick that closes, or trees that fold, at a change of tab and back, a new screen that opens on
// „Umiejętności” or keeps a tile chosen or a tree open, and tabs that do not say which one is chosen.
test("a change of tab keeps an open pick and the open trees, and a new screen opens „Wyposażenie” with no tile chosen and the trees folded", async () => {
  // decision: D-446 "Under the header card stand the tabs „Wyposażenie”, with „{n} z {m} miejsc” under its name, {n} being the slots of the gear that hold something and {m} all its slots (D-461), and, from the first known tree, „Umiejętności” (D-199); each entering of the screen opens the tab „Wyposażenie”."
  // decision: D-199 "The trees stand folded, a click on the row of a tree or the keyboard opens it, and each entering of the screen starts with the trees folded; the row of a tree starts with its collapser (D-500), at which the keyboard stops."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(knowingTwo()));
    const chosen = () =>
      tabButtons(page.root)
        .filter((button) => tabFacts(button).chosen)
        .map((button) => tabFacts(button).name);
    const mainHand = () =>
      page.root.querySelector(".character-gear-right .button.tile");
    const branches = () => all(page.root, ".character-branch-name").length;
    assert.deepEqual(chosen(), ["Wyposażenie"], "it opens on the gear");
    assert.equal(page.root.querySelector(".character-gear-pick"), null);
    assert.equal(branches(), 0, "the trees stand folded");

    await press(mainHand());
    assert.ok(page.root.querySelector(".character-gear-pick"), "a pick opens");
    await press(tabNamed(page.root, "Umiejętności"));
    assert.deepEqual(chosen(), ["Umiejętności"]);
    await openTree(page.root, "Eksploracja");
    assert.equal(branches(), 4);

    await press(tabNamed(page.root, "Wyposażenie"));
    assert.deepEqual(chosen(), ["Wyposażenie"]);
    assert.ok(
      page.root.querySelector(".character-gear-pick"),
      "the pick stays through a change of tab",
    );
    assert.equal(mainHand().getAttribute("aria-pressed"), "true");
    assert.equal(branches(), 4, "the open tree stays through a change of tab");
    await press(tabNamed(page.root, "Umiejętności"));
    assert.equal(
      buttonLabelled(page.root, "Eksploracja").getAttribute("aria-expanded"),
      "true",
    );

    // A screen built anew, as each entering builds it, starts again: on the gear, nothing chosen, trees folded.
    await inAct(() => screen.dispose());
    await mount(page, propsOf(knowingTwo()));
    assert.deepEqual(chosen(), ["Wyposażenie"]);
    assert.equal(page.root.querySelector(".character-gear-pick"), null);
    assert.equal(mainHand().getAttribute("aria-pressed"), "false");
    assert.equal(branches(), 0);
  });
});

/**
 * The game's registry of screens with the real entry of Postać and one stand-in for every other screen,
 * on the page of the case; gives `body` the registry, the element it builds in and the page's root.
 */
async function onRegistry(page, state, body) {
  const element = page.document.createElement("div");
  page.root.append(element);
  const standIn = {
    kinds: SCREEN_KINDS.filter((kind) => kind !== "character"),
    lives: "always",
    build: () => ({
      element: page.document.createElement("div"),
      drawResult() {},
      drawReading() {},
      dispose() {},
    }),
  };
  const registry = createScreenRegistry({
    element,
    entries: [standIn, createCharacterEntry({ store: recordingStore(state) })],
    first: { kind: "headquarters" },
    address: { go() {}, replace() {} },
    state: () => state,
    onPlace() {},
  });
  await inAct(() => registry.start());
  await body(registry, element);
  await inAct(() => registry.dispose());
}

// Catches a screen that is kept for the next character where the address changes from `#/postac/1` to
// `#/postac/2`, so that it stays on „Umiejętności” with the trees open, and one that is kept over a leaving.
test("each entering of the screen opens „Wyposażenie” with the trees folded: a change of the address to it, also from one character to another, and a return from another screen", async () => {
  // decision: D-446 "Under the header card stand the tabs „Wyposażenie”, with „{n} z {m} miejsc” under its name, {n} being the slots of the gear that hold something and {m} all its slots (D-461), and, from the first known tree, „Umiejętności” (D-199); each entering of the screen opens the tab „Wyposażenie”."
  await withPage(async (page) => {
    const state = createCharacter(knowingTwo(), "Ola").state;
    await onRegistry(page, state, async (registry, element) => {
      const chosen = () =>
        tabButtons(element)
          .filter((button) => tabFacts(button).chosen)
          .map((button) => tabFacts(button).name);
      const branches = () => all(element, ".character-branch-name").length;
      const name = () => text(element, ".character-screen-name");
      const go = (screen) => inAct(() => registry.show(screen, "none"));

      await go({ kind: "character", characterId: 1 });
      assert.equal(name(), "Ala");
      assert.deepEqual(chosen(), ["Wyposażenie"]);
      await press(tabNamed(element, "Umiejętności"));
      await openTree(element, "Eksploracja");
      assert.equal(branches(), 4);

      await go({ kind: "character", characterId: 2 });
      assert.equal(name(), "Ola", "the screen of the other character");
      assert.deepEqual(chosen(), ["Wyposażenie"], "from 1 to 2 opens the gear");
      assert.equal(branches(), 0, "with the trees folded");

      await press(tabNamed(element, "Umiejętności"));
      await go({ kind: "headquarters" });
      await go({ kind: "character", characterId: 2 });
      assert.deepEqual(chosen(), ["Wyposażenie"], "a return opens the gear");
    });
  });
});

// Catches the sentence of an earning loop or of an unfinished manual map run left under a heading of the
// section, in the tab below another part, in another role than `text-secondary`, standing at a character
// the map run is not of, or missing from the top of „Umiejętności”.
test("at the top of the tab „Wyposażenie” stands, right under its name and over all of its content, the sentence of an unfinished manual map run or of an earning loop, and at the top of „Umiejętności” that of the map run alone", async () => {
  // decision: D-287 "The name of a tab is the heading of the section that stands in it, and no section heading stands inside the tab, so the sentence that stands under the heading „Wyposażenie” stands at the top of the tab „Wyposażenie”, right under its name, and that of „Umiejętności” at the top of the tab „Umiejętności”."
  // decision: D-462 "At a character in an earning loop the tiles of the gear show the gear set for its next map run, with the sentence „Postać jest w pętli. Zmiana działa od następnego przejścia.” standing above them."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(knowingTwo()));
    const gearNote = () => page.root.querySelector(".character-gear-note");
    const skillsNote = () =>
      page.root.querySelector(".character-screen-skills-note");
    assert.equal(gearNote(), null, "no sentence at a character in the camp");
    assert.equal(skillsNote(), null);

    const atTop = (note, content, body) => {
      assert.equal(
        content.firstElementChild,
        note,
        "the first thing of the tab",
      );
      assert.ok(
        inOrder(page.root.querySelector(".tab-bar"), note),
        "under the bar of tabs",
      );
      assert.ok(inOrder(note, body), "over its content");
      assert.equal(computed(note, "color"), "var(--text-secondary)");
    };

    // An earning loop: the sentence of D-462 over the tiles; the map run's sentence of „Umiejętności” is not its.
    await inAct(() =>
      screen.update(propsOf(knowingTwo({ loops: { [ID]: LOOP } }))),
    );
    assert.equal(
      gearNote().textContent,
      "Postać jest w pętli. Zmiana działa od następnego przejścia.",
    );
    atTop(
      gearNote(),
      page.root.querySelector(".character-screen-gear"),
      page.root.querySelector(".character-gear-body"),
    );
    assert.equal(skillsNote(), null);

    // An unfinished manual map run of this character: its sentence in both tabs.
    const running = withTrees(alaRunningBesideOla(), ["exploration"]);
    await inAct(() => screen.update(propsOf(running)));
    assert.equal(
      gearNote().textContent,
      "Przejście na mapie Las jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.",
    );
    atTop(
      gearNote(),
      page.root.querySelector(".character-screen-gear"),
      page.root.querySelector(".character-gear-body"),
    );
    assert.equal(skillsNote().textContent, RANK_NOTE);
    atTop(
      skillsNote(),
      page.root.querySelector(".character-screen-skills"),
      page.root.querySelector(".character-trees"),
    );

    // Another character beside the map run has neither sentence.
    await inAct(() => screen.update({ ...propsOf(running), characterId: 2 }));
    assert.equal(gearNote(), null);
    assert.equal(skillsNote(), null);
  });
});

// --- the tiles of an open tree ---------------------------------------------------------------

/**
 * A state knowing the tree of gathering, with `practice` in it and `ranks` bought: at 160 practice
 * its thresholds 30, 80 and 160 give level 4 and three points, so the tier of level 6 stands unreached.
 */
const gatheringAt = (practice, ranks) =>
  withTrees(
    stateWith({ skills: { smallItemGathering: { practice, ranks } } }),
    ["smallItemGathering"],
  );

// Catches the branches drawn as one list again, a tier with no heading or the wrong level in it, a
// branch under another tier than its own, and a tier drawn twice for two branches of one level.
test("an open tree stands as tiles of its branches in tiers from the lowest, each under the heading „od poziomu {n}”", async () => {
  // decision: D-199 "The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494)."
  await withPage(async (page) => {
    await mount(page, propsOf(gatheringAt(160, {})));
    await openTree(page.root, "Zbieranie małych przedmiotów");
    assert.deepEqual(
      all(page.root, ".character-tier").map((tier) => [
        tier.querySelector("h4").textContent,
        all(tier, ".character-branch-name").map((name) => name.textContent),
      ]),
      [
        ["od poziomu 1", ["Wprawne oko"]],
        ["od poziomu 4", ["Pełna garść", "Obchód"]],
        ["od poziomu 5", ["Mocne plecy"]],
        ["od poziomu 6", ["Zwinne palce"]],
      ],
    );
    assert.equal(
      all(page.root, ".character-screen-branch").length,
      5,
      "no tile stands outside a tier",
    );
  });
});

// Catches a heading of a tier drawn as the name of a section: with a belt, in the size of a section's
// heading, in a card of its own, or left in `text-label`.
test("the heading „od poziomu {n}” of a tier is a heading of a group: in text-strong in the size of the content, with no belt and no card", async () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    await mount(page, propsOf(gatheringAt(160, {})));
    await openTree(page.root, "Zbieranie małych przedmiotów");
    const tier = page.root.querySelector(".character-tier");
    const heading = tier.querySelector("h4");
    assert.equal(computed(heading, "color"), "var(--text-strong)");
    assert.equal(declared(heading, "font-size"), "var(--font-size-body)");
    assert.equal(declared(heading, "border-left", "border"), null, "no belt");
    assert.equal(
      tier.closest(".card"),
      null,
      "no card of its own, and the tab holds none",
    );
  });
});

// Catches a tile that leaves out one of its parts or writes it of another rank: dots that count the
// bought ranks wrong, a price kept at a fully bought branch, a next value kept there, a value at a
// branch with no number, and dots a reader of the screen reads only as circles.
test("a tile gives the name, the dots of the ranks, the description, „teraz → po kupnie”, the price, „Kup” and „Cofnij”; a fully bought one its present value and no price, one with no number no value", async () => {
  // decision: D-199 "Within a tier the tiles stand side by side, as many as the area holds, and one under another in the phone layout, and a tile gives the branch's name, its ranks bought and not bought as dots, such as ●●○, its description from data, „teraz → po kupnie” at a numerical branch, its price, „Kup”, disabled also where points are insufficient, all ranks are bought or the game refuses a purchase (D-200), and „Cofnij”."
  await withPage(async (page) => {
    const { screen } = await mount(
      page,
      propsOf(gatheringAt(160, { keenEye: 1 })),
    );
    await openTree(page.root, "Zbieranie małych przedmiotów");
    const eye = () => tileOf(page.root, "Wprawne oko");
    assert.deepEqual(linesOf(eye()), [
      "Wprawne oko",
      "●○○",
      "Większa szansa zebrania przedmiotu",
      "teraz 75 % → po kupnie 80 %",
      "cena 1",
    ]);
    assert.deepEqual(
      all(eye(), "button").map((button) => button.textContent),
      ["Kup", "Cofnij"],
    );
    const buy = (name) => buttonLabelled(page.root, `Kup: ${name}`).disabled;
    assert.equal(buy("Wprawne oko"), false, "two points left buy it at 1");
    assert.equal(buy("Pełna garść"), true, "two points do not buy it at 3");
    const dots = eye().querySelector(".character-branch-dots");
    assert.equal(dots.getAttribute("role"), "img");
    assert.equal(dots.getAttribute("aria-label"), "stopnie 1 z 3");
    assert.deepEqual(linesOf(tileOf(page.root, "Obchód")), [
      "Obchód",
      "○",
      "Zbiera do 12 sztuk bez losowania przez 40 minut",
      "cena 3",
    ]);
    await inAct(() => screen.update(propsOf(gatheringAt(160, { keenEye: 3 }))));
    assert.deepEqual(linesOf(eye()), [
      "Wprawne oko",
      "●●●",
      "Większa szansa zebrania przedmiotu",
      "teraz 85 %",
    ]);
  });
});

// Catches a tier above the level drawn as a reached one, a greyed tier whose heading, the reason, is
// greyed too, words of what a further level opens that cannot be read, „Kup” active there although
// the points are enough, and a tier still greyed once the level reaches it.
test("a tier the level does not reach is greyed with its heading as the reason, its description, value and price still in text-secondary and its „Kup” inactive, until the level reaches it", async () => {
  // decision: D-199 "The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494)."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(gatheringAt(160, {})));
    await openTree(page.root, "Zbieranie małych przedmiotów");
    const rolesOf = (name) => {
      const tile = tileOf(page.root, name);
      const heading = tile.closest(".character-tier").querySelector("h4");
      return [
        heading,
        ...all(tile, ".character-branch-name, .character-branch-dots, p"),
      ].map((element) => computed(element, "color"));
    };
    assert.deepEqual(rolesOf("Zwinne palce"), [
      "var(--text-secondary)",
      "var(--text-disabled)",
      "var(--text-disabled)",
      "var(--text-secondary)",
      "var(--text-secondary)",
      "var(--text-secondary)",
    ]);
    const reached = [
      "var(--text-strong)",
      "var(--text-strong)",
      "var(--text)",
      "var(--text-secondary)",
      "var(--text)",
      "var(--text-secondary)",
    ];
    assert.deepEqual(rolesOf("Wprawne oko"), reached);
    const nimble = () => buttonLabelled(page.root, "Kup: Zwinne palce");
    assert.equal(nimble().disabled, true, "three points, but level 4 of 6");
    // 450 practice reaches five thresholds: level 6.
    await inAct(() => screen.update(propsOf(gatheringAt(450, {}))));
    assert.deepEqual(rolesOf("Zwinne palce"), reached);
    assert.equal(nimble().disabled, false);
  });
});

// Catches a header picture or a figure among the slots drawn from another archetype, the mage's, for a craftsman.
test("a craftsman stands as the craftsman in the header card and among the slots", async () => {
  // decision: D-445 "In the tab „Wyposażenie” of the screen Postać (D-446), in the middle of the tiles of the slots of the gear (D-461), stands the figure of the character: the same picture as that character in the picture band of Siedziba (D-389)"
  // decision: D-550 "Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files."
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    await mount(page, propsOf(stateWith({ archetypeId: "craftsman" })));
    await settle();
    const craftsman = [
      "craftsman-body.png",
      "craftsman-start-head.png",
      "craftsman-start-legs.png",
      "craftsman-start-torso.png",
    ];
    assert.deepEqual(
      drawnOn(headerCanvas(page.root)),
      craftsman,
      "the header card",
    );
    assert.deepEqual(
      drawnOn(slotsCanvas(page.root)),
      craftsman,
      "among the slots",
    );
  });
});

// Catches a figure or a header picture that keeps the starting clothes, that keeps a thing the player took
// off until the screen is entered again, that wears the gear of the manual map run in place of the tiles',
// and a worn place left out of the figures.
test("the figure among the slots and the picture in the header card wear what the tiles of the gear show, at once after a put on or a take off, also in a manual map run whose worn thing broke", async () => {
  // decision: D-540 "Outside the scene the figure wears what the tiles of its gear show"
  // decision: D-550 "Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files."
  // decision: D-445 "The figure wears what the character has on its gear, as in the scene (D-540), and changes at once when the player puts an item on or takes it off."
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  await withPage(async (page) => {
    const drawnOn = drawnPictures(page.window);
    const bare = stateWith();
    const wearing = (gear) =>
      stateWith({ gear: { ...bare.team.characters[0].gear, ...gear } });
    const { screen } = await mount(page, propsOf(bare));
    await settle();
    const bothWear = (files, message) => {
      for (const canvas of [slotsCanvas, headerCanvas])
        assert.deepEqual(drawnOn(canvas(page.root)), files, message);
    };
    const show = (state) => inAct(() => screen.update(propsOf(state)));
    for (const [slot, item, files] of [
      [
        "head",
        "fiberCap",
        [
          "mage-body.png",
          "mage-fiber-cap.png",
          "mage-start-legs.png",
          "mage-start-torso.png",
        ],
      ],
      [
        "torso",
        "furTunic",
        [
          "mage-body.png",
          "mage-fur-tunic.png",
          "mage-start-head.png",
          "mage-start-legs.png",
        ],
      ],
      [
        "legs",
        "fiberLeggings",
        [
          "mage-body.png",
          "mage-fiber-leggings.png",
          "mage-start-head.png",
          "mage-start-torso.png",
        ],
      ],
      ["secondHand", "hideShield", [...STARTING_MAGE, "mage-hide-shield.png"]],
      ["back", "hideCarrier", [...STARTING_MAGE, "mage-hide-carrier.png"]],
    ]) {
      await show(wearing({ [slot]: item }));
      bothWear([...files].sort(), `${item} put on`);
      await show(bare);
      bothWear(STARTING_MAGE, `${item} taken off`);
    }
    const worn = wearing({ head: "fiberCap" });
    const started = send(worn, { mapId: "forest", characterId: ID }, 1).state;
    const broken = {
      ...started,
      run: {
        ...started.run,
        character: {
          ...started.run.character,
          gear: { ...started.run.character.gear, head: null },
        },
      },
    };
    await show(broken);
    bothWear(
      [
        "mage-body.png",
        "mage-fiber-cap.png",
        "mage-start-legs.png",
        "mage-start-torso.png",
      ],
      "the cap the tile still shows",
    );
  });
});
