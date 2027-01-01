// The pieces of the kinds kept piece by piece in the game state and in the saved game state: the
// pieces of the chest, of the backpack of a map run, of the gear of a character and of a map run and of
// the result of a combat, the generator state of the draw of a piece's numbers of a map run, the
// agreement of the counts and the slots beside them with the pieces, the counts of blows of the
// weapons counted in pieces alone, and the states the game's own functions make with a club in them.
// The expectations come from D-469 (the data mark the kinds kept piece by piece, and only such a kind has
// pieces with numbers of their own), D-471 (the numbers and the wear of a piece), D-22 (a generator of
// its own for the draw of a piece's numbers, seeded by the map run's seed), D-206 (a document of another
// version is discarded whole) and D-213 (a crafted document is refused, and no value a document can hold
// makes the load throw), D-456 (a piece is refused in a slot whose place its kind does not fit), D-1021
// (the breastplate is armour that wears at blows and takes no enchantment) and D-953 (the iron pickaxe is
// a pickaxe that only withstands more uses) in foundations/decisions.md. The pieces are written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  restart,
  send,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
  completedByAll,
} from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const ALWAYS = { kind: "always" };
const KICKING = programFromRules({
  condition: ALWAYS,
  action: { kind: "kick" },
});

/** The gear that holds no piece: each of the nine slots of the data holding none. */
const NO_GEAR_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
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
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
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
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands"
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
      game.team.chest.pieces.club = 0;
      game.team.characters[0].gear.mainHand = null;
      game.team.characters[0].gearPieces = { ...NO_GEAR_PIECES };
      game.run.character.backpackPieces = [];
      game.run.character.backpack.club = 0;
      game.run.character.gear.mainHand = null;
      game.run.character.gearPieces = { ...NO_GEAR_PIECES };
      fought(game).backpackPieces = [];
      fought(game).backpack.club = 0;
      fought(game).gear.mainHand = null;
      fought(game).gearPieces = { ...NO_GEAR_PIECES };
    },
    "a generator state of pieces of 0": (game) => (game.run.pieceRandom = 0),
    "the largest generator state of pieces": (game) =>
      (game.run.pieceRandom = 0xffffffff),
    "a chest of 60 pieces, its whole capacity": (game) => {
      game.team.chestPieces = Array.from({ length: 60 }, () => club(12, 20, 0));
      game.team.chest.pieces.club = 60;
    },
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
// alone, with no pieces, and its map runs no generator state of pieces. Every version from 13 up to
// the one before the current version is refused the same way, so the pieces of the game of the current
// version held under any of them are discarded with them.
test("a document of version 13 is refused as version, whatever its game holds", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.equal(SAVED_GAME_VERSION, 57);
  for (const version of [
    13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
    32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
    51, 52,
  ])
    assertRefused(
      `the game of the current version held under version ${version}`,
      { ...documentWithPieces(), version },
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
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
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
    "a piece of a kind the data lack": (piece) => (piece.kind = "sabre"),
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
    "the map run without its generator state of the flint": (game) =>
      delete game.run.flintRandom,
    "a generator state of the flint beyond 32 bits": (game) =>
      (game.run.flintRandom = 2 ** 32),
    "a generator state of the flint below 0": (game) =>
      (game.run.flintRandom = -1),
    "a fractional generator state of the flint": (game) =>
      (game.run.flintRandom = 1.5),
    "the map run without its generator state of extraction": (game) =>
      delete game.run.extractionRandom,
    "a generator state of extraction beyond 32 bits": (game) =>
      (game.run.extractionRandom = 2 ** 32),
    "a generator state of extraction below 0": (game) =>
      (game.run.extractionRandom = -1),
    "a fractional generator state of extraction": (game) =>
      (game.run.extractionRandom = 1.5),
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
  };
  for (const [name, change] of Object.entries(holders))
    assertRefused(name, changed(change), "shape");
});

// invariant: save-version
// Catches a load that refuses a holder of pieces for holding more than the capacity the data give it, while the
// count of its kind and its list still agree; the holder's capacity is no check of the load.
test("a chest, a backpack and a combat result's backpack holding more pieces than their capacity has places load as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const beyond = {
    "a chest of 61 pieces, with the count of them": (game) => {
      game.team.chestPieces = Array.from({ length: 61 }, () => club(12, 20, 0));
      game.team.chest.pieces.club = 61;
    },
    "a backpack of the map run of 16 pieces, with the count of them": (
      game,
    ) => {
      game.run.character.backpackPieces = Array.from({ length: 16 }, () =>
        club(12, 20, 0),
      );
      game.run.character.backpack.club = 16;
    },
    "a combat result's backpack of 16 pieces, with the count of them": (
      game,
    ) => {
      fought(game).backpackPieces = Array.from({ length: 16 }, () =>
        club(12, 20, 0),
      );
      fought(game).backpack.club = 16;
    },
  };
  for (const [name, change] of Object.entries(beyond)) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(structuredClone(document)),
      { ok: true, state: document.game },
      name,
    );
  }
});

/** A piece of the fibre tunic, with its insulation, its minutes and those it has borne. */
const coat = (insulation, minutes, wear) => ({
  kind: "fiberTunic",
  numbers: { insulation, minutes },
  wear,
});

/** A piece of the hide shield, with its reduction, its blows and those it has borne. */
const targe = (reduction, blows, wear) => ({
  kind: "hideShield",
  numbers: { reduction, blows },
  wear,
});

// invariant: save-version
// Catches a load that reads the numbers of a piece by the keys the document holds, or by the names of
// any kind, so that a club of insulation and minutes loads and the first strike with it deals no damage.
test("a club whose numbers are those of clothing or of a shield is refused whole as shape, at each place", () => {
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords"
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const others = {
    "the numbers of clothing": { insulation: 20, minutes: 200 },
    "the numbers of a shield": { reduction: 3, blows: 20 },
  };
  for (const at of Object.keys(PIECE_AT))
    for (const [name, numbers] of Object.entries(others))
      assertRefused(
        `a club with ${name}, at ${at}`,
        pieceChanged(at, (piece) => {
          piece.numbers = { ...numbers };
          piece.wear = 0;
        }),
        "shape",
      );
});

