// The damage, the wear, the break and the repair of a weapon kept piece by piece, which are those of the
// piece in the main hand: two clubs of different numbers deal their own damage and break at their own
// blows, a piece keeps its wear where it goes to the backpack and comes back, „Napraw — Tłuk” gives
// blows back to the piece in the hand and its refusal reads that piece's wear, a rank of „Mocne
// wiązanie” bought after the making changes no club made, and the stick, counted in pieces, wears as it
// did, through the character's count. Expectations come from D-144 (the strike deals the damage of the
// piece in the hand, with the bought ranks added), D-145 (the wear counts at the piece, which breaks at
// the blows of its own; the stick keeps the count of the character), D-380 (the order of the refusals of
// the repair: the hand, then the wear, then the lack of the rope), D-562 and D-473 (the branch acts at the making, from
// the maker's ranks, and changes no piece made before) and D-471 (the numbers and the wear of a piece
// are the piece's) in foundations/decisions.md; every piece, number and count is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { drawPiece, putOn } from "../../dist/browser/sim/pieces.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const STRIKE_CLUB = { kind: "strike", item: "club" };
const STRIKE_STICK = { kind: "strike", item: "stick" };
const KICK = { kind: "kick" };
const REPAIR = { kind: "repair", item: "club" };
const STICK_BLOWS = ITEMS.stick.weapon.blows;
const always = (action) => ({ condition: ALWAYS, action });

/** The gear of a character with nothing on: the nine slots of the data, each holding none. */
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
const NO_GEAR_PIECES = Object.fromEntries(
  Object.keys(EMPTY_GEAR).map((slot) => [slot, null]),
);
const NO_ITEMS = {
  stick: 0,
  berry: 0,
  moss: 0,
  fiber: 0,
  stone: 0,
  rope: 0,
  club: 0,
  bandage: 0,
};

/** A piece of the club with the numbers and the wear given: written out, so a piece is told from another. */
const club = (damage, blows, wear = 0) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});

/** The skills of a craftsman with `ranks` bought: each of its three trees of making at the fourth level, which the club, the hatchet and the clothing are made at. */
const craftsman = (ranks) => ({
  weaponCrafting: { practice: 15, ranks },
  toolCrafting: { practice: 22, ranks },
  clothingCrafting: { practice: 15, ranks },
});
const strongerStrike = (ranks) => ({
  oneHandedCombat: { practice: 0, ranks: { strongerStrike: ranks } },
});

/**
 * The map run of Las at its start of a character holding `skills`, with the club pieces `hand` in its
 * main hand where it is given, `packed` in its backpack (the backpack's count of clubs being their
 * number), `sticks` sticks in the backpack, `stickInHand` a stick in the hand where there is no piece, and
 * the counts of blows `wear`.
 */
function runOf(
  program,
  {
    hand = null,
    packed = [],
    sticks = 0,
    stickInHand = false,
    wear = { stick: 0 },
    skills = {},
    ropes = 0,
    map = MAPS.forest,
  } = {},
) {
  const gear = {
    ...EMPTY_GEAR,
    mainHand: hand !== null ? "club" : stickInHand ? "stick" : null,
  };
  return newMapRun(
    map,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    {
      skills,
      backpack: {
        ...NO_ITEMS,
        stick: sticks,
        club: packed.length,
        rope: ropes,
      },
      gear,
      wear,
      backpackPieces: packed,
      gearPieces: { ...NO_GEAR_PIECES, mainHand: hand },
    },
  ).run;
}

/** The result of a fight with the fox, whose 24 health the character's blows are to take. */
function fight(rules, options) {
  const program = programFromRules(...rules);
  return resolveCombat(runOf(program, options), "fox", program);
}

/** The damage of each exchange of a result, 0 where the character gave up its turn. */
const damages = (result) =>
  result.exchanges.map(({ characterAction }) => characterAction?.damage ?? 0);

/** The mark of a broken weapon of each exchange of a result. */
const breaks = (result) =>
  result.exchanges.map(
    ({ characterAction }) => characterAction?.broke ?? false,
  );

