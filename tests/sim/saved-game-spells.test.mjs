// What the spells leave in the game state and in the saved game state: Otulina of a map run and of the
// result of an encounter, held as the whole game minutes left of it or, with „Druga skóra”, the blows
// left; the result of an encounter that „Podmuch” ended in flight; a turn of the creature lost to
// „Zawierucha”; and the nature energy the turns of an encounter left. The expectations come from D-58
// (Otulina gives 60 minutes, ends with the map run, and with „Druga skóra” breaks after 3 blows), D-146
// (the flight is a result of its own, other than the leaving of the creature at the limit of turns),
// D-140 (the creature loses its next two turns to „Zawierucha”), D-141 (the turns take the nature
// energy), D-206 (a document of another version is discarded whole) and D-213 (a crafted document is
// refused, and no value a document can hold makes the load throw) in foundations/decisions.md, and the
// ranges from the data: „Dłuższa otulina” lengthens Otulina by 20 minutes for each of its two ranks,
// and the cap of the nature energy is 100.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  restart,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const KICKING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "kick" },
});

/** Ala, created in a game that knows everything and has solved Skraj lasu, sent to Las to kick. */
function sentToKick() {
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return send(
    {
      ...state,
      programs: [{ ...state.programs[0], program: KICKING }],
    },
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
}

/** The turn of an encounter in which the creature lost its turn to „Zawierucha” and the character did nothing. */
const LOST_TURN = { creatureAction: { kind: "lost" }, characterAction: null };

/**
 * The saved document of the current version of a game state the game made — Ala sent to Las to kick,
 * a fight with the wolf resolved in its game minute 0 as her map run's last combat — with what the
 * spells leave written into it by hand: the map run holds an Otulina of 40 minutes, and the result of
 * its last encounter an Otulina of 2 blows, 62.5 nature energy, the flight as its result and a turn
 * the wolf lost after its turns. The load reads none of these against the turns, so the state is one
 * no turn above leads to, and the load takes it all the same. The map run goes on, so the document
 * holds it paused, as the load gives it back.
 */
function documentWithSpells() {
  const sent = sentToKick();
  const result = resolveCombat(sent.run, "wolf", KICKING);
  const document = JSON.parse(
    JSON.stringify(
      savedGame(
        withSaveTime(
          {
            ...sent,
            paused: true,
            run: {
              ...sent.run,
              lastCombat: {
                creatureId: "wolf",
                attackMinute: 0,
                resolveMinute: 0,
                result,
              },
            },
          },
          SAVE_MS,
        ),
      ),
    ),
  );
  const { run } = document.game;
  run.wrap = { kind: "timed", minutesLeft: 40 };
  const fought = run.lastCombat.result;
  fought.outcome = "characterFled";
  fought.exchanges.push(structuredClone(LOST_TURN));
  fought.natureEnergy = 62.5;
  fought.wrap = { kind: "lasting", blowsLeft: 2 };
  return document;
}

/** The result of the last encounter of the document's map run. */
const fought = (game) => game.run.lastCombat.result;

/** The document of `documentWithSpells` with `change` made to its game in place. */
function changed(change) {
  const document = documentWithSpells();
  change(document.game);
  return document;
}

/** The two places of the document that hold an Otulina, by name. */
const WRAP_AT = {
  "the map run": {
    get: (game) => game.run.wrap,
    set: (game, value) => (game.run.wrap = value),
    remove: (game) => delete game.run.wrap,
  },
  "the result of the last encounter": {
    get: (game) => fought(game).wrap,
    set: (game, value) => (fought(game).wrap = value),
    remove: (game) => delete fought(game).wrap,
  },
};

function assertRefused(name, document, reason) {
  let result;
  assert.doesNotThrow(() => {
    result = loadSavedGame(document);
  }, `${name}: the load threw`);
  assert.deepEqual(result, { ok: false, reason }, name);
}

function assertLoads(name, document) {
  assert.deepEqual(
    loadSavedGame(document),
    { ok: true, state: document.game },
    name,
  );
}

// invariant: save-version
// Catches a field of the spells the save writes and the load does not read, reads loosely or drops,
// so that an Otulina, a flight, a lost turn or the energy a fight left is lost at the first reload.
test("a document of the current version holding an Otulina of minutes, one of blows, a flight and a lost turn loads into the same state", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  const document = documentWithSpells();
  assert.equal(document.version, SAVED_GAME_VERSION);
  assertLoads("the document", structuredClone(document));
  const { state } = loadSavedGame(structuredClone(document));
  assert.deepEqual(state.run.wrap, { kind: "timed", minutesLeft: 40 });
  const result = state.run.lastCombat.result;
  assert.deepEqual(result.wrap, { kind: "lasting", blowsLeft: 2 });
  assert.equal(result.outcome, "characterFled");
  assert.equal(result.natureEnergy, 62.5);
  assert.deepEqual(result.exchanges.at(-1), LOST_TURN);
  // The other way round, and with no Otulina left in the result.
  assertLoads(
    "an Otulina of blows in the map run, and none in the result",
    changed((game) => {
      game.run.wrap = { kind: "lasting", blowsLeft: 3 };
      fought(game).wrap = null;
    }),
  );
});

