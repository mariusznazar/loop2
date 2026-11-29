// The blows of wear that each kind of weapon has lost, in the game state: the counts a character holds,
// the counts a map run starts with, the limit of blows of a weapon for a character, and the counts the
// saved game state holds. The expectations come from D-145 (the character holds the count of blows, one
// for each kind of weapon, and a piece breaks at the limit of blows its data give), D-379 („Mocne
// wiązanie” +5 blows for a weapon the data mark for binding) and D-213 and D-206 (the strict load) in
// foundations/decisions.md. The limits of blows are read from the items' data, never written here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { blowLimit } from "../../dist/browser/sim/wear.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const STICK_BLOWS = ITEMS.stick.weapon.blows;
const CLUB_BLOWS = ITEMS.club.weapon.blows;
const STICK_STRIKE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "strike", item: "stick" },
});

/** The skills of a character holding three points of „Wytwarzanie prostych narzędzi” and `ranks` bought. */
function toolmaking(ranks) {
  return { toolmaking: { practice: 35, ranks } };
}

/** Ala, created in a game that knows everything and has solved Skraj lasu, holding `change` beside her own. */
function withAla(change = {}) {
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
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

test("a new character has lost no blow of the stick and none of the club, and holds a count for no other item", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  const [ala] = createCharacter(newKnowingGame(), "Ala").state.team.characters;
  assert.deepEqual(ala.wear, { stick: 0, club: 0 });
});

test("a sent map run's character holds the counts of blows of the team's character, and a map run given none starts from a new character's", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  const state = withAla({ wear: { stick: 3, club: 11 } });
  const sent = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  assert.deepEqual(sent.run.character.wear, { stick: 3, club: 11 });
  assert.deepEqual(
    state.team.characters[0].wear,
    { stick: 3, club: 11 },
    "the team's character keeps its counts",
  );
  const given = newMapRun(MAPS.forest, 1, STICK_STRIKE, {
    mapId: "forest",
    characterId: 1,
  }).run;
  assert.deepEqual(given.character.wear, { stick: 0, club: 0 });
});

// Catches a bonus of „Mocne wiązanie” left out of the limit, given to the stick, which carries no mark
// of binding, or counted other than by 5 blows a rank.
test("the limit of blows of the club grows with „Mocne wiązanie” and that of the stick does not", () => {
  // decision: D-379 "Each rank of a branch of „Wytwarzanie prostych narzędzi” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1 · 1 · 2"
  const bound = (rank) => toolmaking(rank === 0 ? {} : { strongBinding: rank });
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) => blowLimit(bound(rank), "club")),
    [CLUB_BLOWS, CLUB_BLOWS + 5, CLUB_BLOWS + 10, CLUB_BLOWS + 15],
  );
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) => blowLimit(bound(rank), "stick")),
    [STICK_BLOWS, STICK_BLOWS, STICK_BLOWS, STICK_BLOWS],
  );
  assert.equal(blowLimit({}, "club"), CLUB_BLOWS, "a character with no skill");
});

/**
 * Ala with one rank of „Mocne wiązanie”, sent to Las with the strike with the stick, each kind of
 * weapon one blow below its limit, and a fight with the wolf resolved at minute 0 as the record of the
 * last combat of her map run: the saved document of that state, stamped at SAVE_MS.
 */
function documentAtTheEdge() {
  const wear = { stick: STICK_BLOWS - 1, club: CLUB_BLOWS + 5 - 1 };
  const state = withAla({ wear, skills: toolmaking({ strongBinding: 1 }) });
  const sent = send(
    {
      ...state,
      programs: [{ ...state.programs[0], program: STICK_STRIKE }],
    },
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  const run = {
    ...sent.run,
    character: {
      ...sent.run.character,
      backpack: { ...sent.run.character.backpack, stick: 1 },
    },
  };
  const result = resolveCombat(run, "wolf", STICK_STRIKE);
  return savedGame(
    withSaveTime(
      {
        ...sent,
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
test("the counts of blows load back from the character, the map run's character and the result of a fight, each one blow below its weapon's limit for the character's ranks", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  const document = documentAtTheEdge();
  const game = document.game;
  // Preconditions: the club stands above the limit its data give alone, and the fight has turns.
  assert.ok(game.team.characters[0].wear.club >= CLUB_BLOWS);
  assert.ok(game.run.lastCombat.result.exchanges[0].characterAction !== null);
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  for (const [place, read] of Object.entries(PLACES))
    assert.deepEqual(
      read(loaded.state),
      { stick: STICK_BLOWS - 1, club: CLUB_BLOWS + 5 - 1 },
      place,
    );
  assert.deepEqual(
    loaded.state.run.lastCombat.result.exchanges.map(
      (exchange) => exchange.characterAction?.broke,
    ),
    game.run.lastCombat.result.exchanges.map(
      (exchange) => exchange.characterAction?.broke,
    ),
  );
});

// invariant: save-version
test("a count of blows at its weapon's limit, below 0, fractional, beyond the safe integers or no number, a weapon missing or another item counted is refused as shape, at each of its places", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const crafted = {
    "the stick at its limit, which „Mocne wiązanie” does not raise": (wear) => {
      wear.stick = STICK_BLOWS;
    },
    "the club at its limit with the rank bought": (wear) => {
      wear.club = CLUB_BLOWS + 5;
    },
    "a count below 0": (wear) => {
      wear.stick = -1;
    },
    "a fractional count": (wear) => {
      wear.club = 0.5;
    },
    "a count beyond the safe integers": (wear) => {
      wear.club = 2 ** 53;
    },
    "a count written as text": (wear) => {
      wear.stick = "0";
    },
    "a count of null": (wear) => {
      wear.club = null;
    },
    "the club missing": (wear) => {
      delete wear.club;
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
      game.run.character.wear = [STICK_BLOWS - 1, CLUB_BLOWS + 4];
    },
    "no counts at the team's character": (game) => {
      delete game.team.characters[0].wear;
    },
    "the rank of „Mocne wiązanie” taken from the team's character": (game) => {
      game.team.characters[0].skills.toolmaking.ranks = {};
    },
    "the rank of „Mocne wiązanie” taken from the map run's character": (
      game,
    ) => {
      game.run.character.skills.toolmaking.ranks = {};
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
  // The second turn's strike took no piece from the backpack, so it may become a kick.
  const kick = (game) => {
    Object.assign(turn(game, 1), { action: { kind: "kick" } });
  };
  assert.equal(
    loadSavedGame(
      changed((game) => {
        turn(game, 0).broke = true;
      }),
    ).ok,
    true,
    "a strike that broke its weapon",
  );
  assert.equal(
    loadSavedGame(changed(kick)).ok,
    true,
    "precondition: a kick that broke nothing loads",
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
      kick(game);
      turn(game, 1).broke = true;
    },
  }))
    assert.deepEqual(
      loadSavedGame(changed(change)),
      { ok: false, reason: "shape" },
      name,
    );
});
