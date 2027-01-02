// The page of a journey, `#/mapy/podroz` (D-281, D-1470, D-1471), in the game view as the page builds
// it, on jsdom through tests/view/page-document.mjs (D-264). The strip that leads to it stands in
// journey-strip.test.mjs. How the page looks is not proven here.
import { assert, inAct, press } from "./page-document.mjs";
import {
  byClass,
  fakeAddress,
  heldClient,
  listLabelled,
  onPage,
  pageDocument,
  pickOn,
  tileLineOf,
  tileOf,
} from "./page-setup.mjs";
import { test } from "node:test";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { LANDS } from "../../dist/browser/sim/data/lands.js";
import { send } from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { atCamp, setOff, T, tripProgram } from "../sim/journey-fixture.mjs";

/** The game of `atCamp` with the journeys open: „Las — głębiej” is solved (D-1471). */
const open = (program = tripProgram({}), chest = {}) => ({
  ...atCamp(program, chest),
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
});

/** Runs `body` on the game `state` opened at the address `hash`, and takes the game down. */
async function onGame(hash, state, body) {
  await onPage(async () => {
    const address = fakeAddress(hash);
    const view = await inAct(() =>
      createGameView({
        client: heldClient().client,
        accountId: "1",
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
    await body({ root: view.element, address });
    await inAct(() => view.dispose());
  });
}

/** Runs `body` on the page of a journey of the game `state`. */
async function onJourneyPage(state, body) {
  await onGame("#/mapy/podroz", state, async (game) => {
    const [screen] = byClass(game.root, "journey-page-screen");
    assert.ok(screen, "the page of a journey stands");
    await body({ screen, ...game });
  });
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const text = (root, selector) => root.querySelector(selector)?.textContent;
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);

/** The card „Wyślij w podróż”. */
function cardOf(screen) {
  const card = screen.querySelector(".journey-card");
  assert.ok(card, "the card stands");
  return card;
}
const mainOf = (screen) => cardOf(screen).querySelector(".button.main");
const barOf = (root) => root.querySelector(".maps-phone-bar");
const barButtonOf = (root) => barOf(root)?.querySelector("button");
/** The text and whether it is off, of the button of the card and of the bar. */
const buttons = ({ screen, root }) =>
  [mainOf(screen), barButtonOf(root)].map((button) => [
    button?.textContent,
    button?.disabled,
  ]);

// Catches a page that lacks its way back, its title, its picture or a land's line, and a temperature
// written into the view that the data of the land does not give.
test("the page holds „← Mapy”, the picture of the three lands with the title and the three lands", async () => {
  // decision: D-281 "`#/mapy/podroz` names the page of a journey, and `#/postac/{n}/podroz` the screen of the journey of the character of the number {n}."
  await onJourneyPage(open(), ({ screen }) => {
    const back = screen.querySelector(".maps-back");
    assert.deepEqual(
      [back?.textContent, back?.getAttribute("href")],
      ["← Mapy", "#/mapy"],
    );
    assert.equal(text(screen, "h2"), "Podróż");
    assert.equal(
      text(screen, ".map-page-region"),
      "Świat bez końca, za każdym razem nowy",
    );
    assert.equal(all(screen, ".journey-land-picture").length, 3);
    assert.equal(text(screen, ".journey-page-lands h3"), "Krainy");
    assert.deepEqual(texts(screen, ".journey-page-lands li > p:first-child"), [
      "Las — 0 do −9 °C, patyki i jedzenie",
      "Pustkowie — −13 do −22 °C, prawie nic",
      "Martwa strefa — 37 °C, magia nie działa",
    ]);
  });
});

// Catches a card that lacks the tiles, the list „Program” or what goes in, and one that keeps what the
// card of a map holds besides.
test("the card holds the tiles, the list „Program” and what goes in, and no judging, loop, practice or warning", async () => {
  // decision: D-1470 "The card holds no judging of a program, no earning loop, no line of the practice and no list of the rules the character will not carry out."
  // decision: D-1471 "The character may take along all that its backpack holds, and the trip plan works as on a game map."
  const program = tripProgram({ take: [{ item: "stick", count: 3 }] });
  await onJourneyPage(open(program, { stick: 5 }), (page) => {
    const card = cardOf(page.screen);
    assert.equal(text(card, "h3"), "Wyślij w podróż");
    assert.deepEqual(texts(card, ".pick-cell-name"), ["Ala", "Ola"]);
    assert.ok(listLabelled(card, "Program: Ala"), "the list stands");
    assert.equal(text(card, ".send-card-enters"), "Wejdzie: patyk 3");
    assert.deepEqual(buttons(page), [
      ["Wyrusz jako Ala →", false],
      ["Wyrusz →", false],
    ]);
    assert.equal(
      card.querySelector(
        ".send-card-foot, .send-card-loop, .send-card-unusable, .trip-warning",
      ),
      null,
    );
    assert.deepEqual(
      texts(card, "button").filter((label) => /Oceń|pętl/.test(label)),
      [],
    );
  });
});

// Catches a pick of the list that never reaches the state.
test("a program picked in the list becomes the character's", async () => {
  // decision: D-1470 "Once the journeys are open (D-1471), the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż”, and while there is a journey, to its screen."
  const state = createProgram(open()).state;
  await onJourneyPage(state, async ({ screen }) => {
    const list = () => listLabelled(cardOf(screen), "Program: Ala");
    const other = [...list().options].find((o) => o.value !== list().value);
    assert.ok(other, "precondition: a second program is listed");
    const { value } = other;
    await inAct(() => pickOn(list(), value));
    assert.equal(list().value, value);
  });
});

// Catches a button that sets off with a set the chest cannot give, and a card that says nothing of it.
test("with „Czekaj na komplet” and things missing the buttons are off and say what is missing", async () => {
  // decision: D-1471 "The character may take along all that its backpack holds, and the trip plan works as on a game map."
  const program = tripProgram({
    take: [{ item: "stick", count: 6 }],
    waitForAll: true,
  });
  await onJourneyPage(open(program, { stick: 2 }), (page) => {
    const card = cardOf(page.screen);
    assert.equal(
      text(card, ".send-card-missing"),
      "Brakuje do kompletu: patyk 4.",
    );
    assert.equal(card.querySelector(".send-card-enters"), null);
    assert.equal(
      mainOf(page.screen).getAttribute("aria-describedby"),
      card.querySelector(".send-card-missing").id,
    );
    assert.deepEqual(buttons(page), [
      ["Wyrusz jako Ala →", true],
      ["Wyrusz →", true],
    ]);
    assert.equal(
      text(page.root, ".maps-phone-bar-missing"),
      "Brakuje do kompletu: patyk 4.",
    );
  });
});

// Catches a button that starts no journey, starts it for another character than the picked one, or
// leaves the player on the page.
test("„Wyrusz” of the card and of the bar sets the picked character off and shows its journey", async () => {
  // decision: D-281 "`#/mapy/podroz` names the page of a journey, and `#/postac/{n}/podroz` the screen of the journey of the character of the number {n}."
  await onJourneyPage(open(), async ({ screen, address }) => {
    await press(mainOf(screen));
    assert.equal(address.hash(), "#/postac/1/podroz");
  });
  await onJourneyPage(open(), async ({ screen, root, address }) => {
    await press(tileOf(cardOf(screen), "Ola"));
    assert.equal(text(root, ".maps-phone-bar-name"), "Ola");
    await press(barButtonOf(root));
    assert.equal(address.hash(), "#/postac/2/podroz");
  });
});

// Catches a second journey offered while one stands, and a reason with no way back to it.
test("while a journey stands the button is off over a sentence that leads back to it", async () => {
  // decision: D-1470 "Once the journeys are open (D-1471), the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż”, and while there is a journey, to its screen."
  await onJourneyPage(setOff(open()), (page) => {
    const card = cardOf(page.screen);
    assert.deepEqual(buttons(page), [
      ["Wyrusz jako Ola →", true],
      ["Wyrusz →", true],
    ]);
    assert.equal(
      text(card, ".send-card-run-note"),
      "Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.",
    );
    const link = card.querySelector(".send-card-run-note a");
    assert.deepEqual(
      [link?.textContent, link?.getAttribute("href")],
      ["Wróć do niej i ją zakończ, żeby wysłać postać.", "#/postac/1/podroz"],
    );
    assert.equal(
      tileLineOf(card, "Ala").textContent,
      "Podróż: Las · wskrzeszenia 3 z 3",
    );
  });
});

// Catches a map run that blocks the journey of another character, and a card with none to pick that
// still names one.
test("a map run blocks no journey, and with no one to pick the buttons read „Wyrusz →”, off", async () => {
  // decision: D-1471 "A character can go on a journey once the map „Las — głębiej” is solved"
  const running = send(open(), { mapId: "forest", characterId: 2 }, T).state;
  await onJourneyPage(running, (page) => {
    assert.deepEqual(buttons(page), [
      ["Wyrusz jako Ala →", false],
      ["Wyrusz →", false],
    ]);
  });
  await onJourneyPage(setOff(running), (page) => {
    assert.deepEqual(buttons(page), [
      ["Wyrusz →", true],
      ["Wyrusz →", true],
    ]);
  });
});

const switchButtons = (root) => all(root, ".maps-who button");
const pickInSwitch = (root, name) =>
  press(switchButtons(root).find((button) => button.textContent === name));
const pickedInSwitch = (root) =>
  switchButtons(root)
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
const pickedInCard = (root) =>
  texts(root, '.journey-card .pick-tile[aria-pressed="true"] .pick-cell-name');
const follow = (address, hash) => inAct(() => address.follow(hash));

// Catches a page that ignores the switch of Mapy, a pick on the page that is not taken while the switch holds a
// character, and one that changes the switch or outlives the page.
test("the card ticks the character picked in the switch of Mapy, and a pick made on the page lasts until the player leaves it", async () => {
  // decision: D-1015 "The card „Wyślij w podróż” of the page of a journey (D-1470) picks the same way."
  await onGame("#/mapy", open(), async ({ root, address }) => {
    await pickInSwitch(root, "Ola");
    await follow(address, "#/mapy/podroz");
    assert.deepEqual(pickedInCard(root), ["Ola"]);
    await press(tileOf(root.querySelector(".journey-card"), "Ala"));
    assert.deepEqual(pickedInCard(root), ["Ala"]);
    await follow(address, "#/mapy");
    assert.deepEqual(pickedInSwitch(root), ["Ola"]);
    await follow(address, "#/mapy/podroz");
    assert.deepEqual(pickedInCard(root), ["Ola"]);
  });
});

// Catches a pick of the switch that outlives the screen Mapy.
test("after the player leaves Mapy and its pages, the switch and the card of a journey hold no character", async () => {
  // decision: D-325 "The same holds under `#/mapy/podroz`."
  // decision: D-325 "The screen opens with „Cała drużyna” picked, and the pick lives while the screen Mapy stands, under either address."
  await onGame("#/mapy", open(), async ({ root, address }) => {
    await pickInSwitch(root, "Ola");
    await follow(address, "#/");
    await follow(address, "#/mapy/podroz");
    assert.deepEqual(pickedInCard(root), ["Ala"]);
    await follow(address, "#/mapy");
    assert.deepEqual(pickedInSwitch(root), ["Cała drużyna"]);
  });
});

/** `state` with the records of the characters named, `[farthest, farthestReturn]` each, by name. */
const withRecords = (state, records) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) =>
      records[character.name] === undefined
        ? character
        : {
            ...character,
            farthest: records[character.name][0],
            farthestReturn: records[character.name][1],
          },
    ),
  },
});