// invariant: save-version
test("Otulina and the nature energy of a result load at the edges of their ranges", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  for (const [place, { set }] of Object.entries(WRAP_AT)) {
    const edges = {
      "one minute left": { kind: "timed", minutesLeft: 1 },
      // 60 minutes of „Otul” and 20 more for each of the two ranks of „Dłuższa otulina”.
      "100 minutes left, the most the data give": {
        kind: "timed",
        minutesLeft: 100,
      },
      "one blow left": { kind: "lasting", blowsLeft: 1 },
      "3 blows left, those of „Druga skóra”": {
        kind: "lasting",
        blowsLeft: 3,
      },
      "no Otulina": null,
    };
    for (const [name, wrap] of Object.entries(edges))
      assertLoads(
        `${name}, in ${place}`,
        changed((game) => set(game, wrap)),
      );
  }
  for (const energy of [0, 100, 0.000001])
    assertLoads(
      `the nature energy ${energy} of a result`,
      changed((game) => (fought(game).natureEnergy = energy)),
    );
});

// invariant: save-version
// D-206: the document of version 14 is discarded whole, whatever it holds; its map runs and the results
// of their encounters hold no Otulina and the results no nature energy, and its record of a manual map
// run no minutes of „Otul”, „Wyczuj” or „Odnów”. Version 15 is the one after it.
test("a document of version 14 is refused as version, whatever its game holds", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.equal(SAVED_GAME_VERSION, 15);
  assertRefused(
    "the game of the current version held under version 14",
    { ...documentWithSpells(), version: 14 },
    "version",
  );
  const withoutSpells = changed((game) => {
    delete game.run.wrap;
    delete fought(game).wrap;
    delete fought(game).natureEnergy;
    fought(game).outcome = "creatureDeparted";
    fought(game).exchanges.pop();
    for (const kind of ["wrap", "sense", "renew"]) {
      game.run.minutesByAction.explore += game.run.minutesByAction[kind];
      delete game.run.minutesByAction[kind];
    }
  });
  assertRefused(
    "a game of the shape of version 14 under version 14",
    { ...withoutSpells, version: 14 },
    "version",
  );
  assertRefused(
    "a game of the shape of version 14 under the current version",
    withoutSpells,
    "shape",
  );
});

