// The words of the pieces a character wears (D-461, D-475, D-471): clothing and the shield read by their
// own numbers and wear on the screen Postać and in the tiles of the chest of Siedziba, on jsdom through
// tests/view/page-document.mjs (D-264). A weapon's words are the ones gear-lines.test.mjs and
// character-gear.test.mjs hold. Where the lines and cells stand on the page, how they wrap and how they
// look is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { pieceWords } from "../../dist/browser/view/gear-lines.js";
import { createHeadquarters } from "../../dist/browser/view/headquarters.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const ID = 1;

const NOTHING = {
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

// The pieces, each with numbers of its own and a wear below its limit.
const CLUB = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
const CAP = {
  kind: "fiberCap",
  numbers: { insulation: 9, minutes: 500 },
  wear: 20,
};
const TUNIC = {
  kind: "fiberTunic",
  numbers: { insulation: 17, minutes: 610 },
  wear: 0,
};
const SECOND_TUNIC = {
  kind: "fiberTunic",
  numbers: { insulation: 15, minutes: 560 },
  wear: 100,
};
const LEGGINGS = {
  kind: "fiberLeggings",
  numbers: { insulation: 11, minutes: 590 },
  wear: 589,
};
const SHIELD = {
  kind: "hideShield",
  numbers: { reduction: 2, blows: 20 },
  wear: 6,
};

const CLUB_WORDS = "Tłuk — 16/22 ciosów, 14 obrażeń";
const CAP_WORDS = "Czapka z włókna — 480/500 min, −9 % chłodu";
const TUNIC_WORDS = "Kaftan z włókna — 610/610 min, −17 % chłodu";
const SECOND_TUNIC_WORDS = "Kaftan z włókna — 460/560 min, −15 % chłodu";
const LEGGINGS_WORDS = "Nogawice z włókna — 1/590 min, −11 % chłodu";
const SHIELD_WORDS = "Tarcza ze skóry — 14/20 ciosów, zdejmuje 2 obrażenia";

/** The gear and its pieces with each piece given in its slot, the other slots empty. */
function wearing(pieces) {
  return {
    gear: {
      ...NOTHING,
      ...Object.fromEntries(
        Object.entries(pieces).map(([slot, piece]) => [slot, piece.kind]),
      ),
    },
    gearPieces: { ...NOTHING, ...pieces },
  };
}

/** All five slots of their own places held. */
const DRESSED = wearing({
  mainHand: CLUB,
  secondHand: SHIELD,
  head: CAP,
  torso: TUNIC,
  legs: LEGGINGS,
});

/** The new game's state with its one character, the character's fields and the chest given over it. */
function stateWith(character = {}, { chestPieces = [], counts = {} } = {}) {
  const base = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return {
    ...base,
    team: {
      ...base.team,
      chest: { pieces: { ...counts } },
      chestPieces,
      characters: [{ ...base.team.characters[0], ...character }],
    },
  };
}

/** Builds the screen Postać of the one character in the page's body. */
async function mountCharacter({ root }, state) {
  await inAct(() => {
    const screen = createCharacterScreen({
      onBuy: () => {},
      onStop: () => {},
      onPutOn: () => {},
      onTakeOff: () => {},
      props: { state, nowMs: NOW, characterId: ID },
    });
    root.append(screen.element);
  });
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const everyTile = (root) => all(root, ".character-screen-gear .button.tile");
const TILE_AT = {
  head: 0,
  torso: 1,
  legs: 2,
  mainHand: 3,
  secondHand: 4,
  pocket1: 5,
};
const tile = (root, slot) => everyTile(root)[TILE_AT[slot]];
const wearLines = (root) =>
  all(root, ".character-gear-wear").map(
    (line) => line.querySelector(".character-gear-wear-words").textContent,
  );
const headingOf = (root) =>
  root.querySelector(".character-gear-pick-heading")?.textContent;
const cellNames = (root) =>
  all(root, ".character-gear-pick .pick-cell-name").map(
    (name) => name.textContent,
  );

// Catches clothing or the shield worded with the numbers of a weapon, which they lack and which would read
// „NaN” and „undefined”; the wear not taken from the limit; the limit of the kind's data read in place of
// the piece's own; and the words of a weapon changed.
test("the words of a piece follow its kind: a weapon's blows and damage, a piece of clothing's minutes and share of the cooling, a shield's blows and the damage it takes off", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470)"
  assert.equal(pieceWords(CLUB), CLUB_WORDS);
  assert.equal(pieceWords(CAP), CAP_WORDS);
  assert.equal(pieceWords(TUNIC), TUNIC_WORDS);
  assert.equal(pieceWords(LEGGINGS), LEGGINGS_WORDS);
  assert.equal(pieceWords(SHIELD), SHIELD_WORDS);
});

