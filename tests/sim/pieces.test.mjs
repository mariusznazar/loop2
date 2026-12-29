// Expectations: D-469, D-470, D-471, D-472, D-473 and D-476 in foundations/decisions.md, and D-22 for
// the generator of the draw. Clothing, a shield and a tool stand on rows laid on the data for a case.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  drawPiece,
  pieceOfKind,
  samePiece,
  wearLimit,
} from "../../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../../dist/browser/sim/piece-keeping.js";
import { combatDamage } from "../../dist/browser/sim/program.js";
import { nextRandom, streamState } from "../../dist/browser/sim/random.js";
import { skillProgress } from "../../dist/browser/sim/skills.js";
import { toolShortening } from "../../dist/browser/sim/tools.js";
import { wornOnce } from "../../dist/browser/sim/wear.js";
import { frozen as deepFreeze } from "./frozen.mjs";

/** The generator states of 600 map runs of seeds 1 to 600, each at the start of its stream of pieces. */
const STATES = Array.from({ length: 600 }, (_, index) =>
  streamState(index + 1, "piece"),
);
const NUMBERS = ["damage", "blows"];
const NO_POCKETS = { pocket1: null, pocket2: null, pocket3: null };

/** The craftsman's three trees of making, each at the given level, with the ranks given in each. */
function maker(level, ranks = {}) {
  const skills = {};
  for (const id of ["weaponCrafting", "toolCrafting", "clothingCrafting"]) {
    const thresholds = SKILLS[id].thresholds;
    skills[id] = { practice: level === 1 ? 0 : thresholds[level - 2], ranks };
    assert.equal(
      skillProgress(skills, id).level,
      level,
      "precondition: the maker's level",
    );
  }
  return skills;
}

/** The ends of the interval a club's number is drawn from at a maker's level, read from the data. */
function interval(name, level) {
  const { width, bonus } = ITEMS.club.drawn[name];
  const centre = ITEMS.club.weapon[name] + (level - 1) * bonus;
  return { low: centre - width / 2, high: centre + width / 2 };
}

/** The values of one number of the club over every state, drawn by a maker. */
function drawn(name, skills) {
  return STATES.map(
    (state) => drawPiece("club", skills, state).piece.numbers[name],
  );
}

// Catches a row left with no mark, a mark on a counted item, and a second kind kept piece by piece.
test("every row of the items carries the mark of its keeping, and the club, the weapons, the clothing and the shield of the catalog, the toporek, the flint, the pickaxe, the whetstone, the breastplate and the iron pickaxe are kept piece by piece", () => {
  // decision: D-469 "The game's data say of each kind of item whether it is counted or kept piece by piece."
  // decision: D-469 "Clothing, shields and the tools — the hatchet, the flint, the pickaxe and the whetstone — are kept piece by piece, as the club is, and loot, food, fuel, poultices and ore are counted."
  for (const [id, item] of Object.entries(ITEMS))
    assert.ok(
      ["counted", "piece-by-piece"].includes(item.keeping),
      `${id} carries the mark: ${item.keeping}`,
    );
  const piecewise = [
    "club",
    "stoneKnife",
    "spear",
    "fangKnife",
    "sword",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "leatherTunic",
    "furTunic",
    "hideShield",
    "breastplate",
    "stoneHatchet",
    "flint",
    "lantern",
    "pickaxe",
    "ironPickaxe",
    "whetstone",
  ];
  assert.deepEqual(
    Object.keys(ITEMS).filter((id) => ITEMS[id].keeping === "piece-by-piece"),
    piecewise,
  );
  for (const id of [
    "stone",
    "rope",
    "stick",
    "berry",
    "moss",
    "fiber",
    "bandage",
    "ore",
  ])
    assert.equal(ITEMS[id].keeping, "counted", id);
  for (const id of Object.keys(ITEMS))
    assert.equal(keptPieceByPiece(id), piecewise.includes(id), id);
});

// Catches a kind told apart by its name: the mark of the row decides, so a later kind comes by the
// mark alone.
test("whether a kind is kept piece by piece is read from the mark of its row and from no name", () => {
  // decision: D-469 "The game's data say of each kind of item whether it is counted or kept piece by piece."
  const clubMark = ITEMS.club.keeping;
  const stickMark = ITEMS.stick.keeping;
  try {
    ITEMS.club.keeping = "counted";
    ITEMS.stick.keeping = "piece-by-piece";
    assert.equal(keptPieceByPiece("club"), false);
    assert.equal(keptPieceByPiece("stick"), true);
  } finally {
    ITEMS.club.keeping = clubMark;
    ITEMS.stick.keeping = stickMark;
  }
  assert.equal(keptPieceByPiece("club"), true);
  assert.equal(keptPieceByPiece("stick"), false);
});

