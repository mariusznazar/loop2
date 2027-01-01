// The line of the journey records on a character's card on Siedziba (D-447): which cards carry it, what
// it says, where it stands in the card and how it is set. On jsdom through tests/view/page-document.mjs
// (D-264); the wrapping and the size on a real page are the browser check's (D-88, D-396).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";
import { journeyRecordsLine } from "../../dist/browser/view/team-lines.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;

/** Ala (1), Ola (2) and Ela (3), in the order they were created, from the new game. */
function teamOf(count = 3) {
  let state = withEdgeSolved(newGame());
  for (const name of ["Ala", "Ola", "Ela"].slice(0, count))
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

const LOOP = {
  runNumber: 3,
  completed: 2,
  inARow: 0,
  loopRecord: 0,
  run: { mapId: "forest", minute: 212 },
};

const propsOf = (state, nowMs = NOW) => ({ state, nowMs });

/** Builds the screen in the page's body, as the page does; returns what the screen updates. */
async function mount({ root }, props) {
  let screen = null;
  await inAct(() => {
    screen = createHeadquarters({
      controls: {
        create: () => {},
        stop: () => {},
        closeReport: () => {},
        takePractice: () => {},
      },
      props,
    });
    root.append(screen.element);
  });
  return screen;
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const text = (root, selector) => root.querySelector(selector)?.textContent;
const rowOf = (root, name) =>
  all(root, ".team-member").find(
    (row) => text(row, ".team-member-name") === name,
  );
const recordsOf = (card) => card.querySelector(".team-member-records");
const buttonNamedIn = (card, name) =>
  all(card, "button").find((button) => button.textContent === name);
/** Whether `second` follows `first` in the document. */
const inOrder = (first, second) =>
  (first.compareDocumentPosition(second) & 4) !== 0;
/**
 * The last value the plain rules of the stylesheet declare for `element` for `property`, as jsdom
 * reports it; blocks of `@media` are left out, as jsdom leaves them out.
 */
function lastDeclared(document, element, property) {
  let last = null;
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const value = rule.style.getPropertyValue(property);
    if (value !== "") last = value;
  }
  return last;
}

// Catches a card that shows the records before any journey: a character that has not been farther than
// the camp must carry no line, or every new card would say two zeros (D-447).
test("the line of the journey records is absent while „Najdalej” is 0, the second number included", () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  const state = teamOf(1);
  const [character] = state.team.characters;
  assert.equal(journeyRecordsLine(character), null);
  assert.equal(
    journeyRecordsLine({ ...character, farthest: 0, farthestReturn: 0 }),
    null,
  );
});

// Catches a line that names the record of a return as the record of the journey, or drops one of the two
// numbers, which the player reads as the two records of the journey together (D-447).
test("the line names both records once „Najdalej” is above 0: the first declined as tiles, the second standing alone", () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  const character = teamOf(1).team.characters[0];
  assert.equal(
    journeyRecordsLine({ ...character, farthest: 31, farthestReturn: 18 }),
    "Podróże: najdalej 31 kafelków, z powrotem 18",
  );
});

// Catches a second number that goes missing when the character has not come back yet: the zero stands
// as a number, so the two records keep one shape in every card that shows them (D-447).
test("the second number stands as 0 where the character has not yet come back", () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  const character = teamOf(1).team.characters[0];
  assert.equal(
    journeyRecordsLine({ ...character, farthest: 14, farthestReturn: 0 }),
    "Podróże: najdalej 14 kafelków, z powrotem 0",
  );
});

// Catches a count that takes the wrong form of „kafelek” at 1, 2, 5 and 22, the forms the journey screen
// uses for the same tiles (journey-words.ts, D-447).
test("the first count takes the form of „kafelek” the journey screen gives it at 1, 2, 5 and 22", () => {
  const character = teamOf(1).team.characters[0];
  const forms = [
    [1, "najdalej 1 kafelek"],
    [2, "najdalej 2 kafelki"],
    [5, "najdalej 5 kafelków"],
    [22, "najdalej 22 kafelki"],
  ];
  for (const [farthest, words] of forms) {
    assert.equal(
      journeyRecordsLine({ ...character, farthest, farthestReturn: 0 }),
      `Podróże: ${words}, z powrotem 0`,
    );
  }
});

// Catches a card that gives the line to a character whose records stand at zero while another character
// has been out, and a card that shows nothing of a character that has been farther than the camp (D-447).
test("the card of a character that has been farther than the camp carries the line, and the card of one that has not carries none", async () => {
  // decision: D-1531 "The player sees both at the character in Siedziba and where it is sent on a journey."
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  await withPage(async (page) => {
    const state = withCharacter(teamOf(2), 1, {
      farthest: 31,
      farthestReturn: 18,
    });
    await mount(page, propsOf(state));
    assert.equal(
      text(rowOf(page.root, "Ala"), ".team-member-records"),
      "Podróże: najdalej 31 kafelków, z powrotem 18",
    );
    assert.equal(recordsOf(rowOf(page.root, "Ola")), null);
  });
});

