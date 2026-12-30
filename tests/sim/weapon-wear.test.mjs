// The blows of wear that each kind of weapon counted in pieces has lost, in the game state: the counts a
// character holds, the counts a map run starts with, the limit of blows of a weapon counted in pieces, the
// wear and the break of a weapon in an encounter, and the counts the saved game state holds. A weapon
// kept piece by piece, the club, has no count: it wears at its piece (D-471). The expectations come
// from D-145 (the character holds the count of blows, one for each kind of weapon counted in pieces,
// each strike loses one blow, and a piece breaks at the limit of blows its data give), D-457 (an empty hand takes its piece
// from the backpack at the strike), D-144 (the damage of the stick
// and the club in their rows; the fox of the fixture has 24 health and no defence), D-473 („Mocne wiązanie” acts at the making of a piece, not on a count)
// and D-213 and D-206 (the strict load) in foundations/decisions.md. The limits of blows are read from
// the items' data, never written here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { newGearPieces } from "../../dist/browser/sim/character.js";
import { takeOffPiece } from "../../dist/browser/sim/gear.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { blowLimit } from "../../dist/browser/sim/wear.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const STICK_BLOWS = ITEMS.stick.weapon.blows;
const CLUB_BLOWS = ITEMS.club.weapon.blows;
const ALWAYS = { kind: "always" };
const EMPTY_HAND = { kind: "emptyPlace", place: "mainHand" };
const STRIKE_STICK = { kind: "strike", item: "stick" };
const STRIKE_CLUB = { kind: "strike", item: "club" };
const KICK = { kind: "kick" };
const DODGE = { kind: "dodge" };
const PRESSURE = { kind: "pressure", item: "bandage" };
const EQUIP_CLUB = { kind: "equip", item: "club" };
const STICK_STRIKE = programFromRules({
  condition: ALWAYS,
  action: STRIKE_STICK,
});

/** The gear of a new character: the nine slots of the data, each holding none. */
const EMPTY_GEAR = {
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
const NO_PIECES = {
  stick: 0,
  berry: 0,
  moss: 0,
  fiber: 0,
  stone: 0,
  rope: 0,
  club: 0,
  bandage: 0,
};

const NO_GEAR_PIECES = Object.fromEntries(
  Object.keys(EMPTY_GEAR).map((slot) => [slot, null]),
);
const clubPiece = () => pieceOfKind("club");
/** The pieces of `count` clubs of the backpack, each a piece of the kind with its numbers. */
const clubPieces = (count) => Array.from({ length: count }, clubPiece);

/**
 * The result of a fight with the fox of a map run of Las at its start whose character follows the
 * rules `rules`, holds `gear` in its slots and `pieces` in its backpack, has lost `wear` blows of each
 * kind of weapon counted in pieces in its counts and holds `skills`, at `health`. A club in the main hand is the piece
 * `held`, a whole one of the kind where none is given; the clubs of the backpack are `packed`, as many
 * whole ones as its count says where none are given.
 */
function fight(
  rules,
  {
    gear = {},
    pieces = {},
    wear,
    skills = {},
    health = 100,
    held = clubPiece(),
    packed = clubPieces(pieces.club ?? 0),
  },
) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    {
      skills,
      backpack: { ...NO_PIECES, ...pieces },
      gear: { ...EMPTY_GEAR, ...gear },
      wear,
      backpackPieces: packed,
      gearPieces: {
        ...NO_GEAR_PIECES,
        mainHand: gear.mainHand === "club" ? held : null,
      },
    },
  );
  return resolveCombat(
    { ...run, body: { ...run.body, health } },
    "fox",
    program,
  );
}

/** For each exchange of a result, the character's action as its kind and target, or null. */
function acts(result) {
  return result.exchanges.map(
    ({ characterAction }) =>
      characterAction &&
      [characterAction.action.kind, characterAction.action.item]
        .filter(Boolean)
        .join(" "),
  );
}

/** For each exchange of a result, `field` of the character's action, or null where it gave up its turn. */
function marks(result, field) {
  return result.exchanges.map(
    ({ characterAction }) => characterAction?.[field] ?? null,
  );
}

const always = (action) => ({ condition: ALWAYS, action });

/** The skills of a craftsman with `ranks` bought: its three trees of making, each at the fourth level. */
function craftsman(ranks) {
  // A tree holds the ranks of its own branches only, as a saved game requires (D-213).
  const own = (skill) =>
    Object.fromEntries(
      Object.entries(ranks).filter(([id]) => BRANCHES[id]?.skill === skill),
    );
  return {
    weaponCrafting: { practice: 15, ranks: own("weaponCrafting") },
    toolCrafting: { practice: 22, ranks: own("toolCrafting") },
    clothingCrafting: { practice: 15, ranks: own("clothingCrafting") },
  };
}

