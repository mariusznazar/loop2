// The line of the gear under the backpack line on the screen of a map run and the words of the wear of the
// weapon in the main hand (D-311, D-467, D-471): pure functions of the gear, the pieces of the kinds kept
// piece by piece, the counts of blows lost and the skills of a character, naming the main hand first, its
// blows left right after its piece, and the pockets after it, each toporek with its uses left, with the
// words of the data. The expected values are written out here, not read back from the data: the club of
// the data withstands 20 blows and strikes for 12, and the stick withstands 8 (D-145, D-379); the
// toporeks of these cases carry numbers of their own (D-471).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  gearLine,
  mainHandWords,
  pieceNumbers,
  pieceWords,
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
  back: null,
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
  back: null,
};
const NEW = { stick: 0 };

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

test("a new stick in the main hand reads „Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów)”", () => {
  assert.equal(
    gearLine(holding({ ...EMPTY, mainHand: "stick" })),
    "Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów)",
  );
});

// Catches a count that is not the limit less the blows lost, a limit written into the view, and the count
// of the other kind of weapon taken for the one in the hand.
test("a club worn by 6 blows reads „Tłuk — 14/20 ciosów, 12 obrażeń” right after its piece, the stick's blows lost not counted", () => {
  // decision: D-467 "On the screen of a map run it stands in the badge of the piece of the main hand in the gear (D-311)"
  assert.equal(
    gearLine(
      holding(
        { ...EMPTY, mainHand: "club" },
        { stick: 3 },
        {},
        { ...NO_PIECES, mainHand: clubPiece(6) },
      ),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
  );
  assert.equal(
    gearLine(holding({ ...EMPTY, mainHand: "stick" }, { stick: 3 })),
    "Wyposażenie: patyk w ręku (Patyk — 5/8 ciosów)",
  );
});

// Catches a limit of a club taken from the character's bought ranks: a piece's blows are its own, given at
// its making (D-473), so a rank bought after the making does not raise the piece in the hand. The stick,
// which carries no mark of binding, keeps its 8 whatever the ranks.
test("a club's limit is its piece's own blows, whatever ranks of binding the character bought; a stick of the same skills reads „5/8”", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece"
  const skills = toolmaking({ strongBinding: 1 });
  assert.equal(
    gearLine(
      holding({ ...EMPTY, mainHand: "club" }, NEW, skills, {
        ...NO_PIECES,
        mainHand: clubPiece(6),
      }),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
  );
  assert.equal(
    gearLine(holding({ ...EMPTY, mainHand: "stick" }, { stick: 3 }, skills)),
    "Wyposażenie: patyk w ręku (Patyk — 5/8 ciosów)",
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
        { stick: 0 },
        {},
        { ...NO_PIECES, mainHand: clubPiece(6) },
      ),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń), 2 × opatrunek pod ręką",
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
    { stick: 2 },
    toolmaking({ strongBinding: 1 }),
    { ...NO_PIECES, mainHand: clubPiece(6) },
  );
  const before = structuredClone(character);
  gearLine(character);
  assert.deepEqual(character, before);
});

/** A toporek of 4 minutes of shortening, worn by `worn` of its `uses`, as the simulation holds it. */
const toporekPiece = (worn, uses = 30) => ({
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses },
  wear: worn,
});

// Catches the words of a tool built as those of a weapon, with damage it has none of, and a count that
// is not its uses less its wear.
test("the words of a toporek give the uses it has left out of its own and the minutes by which it shortens", () => {
  // decision: D-467 "Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line beside the tiles of the gear in the computer layout and under them in the phone layout for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the name and the details of its tile in the chest of Siedziba (D-475)."
  assert.equal(
    pieceWords(toporekPiece(6)),
    "Toporek — 24/30 użyć, 4 min szybciej",
  );
});

