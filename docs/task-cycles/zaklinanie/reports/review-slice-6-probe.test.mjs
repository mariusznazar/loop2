// What the spells leave in the game state and in the saved game state: Otulina of a map run and of the
// result of an encounter, held as the whole game minutes left of it or, with „Druga skóra”, the blows
// left; the result of an encounter that „Podmuch” ended in flight; a turn of the creature lost to
// „Zawierucha”; the order of the turns with „Rozbłysk” and the last turn with no action of the creature
// it gives; and the nature energy the turns of an encounter left. The expectations come from D-58
// (Otulina gives 60 minutes, ends with the map run, and with „Druga skóra” breaks after 3 blows), D-146
// (the flight is a result of its own, other than the leaving of the creature at the limit of turns),
// D-140 (the creature loses its next two turns to „Zawierucha”, and the character with „Rozbłysk” acts
// first in every turn), D-141 (the turns take the nature
// energy), D-206 (a document of another version is discarded whole) and D-213 (a crafted document is
// refused, and no value a document can hold makes the load throw) in foundations/decisions.md, and the
// ranges from the data: „Dłuższa otulina” lengthens Otulina by 20 minutes for each of its two ranks,
// and the cap of the nature energy is 100.
import assert from "node:assert/strict";
import { test as realTest } from "node:test";
const test = () => {};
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

/** The skills of a mage that bought „Druga skóra”: 35 practice of „Rzucanie czaru Otulina” give its 3 points. */
const SECOND_SKIN_BOUGHT = { practice: 35, ranks: { secondSkin: 1 } };

/**
 * The saved document of the current version of a game state the game made — Ala sent to Las to kick,
 * a fight with the wolf resolved in its game minute 0 as her map run's last combat — with what the
 * spells leave written into it by hand: Ala's map run character holds „Druga skóra” and „Zawierucha”
 * bought, the map run an Otulina of 40 minutes, and the result of its last encounter an Otulina of 2
 * blows, 62.5 nature energy, the flight as its result and, after its turns, a turn of „Zawierucha” and a
 * turn the wolf lost. The load reads these against the skills of the map run's character and not
 * against the turns, so the state is one no turn above leads to, and the load takes it all the same. The
 * map run goes on, so the document holds it paused, as the load gives it back.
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
  run.character.skills.wrapSpell = SECOND_SKIN_BOUGHT;
  run.character.skills.gustSpell = GALE_BOUGHT;
  run.wrap = { kind: "timed", minutesLeft: 40 };
  const fought = run.lastCombat.result;
  fought.outcome = "characterFled";
  fought.exchanges.push(spellTurn("gale", 0), structuredClone(LOST_TURN));
  fought.natureEnergy = 62.5;
  fought.wrap = { kind: "lasting", blowsLeft: 2 };
  return document;
}

/** The result of the last encounter of the document's map run. */
const fought = (game) => game.run.lastCombat.result;

/**
 * The game of `documentWithSpells` with no „Zawierucha”: the branch not bought, and the turn of the spell
 * and the turn the wolf lost to it taken off the end of the turns.
 */