// Catches a piece that takes the numbers from anywhere but its kind's row, and one with wear.
test("the piece of a kind has the kind's numbers and no wear, and a counted kind has no piece", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  assert.deepEqual(pieceOfKind("club"), {
    kind: "club",
    numbers: {
      damage: ITEMS.club.weapon.damage,
      blows: ITEMS.club.weapon.blows,
    },
    wear: 0,
  });
  assert.throws(() => pieceOfKind("stick"));
  assert.throws(() => drawPiece("stick", maker(1), STATES[0]));
});

// Catches an interval not centred on the number of the kind, one that is not drawn whole, a width
// written into the code, and a draw that always lands on one value.
test("a maker at the first level draws the numbers of a piece around those of the kind, within the width of the data, and each level above the first moves the interval up by its bonus", () => {
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  for (const name of NUMBERS) {
    for (const level of [1, 2, 3, 4]) {
      const { low, high } = interval(name, level);
      const values = drawn(name, maker(level));
      assert.equal(Math.min(...values), low, `${name} at level ${level}: low`);
      assert.equal(
        Math.max(...values),
        high,
        `${name} at level ${level}: high`,
      );
      for (let value = low; value <= high; value += 1)
        assert.ok(
          values.includes(value),
          `${name} at level ${level} draws ${value}`,
        );
      for (const value of values) assert.ok(Number.isInteger(value));
    }
    const first = interval(name, 1);
    assert.equal(
      (first.low + first.high) / 2,
      ITEMS.club.weapon[name],
      `${name} at the first level is centred on the number of the kind`,
    );
  }
});

// Catches a bonus given by the level itself (the first level too), a bonus that changes the draw
// of chance, and a bonus read from the wrong number.
test("from one generator state each level above the first gives each number exactly its bonus more", () => {
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  for (const state of STATES.slice(0, 40)) {
    for (const level of [1, 2, 3]) {
      const lower = drawPiece("club", maker(level), state);
      const higher = drawPiece("club", maker(level + 1), state);
      for (const name of NUMBERS)
        assert.equal(
          higher.piece.numbers[name] - lower.piece.numbers[name],
          ITEMS.club.drawn[name].bonus,
          `${name} from level ${level} to ${level + 1}`,
        );
      assert.equal(higher.state, lower.state, "the draw is the same");
    }
  }
});

// Catches a branch added to the damage, a rank counted by the striker's ranks, a branch of another
// tree adding blows, and a binding that moves the draw of chance.
test("the ranks of „Mocne wiązanie” of the maker add 5 blows for each rank to the blows at the making and nothing else", () => {
  // decision: D-473 "A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment"
  // decision: D-562 "„Mocne wiązanie” adds its blows to a piece at its making (D-473)"
  for (const state of STATES.slice(0, 40)) {
    const none = drawPiece("club", maker(3), state);
    for (const rank of [1, 2, 3]) {
      const bound = drawPiece("club", maker(3, { strongBinding: rank }), state);
      assert.equal(
        bound.piece.numbers.blows - none.piece.numbers.blows,
        5 * rank,
        `rank ${rank}`,
      );
      assert.equal(bound.piece.numbers.damage, none.piece.numbers.damage);
      assert.equal(bound.state, none.state);
    }
    const nimble = drawPiece("club", maker(3, { weaponNimbleHands: 2 }), state);
    assert.deepEqual(nimble, none, "the other branch of the tree adds none");
  }
});

// Catches a piece that keeps a number of a character's later skill: the piece is a value of its
// making, and the skills passed in are read, never written.
test("a piece made keeps what its maker held then: the skills passed in are not changed and the piece shares nothing with them", () => {
  // decision: D-473 "A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment: the piece keeps it for good, a rank bought later changes no piece already made, and a character that uses a piece another made gets the branch of the maker, not its own."
  const skills = deepFreeze(maker(3, { strongBinding: 1 }));
  const made = drawPiece("club", skills, STATES[0]);
  assert.deepEqual(skills, maker(3, { strongBinding: 1 }));
  const later = drawPiece("club", maker(4, { strongBinding: 2 }), STATES[0]);
  assert.notDeepEqual(later.piece, made.piece, "a later maker draws otherwise");
  assert.equal(made.piece.wear, 0);
  assert.equal(made.piece.kind, "club");
});