/**
 * The document of `documentWithPieces` with a piece of clothing and a shield in each holder beside
 * the clubs: both in the chest and in each backpack, the clothing on each torso and the shield in
 * each second hand, with their counts and slots.
 */
function documentWithWorn() {
  return changed((game) => {
    const { team, run } = game;
    for (const [counts, pieces] of [
      [team.chest.pieces, team.chestPieces],
      [run.character.backpack, run.character.backpackPieces],
      [fought(game).backpack, fought(game).backpackPieces],
    ]) {
      counts.fiberTunic = 1;
      counts.hideShield = 1;
      pieces.push(coat(18, 190, 150), targe(2, 22, 21));
    }
    for (const holder of [team.characters[0], run.character, fought(game)]) {
      holder.gear.torso = "fiberTunic";
      holder.gearPieces.torso = coat(22, 210, 209);
      holder.gear.secondHand = "hideShield";
      holder.gearPieces.secondHand = targe(4, 19, 0);
    }
  });
}

/** Each piece of clothing of the document of `documentWithWorn`, by its place. */
const COAT_AT = {
  "the chest": (game) => game.team.chestPieces[2],
  "the team's character's torso": (game) =>
    game.team.characters[0].gearPieces.torso,
  "the map run's backpack": (game) => game.run.character.backpackPieces[1],
  "the map run's torso": (game) => game.run.character.gearPieces.torso,
  "the combat result's backpack": (game) => fought(game).backpackPieces[1],
  "the combat result's torso": (game) => fought(game).gearPieces.torso,
};

/** Each shield of the document of `documentWithWorn`, by its place. */
const SHIELD_AT = {
  "the chest": (game) => game.team.chestPieces[3],
  "the team's character's second hand": (game) =>
    game.team.characters[0].gearPieces.secondHand,
  "the map run's backpack": (game) => game.run.character.backpackPieces[2],
  "the map run's second hand": (game) =>
    game.run.character.gearPieces.secondHand,
  "the combat result's backpack": (game) => fought(game).backpackPieces[2],
  "the combat result's second hand": (game) =>
    fought(game).gearPieces.secondHand,
};

/** The document of `documentWithWorn` with `change` made to the piece `read` gives. */
function wornChanged(read, change) {
  const document = documentWithWorn();
  change(read(document.game));
  return document;
}

// invariant: save-version
// Catches a load that reads the numbers of a weapon alone, so that the first save of a character
// holding clothing or a shield is discarded whole at the next load.
test("a piece of clothing and a shield load with the numbers their kinds name, in the chest, the backpack, the gear and a combat result", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const document = documentWithWorn();
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
  const { state } = loadSavedGame(structuredClone(document));
  assert.deepEqual(state.team.chestPieces.slice(2), [
    coat(18, 190, 150),
    targe(2, 22, 21),
  ]);
  assert.deepEqual(
    state.run.lastCombat.result.gearPieces.torso,
    coat(22, 210, 209),
  );
  assert.deepEqual(state.run.character.gearPieces.secondHand, targe(4, 19, 0));
});

// invariant: save-version
// Catches a bound of a number set one off, an insulation with no most, a wear compared with another
// number than the minutes of clothing or the blows of a shield, and a load that asks every piece for
// the blows of a weapon.
test("a piece of clothing and a shield load at the edges of their numbers, with a wear below the minutes of the clothing and the blows of the shield", () => {
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  const edges = [
    [COAT_AT, coat(0, 200, 0), "clothing of no insulation"],
    [COAT_AT, coat(100, 200, 0), "clothing of insulation 100"],
    [COAT_AT, coat(20, 1, 0), "clothing that withstands one minute"],
    [COAT_AT, coat(1, 200, 199), "clothing one minute from its end"],
    [
      COAT_AT,
      coat(0, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER - 1),
      "clothing of the largest safe minutes",
    ],
    [SHIELD_AT, targe(0, 20, 0), "a shield of no reduction"],
    [SHIELD_AT, targe(3, 1, 0), "a shield that withstands one blow"],
    [SHIELD_AT, targe(1, 20, 19), "a shield one blow from its end"],
    [
      SHIELD_AT,
      targe(
        Number.MAX_SAFE_INTEGER,
        Number.MAX_SAFE_INTEGER,
        Number.MAX_SAFE_INTEGER - 1,
      ),
      "a shield of the largest safe numbers",
    ],
  ];
  for (const [places, piece, name] of edges)
    for (const [at, read] of Object.entries(places)) {
      const document = wornChanged(read, (held) =>
        Object.assign(held, structuredClone(piece)),
      );
      assert.deepEqual(
        loadSavedGame(document),
        { ok: true, state: document.game },
        `${name}, at ${at}`,
      );
    }
});

