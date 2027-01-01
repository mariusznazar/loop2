// The screen of a journey in the game view (D-1473, D-1474, D-130, D-164, D-283), on jsdom through
// tests/view/page-setup.mjs (D-264): the page is built on a game state the simulation made, and the
// cases press its buttons and move the address. The look is checked in the browser (D-88).
import { assert, inAct, press, settle } from "./page-document.mjs";
import { mock, test } from "node:test";
import { send, setPaused, setProgram } from "../../dist/browser/sim/game.js";
import { hexDistance } from "../../dist/browser/sim/hex.js";
import {
  advanceJourney,
  setJourneyPaused,
} from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { inJourney } from "../../dist/browser/sim/outing.js";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { noScene } from "../../dist/browser/view/run-screen.js";
import {
  always,
  atCamp,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";
import {
  buttonNamed,
  byClass,
  fakeAddress,
  follow,
  handClock,
  heldClient,
  onPage,
  pageDocument,
  shown,
  shownScreen,
} from "./page-setup.mjs";

const JOURNEY = "#/postac/1/podroz";
const RUN_OF_OLA = "#/postac/2/przejscie";
const WANDER = tripProgram({}, always({ kind: "wander" }));
const EXPLORE = tripProgram({}, always({ kind: "explore" }));

/** Ala and Ola at the camp with the journeys open. */
function camp(program = WANDER, chest = {}) {
  const state = atCamp(program, chest);
  return { ...state, solvedMaps: ["forestEdge", "forest", "forestDeep"] };
}

/** Ala's journey, set off and going on. */
const away = (program, chest) => setOff(camp(program, chest));

/** `state` with the map run of Ola in the forest going on beside it. */
const withOla = (state) =>
  send(state, { mapId: "forest", characterId: 2 }, T).state;

/** `state` whose journey carries a copy changed from its program. */
const changedCopy = (state) =>
  inJourney(state, (journey) => setProgram(journey, EXPLORE)).state;

/** `state` whose journey ended in a death of cold at minute 40. */
const dead = (state) =>
  withJourney(state, {
    minute: 40,
    death: { minute: 40, cause: "cold" },
    deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
  });

/**
 * Runs `body` with the game of `state` in the page at the address `hash`. `game` gives the state the
 * game holds, `pass` moves the real time and lets the clock read it, and `screen` is the screen of the
 * journey, undefined while the page holds none.
 */
async function onGame(state, hash, body, scene) {
  await onPage(async () => {
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    let now = 0;
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => now),
    });
    const address = fakeAddress(hash);
    const root = pageDocument().body;
    const view = await inAct(() =>
      createGameView({
        client: heldClient().client,
        accountId: "1",
        state,
        revision: 1,
        address,
        entry: "address",
        scene,
        onScreen: () => {},
        onConflict: () => {},
        onOutdated: () => {},
        onSignedOut: () => {},
      }),
    );
    root.append(view.element);
    try {
      await body({
        root,
        address,
        view,
        game: () => inAct(() => view.keep().state),
        screen: () => byClass(root, "journey-screen")[0],
        press: (name) => press(buttonNamed(root, name)),
        pass: (ms) =>
          inAct(() => {
            now += ms;
            mock.timers.tick(200);
          }),
      });
    } finally {
      await inAct(() => view.dispose());
      Object.defineProperty(globalThis, "performance", saved);
    }
  });
}

const words = (root, selector) =>
  [...root.querySelectorAll(selector)].map((each) => each.textContent);
const shownButtons = (root) =>
  [...root.querySelectorAll("button")]
    .filter(shown)
    .map((button) => button.textContent);

/** The first tile of `land` at `distance` from the camp in the world of `seed`. */
function tileAt(seed, land, distance) {
  for (let q = -distance; q <= distance; q += 1)
    for (let r = -distance; r <= distance; r += 1)
      if (
        hexDistance({ q, r }, { q: 0, r: 0 }) === distance &&
        journeyTile(seed, { q, r }).land === land
      )
        return { q, r };
  return assert.fail(`no tile of ${land} at ${distance}`);
}