// invariant: save-version
// Catches a load that admits an Otulina whose minutes or blows are no whole numbers of their ranges or
// of the other form, a result off its closed list, a lost turn with a key missing or one more, or an
// energy of a result beyond its cap, so that a crafted save gives a mage warmth or energy the game
// never gives.
test("a crafted Otulina, result, lost turn or nature energy of a result is refused whole as shape", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  assert.equal(
    loadSavedGame(documentWithSpells()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  const wraps = {
    // Whole minutes from 1 up to the 100 the data give at most.
    "no minute left": { kind: "timed", minutesLeft: 0 },
    "minutes left below 0": { kind: "timed", minutesLeft: -1 },
    "fractional minutes left": { kind: "timed", minutesLeft: 39.5 },
    "101 minutes left, one beyond the most": {
      kind: "timed",
      minutesLeft: 101,
    },
    "minutes left beyond the safe integers": {
      kind: "timed",
      minutesLeft: 2 ** 53,
    },
    "minutes left not a number": { kind: "timed", minutesLeft: NaN },
    "minutes left infinite": { kind: "timed", minutesLeft: Infinity },
    "minutes left as text": { kind: "timed", minutesLeft: "40" },
    "minutes left of none": { kind: "timed", minutesLeft: null },
    // Whole blows from 1 up to the 3 of „Druga skóra”.
    "no blow left": { kind: "lasting", blowsLeft: 0 },
    "blows left below 0": { kind: "lasting", blowsLeft: -1 },
    "fractional blows left": { kind: "lasting", blowsLeft: 1.5 },
    "4 blows left, one beyond „Druga skóra”": { kind: "lasting", blowsLeft: 4 },
    "blows left beyond the safe integers": {
      kind: "lasting",
      blowsLeft: 2 ** 53,
    },
    "blows left not a number": { kind: "lasting", blowsLeft: NaN },
    "blows left as text": { kind: "lasting", blowsLeft: "2" },
    // The closed list of the two forms, each with its own key alone.
    "a form off the list": { kind: "warm", minutesLeft: 40 },
    "a form every object inherits": { kind: "toString", minutesLeft: 40 },
    "no form": { minutesLeft: 40 },
    "minutes of the form of blows": { kind: "lasting", minutesLeft: 2 },
    "blows of the form of minutes": { kind: "timed", blowsLeft: 2 },
    "minutes and blows together": {
      kind: "timed",
      minutesLeft: 40,
      blowsLeft: 2,
    },
    "minutes with a key added": {
      kind: "timed",
      minutesLeft: 40,
      castAt: 12,
    },
    "an Otulina as a number": 40,
    "an Otulina as a list": [{ kind: "timed", minutesLeft: 40 }],
    "an Otulina as true": true,
    "an Otulina as an empty object": {},
  };
  for (const [place, { set, remove }] of Object.entries(WRAP_AT)) {
    for (const [name, wrap] of Object.entries(wraps))
      assertRefused(
        `${name}, in ${place}`,
        changed((game) => set(game, structuredClone(wrap))),
        "shape",
      );
    assertRefused(
      `an Otulina with an own __proto__, in ${place}`,
      changed((game) => {
        const wrap = { kind: "timed", minutesLeft: 40 };
        Object.defineProperty(wrap, "__proto__", {
          value: { blowsLeft: 2 },
          enumerable: true,
          writable: true,
          configurable: true,
        });
        set(game, wrap);
      }),
      "shape",
    );
    assertRefused(`no Otulina key, in ${place}`, changed(remove), "shape");
  }
  const others = {
    // The result of an encounter, from its closed list.
    "a result off the list": (game) => (fought(game).outcome = "fled"),
    "a result every object inherits": (game) =>
      (fought(game).outcome = "toString"),
    "a result of none": (game) => (fought(game).outcome = null),
    // The lost turn: the kind alone, and the character's action as any turn holds it.
    "a lost turn without its kind": (game) =>
      (fought(game).exchanges.at(-1).creatureAction = {}),
    "a lost turn with a key added": (game) =>
      (fought(game).exchanges.at(-1).creatureAction = {
        kind: "lost",
        damage: 7,
      }),
    "a lost turn with the health of the character": (game) =>
      (fought(game).exchanges.at(-1).creatureAction = {
        kind: "lost",
        characterHealth: 93,
      }),
    "a lost turn of another name": (game) =>
      (fought(game).exchanges.at(-1).creatureAction = { kind: "skipped" }),
    "a lost turn as text": (game) =>
      (fought(game).exchanges.at(-1).creatureAction = "lost"),
    "a turn without the creature's action": (game) =>
      delete fought(game).exchanges.at(-1).creatureAction,
    // The nature energy the turns left, from 0 up to the cap of the data, 100.
    "the energy of a result above its cap": (game) =>
      (fought(game).natureEnergy = 100.5),
    "the energy of a result below 0": (game) =>
      (fought(game).natureEnergy = -0.5),
    "the energy of a result not a number": (game) =>
      (fought(game).natureEnergy = NaN),
    "the energy of a result infinite": (game) =>
      (fought(game).natureEnergy = Infinity),
    "the energy of a result as text": (game) =>
      (fought(game).natureEnergy = "62.5"),
    "the energy of a result of none": (game) =>
      (fought(game).natureEnergy = null),
    "a result without its energy": (game) => delete fought(game).natureEnergy,
    "a result with a key of the flight added": (game) =>
      (fought(game).fled = true),
    "a map run with a key of the flight added": (game) =>
      (game.run.fledAt = 0),
  };
  for (const [name, change] of Object.entries(others))
    assertRefused(name, changed(change), "shape");
});

const HOSTILE_VALUES = [
  null,
  true,
  0,
  -1,
  1.5,
  2 ** 53,
  "",
  "timed",
  "lost",
  [],
  [null],
  {},
  { kind: "timed" },
  { kind: "lasting" },
  { kind: "lost", kind2: 1 },
  { toString: 1, valueOf: 1 },
  { kind: { toString: 1, valueOf: 1 } },
  JSON.parse('{"__proto__":null}'),
  JSON.parse('{"kind":"timed","minutesLeft":40,"__proto__":{}}'),
];

/** Each place under `value`, as the path of keys after `path` that leads to it. */
function placesIn(value, path) {
  if (typeof value !== "object" || value === null) return [];
  return Object.keys(value).flatMap((key) => [
    [...path, key],
    ...placesIn(value[key], [...path, key]),
  ]);
}

/** A copy of `document` with `edit` applied to the object holding the place `path` ends at. */
function editedAt(document, path, edit) {
  const copy = structuredClone(document);
  let holder = copy;
  for (const key of path.slice(0, -1)) holder = holder[key];
  edit(holder, path.at(-1));
  return copy;
}

// invariant: save-version
// Fault: a value of what the spells leave that no JSON rule stops makes the reading throw something
// other than its own refusal, and the player gets „Spróbuj ponownie” for a damaged save for good.
test("no value a document can hold, at any place of what the spells leave, throws out of the load", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithSpells();
  const result = ["game", "run", "lastCombat", "result"];
  const lost = [
    ...result,
    "exchanges",
    String(fought(document.game).exchanges.length - 1),
  ];
  const roots = [
    ["game", "run", "wrap"],
    [...result, "wrap"],
    [...result, "natureEnergy"],
    [...result, "outcome"],
    lost,
  ];
  const valueAt = (path) => path.reduce((holder, key) => holder[key], document);
  const places = roots.flatMap((root) => [
    root,
    ...placesIn(valueAt(root), root),
  ]);
  assert.ok(places.length >= 10, "precondition: the sweep reaches the spells");
  for (const path of places) {
    const label = path.join(".");
    for (const hostile of HOSTILE_VALUES)
      assert.doesNotThrow(
        () =>
          loadSavedGame(
            editedAt(document, path, (holder, key) => {
              holder[key] = structuredClone(hostile);
            }),
          ),
        label,
      );
    assert.doesNotThrow(
      () =>
        loadSavedGame(
          editedAt(document, path, (holder, key) => {
            delete holder[key];
          }),
        ),
      `${label} removed`,
    );
  }
});