// Catches a draw that reads the clock or another source, and a state that does not advance.
test("two draws from one state give the same piece and the same next state, which differs from the state, and the next draw starts from it", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces"
  for (const state of STATES.slice(0, 20)) {
    const first = drawPiece("club", maker(2), state);
    assert.deepEqual(drawPiece("club", maker(2), state), first);
    assert.notEqual(first.state, state);
    assert.ok(
      Number.isInteger(first.state) &&
        first.state >= 0 &&
        first.state <= 0xffffffff,
    );
    const second = drawPiece("club", maker(2), first.state);
    assert.deepEqual(
      drawPiece("club", maker(2), first.state),
      second,
      "the next draw is a function of the returned state",
    );
  }
  const pieces = new Set(
    STATES.map((state) =>
      JSON.stringify(drawPiece("club", maker(2), state).piece),
    ),
  );
  assert.ok(pieces.size > 1, "chance gives pieces that differ");
});

// Catches a piece that takes a number of draws that depends on the maker, which would move the pieces
// made after it.
test("a piece takes the same two steps of the generator whatever its maker holds", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind."
  for (const state of STATES.slice(0, 20)) {
    const twoSteps = nextRandom(nextRandom(state).state).state;
    for (const skills of [
      maker(1),
      maker(4, { strongBinding: 3, weaponNimbleHands: 2 }),
      null,
    ])
      assert.equal(drawPiece("club", skills, state).state, twoSteps);
  }
});

// Catches a won piece drawn by a mechanism of its own, or one that takes a maker's bonus or ranks it
// has not got.
test("a won piece, with no maker, is drawn by the same function as a made one, from the seed of the map run, and gets the numbers of a maker at the first level with no rank", () => {
  // decision: D-476 "The numbers of a made piece and of a won piece are drawn by one mechanism of chance, so that a way of winning that a later change brings gives its pieces numbers by the mechanism the making uses (D-470, D-22)."
  for (const seed of [1, 12345, 4294967295, 77, 600]) {
    const state = streamState(seed, "piece");
    const won = drawPiece("club", null, state);
    assert.deepEqual(won, drawPiece("club", maker(1), state));
    assert.deepEqual(won, drawPiece("club", {}, state));
    for (const name of NUMBERS) {
      const { low, high } = interval(name, 1);
      assert.ok(won.piece.numbers[name] >= low);
      assert.ok(won.piece.numbers[name] <= high);
    }
  }
  const values = STATES.map((state) => drawPiece("club", null, state)).map(
    (draw) => draw.piece.numbers.blows,
  );
  const { low, high } = interval("blows", 1);
  assert.equal(Math.min(...values), low);
  assert.equal(Math.max(...values), high);
});

/** A row of a kind kept piece by piece that no map, recipe or tree of the game holds. */
const PIKE = {
  ...ITEMS.club,
  name: "dzida",
  keeping: "piece-by-piece",
  weapon: { damage: 30, blows: 10 },
  drawn: { damage: { width: 2, bonus: 3 }, blows: { width: 0, bonus: 1 } },
};
/** The same, whose making no skill of the game grows. */
const SLING = { ...PIKE, name: "proca" };

// Catches a kind named in the code of the simulation: a kind laid in the data by a row alone is kept
// piece by piece, gets its numbers from its row and its skill from the pairs of the data.
test("a kind laid in the data with the mark and its numbers is drawn by its row, and its skill is the one whose pair names its making", () => {
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords"
  // decision: D-472 "The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data."
  assert.ok(!Object.hasOwn(ITEMS, "pike"), "precondition: no item pike");
  assert.ok(!Object.hasOwn(ITEMS, "sling"), "precondition: no item sling");
  const pairs = SKILLS.weaponCrafting.grownBy;
  const pairCount = pairs.length;
  ITEMS.pike = PIKE;
  ITEMS.sling = SLING;
  pairs.push({ action: "craft", item: "pike" });
  try {
    assert.equal(keptPieceByPiece("pike"), true);
    assert.deepEqual(pieceOfKind("pike").numbers, { damage: 30, blows: 10 });
    for (const state of STATES.slice(0, 60)) {
      const third = drawPiece("pike", maker(3, { strongBinding: 2 }), state);
      assert.ok(
        [35, 36, 37].includes(third.piece.numbers.damage),
        `damage ${third.piece.numbers.damage}`,
      );
      assert.equal(third.piece.numbers.blows, 10 + 2 * 1 + 2 * 5, "blows");
      const first = drawPiece("pike", maker(1), state);
      assert.equal(first.piece.numbers.blows, 10);
      assert.ok([29, 30, 31].includes(first.piece.numbers.damage));
      // No tree grows the making of the sling: its maker's level moves nothing.
      assert.deepEqual(
        drawPiece("sling", maker(4), state),
        drawPiece("sling", maker(1), state),
      );
      assert.ok(
        [29, 30, 31].includes(
          drawPiece("sling", maker(4), state).piece.numbers.damage,
        ),
      );
    }
  } finally {
    pairs.pop();
    delete ITEMS.pike;
    delete ITEMS.sling;
  }
  assert.equal(
    pairs.length,
    pairCount,
    "the pairs of the tree are as they were",
  );
});

