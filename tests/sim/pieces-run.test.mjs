// A piece of a kind kept piece by piece in a map run: made with the skills the map run started with and
// the generator of pieces, put into the backpack as its last piece, taken into the gear by „Załóż —
// {rzecz}” and by a strike at an empty hand as the first piece of its kind, the piece taken off
// going last, and carried by the result of a combat as the turns left it. Expectations come from D-22
// (a generator of its own for the draw, seeded by the seed of the map run), D-200 (a rank bought
// during a map run acts from the next one), D-473 (the ranks of the maker act at the making), D-474
// (the order of arrival, the first piece taken, the piece put back last), D-457, D-458 and D-471 in
// foundations/decisions.md; the intervals a number is drawn from are those the data give, and every
// backpack, gear and order expected is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { drawPiece } from "../../dist/browser/sim/pieces.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const characterId = 1;
const SEED = 3;
const ALWAYS = { kind: "always" };
const MAKE_CLUB = { kind: "craft", item: "club" };
const EQUIP_CLUB = { kind: "equip", item: "club" };
const STRIKE_CLUB = { kind: "strike", item: "club" };
const IDLE = programFromRules();
const rule = (condition, action) => ({ condition, action });

/** The materials of one club, as the recipe of its row gives them. */
const CLUB_MATERIALS = Object.fromEntries(
  ITEMS.club.recipe.uses.map(({ item, count }) => [item, count]),
);

/** The gear of a character with nothing on: the nine slots of the data, each holding none. */
const NO_GEAR = {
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
const NO_PIECES = Object.fromEntries(
  Object.keys(NO_GEAR).map((s) => [s, null]),
);

/** A piece of the club with the numbers given, no wear: written out, so a piece is told from another. */
const clubPiece = (damage, blows) => ({
  kind: "club",
  numbers: { damage, blows },
  wear: 0,
});

/** The craftsman's three trees of making, each at the given level, with the ranks given in each. */
function maker(level, ranks = {}) {
  const skills = {};
  for (const id of ["weaponCrafting", "toolCrafting", "clothingCrafting"]) {
    const thresholds = SKILLS[id].thresholds;
    skills[id] = { practice: level === 1 ? 0 : thresholds[level - 2], ranks };
  }
  return skills;
}

/**
 * A map run of the seed `SEED` at minute 0 of a character with the skills given, its backpack holding
 * `pieces` as counts and `backpackPieces` as pieces, its gear and the pieces of its gear as given.
 */
function runWith({
  skills = {},
  pieces = {},
  backpackPieces = [],
  gear = {},
  gearPieces = {},
  program = IDLE,
} = {}) {
  const { run } = newMapRun(
    forest,
    SEED,
    program,
    {
      mapId: "forest",
      characterId,
    },
    { skills },
  );
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...empty, ...pieces },
      backpackPieces,
      gear: { ...NO_GEAR, ...gear },
      gearPieces: { ...NO_PIECES, ...gearPieces },
    },
  };
}