// Catches a map run that starts with an Otulina, or a restart that carries the Otulina of the map run
// before into the new one.
test("a new map run, a sent one and a restarted one start with no Otulina, whatever the map run before held", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  const { run } = newMapRun(MAPS.forest, 1, KICKING, {
    mapId: "forest",
    characterId: 1,
  });
  assert.equal(run.wrap, null);
  const sent = sentToKick();
  assert.equal(sent.run.wrap, null);
  for (const wrap of [
    { kind: "timed", minutesLeft: 40 },
    { kind: "lasting", blowsLeft: 2 },
  ]) {
    const again = restart({ ...sent, run: { ...sent.run, wrap } }).state;
    assert.equal(again.run.seed, sent.run.seed, "precondition: the same seed");
    assert.equal(again.run.wrap, null, wrap.kind);
  }
});

// Catches a result of the turns that drops the nature energy or the Otulina, or shares the Otulina with
// the map run, and a map run that loses them when the turns resolve.
test("the result of the turns holds the nature energy and the Otulina as the map run held them, and the map run holds them after the turns", () => {
  const sent = sentToKick();
  const wrap = { kind: "lasting", blowsLeft: 2 };
  const fighting = {
    ...sent.run,
    natureEnergy: 37.5,
    wrap,
    current: null,
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 },
    lastCombat: {
      creatureId: "wolf",
      attackMinute: 0,
      resolveMinute: 1,
      result: null,
    },
  };
  const result = resolveCombat(fighting, "wolf", KICKING);
  assert.equal(result.natureEnergy, 37.5);
  assert.deepEqual(result.wrap, { kind: "lasting", blowsLeft: 2 });
  assert.notEqual(result.wrap, wrap, "the result shares no Otulina");
  const after = stepMinute(fighting, MAPS.forest, KICKING).run;
  assert.equal(after.activeCombat, null, "precondition: the fight resolved");
  assert.equal(after.natureEnergy, 37.5);
  assert.deepEqual(after.wrap, { kind: "lasting", blowsLeft: 2 });
  assert.deepEqual(after.lastCombat.result.wrap, after.wrap);
  assert.deepEqual(wrap, { kind: "lasting", blowsLeft: 2 }, "input unchanged");
  const none = resolveCombat({ ...fighting, wrap: null }, "wolf", KICKING);
  assert.equal(none.wrap, null);
});