/** A row of a tool kept piece by piece that no map, recipe or tree of the game holds. */
const AXE = {
  name: "siekiera",
  plural: { few: "siekiery", many: "siekier" },
  icon: "axe",
  iconTitle: "Axe icon",
  revealedBy: { kind: "gathered", item: "stone" },
  keeping: "piece-by-piece",
  fits: "mainHand",
  tool: { shortening: 4, uses: 30 },
  serves: { verb: "gather", target: "stick" },
  drawn: {
    shortening: { width: 2, bonus: 1 },
    uses: { width: 6, bonus: 2 },
  },
};

// Catches a tool kept piece by piece drawn from the numbers of another kind, or with its uses taken for
// its minutes, so that its wear breaks it at the wrong number of uses.
test("a tool kept piece by piece is drawn with its two numbers from its row, and its uses are the wear it breaks at", () => {
  // decision: D-469 "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks, and the lantern has one number, the minutes it starts with (D-1016)."
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  // decision: D-472 "The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data."
  assert.ok(!Object.hasOwn(ITEMS, "axe"), "precondition: no item axe");
  ITEMS.axe = AXE;
  try {
    assert.equal(keptPieceByPiece("axe"), true);
    assert.deepEqual(pieceOfKind("axe"), {
      kind: "axe",
      numbers: { shortening: 4, uses: 30 },
      wear: 0,
    });
    assert.equal(wearLimit(pieceOfKind("axe")), 30);
    for (const state of STATES.slice(0, 60)) {
      const { piece } = drawPiece("axe", null, state);
      assert.deepEqual(Object.keys(piece.numbers), ["shortening", "uses"]);
      assert.ok(
        [3, 4, 5].includes(piece.numbers.shortening),
        `shortening ${piece.numbers.shortening}`,
      );
      assert.ok(
        piece.numbers.uses >= 27 && piece.numbers.uses <= 33,
        `uses ${piece.numbers.uses}`,
      );
      assert.equal(wearLimit(piece), piece.numbers.uses);
    }
  } finally {
    delete ITEMS.axe;
  }
});

// Catches a row of a tool that names no verb and target taken for a kind of piece, so that its pieces
// are made and serve no use.
test("a row of a tool kept piece by piece that names no verb and target it serves is named as a fault", () => {
  assert.ok(!Object.hasOwn(ITEMS, "axe"), "precondition: no item axe");
  ITEMS.axe = { ...AXE, serves: undefined };
  try {
    assert.throws(
      () => pieceOfKind("axe"),
      /pieces: axe is not a kind of piece with its draws/,
    );
  } finally {
    delete ITEMS.axe;
  }
});

// Catches a tool that shortens nothing refused for naming no verb and target it serves: its piece has
// no minutes to give an action, so the draw asks none of it (D-469).
test("a tool kept piece by piece that shortens nothing needs no verb and target, and its piece has no minutes", () => {
  // decision: D-469 "The flint is a tool kept piece by piece as the hatchet is"
  // decision: D-469 "Those minutes are 0 in the data, with no width and no bonus of a level, so that a branch alone raises them (D-562), and a „Skrzesaj” reads them from the flint of the backpack it takes."
  assert.ok(!Object.hasOwn(ITEMS, "awl"), "precondition: no item awl");
  ITEMS.awl = {
    ...AXE,
    name: "szydło",
    tool: { shortening: 0, uses: 20 },
    serves: undefined,
    drawn: {
      shortening: { width: 0, bonus: 0 },
      uses: { width: 6, bonus: 2 },
    },
  };
  try {
    assert.equal(keptPieceByPiece("awl"), true);
    assert.deepEqual(pieceOfKind("awl"), {
      kind: "awl",
      numbers: { shortening: 0, uses: 20 },
      wear: 0,
    });
    for (const state of STATES.slice(0, 60)) {
      const { piece } = drawPiece("awl", null, state);
      assert.equal(piece.numbers.shortening, 0);
      assert.ok(
        piece.numbers.uses >= 17 && piece.numbers.uses <= 23,
        `uses ${piece.numbers.uses}`,
      );
    }
  } finally {
    delete ITEMS.awl;
  }
});