// Catches a strike that deals the damage of the kind (12) rather than of the piece in the hand, deals
// that of another club of the character, or leaves out the bought ranks; and a break at the blows of
// the kind (20) or of another club rather than at the blows of its own piece.
test("two clubs of different numbers deal their own damage and break at their own blows, whatever the other club of the character holds", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage of the piece in the main hand where its weapon is kept piece by piece (D-471)"
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  // decision: D-451 "An action that uses a piece of a kind kept piece by piece uses the piece the gear holds."
  // decision: D-473 "A branch of combat acts at the blow, from the character that strikes (D-144)."
  // The fox's 24 health: a club of 14 takes it in two strikes, a club of 9 in three.
  const strong = club(14, 20);
  const weak = club(9, 2);
  const first = fight([always(STRIKE_CLUB), always(KICK)], {
    hand: strong,
    packed: [weak],
  });
  assert.deepEqual(damages(first).slice(0, 2), [14, 14]);
  assert.deepEqual(breaks(first), [false, false]);
  assert.deepEqual(first.gearPieces.mainHand, club(14, 20, 2));
  assert.deepEqual(
    first.backpackPieces,
    [weak],
    "the other club is left as it was",
  );

  // Two strikes of 9 break the piece of 2 blows at the second; the third strike takes the other club into
  // the empty hand, and deals its own 14.
  const second = fight([always(STRIKE_CLUB)], { hand: weak, packed: [strong] });
  assert.deepEqual(damages(second), [9, 9, 14]);
  assert.deepEqual(breaks(second), [false, true, false]);
  assert.deepEqual(second.gearPieces.mainHand, club(14, 20, 1));
  assert.deepEqual(second.backpackPieces, []);
  assert.equal(second.backpack.club, 0);

  // The bought ranks of „Mocniejszy cios” are added to the damage of the piece: 14 and 2 for one rank.
  const ranked = fight([always(STRIKE_CLUB)], {
    hand: strong,
    packed: [weak],
    skills: strongerStrike(1),
  });
  assert.deepEqual(damages(ranked), [16, 16]);
});

// Catches a strike that wears no piece, wears the character's count of the kind instead, or wears the
// piece that stays in the backpack.
test("a strike wears the piece in the hand by one blow, and the counts of the character and the clubs of the backpack stay", () => {
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  const result = fight([always(STRIKE_CLUB)], {
    hand: club(14, 20, 4),
    packed: [club(14, 20, 9)],
    wear: { stick: 3, club: 7 },
  });
  assert.equal(damages(result).length, 2);
  assert.deepEqual(result.gearPieces.mainHand, club(14, 20, 6));
  assert.deepEqual(result.backpackPieces, [club(14, 20, 9)]);
  assert.deepEqual(result.wear, { stick: 3, club: 7 });
});

// Catches a piece that starts fresh in the hand, taken from the backpack with its wear forgotten, and a
// break at a limit other than its own blows for a piece taken into an empty hand.
test("a worn piece taken from the backpack into an empty hand wears on from its own wear and breaks at its own blows", () => {
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  const result = fight([always(STRIKE_CLUB), always(KICK)], {
    packed: [club(9, 12, 10)],
  });
  // Strikes of 9: the wear 11, then 12, which breaks it; the kicks after it deal 3 each.
  assert.deepEqual(damages(result).slice(0, 4), [9, 9, 3, 3]);
  assert.deepEqual(
    result.exchanges
      .slice(0, 2)
      .map(({ characterAction }) => characterAction.refill),
    [true, false],
  );
  assert.deepEqual(breaks(result).slice(0, 3), [false, true, false]);
  assert.deepEqual(result.gearPieces, NO_GEAR_PIECES);
  assert.deepEqual(result.backpackPieces, []);
});

// Catches a club taken off whose wear is lost, a worn one that comes back whole or as another club, and
// a count of the character that decides the wear.
test("a club taken off and put on again keeps its wear, while another club of the backpack stays as it was", () => {
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  // The stick put on over the club sends the club to the backpack as its last piece (D-474); the club put
  // on after it is the first of the backpack, so the worn one where no other is there. Both moves are those
  // of „Załóż”, which `putOn` makes for the program's rule and for the strike's refill alike.
  const worn = club(14, 20, 6);
  const program = programFromRules(always(STRIKE_CLUB));
  const start = runOf(program, { hand: worn, sticks: 1 }).character;
  const off = putOn(start, "mainHand", "stick");
  assert.deepEqual(
    off.gearPieces.mainHand,
    null,
    "precondition: the club is off",
  );
  assert.deepEqual(off.backpackPieces, [worn]);
  const back = putOn(off, "mainHand", "club");
  assert.deepEqual(back.gearPieces.mainHand, worn);
  assert.deepEqual(back.backpackPieces, []);
  const struck = resolveCombat(
    {
      ...runOf(program, { hand: worn, sticks: 1 }),
      character: { ...start, ...back },
    },
    "fox",
    program,
  );
  assert.deepEqual(struck.gearPieces.mainHand, club(14, 20, 8));
  assert.deepEqual(struck.backpack, { ...NO_ITEMS, stick: 1 });

  // With a whole club first in the backpack, the club put on is that one, and the worn one waits.
  const other = club(14, 20, 0);
  const crowded = runOf(program, {
    hand: worn,
    packed: [other],
    sticks: 1,
  }).character;
  const swapped = putOn(
    putOn(crowded, "mainHand", "stick"),
    "mainHand",
    "club",
  );
  assert.deepEqual(swapped.gearPieces.mainHand, other);
  assert.deepEqual(swapped.backpackPieces, [worn]);
});

/** Skraj lasu: no creature attacks there, so a repair of ten minutes is never interrupted. */
const REPAIRING = craftsman({ repair: 1 });

/** A map run of Skraj lasu of a buyer of „Naprawa” with the club piece `hand` in its hand. */
function repairer(options) {
  return runOf(programFromRules(always(REPAIR)), {
    skills: REPAIRING,
    ropes: 1,
    map: MAPS.forestEdge,
    ...options,
  });
}

