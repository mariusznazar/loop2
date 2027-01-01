// The journey in the saved game: what the save writes and the strict load gives back, a journey that runs
// on after a load as if there had been none, and the journeys the load refuses (D-206, D-212, D-213).
import assert from "node:assert/strict";
import { test } from "node:test";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  passJourneyTime,
  restartJourney,
  setJourneyPaused,
  settleJourneyDeath,
} from "../../dist/browser/sim/journey.js";
import {
  isRevealed,
  readJourneyWorld,
  revealedTile,
  takeJourneyPieces,
} from "../../dist/browser/sim/journey-world.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  always,
  atCamp,
  practised,
  rule,
  setOff,
  T,
  toItsEnd,
  tripProgram,
} from "./journey-fixture.mjs";
import {
  HOSTILE_VALUES,
  JOURNEY,
  placesIn,
  WITH_JOURNEY,
} from "./saved-game-fixture.mjs";
import { JOURNEY_DOCUMENTS } from "./saved-game-documents.mjs";

const HOUR_MS = 3_600_000;

/** Builds and lights a campfire, then explores and gathers its tile bare, then walks on. */
const PROGRAM = tripProgram(
  {
    take: [{ item: "stick", count: 12 }],
    bring: [{ item: "berry", count: 5 }],
  },
  always({ kind: "craftCampfire" }),
  always({ kind: "lightCampfire" }),
  always({ kind: "explore" }),
  always({ kind: "gather", resource: "stick" }),
  always({ kind: "gather", resource: "berry" }),
  always({ kind: "wander" }),
);

const FEW_BERRIES = { kind: "itemBelow", item: "berry", value: 3 };

/** Gathers berries, exploring and walking on for them, and comes back once it has 3. */
const GATHERER = tripProgram(
  { bring: [{ item: "berry", count: 5 }] },
  rule(FEW_BERRIES, { kind: "gather", resource: "berry" }),
  rule(FEW_BERRIES, { kind: "explore" }),
  rule(FEW_BERRIES, { kind: "wander" }),
  always({ kind: "walkToCamp" }),
);

/** The text a save keeps of `state`, read back as the load reads it after the page was closed. */
function afterALoad(state) {
  const text = JSON.stringify(savedGame(withSaveTime(state, T)));
  const loaded = loadSavedGame(JSON.parse(text));
  assert.equal(loaded.ok, true, "precondition: the save loads");
  return loaded.state;
}

/** `state` one game minute on, going on after the pause of a discovery. */
const minuteOn = (state) =>
  advanceJourney(setJourneyPaused(state, false).state, 1).state;

/** A copy of `WITH_JOURNEY` with `change` applied to its journey and its game. */
function edited(change) {
  const document = structuredClone(WITH_JOURNEY);
  change(document.game.journey, document.game);
  return document;
}

const refused = (document, label) =>
  assert.deepEqual(
    loadSavedGame(document),
    { ok: false, reason: "shape" },
    label,
  );

const loads = (document, label) =>
  assert.equal(loadSavedGame(document).ok, true, label);

// invariant: save-version
// decision: D-212 "A journey of a loaded saved game state comes back in the same way: one that goes on stands paused at the game minute of the save until the player resumes it with „Wznów”, and one that ended comes back as it ended, with nothing of its end given or taken a second time."
// decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
test("a journey that goes on loads paused in the state it was saved in, its world, its copy and its counts with it, and saves back", () => {
  const { journey, ...rest } = WITH_JOURNEY.game;
  const loaded = loadSavedGame(structuredClone(WITH_JOURNEY));
  assert.deepEqual(loaded, {
    ok: true,
    state: {
      ...rest,
      journey: { ...journey, world: readJourneyWorld(journey.world) },
    },
  });
  assert.deepEqual(savedGame(loaded.state), WITH_JOURNEY);

  const moving = structuredClone(WITH_JOURNEY);
  moving.game.journey.paused = false;
  assert.deepEqual(loadSavedGame(moving), loaded, "saved without a pause");
});