// Catches a line that stands above what the character does now, or below the report and the foot; the
// line sits under everything the card says of the current state, „Zatrzymaj” included (D-447).
test("the line stands under the state and „Zatrzymaj” of a character in an earning loop, and above the foot of the card", async () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  await withPage(async (page) => {
    const state = withCharacter(teamOf(2), 2, {
      farthest: 31,
      farthestReturn: 18,
    });
    await mount(page, propsOf({ ...state, loops: { 2: LOOP } }));
    const card = rowOf(page.root, "Ola");
    const stopButton = buttonNamedIn(card, "Zatrzymaj");
    const records = recordsOf(card);
    assert.ok(stopButton, "the looping character keeps „Zatrzymaj”");
    assert.ok(records, "the card of the looping character holds the line");
    assert.ok(inOrder(card.querySelector(".team-member-loop"), records));
    assert.ok(inOrder(stopButton, records));
    assert.equal(card.querySelector(".team-member-foot"), null);
  });
});

// Catches a line that stands under the report of a character at the camp, or above its state line; at the
// camp the line sits between „W obozie” and the foot with its button (D-447).
test("at the camp the line stands between the state line and the foot of the card", async () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  await withPage(async (page) => {
    const state = withCharacter(teamOf(1), 1, {
      farthest: 31,
      farthestReturn: 18,
    });
    await mount(page, propsOf(state));
    const card = rowOf(page.root, "Ala");
    const status = card.querySelector(".team-member-state");
    const records = recordsOf(card);
    const foot = card.querySelector(".team-member-foot");
    assert.ok(records, "the card at the camp holds the line");
    assert.ok(inOrder(status, records));
    assert.ok(inOrder(records, foot));
  });
});

// Catches a line set in the size or colour of the body text, or one that does not wrap inside the card
// in the phone layout: the line is a detail in `text-secondary`, and it never crosses its frame (D-447,
// D-396, styleguide rule "Nothing scrolls to the side in the phone layout").
test("the line is set in text-secondary at the size of a detail and wraps inside the card", async () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  await withPage(async (page) => {
    const style = page.document.createElement("style");
    style.textContent = gameStylesheetText();
    page.document.head.append(style);
    const state = withCharacter(teamOf(1), 1, {
      farthest: 31,
      farthestReturn: 18,
    });
    await mount(page, propsOf(state));
    const records = recordsOf(rowOf(page.root, "Ala"));
    assert.equal(
      lastDeclared(page.document, records, "color"),
      "var(--text-secondary)",
    );
    assert.equal(
      lastDeclared(page.document, records, "font-size"),
      "var(--font-size-detail)",
    );
    assert.equal(
      lastDeclared(page.document, records, "overflow-wrap"),
      "anywhere",
    );
  });
});

// Catches a line that a screen update leaves at its old value: the records belong to the character's
// state, so a change of them is drawn at the next update, and a card without records holds no line.
test("a change of the records is drawn at the next update", async () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  await withPage(async (page) => {
    const state = teamOf(1);
    const screen = await mount(page, propsOf(state));
    assert.equal(recordsOf(rowOf(page.root, "Ala")), null);
    await inAct(() =>
      screen.update(
        propsOf(
          withCharacter(state, 1, { farthest: 5, farthestReturn: 2 }),
          NOW + MINUTE,
        ),
      ),
    );
    assert.equal(
      text(rowOf(page.root, "Ala"), ".team-member-records"),
      "Podróże: najdalej 5 kafelków, z powrotem 2",
    );
  });
});

// Catches a screen Postać that gives the records of journeys, which stand on the card of Siedziba alone.
test("the screen Postać of a character with records gives neither of them", async () => {
  // decision: D-447 "Once „Najdalej” exceeds 0, the card on Siedziba gives both journey records in one line, and Postać neither."
  await withPage(async ({ root }) => {
    const state = withCharacter(teamOf(1), 1, {
      farthest: 31,
      farthestReturn: 18,
    });
    let screen = null;
    await inAct(() => {
      screen = createCharacterScreen({
        onBuy: () => {},
        onStop: () => {},
        onTakeBack: () => {},
        props: { ...propsOf(state), characterId: 1 },
      });
      root.append(screen.element);
    });
    assert.match(root.textContent, /Ala/u, "precondition: the screen stands");
    assert.doesNotMatch(
      root.textContent,
      /najdalej|z powrotem|Podróże|31|18/iu,
    );
    await inAct(() => screen.dispose());
  });
});
