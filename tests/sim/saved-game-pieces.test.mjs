// The pieces of the kinds kept piece by piece in the game state and in the saved game state: the
// pieces of the chest, of the backpack of a map run, of the gear of a character and of a map run and of
// the result of a combat, and the generator state of the draw of a piece's numbers of a map run. The
// expectations come from D-469 (the data mark the kinds kept piece by piece, and only such a kind has
// pieces with numbers of their own), D-471 (the numbers and the wear of a piece), D-22 (a generator of
// its own for the draw of a piece's numbers, seeded by the map run's seed), D-206 (a document of another
// version is discarded whole) and D-213 (a crafted document is refused, and no value a document can hold
// makes the load throw) in foundations/decisions.md. The pieces are written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  restart,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { streamState } from "../../dist/browser/sim/random.js";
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
const ALWAYS = { kind: "always" };
const KICKING = programFromRules({
  condition: ALWAYS,
  action: { kind: "kick" },
});

/** The gear that holds no piece: each of the eight slots of the data holding none. */
const NO_GEAR_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
};

/** A piece of the club with the damage, the blows it withstands and the blows it has borne given. */
const club = (damage, blows, wear) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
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

/**
 * The saved document of the current version of a game state the game made — Ala sent to Las to kick,
 * a fight with the wolf resolved in its game minute 0 as her map run's last combat — with pieces of
 * the club written into it by hand: two in the chest, one in the backpack of the map run, one in the
 * main hand of Ala and one in the main hand of her map run, and one in the backpack and one in the
 * main hand of the combat's result. The counts of the club stand beside the pieces as the pieces give
 * them. The map run goes on, so the document holds it paused, as the load gives it back.
 */
function documentWithPieces() {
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
  const { team, run } = document.game;
  team.chest.pieces.club = 2;
  team.chestPieces = [club(13, 22, 0), club(11, 19, 4)];
  team.characters[0].gear.mainHand = "club";
  team.characters[0].gearPieces.mainHand = club(14, 23, 6);
  run.character.backpack.club = 1;
  run.character.backpackPieces = [club(12, 20, 0)];
  run.character.gear.mainHand = "club";
  run.character.gearPieces.mainHand = club(14, 23, 7);
  const fought = run.lastCombat.result;
  fought.backpack.club = 1;
  fought.backpackPieces = [club(10, 18, 17)];
  fought.gear.mainHand = "club";
  fought.gearPieces.mainHand = club(14, 23, 7);
  return document;
}

/** The document of `documentWithPieces` with `change` made to its game in place. */
function changed(change) {
  const document = documentWithPieces();
  change(document.game);
  return document;
}

/** The result of the last combat of the document's map run. */
const fought = (game) => game.run.lastCombat.result;

/** A piece of each place of the document: the place's first in its list, or the piece of its main hand. */
const PIECE_AT = {
  "the chest": (game) => game.team.chestPieces[0],
  "the team's character's main hand": (game) =>
    game.team.characters[0].gearPieces.mainHand,
  "the map run's backpack": (game) => game.run.character.backpackPieces[0],
  "the map run's main hand": (game) => game.run.character.gearPieces.mainHand,
  "the combat result's backpack": (game) => fought(game).backpackPieces[0],
  "the combat result's main hand": (game) => fought(game).gearPieces.mainHand,
};

/** The document of `documentWithPieces` with `change` made to the piece `PIECE_AT[at]` gives. */
function pieceChanged(at, change) {
  return changed((game) => change(PIECE_AT[at](game)));
}

function assertRefused(name, document, reason) {
  let result;
  assert.doesNotThrow(() => {
    result = loadSavedGame(document);
  }, `${name}: the load threw`);
  assert.deepEqual(result, { ok: false, reason }, name);
}

