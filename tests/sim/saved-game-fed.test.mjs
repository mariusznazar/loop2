// Those fed on a map in the saved game state (D-1090, D-136): a map run played by hand and one of an
// earning loop hold the satiety and the working dish of each, and the count of the minutes they stay
// fed; the manual one its longest stretch too. The load reads each strictly (D-213). Of those fed the
// document holds no name: their place in the list, which is the order of the map's data, says who
// each is.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { passLoops, startLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENTS } from "./saved-game-documents.mjs";
import { DOCUMENT, HOSTILE_VALUES } from "./saved-game-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const T = 1_760_000_000_000;
const MINUTE_MS = 60_000;
const WITH_FED =
  DOCUMENTS["a run with those fed on its map and a loop with them"];

const RUNS = [
  ["the manual map run", (game) => game.run],
  ["the map run of an earning loop", (game) => game.loops[2].run],
];

/** The state the load gives of the saved document of `state`, through the text the server keeps. */
function reloaded(state) {
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(state))));
  assert.equal(loaded.ok, true);
  return loaded.state;
}

/** What the load gives of `WITH_FED` after `change` of the run that `pick` picks. */
function loadedAfter(pick, change) {
  const document = structuredClone(WITH_FED);
  change(pick(document.game));
  return { loaded: loadSavedGame(document), document };
}

/** Ala, who has completed Las — rozstaje, under a program that only explores. */
const READY = completedByAll({
  ...createCharacter(
    setProgram(
      newKnowingGame(),
      programFromRules({
        condition: { kind: "always" },
        action: { kind: "explore" },
      }),
    ).state,
    "Ala",
  ).state,
  solvedMaps: ["forestEdge", "forest", "forestDeep", "forestCrossroads"],
});

/** „Starzec” hungry with no dish, and „Dziewczynka” fed, with a soup that halves her fall. */
const HUNGRY_AND_SOUP = [
  { satiety: 28, dish: null },
  { satiety: 88, dish: { item: "berrySoup", minutesLeft: 90 } },
];

// By hand: 28 - 0.6 * 43 = 2.2 and 88 - 0.3 * 43 = 75.1, with 90 - 43 = 47 minutes of the soup left.
const AFTER_43_MINUTES = [
  { satiety: 2.2, dish: null },
  { satiety: 75.1, dish: { item: "berrySoup", minutesLeft: 47 } },
];

test("a map run played by hand with those fed comes back from a save the same, paused, and goes on the same", () => {
  // invariant: save-version
  // decision: D-1090 "Each of them has a satiety of its own, which starts a map run at 100 and falls by as much as that of a character with no working dish does (D-387), and each is hungry below 30, as a character is."
  const sent = send(READY, { mapId: "forestCrossroads", characterId: 1 }, T);
  const played = advanceMinutes(sent.state, 10).state;
  assert.equal(played.run.fedStreak, 10, "precondition: ten minutes fed");
  const hungry = advanceMinutes(
    {
      ...played,
      run: { ...played.run, fed: structuredClone(HUNGRY_AND_SOUP) },
    },
    3,
  ).state;
  const state = withSaveTime(setPaused(hungry, true).state, T);
  assert.equal(state.run.fedStreak, 0);
  assert.equal(state.run.longestFedStreak, 10);

  const back = reloaded(state);
  assert.deepEqual(back.run, state.run);

  const [went, wentBack] = [state, back].map(
    (from) => advanceMinutes({ ...from, paused: false }, 40).state,
  );
  assert.deepEqual(wentBack.run, went.run);
  assert.equal(wentBack.run.minute, 53);
  assert.deepEqual(wentBack.run.fed, AFTER_43_MINUTES);
  assert.equal(wentBack.run.longestFedStreak, 10);
});

test("a map run of an earning loop with those fed comes back from a save the same and goes on the same", () => {
  // invariant: save-version
  const begun = startLoop(
    READY,
    { mapId: "forestCrossroads", characterId: 1 },
    T,
  ).state;
  const loop = begun.loops[1];
  const state = withSaveTime(
    {
      ...begun,
      loops: {
        1: {
          ...loop,
          run: { ...loop.run, fed: structuredClone(HUNGRY_AND_SOUP) },
        },
      },
    },
    T,
  );
  const back = reloaded(state);
  assert.deepEqual(back.loops, state.loops);

  const minutesOn = (from) => {
    let passed = { state: from, clockMs: T };
    for (let minute = 0; minute < 43; minute += 1)
      passed = passLoops(
        passed.state,
        passed.clockMs,
        passed.clockMs + MINUTE_MS,
      );
    return passed.state;
  };
  const went = minutesOn(state);
  const wentBack = minutesOn(back);
  assert.deepEqual(wentBack.loops, went.loops);
  assert.equal(wentBack.loops[1].run.minute, 43);
  assert.deepEqual(wentBack.loops[1].run.fed, AFTER_43_MINUTES);
});

