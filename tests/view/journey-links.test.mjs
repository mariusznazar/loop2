// The way back to a journey on the menu bar (D-1472, D-505): what the entry says, which screens hold
// it beside the way back to a map run, how the page hands both to the bar and what the stylesheet of
// the phone layout declares for them. The registry, the places of the page and the bar run on jsdom
// through tests/view/page-document.mjs (D-264); jsdom lays nothing out, so how the rows stand at a
// phone's width is the walk's (D-87, D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import {
  buttonNamed,
  fakeAddress,
  follow,
  heldClient,
  onPage,
  pageDocument,
} from "./page-setup.mjs";
import { declared } from "./stylesheet-rules.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { CAMP, journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { send } from "../../dist/browser/sim/game.js";
import {
  returnToJourneyEntry,
  SCREEN_KINDS,
} from "../../dist/browser/view/screen-address.js";
import { createScreenRegistry } from "../../dist/browser/view/screen-registry.js";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { createPagePlaces } from "../../dist/browser/view/page-places.js";
import {
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const PHONE = "(width < 1280px)";

/** The game at the camp with the journeys open: „Głębszy las” is solved (D-1471). */
const open = () => ({
  ...atCamp(tripProgram({})),
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
});

/** The game with the journey of character 1, set off and standing at the camp in minute 0. */
const journeying = () => setOff(open());

/** The game with a journey of character 1 and a manual map run of character 2. */
const both = () =>
  send(journeying(), { mapId: "forest", characterId: 2 }, 0).state;

/** The first tile of the land in the world of the journey, by rings round the camp. */
function tileOf(state, land) {
  const { seed } = state.journey.world;
  for (let ring = 1; ring < 200; ring += 1) {
    for (const at of [
      { q: ring, r: 0 },
      { q: -ring, r: 0 },
      { q: 0, r: ring },
      { q: 0, r: -ring },
    ]) {
      if (journeyTile(seed, at).land === land) return at;
    }
  }
  throw new Error(`no tile of ${land} found`);
}

/** The journey with its character on the tile `at` and `change` besides. */
const standingAt = (state, at, change) =>
  withJourney(state, {
    character: { ...state.journey.character, at },
    ...change,
  });

// Catches an entry that is there with no journey, and one that names the land of the camp, or no
// land, once the character walked into another.
test("the way back to a journey names the land the character is in and the minute, and is absent with no journey", () => {
  // decision: D-1472 "Outside the screen of a journey the menu bar holds a link of the journey's own to that screen, beside the link to a map run (D-280)."
  assert.equal(returnToJourneyEntry(open()), null);
  const state = journeying();
  assert.equal(journeyTile(state.journey.world.seed, CAMP).land, "forest");
  assert.deepEqual(returnToJourneyEntry(state), {
    text: "Wróć do podróży · Las · minuta 0",
    address: "#/postac/1/podroz",
  });
  const far = standingAt(state, tileOf(state, "wasteland"), { minute: 412 });
  assert.deepEqual(returnToJourneyEntry(far), {
    text: "Wróć do podróży · Pustkowie · minuta 412",
    address: "#/postac/1/podroz",
  });
});

/** The registry over one entry that holds every screen, starting at `first`. */
async function onRegistry(state, first, body) {
  await withPage(async ({ root, document }) => {
    const holder = { state };
    const places = [];
    const registry = createScreenRegistry({
      element: root,
      entries: [
        {
          kinds: SCREEN_KINDS,
          lives: "always",
          build: () => ({
            element: document.createElement("section"),
            drawResult: () => {},
            drawReading: () => {},
            dispose: () => {},
          }),
        },
      ],
      first,
      address: { go: () => {}, replace: () => {} },
      state: () => holder.state,
      onPlace: (place) => places.push(place),
    });
    registry.start();
    await body({ registry, places, holder, last: () => places.at(-1) });
    registry.dispose();
  });
}

const textsOf = (place) => [
  place.returnEntry?.text ?? null,
  place.journeyEntry?.text ?? null,
];
const MAP_RUN = "Wróć do przejścia · Las · minuta 0";
const JOURNEY = "Wróć do podróży · Las · minuta 0";

// Catches a screen that drops one of the two links, a journey screen that links to itself, and a
// map run's screen that hides the journey of another character.
test("each screen holds the ways back that lead elsewhere", async () => {
  // decision: D-1472 "Outside the screen of a journey the menu bar holds a link of the journey's own to that screen, beside the link to a map run (D-280)."
  await onRegistry(both(), { kind: "headquarters" }, ({ registry, last }) => {
    assert.deepEqual(textsOf(last()), [MAP_RUN, JOURNEY]);
    registry.show({ kind: "run", characterId: 2 }, "go");
    assert.deepEqual(textsOf(last()), [null, JOURNEY]);
    registry.show({ kind: "journey", characterId: 1 }, "go");
    assert.deepEqual(textsOf(last()), [MAP_RUN, null]);
    assert.equal("journeyEntry" in last(), false, "left out, not null");
  });
});

// Catches a place that carries a field for a journey where none stands.
test("with no journey the place holds no field for its way back", async () => {
  await onRegistry(open(), { kind: "headquarters" }, ({ last }) => {
    assert.deepEqual(Object.keys(last()).sort(), ["returnEntry", "screen"]);
  });
});

// Catches a page that is not told when only the journey's link changes, so the bar keeps the old one.
test("the page is told anew when only the journey moves on or goes", async () => {
  await onRegistry(
    journeying(),
    { kind: "headquarters" },
    ({ registry, places, holder, last }) => {
      holder.state = withJourney(holder.state, { minute: 3 });
      registry.drawResult([]);
      assert.equal(places.length, 2);
      assert.equal(
        last().journeyEntry.text,
        "Wróć do podróży · Las · minuta 3",
      );
      holder.state = open();
      registry.drawResult([]);
      assert.equal(places.length, 3);
      assert.equal(last().journeyEntry, undefined);
    },
  );
});

const MAP_ENTRY = {
  text: "Wróć do przejścia · Las · minuta 5",
  address: "#/postac/2/przejscie",
};
const journeyEntryAt = (minute) => ({
  text: `Wróć do podróży · Las · minuta ${minute}`,
  address: "#/postac/1/podroz",
});

// Catches a journey's link that the page does not hand to the bar or does not redraw, one that takes
// the place of the map run's or stands before it, and a phone layout that puts both on one row or a
// computer layout that the rule of the phone reaches.
test("the bar holds the journey's link after the map run's, each on a row of its own in the phone layout", async () => {
  // decision: D-1472 "Outside the screen of a journey the menu bar holds a link of the journey's own to that screen, beside the link to a map run (D-280)."
  await withPage(async ({ root, document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    let places;
    await inAct(() => {
      places = createPagePlaces({
        root,
        client: { sendConfirmationMessage: () => new Promise(() => {}) },
        waiting: { kind: "asking" },
        onLogout: () => {},
        onRestoreHints: () => {},
        onRetry: () => {},
      });
    });
    root.append(places.header, places.main);
    const view = {
      element: document.createElement("div"),
      saveLine: document.createElement("p"),
      accountMenu: () => {},
      dispose: () => {},
    };
    // One screen and one account for every call, as the page keeps them while the screen stands, so that
    // only the ways back tell the bar to draw itself again.
    const screen = { kind: "headquarters" };
    const account = {
      id: "a1",
      email: "ala@example.test",
      emailConfirmed: true,
    };
    const show = (ways) =>
      inAct(() =>
        places.change({
          kind: "game",
          view,
          account,
          place: { screen, ...ways },
          notices: [],
          message: null,
          logout: { kind: "idle", sentence: null },
          reset: { kind: "idle" },
        }),
      );
    const bar = () => root.querySelector(".menu-bar");
    const links = () =>
      [...bar().querySelectorAll("a")]
        .slice(4)
        .map((link) => [link.textContent, link.getAttribute("href")]);

    await show({ returnEntry: MAP_ENTRY, journeyEntry: journeyEntryAt(5) });
    assert.deepEqual(links(), [
      [MAP_ENTRY.text, MAP_ENTRY.address],
      ["Wróć do podróży · Las · minuta 5", "#/postac/1/podroz"],
    ]);
    const rows = (media) =>
      [...bar().querySelectorAll("a")]
        .slice(4)
        .map((link) => declared(link, "flex-basis", media));
    assert.deepEqual(rows(PHONE), ["100%", "100%"]);
    assert.deepEqual(rows(null), [null, null]);
    assert.equal(bar().classList.contains("menu-bar-stacked"), true);

    await show({ returnEntry: MAP_ENTRY, journeyEntry: journeyEntryAt(6) });
    assert.equal(links()[1][0], "Wróć do podróży · Las · minuta 6");

    await show({ returnEntry: null, journeyEntry: journeyEntryAt(6) });
    assert.deepEqual(
      links().map(([text]) => text),
      ["Wróć do podróży · Las · minuta 6"],
    );
    assert.equal(bar().classList.contains("menu-bar-stacked"), true);

    await show({ returnEntry: null });
    assert.deepEqual(links(), []);
    assert.equal(bar().classList.contains("menu-bar-stacked"), false);
  });
});

// Catches a game view that hands its registry a state without the journey, so that the page never
// hears of the way back to it.
test("the game built from a save with a journey tells the page its way back", async () => {
  await onPage(async () => {
    const places = [];
    const view = await inAct(() =>
      createGameView({
        client: heldClient().client,
        accountId: "1",
        state: journeying(),
        revision: 1,
        address: fakeAddress("#/"),
        entry: "address",
        onScreen: (place) => places.push(place),
        onConflict: () => {},
        onOutdated: () => {},
        onSignedOut: () => {},
      }),
    );
    pageDocument().body.append(view.element);
    assert.deepEqual(textsOf(places.at(-1)), [null, JOURNEY]);
    await inAct(() => view.dispose());
  });
});

/** The journey of `state` as the game leaves it in each state the link tells of. */
const DISCOVERY = { archetypes: [] };

// Catches a link that says the same of a paused journey as of one that goes on, one that says nothing
// of a discovery, a return or a death, and one that tells of the discovery where the minute that made
// it also ended the journey.
test("the link says what the journey does, and a return or a death goes before the discovery", () => {
  // decision: D-1472 "That link is the sign of the journey: it tells of its pause, of a new discovery, of its return and of the character's death, and the last three stand until the player presses „Wznów”, „Restart” or „Zakończ”."
  const state = journeying();
  const address = "#/postac/1/podroz";
  const linkOf = (change) => returnToJourneyEntry(withJourney(state, change));
  assert.deepEqual(linkOf({ paused: true, minute: 213 }), {
    text: "Wróć do podróży · Las · minuta 213 (pauza)",
    address,
  });
  const discovered = { paused: true, discovery: DISCOVERY };
  assert.deepEqual(linkOf(discovered), {
    text: "Podróż: nowe odkrycie →",
    address,
    waits: "discovery",
  });
  assert.deepEqual(linkOf({ completion: { minute: 5 } }), {
    text: "Podróż: postać wróciła →",
    address,
    waits: "return",
  });
  assert.deepEqual(linkOf({ death: { minute: 5, cause: "hunger" } }), {
    text: "Podróż: postać zginęła →",
    address,
    waits: "death",
  });
  // A journey that ended stands paused or not after a load; neither shows in the link.
  assert.equal(
    linkOf({ ...discovered, completion: { minute: 5 } }).waits,
    "return",
  );
  assert.equal(
    linkOf({ ...discovered, death: { minute: 5, cause: "hunger" } }).waits,
    "death",
  );
});

const WAITING = [
  ["discovery", "discovery", "Podróż: nowe odkrycie →"],
  ["return", "positive", "Podróż: postać wróciła →"],
  ["death", "danger", "Podróż: postać zginęła →"],
];
const waitingEntry = (waits, text) => ({
  text,
  address: "#/postac/1/podroz",
  waits,
});

/** The page with the game's stylesheets and a game standing on Siedziba, whose place `show` changes. */
async function onPlaces(body) {
  await withPage(async ({ root, document }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    let places;
    await inAct(() => {
      places = createPagePlaces({
        root,
        client: { sendConfirmationMessage: () => new Promise(() => {}) },
        waiting: { kind: "asking" },
        onLogout: () => {},
        onRestoreHints: () => {},
        onRetry: () => {},
      });
    });
    root.append(places.header, places.main);
    const view = {
      element: document.createElement("div"),
      saveLine: document.createElement("p"),
      accountMenu: () => {},
      dispose: () => {},
    };
    const screen = { kind: "headquarters" };
    const account = {
      id: "a1",
      email: "ala@example.test",
      emailConfirmed: true,
    };
    const show = (ways) =>
      inAct(() =>
        places.change({
          kind: "game",
          view,
          account,
          place: { screen, ...ways },
          notices: [],
          message: null,
          logout: { kind: "idle", sentence: null },
          reset: { kind: "idle" },
        }),
      );
    await body({ root, document, places, show });
  });
}

// Catches a sign of a waiting journey that stays in the bar, where it scrolls away with it, one in the
// wrong colour or leading elsewhere, and one outside the part of the page a step of the tutorial takes
// out of reach (D-529).
test("a waiting journey has its link under the bar, in the colour of what waits", async () => {
  // decision: D-1472 "While the journey waits for the player after a discovery, a return or a death, its sign stands not among the items of the bar but in a row of its own under it, which stays at the top edge of the window when the page is scrolled."
  await onPlaces(async ({ root, document, places, show }) => {
    for (const [waits, role, text] of WAITING) {
      await show({
        returnEntry: null,
        journeyEntry: waitingEntry(waits, text),
      });
      const sign = places.main.querySelector(".journey-sign");
      assert.equal(places.main.firstElementChild.contains(sign), true);
      const links = [
        ...document.querySelectorAll(`a[href="#/postac/1/podroz"]`),
      ];
      assert.deepEqual(
        links.map((link) => [link.textContent, sign.contains(link)]),
        [[text, true]],
      );
      assert.equal(declared(links[0], "color"), `var(--${role})`);
      assert.equal(declared(sign, "position"), "sticky");
      assert.equal(declared(sign, "top"), "0px");
      assert.equal(sign.closest("[data-tutorial-reach]"), places.main);
    }
    await show({ returnEntry: null, journeyEntry: journeyEntryAt(6) });
    assert.equal(root.querySelector(".journey-sign"), null);
    assert.equal(
      root.querySelectorAll(`.menu-bar a[href="#/postac/1/podroz"]`).length,
      1,
    );
  });
});

// Catches keyboard focus that falls to the page when the journey's link moves between the bar and its
// own row, as a discovery comes while the focus stands on it.
test("the focus stays on the journey's link when it leaves the bar for its own row", async () => {
  await onPlaces(async ({ root, document, show }) => {
    await show({ returnEntry: null, journeyEntry: journeyEntryAt(6) });
    const link = () => root.querySelector(`a[href="#/postac/1/podroz"]`);
    link().focus();
    const [waits, , text] = WAITING[0];
    await show({ returnEntry: null, journeyEntry: waitingEntry(waits, text) });
    assert.equal(document.activeElement, link());
    assert.equal(document.activeElement.textContent, text);
    await show({ returnEntry: null, journeyEntry: journeyEntryAt(7) });
    assert.equal(document.activeElement, link());
  });
});

// Catches a thing that sticks to the top of the window under the sign: the bar of tabs of a screen,
// the card of Wiedza, the card „Wyślij na wyprawę” and the bar of the editing of a rule.
test("what sticks to the top of the window stands under the sign while one stands", async () => {
  // decision: D-1472 "Where else a screen holds something at the top of the window while the page scrolls, as it does a bar of tabs (D-276) and the card „Wyślij na wyprawę” (D-504), that stands under this row for as long as the row is there."
  await onPlaces(async ({ root, document, show }) => {
    const probe = (classes) => {
      const element = document.createElement("div");
      element.className = classes;
      root.append(element);
      return element;
    };
    const tabs = probe("tab-bar");
    const knowledge = probe("knowledge-card-beside");
    const send = probe("card send-card");
    const place = probe("run-program-place");
    const rulePanel = place.appendChild(document.createElement("div"));
    rulePanel.className = "rule-panel-top";
    const cover = "var(--journey-sign-cover, 0px)";
    assert.equal(declared(tabs, "top"), cover);
    assert.match(declared(knowledge, "top"), /--journey-sign-cover/);
    assert.match(declared(send, "top"), /--journey-sign-cover/);
    assert.match(declared(send, "max-height"), /--journey-sign-cover/);
    assert.match(declared(rulePanel, "top"), /--journey-sign-cover/);
    assert.match(declared(rulePanel, "top", PHONE), /--journey-sign-cover/);

    const [waits, , text] = WAITING[0];
    await show({ returnEntry: null, journeyEntry: waitingEntry(waits, text) });
    assert.equal(
      declared(document.documentElement, "--journey-sign-cover"),
      "var(--touch-target-min)",
    );
    assert.equal(
      declared(document.documentElement, "scroll-padding-top"),
      "var(--journey-sign-cover)",
    );
    await show({ returnEntry: null });
    assert.equal(
      declared(document.documentElement, "--journey-sign-cover"),
      null,
    );
  });
});

// Catches a screen that leaves the sign out.
test("every screen but the journey's own holds the sign of a waiting journey", async () => {
  // decision: D-1550 "It stands still under „Pauza”, while the game is closed and from a new discovery until the player goes on, and a sign seen on every screen tells of a discovery, a return and a death."
  const state = withJourney(journeying(), {
    paused: true,
    discovery: DISCOVERY,
  });
  await onRegistry(state, { kind: "headquarters" }, ({ registry, last }) => {
    for (const kind of SCREEN_KINDS) {
      registry.show({ kind, characterId: 1 }, "go");
      assert.equal(
        last().journeyEntry?.waits,
        kind === "journey" ? undefined : "discovery",
        kind,
      );
    }
  });
});

/** A discovery as the game keeps it, whose band the screen of the journey draws. */
const FOUND = {
  archetypes: [],
  trees: [],
  actions: [],
  conditions: [],
  items: ["stick"],
  creatures: [],
};

// Catches a sign that a look at the journey's screen takes away, and one that outlives the player's answer.
test("the sign of a waiting journey stands through a visit to its screen until „Wznów”, „Restart” or „Zakończ”", async () => {
  // decision: D-1472 "That link is the sign of the journey: it tells of its pause, of a new discovery, of its return and of the character's death, and the last three stand until the player presses „Wznów”, „Restart” or „Zakończ”."
  const discovered = { paused: true, discovery: FOUND };
  const dead = {
    death: { minute: 5, cause: "hunger" },
    deathSettlement: { kind: "noPractice" },
  };
  const back = { completion: { minute: 5 }, deposited: [] };
  for (const [change, button, waits] of [
    [discovered, "Wznów", "discovery"],
    [discovered, "Restart", "discovery"],
    [dead, "Restart", "death"],
    [dead, "Zakończ", "death"],
    [back, "Restart", "return"],
    [back, "Zakończ", "return"],
  ])
    await onPage(async () => {
      const places = [];
      const address = fakeAddress("#/");
      const view = await inAct(() =>
        createGameView({
          client: heldClient().client,
          accountId: "1",
          state: withJourney(journeying(), change),
          revision: 1,
          address,
          entry: "address",
          onScreen: (place) => places.push(place),
          onConflict: () => {},
          onOutdated: () => {},
          onSignedOut: () => {},
        }),
      );
      pageDocument().body.append(view.element);
      const sign = () => places.at(-1).journeyEntry?.waits;
      assert.equal(sign(), waits);
      await follow(address, "#/postac/1/podroz");
      await follow(address, "#/");
      assert.equal(sign(), waits, "after a look at the screen");
      await follow(address, "#/postac/1/podroz");
      await press(buttonNamed(view.element, button));
      await follow(address, "#/");
      assert.equal(sign(), undefined, button);
      await inAct(() => view.dispose());
    });
});
