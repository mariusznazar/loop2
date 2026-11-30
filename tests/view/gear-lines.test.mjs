// The line of the gear under the backpack line on the screen of a map run (D-311, D-455) and the words of
// the wear of the weapon in the main hand (D-467): pure functions of the gear, the counts of blows lost and
// the skills of a character, naming the main hand first, its blows left right after its piece, and the
// pockets after it, with the words of the data. The expected values are written out here, not read back
// from the data: the club withstands 20 blows and the stick 8, and each rank of „Mocne wiązanie” gives the
// club 5 blows more (D-145, D-379).
import assert from "node:assert/strict";
import { test } from "node:test";
import { gearLine, wearWords } from "../../dist/browser/view/gear-lines.js";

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
const NEW = { stick: 0, club: 0 };

/** The character of a map run as the line reads it: its gear, its counts of blows lost and its skills. */
const holding = (gear, wear = NEW, skills = {}) => ({ gear, wear, skills });
/** The skills of a character with `ranks` of „Wytwarzanie prostych narzędzi” bought. */
const toolmaking = (ranks) => ({ toolmaking: { practice: 35, ranks } });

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
test("a club worn by 6 blows reads „Tłuk — 14 z 20 ciosów” right after its piece, the stick's blows lost not counted", () => {
  // decision: D-467 "On the screen of a map run it stands in the line of the gear at the piece of the main hand"
  assert.equal(
    gearLine(
      holding({ ...EMPTY, mainHand: "club" }, { stick: 3, club: 6 }, {}),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów)",
  );
  assert.equal(
    gearLine(
      holding({ ...EMPTY, mainHand: "stick" }, { stick: 3, club: 6 }, {}),
    ),
    "Wyposażenie: patyk w ręku (Patyk — 5 z 8 ciosów)",
  );
});

// Catches a count that keeps the limit of the data when the character's skills raise it: the club of a
// character with one rank of „Mocne wiązanie” withstands 25 blows, the stick, which carries no mark of
// binding, still 8.
test("the count follows the limit the character's bought ranks give: a club of one rank of binding reads „19 z 25”, a stick of the same skills „5 z 8”", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give"
  const skills = toolmaking({ strongBinding: 1 });
  assert.equal(
    gearLine(
      holding({ ...EMPTY, mainHand: "club" }, { stick: 3, club: 6 }, skills),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 19 z 25 ciosów)",
  );
  assert.equal(
    gearLine(
      holding({ ...EMPTY, mainHand: "stick" }, { stick: 3, club: 6 }, skills),
    ),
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
        { stick: 0, club: 6 },
      ),
    ),
    "Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów), 2 × opatrunek pod ręką",
  );
});

test("a pocket with a gap between two bandages still counts both", () => {
  assert.equal(
    gearLine(holding({ ...EMPTY, pocket1: "bandage", pocket3: "bandage" })),
    "Wyposażenie: 2 × opatrunek pod ręką",
  );
});

test("the function changes neither the gear nor the counts it is given", () => {
  const character = holding(
    { ...EMPTY, mainHand: "club", pocket1: "bandage" },
    { stick: 2, club: 6 },
    toolmaking({ strongBinding: 1 }),
  );
  const before = structuredClone(character);
  gearLine(character);
  assert.deepEqual(character, before);
});

// Catches the words of the count built for an item that is no weapon, and a count that is not the limit
// less the blows lost of the item's own kind.
test("the words of the wear of a weapon are „{Przedmiot} — {n} z {limit} ciosów” with the item's name capitalised, and an item that is no weapon has none", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give, in the form „{Przedmiot} — {n} z {limit} ciosów”, such as „Tłuk — 14 z 20 ciosów”"
  assert.equal(
    wearWords("club", { stick: 0, club: 6 }, {}),
    "Tłuk — 14 z 20 ciosów",
  );
  assert.equal(
    wearWords("stick", { stick: 7, club: 6 }, {}),
    "Patyk — 1 z 8 ciosów",
  );
  assert.equal(wearWords("bandage", { stick: 7, club: 6 }, {}), null);
  assert.equal(wearWords("rope", { stick: 7, club: 6 }, {}), null);
});