/** The section „{imię} w podróży”, or null where the page has none. */
const ownSection = (screen) => screen.querySelector(".journey-page-own");

// Catches a page that lacks the section of the picked character, its two records, or the sentence on what gives
// practice, and one that says a record of 0 as nothing.
test("the page says both records of the character picked in the card, and beyond what distance practice comes", async () => {
  // decision: D-1531 "The player sees both at the character in Siedziba and where it is sent on a journey."
  // decision: D-1470 "The page of a journey says, in a section of its own above the lands, both records of the character picked in the card and beyond which distance from the camp what it does earns practice (D-1530)."
  const state = withRecords(open(), { Ala: [31, 18], Ola: [5, 2] });
  await onJourneyPage(state, ({ screen }) => {
    const section = ownSection(screen);
    assert.ok(section, "the section stands");
    assert.equal(text(section, "h3"), "Ala w podróży");
    assert.deepEqual(texts(section, ".map-page-label"), [
      "najdalej",
      "najdalej z powrotem",
    ]);
    assert.deepEqual(texts(section, ".map-page-value"), [
      "31 kafelków od obozu",
      "18 kafelków od obozu",
    ]);
    assert.equal(
      text(section, ".journey-page-own-sentence"),
      "Wprawę daje tylko to, co Ala zrobi dalej niż 18 kafelków od obozu, jeśli wróci.",
    );
    assert.ok(
      section.compareDocumentPosition(
        screen.querySelector(".journey-page-lands"),
      ) & section.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING,
      "the section stands above „Krainy”",
    );
  });
});