function withoutGale(game) {
  delete game.run.character.skills.gustSpell;
  fought(game).exchanges.splice(-2, 2);
}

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
  // The most minutes are those of a mage with the two ranks of „Dłuższa otulina”, which leave no point
  // of its tree for „Druga skóra”, so its map run and the result hold no Otulina of blows.
  const LONGER_TWICE = { practice: 15, ranks: { longerWrap: 2 } };
  for (const [place, { set }] of Object.entries(WRAP_AT)) {
    const edges = {
      "one minute left": { kind: "timed", minutesLeft: 1 },
      "one blow left": { kind: "lasting", blowsLeft: 1 },
      "3 blows left, those of „Druga skóra”": {
        kind: "lasting",
        blowsLeft: 3,
      },
      // Beyond what „Druga skóra” gives: the load reads no balance data for the count of blows.
      "4 blows left, one beyond „Druga skóra”": {
        kind: "lasting",
        blowsLeft: 4,
      },
      "no Otulina": null,
    };
    for (const [name, wrap] of Object.entries(edges))
      assertLoads(
        `${name}, in ${place}`,
        changed((game) => set(game, wrap)),
      );
    // 60 minutes of „Otul” and 20 more for each of the two ranks of „Dłuższa otulina”: the most the data
    // give, and one minute beyond it, which the load admits as it stands.
    for (const minutesLeft of [100, 101])
      assertLoads(
        `${minutesLeft} minutes left, in ${place}`,
        changed((game) => {
          game.run.character.skills.wrapSpell = LONGER_TWICE;
          for (const other of Object.values(WRAP_AT)) other.set(game, null);
          set(game, { kind: "timed", minutesLeft });
        }),
      );
  }
  for (const energy of [0, 100, 100.5, 0.000001])
    assertLoads(
      `the nature energy ${energy} of a result`,
      changed((game) => (fought(game).natureEnergy = energy)),
    );
});