// invariant: save-version
// Catches a field of pieces the save writes and the load does not read, reads loosely or drops, so
// that the pieces are lost at the first reload, or a game the game writes that its own load refuses.
test("a document of the current version holding pieces in the chest, the backpack, the gear and a combat result loads into the state it describes", () => {
  // decision: D-471 "The wear of a piece, the blows it has already borne, counts at the piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithPieces();
  assert.equal(document.version, SAVED_GAME_VERSION);
  assert.ok(
    fought(document.game).exchanges.length > 0,
    "precondition: the fight has turns",
  );
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
  const { state } = loadSavedGame(structuredClone(document));
  assert.deepEqual(state.team.chestPieces, [club(13, 22, 0), club(11, 19, 4)]);
  assert.deepEqual(state.team.characters[0].gearPieces, {
    ...NO_GEAR_PIECES,
    mainHand: club(14, 23, 6),
  });
  assert.deepEqual(state.run.character.backpackPieces, [club(12, 20, 0)]);
  assert.deepEqual(state.run.lastCombat.result.backpackPieces, [
    club(10, 18, 17),
  ]);
  assert.deepEqual(
    state.run.lastCombat.result.gearPieces.mainHand,
    club(14, 23, 7),
  );
});

// invariant: save-version
test("the state the load gives shares no piece with the document", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithPieces();
  const expected = structuredClone(document.game);
  const { state } = loadSavedGame(document);
  for (const read of Object.values(PIECE_AT)) {
    read(document.game).wear = 1;
    read(document.game).numbers.damage = 1;
  }
  document.game.team.chestPieces.pop();
  document.game.run.character.backpackPieces.pop();
  assert.deepEqual(state, expected);
});

// invariant: save-version
test("pieces load at the edges of what a piece admits", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands."
  const edges = {
    "a piece one blow below its blows": (piece) => (piece.wear = 22 - 1),
    "a piece that has borne no blow": (piece) => (piece.wear = 0),
    "a piece of no damage": (piece) => (piece.numbers.damage = 0),
    "a piece that withstands one blow and has borne none": (piece) => {
      piece.numbers.blows = 1;
      piece.wear = 0;
    },
    "a piece of the largest safe numbers": (piece) => {
      piece.numbers.damage = Number.MAX_SAFE_INTEGER;
      piece.numbers.blows = Number.MAX_SAFE_INTEGER;
      piece.wear = Number.MAX_SAFE_INTEGER - 1;
    },
  };
  for (const [name, change] of Object.entries(edges)) {
    const document = pieceChanged("the chest", change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
  for (const [name, change] of Object.entries({
    "no piece anywhere": (game) => {
      game.team.chestPieces = [];
      game.team.characters[0].gearPieces = { ...NO_GEAR_PIECES };
      game.run.character.backpackPieces = [];
      game.run.character.gearPieces = { ...NO_GEAR_PIECES };
      fought(game).backpackPieces = [];
      fought(game).gearPieces = { ...NO_GEAR_PIECES };
    },
    "a generator state of pieces of 0": (game) => (game.run.pieceRandom = 0),
    "the largest generator state of pieces": (game) =>
      (game.run.pieceRandom = 0xffffffff),
    "a chest of 60 pieces, its whole capacity": (game) =>
      (game.team.chestPieces = Array.from({ length: 60 }, () =>
        club(12, 20, 0),
      )),
  })) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
});

// invariant: save-version
// D-206: the document of version 13 is discarded whole, whatever it holds: its holders keep counts
// alone, with no pieces, and its map runs no generator state of pieces; version 14 is the one after it.
test("a document of version 13 is refused as version, whatever its game holds", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.equal(SAVED_GAME_VERSION, 14);
  assertRefused(
    "the game of the current version held under version 13",
    { ...documentWithPieces(), version: 13 },
    "version",
  );
  const withoutPieces = changed((game) => {
    delete game.team.chestPieces;
    delete game.team.characters[0].gearPieces;
    delete game.run.character.backpackPieces;
    delete game.run.character.gearPieces;
    delete fought(game).backpackPieces;
    delete fought(game).gearPieces;
    delete game.run.pieceRandom;
  });
  assertRefused(
    "a game of the shape of version 13 under version 13",
    { ...withoutPieces, version: 13 },
    "version",
  );
  assertRefused(
    "a game of the shape of version 13 under the current version",
    withoutPieces,
    "shape",
  );
});