// Catches a sentence that says of a distance 0 as a distance, and a section that drops a record at 0.
test("a record of 0 stands as 0 and the sentence says what gives practice beyond the camp", async () => {
  // decision: D-1470 "The page of a journey says, in a section of its own above the lands, both records of the character picked in the card and beyond which distance from the camp what it does earns practice (D-1530)."
  await onJourneyPage(withRecords(open(), { Ala: [0, 0] }), ({ screen }) => {
    const section = ownSection(screen);
    assert.deepEqual(texts(section, ".map-page-value"), [
      "0 kafelków od obozu",
      "0 kafelków od obozu",
    ]);
    assert.equal(
      text(section, ".journey-page-own-sentence"),
      "Wprawę daje wszystko, co Ala zrobi poza obozem, jeśli wróci.",
    );
  });
});

// Catches a section that stays with one picked character, or one that shows the records of the first character
// when the card picks another.
test("the section follows the character picked in the card", async () => {
  // decision: D-1470 "The page of a journey says, in a section of its own above the lands, both records of the character picked in the card and beyond which distance from the camp what it does earns practice (D-1530)."
  const state = withRecords(open(), { Ala: [31, 18], Ola: [5, 2] });
  await onJourneyPage(state, async ({ screen }) => {
    assert.equal(text(ownSection(screen), "h3"), "Ala w podróży");
    await press(tileOf(cardOf(screen), "Ola"));
    assert.equal(text(ownSection(screen), "h3"), "Ola w podróży");
    assert.deepEqual(texts(ownSection(screen), ".map-page-value"), [
      "5 kafelków od obozu",
      "2 kafelki od obozu",
    ]);
  });
});