// Catches a header that lacks the land or the way from the camp, keeps the bar of a solving condition,
// declines „kafelek” by no number or offers the paces of a map run.
test("the header of a journey names the character, the journey, the minute, the land and the way from the camp", async () => {
  // decision: D-1473 "The screen of a journey is laid out as the screen of a map run (D-311), and in the place of the bar of the solving condition stand the land of the character's tile and the distance of that tile from the camp."
  // decision: D-130 "A journey has in that place a switch of its own with the two buttons „1×” and „2×”, and the game keeps the pace picked there in the saved game state."
  const start = away();
  for (const [distance, way] of [
    [1, "1 kafelek od obozu"],
    [4, "4 kafelki od obozu"],
    [5, "5 kafelków od obozu"],
  ]) {
    const { character, world } = start.journey;
    const at = tileAt(world.seed, "forest", distance);
    const state = withJourney(start, {
      minute: 17,
      paused: true,
      character: { ...character, at },
    });
    await onGame(state, JOURNEY, ({ screen }) => {
      const header = screen().querySelector(".run-header");
      assert.deepEqual(
        words(header, "h2, p"),
        ["← Ala", "Podróż", "Minuta 17 (pauza)", `Las · ${way}`],
        String(distance),
      );
      assert.equal(
        header.querySelector("a").getAttribute("href"),
        "#/postac/1",
      );
      assert.deepEqual(words(header, ".joined-switch button"), ["1×", "2×"]);
      assert.equal(header.querySelector(".run-header-solving"), null);
    });
  }
});

// Catches a journey that waits for „Wznów” at its start, as the first map run of a game does, and one
// whose time does not reach the screen.
test("the first journey goes on at once, from the button of Mapy", async () => {
  await onGame(camp(), "#/mapy/podroz", async (page) => {
    await page.press("Wyrusz jako Ala →");
    assert.equal(page.address.hash(), JOURNEY);
    assert.match(page.screen().textContent, /Minuta 0(?! \(pauza\))/u);
    await page.pass(5000);
    const { minute, paused } = (await page.game()).journey;
    assert.ok(minute > 0, "the journey passes");
    assert.equal(paused, false);
    assert.match(
      page.screen().textContent,
      new RegExp(`Minuta ${minute}`, "u"),
    );
  });
});

// Catches a switch that sets the pace of the maps, or one the saved game does not hold.
test("the pace picked on a journey is the journeys' own", async () => {
  await onGame(
    { ...withOla(away()), pace: 4 },
    JOURNEY,
    async ({ game, press: pick, root }) => {
      await pick("2×");
      assert.deepEqual(
        [(await game()).journeyPace, (await game()).pace],
        [2, 4],
      );
      assert.deepEqual(
        [...root.querySelectorAll(".journey-screen .joined-switch button")].map(
          (button) => button.getAttribute("aria-pressed"),
        ),
        ["false", "true"],
      );
    },
  );
});

// Catches the trip warnings of a map standing at a journey, or a „Restart” that asks or starts the
// map run of another character again.
test("„Restart” sets the same character off into a new world with no warning, and leaves the map run", async () => {
  const state = withOla(
    away(
      tripProgram(
        { take: [{ item: "stick", count: 40 }] },
        always({ kind: "wander" }),
      ),
    ),
  );
  const moved = withJourney(state, { minute: 90 });
  await onGame(moved, JOURNEY, async ({ game, press: pick, screen }) => {
    assert.equal(screen().querySelector(".trip-warnings"), null);
    const { run } = await game();
    await pick("Restart");
    const { journey } = await game();
    assert.deepEqual([journey.minute, journey.character.id], [0, 1]);
    assert.notEqual(journey.world, moved.journey.world);
    assert.deepEqual((await game()).run, run);
  });
});

// Catches a header that reads the whole set of a journey as that of a map run, or offers a „Restart”
// the chest cannot serve.
test("„Restart” of a journey stands off over what is missing of the whole set", async () => {
  const plan = { take: [{ item: "stick", count: 2 }], waitForAll: true };
  const state = dead(
    away(tripProgram(plan, always({ kind: "wander" })), { stick: 2 }),
  );
  await onGame(state, JOURNEY, async (page) => {
    await page.press("✕");
    const header = page.screen().querySelector(".run-header");
    assert.deepEqual(words(header, ".restart-missing"), [
      "Brakuje do kompletu: patyk 2.",
    ]);
    assert.equal(buttonNamed(header, "Restart").disabled, true);
  });
});

