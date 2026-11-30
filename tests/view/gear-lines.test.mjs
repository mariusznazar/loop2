// The line of the gear under the backpack line on the screen of a map run and the words of the wear of the
// weapon in the main hand (D-311, D-467, D-471): pure functions of the gear, the pieces of the kinds kept
// piece by piece, the counts of blows lost and the skills of a character, naming the main hand first, its
// blows left right after its piece, and the pockets after it, with the words of the data. The expected
// values are written out here, not read back from the data: the club of the data withstands 20 blows and
// strikes for 12, and the stick withstands 8 (D-145, D-379).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  gearLine,
  mainHandWords,
  wearWords,
} from "../../dist/browser/view/gear-lines.js";

const EMPTY = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
};
const NO_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
};
const NEW = { stick: 0, club: 0 };

/** The character of a map run as the line reads it: its gear, its pieces, its counts of blows lost and its skills. */
const holding = (gear, wear = NEW, skills = {}, gearPieces = NO_PIECES) => ({
  gear,
  gearPieces,
  wear,
  skills,
});
/** The skills of a character with `ranks` of „Mocne wiązanie” bought (the tool-making tree). */
const toolmaking = (ranks) => ({ toolmaking: { practice: 35, ranks } });
/** A club of the data in the hand, worn by `worn` of its 20 blows, as the simulation holds it. */
const clubPiece = (worn) => ({
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: worn,
});

test("a character holding nothing reads „Wyposażenie: nic”", () => {
  assert.equal(gearLine(holding(EMPTY)), "Wyposażenie: nic");
});

test("a new stick in the main hand reads „Wyposażenie: patyk w ręku (Patyk — 8 z 8 ciosów)”", () => {
  assert.equal(
    gearLine(holding({ ...EMPTY, mainHand: "stick" })),
    "Wyposażenie: patyk w ręku (Patyk — 8 z 8 ciosów)",
  );
});

// Catches a count that is not the limit less the blows lost, a limit written into the view, and the count
// of the other kind of weapon taken for the one in the hand.
test("a club worn by 6 blows reads „Tłuk — 14 z 20 ciosów, 12 obrażeń” right after its piece, the stick's blows lost not counted", () => {
  // decision: D-467 "On the screen of a map run it stands in the line of the gear at the piece of the main hand"
  assert.equal(
    gearLine(
      holding(
        { ...EMPTY, mainHand: "club" },
        { stick: 3, club: 0 },
        {},
        { ...NO_PIECES, mainHand: clubPiece(6) },
      ),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów, 12 obrażeń)",
  );
  assert.equal(
    gearLine(holding({ ...EMPTY, mainHand: "stick" }, { stick: 3, club: 0 })),
    "Wyposażenie: patyk w ręku (Patyk — 5 z 8 ciosów)",
  );
});

// Catches a limit of a club taken from the character's bought ranks: a piece's blows are its own, given at
// its making (D-473), so a rank bought after the making does not raise the piece in the hand. The stick,
// which carries no mark of binding, keeps its 8 whatever the ranks.
test("a club's limit is its piece's own blows, whatever ranks of binding the character bought; a stick of the same skills reads „5 z 8”", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece"
  const skills = toolmaking({ strongBinding: 1 });
  assert.equal(
    gearLine(
      holding(
        { ...EMPTY, mainHand: "club" },
        NEW,
        skills,
        { ...NO_PIECES, mainHand: clubPiece(6) },
      ),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów, 12 obrażeń)",
  );
  assert.equal(
    gearLine(holding({ ...EMPTY, mainHand: "stick" }, { stick: 3, club: 0 }, skills)),
    "Wyposażenie: patyk w ręku (Patyk — 5 z 8 ciosów)",
  );
});

// Catches a count shown for a weapon that is not in the main hand, and one left on the line when the
// hand is empty, whatever the counts of the kinds say.
test("a hand with no weapon in it has no count, whatever blows the character has lost with a weapon", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give"
  assert.equal(
    gearLine(holding(EMPTY, { stick: 7, club: 19 })),
    "Wyposażenie: nic",
  );
  assert.equal(
    gearLine(
      holding(
        { ...EMPTY, pocket1: "bandage", pocket2: "bandage" },
        { stick: 7, club: 19 },
      ),
    ),
    "Wyposażenie: 2 × opatrunek pod ręką",
  );
});

test("two bandages in the pockets read „Wyposażenie: 2 × opatrunek pod ręką”", () => {
  assert.equal(
    gearLine(holding({ ...EMPTY, pocket1: "bandage", pocket2: "bandage" })),
    "Wyposażenie: 2 × opatrunek pod ręką",
  );
});

test("one bandage in a pocket reads without a count, as the stick does in the hand", () => {
  assert.equal(
    gearLine(holding({ ...EMPTY, pocket3: "bandage" })),
    "Wyposażenie: opatrunek pod ręką",
  );
});

test("three bandages in the pockets read „3 × opatrunek pod ręką”", () => {
  assert.equal(
    gearLine(
      holding({
        ...EMPTY,
        pocket1: "bandage",
        pocket2: "bandage",
        pocket3: "bandage",
      }),
    ),
    "Wyposażenie: 3 × opatrunek pod ręką",
  );
});

test("the main hand comes first with its blows left, then the pockets, whatever the order of the slots", () => {
  assert.equal(
    gearLine(
      holding(
        { ...EMPTY, pocket2: "bandage", mainHand: "club", pocket1: "bandage" },
        { stick: 0, club: 0 },
        {},
        { ...NO_PIECES, mainHand: clubPiece(6) },
      ),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów, 12 obrażeń), 2 × opatrunek pod ręką",
  );
});

test("a pocket with a gap between two bandages still counts both", () => {
  assert.equal(
    gearLine(holding({ ...EMPTY, pocket1: "bandage", pocket3: "bandage" })),
    "Wyposażenie: 2 × opatrunek pod ręką",
  );
});

test("the function changes neither the gear, the pieces nor the counts it is given", () => {
  const character = holding(
    { ...EMPTY, mainHand: "club", pocket1: "bandage" },
    { stick: 2, club: 0 },
    toolmaking({ strongBinding: 1 }),
    { ...NO_PIECES, mainHand: clubPiece(6) },
  );
  const before = structuredClone(character);
  gearLine(character);
  assert.deepEqual(character, before);
});

// Catches the words of the count built for an item that is no weapon, and a count that is not the limit
// less the blows lost of the item's own kind.
test("the words of the wear of a weapon counted in pieces are „{Przedmiot} — {n} z {limit} ciosów” with the item's name capitalised, and an item that is no weapon in the main hand has none", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give, in the form „{Przedmiot} — {n} z {limit} ciosów”, such as „Tłuk — 14 z 20 ciosów”"
  assert.equal(wearWords("stick", { stick: 7 }), "Patyk — 1 z 8 ciosów");
  assert.equal(mainHandWords("stick", null, { stick: 7 }), "Patyk — 1 z 8 ciosów");
  assert.equal(mainHandWords("bandage", null, { stick: 7 }), null);
  assert.equal(mainHandWords("rope", null, { stick: 7 }), null);
});