const LEATHER_TUNIC = {
  kind: "leatherTunic",
  numbers: { insulation: 26, minutes: 900 },
  wear: 420,
};
const LEATHER_TUNIC_WORDS = "Kaftan ze skóry — 480/900 min, −26 % chłodu";
const WARM_TUNIC = {
  ...LEATHER_TUNIC,
  enchantment: { kind: "warmth", value: 60 },
};
const WARM_TUNIC_WORDS = `${LEATHER_TUNIC_WORDS}, ciepło 60 min`;

// Catches armour worded as a weapon, whose damage it lacks and which would read „undefined”, and either
// of its two numbers left out.
test("the words of a breastplate give its blows, the damage it takes off and its share of the cooling", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game"
  assert.equal(
    pieceWords({
      kind: "breastplate",
      numbers: { reduction: 2, insulation: 10, blows: 40 },
      wear: 10,
    }),
    "Napierśnik — 30/40 ciosów, zdejmuje 2 obrażenia, −10 % chłodu",
  );
});

// Catches a warmth written with the minutes of the data, or with what is left of them, in place of the
// whole time the piece holds.
test("the words of clothing enchanted with warmth give the whole time of the warmth after its numbers", () => {
  // decision: D-467 "The words of an enchanted piece give its enchantment after its numbers in each of these places, as „Tłuk — 16/22 ciosów, 14 obrażeń, płomyk 4”, „żar 5 na turę” or „szron” there, and „Kaftan ze skóry — 480/900 min, −26 % chłodu, ciepło 60 min”, the whole time of the warmth."
  assert.equal(pieceWords(WARM_TUNIC), WARM_TUNIC_WORDS);
  assert.equal(
    pieceWords({
      ...LEATHER_TUNIC,
      enchantment: { kind: "warmth", value: 90 },
    }),
    `${LEATHER_TUNIC_WORDS}, ciepło 90 min`,
  );
});

// Catches a tile name, a pick heading or a cell that drops the enchantment, or that gives it to the
// unenchanted piece of the same kind beside it.
test("on Postać and in the chest an enchanted tunic and an unenchanted one of the same kind read apart", async () => {
  await withPage(async (page) => {
    await mountCharacter(
      page,
      stateWith(wearing({ torso: WARM_TUNIC }), {
        chestPieces: [LEATHER_TUNIC],
        counts: { leatherTunic: 1 },
      }),
    );
    assert.deepEqual(wearLines(page.root), [WARM_TUNIC_WORDS]);
    assert.equal(
      tile(page.root, "torso").getAttribute("aria-label"),
      `Tułów: ${WARM_TUNIC_WORDS}`,
    );
    await press(tile(page.root, "torso"));
    assert.equal(headingOf(page.root), `Tułów: ${WARM_TUNIC_WORDS}`);
    assert.deepEqual(cellNames(page.root), [LEATHER_TUNIC_WORDS, "Zdejmij"]);
  });
  await withPage(async (page) => {
    const state = stateWith(
      {},
      {
        chestPieces: [WARM_TUNIC, LEATHER_TUNIC],
        counts: { leatherTunic: 2 },
      },
    );
    await inAct(() => {
      const screen = createHeadquarters({
        controls: {
          create: () => {},
          stop: () => {},
          closeReport: () => {},
          takePractice: () => {},
        },
        props: { state, nowMs: NOW },
      });
      page.root.append(screen.element);
    });
    assert.deepEqual(
      all(page.root, ".chest-grid > li > button").map((tile) =>
        tile.getAttribute("aria-label"),
      ),
      [WARM_TUNIC_WORDS, LEATHER_TUNIC_WORDS],
    );
  });
});