// Catches a journey that passes, or a map run that changes, once the player has left the journey.
test("leaving the screen lets the journey go on, and coming back shows its minute then", async () => {
  // decision: D-283 "A journey goes on when the player leaves its screen."
  await onGame(away(), JOURNEY, async (page) => {
    await page.pass(3000);
    await follow(page.address, "#/");
    await page.pass(3000);
    const { journey } = await page.game();
    assert.deepEqual([journey.minute, journey.paused], [6, false]);
    await follow(page.address, JOURNEY);
    assert.match(page.screen().textContent, /Minuta 6(?! \(pauza)/u);
  });
});

/** A program of two rules, which „Jak Ala wybiera” goes through. */
const TWO_RULES = tripProgram(
  {},
  always({ kind: "wander" }),
  always({ kind: "explore" }),
);

/** A discovery as the game keeps it, whose band the screen of the journey draws. */
const FOUND = {
  archetypes: [],
  trees: [],
  actions: [],
  conditions: [],
  items: ["stick"],
  creatures: [],
};

/** Presses the button of the play of the pick on the screen of the journey. */
const playPick = (page) =>
  press(
    [...page.screen().querySelectorAll("button")].find((each) =>
      each.textContent.includes("Jak Ala wybiera"),
    ),
  );

// Catches a journey left standing by what stood on its screen alone, one set going against the
// player's „Pauza”, and a copy whose changes the leaving drops.
test("leaving under the question or the play of the pick sets going the journey they stopped, and no other", async () => {
  // decision: D-283 "Where the question „Zapisać, odrzucić, wrócić?” (D-173) or the animation of the pick (D-518) had stopped it, and neither the player nor a discovery had, leaving the screen sets it going again, also after the animation was closed without „Wznów”."
  const edited = changedCopy(away(TWO_RULES));
  const acts = {
    question: (page) => page.press("Zakończ"),
    pick: playPick,
    both: async (page) => {
      await playPick(page);
      await page.press("Zakończ");
    },
  };
  const starts = {
    going: edited,
    "paused by the player": setJourneyPaused(edited, true).state,
    "at a discovery": withJourney(edited, { paused: true, discovery: FOUND }),
  };
  for (const [name, act] of Object.entries(acts))
    for (const [start, state] of Object.entries(starts)) {
      await onGame(state, JOURNEY, async (page) => {
        await act(page);
        assert.equal((await page.game()).journey.paused, true, name);
        await follow(page.address, "#/");
        const { journey } = await page.game();
        assert.equal(journey.paused, start !== "going", `${name}, ${start}`);
        assert.deepEqual(journey.discovery, state.journey.discovery, name);
        assert.deepEqual(journey.copy, edited.journey.copy, name);
        await follow(page.address, JOURNEY);
        assert.equal(byClass(page.root, "end-question").length, 0, name);
        assert.equal(page.screen().querySelectorAll(".scan-mark").length, 0);
      });
    }
});

// Catches a pause of the player taken for that of the animation, once „Wznów” has ended the latter.
test("a journey the player paused after the play of the pick stays paused when the screen is left", async () => {
  await onGame(away(TWO_RULES), JOURNEY, async (page) => {
    await playPick(page);
    await page.press("Wznów");
    await page.press("Pauza");
    await follow(page.address, "#/");
    assert.equal((await page.game()).journey.paused, true);
  });
});

// Catches an end off the screen that the player finds with no window, and one the chronicle has not.
test("a journey that ended off its screen shows its window and its chronicle at the entry", async () => {
  const cold = away(tripProgram({}));
  await onGame(cold, "#/", async (page) => {
    await page.pass(900_000);
    assert.ok((await page.game()).journey.death, "precondition");
    await follow(page.address, JOURNEY);
    const [window] = byClass(page.root, "end-window");
    assert.match(window.textContent, /Koniec podróży/u);
    assert.ok(byClass(page.screen(), "chronicle-row").length > 0);
  });
});

// Catches a loaded journey that runs before the player says so, and an ended one whose window does not
// stand, or cannot be opened again once closed.
test("after a load a journey that went on is paused and an ended one shows its window, which „Koniec podróży” opens again", async () => {
  // decision: D-1550 "It stands still under „Pauza”, while the game is closed and from a new discovery until the player goes on, and a sign seen on every screen tells of a discovery, a return and a death."
  const held = setJourneyPaused(away(), true).state;
  await onGame(held, JOURNEY, async ({ game, pass, root }) => {
    await pass(3000);
    assert.equal((await game()).journey.minute, 0);
    assert.ok(buttonNamed(root, "Wznów"));
  });
  await onGame(dead(away()), JOURNEY, async ({ press: pick, root, screen }) => {
    const windows = () => byClass(root, "end-window").length;
    assert.equal(windows(), 1);
    assert.equal(shown(screen().querySelector(".run-header")), false);
    await pick("✕");
    assert.equal(windows(), 0);
    assert.equal(pageDocument().activeElement.textContent, "Koniec podróży");
    assert.ok(!shownButtons(screen()).includes("Koniec przejścia"));
    await pick("Koniec podróży");
    assert.equal(windows(), 1);
  });
  await onGame(dead(away()), "#/", async ({ address, root }) => {
    await follow(address, JOURNEY);
    assert.equal(
      pageDocument().activeElement,
      byClass(root, "end-window")[0],
      "the window takes the focus at an entry too",
    );
  });
});

// Catches a question that reads the copy of the map run, and a „Zakończ” that ends the map run.
test("„Zakończ” ends a journey with nothing unsaved at once and leads to Postać", async () => {
  const ola = withOla(away());
  const state = { ...ola, ...setProgram(ola, EXPLORE).state };
  await onGame(state, JOURNEY, async ({ game, press: pick, root, address }) => {
    await pick("Zakończ");
    assert.equal((await game()).journey, undefined);
    assert.ok((await game()).run, "the map run of Ola stands");
    assert.equal(address.hash(), "#/postac/1");
    assert.equal(shownScreen(root), "character");
  });
});

// Catches an answer of the question that does another answer's work, and a question about one outing
// that stands on the screen of the other.
test("„Zakończ” with an unsaved copy asks, and each answer does its own on the journey alone", async () => {
  // decision: D-164 "A journey carries out a copy as a manual map run does, and a map run and a journey that stand at once each carry a copy of their own, which the player changes on its screen apart from the other."
  const state = changedCopy(withOla(away()));
  const [action] = EXPLORE.groups.flatMap(({ rules }) => rules);
  const actionOf = ({ programs }) =>
    programs[0].program.groups[0].rules[0].action.kind;
  for (const [answer, saved] of [
    ["Zapisz", action.action.kind],
    ["Odrzuć", "wander"],
  ])
    await onGame(state, JOURNEY, async (page) => {
      await page.press("Zakończ");
      const asked = byClass(page.root, "end-question");
      assert.equal(asked.length, 1);
      assert.ok(page.screen().contains(asked[0]));
      assert.equal((await page.game()).journey.paused, true);
      await page.press(answer);
      assert.equal((await page.game()).journey, undefined, answer);
      assert.equal(actionOf(await page.game()), saved, answer);
      assert.ok((await page.game()).run, answer);
      assert.equal(page.address.hash(), "#/postac/1", answer);
    });
  await onGame(state, JOURNEY, async (page) => {
    await page.press("Zakończ");
    await page.press("Wróć");
    assert.equal(byClass(page.root, "end-question").length, 0);
    assert.equal((await page.game()).journey.paused, false);
  });
});

/** Ola's map run that solved the map which opens the journeys, its copy changed where `edited`. */
function opensJourneys(edited) {
  const ola = send(
    { ...camp(), solvedMaps: ["forestEdge", "forest"] },
    { mapId: "forest", characterId: 2 },
    T,
  ).state;
  const copied = edited ? setProgram(ola, EXPLORE).state : ola;
  return {
    ...copied,
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
    run: {
      ...copied.run,
      mapId: "forestDeep",
      completion: { minute: 480 },
      deposited: [],
      solvedMapRun: false,
    },
  };
}

// Catches a button that leads to another page, or that drops an unsaved copy with no question.
test("„Otwarte: podróż →” of a map run leads to the page of a journey, after the question where the copy is unsaved", async () => {
  // decision: D-53 "„Otwarte: podróż →” of that window leads to the page of a journey."
  await onGame(opensJourneys(false), RUN_OF_OLA, async (page) => {
    await page.press("Otwarte: podróż →");
    assert.equal((await page.game()).run, null);
    assert.equal(page.address.hash(), "#/mapy/podroz");
  });
  await onGame(opensJourneys(true), RUN_OF_OLA, async (page) => {
    await page.press("Otwarte: podróż →");
    assert.ok((await page.game()).run, "the question stands first");
    await page.press("Odrzuć");
    assert.equal((await page.game()).run, null);
    assert.equal(page.address.hash(), "#/mapy/podroz");
  });
});

// Catches an act on the copy from the screen of a journey that reaches the copy of the map run, and a
// save there that the screen of the map run does not learn of.
test("each screen shows its own copy, and a save from the journey stands at the map run as a change of the program", async () => {
  // decision: D-171 "The screen of a journey shows the copy of the journey as the screen of a map run shows that of a map run."
  // decision: D-164 "A journey carries out a copy as a manual map run does, and a map run and a journey that stand at once each carry a copy of their own, which the player changes on its screen apart from the other."
  const state = changedCopy(withOla(away()));
  await onGame(state, JOURNEY, async (page) => {
    const lines = (name) =>
      words(byClass(page.root, name)[0], ".copy-line").join(" ");
    assert.match(lines("journey-screen"), /Niezapisane zmiany\./u);
    assert.equal(lines("run-screen"), "");
    await page.press("Zapisz w programie");
    assert.equal(lines("journey-screen"), "");
    assert.match(
      lines("run-screen"),
      /ma zmiany, których nie ma w tym przejściu/u,
    );
    assert.equal(
      (await page.game()).run.copy.program.groups[0].rules[0].action.kind,
      "wander",
    );
    await follow(page.address, RUN_OF_OLA);
    assert.equal(shownScreen(page.root), "run");
  });
});

// Catches a chronicle of one outing that the minutes or the start of the other write into.
test("the chronicle of the journey and that of the map run stay apart", async () => {
  const state = setPaused(withOla(away()), true).state;
  await onGame(state, JOURNEY, async (page) => {
    const entries = (name) =>
      byClass(byClass(page.root, name)[0], "chronicle-row").length;
    const before = entries("run-screen");
    await page.pass(20_000);
    assert.equal(entries("run-screen"), before);
    await follow(page.address, "#/");
    await page.pass(20_000);
    await follow(page.address, JOURNEY);
    const gained = entries("journey-screen");
    assert.ok(gained > 0, "the journey writes its own");
    assert.equal(entries("run-screen"), before);
    await follow(page.address, RUN_OF_OLA);
    await follow(page.address, JOURNEY);
    assert.equal(
      entries("journey-screen"),
      gained,
      "the entries outlive the screen that is taken down",
    );
  });
});

// Catches the play of the pick on a journey that stops the map run, or shows on its screen.
test("„Jak Ala wybiera” plays on the journey and holds the journey alone", async () => {
  const state = { ...withOla(away(TWO_RULES)), paused: false };
  await onGame(state, JOURNEY, async (page) => {
    await playPick(page);
    assert.equal((await page.game()).journey.paused, true);
    assert.equal((await page.game()).paused, false);
  });
});

/** A host that keeps what reached it: who read last, where its place is and whether it is covered. */
function keepingHost() {
  const told = { read: null, place: null, covered: false };
  return {
    told,
    scene: {
      ...noScene(),
      host: {
        ...noScene().host,
        read: (state) => (told.read = state.run),
        cover: (covered) => (told.covered = covered),
        attach(place) {
          told.place = place;
          return () => {
            if (told.place === place) told.place = null;
          };
        },
      },
    },
  };
}

// Catches the hidden screen of the map run that goes on feeding the one scene of the page, which would
// then jump between the two, and a map run left with no scene after the journey.
test("the scene shows the journey while its screen stands, and the map run again after it", async () => {
  const { told, scene } = keepingHost();
  await onGame(
    withOla(dead(away())),
    JOURNEY,
    async (page) => {
      assert.ok(page.screen().contains(told.place));
      assert.equal(told.read.character.id, 1);
      assert.equal(told.covered, true, "the window of the end covers it");
      await page.press("✕");
      await page.press("Restart");
      await page.pass(2000);
      assert.equal(told.read.character.id, 1);
      await follow(page.address, RUN_OF_OLA);
      assert.ok(byClass(page.root, "run-screen")[0].contains(told.place));
      assert.equal(told.read.character.id, 2);
      assert.equal(told.covered, false);
    },
    scene,
  );
});

// Catches a hint of the tutorial that plays the pick on the hidden screen of the map run.
test("the animation of the pick that a hint plays stands on the screen of the journey, and holds it there alone, after „Rozumiem” too", async () => {
  // decision: D-283 "Where the question „Zapisać, odrzucić, wrócić?” (D-173) or the animation of the pick (D-518) had stopped it, and neither the player nor a discovery had, leaving the screen sets it going again, also after the animation was closed without „Wznów”."
  const state = {
    ...withOla(away(TWO_RULES)),
    hints: {
      // The bar of „Eksploruj” at the camp would bring the hint of a rule that cannot start first.
      shown: ["firstRunWindow", "firstRunSteps", "ruleCannotStart"],
      restored: true,
    },
  };
  await onGame(state, JOURNEY, async (page) => {
    const played = (name) =>
      byClass(page.root, name)[0].querySelectorAll(".scan-mark").length;
    // The layer finds the marks of a page put in the document at its first change there.
    await page.pass(1000);
    await settle();
    assert.ok(played("journey-screen") > 0);
    assert.equal(played("run-screen"), 0);
    assert.equal((await page.game()).journey.paused, true);
    await page.press("Rozumiem");
    assert.equal(played("journey-screen"), 0, "precondition: it is closed");
    assert.equal((await page.game()).journey.paused, true);
    await follow(page.address, "#/");
    assert.equal((await page.game()).journey.paused, false);
  });
});

// Catches a fold of a rule group of the copy before that stays on the copy of the next journey, and one
// lost at a „Restart”, which goes on with the same copy.
test("a new journey starts with no rule group folded", async () => {
  await onGame(away(), JOURNEY, async (page) => {
    const folds = () =>
      [
        ...page.screen().querySelectorAll(".rule-list-header [aria-expanded]"),
      ].map((button) => button.getAttribute("aria-expanded"));
    assert.deepEqual(folds(), ["true"]);
    await press(
      page.screen().querySelector(".rule-list-header [aria-expanded]"),
    );
    assert.deepEqual(folds(), ["false"]);
    await page.press("Restart");
    assert.deepEqual(folds(), ["false"], "„Restart” carries the copy on");
    await page.press("Zakończ");
    await follow(page.address, "#/mapy/podroz");
    await page.press("Wyrusz jako Ala →");
    assert.deepEqual(folds(), ["true"]);
  });
});

// Catches a start of a journey that the hidden screen of the map run takes for its own.
test("the start of a journey leaves the folds of the copy of the map run", async () => {
  await onGame(withOla(camp()), RUN_OF_OLA, async (page) => {
    const fold = () =>
      byClass(page.root, "run-screen")[0].querySelector(
        ".rule-list-header [aria-expanded]",
      );
    await press(fold());
    await follow(page.address, "#/mapy/podroz");
    await page.press("Wyrusz jako Ala →");
    await follow(page.address, RUN_OF_OLA);
    assert.equal(fold().getAttribute("aria-expanded"), "false");
  });
});

// Catches a screen that takes the focus away from the window of a journey that ended under the player.
test("the window of the end stands at once over a journey whose death comes by the clock", async () => {
  const cold = away(tripProgram({}));
  assert.ok(
    advanceJourney(cold, 3000).state.journey.death,
    "precondition: with no rule the cold ends it",
  );
  await onGame(cold, JOURNEY, async (page) => {
    await page.pass(900_000);
    assert.ok((await page.game()).journey.death, "precondition");
    const [window] = byClass(page.root, "end-window");
    assert.match(window.textContent, /Koniec podróży/u);
    assert.equal(pageDocument().activeElement, window);
  });
});