/** Rows of a piece of clothing, of a shield and of a weapon, laid on the data for a case. */
const CAP = {
  name: "czapka",
  keeping: "piece-by-piece",
  fits: "head",
  clothing: { insulation: 50, minutes: 500 },
  drawn: {
    insulation: { width: 40, bonus: 2 },
    minutes: { width: 200, bonus: 7 },
  },
};
const TARGE = {
  name: "puklerz",
  keeping: "piece-by-piece",
  fits: "secondHand",
  shield: { reduction: 50, blows: 500 },
  drawn: {
    reduction: { width: 40, bonus: 3 },
    blows: { width: 200, bonus: 4 },
  },
};
/** A weapon with the centres and the widths of the two rows above. */
const BLADE = {
  ...ITEMS.club,
  weapon: { damage: 50, blows: 500 },
  drawn: { damage: { width: 40, bonus: 1 }, blows: { width: 200, bonus: 2 } },
};

/**
 * Runs `body` with the rows above laid on the data as the items cap, targe and blade, the making of
 * each grown by the tree of its kind, clothing or weapons, and with the data as they were after it.
 */
function withLaidRows(body) {
  const rows = { cap: CAP, targe: TARGE, blade: BLADE };
  // Each row's pair goes into the tree of its kind: the blade into the weapons, the clothing into the clothing.
  const trees = {
    cap: SKILLS.clothingCrafting.grownBy,
    targe: SKILLS.clothingCrafting.grownBy,
    blade: SKILLS.weaponCrafting.grownBy,
  };
  const pairCounts = Object.fromEntries(
    Object.keys(rows).map((id) => [id, trees[id].length]),
  );
  for (const [id, row] of Object.entries(rows)) {
    assert.ok(!Object.hasOwn(ITEMS, id), `precondition: no item ${id}`);
    ITEMS[id] = row;
    trees[id].push({ action: "craft", item: id });
  }
  try {
    return body();
  } finally {
    for (const id of Object.keys(rows)) {
      trees[id].length = pairCounts[id];
      delete ITEMS[id];
    }
  }
}

// Catches a piece of clothing or of a shield that is given the numbers of a weapon, or none, and a
// row that names the numbers of two kinds, or of none, taken for a kind of piece.
test("the piece of a kind of clothing or of a shield carries the numbers its row names, no other, and no wear", () => {
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords"
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  withLaidRows(() => {
    assert.deepEqual(pieceOfKind("cap"), {
      kind: "cap",
      numbers: { insulation: 50, minutes: 500 },
      wear: 0,
    });
    assert.deepEqual(pieceOfKind("targe"), {
      kind: "targe",
      numbers: { reduction: 50, blows: 500 },
      wear: 0,
    });
    ITEMS.cap = { ...CAP, shield: TARGE.shield };
    assert.throws(() => pieceOfKind("cap"), "a row naming two");
    ITEMS.cap = { ...CAP, clothing: undefined };
    assert.throws(() => pieceOfKind("cap"), "a row naming none");
  });
});

// Catches numbers of clothing or of a shield drawn in another order than the one their names stand
// in, a number drawn from another number's row, and a draw that takes more or fewer steps. The
// weapon of the same centres and widths gives the first step to its damage and the second to its
// blows, so the same state gives each first number and each second number alike.
test("a piece of clothing and a shield take one step of the generator for each number, in the order insulation and minutes, reduction and blows, as a weapon takes damage and blows", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  // decision: D-472 "The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data."
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind."
  withLaidRows(() => {
    for (const state of STATES.slice(0, 60)) {
      const twoSteps = nextRandom(nextRandom(state).state).state;
      const { damage, blows } = drawPiece("blade", null, state).piece.numbers;
      assert.deepEqual(drawPiece("cap", null, state), {
        piece: {
          kind: "cap",
          numbers: { insulation: damage, minutes: blows },
          wear: 0,
        },
        state: twoSteps,
      });
      assert.deepEqual(drawPiece("targe", null, state), {
        piece: {
          kind: "targe",
          numbers: { reduction: damage, blows },
          wear: 0,
        },
        state: twoSteps,
      });
    }
  });
});

