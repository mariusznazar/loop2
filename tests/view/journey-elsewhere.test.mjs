// What the screens away from the screen of a journey say of it (D-1472, D-505, D-287): the card in
// Siedziba, the screen Postać with its two tabs, and the tile of the card „Wyślij na wyprawę”, on
// jsdom through tests/view/page-document.mjs (D-264).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { statusLine } from "../../dist/browser/view/character-status.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";
import { tileLine } from "../../dist/browser/view/send-lines.js";
import {
  atCamp,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const TRAVELLER = 1;
const OTHER = 2;

/** The game where „Ala” (1) is on a journey and „Ola” (2) stays at the camp. */
const onJourney = () => setOff(atCamp(tripProgram({})));

/** The same with „Ola” on a manual map run of Las beside the journey. */
const besideMapRun = () =>
  send(onJourney(), { mapId: "forest", characterId: OTHER }, T).state;

/** The journey in game minute 12 on the fifth tile east of the camp, which the seed 7 makes a dead zone. */
const inDeadZone = (state) =>
  withJourney(state, {
    seed: 7,
    world: { ...state.journey.world, seed: 7 },
    minute: 12,
    character: { ...state.journey.character, at: { q: 5, r: 0 } },
  });

const died = (state) =>
  withJourney(inDeadZone(state), {
    minute: 14,
    death: { minute: 13, cause: "cold" },
  });

const returned = (state) =>
  withJourney(inDeadZone(state), {
    minute: 20,
    completion: { minute: 20 },
  });

const tileText = (state) =>
  tileLine(state, TRAVELLER, T)
    .map(({ text }) => text)
    .join("");

// Catches a journey told as the map run of another character, a land that does not follow the tile, a
// minute that is not the one of the end, and an ending that is missing or swapped.
test("the line of the character of a journey names the land, the minute and how the journey ended, beside another's map run too", () => {
  // decision: D-1472 "The line that says what a character does (D-447) names, for a character on a journey, the land it is in and the minute of the journey."
  const state = besideMapRun();
  assert.equal(
    statusLine(inDeadZone(state), TRAVELLER),
    "Podróż: Martwa strefa · minuta 12",
  );
  assert.equal(
    statusLine(died(state), TRAVELLER),
    "Podróż: Martwa strefa · minuta 13 · postać zginęła",
  );
  assert.equal(
    statusLine(returned(state), TRAVELLER),
    "Podróż: Martwa strefa · minuta 20 · postać wróciła",
  );
  assert.equal(statusLine(state, OTHER), "Przejście: Las · minuta 0");
});

// Catches a tile that tells the traveller of another's map run, or drops the land or an ending.
test("the tile of the character of a journey is dimmed and names the land and the end of the journey", () => {
  // decision: D-505 "A character on a journey takes no pick either, and its line holds „Podróż: {kraina}”, followed by „ · postać zginęła” or „ · postać wróciła” once the journey has ended."
  const state = besideMapRun();
  assert.match(
    tileText(inDeadZone(state)),
    /^Podróż: Martwa strefa · wskrzeszenia /,
  );
  assert.match(
    tileText(died(state)),
    /^Podróż: Martwa strefa · postać zginęła · wskrzeszenia /,
  );
  assert.match(
    tileText(returned(state)),
    /^Podróż: Martwa strefa · postać wróciła · wskrzeszenia /,
  );
  assert.deepEqual(
    tileLine(inDeadZone(state), TRAVELLER, T).map(({ role }) => role),
    ["text-disabled"],
  );
});

const cardOf = (root, name) =>
  [...root.querySelectorAll("li.team-member")].find(
    (card) => card.querySelector(".team-member-name").textContent === name,
  );

// Catches a card that leads to the screen of a map run or to the catalogue of maps, one with no frame
// of a character away, and a screen that keeps an old line because it saw nothing change.
test("the card of the character of a journey leads to the journey, is framed as away and follows its line", async () => {
  await withPage(async ({ root }) => {
    const state = onJourney();
    let screen = null;
    await inAct(() => {
      screen = createHeadquarters({
        controls: {},
        props: { state, nowMs: T },
      });
      root.append(screen.element);
    });
    const card = cardOf(root, "Ala");
    assert.equal(
      card.querySelector(".team-member-state").textContent,
      "Podróż: Las · minuta 0",
    );
    assert.deepEqual(
      [...card.querySelectorAll(".team-member-foot a")].map((link) => [
        link.textContent,
        link.getAttribute("href"),
      ]),
      [["Podejrzyj podróż", "#/postac/1/podroz"]],
    );
    assert.equal(card.classList.contains("active"), true);
    await inAct(() => screen.update({ state: inDeadZone(state), nowMs: T }));
    assert.equal(
      cardOf(root, "Ala").querySelector(".team-member-state").textContent,
      "Podróż: Martwa strefa · minuta 12",
    );
    await inAct(() => screen.dispose());
  });
});

/** The screen Postać of the character `characterId`, as text, with whether each of its gear tiles is disabled. */
async function characterScreenOf(state, characterId) {
  let found;
  await withPage(async ({ root }) => {
    let screen = null;
    await inAct(() => {
      screen = createCharacterScreen({
        onBuy: () => {},
        onStop: () => {},
        props: { state, nowMs: T, characterId },
      });
      root.append(screen.element);
    });
    const textOf = (selector) =>
      [...root.querySelectorAll(selector)].map((each) => each.textContent);
    found = {
      line: textOf(".character-screen-state"),
      gear: textOf(".character-gear-note"),
      skills: textOf(".character-screen-skills-note"),
      tiles: [
        ...new Set(
          [...root.querySelectorAll(".character-gear-body .button.tile")].map(
            (tile) => tile.disabled,
          ),
        ),
      ],
      maps: textOf(".character-header-act a"),
    };
    await inAct(() => screen.dispose());
  });
  return found;
}

// Catches a screen Postać that lets the gear of a traveller be chosen, says nothing of the journey in
// a tab, keeps the sentence of the tab „Umiejętności” once the journey has ended, or speaks of another's map run.
test("the screen Postać of the character of a journey holds its gear and says so in both tabs, and the tab „Umiejętności” says its sentence only while the journey goes on", async () => {
  // decision: D-287 "While the game state holds a journey, one that has ended included, the screen Postać of its character says „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” in the tab „Wyposażenie”. In the tab „Umiejętności” it says, while that journey goes on, „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.”"
  const state = besideMapRun();
  for (const [shown, line, skills] of [
    [
      inDeadZone(state),
      "Podróż: Martwa strefa · minuta 12",
      [
        "Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.",
      ],
    ],
    [died(state), "Podróż: Martwa strefa · minuta 13 · postać zginęła", []],
  ])
    assert.deepEqual(await characterScreenOf(shown, TRAVELLER), {
      line: [line],
      gear: [
        "Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.",
      ],
      skills,
      tiles: [true],
      maps: [],
    });
});

// Catches the journey holding the gear of a character that stays at the camp.
test("another character keeps its gear open and hears nothing of the journey", async () => {
  const found = await characterScreenOf(onJourney(), OTHER);
  assert.deepEqual(
    { gear: found.gear, skills: found.skills, tiles: found.tiles },
    { gear: [], skills: [], tiles: [false] },
  );
});