// Catches a noun of the damage a shield takes off left in one form whatever the number.
test("the noun of the damage a shield takes off is declined by its number", () => {
  const taking = (reduction) =>
    pieceWords({
      kind: "hideShield",
      numbers: { reduction, blows: 20 },
      wear: 0,
    });
  const words = (reduction) => `Tarcza ze skóry — 20/20 ciosów, ${reduction}`;
  assert.equal(taking(0), words("zdejmuje 0 obrażeń"));
  assert.equal(taking(1), words("zdejmuje 1 obrażenie"));
  assert.equal(taking(3), words("zdejmuje 3 obrażenia"));
  assert.equal(taking(5), words("zdejmuje 5 obrażeń"));
  assert.equal(taking(12), words("zdejmuje 12 obrażeń"));
  assert.equal(taking(22), words("zdejmuje 22 obrażenia"));
});

// Changed with D-287, whose wording says that no section heading stands inside the tab „Wyposażenie”: the
// content of the tab no longer opens with the heading of the section.
// Catches a screen that keeps the line of the main hand alone, lines in the order of the tiles on the
// page (the head first) or of the pieces, and a line placed below the pick.
test("beside the tiles stands a line for each held piece, the main hand first, then the second hand, the head, the torso and the legs, above the pick", async () => {
  // decision: D-467 "Of a piece of clothing the player reads „{Przedmiot} — {n}/{limit} min, −{p} % chłodu” and of a shield „{Przedmiot} — {n}/{limit} ciosów, zdejmuje {r} obrażeń”, in the same places of the screen Postać and of the chest."
  await withPage(async (page) => {
    await mountCharacter(page, stateWith(DRESSED));
    const expected = [
      CLUB_WORDS,
      SHIELD_WORDS,
      CAP_WORDS,
      TUNIC_WORDS,
      LEGGINGS_WORDS,
    ];
    assert.deepEqual(wearLines(page.root), expected);
    await press(tile(page.root, "head"));
    const side = page.root.querySelector(
      ".character-screen-gear .character-gear-side",
    );
    assert.deepEqual(
      [...side.children].map((child) => child.className.split(" ")[0]),
      [
        "character-gear-explain",
        ...expected.map(() => "character-gear-wear"),
        "character-gear-pick",
      ],
      "the second column holds the sentence, the lines and the pick, in this order (To do 10)",
    );
  });
});

// Catches a line for a slot that holds nothing or a counted item, and a stick in the hand whose line is
// lost once clothing is worn.
test("a stick in the hand keeps its line before the cap's, and a slot with nothing or with a counted item in a pocket gives none", async () => {
  await withPage(async (page) => {
    const worn = wearing({ head: CAP });
    await mountCharacter(
      page,
      stateWith({
        ...worn,
        gear: { ...worn.gear, mainHand: "stick", pocket1: "bandage" },
        wear: { stick: 3 },
      }),
    );
    assert.deepEqual(wearLines(page.root), ["Patyk — 5/8 ciosów", CAP_WORDS]);
  });
});

// Catches the lines tied to the weapon in the main hand, so that a character whose hand is empty reads
// nothing of what it wears.
test("a character with an empty main hand and a shield in the second hand reads the shield's line beside the tiles", async () => {
  await withPage(async (page) => {
    await mountCharacter(page, stateWith(wearing({ secondHand: SHIELD })));
    assert.deepEqual(wearLines(page.root), [SHIELD_WORDS]);
  });
});

