// The pieces of the kinds kept piece by piece on the player's acts on the screen Postać: the pick of a
// slot lists each piece of the chest that fits as an option of its own, in the order the pieces came
// to the chest (D-461, D-474); the act of putting on takes the piece the player chose, or the piece
// that came first where it names a kind alone, and puts the piece the slot held into the chest as its
// last (D-461, D-474); taking off puts the piece into the chest as its last (D-461); a piece the map run
// going on of an earning loop holds goes into no chest (D-460); each putting on, exchanging and taking
// off counts one judging reset (D-463). Every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import {
  gearPick,
  putOnPiece,
  takeOffPiece,
} from "../../dist/browser/sim/gear.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  newKnowingGame,
  withEdgeSolved,
  completedByAll,
} from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const ANNA = 1;

// Three clubs, written out by their numbers; each is a piece of its own (D-469, D-470).
const FIRST = { kind: "club", numbers: { damage: 9, blows: 22 }, wear: 0 };
const SECOND = { kind: "club", numbers: { damage: 15, blows: 18 }, wear: 3 };
const THIRD = { kind: "club", numbers: { damage: 11, blows: 20 }, wear: 0 };

/** Anna alone, with the chest holding the given counts and the given pieces in their order. */
function withChest(counts, pieces) {
  const state = createCharacter(newGame(), "Anna").state;
  return {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { ...counts } },
      chestPieces: pieces.map((piece) => structuredClone(piece)),
    },
  };
}

/** Anna with the gear the test gives her, the pieces of the gear with it. */
function withGear(state, gear, gearPieces) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((listed) =>
        listed.id === ANNA
          ? {
              ...listed,
              gear: { ...listed.gear, ...gear },
              gearPieces: { ...listed.gearPieces, ...gearPieces },
            }
          : listed,
      ),
    },
  };
}

function anna(state) {
  return state.team.characters.find((listed) => listed.id === ANNA);
}

test("two clubs of the chest stand in the pick of the main hand as two options, in the order they came", () => {
  // decision: D-461 "Of an item kept piece by piece the pick holds a cell for each piece of the chest that fits the slot, in place of one cell for the item, each with the icon, the name and the numbers of that piece, in the order the pieces came into the chest (D-474), and choosing a cell moves that piece."
  const pick = gearPick(
    withChest({ club: 2 }, [FIRST, SECOND]),
    ANNA,
    "mainHand",
  );
  assert.deepEqual(
    pick.options.map((option) => option.item),
    ["club", "club"],
  );
  assert.deepEqual(
    pick.options.map((option) => option.piece),
    [FIRST, SECOND],
  );
  assert.equal(pick.takeOff, "emptySlot");
});

test("putting the second club on takes that one, and the first stays in the chest", () => {
  // decision: D-461 "Choosing an item moves one piece of it from the chest into the slot and the piece the slot held back into the chest"
  const state = putOnPiece(
    withChest({ club: 2 }, [FIRST, SECOND]),
    ANNA,
    "mainHand",
    "club",
    { piece: SECOND, place: 1 },
  ).state;
  assert.equal(anna(state).gear.mainHand, "club");
  assert.deepEqual(anna(state).gearPieces.mainHand, SECOND);
  assert.deepEqual(state.team.chestPieces, [FIRST]);
  assert.equal(state.team.chest.pieces.club, 1);
});

test("putting a club on by its kind alone takes the club that came first to the chest", () => {
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first"
  const result = putOnPiece(
    withChest({ club: 2 }, [FIRST, SECOND]),
    ANNA,
    "mainHand",
    "club",
  );
  assert.equal(result.refusal, null);
  assert.deepEqual(anna(result.state).gearPieces.mainHand, FIRST);
  assert.deepEqual(result.state.team.chestPieces, [SECOND]);
});

test("the club the hand held goes into the chest as its last piece when another club is put on", () => {
  // decision: D-461 "Choosing an item moves one piece of it from the chest into the slot and the piece the slot held back into the chest"
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place"
  const held = putOnPiece(
    withChest({ club: 3 }, [FIRST, SECOND, THIRD]),
    ANNA,
    "mainHand",
    "club",
    { piece: FIRST, place: 0 },
  ).state;
  assert.deepEqual(held.team.chestPieces, [SECOND, THIRD]);
  const exchanged = putOnPiece(held, ANNA, "mainHand", "club", {
    piece: THIRD,
    place: 1,
  }).state;
  assert.deepEqual(anna(exchanged).gearPieces.mainHand, THIRD);
  assert.deepEqual(exchanged.team.chestPieces, [SECOND, FIRST]);
  assert.equal(exchanged.team.chest.pieces.club, 2);
});