test("a map run of „Zbocze — chata” with a working „pemikan” and „polewka ziołowa” comes back from a save the same and goes on the same", () => {
  // invariant: save-version
  const ready = completedByAll({
    ...READY,
    solvedMaps: [...READY.solvedMaps, "slopeHut"],
  });
  const sent = send(ready, { mapId: "slopeHut", characterId: 1 }, T).state;
  assert.equal(sent.run.fed.length, 3, "precondition: three residents");
  const state = withSaveTime(
    setPaused(
      {
        ...sent,
        run: {
          ...sent.run,
          dish: { item: "herbBroth", minutesLeft: 200 },
          fed: [
            { satiety: 28, dish: null },
            { satiety: 88, dish: { item: "pemmican", minutesLeft: 300 } },
            { satiety: 90, dish: { item: "herbBroth", minutesLeft: 240 } },
          ],
        },
      },
      true,
    ).state,
    T,
  );
  const back = reloaded(state);
  assert.deepEqual(back.run, state.run);

  const [went, wentBack] = [state, back].map(
    (from) => advanceMinutes({ ...from, paused: false }, 40).state,
  );
  assert.deepEqual(wentBack.run, went.run);
  assert.deepEqual(wentBack.run.dish, { item: "herbBroth", minutesLeft: 160 });
  // By hand: 28 - 0.6 * 40 = 4, 88 - 0.15 * 40 = 82 and 90 - 0.6 * 40 = 66.
  assert.deepEqual(wentBack.run.fed, [
    { satiety: 4, dish: null },
    { satiety: 82, dish: { item: "pemmican", minutesLeft: 260 } },
    { satiety: 66, dish: { item: "herbBroth", minutesLeft: 200 } },
  ]);
});

test("the document with those fed in both map runs loads into the game it holds and saves back", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  const loaded = loadSavedGame(structuredClone(WITH_FED));
  assert.deepEqual(loaded, { ok: true, state: WITH_FED.game });
  assert.deepEqual(savedGame(loaded.state), WITH_FED);
});

for (const [place, pick] of RUNS) {
  test(`those fed at the edges of what they admit load as they stand in ${place}`, () => {
    // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
    for (const fed of [
      [
        { satiety: 0, dish: { item: "mushroomsWithBerries", minutesLeft: 1 } },
        { satiety: 100, dish: { item: "mossBrew", minutesLeft: 100_000 } },
      ],
      [
        { satiety: 150, dish: null },
        { satiety: 29.8, dish: null },
      ],
    ]) {
      const { loaded } = loadedAfter(pick, (run) => (run.fed = fed));
      assert.equal(loaded.ok, true, JSON.stringify(fed));
      assert.deepEqual(pick(loaded.state).fed, fed);
    }
  });

  test(`those fed badly formed, missing or not as the data of the map hold them are refused in ${place}`, () => {
    // invariant: save-version
    // decision: D-213 "The load refuses a document only where it is badly formed"
    const full = { satiety: 100, dish: null };
    const dish = (value) => [{ satiety: 100, dish: value }, full];
    const refused = {
      "none on a map with them": null,
      "an empty list": [],
      "one person too few": [full],
      "one person too many": [full, full, full],
      "no list": { 0: full, 1: full, length: 2 },
      "a gap in place of one": [full, null],
      "a person by name": [{ ...full, person: "oldMan" }, full],
      "a person with no satiety": [{ dish: null }, full],
      "a person with no dish named": [{ satiety: 100 }, full],
      "a satiety under 0": [{ satiety: -0.1, dish: null }, full],
      "a satiety as text": [{ satiety: "50", dish: null }, full],
      "no satiety": [full, { satiety: null, dish: null }],
      "a food that is no dish": dish({ item: "berry", minutesLeft: 5 }),
      "an unknown dish": dish({ item: "noSuchThing", minutesLeft: 5 }),
      "a dish of 0 minutes": dish({
        item: "mushroomsWithBerries",
        minutesLeft: 0,
      }),
      "a dish of a part of a minute": dish({
        item: "mushroomsWithBerries",
        minutesLeft: 1.5,
      }),
      "a dish of no minutes": dish({ item: "mushroomsWithBerries" }),
    };
    for (const [name, fed] of Object.entries(refused))
      assert.deepEqual(
        loadedAfter(pick, (run) => (run.fed = fed)).loaded,
        { ok: false, reason: "shape" },
        name,
      );
  });

  test(`a count of the fed that is no whole number from 0 to the minute is refused in ${place}, and one at the minute loads`, () => {
    // invariant: save-version
    // The manual run of the document stands in minute 212 and the loop's in minute 42.
    const minute = place === "the manual map run" ? 212 : 42;
    const counted = (count) =>
      loadedAfter(pick, (run) => {
        run.fedStreak = count;
        if (Object.hasOwn(run, "longestFedStreak")) run.longestFedStreak = 212;
      }).loaded;
    for (const count of [0, minute]) assert.equal(counted(count).ok, true);
    for (const count of [-1, 1.5, "1", null, minute + 1])
      assert.deepEqual(
        counted(count),
        { ok: false, reason: "shape" },
        String(count),
      );
  });

  test(`those fed on a map whose data hold none are refused in ${place}`, () => {
    // invariant: save-version
    const document = structuredClone(DOCUMENT);
    const run = pick(document.game);
    assert.equal(run.fed, null, "precondition: a map with nobody to feed");
    for (const fed of [[], structuredClone(pick(WITH_FED.game).fed)]) {
      run.fed = fed;
      assert.deepEqual(loadSavedGame(document), {
        ok: false,
        reason: "shape",
      });
    }
  });

  test(`no value in place of those fed, of a part of them or of their count throws out of the load in ${place}`, () => {
    // invariant: save-version
    const puts = [
      (run, value) => (run.fed = value),
      (run, value) => (run.fed[1] = value),
      (run, value) => (run.fed[1].satiety = value),
      (run, value) => (run.fed[0].dish = value),
      (run, value) => (run.fed[0].dish = { item: value, minutesLeft: 5 }),
      (run, value) =>
        (run.fed[0].dish = { item: "berrySoup", minutesLeft: value }),
      (run, value) => (run.fedStreak = value),
    ];
    for (const put of puts)
      for (const value of HOSTILE_VALUES) {
        const { loaded } = loadedAfter(pick, (run) => put(run, value));
        if (!loaded.ok) assert.equal(loaded.reason, "shape");
      }
    for (const key of ["fed", "fedStreak"])
      assert.deepEqual(
        loadedAfter(pick, (run) => delete run[key]).loaded,
        { ok: false, reason: "shape" },
        key,
      );
  });
}