// Catches a refusal that reads the character's count of the kind, or the wear of another club, or the
// wear of the club in the backpack.
test("the refusal of „Napraw — Tłuk” reads the wear of the club in the hand, and no other", () => {
  // decision: D-380 "„Napraw” names the hand first, then the wear, then the lack of the rope."
  const run = repairer({
    hand: club(12, 20, 3),
    packed: [club(12, 20, 12)],
    wear: { stick: 0, club: 15 },
  });
  assert.equal(actionRefusal(run, REPAIR), "za małe zużycie: 3 z 10 ciosów");
  const worn = repairer({
    hand: club(12, 20, 10),
    packed: [club(12, 20, 0)],
  });
  assert.equal(actionRefusal(worn, REPAIR), null);
});

// Catches a repair that lowers a count of the character, repairs the club of the backpack or both
// clubs, or changes the numbers of the piece.
test("„Napraw — Tłuk” gives 10 blows back to the piece in the main hand alone, its numbers as they were", () => {
  // decision: D-145 "The blows it gives back are given to the piece the main hand holds where the item is kept piece by piece."
  // decision: D-451 "An action that uses a piece of a kind kept piece by piece uses the piece the gear holds."
  const run = repairer({
    hand: club(13, 17, 15),
    packed: [club(12, 20, 15)],
    wear: { stick: 2, club: 15 },
  });
  const program = programFromRules(always(REPAIR));
  let done = run;
  for (let minute = 0; minute < 10; minute += 1)
    done = stepMinute(done, MAPS.forestEdge, program).run;
  assert.deepEqual(done.character.gearPieces.mainHand, club(13, 17, 5));
  assert.deepEqual(done.character.backpackPieces, [club(12, 20, 15)]);
  assert.deepEqual(done.character.wear, { stick: 2, club: 15 });
  assert.equal(done.character.backpack.rope, 0);
});

/** The seed and the generator state a piece is drawn from in the tests of the making. */
const DRAW = streamState(5, "piece");

// Catches blows of a rank of „Mocne wiązanie” added at the strike, taken from the striker rather than
// the maker, or taken off a piece made with the rank.
test("a rank of „Mocne wiązanie” gives the club blows at its making, and a rank the striker buys after it changes no club made", () => {
  // decision: D-562 "„Mocne wiązanie” adds its blows to a piece at its making (D-473)"
  // decision: D-473 "A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment: the piece keeps it for good, a rank bought later changes no piece already made, and a character that uses a piece another made gets the branch of the maker, not its own."
  const plain = drawPiece("club", craftsman({}), DRAW).piece;
  const bound = drawPiece("club", craftsman({ strongBinding: 1 }), DRAW).piece;
  assert.equal(bound.numbers.blows, plain.numbers.blows + 5);
  assert.equal(bound.numbers.damage, plain.numbers.damage);

  // Each piece, worn to one blow below its own blows, is struck with by a character of rank 0 and of
  // rank 3: the plain one breaks at the next strike for both, the bound one, 5 blows further, does not.
  for (const [name, skills] of [
    ["no rank", {}],
    ["three ranks", craftsman({ strongBinding: 3 })],
  ]) {
    const brokenPlain = fight([always(STRIKE_CLUB)], {
      hand: { ...plain, wear: plain.numbers.blows - 1 },
      skills,
    });
    assert.equal(
      breaks(brokenPlain)[0],
      true,
      `a plain club, struck by ${name}`,
    );
    const whole = fight([always(STRIKE_CLUB)], {
      hand: { ...bound, wear: plain.numbers.blows - 1 },
      skills,
    });
    assert.equal(breaks(whole)[0], false, `a bound club, struck by ${name}`);
    assert.equal(
      whole.gearPieces.mainHand.numbers.blows,
      plain.numbers.blows + 5,
      `the blows of the bound club, struck by ${name}`,
    );
  }
});

// Catches a stick that wears at a piece it has none of, in the count of the club, or breaks at the blows
// of a rank of „Mocne wiązanie”, which the stick has none of.
test("the stick wears and breaks through the character's count as before, whatever ranks of „Mocne wiązanie” the character holds", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  const struck = fight([always(STRIKE_STICK)], {
    stickInHand: true,
    wear: { stick: 2, club: 5 },
    skills: craftsman({ strongBinding: 3 }),
  });
  assert.deepEqual(damages(struck), [6, 6, 6, 6]);
  assert.deepEqual(struck.wear, { stick: 6, club: 5 });
  assert.deepEqual(struck.gearPieces, NO_GEAR_PIECES);

  const broken = fight([always(STRIKE_STICK), always(KICK)], {
    stickInHand: true,
    wear: { stick: STICK_BLOWS - 1, club: 5 },
    skills: craftsman({ strongBinding: 3 }),
  });
  assert.deepEqual(breaks(broken).slice(0, 2), [true, false]);
  assert.equal(broken.gear.mainHand, null);
  assert.deepEqual(broken.wear, { stick: 0, club: 5 });
});