test("an exchange of a club for a club and a taking off each count one judging reset", () => {
  // decision: D-463 "The game state counts at each character, from 0, the acts of the player on the screen Postać that erase the character's judgings: each putting on, exchanging and taking off of a piece (D-461) and each take-back of a rank (D-492) counts one"
  const put = putOnPiece(
    withChest({ club: 2 }, [FIRST, SECOND]),
    ANNA,
    "mainHand",
    "club",
    { piece: FIRST, place: 0 },
  ).state;
  assert.equal(anna(put).judgingResets, 1);
  const exchanged = putOnPiece(put, ANNA, "mainHand", "club", {
    piece: SECOND,
    place: 0,
  }).state;
  assert.equal(anna(exchanged).judgingResets, 2);
  const off = takeOffPiece(exchanged, ANNA, "mainHand").state;
  assert.equal(anna(off).judgingResets, 3);
});

test("taking a club off puts its piece into the chest as the last one, with its wear", () => {
  // decision: D-461 "Choosing an item moves one piece of it from the chest into the slot and the piece the slot held back into the chest, and „Zdejmij” moves the piece of the slot into the chest"
  const worn = withGear(
    withChest({ club: 1 }, [SECOND]),
    { mainHand: "club" },
    { mainHand: FIRST },
  );
  const result = takeOffPiece(worn, ANNA, "mainHand");
  assert.equal(result.refusal, null);
  assert.equal(anna(result.state).gear.mainHand, null);
  assert.equal(anna(result.state).gearPieces.mainHand, null);
  assert.deepEqual(result.state.team.chestPieces, [SECOND, FIRST]);
  assert.equal(result.state.team.chest.pieces.club, 2);
});

test("a stick and a bandage keep one option each, with their counts", () => {
  const state = withChest({ stick: 2, bandage: 3 }, []);
  assert.deepEqual(gearPick(state, ANNA, "mainHand").options, [
    { item: "stick", count: 2 },
  ]);
  assert.deepEqual(gearPick(state, ANNA, "pocket1").options, [
    { item: "bandage", count: 3 },
  ]);
});

test("a touched club that the chest lacks, at a place it does not reach, is refused, and nothing moves", () => {
  const state = withChest({ club: 2 }, [FIRST, SECOND]);
  const result = putOnPiece(state, ANNA, "mainHand", "club", {
    piece: THIRD,
    place: 5,
  });
  assert.equal(result.refusal, "notInChest");
  assert.deepEqual(result.state, state);
});

// Catches an act that trusts the place of the cell over the piece the cell showed: a club taken from the
// front of the chest between the render of the pick and the act moves every later place down by one, and
// the act then puts on the club that stands at the old place, another one than the player touched.
test("a club taken from the front of the chest before the act leaves the touched club the one that goes on", () => {
  // decision: D-461 "Of an item kept piece by piece the pick holds a cell for each piece of the chest that fits the slot, in place of one cell for the item, each with the icon, the name and the numbers of that piece, in the order the pieces came into the chest (D-474), and choosing a cell moves that piece."
  const rendered = withChest({ club: 3 }, [FIRST, SECOND, THIRD]);
  const touched = gearPick(rendered, ANNA, "mainHand").options[1];
  assert.deepEqual(
    touched.piece,
    SECOND,
    "precondition: the cell shows SECOND",
  );
  const shifted = withChest({ club: 2 }, [SECOND, THIRD]);
  const result = putOnPiece(shifted, ANNA, "mainHand", "club", touched);
  assert.equal(result.refusal, null);
  assert.deepEqual(anna(result.state).gearPieces.mainHand, SECOND);
  assert.deepEqual(result.state.team.chestPieces, [THIRD]);
  assert.equal(result.state.team.chest.pieces.club, 1);
  assert.equal(anna(result.state).judgingResets, 1);
});