// Catches the blows of the binding given to a kind that is no weapon, which raises the blows of a
// bound shield or gives bound clothing a number its kind does not name, and a bonus of a level given
// to the wrong number of a piece of clothing or of a shield.
test("a maker's level moves each number of clothing and of a shield by its own bonus, and „Mocne wiązanie” adds no blows to a bound shield or to bound clothing", () => {
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands"
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  withLaidRows(() => {
    ITEMS.cap = { ...CAP, binding: true };
    ITEMS.targe = { ...TARGE, binding: true };
    const bound = maker(3, { strongBinding: 2 });
    for (const state of STATES.slice(0, 20)) {
      const cap = drawPiece("cap", maker(1), state).piece.numbers;
      assert.deepEqual(drawPiece("cap", bound, state).piece.numbers, {
        insulation: cap.insulation + 2 * 2,
        minutes: cap.minutes + 2 * 7,
      });
      const targe = drawPiece("targe", maker(1), state).piece.numbers;
      assert.deepEqual(drawPiece("targe", bound, state).piece.numbers, {
        reduction: targe.reduction + 2 * 3,
        blows: targe.blows + 2 * 4,
      });
    }
  });
});

// Catches two pieces of clothing or two shields told alike by the numbers of a weapon, which neither
// has, so that the pick of the chest takes another piece than the one the player chose.
test("two pieces of clothing or two shields are the same only with the same numbers and wear", () => {
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords"
  withLaidRows(() => {
    for (const [kind, numbers] of [
      ["cap", { insulation: 20, minutes: 9 }],
      ["targe", { reduction: 2, blows: 9 }],
    ]) {
      const piece = deepFreeze({ kind, numbers, wear: 1 });
      assert.equal(samePiece(piece, structuredClone(piece)), true);
      assert.equal(samePiece(piece, { ...piece, wear: 2 }), false);
      for (const name of Object.keys(numbers)) {
        const other = structuredClone(piece);
        other.numbers[name] += 1;
        assert.equal(samePiece(piece, other), false, `${kind} ${name}`);
      }
    }
  });
});

// Catches a piece that breaks at another of its numbers than its limit: clothing at its insulation,
// a shield at its reduction, or either never, for want of blows.
test("a piece one unit more worn breaks where the unit reaches its limit: the blows of a weapon and of a shield, the minutes of clothing", () => {
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  withLaidRows(() => {
    for (const [kind, numbers] of [
      ["blade", { damage: 90, blows: 3 }],
      ["cap", { insulation: 90, minutes: 3 }],
      ["targe", { reduction: 90, blows: 3 }],
    ]) {
      const piece = deepFreeze({ kind, numbers, wear: 1 });
      const worn = wornOnce(piece);
      assert.deepEqual(worn, { kind, numbers, wear: 2 }, kind);
      assert.equal(wornOnce(worn), null, `${kind} breaks`);
    }
  });
});

// Catches a row whose draws miss a number of its kind, which fails at the first making with no word
// of the item, and a draw of a number its kind does not name that is passed over.
test("a row of a kind kept piece by piece whose draws name other numbers than those of its kind is named as a fault", () => {
  withLaidRows(() => {
    const { insulation, minutes } = CAP.drawn;
    for (const [what, drawn] of [
      ["a draw lacking", { insulation }],
      ["a draw more", { insulation, minutes, damage: insulation }],
      ["a draw of another number", { insulation, damage: minutes }],
      ["no draws", undefined],
    ]) {
      ITEMS.cap = { ...CAP, drawn };
      assert.throws(
        () => drawPiece("cap", null, 1),
        /pieces: cap is not a kind of piece with its draws/,
        what,
      );
    }
  });
});

// Catches a strike aimed at a kind of piece that is no weapon that deals a damage no number of the
// piece gives, or that faults for want of a piece.
test("a strike aimed at a kind of piece that is no weapon deals no damage, with a piece of it or without", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon"
  withLaidRows(() => {
    const strike = { kind: "strike", item: "targe" };
    assert.equal(combatDamage(strike, pieceOfKind("targe")), null);
    assert.equal(combatDamage(strike, null), null);
  });
});

// Catches a maker above the fourth level whose piece draws a bonus of its own, so that the points of
// the levels above the fourth would move the interval.
test("a maker above the fourth level draws the numbers a maker at the fourth draws from the same state, whatever its level", () => {
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  for (const state of STATES.slice(0, 40)) {
    const fourth = drawPiece("club", maker(4), state);
    for (const level of [5, 6, 7])
      assert.deepEqual(
        drawPiece("club", maker(level), state),
        fourth,
        `level ${level}`,
      );
  }
});