test("the longest stretch of the fed is refused under the present one, above the minute and as no whole number", () => {
  // decision: D-369 "The load refuses one that lies below the count going on or above the game minute."
  // invariant: save-version
  const manual = RUNS[0][1];
  const held = (fedStreak, longest) =>
    loadedAfter(manual, (run) => {
      run.fedStreak = fedStreak;
      run.longestFedStreak = longest;
    }).loaded;
  // The manual run stands in minute 212.
  for (const [present, longest] of [
    [0, 0],
    [30, 30],
    [30, 212],
  ])
    assert.equal(held(present, longest).ok, true, `${present}, ${longest}`);
  for (const [present, longest] of [
    [30, 29],
    [0, 213],
    [0, -1],
    [0, 1.5],
    [0, "1"],
    [0, null],
    [0, undefined],
  ])
    assert.deepEqual(
      held(present, longest),
      { ok: false, reason: "shape" },
      `${present}, ${longest}`,
    );
  // The run of a loop keeps no record, so the longest stretch is a foreign key in it.
  assert.deepEqual(
    loadedAfter(RUNS[1][1], (run) => (run.longestFedStreak = 42)).loaded,
    { ok: false, reason: "shape" },
  );
});

test("a saved walk to those fed holds the target tile of its step, a feeding holds none, and only a food is given", () => {
  // decision: D-443 "Those fed on a map are no item of the data either, so „Idź — podopieczni” keeps a kind of its own"
  // decision: D-443 "Those fed on a map are no item of the data either, so „Idź — podopieczni” keeps a kind of its own, while „Nakarm” takes the items that hold the property of a food"
  // invariant: save-version
  const under = (action, stepTo) =>
    loadedAfter(RUNS[0][1], (run) => {
      run.current.activity.action = action;
      run.current.stepTo = stepTo;
    }).loaded;
  const WALK = { kind: "walkToWanderers" };
  const FEED = { kind: "feed", item: "mushroomsWithBerries" };
  const beside = { q: 2, r: 1 };
  assert.deepEqual(under(WALK, beside).state?.run.current.stepTo, beside);
  assert.deepEqual(under(FEED, null).state?.run.current.activity.action, FEED);
  for (const [action, stepTo] of [
    [WALK, null],
    [FEED, beside],
    [{ kind: "feed", item: "bandage" }, null],
    [{ kind: "feed" }, null],
  ])
    assert.deepEqual(
      under(action, stepTo),
      { ok: false, reason: "shape" },
      JSON.stringify(action),
    );
});