// invariant: save-version
// Catches a load that admits on a piece of clothing or a shield the numbers of another kind, a number
// outside its range, or a wear that has reached the number its kind breaks at.
test("a piece of clothing or a shield with the numbers of another kind, a number outside its range or a wear at its limit is refused whole as shape, at each place", () => {
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const numbers = (given) => (piece) => {
    piece.numbers = given;
    piece.wear = 0;
  };
  const clothing = {
    "the numbers of a weapon": numbers({ damage: 12, blows: 20 }),
    "the numbers of a shield": numbers({ reduction: 3, blows: 20 }),
    "blows beside its numbers": (piece) => (piece.numbers.blows = 20),
    "no insulation": (piece) => delete piece.numbers.insulation,
    "no minutes": (piece) => delete piece.numbers.minutes,
    "an insulation below 0": numbers({ insulation: -1, minutes: 200 }),
    "an insulation above 100": numbers({ insulation: 101, minutes: 200 }),
    "a fractional insulation": numbers({ insulation: 20.5, minutes: 200 }),
    "an insulation as text": numbers({ insulation: "20", minutes: 200 }),
    "minutes of 0": numbers({ insulation: 20, minutes: 0 }),
    "fractional minutes": numbers({ insulation: 20, minutes: 200.5 }),
    "minutes beyond the safe integers": numbers({
      insulation: 20,
      minutes: 2 ** 53,
    }),
    "a wear at its minutes": (piece) => (piece.wear = piece.numbers.minutes),
    "a wear above its minutes": (piece) =>
      (piece.wear = piece.numbers.minutes + 1),
  };
  const shield = {
    "the numbers of a weapon": numbers({ damage: 3, blows: 20 }),
    "the numbers of clothing": numbers({ insulation: 3, minutes: 20 }),
    "minutes beside its numbers": (piece) => (piece.numbers.minutes = 20),
    "no reduction": (piece) => delete piece.numbers.reduction,
    "no blows": (piece) => delete piece.numbers.blows,
    "a reduction below 0": numbers({ reduction: -1, blows: 20 }),
    "a fractional reduction": numbers({ reduction: 1.5, blows: 20 }),
    "blows of 0": numbers({ reduction: 3, blows: 0 }),
    "a wear at its blows": (piece) => (piece.wear = piece.numbers.blows),
    "a wear above its blows": (piece) => (piece.wear = piece.numbers.blows + 1),
  };
  assert.equal(
    loadSavedGame(documentWithWorn()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  for (const [places, crafted] of [
    [COAT_AT, clothing],
    [SHIELD_AT, shield],
  ])
    for (const [at, read] of Object.entries(places))
      for (const [name, change] of Object.entries(crafted))
        assertRefused(`${name}, at ${at}`, wornChanged(read, change), "shape");
});

/** The gears of the document of `documentWithWorn`, by the character or the result that holds each. */
const GEAR_OF = {
  "the team's character": (game) => game.team.characters[0],
  "the map run's character": (game) => game.run.character,
  "the combat result": (game) => fought(game),
};

/** The piece of `from` moved to `to` in the gear of `holder`, with its slot's item, `from` left empty. */
function moved(holder, from, to) {
  holder.gear[to] = holder.gear[from];
  holder.gearPieces[to] = holder.gearPieces[from];
  holder.gear[from] = null;
  holder.gearPieces[from] = null;
}

// invariant: save-version
// Catches a load that admits a piece of clothing or the shield in a slot whose place its kind does not
// fit, so that a cap is worn on the legs or the shield wields the main hand.
test("a piece of clothing or the shield in a slot it does not fit is refused whole as shape, in each gear", () => {
  // decision: D-456 "The data of each item name the place it fits"
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  assert.equal(
    loadSavedGame(documentWithWorn()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  const misplaced = {
    torso: ["mainHand", "secondHand", "head", "legs", "pocket1"],
    secondHand: ["mainHand", "head", "torso", "legs", "pocket1"],
  };
  for (const [at, read] of Object.entries(GEAR_OF))
    for (const [from, slots] of Object.entries(misplaced))
      for (const to of slots)
        assertRefused(
          `the piece of ${from} in ${to}, in the gear of ${at}`,
          wornChanged(read, (holder) => moved(holder, from, to)),
          "shape",
        );
});

/** A piece of the breastplate, with its reduction, its insulation, its blows and those it has borne. */
const plate = (reduction, insulation, blows, wear) => ({
  kind: "breastplate",
  numbers: { reduction, insulation, blows },
  wear,
});

/**
 * The document of `documentWithPieces` with a breastplate in the chest and in each backpack and on
 * each torso, with their counts and slots.
 */
function documentWithPlates() {
  return changed((game) => {
    const { team, run } = game;
    for (const [counts, pieces] of [
      [team.chest.pieces, team.chestPieces],
      [run.character.backpack, run.character.backpackPieces],
      [fought(game).backpack, fought(game).backpackPieces],
    ]) {
      counts.breastplate = 1;
      pieces.push(plate(2, 10, 41, 39));
    }
    for (const holder of [team.characters[0], run.character, fought(game)]) {
      holder.gear.torso = "breastplate";
      holder.gearPieces.torso = plate(2, 10, 37, 0);
    }
  });
}

/** Each breastplate of the document of `documentWithPlates`, by its place. */
const PLATE_AT = {
  "the chest": (game) => game.team.chestPieces[2],
  "the team's character's torso": (game) =>
    game.team.characters[0].gearPieces.torso,
  "the map run's backpack": (game) => game.run.character.backpackPieces[1],
  "the map run's torso": (game) => game.run.character.gearPieces.torso,
  "the combat result's backpack": (game) => fought(game).backpackPieces[1],
  "the combat result's torso": (game) => fought(game).gearPieces.torso,
};

/** The document of `documentWithPlates` with `change` made to the piece `read` gives. */
function plateChanged(read, change) {
  const document = documentWithPlates();
  change(read(document.game));
  return document;
}

// invariant: save-version
// Catches a load that reads no numbers of armour, or reads them as those of clothing or of a shield, so
// that the first save of a character holding a breastplate is discarded whole at the next load.
test("a breastplate loads with its reduction, insulation and blows, in the chest, the backpack, the torso and a combat result", () => {
  // decision: D-1021 "It wears by the blows of creatures that reach it, as a shield does, and not by the time it is worn"
  const document = documentWithPlates();
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
  const { state } = loadSavedGame(structuredClone(document));
  assert.deepEqual(state.team.chestPieces[2], plate(2, 10, 41, 39));
  assert.deepEqual(
    state.run.lastCombat.result.gearPieces.torso,
    plate(2, 10, 37, 0),
  );
  const edges = [
    plate(0, 0, 1, 0),
    plate(2, 100, 40, 39),
    plate(
      Number.MAX_SAFE_INTEGER,
      10,
      Number.MAX_SAFE_INTEGER,
      Number.MAX_SAFE_INTEGER - 1,
    ),
  ];
  for (const piece of edges)
    for (const [at, read] of Object.entries(PLATE_AT)) {
      const edge = plateChanged(read, (held) =>
        Object.assign(held, structuredClone(piece)),
      );
      assert.deepEqual(
        loadSavedGame(edge),
        { ok: true, state: edge.game },
        `${JSON.stringify(piece)}, at ${at}`,
      );
    }
});

// invariant: save-version
// Catches a load that admits on a breastplate the numbers of another kind, a number outside its range, a
// wear that has reached its blows, an enchantment or a slot of another place.
test("a breastplate with other numbers, a number outside its range, a wear at its blows, an enchantment or a slot it does not fit is refused whole as shape, at each place", () => {
  // decision: D-1021 "Neither chance nor its maker changes its protection, and the mage does not enchant it."
  // decision: D-456 "The data of each item name the place it fits"
  const numbers = (given) => (piece) => {
    piece.numbers = given;
    piece.wear = 0;
  };
  const crafted = {
    "the numbers of clothing": numbers({ insulation: 10, minutes: 40 }),
    "the numbers of a shield": numbers({ reduction: 2, blows: 40 }),
    "minutes beside its numbers": (piece) => (piece.numbers.minutes = 40),
    "no reduction": (piece) => delete piece.numbers.reduction,
    "no insulation": (piece) => delete piece.numbers.insulation,
    "no blows": (piece) => delete piece.numbers.blows,
    "a reduction below 0": numbers({
      reduction: -1,
      insulation: 10,
      blows: 40,
    }),
    "an insulation above 100": numbers({
      reduction: 2,
      insulation: 101,
      blows: 40,
    }),
    "blows of 0": numbers({ reduction: 2, insulation: 10, blows: 0 }),
    "a wear at its blows": (piece) => (piece.wear = piece.numbers.blows),
    "an enchantment of warmth": (piece) =>
      (piece.enchantment = { kind: "warmth", value: 30 }),
  };
  assert.equal(
    loadSavedGame(documentWithPlates()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  for (const [at, read] of Object.entries(PLATE_AT))
    for (const [name, change] of Object.entries(crafted))
      assertRefused(`${name}, at ${at}`, plateChanged(read, change), "shape");
  for (const [at, read] of Object.entries(GEAR_OF))
    for (const to of ["mainHand", "secondHand", "head", "legs", "pocket1"])
      assertRefused(
        `the breastplate in ${to}, in the gear of ${at}`,
        plateChanged(read, (holder) => moved(holder, "torso", to)),
        "shape",
      );
});

/** A piece of the iron pickaxe, which names its uses alone, and those it has borne. */
const ironPick = (uses, wear) => ({
  kind: "ironPickaxe",
  numbers: { uses },
  wear,
});

/** The gear of each holder of the document with the iron pickaxe `piece` in its main hand. */
function withIronPickInHand(piece) {
  return changed((game) => {
    for (const read of Object.values(GEAR_OF)) {
      const holder = read(game);
      holder.gear.mainHand = "ironPickaxe";
      holder.gearPieces.mainHand = structuredClone(piece);
    }
  });
}

// invariant: save-version
// Catches a load that refuses a worn iron pickaxe in the hand, asks a shortening of it, or admits one that
// has borne all its uses.
test("a worn iron pickaxe loads in each main hand with its uses, and is refused whole as shape with a shortening or a wear at its uses", () => {
  // decision: D-953 "The iron pickaxe, „żelazny kilof”, takes ore and is sharpened (D-561) as the pickaxe does, and in that work differs from it only in withstanding more uses."
  const document = withIronPickInHand(ironPick(52, 31));
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
  for (const [name, piece] of [
    [
      "a shortening",
      { kind: "ironPickaxe", numbers: { shortening: 0, uses: 52 }, wear: 0 },
    ],
    ["a wear at its uses", ironPick(52, 52)],
  ])
    assertRefused(name, withIronPickInHand(piece), "shape");
});

/** A row of a tool kept piece by piece, laid on the data for the cases of `withAxe`. */
const AXE = {
  name: "siekiera",
  plural: { few: "siekiery", many: "siekier" },
  icon: "axe",
  revealedBy: { kind: "gathered", item: "stone" },
  keeping: "piece-by-piece",
  fits: "mainHand",
  tool: { shortening: 4, uses: 30 },
  serves: { verb: "gather", target: "stick" },
  drawn: {
    shortening: { width: 2, bonus: 1 },
    uses: { width: 6, bonus: 2 },
  },
};

/**
 * Runs `body` with the row of the tool laid on the data, and takes it off after. The documents the
 * body loads are made before the row is laid: a document made while it lies on the data counts the
 * tool in every holder, which the module's own data, read when it loaded, does not hold.
 */
function withAxe(body, row = AXE) {
  assert.ok(!Object.hasOwn(ITEMS, "axe"), "precondition: no item axe");
  ITEMS.axe = row;
  try {
    return body();
  } finally {
    delete ITEMS.axe;
  }
}

/** A piece of the tool: its shortening, its uses and the wear it has borne. */
const axe = (shortening, uses, wear) => ({
  kind: "axe",
  numbers: { shortening, uses },
  wear,
});

/** The document of `documentWithPieces` with the tool in the main hand of its team's character. */
function withAxeInHand(piece) {
  return changed((game) => {
    game.team.characters[0].gear.mainHand = "axe";
    game.team.characters[0].gearPieces.mainHand = piece;
  });
}

// invariant: save-version
// Catches a load that refuses a tool's two numbers at their edges, a shortening of 0 (the flint's, D-469)
// included, or admits a use count below 1, or a wear that has reached the uses, so that a tool breaks at a
// wrong number of its uses.
test("a tool kept piece by piece loads at the edges of its numbers, with a wear below its uses", () => {
  // decision: D-469 "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const documents = [
    axe(0, 30, 0),
    axe(1, 1, 0),
    axe(1, 2, 1),
    axe(4, 30, 29),
  ].map(withAxeInHand);
  withAxe(() => {
    for (const document of documents)
      assert.equal(
        loadSavedGame(structuredClone(document)).ok,
        true,
        JSON.stringify(document.game.team.characters[0].gearPieces.mainHand),
      );
  });
});

// invariant: save-version
// Catches a load that admits a tool whose uses are 0, fractional, text or missing, or whose wear has reached
// its uses, which a tool that the game made could never carry.
test("a tool kept piece by piece with no use, a fractional or text number, or a wear at its uses is refused whole as shape", () => {
  // decision: D-469 "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const refused = [
    ["uses 0", axe(4, 0, 0)],
    ["shortening below 0", axe(-1, 30, 0)],
    ["shortening fractional", axe(1.5, 30, 0)],
    ["uses fractional", axe(4, 30.5, 0)],
    ["shortening text", axe("4", 30, 0)],
    ["wear at its uses", axe(4, 30, 30)],
    ["wear above its uses", axe(4, 30, 31)],
    ["wear below 0", axe(4, 30, -1)],
    ["uses missing", { kind: "axe", numbers: { shortening: 4 }, wear: 0 }],
  ].map(([name, piece]) => [name, withAxeInHand(piece)]);
  withAxe(() => {
    for (const [name, document] of refused)
      assertRefused(name, document, "shape");
  });
});

// invariant: save-version
// Catches a load that asks a shortening of a tool whose data give none, so that its pieces are lost, or
// admits one, a number the kind has not got.
test("a tool whose data give no shortening loads with its uses alone, and is refused whole as shape with a shortening or no uses", () => {
  // decision: D-472 "Of a tool to which the data give no shortening, as the pickaxe, none is drawn."
  const usesAlone = {
    ...AXE,
    tool: { uses: 30 },
    serves: undefined,
    drawn: { uses: "fixed" },
  };
  const held = (numbers) => ({ kind: "axe", numbers, wear: 0 });
  const loaded = withAxeInHand(held({ uses: 30 }));
  const refused = [
    ["a shortening of 0", held({ shortening: 0, uses: 30 })],
    ["a shortening", held({ shortening: 4, uses: 30 })],
    ["no uses", held({})],
  ].map(([name, piece]) => [name, withAxeInHand(piece)]);
  withAxe(() => {
    const result = loadSavedGame(structuredClone(loaded));
    assert.equal(result.ok, true);
    assert.deepEqual(result.state.team.characters[0].gearPieces.mainHand, {
      kind: "axe",
      numbers: { uses: 30 },
      wear: 0,
    });
    for (const [name, document] of refused)
      assertRefused(name, document, "shape");
  }, usesAlone);
});

/** A piece of the toporek with its shortening, its uses and the wear it has borne (D-469, D-471). */
const toporek = (shortening, uses, wear) => ({
  kind: "stoneHatchet",
  numbers: { shortening, uses },
  wear,
});

/**
 * The places a toporek can stand in: the chest and the backpacks beside their counts, and the third
 * pocket of a character, of a map run and of a combat result (D-456, D-469). `TOPOREK_PLACES[at]` puts
 * `piece` there and sets the count that holds it to one.
 */
const TOPOREK_PLACES = {
  "the chest": (game, piece) => {
    game.team.chest.pieces.stoneHatchet = 1;
    game.team.chestPieces.push(piece);
  },
  "the map run's backpack": (game, piece) => {
    game.run.character.backpack.stoneHatchet = 1;
    game.run.character.backpackPieces.push(piece);
  },
  "the combat result's backpack": (game, piece) => {
    fought(game).backpack.stoneHatchet = 1;
    fought(game).backpackPieces.push(piece);
  },
  "the team's character's pocket": (game, piece) => {
    game.team.characters[0].gear.pocket3 = "stoneHatchet";
    game.team.characters[0].gearPieces.pocket3 = piece;
  },
  "the map run's pocket": (game, piece) => {
    game.run.character.gear.pocket3 = "stoneHatchet";
    game.run.character.gearPieces.pocket3 = piece;
  },
  "the combat result's pocket": (game, piece) => {
    fought(game).gear.pocket3 = "stoneHatchet";
    fought(game).gearPieces.pocket3 = piece;
  },
};

/** The document of `documentWithPieces` with the toporek `piece` in the place `at` names. */
function withToporekAt(at, piece) {
  return changed((game) => TOPOREK_PLACES[at](game, piece));
}

// invariant: save-version
// Catches a load that refuses a toporek at the edges of its numbers, a shortening of 0 (the flint's, D-469)
// or 1, uses of 1 or a wear one below its uses, in any place a toporek can stand, or that loads it and saves
// it back as another state.
test("a toporek kept piece by piece loads at the edges of its numbers, with a wear below its uses, in each place", () => {
  // decision: D-469 "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const pieces = [
    toporek(0, 30, 0),
    toporek(1, 1, 0),
    toporek(1, 2, 1),
    toporek(4, 30, 29),
  ];
  for (const at of Object.keys(TOPOREK_PLACES))
    for (const piece of pieces) {
      const label = `${at}: ${JSON.stringify(piece)}`;
      const document = withToporekAt(at, piece);
      assert.equal(loadSavedGame(structuredClone(document)).ok, true, label);
      assertLoadsAlike(loadSavedGame(structuredClone(document)).state, label);
    }
});

// invariant: save-version
// Catches a load that admits a toporek with the numbers of another kind, a number outside its bounds or
// a wear at its uses or above, which a toporek the game made could never carry, in any place it can stand.
test("a toporek with the numbers of another kind, a number outside its bounds or a wear at its uses is refused whole as shape, at each place", () => {
  // decision: D-469 "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const refused = [
    [
      "the numbers of a club",
      { kind: "stoneHatchet", numbers: { damage: 4, blows: 30 }, wear: 0 },
    ],
    [
      "a number missing",
      { kind: "stoneHatchet", numbers: { shortening: 4 }, wear: 0 },
    ],
    [
      "a number added",
      {
        kind: "stoneHatchet",
        numbers: { shortening: 4, uses: 30, blows: 3 },
        wear: 0,
      },
    ],
    ["uses 0", toporek(4, 0, 0)],
    ["shortening below 0", toporek(-1, 30, 0)],
    ["shortening fractional", toporek(1.5, 30, 0)],
    ["uses text", toporek(4, "30", 0)],
    ["uses beyond the safe integers", toporek(4, 2 ** 53, 0)],
    ["wear at its uses", toporek(4, 30, 30)],
    ["wear above its uses", toporek(4, 30, 31)],
    ["wear below 0", toporek(4, 30, -1)],
  ];
  for (const at of Object.keys(TOPOREK_PLACES))
    for (const [name, piece] of refused)
      assertRefused(`${at}: ${name}`, withToporekAt(at, piece), "shape");
});

/** A lantern with the uses it holds and those it has borne (D-1016). */
const lantern = (uses, wear) => ({
  kind: "lantern",
  numbers: { uses },
  wear,
});

/** The places a lantern can stand in, each a count beside its list: no slot of a gear takes it. */
const LANTERN_HOLDERS = {
  "the chest": (game) => [game.team.chest.pieces, game.team.chestPieces],
  "the map run's backpack": ({ run }) => [
    run.character.backpack,
    run.character.backpackPieces,
  ],
  "the combat result's backpack": (game) => [
    fought(game).backpack,
    fought(game).backpackPieces,
  ],
};

/** The document of `documentWithPieces` with the lantern `piece` in the place `at` names. */
function withLanternAt(at, piece) {
  return changed((game) => {
    const [counts, pieces] = LANTERN_HOLDERS[at](game);
    counts.lantern = 1;
    pieces.push(piece);
  });
}

// invariant: save-version
// Catches a load that admits a lantern already worn out or one with no uses of its own, which the
// game never keeps, or that refuses a lantern at its last use.
test("a lantern loads with a wear below its uses, and is refused whole as shape with a wear at them or without its number, at each place", () => {
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  for (const at of Object.keys(LANTERN_HOLDERS)) {
    const last = withLanternAt(at, lantern(20, 19));
    assert.deepEqual(
      loadSavedGame(structuredClone(last)),
      { ok: true, state: last.game },
      `a lantern at its last use, at ${at}`,
    );
    for (const [name, piece] of [
      ["a wear at its uses", lantern(20, 20)],
      ["minutes", { kind: "lantern", numbers: { minutes: 20 }, wear: 0 }],
      ["no number", { kind: "lantern", numbers: {}, wear: 0 }],
    ])
      assertRefused(
        `a lantern with ${name}, at ${at}`,
        withLanternAt(at, piece),
        "shape",
      );
  }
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
  const document = documentWithWorn();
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
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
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

/** The place of a count of the club and the list of pieces beside it, in each holder of the document. */
const COUNT_AND_PIECES = {
  "the chest": {
    count: (game) => game.team.chest.pieces,
    pieces: (game) => game.team.chestPieces,
  },
  "the map run's backpack": {
    count: (game) => game.run.character.backpack,
    pieces: (game) => game.run.character.backpackPieces,
  },
  "the combat result's backpack": {
    count: (game) => fought(game).backpack,
    pieces: (game) => fought(game).backpackPieces,
  },
};

// invariant: save-version
// Catches a load that reads the counts of a holder and its pieces each by itself, so that a count of
// clubs the pieces do not hold, or a piece the count does not name, loads, and a character holds a club
// that no piece stands for or a piece no count counts.
test("a count of clubs one above or one below the pieces a holder lists, or a piece more or less than its count, is refused whole as shape, in each holder", () => {
  // decision: D-469 "The game's data say of each kind of item whether it is counted or kept piece by piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  assert.equal(
    loadSavedGame(documentWithPieces()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  for (const [place, { count, pieces }] of Object.entries(COUNT_AND_PIECES)) {
    const listed = pieces(documentWithPieces().game).length;
    assert.ok(listed >= 1, `${place}: precondition: it holds a piece`);
    const changes = {
      "a count one above the pieces": (game) => (count(game).club = listed + 1),
      "a count one below the pieces": (game) => (count(game).club = listed - 1),
      "no count of the club beside the pieces": (game) =>
        delete count(game).club,
      "a piece more than the count": (game) =>
        pieces(game).push(club(12, 20, 0)),
      "a piece less than the count": (game) => pieces(game).pop(),
    };
    for (const [name, change] of Object.entries(changes))
      assertRefused(`${name}, in ${place}`, changed(change), "shape");
  }
});

/** The gear and the pieces of it of each holder that has one, the slot being the main hand. */
const GEAR_AND_PIECES = {
  "the team's character": {
    gear: (game) => game.team.characters[0].gear,
    pieces: (game) => game.team.characters[0].gearPieces,
  },
  "the map run's character": {
    gear: (game) => game.run.character.gear,
    pieces: (game) => game.run.character.gearPieces,
  },
  "the combat result": {
    gear: (game) => fought(game).gear,
    pieces: (game) => fought(game).gearPieces,
  },
};

// invariant: save-version
// Catches a load that reads the slots of a gear and the pieces it holds each by itself, so that a hand
// naming the club with no piece, a piece in an empty hand, or the piece of a club under the stick loads,
// and the strike or the repair of the hand then throws or deals the damage of a piece that is not there.
test("a hand that names the club with no piece, an empty hand with a piece, and a piece of the club under the stick are each refused whole as shape, in each gear", () => {
  // decision: D-469 "The game's data say of each kind of item whether it is counted or kept piece by piece."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const game = documentWithPieces().game;
  for (const [place, { gear, pieces }] of Object.entries(GEAR_AND_PIECES)) {
    assert.equal(
      gear(game).mainHand,
      "club",
      `${place}: precondition: the club is in the main hand`,
    );
    assert.notEqual(
      pieces(game).mainHand,
      null,
      `${place}: precondition: its piece is there`,
    );
    const changes = {
      "the club in the main hand and no piece there": (document) =>
        (pieces(document).mainHand = null),
      "an empty main hand and a piece there": (document) =>
        (gear(document).mainHand = null),
      "the stick in the main hand and the club's piece there": (document) =>
        (gear(document).mainHand = "stick"),
    };
    for (const [name, change] of Object.entries(changes))
      assertRefused(`${name}, at ${place}`, changed(change), "shape");
  }
});

/** The counts of blows of each place of the document that holds them, by the place's name. */
const WEAR_AT = {
  "the team's character": (game) => game.team.characters[0].wear,
  "the map run's character": (game) => game.run.character.wear,
  "the combat result": (game) => fought(game).wear,
};

// invariant: save-version
// Catches a load that still reads a count of blows of the club, which wears at its pieces (D-471) and
// whose count the game no longer holds, or one that no longer reads the stick's.
test("the counts of blows hold the stick alone: a count of the club among them, or none of the stick, is refused whole as shape, at each place", () => {
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon"
  const game = documentWithPieces().game;
  for (const [place, wearOf] of Object.entries(WEAR_AT))
    assert.deepEqual(
      Object.keys(wearOf(game)),
      ["stick"],
      `${place}: precondition: the game holds the stick's count alone`,
    );
  for (const [place, wearOf] of Object.entries(WEAR_AT)) {
    const changes = {
      "a count of the club beside the stick's": (wear) => (wear.club = 0),
      "a count of the club with blows beside the stick's": (wear) =>
        (wear.club = 7),
      "a count of the club in place of the stick's": (wear) => {
        delete wear.stick;
        wear.club = 0;
      },
      "no count at all": (wear) => delete wear.stick,
    };
    for (const [name, change] of Object.entries(changes))
      assertRefused(
        `${name}, at ${place}`,
        changed((document) => change(wearOf(document))),
        "shape",
      );
  }
});

// invariant: save-version
// Catches a load that refuses a count at the stick's limit of blows, which the load reads no limit of the data for.
test("the stick's count at its limit of blows loads at each place, as the counts of blows do", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  for (const [place, wearOf] of Object.entries(WEAR_AT)) {
    const document = changed((game) => {
      wearOf(game).stick = ITEMS.stick.weapon.blows;
    });
    assert.deepEqual(
      loadSavedGame(structuredClone(document)),
      { ok: true, state: document.game },
      place,
    );
  }
});

/** A document of `state` as the game saves it and the browser stores it: the text of JSON, parsed again. */
function documentOf(state) {
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(state, SAVE_MS))));
}

/** Asserts that `state`, saved and loaded back, is the state the document holds. A manual map run going on comes back paused, so it is saved paused. */
function assertLoadsAlike(state, label) {
  const document = documentOf(
    state.run === null ? state : { ...state, paused: true },
  );
  assert.deepEqual(
    loadSavedGame(document),
    { ok: true, state: document.game },
    label,
  );
}

const ENTRY = (item, count) => ({ item, count });
const RULE = (action) => ({ condition: ALWAYS, action });

/**
 * A game that knows everything, with Ala, a craftsman, Skraj lasu and Las solved, Ala holding enough
 * practice in the tree of weapon making („Wytwarzanie broni”) to repair clubs, the first program holding
 * the trip plan given, and the chest holding what `chest` counts and `chestPieces` lists.
 */
function gameWith({
  rules,
  take = [],
  bring = [],
  chest = {},
  chestPieces = [],
}) {
  const created = createCharacter(newKnowingGame(), "Ala", "craftsman").state;
  const state = editProgram(created, 1, {
    ...programFromRules(...rules),
    tripPlan: { take, bring },
  }).state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: {
      ...state.team,
      chest: { pieces: { ...chest } },
      chestPieces,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: {
          ...character.skills,
          weaponCrafting: { practice: 35, ranks: { repair: 1 } },
        },
      })),
    },
  });
}