// invariant: save-version
test("each document with a journey, going on, ended in a death and in a return, loads and saves back", () => {
  for (const [name, document] of Object.entries(JOURNEY_DOCUMENTS)) {
    const loaded = loadSavedGame(structuredClone(document));
    assert.equal(loaded.ok, true, name);
    assert.deepEqual(savedGame(loaded.state), document, name);
  }
});

// invariant: save-version
// decision: D-212 "A journey of a loaded saved game state comes back in the same way: one that goes on stands paused at the game minute of the save until the player resumes it with „Wznów”"
test("a journey saved and loaded in an activity, by a burning campfire and with pieces taken runs on as if there had been no load", () => {
  const { states } = toItsEnd(setOff(atCamp(PROGRAM, { stick: 30 })));
  const firstWhere = (holds) =>
    states.findIndex((state) => holds(state.journey));
  const places = {
    "the first minute": 0,
    "the middle of an activity": firstWhere(
      ({ current, minute }) =>
        current !== null && minute > current.startMinute + 2,
    ),
    "a burning campfire": firstWhere(({ campfires }) =>
      campfires.some(({ minutesLeft }) => minutesLeft > 0),
    ),
    "a tile with pieces taken": firstWhere(
      ({ world }) => world.missing.size > 0,
    ),
    "a tile beside the camp": firstWhere(
      ({ character }) => character.at.q !== 0 || character.at.r !== 0,
    ),
    "the minute before the end": states.length - 2,
  };
  for (const [place, at] of Object.entries(places)) {
    assert.ok(at >= 0, `precondition: the journey comes to ${place}`);
    let state = afterALoad(states[at]);
    assert.equal(state.journey.paused, true, place);
    for (const whole of states.slice(at)) {
      // A load pauses a journey that goes on, and the walk of the test goes on after each pause.
      const paused = whole.journey.paused;
      assert.deepEqual(
        { ...state.journey, paused },
        whole.journey,
        `${place}, minute ${whole.journey.minute}`,
      );
      if (whole === states.at(-1)) break;
      state = minuteOn(state);
    }
    assert.deepEqual(state.team, states.at(-1).team, place);
    assert.deepEqual(state.understanding, states.at(-1).understanding, place);
  }
});

// decision: D-212 "No time that passed between the save and the load moves it."
test("the time between the save and the load does not move a journey, and it moves on from the same part of a second after „Wznów”", () => {
  const going = passJourneyTime(
    setOff(atCamp(PROGRAM, { stick: 30 })),
    10_437,
  ).state;
  assert.equal(going.journey.discovery, null, "precondition: no discovery yet");
  assert.ok(going.journey.realMsCarry > 0, "precondition: a part is carried");
  const loaded = afterALoad(going);
  const later = passJourneyTime(loaded, 24 * HOUR_MS).state;
  assert.deepEqual(later.journey, loaded.journey);
  assert.equal(later.journey.minute, going.journey.minute);
  const resumed = setJourneyPaused(later, false).state;
  assert.deepEqual(
    passJourneyTime(resumed, 5_000).state.journey,
    passJourneyTime(going, 5_000).state.journey,
  );
});

// invariant: save-version
// invariant: death-settled-once
// decision: D-212 "A journey of a loaded saved game state comes back in the same way"
test("a journey ended in a death loads as it ended: the chest, the uses of the resurrection and the character stay as the death left them, and „Zakończ” and „Restart” do what they do without a load", () => {
  const { last } = toItsEnd(setOff(practised(atCamp(PROGRAM, { stick: 30 }))));
  assert.equal(last.journey.death.cause, "hunger", "precondition");
  const settled = settleJourneyDeath(last, T).state;
  assert.equal(settled.team.resurrectionUsesSpent, 1, "precondition");
  const loaded = afterALoad(settled);
  assert.deepEqual(loaded.team, settled.team);
  assert.deepEqual(loaded.journey, settled.journey);
  // Nothing settles the death again, however long the page was closed.
  assert.deepEqual(settleJourneyDeath(loaded, T + HOUR_MS).state, loaded);
  assert.deepEqual(passJourneyTime(loaded, HOUR_MS).state, loaded);
  assert.deepEqual(
    endJourney(loaded).state.team,
    endJourney(settled).state.team,
  );
  assert.deepEqual(
    restartJourney(loaded, T + HOUR_MS).state.journey,
    restartJourney(settled, T + HOUR_MS).state.journey,
  );
});