/** The run with `action` as its current activity, ending in the next game minute. */
function carrying(run, action) {
  return {
    ...run,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

/** The run after one game minute under the idle program, which picks nothing that draws. */
const stepped = (run) => stepMinute(run, forest, IDLE).run;

/** The interval a number of a club is drawn from at a maker's level, read from the data. */
function interval(name, level) {
  const { width, bonus } = ITEMS.club.drawn[name];
  const centre = ITEMS.club.weapon[name] + (level - 1) * bonus;
  return { low: centre - width / 2, high: centre + width / 2 };
}

/** Runs `body` with the rows laid on the built data of `table`, and takes them off again after it. */
function withRows(table, rows, body) {
  for (const id of Object.keys(rows))
    assert.ok(
      !Object.hasOwn(table, id),
      `precondition: ${id} is no row of the data`,
    );
  Object.assign(table, rows);
  try {
    return body();
  } finally {
    for (const id of Object.keys(rows)) delete table[id];
  }
}

// Catches skills of another moment given to the draw, a draw from the generator of another kind, a
// piece put anywhere but last, and a count that does not rise with the piece.
test("a club made takes its numbers from the draw at the level and the ranks of its maker and the seed of the map run, and stands last in the backpack", () => {
  // decision: D-470 "The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won."
  // decision: D-473 "A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment"
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place"
  const before = clubPiece(1, 1);
  // The clubs the draw gives at the seed 3 of the map run of Las, measured once, and the state of the
  // generator of pieces after it: the numbers of that seed, which no other seed gives.
  const AFTER_DRAW = 135982809;
  for (const [level, ranks, damage, blows] of [
    [1, {}, 13, 22],
    [3, {}, 15, 26],
    [1, { strongBinding: 1 }, 13, 27],
    [3, { strongBinding: 2 }, 15, 36],
  ]) {
    const skills = maker(level, ranks);
    const start = runWith({
      skills,
      pieces: { ...CLUB_MATERIALS, club: 1 },
      backpackPieces: [before],
    });
    const done = stepped(carrying(start, MAKE_CLUB));
    const label = `level ${level}, ranks ${JSON.stringify(ranks)}`;

    assert.deepEqual(
      done.character.backpackPieces,
      [before, clubPiece(damage, blows)],
      label,
    );
    assert.equal(done.character.backpack.club, 2, label);
    assert.equal(done.pieceRandom, AFTER_DRAW, label);
    const rank = ranks.strongBinding ?? 0;
    const damageInterval = interval("damage", level);
    const blowsInterval = interval("blows", level);
    const made = done.character.backpackPieces[1];
    assert.ok(
      made.numbers.damage >= damageInterval.low &&
        made.numbers.damage <= damageInterval.high,
      `${label}: damage ${made.numbers.damage}`,
    );
    assert.ok(
      made.numbers.blows >= blowsInterval.low + 5 * rank &&
        made.numbers.blows <= blowsInterval.high + 5 * rank,
      `${label}: blows ${made.numbers.blows}`,
    );
    assert.equal(made.wear, 0, label);
  }
});

// Catches a draw moving the generator of wandering, gathering or attacks, which would move where
// the next one falls (D-22), and a draw made by a making that was not carried out.
test("a club made moves the generator of pieces and no other, and a making short of materials draws nothing", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind."
  const start = runWith({ pieces: CLUB_MATERIALS });
  const done = stepped(carrying(start, MAKE_CLUB));

  assert.notEqual(done.pieceRandom, start.pieceRandom);
  assert.equal(done.gatherRandom, start.gatherRandom);
  assert.equal(done.wanderRandom, start.wanderRandom);
  assert.equal(done.attackRandom, start.attackRandom);

  const short = runWith({ pieces: { ...CLUB_MATERIALS, rope: 0 } });
  const none = stepped(carrying(short, MAKE_CLUB));
  assert.equal(none.pieceRandom, short.pieceRandom);
  assert.deepEqual(none.character.backpackPieces, []);
  assert.equal(none.character.backpack.club, 0);
});

// Catches the second piece drawn from the state the first was drawn from, and a piece put before the
// piece that waited.
test("two clubs made one after the other draw from successive states of the generator and stand in the order made", () => {
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place"
  const skills = maker(2);
  const start = runWith({
    skills,
    pieces: Object.fromEntries(
      Object.entries(CLUB_MATERIALS).map(([item, count]) => [item, 2 * count]),
    ),
  });
  const once = stepped(carrying(start, MAKE_CLUB));
  const twice = stepped(carrying(once, MAKE_CLUB));
  const first = drawPiece("club", skills, streamState(SEED, "piece"));
  const second = drawPiece("club", skills, first.state);

  assert.deepEqual(twice.character.backpackPieces, [first.piece, second.piece]);
  assert.equal(twice.pieceRandom, second.state);
  assert.equal(twice.character.backpack.club, 2);
});

// Catches the skills of the running map run given to the draw: a rank bought while the map run waits
// in a pause is the character's, and acts from the next map run (D-200).
test("a rank bought during the map run, in a pause, changes no number of the club made in it", () => {
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start."
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const skilled = {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: maker(3),
      })),
    },
  };
  const sent = send(
    skilled,
    { mapId: "forest", characterId },
    1760000000003,
  ).state;
  const ready = {
    ...sent,
    run: {
      ...sent.run,
      character: {
        ...sent.run.character,
        backpack: { ...sent.run.character.backpack, ...CLUB_MATERIALS },
      },
      current: carrying(sent.run, MAKE_CLUB).current,
    },
  };
  const paused = setPaused(ready, true).state;
  const bought = buyBranch(paused, characterId, "strongBinding").state;
  assert.equal(
    bought.team.characters[0].skills.weaponCrafting.ranks.strongBinding,
    1,
    "precondition: the rank was bought, into the character",
  );
  const control = advanceMinutes(setPaused(paused, false).state, 1).state;
  const after = advanceMinutes(setPaused(bought, false).state, 1).state;
  // The club the draw gives at the level 3 of this map run's seed, measured once: the numbers of that seed.
  const expected = clubPiece(12, 21);

  assert.deepEqual(after.run.character.backpackPieces, [expected]);
  assert.deepEqual(control.run.character.backpackPieces, [expected]);
});