// Catches a tile of a worn piece named without its numbers and wear, or a number or name written on the
// tile, and a tile of an empty slot given the name of a piece.
test("the tiles of the second hand, the head, the torso and the legs show the icon of their piece alone and are read as „{miejsce}: {words}”, an empty one by its place", async () => {
  // decision: D-467 "Of a piece of clothing the player reads „{Przedmiot} — {n}/{limit} min, −{p} % chłodu” and of a shield „{Przedmiot} — {n}/{limit} ciosów, zdejmuje {r} obrażeń”, in the same places of the screen Postać and of the chest."
  await withPage(async (page) => {
    await mountCharacter(page, stateWith(wearing({ torso: TUNIC })));
    const empty = tile(page.root, "head");
    assert.equal(empty.textContent, "Głowa");
    assert.equal(empty.getAttribute("aria-label"), null);
    assert.equal(
      tile(page.root, "torso").getAttribute("aria-label"),
      `Tułów: ${TUNIC_WORDS}`,
    );
  });
  await withPage(async (page) => {
    await mountCharacter(page, stateWith(DRESSED));
    const read = (slot) => {
      const element = tile(page.root, slot);
      return [
        element.getAttribute("aria-label"),
        element.textContent,
        element.querySelector(".game-icon").style.getPropertyValue("--icon"),
      ];
    };
    assert.deepEqual(read("secondHand"), [
      `Druga ręka: ${SHIELD_WORDS}`,
      "",
      'url("/icons/hide-shield.svg")',
    ]);
    assert.deepEqual(read("head"), [
      `Głowa: ${CAP_WORDS}`,
      "",
      'url("/icons/fiber-cap.svg")',
    ]);
    assert.deepEqual(read("torso"), [
      `Tułów: ${TUNIC_WORDS}`,
      "",
      'url("/icons/fiber-tunic.svg")',
    ]);
    assert.deepEqual(read("legs"), [
      `Nogi: ${LEGGINGS_WORDS}`,
      "",
      'url("/icons/fiber-leggings.svg")',
    ]);
  });
});

// Catches the header of the pick of a slot that holds a piece named by the item alone, and a cell of the
// pick with a weapon's words on a piece of clothing or on a shield.
test("the header of the pick of a held slot reads „{miejsce}: {words}”, and the cells give each piece of the chest its own words", async () => {
  // decision: D-467 "Of a piece of clothing the player reads „{Przedmiot} — {n}/{limit} min, −{p} % chłodu” and of a shield „{Przedmiot} — {n}/{limit} ciosów, zdejmuje {r} obrażeń”, in the same places of the screen Postać and of the chest."
  // decision: D-461 "Above the pick of a slot that holds a piece stand the numbers of that piece."
  await withPage(async (page) => {
    await mountCharacter(
      page,
      stateWith(wearing({ torso: TUNIC, secondHand: SHIELD }), {
        chestPieces: [
          SECOND_TUNIC,
          { kind: "hideShield", numbers: { reduction: 1, blows: 19 }, wear: 0 },
        ],
        counts: { fiberTunic: 1, hideShield: 1 },
      }),
    );
    await press(tile(page.root, "torso"));
    assert.equal(headingOf(page.root), `Tułów: ${TUNIC_WORDS}`);
    assert.deepEqual(cellNames(page.root), [SECOND_TUNIC_WORDS, "Zdejmij"]);
    await press(tile(page.root, "secondHand"));
    assert.equal(headingOf(page.root), `Druga ręka: ${SHIELD_WORDS}`);
    assert.deepEqual(cellNames(page.root), [
      "Tarcza ze skóry — 19/19 ciosów, zdejmuje 1 obrażenie",
      "Zdejmij",
    ]);
  });
});

// Catches a tile of the chest that words a cap, a tunic or a shield as a weapon, that orders the kinds by
// the order the pieces came, or that orders the two tunics against it.
test("the tiles of the chest of Siedziba name a cap, two tunics and a shield with their words, the kinds in the order of the data and the tunics in the order they came", async () => {
  // decision: D-467 "Of a piece of clothing the player reads „{Przedmiot} — {n}/{limit} min, −{p} % chłodu” and of a shield „{Przedmiot} — {n}/{limit} ciosów, zdejmuje {r} obrażeń”, in the same places of the screen Postać and of the chest."
  // decision: D-475 "The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count."
  await withPage(async (page) => {
    const state = stateWith(
      {},
      {
        chestPieces: [SHIELD, SECOND_TUNIC, CAP, TUNIC],
        counts: { stick: 3, hideShield: 1, fiberTunic: 2, fiberCap: 1 },
      },
    );
    await inAct(() => {
      const screen = createHeadquarters({
        controls: {
          create: () => {},
          stop: () => {},
          closeReport: () => {},
          takePractice: () => {},
        },
        props: { state, nowMs: NOW },
      });
      page.root.append(screen.element);
    });
    assert.deepEqual(
      all(page.root, ".chest-grid > li > button").map((tile) =>
        tile.getAttribute("aria-label"),
      ),
      ["patyk: 3", CAP_WORDS, SECOND_TUNIC_WORDS, TUNIC_WORDS, SHIELD_WORDS],
    );
  });
});
