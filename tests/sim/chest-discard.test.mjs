// The two acts that throw things out of the team's chest (D-983, D-984, D-985). The chest keeps a kind
// kept piece by piece twice, as a count and as its pieces, and each act has to leave the two agreeing.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  discardCounted,
  discardPiece,
} from "../../dist/browser/sim/chest-discard.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";

const club = (damage, wear = 0) => ({
  kind: "club",
  numbers: { damage, blows: 22 },
  wear,
});

/** A game of one character who holds a stick, with the chest given. */
function gameWith(pieces, chestPieces = []) {
  const state = createCharacter(newGame(1), "Ala").state;
  const [character] = state.team.characters;
  return {
    ...state,
    team: {
      ...state.team,
      chest: { pieces },
      chestPieces,
      characters: [
        { ...character, gear: { ...character.gear, mainHand: "stick" } },
      ],
    },
  };
}

// Breaks: the whole stock gone for a part of it, an entry of 0 left in the counts, another item or what a
// character has on taken too.
test("a number of pieces of a counted item leaves the chest, and the last of them takes its entry", () => {
  // decision: D-983 "What is thrown out is lost, gives nothing in exchange and frees its room at once."
  // decision: D-985 "Throwing out of the chest leaves what the characters have on untouched."
  const state = gameWith({ stick: 40, stone: 2 });
  const part = discardCounted(state, "stick", 15).state;
  assert.deepEqual(part.team.chest.pieces, { stick: 25, stone: 2 });
  // Nothing comes in exchange: the rest of the game is the same as before.
  assert.deepEqual(
    { ...part, team: { ...part.team, chest: state.team.chest } },
    state,
  );
  const none = discardCounted(part, "stick", 25).state;
  assert.deepEqual(none.team.chest.pieces, { stone: 2 });
  assert.deepEqual(state.team.chest.pieces, { stick: 40, stone: 2 });
});

// Breaks: an act refused because a map run goes on.
test("things leave the chest while a manual map run goes on", () => {
  // decision: D-985 "The player may throw things out of the chest at any time, while a manual map run goes on and while an earning loop runs included, and the game gives no warning that a loop then takes less: at its next sending the loop takes what is left."
  const started = gameWith({ stick: 3, club: 1 }, [club(14)]);
  const state = send(
    started,
    { mapId: "forestEdge", characterId: started.team.characters[0].id },
    0,
  ).state;
  assert.notEqual(state.run, null);
  const counted = discardCounted(state, "stick", 1).state;
  const both = discardPiece(counted, { piece: club(14), place: 0 }).state;
  assert.equal(both.team.chest.pieces.stick, 2);
  assert.equal(both.team.chest.pieces.club, undefined);
  assert.equal(both.run, state.run);
});

// Breaks: the 1 the field starts at refused, or the last piece of an item kept.
test("one piece, the field's first number, takes the only piece of an item", () => {
  // decision: D-983 "What is thrown out is lost, gives nothing in exchange and frees its room at once."
  const state = gameWith({ stick: 1 });
  assert.deepEqual(
    discardCounted(state, "stick", 1).state.team.chest.pieces,
    {},
  );
});

test("a number above what the chest still holds takes what it holds", () => {
  // decision: D-983 "{n} is the number in the field as it is typed, lowered to what the chest holds, and the game throws out as many as the button showed at the click, or what the chest still holds where that is fewer."
  const state = gameWith({ stick: 3 });
  assert.deepEqual(
    discardCounted(state, "stick", 40).state.team.chest.pieces,
    {},
  );
});

test("no whole number from 1, an item the chest holds none of and a kind kept piece by piece change nothing", () => {
  const state = gameWith({ stick: 3, club: 1 }, [club(14)]);
  for (const [item, count] of [
    ["stick", 0],
    ["stick", -1],
    ["stick", 1.5],
    ["stick", Number.NaN],
    ["stone", 1],
    ["club", 1],
  ])
    assert.equal(discardCounted(state, item, count).state, state, item);
});

// Breaks: the first club of the kind taken in place of the one shown, or the count and the pieces left
// disagreeing.
test("the piece the player saw leaves the chest, at its place or as the first equal one", () => {
  // decision: D-984 "The piece thrown out is the one the details show, found as a pick of the gear finds it (D-461), and the details then close."
  const [first, second, third] = [club(14), club(9), club(14)];
  const state = gameWith({ club: 3 }, [first, second, third]);
  const atPlace = discardPiece(state, { piece: club(14), place: 2 }).state;
  assert.deepEqual(atPlace.team.chestPieces, [first, second]);
  assert.deepEqual(atPlace.team.chest.pieces, { club: 2 });
  const moved = discardPiece(state, { piece: club(9), place: 0 }).state;
  assert.deepEqual(moved.team.chestPieces, [first, third]);
  assert.equal(state.team.chestPieces.length, 3);
});

test("no piece leaves the chest where none equals the one the player saw", () => {
  // decision: D-984 "Where no piece equal to it is left in the chest, nothing is thrown out and the details close with no message."
  const state = gameWith({ club: 1 }, [club(14, 1)]);
  assert.equal(discardPiece(state, { piece: club(14), place: 0 }).state, state);
});