// Catches a draw that depends on anything but the seed and what the map run was given.
test("two map runs of one seed and one program make the same clubs, and another seed makes others", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind."
  const clubs = (seed) => {
    const { run } = newMapRun(
      forest,
      seed,
      IDLE,
      {
        mapId: "forest",
        characterId,
      },
      { skills: maker(2) },
    );
    const start = {
      ...run,
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, ...CLUB_MATERIALS },
      },
    };
    return stepped(carrying(start, MAKE_CLUB)).character.backpackPieces;
  };

  assert.deepEqual(clubs(7), clubs(7));
  const others = Array.from({ length: 12 }, (_, index) => clubs(index + 100));
  assert.ok(
    others.some(
      (pieces) => JSON.stringify(pieces) !== JSON.stringify(clubs(7)),
    ),
    "a map run of another seed does not always make the same club",
  );
});

// Catches the last piece taken instead of the first, and a count moved without its piece.
test("„Załóż — tłuk” takes the club that came first to the backpack into an empty hand, and the others keep their order", () => {
  // decision: D-458 "The piece it takes is the one that came first to the backpack, and the piece the slot held goes into the backpack as the last (D-474)."
  const [first, second, third] = [
    clubPiece(11, 18),
    clubPiece(13, 22),
    clubPiece(12, 20),
  ];
  const run = runWith({
    pieces: { club: 3 },
    backpackPieces: [first, second, third],
  });
  assert.equal(actionRefusal(run, EQUIP_CLUB), null);
  const done = stepped(carrying(run, EQUIP_CLUB));

  assert.equal(done.character.gear.mainHand, "club");
  assert.deepEqual(done.character.gearPieces.mainHand, first);
  assert.deepEqual(done.character.backpackPieces, [second, third]);
  assert.equal(done.character.backpack.club, 2);
});

// Catches the piece of the hand put anywhere but last, and a counted item in the hand bringing a
// piece into the backpack.
test("„Załóż — tłuk” puts the piece of the hand into the backpack as its last piece, and a stick in the hand goes back as a count", () => {
  // decision: D-458 "The piece it takes is the one that came first to the backpack, and the piece the slot held goes into the backpack as the last (D-474)."
  const mace = {
    ...ITEMS.club,
    name: "maczuga",
    revealedBy: { kind: "gathered", item: "moss" },
    recipe: undefined,
  };
  withRows(ITEMS, { mace }, () => {
    const first = clubPiece(11, 18);
    const second = clubPiece(13, 22);
    const held = { kind: "mace", numbers: { damage: 15, blows: 25 }, wear: 0 };
    const run = runWith({
      pieces: { club: 2, mace: 0 },
      backpackPieces: [first, second],
      gear: { mainHand: "mace" },
      gearPieces: { mainHand: held },
    });
    assert.equal(actionRefusal(run, EQUIP_CLUB), null);
    const done = stepped(carrying(run, EQUIP_CLUB));

    assert.equal(done.character.gear.mainHand, "club");
    assert.deepEqual(done.character.gearPieces.mainHand, first);
    assert.deepEqual(done.character.backpackPieces, [second, held]);
    assert.equal(done.character.backpack.club, 1);
    assert.equal(done.character.backpack.mace, 1);
  });

  const piece = clubPiece(12, 20);
  const withStick = runWith({
    pieces: { club: 1, stick: 0 },
    backpackPieces: [piece],
    gear: { mainHand: "stick" },
  });
  const done = stepped(carrying(withStick, EQUIP_CLUB));
  assert.equal(done.character.gear.mainHand, "club");
  assert.deepEqual(done.character.gearPieces.mainHand, piece);
  assert.deepEqual(done.character.backpackPieces, []);
  assert.equal(done.character.backpack.stick, 1);
  assert.equal(done.character.backpack.club, 0);
});