// invariant: save-version
// decision: D-212 "A journey of a loaded saved game state comes back in the same way"
test("a journey ended in a return loads as it ended: its loot lies in the chest once, and „Zakończ” adds nothing", () => {
  const { last: back } = toItsEnd(setOff(atCamp(GATHERER)));
  assert.ok(back.journey.completion, "precondition: the journey returned");
  const [{ item, count }] = back.journey.deposited;
  assert.deepEqual([item, count > 0], ["berry", true], "precondition");
  const loaded = afterALoad(back);
  assert.deepEqual(loaded.team, back.team);
  assert.equal(loaded.team.chest.pieces.berry, count);
  assert.deepEqual(loaded.journey, back.journey);
  assert.deepEqual(endJourney(loaded).state.team, endJourney(back).state.team);
  assert.equal(endJourney(loaded).state.team.chest.pieces.berry, count);
  assert.deepEqual(
    restartJourney(loaded, T + HOUR_MS).state.journey,
    restartJourney(back, T + HOUR_MS).state.journey,
  );
});

// invariant: save-version
// decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
test("the manual map run and the earning loops load beside a journey as without one", () => {
  const { journey, ...without } = loadSavedGame(
    structuredClone(WITH_JOURNEY),
  ).state;
  assert.ok(journey);
  assert.ok(without.run && Object.keys(without.loops).length > 0);
  const document = structuredClone(WITH_JOURNEY);
  delete document.game.journey;
  assert.deepEqual(loadSavedGame(document).state, without);
});

// invariant: save-version
test("a journey whose character is not in the team, in the manual map run, in a loop or has a stopped loop is refused, also when it ended", () => {
  const ended = (journey) => {
    Object.assign(journey, {
      paused: false,
      discovery: null,
      realMsCarry: 0,
      current: null,
      completion: { minute: JOURNEY.minute },
      deposited: [],
    });
  };
  loads(edited(ended), "precondition: the ended journey loads");
  const characters = {
    "not in the team": 9,
    "in the map run": 1,
    "in a loop": 2,
  };
  for (const [name, id] of Object.entries(characters)) {
    refused(
      edited((journey) => (journey.character.id = id)),
      name,
    );
    refused(
      edited((journey) => {
        ended(journey);
        journey.character.id = id;
      }),
      `${name}, ended`,
    );
  }
  refused(
    edited((_, game) => (game.stoppedLoops[4] = {})),
    "with a stopped loop",
  );
});

/** What a damaged save can hold of the world, each a state the game never writes. */
const REFUSED_WORLDS = {
  "a tile revealed twice": (world) => world.revealed.push(0, 0),
  "the tile of the camp not revealed": (world) => world.revealed.splice(0, 2),
  "a coordinate with no pair": (world) => world.revealed.push(5),
  "a coordinate that is no integer": (world) => world.revealed.push(5, 0.5),
  "a place beyond the safe integers": (world) =>
    world.revealed.push(Number.MAX_SAFE_INTEGER, 0),
  "pieces missing on a tile not revealed": (world) =>
    world.missing.push([2, 0, 1, 0]),
  "pieces missing of a resource not on the tile": (world) =>
    world.missing[0].push(1),
  "a resource of the tile with no count": (world) => world.missing[0].pop(),
  "the same tile missing pieces twice": (world) =>
    world.missing.push([...world.missing[0]]),
  "pieces missing below none": (world) => (world.missing[0][2] = -1),
  "a tile with no piece missing": (world) =>
    world.missing[0].splice(2, 3, 0, 0, 0),
  "a tile with no place": (world) => world.missing.push([1]),
  "a key more": (world) => (world.tiles = []),
};

// invariant: save-version
// decision: D-213 "A second is that of the pieces missing from a tile of a journey's world with the resources the seed puts there (D-1168)"
for (const [name, change] of Object.entries(REFUSED_WORLDS))
  test(`a journey whose world holds ${name} is refused`, () => {
    refused(edited(({ world }) => change(world)));
  });