// Catches a branch that raises a number of every piece, one that raises a number its row does not draw,
// one of a tree that does not grow the making, and a rank that changes the draw of chance.
test("a branch laid in the data raises its number of a piece at the making by its amount for each rank of the maker, and that number alone", () => {
  // decision: D-473 "A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment: the piece keeps it for good, a rank bought later changes no piece already made, and a character that uses a piece another made gets the branch of the maker, not its own."
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  const laid = (skill, effect) => ({
    skill,
    tier: 1,
    name: "dane testu",
    description: "dane testu",
    costs: [1, 1, 1],
    effect,
  });
  const withRanks = (ranks) => ({ weaponCrafting: { practice: 0, ranks } });
  for (const id of ["laidDamage", "laidBlows", "laidShield", "laidElsewhere"])
    assert.ok(!Object.hasOwn(BRANCHES, id), `precondition: no branch ${id}`);
  BRANCHES.laidDamage = laid("weaponCrafting", {
    kind: "pieceNumber",
    number: "damage",
    amount: 3,
  });
  BRANCHES.laidBlows = laid("weaponCrafting", {
    kind: "pieceNumber",
    number: "blows",
    amount: 4,
  });
  BRANCHES.laidShield = laid("clothingCrafting", {
    kind: "pieceNumber",
    number: "blows",
    amount: 4,
  });
  BRANCHES.laidElsewhere = laid("wrapSpell", {
    kind: "pieceNumber",
    number: "damage",
    amount: 9,
  });
  try {
    for (const state of STATES.slice(0, 40)) {
      const none = drawPiece("club", withRanks({}), state);
      const damage = drawPiece("club", withRanks({ laidDamage: 2 }), state);
      assert.equal(damage.piece.numbers.damage - none.piece.numbers.damage, 6);
      assert.equal(damage.piece.numbers.blows, none.piece.numbers.blows);
      assert.equal(damage.state, none.state, "the draw of chance is the same");
      const blows = drawPiece("club", withRanks({ laidBlows: 1 }), state);
      assert.equal(blows.piece.numbers.blows - none.piece.numbers.blows, 4);
      assert.equal(blows.piece.numbers.damage, none.piece.numbers.damage);
      const elsewhere = drawPiece(
        "club",
        {
          ...withRanks({}),
          wrapSpell: { practice: 0, ranks: { laidElsewhere: 2 } },
        },
        state,
      );
      assert.deepEqual(elsewhere, none, "a branch of another tree raises none");
    }
    withLaidRows(() => {
      for (const state of STATES.slice(0, 20)) {
        const bound = withRanks({ laidBlows: 1 });
        const cap = drawPiece("cap", withRanks({}), state).piece.numbers;
        assert.deepEqual(
          drawPiece("cap", bound, state).piece.numbers,
          cap,
          "clothing draws no blows, so the branch reaches none",
        );
        const shield = {
          clothingCrafting: { practice: 0, ranks: { laidShield: 1 } },
        };
        const targe = drawPiece("targe", withRanks({}), state).piece.numbers;
        assert.equal(
          drawPiece("targe", shield, state).piece.numbers.blows - targe.blows,
          4,
          "the shield draws blows",
        );
      }
    });
  } finally {
    delete BRANCHES.laidDamage;
    delete BRANCHES.laidBlows;
    delete BRANCHES.laidShield;
    delete BRANCHES.laidElsewhere;
  }
});

/**
 * Runs `body` with the row of a tool laid on the data as the item hone, its making grown by the tree of
 * tools, and with the data as they were after it.
 */
function withHone(row, body) {
  assert.ok(!Object.hasOwn(ITEMS, "hone"), "precondition: no item hone");
  const pairs = SKILLS.toolCrafting.grownBy;
  const pairCount = pairs.length;
  ITEMS.hone = { ...AXE, name: "osełka", serves: undefined, ...row };
  pairs.push({ action: "craft", item: "hone" });
  try {
    return body();
  } finally {
    pairs.length = pairCount;
    delete ITEMS.hone;
  }
}

/** A tool with no shortening, as a whetstone: its uses alone, which stand fixed. */
const FIXED_USES = { tool: { uses: 12 }, drawn: { uses: "fixed" } };

// Catches a fixed number drawn from an interval, moved by the level of the maker or raised by a branch,
// a step of the generator taken for it, and the balance instrument's piece holding another number.
test("a tool with fixed uses, made by a maker of level 4 with full „Wytrzymałe narzędzia”, has the uses of its data", () => {
  // decision: D-472 "A number that the data mark as fixed, as the sharpenings of the whetstone are (D-955), is the one exception: no chance draws it, and neither the level of the maker nor a branch moves it."
  const full = maker(4, { sturdyTools: 3 });
  withHone(FIXED_USES, () => {
    for (const state of STATES.slice(0, 60)) {
      const made = drawPiece("hone", full, state);
      assert.deepEqual(made.piece, {
        kind: "hone",
        numbers: { uses: 12 },
        wear: 0,
      });
      assert.equal(made.state, state, "no step of the generator");
      assert.deepEqual(drawPiece("hone", null, state), made);
    }
    assert.deepEqual(pieceOfKind("hone").numbers, { uses: 12 });
  });
  withHone({ ...FIXED_USES, drawn: { uses: { width: 0, bonus: 0 } } }, () => {
    assert.equal(
      drawPiece("hone", full, STATES[0]).piece.numbers.uses,
      12 + 3 * 5,
      "precondition: the branch reaches the making of this tool",
    );
  });
});