// Catches „Załóż — patyk” touching the pieces of the backpack, which hold clubs alone.
test("„Załóż — patyk” with clubs in the backpack leaves their pieces as they were", () => {
  // decision: D-469 "The game's data say of each kind of item whether it is counted or kept piece by piece."
  const pieces = [clubPiece(11, 18), clubPiece(13, 22)];
  const run = runWith({
    pieces: { club: 2, stick: 1 },
    backpackPieces: pieces,
  });
  const done = stepped(carrying(run, { kind: "equip", item: "stick" }));

  assert.equal(done.character.gear.mainHand, "stick");
  assert.deepEqual(done.character.gearPieces.mainHand, null);
  assert.deepEqual(done.character.backpackPieces, pieces);
});

// Catches the hand refilled by the last piece or by the best one (D-474), and a result of combat
// that gives the pieces back as the encounter began.
test("a strike at an empty hand takes the first club of the backpack, and the result of the combat carries the pieces as the turns left them", () => {
  // decision: D-23 "Where the simulation picks among pieces of one kind, it takes the one that came first to the backpack or to the chest (D-474)."
  // decision: D-457 "Of several fitting pieces it takes the one that came first to the backpack (D-474)."
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first"
  const [first, second] = [clubPiece(10, 18), clubPiece(14, 26)];
  const program = programFromRules(rule(ALWAYS, STRIKE_CLUB));
  const run = runWith({
    pieces: { club: 2 },
    backpackPieces: [first, second],
    program,
  });
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.exchanges[0].characterAction.refill, true);
  assert.equal(result.gear.mainHand, "club");
  // The wolf's 24 health takes three strikes of 10: the piece taken into the hand is worn by three blows.
  assert.deepEqual(result.gearPieces.mainHand, { ...first, wear: 3 });
  assert.deepEqual(result.backpackPieces, [second]);
  assert.equal(result.backpack.club, 1);
  assert.deepEqual(run.character.backpackPieces, [first, second]);
  assert.equal(run.character.gearPieces.mainHand, null);
});

// Catches a club that breaks out of the hand and leaves its piece standing there.
test("a club that breaks in a strike leaves no piece in the hand, and the other clubs of the backpack stay in their order", () => {
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  // The piece in the hand is one blow from its own blows, 20, whatever the data give the kind.
  const held = { ...clubPiece(12, 20), wear: 19 };
  const waiting = clubPiece(13, 22);
  const program = programFromRules(rule(ALWAYS, STRIKE_CLUB));
  const run = runWith({
    pieces: { club: 1 },
    backpackPieces: [waiting],
    gear: { mainHand: "club" },
    gearPieces: { mainHand: held },
    program,
  });
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.exchanges[0].characterAction.broke, true);
  assert.equal(
    result.gear.mainHand,
    "club",
    "the second strike refilled the hand",
  );
  assert.deepEqual(result.gearPieces.mainHand, { ...waiting, wear: 1 });
  assert.deepEqual(result.backpackPieces, []);
  assert.equal(result.backpack.club, 0);
});

// Catches „Załóż” in a turn of combat moving the count and not the piece.
test("„Załóż — tłuk” in a turn of combat takes the first club and carries the pieces into the result", () => {
  // decision: D-144 "In combat the character can use „Załóż — {rzecz}” (D-458) as well, which takes one of its turns, and a program swaps the weapon in the main hand by it, the strike swapping none."
  const [first, second] = [clubPiece(10, 18), clubPiece(14, 26)];
  const program = programFromRules(
    rule({ kind: "always" }, EQUIP_CLUB),
    rule(ALWAYS, { kind: "kick" }),
  );
  const run = runWith({
    pieces: { club: 2, stick: 0 },
    backpackPieces: [first, second],
    gear: { mainHand: "stick" },
    program,
  });
  const result = resolveCombat(run, "wolf", program);

  assert.equal(result.gear.mainHand, "club");
  assert.deepEqual(result.gearPieces.mainHand, first);
  assert.deepEqual(result.backpackPieces, [second]);
  assert.equal(result.backpack.club, 1);
  assert.equal(result.backpack.stick, 1);
});
