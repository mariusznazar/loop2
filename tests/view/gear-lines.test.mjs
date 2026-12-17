// The words of the wear of the weapon in the main hand and of the pieces kept piece by piece (D-311,
// D-467, D-471): pure functions of a piece, the blows lost of a kind and the item's name. The expected
// values are written out here, not read back from the data: the club of the data withstands 20 blows and
// strikes for 12, and the stick withstands 8 (D-145, D-379); the toporeks of these cases carry numbers of
// their own (D-471). The badges of the gear are tested in item-badges.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  mainHandWords,
  pieceNumbers,
  pieceWords,
  wearWords,
} from "../../dist/browser/view/gear-lines.js";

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
// name missing from the words the badges of the gear and the tiles of the chest share.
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