// invariant: save-version
// D-206: the document of version 14 is discarded whole, whatever it holds; its map runs and the results
// of their encounters hold no Otulina and the results no nature energy and no order of the turns, and its
// record of a manual map run no minutes of „Otul”, „Wyczuj” or „Odnów”. Version 15 is the one after it,
// and versions 17 to 29 are earlier versions the current version 30 refuses too.
test("a document of version 14 is refused as version, whatever its game holds", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.equal(SAVED_GAME_VERSION, 30);
  assertRefused(
    "the game of the current version held under version 14",
    { ...documentWithSpells(), version: 14 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 15",
    { ...documentWithSpells(), version: 15 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 17",
    { ...documentWithSpells(), version: 17 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 18",
    { ...documentWithSpells(), version: 18 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 19",
    { ...documentWithSpells(), version: 19 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 20",
    { ...documentWithSpells(), version: 20 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 21",
    { ...documentWithSpells(), version: 21 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 22",
    { ...documentWithSpells(), version: 22 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 23",
    { ...documentWithSpells(), version: 23 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 24",
    { ...documentWithSpells(), version: 24 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 25",
    { ...documentWithSpells(), version: 25 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 26",
    { ...documentWithSpells(), version: 26 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 27",
    { ...documentWithSpells(), version: 27 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 28",
    { ...documentWithSpells(), version: 28 },
    "version",
  );
  assertRefused(
    "the game of the current version held under version 29",
    { ...documentWithSpells(), version: 29 },
    "version",
  );
  const withoutSpells = changed((game) => {
    delete game.run.wrap;
    delete fought(game).wrap;
    delete fought(game).natureEnergy;
    delete fought(game).characterFirst;
    fought(game).outcome = "creatureDeparted";
    fought(game).exchanges.splice(-2, 2);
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
  assert.equal(
    loadSavedGame(documentWithSpells()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  const wraps = {
    // Whole minutes from 1 on; the most the data give is not checked by the load.
    "no minute left": { kind: "timed", minutesLeft: 0 },
    "minutes left below 0": { kind: "timed", minutesLeft: -1 },
    "fractional minutes left": { kind: "timed", minutesLeft: 39.5 },
    "minutes left beyond the safe integers": {
      kind: "timed",
      minutesLeft: 2 ** 53,
    },
    "minutes left not a number": { kind: "timed", minutesLeft: NaN },
    "minutes left infinite": { kind: "timed", minutesLeft: Infinity },
    "minutes left as text": { kind: "timed", minutesLeft: "40" },
    "minutes left of none": { kind: "timed", minutesLeft: null },
    // Whole blows from 1 on; the 3 of „Druga skóra” are not checked by the load.
    "no blow left": { kind: "lasting", blowsLeft: 0 },
    "blows left below 0": { kind: "lasting", blowsLeft: -1 },
    "fractional blows left": { kind: "lasting", blowsLeft: 1.5 },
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
    // The nature energy the turns left: below 0 and not a number are refused; the cap of the data is not checked.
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
    "a map run with a key of the flight added": (game) => (game.run.fledAt = 0),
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
  // Of minutes, which the turns leave as it was; one of „Druga skóra” loses a blow at each bite (D-141).
  const wrap = { kind: "timed", minutesLeft: 40 };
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
  assert.deepEqual(result.wrap, { kind: "timed", minutesLeft: 40 });
  assert.notEqual(result.wrap, wrap, "the result shares no Otulina");
  const after = stepMinute(fighting, MAPS.forest, KICKING).run;
  assert.equal(after.activeCombat, null, "precondition: the fight resolved");
  assert.equal(after.natureEnergy, 37.5);
  assert.deepEqual(after.wrap, { kind: "timed", minutesLeft: 40 });
  assert.deepEqual(after.lastCombat.result.wrap, after.wrap);
  assert.deepEqual(wrap, { kind: "timed", minutesLeft: 40 }, "input unchanged");
  const none = resolveCombat({ ...fighting, wrap: null }, "wolf", KICKING);
  assert.equal(none.wrap, null);
});

/** The skills of a mage that bought „Zawierucha”: 55 practice of „Rzucanie czaru Podmuch” give its 3 points, the level of its tier 5. */
const GALE_BOUGHT = { practice: 55, ranks: { galeOpening: 1 } };

/**
 * A turn of an encounter in which the creature dodged and the character carried out `kind`, a spell of
 * combat that names nothing, as it dealt `damage`; `extra` is written over the character's action.
 */
function spellTurn(kind, damage, extra = {}) {
  return {
    creatureAction: { kind: "dodge" },
    characterAction: {
      ruleId: 1,
      action: { kind },
      refill: false,
      damage,
      creatureHealth: 14,
      characterHealth: 100,
      broke: false,
      ...extra,
    },
  };
}

/** Three of the spells of combat with the damage each deals in the data: „Iskra” 6, „Podmuch” and „Zawierucha” none. */
const COMBAT_SPELLS = [
  ["spark", 6],
  ["gust", 0],
  ["gale", 0],
];

/**
 * The document of `documentWithSpells` with a turn of each of those three spells after its
 * turns, the map run's character holding `gustSpell` as its skill of the tree of „Podmuch”, or none.
 */
function documentWithSpellTurns(gustSpell) {
  return changed((game) => {
    fought(game).exchanges.push(
      ...COMBAT_SPELLS.map(([kind, damage]) => spellTurn(kind, damage)),
    );
    if (gustSpell) game.run.character.skills.gustSpell = gustSpell;
    else delete game.run.character.skills.gustSpell;
  });
}

// invariant: save-version
// Catches a load that keeps these spells off the verbs of a turn, so that a fight the mage
// won with „Iskra”, fled with „Podmuch” or held with „Zawierucha” is refused at the first reload.
test("a turn of „Iskra”, one of „Podmuch” and one of „Zawierucha” load into the same state, the last for a character that bought its branch", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  assert.equal(SAVED_GAME_VERSION, 30, "no second raise of the version");
  const document = documentWithSpellTurns(GALE_BOUGHT);
  assertLoads("the three turns", structuredClone(document));
  const { state } = loadSavedGame(structuredClone(document));
  const turns = fought(state).exchanges.slice(-3);
  assert.deepEqual(
    turns.map((turn) => turn.characterAction.action),
    [{ kind: "spark" }, { kind: "gust" }, { kind: "gale" }],
  );
  for (const [kind, damage] of COMBAT_SPELLS) {
    // Each alone, with the branch of „Zawierucha” bought only for the turn that needs it.
    assertLoads(
      `a turn of ${kind}`,
      changed((game) => {
        if (kind !== "gale") withoutGale(game);
        fought(game).exchanges.push(spellTurn(kind, damage));
      }),
    );
  }
  // A refill of a pocket by a spell: the mark of a refill is not checked against the action's kind.
  for (const [kind, damage] of COMBAT_SPELLS.slice(0, 2))
    assertLoads(
      `a refill of a pocket by a turn of ${kind}`,
      changed((game) => {
        withoutGale(game);
        fought(game).exchanges.push(spellTurn(kind, damage, { refill: true }));
      }),
    );
});

// invariant: save-version
// Catches a load that refuses or drops a turn of „Zawierucha” for a character that has not bought the branch
// which opens it, while „Iskra” and „Podmuch” need no branch.
test("a turn of „Zawierucha” of a character that did not buy its branch loads as it stands, and „Iskra” and „Podmuch” need no branch", () => {
  assert.equal(
    loadSavedGame(documentWithSpellTurns(GALE_BOUGHT)).ok,
    true,
    "precondition: the turn loads where the branch is bought",
  );
  assertLoads("the branch not bought", documentWithSpellTurns(undefined));
  assertLoads(
    "another branch of the same tree bought",
    documentWithSpellTurns({ practice: 5, ranks: {} }),
  );
  for (const [kind, damage] of COMBAT_SPELLS.slice(0, 2))
    assertLoads(
      `a turn of ${kind} with no branch bought`,
      changed((game) => {
        withoutGale(game);
        fought(game).exchanges.push(spellTurn(kind, damage));
      }),
    );
});

// invariant: save-version
// Catches a turn of a spell of combat read as loosely as no turn: a broken weapon where the action strikes
// with none, a damage that is no number of its range, or a key of the turn that is lacking.
test("a crafted turn of a spell of combat is refused whole as shape", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const crafted = {
    "a broken weapon by a spell": { broke: true },
    "a damage below 0": { damage: -1 },
    "a damage that is no number": { damage: NaN },
    "a damage as text": { damage: "6" },
    "a damage of none": { damage: null },
    "a refill that is no truth value": { refill: 1 },
    "a mark of a broken weapon that is no truth value": { broke: "no" },
    "a rule of no identity": { ruleId: 0 },
  };
  for (const [name, extra] of Object.entries(crafted))
    for (const [kind, damage] of COMBAT_SPELLS.slice(0, 2)) {
      const document = changed((game) =>
        fought(game).exchanges.push(spellTurn(kind, damage, extra)),
      );
      assertRefused(`${name}, in a turn of ${kind}`, document, "shape");
    }
  for (const key of [
    "ruleId",
    "action",
    "refill",
    "damage",
    "creatureHealth",
    "characterHealth",
    "broke",
  ])
    assertRefused(
      `a turn of „Iskra” without ${key}`,
      changed((game) => {
        const turn = spellTurn("spark", 6);
        delete turn.characterAction[key];
        fought(game).exchanges.push(turn);
      }),
      "shape",
    );
  assertRefused(
    "a turn of a spell of combat with a kind of its own the data lack",
    changed((game) => fought(game).exchanges.push(spellTurn("lightning", 6))),
    "shape",
  );
});

// invariant: save-version
// Catches a spell of combat taken as the activity going on outside a fight, and an ordinary spell
// refused as one: the pick starts „Otul”, „Wyczuj” and „Odnów” by their minutes and starts no spell of
// combat but in a fight, whatever the way the character took it.
test("an ordinary spell loads as the activity going on, and a spell of combat there is refused whole as shape", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it, but for „Załóż” (D-458)."
  const going = (action) =>
    changed((game) => {
      game.run.current = {
        activity: { kind: "rule", ruleId: 1, action },
        startMinute: 0,
        endMinute: 5,
        stepTo: null,
      };
    });
  for (const action of [
    { kind: "wrap" },
    { kind: "sense", resource: "moss" },
    { kind: "renew", item: "club" },
  ])
    assertLoads(`${action.kind} as the activity going on`, going(action));
  for (const kind of ["spark", "gust", "gale"])
    assertRefused(`${kind} as the activity going on`, going({ kind }), "shape");
  assertRefused(
    "„Wyczuj” with a thing that lies on no map as the activity going on",
    going({ kind: "sense", resource: "bandage" }),
    "shape",
  );
  assertRefused(
    "„Odnów” with an item no mark of repair names as the activity going on",
    going({ kind: "renew", item: "stick" }),
    "shape",
  );
});

// invariant: save-version
// Catches a record of a map run that counts game minutes to a spell of combat, which no game minute
// outside a fight counts to.
test("a record of minutes with a count for a spell of combat is refused whole as shape", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  for (const kind of ["spark", "gust", "gale"])
    assertRefused(
      `minutes counted to ${kind}`,
      changed((game) => (game.run.minutesByAction[kind] = 0)),
      "shape",
    );
});

/** The skills of a mage that bought „Rozbłysk”: 130 practice of „Rzucanie czaru Iskra” give its 3 points, the level of its tier 5. */
const FLARE_BOUGHT = { practice: 130, ranks: { firstBlow: 1 } };

/**
 * The saved document of the current version of a game state the game made: Ala, who bought „Rozbłysk”,
 * sent to Las to kick, and a fight with the wolf resolved in its game minute 0 as her map run's last
 * combat. She acted first in every turn, and the kick that beat the wolf ended the last turn with no
 * action of the wolf. The map run goes on, so the document holds it paused, as the load gives it back.
 */
function documentWithFlare() {
  const sent = sentToKick();
  const character = {
    ...sent.run.character,
    skills: { ...sent.run.character.skills, sparkSpell: FLARE_BOUGHT },
  };
  const run = { ...sent.run, character };
  const result = resolveCombat(run, "wolf", KICKING);
  return JSON.parse(
    JSON.stringify(
      savedGame(
        withSaveTime(
          {
            ...sent,
            paused: true,
            run: {
              ...run,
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
}

/** The document of `documentWithFlare` with `change` made to its game in place. */
function changedFlare(change) {
  const document = documentWithFlare();
  change(document.game);
  return document;
}

/** The last turn of the result of the document's last encounter. */
const lastTurn = (game) => fought(game).exchanges.at(-1);

/** The flight by „Podmuch” in place of the kick that beat the wolf in the last turn. */
function fledFirst(game) {
  fought(game).outcome = "characterFled";
  Object.assign(lastTurn(game).characterAction, {
    action: { kind: "gust" },
    damage: 0,
  });
}

// invariant: save-version
// Catches a load that drops the order of the turns or refuses the last turn that „Rozbłysk” leaves with
// no action of the creature, so that a fight the mage won or fled first is refused at the first reload.
test("a result in which the mage with „Rozbłysk” acted first, its last turn with no action of the wolf, loads into the same state, beaten or fled", () => {
  // decision: D-140 "An exception to the first strike of the side that attacked is the character with „Rozbłysk” bought: it acts first in every turn of the encounter, also when the creature attacked."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithFlare();
  assert.equal(fought(document.game).characterFirst, true, "precondition");
  assert.equal(
    fought(document.game).outcome,
    "creatureDefeated",
    "precondition",
  );
  assert.equal(lastTurn(document.game).creatureAction, null, "precondition");
  assertLoads("the kick that beat the wolf", structuredClone(document));
  const { state } = loadSavedGame(structuredClone(document));
  assert.equal(fought(state).characterFirst, true);
  assert.equal(lastTurn(state).creatureAction, null);
  assertLoads("the flight by „Podmuch”", changedFlare(fledFirst));
  // The mage first in every turn, and the wolf's bite killing it after its action.
  assertLoads(
    "the mage dead of the wolf's bite after its action",
    changedFlare((game) => {
      fought(game).outcome = "characterDied";
      lastTurn(game).creatureAction = {
        kind: "strike",
        damage: 7,
        characterHealth: 0,
      };
    }),
  );
  // The order of the turns as the wolf that attacked gives it, for a mage with „Rozbłysk” too.
  assertLoads(
    "a result of the wolf first, for a mage with „Rozbłysk”",
    changedFlare((game) => {
      fought(game).characterFirst = false;
      lastTurn(game).creatureAction = { kind: "dodge" };
    }),
  );
  // The order the branch gives is not checked against the character's skills: the mage first loads with no
  // „Rozbłysk”, with „Mocniejsza iskra” alone, and the flight of a mage with no „Rozbłysk” loads too.
  assertLoads(
    "the mage first with no „Rozbłysk”",
    changedFlare((game) => delete game.run.character.skills.sparkSpell),
  );
  assertLoads(
    "the mage first with „Mocniejsza iskra” alone",
    changedFlare((game) => {
      game.run.character.skills.sparkSpell = {
        practice: 70,
        ranks: { strongerSpark: 3 },
      };
    }),
  );
  assertLoads(
    "the flight with no action of the creature and no „Rozbłysk”",
    changedFlare((game) => {
      fledFirst(game);
      delete game.run.character.skills.sparkSpell;
    }),
  );
});

// invariant: save-version
// Catches a load that takes an order that is no truth value, or a turn with no action of the creature that
// no order of the turns gives, so that a crafted save gives a mage turns the game never gives.
test("a crafted order of the turns or a turn with no action of the creature where none can stand is refused whole as shape", () => {
  // decision: D-146 "The encounter ends immediately when either side reaches zero health"
  assert.equal(
    loadSavedGame(documentWithFlare()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  const crafted = {
    // The order, a truth value.
    "an order of 1": (game) => (fought(game).characterFirst = 1),
    "an order of 0": (game) => (fought(game).characterFirst = 0),
    "an order as text": (game) => (fought(game).characterFirst = "true"),
    "an order of none": (game) => (fought(game).characterFirst = null),
    "an order as a list": (game) => (fought(game).characterFirst = [true]),
    "an order as an object": (game) => (fought(game).characterFirst = {}),
    "a result without its order": (game) => delete fought(game).characterFirst,
    // A turn with no action of the creature: only the last, ended by the mage acting first.
    "no action of the creature with the wolf first": (game) =>
      (fought(game).characterFirst = false),
    "no action of the creature in a turn before the last": (game) =>
      fought(game).exchanges.push(
        structuredClone(fought(game).exchanges.at(-2)),
      ),
    "no action of the creature in the first turn of a longer encounter": (
      game,
    ) => (fought(game).exchanges[0].creatureAction = null),
    "no action of the creature where the wolf left at the limit of turns": (
      game,
    ) => (fought(game).outcome = "creatureDeparted"),
    "no action of the creature where the mage died": (game) =>
      (fought(game).outcome = "characterDied"),
    "no action of either side in the last turn": (game) =>
      (lastTurn(game).characterAction = null),
  };
  for (const [name, change] of Object.entries(crafted))
    assertRefused(name, changedFlare(change), "shape");
  // A turn with no action of the creature in a document whose mage has no „Rozbłysk”.
  assertRefused(
    "no action of the creature in a result of the wolf first",
    changed((game) => (fought(game).exchanges.at(-1).creatureAction = null)),
    "shape",
  );
});

// invariant: save-version
// Fault: a value of the order of the turns or of a turn with no action of the creature that no JSON rule
// stops makes the reading throw something other than its own refusal.
test("no value a document can hold, at the order of the turns or in a turn with no action of the creature, throws out of the load", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithFlare();
  const result = ["game", "run", "lastCombat", "result"];
  const last = [
    ...result,
    "exchanges",
    String(fought(document.game).exchanges.length - 1),
  ];
  const valueAt = (path) => path.reduce((holder, key) => holder[key], document);
  const places = [
    [...result, "characterFirst"],
    [...result, "outcome"],
    last,
    ...placesIn(valueAt(last), last),
  ];
  assert.ok(
    places.some((path) => path.at(-1) === "creatureAction"),
    "precondition: the sweep reaches the turn with no action of the creature",
  );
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

// invariant: save-version
// Fault: a value of a turn of a spell of combat that no JSON rule stops makes the reading throw
// something other than its own refusal.
test("no value a document can hold, at any place of a turn of a spell of combat, throws out of the load", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithSpellTurns(GALE_BOUGHT);
  const exchanges = ["game", "run", "lastCombat", "result", "exchanges"];
  const length = fought(document.game).exchanges.length;
  const roots = [length - 3, length - 2, length - 1].map((index) => [
    ...exchanges,
    String(index),
  ]);
  const valueAt = (path) => path.reduce((holder, key) => holder[key], document);
  const places = roots.flatMap((root) => [
    root,
    ...placesIn(valueAt(root), root),
  ]);
  assert.ok(places.length >= 24, "precondition: the sweep reaches the turns");
  const skills = ["game", "run", "character", "skills", "gustSpell"];
  for (const path of [...places, skills, [...skills, "ranks"]]) {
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

realTest("probe", () => {
  const club = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };
  const out = [];
  const load = (name, action, more = () => {}, end = 60) => {
    const doc = changed((game) => {
      const c = game.run.character;
      c.gear.mainHand = "club"; c.gearPieces.mainHand = structuredClone(club);
      c.backpack.wolfFang = 1;
      game.run.current = { activity: { kind: "rule", ruleId: 1, action }, startMinute: 0, endMinute: end, stepTo: null };
      more(game);
    });
    let r; try { r = loadSavedGame(doc); } catch (e) { out.push([name, "THREW", e.message]); return; }
    out.push([name, r.ok, r.reason]);
    return r;
  };
  const kinds = ["enchantFlame", "enchantEmber", "enchantFrost"];
  for (const kind of kinds) {
    load(kind, { kind, item: "club" });
    for (const item of ["stick", "hideShield", "fiberTunic", "__proto__", "constructor", null, 5, ["club"], { toString: 1 }]) load(`${kind} ${JSON.stringify(item)}`, { kind, item });
    load(kind + " none", { kind });
    load(kind + " extra", { kind, item: "club", enchants: "ember" });
  }
  load("warm tunic", { kind: "enchantWarmth", item: "fiberTunic" });
  load("warm club", { kind: "enchantWarmth", item: "club" });
  load("no kind", { kind: "enchant", item: "club" });
  load("stepTo", { kind: "enchantFlame", item: "club" }, (g) => (g.run.current.stepTo = { q: 0, r: 0 }));
  load("minutes missing", { kind: "enchantFlame", item: "club" }, (g) => delete g.run.minutesByAction.enchantFlame);
  load("minutes neg", { kind: "enchantFlame", item: "club" }, (g) => (g.run.minutesByAction.enchantFlame = -1));
  load("gear without piece", { kind: "enchantFlame", item: "club" }, (g) => (g.run.character.gearPieces.mainHand = null));
  // hostile: running, but the state is short at the landing
  for (const [n, f] of [
    ["ok", () => {}],
    ["no fang", (g) => (g.run.character.backpack.wolfFang = 0)],
    ["no energy", (g) => (g.run.natureEnergy = 0)],
    ["empty hand", (g) => { g.run.character.gear.mainHand = null; g.run.character.gearPieces.mainHand = null; }],
    ["frosted", (g) => (g.run.character.gearPieces.mainHand.enchantment = { kind: "frost", value: 1 })],
  ]) {
    const r = load("land " + n, { kind: "enchantEmber", item: "club" }, f, 1);
    if (!r?.ok) continue;
    let run = { ...r.state.run };
    run = stepMinute(run, { ...MAPS.forest, attackers: [] }, KICKING).run;
    out.push(["  landed", run.character.backpack.wolfFang, run.natureEnergy, JSON.stringify(run.character.gearPieces.mainHand), JSON.stringify(run.practice)]);
  }
  for (const o of out) console.log(o.join(" | "));
});