// Catches a fixed number that still takes a step of the generator, so that the number drawn after it
// gets another step, and a branch that raises it beside a number that is drawn.
test("a number fixed beside a drawn one takes no step of the generator and no branch, and the drawn one takes the first step", () => {
  // decision: D-472 "A number that the data mark as fixed, as the sharpenings of the whetstone are (D-955), is the one exception: no chance draws it, and neither the level of the maker nor a branch moves it."
  const row = {
    tool: { shortening: 4, uses: 30 },
    serves: AXE.serves,
    drawn: { shortening: "fixed", uses: { width: 6, bonus: 2 } },
  };
  const ranks = maker(4, { sharperTools: 2 });
  withHone(row, () => {
    for (const state of STATES.slice(0, 60)) {
      const step = nextRandom(state);
      const made = drawPiece("hone", ranks, state);
      assert.deepEqual(made.piece.numbers, {
        shortening: 4,
        // The interval of a level 4 maker: 30 + 3 * 2 - 3 to 30 + 3 * 2 + 3.
        uses: 33 + Math.floor(step.value * 7),
      });
      assert.equal(made.state, step.state);
    }
  });
});

// Catches „Mocne wiązanie” adding its blows to a weapon whose blows are fixed.
test("„Mocne wiązanie” adds no blows to a bound weapon whose blows are fixed", () => {
  // decision: D-472 "A number that the data mark as fixed, as the sharpenings of the whetstone are (D-955), is the one exception: no chance draws it, and neither the level of the maker nor a branch moves it."
  withLaidRows(() => {
    ITEMS.blade = {
      ...BLADE,
      drawn: { ...BLADE.drawn, blows: "fixed" },
      binding: true,
    };
    const bound = maker(4, { strongBinding: 3 });
    for (const state of STATES.slice(0, 20))
      assert.equal(drawPiece("blade", bound, state).piece.numbers.blows, 500);
  });
});

// Catches a tool with no shortening refused, given a shortening of its own or by „Ostrzejsze narzędzia”,
// or one that takes a step of the generator for the number it has not got.
test("a tool whose data give no shortening has its uses alone, and „Ostrzejsze narzędzia” does nothing to it", () => {
  // decision: D-472 "Of a tool to which the data give no shortening, as the pickaxe, none is drawn."
  const row = { tool: { uses: 30 }, drawn: { uses: { width: 6, bonus: 2 } } };
  withHone(row, () => {
    assert.deepEqual(pieceOfKind("hone").numbers, { uses: 30 });
    for (const state of STATES.slice(0, 60)) {
      const made = drawPiece("hone", maker(3), state);
      assert.deepEqual(Object.keys(made.piece.numbers), ["uses"]);
      assert.equal(made.state, nextRandom(state).state);
      assert.deepEqual(
        drawPiece("hone", maker(3, { sharperTools: 2 }), state),
        made,
      );
    }
  });
});

// Catches a use shortened by a number that a piece has not got, which makes its minutes no number.
test("a piece of a tool with no shortening, taken for a use, shortens it by nothing", () => {
  const row = {
    tool: { uses: 30 },
    serves: AXE.serves,
    drawn: { uses: { width: 6, bonus: 2 } },
  };
  withHone(row, () => {
    const gear = {
      gear: {},
      gearPieces: { ...NO_POCKETS, pocket1: pieceOfKind("hone") },
      backpackPieces: [],
    };
    assert.equal(toolShortening(gear, "gather", "stick"), 0);
  });
});

// Catches a row that draws or fixes a number its tool does not give, or gives a number with neither.
test("a row of a tool whose draws and marks of fixed name other numbers than it gives is named as a fault", () => {
  for (const drawn of [
    { uses: "fixed", shortening: "fixed" },
    { shortening: "fixed" },
    {},
  ])
    withHone({ tool: { uses: 12 }, drawn }, () => {
      assert.throws(
        () => pieceOfKind("hone"),
        /pieces: hone is not a kind of piece with its draws/,
        JSON.stringify(drawn),
      );
    });
});