/** Ala, created in a game that knows everything and has solved Skraj lasu, holding `change` beside her own. */
function withAla(change = {}) {
  const state = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
    "craftsman",
  ).state;
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        ...change,
        skills: { ...character.skills, ...change.skills },
      })),
    },
  };
}

test("a new character has lost no blow of the stick, and holds a count for no other item, the club, kept piece by piece, included", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const [ala] = createCharacter(newKnowingGame(), "Ala").state.team.characters;
  assert.deepEqual(ala.wear, { stick: 0 });
});

test("a sent map run's character holds the counts of blows of the team's character, and a map run given none starts from a new character's", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  const state = withAla({ wear: { stick: 3 } });
  const sent = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  assert.deepEqual(sent.run.character.wear, { stick: 3 });
  assert.deepEqual(
    state.team.characters[0].wear,
    { stick: 3 },
    "the team's character keeps its counts",
  );
  const given = newMapRun(MAPS.forest, 1, STICK_STRIKE, {
    mapId: "forest",
    characterId: 1,
  }).run;
  assert.deepEqual(given.character.wear, { stick: 0 });
});

// Catches a bonus of „Mocne wiązanie” added to the limit of a weapon counted in pieces: the stick carries
// no mark of binding, and the ranks act at the making of a piece (D-473), so the limit is the data's blows
// whatever the character bought.
test("the limit of blows of a weapon counted in pieces is the blows its data give, whatever ranks of „Mocne wiązanie” a character bought", () => {
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand; the count of blows that the next sentence gives is that of a weapon counted in pieces alone, which breaks at the limit of blows the data of the item give, leaving the main hand"
  assert.equal(blowLimit("stick"), STICK_BLOWS);
  const result = fight([always(STRIKE_STICK)], {
    gear: { mainHand: "stick" },
    wear: { stick: STICK_BLOWS - 1 },
    skills: craftsman({ strongBinding: 3 }),
  });
  assert.equal(
    result.gear.mainHand,
    null,
    "a stick one blow from its data's limit breaks at the next strike",
  );
  assert.deepEqual(result.wear, { stick: 0 });
});

// Catches a strike that wears no weapon, wears it by more than one blow, wears the other kind, or wears
// the kind of the weapon in the hand rather than the kind it struck with.
test("each strike with a stick loses one blow of its count, and each with a club one blow of its piece and none of the counts", () => {
  // decision: D-145 "Every weapon loses one blow of wear with each strike it deals"
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  // The fox's 24 health takes four strikes of the stick and two of the club.
  const stick = fight([always(STRIKE_STICK)], {
    gear: { mainHand: "stick" },
    wear: { stick: 2 },
  });
  assert.deepEqual(acts(stick), Array(4).fill("strike stick"));
  assert.deepEqual(stick.wear, { stick: 6 });
  assert.deepEqual(stick.gear, { ...EMPTY_GEAR, mainHand: "stick" });

  // A club wears at its piece: the piece in the hand has lost the two blows, and the character's counts
  // stay as they were (D-471).
  const club = fight([always(STRIKE_CLUB)], {
    gear: { mainHand: "club" },
    held: { ...clubPiece(), wear: 5 },
    wear: { stick: 2 },
  });
  assert.deepEqual(acts(club), ["strike club", "strike club"]);
  assert.deepEqual(club.gearPieces.mainHand, { ...clubPiece(), wear: 7 });
  assert.deepEqual(club.wear, { stick: 2 });
  assert.deepEqual(club.gear, { ...EMPTY_GEAR, mainHand: "club" });
});

// Catches a kick, a dodge or „Ucisk” counted as a blow of the weapon in the hand.
test("a kick, a dodge and „Ucisk” lose no blow of the weapon in the hand", () => {
  // decision: D-145 "Every weapon loses one blow of wear with each strike it deals"
  const held = { gear: { mainHand: "stick" }, wear: { stick: 3 } };
  const kicks = fight([always(KICK)], held);
  const dodges = fight([always(DODGE)], held);
  const pressures = fight(
    [
      { condition: { kind: "healthBelow", value: 100 }, action: PRESSURE },
      always(KICK),
    ],
    {
      ...held,
      gear: { mainHand: "stick", pocket1: "bandage" },
      skills: { tending: { practice: 60, ranks: { pressure: 1 } } },
      health: 50,
    },
  );
  assert.ok(
    acts(kicks).every((act) => act === "kick") &&
      dodges.exchanges.some(
        ({ creatureAction }) => creatureAction?.defence?.kind === "dodge",
      ) &&
      acts(pressures).includes("pressure bandage"),
    "precondition: the fights are made of kicks, of dodges and of a „Ucisk” with kicks",
  );
  for (const [name, result] of Object.entries({ kicks, dodges, pressures })) {
    assert.deepEqual(result.wear, { stick: 3 }, name);
    assert.equal(result.gear.mainHand, "stick", name);
    assert.ok(
      marks(result, "broke").every((broke) => broke !== true),
      name,
    );
  }
});