// invariant: save-version
// Catches a load that admits a piece of a kind the data count in pieces, a piece whose numbers are no
// whole numbers of their ranges or whose wear reaches its blows, or a holder of pieces with a key
// missing or one more.
test("a crafted piece, or a holder of pieces with a key missing or one more, is refused whole as shape", () => {
  // decision: D-469 "The game's data say of each kind of item whether it is counted or kept piece by piece."
  // decision: D-471 "The wear of a piece, the blows it has already borne, counts at the piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  assert.equal(
    loadSavedGame(documentWithPieces()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  const crafted = {
    // A kind the data mark as counted, or no kind of the data.
    "a piece of the stick, which the data count in pieces": (piece) =>
      (piece.kind = "stick"),
    "a piece of the bandage, which the data count in pieces": (piece) =>
      (piece.kind = "bandage"),
    "a piece of a kind the data lack": (piece) => (piece.kind = "sword"),
    "a piece of the kind every object inherits": (piece) =>
      (piece.kind = "toString"),
    "a piece of no kind": (piece) => (piece.kind = null),
    // Whole numbers in their ranges: the damage from 0, the blows from 1.
    "a fractional damage": (piece) => (piece.numbers.damage = 12.5),
    "a fractional count of blows": (piece) => (piece.numbers.blows = 22.5),
    "a fractional wear": (piece) => (piece.wear = 1.5),
    "a damage below 0": (piece) => (piece.numbers.damage = -1),
    "blows of 0": (piece) => {
      piece.numbers.blows = 0;
      piece.wear = 0;
    },
    "a wear below 0": (piece) => (piece.wear = -1),
    "a damage as text": (piece) => (piece.numbers.damage = "12"),
    "blows of none": (piece) => (piece.numbers.blows = null),
    "a wear not a number": (piece) => (piece.wear = NaN),
    "an infinite damage": (piece) => (piece.numbers.damage = Infinity),
    "blows beyond the safe integers": (piece) =>
      (piece.numbers.blows = 2 ** 53),
    // The wear below the piece's own blows: the blow that reaches them breaks the piece.
    "a wear at the piece's blows": (piece) =>
      (piece.wear = piece.numbers.blows),
    "a wear above the piece's blows": (piece) =>
      (piece.wear = piece.numbers.blows + 1),
    // Keys exactly.
    "a piece without its kind": (piece) => delete piece.kind,
    "a piece without its numbers": (piece) => delete piece.numbers,
    "a piece without its wear": (piece) => delete piece.wear,
    "numbers without the damage": (piece) => delete piece.numbers.damage,
    "numbers without the blows": (piece) => delete piece.numbers.blows,
    "a piece with a key added": (piece) => (piece.maker = 1),
    "numbers with a key added": (piece) => (piece.numbers.speed = 3),
    "numbers with an own __proto__": (piece) =>
      Object.defineProperty(piece.numbers, "__proto__", {
        value: { damage: 12 },
        enumerable: true,
        writable: true,
        configurable: true,
      }),
    "numbers as a list": (piece) => (piece.numbers = [12, 22]),
  };
  for (const at of Object.keys(PIECE_AT))
    for (const [name, change] of Object.entries(crafted))
      assertRefused(`${name}, at ${at}`, pieceChanged(at, change), "shape");
  const holders = {
    "the team without the pieces of its chest": (game) =>
      delete game.team.chestPieces,
    "the team's character without the pieces of its gear": (game) =>
      delete game.team.characters[0].gearPieces,
    "the map run's character without the pieces of its backpack": (game) =>
      delete game.run.character.backpackPieces,
    "the map run's character without the pieces of its gear": (game) =>
      delete game.run.character.gearPieces,
    "a combat result without the pieces of its backpack": (game) =>
      delete fought(game).backpackPieces,
    "a combat result without the pieces of its gear": (game) =>
      delete fought(game).gearPieces,
    "the map run without its generator state of pieces": (game) =>
      delete game.run.pieceRandom,
    "a generator state of pieces beyond 32 bits": (game) =>
      (game.run.pieceRandom = 2 ** 32),
    "a generator state of pieces below 0": (game) =>
      (game.run.pieceRandom = -1),
    "a fractional generator state of pieces": (game) =>
      (game.run.pieceRandom = 1.5),
    "the team's chest holding its pieces inside the chest": (game) => {
      game.team.chest.kept = game.team.chestPieces;
    },
    "the team's character with the pieces of a backpack": (game) =>
      (game.team.characters[0].backpackPieces = []),
    "the pieces of a gear with a slot more": (game) =>
      (game.run.character.gearPieces.pocket4 = null),
    "the pieces of a gear with a slot missing": (game) =>
      delete game.team.characters[0].gearPieces.pocket3,
    "the pieces of a gear as a list": (game) =>
      (fought(game).gearPieces = [null, null]),
    "the pieces of a backpack as an object": (game) =>
      (game.run.character.backpackPieces = {}),
    "the pieces of a chest with a hole": (game) =>
      (game.team.chestPieces[3] = club(12, 20, 0)),
    "a club's piece in a pocket, which it does not fit": (game) =>
      (game.run.character.gearPieces.pocket1 = club(12, 20, 0)),
    "a club's piece in the second hand, which it does not fit": (game) =>
      (game.team.characters[0].gearPieces.secondHand = club(12, 20, 0)),
    "a chest of 61 pieces, one beyond its capacity": (game) =>
      (game.team.chestPieces = Array.from({ length: 61 }, () =>
        club(12, 20, 0),
      )),
    "a backpack of the map run of 16 pieces, one beyond the carrying capacity":
      (game) =>
        (game.run.character.backpackPieces = Array.from({ length: 16 }, () =>
          club(12, 20, 0),
        )),
    "a combat result's backpack of 16 pieces": (game) =>
      (fought(game).backpackPieces = Array.from({ length: 16 }, () =>
        club(12, 20, 0),
      )),
  };
  for (const [name, change] of Object.entries(holders))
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
  "club",
  [],
  [null],
  {},
  { toString: 1, valueOf: 1 },
  { kind: { toString: 1, valueOf: 1 } },
  JSON.parse('{"__proto__":null}'),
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
// Fault: a value of a holder of pieces that no JSON rule stops makes the reading throw something other
// than its own refusal, and the player gets „Spróbuj ponownie” for a damaged save for good.
test("no value a document can hold, at any place of its pieces, throws out of the load", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithPieces();
  const game = ["game"];
  const roots = [
    [...game, "team", "chestPieces"],
    [...game, "team", "characters", "0", "gearPieces"],
    [...game, "run", "character", "backpackPieces"],
    [...game, "run", "character", "gearPieces"],
    [...game, "run", "lastCombat", "result", "backpackPieces"],
    [...game, "run", "lastCombat", "result", "gearPieces"],
    [...game, "run", "pieceRandom"],
  ];
  const valueAt = (path) => path.reduce((holder, key) => holder[key], document);
  const places = roots.flatMap((root) => [
    root,
    ...placesIn(valueAt(root), root),
  ]);
  assert.ok(places.length > 30, "precondition: the sweep reaches the pieces");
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

// Catches a holder the game makes with a piece in it, or a map run whose generator of pieces is not
// started from its seed with the stream of pieces, or is started from another stream's state.
test("a new game, a new character and a new map run hold no piece, and the map run starts the generator of pieces from its seed", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind."
  assert.deepEqual(newGame().team.chestPieces, []);
  const [ala] = createCharacter(newGame(), "Ala").state.team.characters;
  assert.deepEqual(ala.gearPieces, NO_GEAR_PIECES);
  for (const seed of [1, 77, 204219582]) {
    const { run } = newMapRun(MAPS.forest, seed, KICKING, {
      mapId: "forest",
      characterId: 1,
    });
    assert.deepEqual(run.character.backpackPieces, [], `seed ${seed}`);
    assert.deepEqual(run.character.gearPieces, NO_GEAR_PIECES, `seed ${seed}`);
    assert.equal(run.pieceRandom, streamState(seed, "piece"), `seed ${seed}`);
    assert.ok(
      ![run.wanderRandom, run.gatherRandom, run.attackRandom].includes(
        run.pieceRandom,
      ),
      `seed ${seed}: a state of its own`,
    );
  }
});

// Catches a send that leaves the gear's pieces of the character behind, or one that gives the map run a
// piece the trip plan did not take, and a restart that draws the generator anew from another seed.
test("a sent map run holds the pieces of the gear of its character and none in its backpack, and its restart starts the generator of pieces again", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind."
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const holding = {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: { ...character.gear, mainHand: "club" },
        gearPieces: { ...character.gearPieces, mainHand: club(14, 23, 6) },
      })),
    },
  };
  const sent = send(
    holding,
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  assert.deepEqual(sent.run.character.gearPieces, {
    ...NO_GEAR_PIECES,
    mainHand: club(14, 23, 6),
  });
  assert.deepEqual(sent.run.character.backpackPieces, []);
  assert.equal(sent.run.pieceRandom, streamState(sent.run.seed, "piece"));
  const again = restart({
    ...sent,
    run: { ...sent.run, pieceRandom: 12345 },
  }).state;
  assert.equal(again.run.seed, sent.run.seed, "precondition: the same seed");
  assert.equal(again.run.pieceRandom, sent.run.pieceRandom);
});