// Catches a line that names a toporek of a pocket with no wear, one that gives its minutes, and one that
// puts it after the counted items against the order of the pockets.
test("a toporek in a pocket stands in the line of the gear with the uses it has left and no minutes", () => {
  // decision: D-467 "Of a hatchet in a pocket of the belt the player reads how many uses it has left out of the uses its piece withstands (D-471), in the form „{Przedmiot} — {n}/{limit} użyć”."
  assert.equal(
    gearLine(
      holding(
        {
          ...EMPTY,
          mainHand: "stick",
          pocket1: "stoneHatchet",
          pocket2: "bandage",
          pocket3: "bandage",
        },
        NEW,
        {},
        { ...NO_PIECES, pocket1: toporekPiece(6) },
      ),
    ),
    "Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów), toporek pod ręką (Toporek — 24/30 użyć), 2 × opatrunek pod ręką",
  );
});

// Catches two toporeks counted together as „2 × toporek pod ręką”, which hides that they differ in wear,
// and an order of the line that is not that of the pockets.
test("each toporek of the pockets stands on its own in the order of the pockets, the counted items staying grouped", () => {
  // decision: D-467 "On the screen of a map run each such hatchet stands in a badge of its own in the gear, in the order of the pockets, as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, such as „toporek pod ręką (Toporek — 24/30 użyć)”, with no minutes."
  assert.equal(
    gearLine(
      holding(
        {
          ...EMPTY,
          pocket1: "stoneHatchet",
          pocket2: "bandage",
          pocket3: "stoneHatchet",
        },
        NEW,
        {},
        {
          ...NO_PIECES,
          pocket1: toporekPiece(6),
          pocket3: toporekPiece(0, 33),
        },
      ),
    ),
    "Wyposażenie: toporek pod ręką (Toporek — 24/30 użyć), opatrunek pod ręką, toporek pod ręką (Toporek — 33/33 użyć)",
  );
  assert.equal(
    gearLine(
      holding(
        {
          ...EMPTY,
          pocket1: "bandage",
          pocket2: "stoneHatchet",
          pocket3: "bandage",
        },
        NEW,
        {},
        { ...NO_PIECES, pocket2: toporekPiece(29) },
      ),
    ),
    "Wyposażenie: 2 × opatrunek pod ręką, toporek pod ręką (Toporek — 1/30 użyć)",
  );
});

// Catches the words of the count built for an item that is no weapon, and a count that is not the limit
// less the blows lost of the item's own kind.
test("the words of the wear of a weapon counted in pieces are „{Przedmiot} — {n}/{limit} ciosów” with the item's name capitalised, and an item that is no weapon in the main hand has none", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give, in the form „{Przedmiot} — {n}/{limit} ciosów”, such as „Tłuk — 14/20 ciosów”"
  assert.equal(wearWords("stick", { stick: 7 }), "Patyk — 1/8 ciosów");
  assert.equal(
    mainHandWords("stick", null, { stick: 7 }),
    "Patyk — 1/8 ciosów",
  );
  assert.equal(mainHandWords("bandage", null, { stick: 7 }), null);
  assert.equal(mainHandWords("rope", null, { stick: 7 }), null);
});

// Catches the numbers of a piece written with its name in front where the details need them alone, and a
// name missing from the words the line of the gear and the tiles of the chest share.
test("the numbers of a club read apart from its name, and its words are the name, a dash and those numbers", () => {
  // decision: D-467 "Where the weapon is kept piece by piece, the blows left and the limit read are those of the piece in the main hand, its own wear and its own limit (D-471), and the words of that piece give its damage beside its wear, as one number, „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, such as „Tłuk — 16/22 ciosów, 14 obrażeń”, wherever they stand"
  const club = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
  assert.equal(pieceNumbers(club), "16/22 ciosów, 14 obrażeń");
  assert.equal(pieceWords(club), "Tłuk — 16/22 ciosów, 14 obrażeń");
});

// Catches the minutes of a tool dropped from its numbers, and a uses count that is not its own uses less wear.
test("the numbers of a toporek are its uses left and the minutes it shortens by, with no name", () => {
  // decision: D-467 "Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”"
  assert.equal(pieceNumbers(toporekPiece(6)), "24/30 użyć, 4 min szybciej");
});