// Catches a section that stands with no character picked in the card, where the page has none to say.
test("with no character picked in the card no section stands", async () => {
  // decision: D-1470 "The page of a journey says, in a section of its own above the lands, both records of the character picked in the card and beyond which distance from the camp what it does earns practice (D-1530)."
  const away = setOff(open());
  const alone = {
    ...away,
    team: { ...away.team, characters: [away.team.characters[0]] },
  };
  await onJourneyPage(alone, ({ screen }) => {
    assert.ok(cardOf(screen), "the card stands");
    assert.equal(ownSection(screen), null);
  });
});

// Catches a land whose line does not name who attacks there from the nearest on, a land with nobody that
// still has a line, and a page without the sentence on the distance.
test("each land says who attacks in it and from how far, and below the list the page says what the distance does", async () => {
  // decision: D-1470 "Under each land the page says who attacks there and from what distance, and under the list that the farther from the camp, the stronger the opponents are and the more often they attack."
  const linesOf = (screen) =>
    all(screen, ".journey-page-lands li").map(
      (item) => item.querySelector(".journey-page-opponents")?.textContent,
    );
  await onJourneyPage(open(), ({ screen }) => {
    assert.deepEqual(linesOf(screen), [
      "napada lis, od 10 kafelków wilk, od 25 kafelków niedźwiedź",
      "napada wilk, od 20 kafelków niedźwiedź",
      "napada wilk",
    ]);
    assert.equal(
      text(screen, ".journey-page-lands ul + p"),
      "Im dalej od obozu, tym przeciwnicy są silniejsi i napadają częściej.",
    );
  });
  const { forest, wasteland } = LANDS;
  const [held, emptied] = [forest.attackers, wasteland.attackers];
  const attacker = (id, fromTile) => ({
    id,
    fromTile,
    chancePerMinute: 0.01,
    cooldownMinutes: 120,
  });
  forest.attackers = [
    attacker("bear", 21),
    attacker("wolf", 1),
    attacker("fox", 21),
  ];
  wasteland.attackers = [];
  try {
    await onJourneyPage(open(), ({ screen }) => {
      assert.deepEqual(linesOf(screen), [
        "napada od 1 kafelka wilk, od 21 kafelków niedźwiedź, od 21 kafelków lis",
        undefined,
        "napada wilk",
      ]);
    });
  } finally {
    forest.attackers = held;
    wasteland.attackers = emptied;
  }
});