// Catches a weapon that never breaks, breaks a blow early or late, breaks at a limit written in the
// code rather than read from its row or the blows of its piece, stays in the hand when it breaks, keeps
// its count (or its piece) after the break, or leaves the turn of its break unmarked or marks another turn.
test("the strike that reaches the weapon's limit breaks the piece: the main hand is empty, the stick's count is 0 and that turn alone is marked", () => {
  // decision: D-145 "Every weapon loses one blow of wear with each strike it deals"
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands, a break sets the count of its kind to zero"
  const stick = fight([always(STRIKE_STICK), always(KICK)], {
    gear: { mainHand: "stick" },
    wear: { stick: STICK_BLOWS - 2 },
  });
  // No stick is left anywhere, so the third turn's strike gives way to the kick.
  assert.deepEqual(acts(stick).slice(0, 3), [
    "strike stick",
    "strike stick",
    "kick",
  ]);
  assert.deepEqual(marks(stick, "broke").slice(0, 3), [false, true, false]);
  assert.equal(marks(stick, "broke").filter((broke) => broke).length, 1);
  assert.deepEqual(stick.gear, EMPTY_GEAR);
  assert.deepEqual(stick.wear, { stick: 0 });
  assert.equal(stick.backpack.stick, 0);

  // A club breaks at the blows of its own piece, the piece leaving the hand and the game, the counts of
  // the character as they were.
  const worn = { ...clubPiece(), wear: CLUB_BLOWS - 1 };
  const club = fight([always(STRIKE_CLUB), always(KICK)], {
    gear: { mainHand: "club" },
    held: worn,
    wear: { stick: 3 },
  });
  assert.deepEqual(acts(club).slice(0, 2), ["strike club", "kick"]);
  assert.deepEqual(marks(club, "broke").slice(0, 2), [true, false]);
  assert.deepEqual(club.gear, EMPTY_GEAR);
  assert.deepEqual(club.gearPieces, NO_GEAR_PIECES);
  assert.deepEqual(club.backpackPieces, []);
  assert.deepEqual(club.wear, { stick: 3 });

  // A rank of „Mocne wiązanie” held at the strike adds no blow to a piece already made: the same piece
  // breaks at the same blow (D-473).
  const bound = fight([always(STRIKE_CLUB), always(KICK)], {
    gear: { mainHand: "club" },
    held: worn,
    wear: { stick: 3 },
    skills: craftsman({ strongBinding: 1 }),
  });
  assert.deepEqual(acts(bound).slice(0, 2), ["strike club", "kick"]);
  assert.deepEqual(marks(bound, "broke").slice(0, 2), [true, false]);
  assert.deepEqual(bound.gear, EMPTY_GEAR);
  assert.deepEqual(bound.gearPieces, NO_GEAR_PIECES);
});

// Catches a refill that starts its piece fresh, a refill after the strike rather than before it, a
// break before the strike's count, or a hand refilled at the break rather than at the next strike.
test("the next strike with an empty hand takes a piece of its weapon from the backpack and wears on from that kind's count", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  const broken = fight([always(STRIKE_STICK)], {
    gear: { mainHand: "stick" },
    pieces: { stick: 1 },
    wear: { stick: STICK_BLOWS - 1 },
  });
  assert.deepEqual(acts(broken), Array(4).fill("strike stick"));
  assert.deepEqual(marks(broken, "broke"), [true, false, false, false]);
  assert.deepEqual(marks(broken, "refill"), [false, true, false, false]);
  assert.deepEqual(broken.gear, { ...EMPTY_GEAR, mainHand: "stick" });
  assert.equal(broken.backpack.stick, 0);
  assert.deepEqual(broken.wear, { stick: 3 });

  // A piece taken into an empty hand wears on from the count its kind stands at, so its first blow
  // breaks it, and the strike of the next turn takes another.
  const fresh = fight([always(STRIKE_STICK)], {
    pieces: { stick: 2 },
    wear: { stick: STICK_BLOWS - 1 },
  });
  assert.deepEqual(acts(fresh), Array(4).fill("strike stick"));
  assert.deepEqual(marks(fresh, "refill"), [true, true, false, false]);
  assert.deepEqual(marks(fresh, "broke"), [true, false, false, false]);
  assert.deepEqual(fresh.gear, { ...EMPTY_GEAR, mainHand: "stick" });
  assert.equal(fresh.backpack.stick, 0);
  assert.deepEqual(fresh.wear, { stick: 3 });
});