/** Runs `body` with Las solved by a streak of `streak` minutes in place of its 480, and the data as they were after it. */
function withShortForest(streak, body) {
  const original = MAPS.forest;
  MAPS.forest = { ...original, solving: { streak } };
  try {
    return body();
  } finally {
    MAPS.forest = original;
  }
}

// invariant: save-version
// Catches a state the game makes that its own load refuses (D-386): the map run of this walk makes a
// club, puts one on, strikes with it to its break, puts on the next, repairs it and brings a club
// out, and each game minute of it is saved and loaded back.
test("every game minute of a map run that made, put on, struck with to its break, repaired and brought out a club saves and loads back alike", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  withShortForest(40, () => {
    const worn = club(12, 20, 18);
    const older = club(13, 22, 12);
    let state = send(
      gameWith({
        rules: [
          RULE({ kind: "craft", item: "club" }),
          RULE({ kind: "strike", item: "club" }),
          RULE({ kind: "repair", item: "club" }),
          RULE({ kind: "equip", item: "club" }),
          RULE({ kind: "explore" }),
        ],
        take: [
          ENTRY("club", 2),
          ENTRY("stone", 1),
          ENTRY("stick", 1),
          ENTRY("rope", 2),
        ],
        bring: [ENTRY("club", 2)],
        chest: { club: 2, stone: 1, stick: 1, rope: 2 },
        chestPieces: [worn, older],
      }),
      { mapId: "forest", characterId: 1 },
      REAL_MS,
    ).state;
    assert.deepEqual(state.run.character.backpackPieces, [worn, older]);
    const seen = { made: false, putOn: false, broke: false, repaired: false };
    let before = state.run.character;
    while (!state.run.completion) {
      assert.equal(state.run.death, null, "the character lives");
      assert.ok(state.run.minute < 100, "the map run completes");
      // The wolf's attack at the minute 16 is the one thing the walk sets: the map run then plays it.
      if (state.run.minute === 16)
        state = {
          ...state,
          run: {
            ...state.run,
            current: null,
            activeCombat: {
              creatureId: "wolf",
              attackMinute: 16,
              resolveMinute: 17,
            },
          },
        };
      state = advanceMinutes(state, 1).state;
      assertLoadsAlike(state, `minute ${state.run.minute}`);
      const after = state.run.character;
      const was = before.gearPieces.mainHand;
      const is = after.gearPieces.mainHand;
      if (after.backpackPieces.length > before.backpackPieces.length)
        seen.made ||= after.backpack.club > before.backpack.club;
      if (was === null && is !== null) seen.putOn = true;
      if (was !== null && is === null && after.gear.mainHand === null)
        seen.broke = true;
      if (was !== null && is !== null && is.wear < was.wear - 5)
        seen.repaired = true;
      before = after;
    }
    assert.deepEqual(seen, {
      made: true,
      putOn: true,
      broke: true,
      repaired: true,
    });
    assertLoadsAlike(state, "the minute of the completion");
    assert.equal(state.run.deposited[0].item, "club", "a club is brought out");
    assert.equal(state.team.chestPieces.length, 1);
    assert.equal(state.team.chest.pieces.club, 1);
  });
});