test("a touched club whose place the chest no longer reaches is found where it stands now", () => {
  // decision: D-461 "Of an item kept piece by piece the pick holds a cell for each piece of the chest that fits the slot, in place of one cell for the item, each with the icon, the name and the numbers of that piece, in the order the pieces came into the chest (D-474), and choosing a cell moves that piece."
  const touched = { piece: THIRD, place: 2 };
  const result = putOnPiece(
    withChest({ club: 2 }, [SECOND, THIRD]),
    ANNA,
    "mainHand",
    "club",
    touched,
  );
  assert.equal(result.refusal, null);
  assert.deepEqual(anna(result.state).gearPieces.mainHand, THIRD);
  assert.deepEqual(result.state.team.chestPieces, [SECOND]);
});

test("of two equal clubs the one at the touched place goes on, not the one that came first", () => {
  // decision: D-461 "Of an item kept piece by piece the pick holds a cell for each piece of the chest that fits the slot, in place of one cell for the item, each with the icon, the name and the numbers of that piece, in the order the pieces came into the chest (D-474), and choosing a cell moves that piece."
  const result = putOnPiece(
    withChest({ club: 3 }, [FIRST, SECOND, FIRST]),
    ANNA,
    "mainHand",
    "club",
    { piece: FIRST, place: 2 },
  );
  assert.equal(result.refusal, null);
  assert.deepEqual(anna(result.state).gearPieces.mainHand, FIRST);
  assert.deepEqual(result.state.team.chestPieces, [FIRST, SECOND]);
});

test("of two equal clubs, where the touched place holds another club, the first equal one goes on", () => {
  const result = putOnPiece(
    withChest({ club: 3 }, [FIRST, THIRD, FIRST]),
    ANNA,
    "mainHand",
    "club",
    { piece: FIRST, place: 1 },
  );
  assert.equal(result.refusal, null);
  assert.deepEqual(result.state.team.chestPieces, [THIRD, FIRST]);
});

// Catches an act that puts on another club where the touched one is gone, or one that counts a judging reset
// for an act it refused.
test("a touched club that no club of the chest equals is refused as not in the chest, and nothing changes", () => {
  // decision: D-461 "Of an item kept piece by piece the pick holds a cell for each piece of the chest that fits the slot, in place of one cell for the item, each with the icon, the name and the numbers of that piece, in the order the pieces came into the chest (D-474), and choosing a cell moves that piece."
  const worn = { ...FIRST, wear: 4 };
  const state = withChest({ club: 2 }, [FIRST, THIRD]);
  for (const touched of [
    { piece: SECOND, place: 1 },
    { piece: worn, place: 0 },
    { piece: { ...THIRD, numbers: { damage: 11, blows: 19 } }, place: 1 },
  ]) {
    const result = putOnPiece(state, ANNA, "mainHand", "club", touched);
    assert.equal(result.refusal, "notInChest");
    assert.deepEqual(result.state, state);
    assert.equal(anna(result.state).judgingResets, 0);
  }
});

test("in an earning loop the club the map run holds goes into no chest when another is put on", () => {
  // decision: D-460 "While that map run goes on, a piece the player puts on at the character leaves the chest at once and returns to it at once where the player takes it off, and the piece that map run holds in a slot the player has not yet changed goes into no chest, and needs no room in it, until this merge."
  const start = completedByAll(
    withEdgeSolved(createCharacter(newKnowingGame(), "Anna").state),
  );
  const state = withGear(
    {
      ...start,
      team: {
        ...start.team,
        chest: { pieces: { club: 1 } },
        chestPieces: [structuredClone(SECOND)],
      },
    },
    { mainHand: "club" },
    { mainHand: FIRST },
  );
  const looped = startLoop(
    state,
    { mapId: "forestEdge", characterId: ANNA },
    REAL_MS,
  ).state;
  const result = putOnPiece(looped, ANNA, "mainHand", "club", {
    piece: SECOND,
    place: 0,
  });
  assert.equal(result.refusal, null);
  assert.deepEqual(result.state.team.chestPieces, []);
  assert.equal(result.state.team.chest.pieces.club, undefined);
  assert.deepEqual(anna(result.state).gearPieces.mainHand, SECOND);
});