// Catches „Załóż” that sets a count to 0, sets the count of the kind it puts on to that of the kind it
// takes off, or wears the club in a count of the character rather than in its piece.
test("„Załóż — Tłuk” in a turn over a worn stick leaves the stick's count, and the club's strikes wear its piece and no count", () => {
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands"
  const worn = {
    gear: { mainHand: "stick" },
    pieces: { club: 1 },
    wear: { stick: 5 },
  };
  const swapped = fight([always(EQUIP_CLUB), always(KICK)], worn);
  assert.deepEqual(acts(swapped).slice(0, 2), ["equip club", "kick"]);
  assert.deepEqual(swapped.gear, { ...EMPTY_GEAR, mainHand: "club" });
  assert.deepEqual(swapped.backpack, { ...NO_PIECES, stick: 1 });
  assert.deepEqual(swapped.wear, { stick: 5 });

  const struck = fight([always(EQUIP_CLUB), always(STRIKE_CLUB)], worn);
  assert.deepEqual(acts(struck), ["equip club", "strike club", "strike club"]);
  assert.deepEqual(struck.wear, { stick: 5 });
  assert.deepEqual(struck.gearPieces.mainHand, { ...clubPiece(), wear: 2 });
});

// Catches taking a weapon off on the screen Postać setting the count of its kind to 0.
test("taking the club off on the screen Postać leaves the counts as they were and the piece's wear with the piece", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands"
  const state = withAla({
    gear: { ...EMPTY_GEAR, mainHand: "club" },
    gearPieces: { ...newGearPieces(), mainHand: { ...clubPiece(), wear: 9 } },
    wear: { stick: 5 },
  });
  const result = takeOffPiece(state, 1, "mainHand");
  assert.equal(result.refusal, null, "precondition: the club is taken off");
  const [ala] = result.state.team.characters;
  assert.equal(ala.gear.mainHand, null);
  assert.deepEqual(ala.wear, { stick: 5 });
  assert.equal(
    result.state.team.chestPieces.at(-1).wear,
    9,
    "the piece taken off goes into the chest with its wear",
  );
});

/** One strike with the stick, which takes it into the empty hand, and kicks after it. */
const STRIKE_ONCE = programFromRules(
  { condition: EMPTY_HAND, action: STRIKE_STICK },
  always(KICK),
);

/**
 * Ala with one rank of „Mocne wiązanie”, which the stick's limit does not rise with, sent to Las with one
 * strike with the stick and kicks after it, the stick one blow below its limit, and a fight with the fox resolved at minute 0 as the
 * record of the last combat of her map run, which her map run's character took as the game takes it:
 * the saved document of that state, stamped at SAVE_MS. The fight starts with the stick two blows below
 * its limit, so its one strike leaves the stick one below.
 */