// Catches a fight whose result drops the pieces of the backpack or of the gear, and a map run that loses
// its pieces when the turns resolve.
test("the result of a fight carries the pieces of the backpack and the gear as its turns left them, and the map run holds them after the fight", () => {
  // decision: D-471 "The wear of a piece, the blows it has already borne, counts at the piece."
  const { run } = newMapRun(MAPS.forest, 1, KICKING, {
    mapId: "forest",
    characterId: 1,
  });
  const carrying = {
    ...run,
    current: null,
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 },
    lastCombat: {
      creatureId: "wolf",
      attackMinute: 0,
      resolveMinute: 1,
      result: null,
    },
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, club: 1 },
      backpackPieces: [club(12, 20, 3)],
      gear: { ...run.character.gear, mainHand: "club" },
      gearPieces: { ...run.character.gearPieces, mainHand: club(14, 23, 6) },
    },
  };
  // Kicks move no piece, so the turns leave the pieces where they stood.
  const result = resolveCombat(carrying, "wolf", KICKING);
  assert.ok(
    result.exchanges.some(
      (exchange) => exchange.characterAction?.action.kind === "kick",
    ),
    "precondition: the character kicks",
  );
  assert.deepEqual(result.backpackPieces, [club(12, 20, 3)]);
  assert.deepEqual(result.gearPieces, {
    ...NO_GEAR_PIECES,
    mainHand: club(14, 23, 6),
  });
  const after = stepMinute(carrying, MAPS.forest, KICKING).run;
  assert.equal(after.activeCombat, null, "precondition: the fight resolved");
  assert.deepEqual(after.character.backpackPieces, [club(12, 20, 3)]);
  assert.deepEqual(after.character.gearPieces, result.gearPieces);
  assert.deepEqual(after.lastCombat.result.backpackPieces, [club(12, 20, 3)]);
});