// invariant: save-version
// Catches a state of the merge of an earning loop's map run, or of a death, that the game makes with
// a club in it and its own load refuses (D-386).
test("the states of an earning loop's start and of the merge of its map run, and of a death with a use left and with none, save and load back alike", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-460 "At the end of a map run of an earning loop the character's gear is merged slot by slot: a slot the player changed since that map run started keeps the player's choice, and the piece the map run left in it goes to the chest, or is lost where the chest has no room, as loot beyond the free room of the chest is; any other slot takes what the map run left."
  // decision: D-190 "The gear of a character, which is no part of what it carried (D-183), is taken by a death when the resurrection has no use left to spend on it, and by no other"
  withShortForest(30, () => {
    const explore = [RULE({ kind: "explore" })];
    const base = () =>
      gameWith({
        rules: explore,
        chest: { club: 2, stick: 1 },
        chestPieces: [club(12, 20, 5), club(13, 22, 9)],
      });

    // The player puts the first club of the chest on, the loop starts, the player changes the hand to
    // the stick, and the map run goes on to its completion, which merges the hand.
    let state = putOnPiece(base(), 1, "mainHand", "club").state;
    assertLoadsAlike(state, "a club put on");
    state = startLoop(
      state,
      { mapId: "forest", characterId: 1 },
      REAL_MS,
    ).state;
    assertLoadsAlike(
      state,
      "the earning loop started with the club in the hand",
    );
    state = putOnPiece(state, 1, "mainHand", "stick").state;
    assert.deepEqual(state.team.characters[0].changedSlots, ["mainHand"]);
    assertLoadsAlike(state, "the hand changed during the map run");
    state = advanceLoopRun(state, 1, 40).state;
    assert.ok(
      state.loops[1].run.completion,
      "precondition: the map run completed",
    );
    state = endLoopRun(state, 1, REAL_MS).state;
    assert.equal(
      state.loops[1].completed,
      1,
      "precondition: the end was taken",
    );
    assert.equal(state.team.characters[0].gear.mainHand, "stick");
    assertLoadsAlike(state, "the merge of the map run");

    // A manual map run that the cold kills one minute on, with a club in the hand and one carried.
    for (const spent of [0, 3]) {
      const entered = putOnPiece(base(), 1, "mainHand", "club").state;
      const sent = send(
        {
          ...editProgram(entered, 1, {
            ...programFromRules(),
            tripPlan: { take: [ENTRY("club", 1)], bring: [] },
          }).state,
          team: {
            ...entered.team,
            resurrectionUsesSpent: spent,
            resurrectionNextReturnAtMs: spent === 0 ? null : REAL_MS + 10 ** 9,
          },
        },
        { mapId: "forest", characterId: 1 },
        REAL_MS,
      ).state;
      assertLoadsAlike(sent, `a club carried, ${spent} uses spent`);
      const dying = {
        ...sent,
        run: {
          ...sent.run,
          body: { temperature: 30, satiety: 100, health: 0.1 },
        },
      };
      const dead = advanceMinutes(dying, 1).state;
      assert.ok(dead.run.death, `${spent} uses spent: precondition: the death`);
      const settled = settleDeath(dead, REAL_MS).state;
      assert.equal(
        settled.team.characters[0].gear.mainHand,
        spent === 0 ? "club" : null,
        `${spent} uses spent: the gear is taken only with none left`,
      );
      assert.equal(
        settled.team.characters[0].gearPieces.mainHand === null,
        spent !== 0,
        `${spent} uses spent: the piece goes with the gear`,
      );
      assertLoadsAlike(settled, `a death settled, ${spent} uses spent`);
    }
  });
});

// Catches a map run whose generator of extraction starts from another stream or from no seed.
test("a map run starts the generator of extraction from its seed", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  for (const seed of [1, 77, 204219582]) {
    const { run } = newMapRun(MAPS.forest, seed, KICKING, {
      mapId: "forest",
      characterId: 1,
    });
    assert.equal(run.extractionRandom, streamState(seed, "extraction"));
  }
});