function documentAtTheEdge() {
  const wear = { stick: STICK_BLOWS - 1 };
  const state = withAla({ wear, skills: craftsman({ strongBinding: 1 }) });
  const sent = send(
    {
      ...state,
      programs: [{ ...state.programs[0], program: STRIKE_ONCE }],
    },
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  const fighting = {
    ...sent.run,
    character: {
      ...sent.run.character,
      backpack: { ...sent.run.character.backpack, stick: 1 },
      wear: { ...wear, stick: STICK_BLOWS - 2 },
    },
  };
  const result = resolveCombat(fighting, "fox", STRIKE_ONCE);
  const run = {
    ...fighting,
    character: {
      ...fighting.character,
      gear: result.gear,
      gearPieces: result.gearPieces,
      backpack: result.backpack,
      backpackPieces: result.backpackPieces,
      wear: result.wear,
    },
  };
  return savedGame(
    withSaveTime(
      {
        ...sent,
        run: {
          ...run,
          lastCombat: {
            creatureId: "fox",
            attackMinute: 0,
            resolveMinute: 0,
            result,
          },
        },
      },
      SAVE_MS,
    ),
  );
}

/** The document of `documentAtTheEdge` with `change` made to its game in place. */
function changed(change) {
  const document = documentAtTheEdge();
  change(document.game);
  return document;
}

/** The places of the document that hold counts of blows. */
const PLACES = {
  "the team's character": (game) => game.team.characters[0].wear,
  "the map run's character": (game) => game.run.character.wear,
  "the result of the last combat": (game) => game.run.lastCombat.result.wear,
};

// invariant: save-version
test("the counts of blows load back from the character, the map run's character and the result of a fight, the stick's one blow below its limit and at the limit, which the character's ranks do not raise", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  const document = documentAtTheEdge();
  const game = document.game;
  // Preconditions: the fight has turns, and the counts hold the stick alone.
  assert.deepEqual(Object.keys(game.team.characters[0].wear), ["stick"]);
  assert.ok(game.run.lastCombat.result.exchanges[0].characterAction !== null);
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  for (const [place, read] of Object.entries(PLACES))
    assert.deepEqual(read(loaded.state), { stick: STICK_BLOWS - 1 }, place);
  assert.deepEqual(
    loaded.state.run.lastCombat.result.exchanges.map(
      (exchange) => exchange.characterAction?.broke,
    ),
    game.run.lastCombat.result.exchanges.map(
      (exchange) => exchange.characterAction?.broke,
    ),
  );
  // The stick at its limit: the load reads no limit of blows from the data, so the count loads as it stands.
  for (const [place, read] of Object.entries(PLACES)) {
    const atLimit = changed((document) => {
      read(document).stick = STICK_BLOWS;
    });
    assert.equal(loadSavedGame(atLimit).ok, true, `at the limit, at ${place}`);
  }
});

// invariant: save-version
test("a count of blows below 0, fractional, beyond the safe integers or no number, a weapon missing or another item counted is refused as shape, at each of its places", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const crafted = {
    "the club, kept piece by piece, counted beside the stick": (wear) => {
      wear.club = 0;
    },
    "a count below 0": (wear) => {
      wear.stick = -1;
    },
    "a fractional count": (wear) => {
      wear.stick = 0.5;
    },
    "a count beyond the safe integers": (wear) => {
      wear.stick = 2 ** 53;
    },
    "a count written as text": (wear) => {
      wear.stick = "0";
    },
    "a count of null": (wear) => {
      wear.stick = null;
    },
    "the stick missing": (wear) => {
      delete wear.stick;
    },
    "the rope counted beside the weapons": (wear) => {
      wear.rope = 0;
    },
  };
  assert.equal(
    loadSavedGame(documentAtTheEdge()).ok,
    true,
    "precondition: the document unchanged loads",
  );
  for (const [place, read] of Object.entries(PLACES))
    for (const [name, change] of Object.entries(crafted))
      assert.deepEqual(
        loadSavedGame(changed((game) => change(read(game)))),
        { ok: false, reason: "shape" },
        `${name}, at ${place}`,
      );
  for (const [name, change] of Object.entries({
    "a list in place of the counts": (game) => {
      game.run.character.wear = [STICK_BLOWS - 1];
    },
    "no counts at the team's character": (game) => {
      delete game.team.characters[0].wear;
    },
  }))
    assert.deepEqual(
      loadSavedGame(changed(change)),
      { ok: false, reason: "shape" },
      name,
    );
});

// invariant: save-version
test("the mark of a broken weapon of a turn is a boolean, and only a strike holds it true", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const turn = (game, index) =>
    game.run.lastCombat.result.exchanges[index].characterAction;
  assert.deepEqual(
    [0, 1].map((index) => {
      const { action, broke } = turn(documentAtTheEdge().game, index);
      return [action.kind, broke];
    }),
    [
      ["strike", false],
      ["kick", false],
    ],
    "precondition: the first turn strikes and breaks nothing, the second kicks",
  );
  assert.equal(
    loadSavedGame(
      changed((game) => {
        turn(game, 0).broke = true;
      }),
    ).ok,
    true,
    "a strike that broke its weapon",
  );
  for (const [name, change] of Object.entries({
    "a mark of null": (game) => {
      turn(game, 0).broke = null;
    },
    "a mark of 0": (game) => {
      turn(game, 0).broke = 0;
    },
    "a mark written as text": (game) => {
      turn(game, 0).broke = "false";
    },
    "no mark": (game) => {
      delete turn(game, 0).broke;
    },
    "a kick that broke a weapon": (game) => {
      turn(game, 1).broke = true;
    },
  }))
    assert.deepEqual(
      loadSavedGame(changed(change)),
      { ok: false, reason: "shape" },
      name,
    );
});