/** What a damaged save can hold of the journey itself. */
const REFUSED_JOURNEYS = {
  "minutes by action that do not sum to its minute": (journey) =>
    (journey.minutesByAction.explore -= 1),
  // The seed of the journey and not of the world, whose resources the missing pieces agree with.
  "a seed that is not that of its world": (journey) => (journey.seed += 1),
  "a furnace": (journey) =>
    (journey.furnace = {
      at: { q: 1, r: 0 },
      minutesLeft: 0,
      emberMinutesLeft: 0,
    }),
  "someone to feed": (journey) => (journey.fed = []),
  "no count of a rule of its copy": (journey) => (journey.ruleCounts = {}),
  "a count of a rule its copy has not": (journey) =>
    (journey.ruleCounts[2] = 0),
  "a part of a second of a whole minute": (journey) =>
    (journey.realMsCarry = 1000),
  "a mark of a map": (journey) => (journey.mapId = "forest"),
  "a settlement of a completion": (journey) =>
    (journey.completionSettlement = null),
  "a death nobody settled": (journey) => {
    Object.assign(journey, { current: null, paused: false });
    journey.death = { minute: journey.minute, cause: "cold" };
  },
  "no journey under its key": (_, game) => (game.journey = null),
};

// invariant: save-version
for (const [name, change] of Object.entries(REFUSED_JOURNEYS))
  test(`a journey with ${name} is refused`, () => {
    refused(edited(change));
  });

// decision: D-213 "A second is that of the pieces missing from a tile of a journey's world with the resources the seed puts there (D-1168): the document is refused where it counts pieces of a resource that does not lie on the tile, and loads where it counts more than the tile was made with."
test("a character on a tile not revealed and more pieces missing than the tile has load, and nothing lies there then", () => {
  // invariant: save-version
  const away = edited((journey) => (journey.character.at = { q: 40, r: -7 }));
  const { state } = loadSavedGame(away);
  assert.equal(isRevealed(state.journey.world, { q: 40, r: -7 }), false);
  const bare = edited(({ world }) => (world.missing[0][2] = 500));
  const loaded = loadSavedGame(bare);
  assert.equal(loaded.ok, true);
  const tile = revealedTile(loaded.state.journey.world, { q: 1, r: 0 });
  assert.equal(tile.resources.find(({ id }) => id === "stick").stock, 0);
  const taken = takeJourneyPieces(
    loaded.state.journey.world,
    { q: 1, r: 0 },
    "stick",
    1,
  );
  assert.equal(taken.taken ?? 0, 0);
});

// invariant: save-version
// decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
test("no value a document can hold, at any place of a journey, throws out of the load", () => {
  const swept = new Set();
  for (const source of [WITH_JOURNEY, ...Object.values(JOURNEY_DOCUMENTS)]) {
    const document = structuredClone(source);
    // The load reads the journeys of these documents alike, so each place is swept in the first that has it.
    const places = placesIn(document).filter(
      (path) => path[1] === "journey" && !swept.has(path.join(".")),
    );
    for (const path of places) swept.add(path.join("."));
    // One copy serves the sweep, each place put back after its turn, since a copy for each value would
    // take most of the time.
    for (const path of places) {
      const label = path.join(".");
      const key = path.at(-1);
      const holder = path
        .slice(0, -1)
        .reduce((held, name) => held[name], document);
      const stood = holder[key];
      for (const hostile of HOSTILE_VALUES) {
        holder[key] = hostile;
        assert.doesNotThrow(() => loadSavedGame(document), label);
      }
      delete holder[key];
      assert.doesNotThrow(() => loadSavedGame(document), `${label} removed`);
      holder[key] = stood;
    }
  }
  assert.ok(swept.size > 400, "precondition: the sweep reaches the journey");
});

// invariant: save-version
test("each field of a journey is needed: without any one of them the load refuses the save", () => {
  const document = structuredClone(WITH_JOURNEY);
  for (const key of Object.keys(JOURNEY)) {
    const { [key]: taken, ...rest } = document.game.journey;
    assert.notEqual(taken, undefined);
    refused({ ...document, game: { ...document.game, journey: rest } }, key);
  }
});
