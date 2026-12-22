// „Wyczuj — {rzecz}” and „Odnów — {rzecz}” at their landing (D-25, D-121, D-145, D-177, D-193, D-379,
// D-451). Every number below is written out by hand from the data: „Wyczuj” costs 10 nature energy and
// reaches 2 steps of the grid, 1 more a rank of „Dalsze wyczucie”, and reveals 1 tile, 1 more a rank of
// „Szersze wyczucie”; „Odnów” costs 15 and gives back 4 blows of wear, 2 more a rank of „Głębsza odnowa”.
// The map runs are of Las, 25 °C, where satiety stays above 60 in the first minutes, so nature energy
// comes back by 0.5 in the minute of the landing as well. The tiles of a map run of „Wyczuj” are laid by
// hand around the character's tile, at axial (0, 0), each with its steps from it written beside it: the
// steps between two tiles are (|dq| + |dr| + |dq + dr|) / 2.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
} from "../../dist/browser/sim/game.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completeUnderstanding,
  withEdgeSolved,
  newKnowingGame,
} from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const IDLE = programFromRules();
const SENSE_MOSS = { kind: "sense", resource: "moss" };
const RENEW_CLUB = { kind: "renew", item: "club" };
const RENEW_STICK = { kind: "renew", item: "stick" };

/** A tile at axial `q`, `r`, its column and row written from them, with its stock and its reveal. */
function tile(q, r, { revealed = false, stock = {} } = {}) {
  return {
    col: q + Math.floor(r / 2),
    row: r,
    at: { q, r },
    revealed,
    stepMinutes: 10,
    stock,
  };
}

const HERE = { q: 0, r: 0 };
const MOSS = { moss: 2 };

/**
 * The tiles around HERE in this order, each by its steps from HERE: (2, 0) at 2, (1, 0) at 1, (0, 1) at 1,
 * HERE at 0, (3, 0) at 3, (-1, 0) at 1, (0, 2) at 2. `on` gives the fields of a tile by its place.
 */
function tilesAround(on = {}) {
  const at = [
    [2, 0],
    [1, 0],
    [0, 1],
    [0, 0],
    [3, 0],
    [-1, 0],
    [0, 2],
  ];
  return at.map(([q, r], place) =>
    tile(q, r, { revealed: true, ...(on[place] ?? {}) }),
  );
}

/** The places of the tiles of a map run that are revealed, in the order of its list. */
const revealedPlaces = (run) =>
  run.tiles.flatMap((each, place) => (each.revealed ? [place] : []));

/** The coordinates of the tiles each event `tileRevealed` of `events` names, in their order. */
const revealedAt = (events) =>
  events.filter((event) => event.kind === "tileRevealed").map(({ at }) => at);

/** The activity of `action`, started in the map run's minute and ending in the next game minute. */
function ending(run, action) {
  return {
    activity: { kind: "rule", ruleId: 1, action },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  };
}

/** The skills with `ranks` of the tree of „Wyczuj”: 70 practice give its 3 points. */
const sensing = (ranks) => ({ senseSpell: { practice: 70, ranks } });

/**
 * A map run of Las whose character, of `skills`, stands on HERE among `tiles`, with 50 nature energy,
 * casting „Wyczuj — Mech” to land in the next game minute.
 */
function senseRun(tiles, skills = {}) {
  const { run } = newMapRun(
    forest,
    1,
    IDLE,
    { mapId: "forest", characterId: 1 },
    { skills },
  );
  const placed = {
    ...run,
    tiles,
    character: { ...run.character, at: HERE },
    natureEnergy: 50,
  };
  return { ...placed, current: ending(placed, SENSE_MOSS) };
}

/** The map run of `run` after its next game minute, and the events of that minute. */
const landed = (run) => stepMinute(run, forest, IDLE);

// Catches a tile farther away chosen first, the later of two equally near chosen, a tile the list holds
// first chosen whatever its steps, a revealed tile counted, or a tile with no moss revealed.
test("„Wyczuj — Mech” reveals the nearest unrevealed tile with moss within 2 steps, the earlier in the list of two equally near, and no other", () => {
  // decision: D-25 "„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character, the tile it stands on included, on which the thing lies, with the discoveries of an exploration."
  // decision: D-25 "Of tiles equally near it reveals the one earlier in the list of the map's tiles."
  const tiles = tilesAround({
    0: { revealed: false, stock: MOSS },
    1: { stock: MOSS },
    2: { revealed: false, stock: MOSS },
    5: { revealed: false, stock: MOSS },
    6: { revealed: false },
  });
  const { run, events } = landed(senseRun(tiles));
  assert.deepEqual(revealedPlaces(run), [1, 2, 3, 4]);
  assert.deepEqual(revealedAt(events), [{ q: 0, r: 1 }]);
  assert.deepEqual(run.tiles[2].stock, MOSS, "the stock as it was");
});

// Catches the character's own tile left out of the radius, or counted as farther than its neighbours.
test("„Wyczuj — Mech” reveals the character's own unrevealed tile with moss before a neighbour with moss", () => {
  // decision: D-25 "„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character, the tile it stands on included, on which the thing lies, with the discoveries of an exploration."
  const tiles = tilesAround({
    1: { revealed: false, stock: MOSS },
    3: { revealed: false, stock: MOSS },
  });
  const { run, events } = landed(senseRun(tiles));
  assert.deepEqual(revealedAt(events), [HERE]);
  assert.equal(run.tiles[3].revealed, true);
  assert.equal(run.tiles[1].revealed, false);
});

// Catches a radius of more or fewer steps than 2, and a rank of „Dalsze wyczucie” not counted.
test("„Wyczuj — Mech” reaches no tile 3 steps away, and does with a rank of „Dalsze wyczucie”", () => {
  // decision: D-25 "„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character, the tile it stands on included, on which the thing lies, with the discoveries of an exploration."
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order:"
  const tiles = tilesAround({
    4: { revealed: false, stock: MOSS },
    6: { revealed: false },
  });
  const plain = landed(senseRun(tiles));
  assert.deepEqual(revealedAt(plain.events), []);
  assert.equal(plain.run.tiles[4].revealed, false);
  const further = landed(senseRun(tiles, sensing({ furtherSense: 1 })));
  assert.deepEqual(revealedAt(further.events), [{ q: 3, r: 0 }]);
});

// Catches a rank of „Szersze wyczucie” not counted, tiles taken by the list rather than by their steps,
// and a spell that reveals a tile with no moss to make up its count.
test("„Szersze wyczucie” reveals as many of the nearest tiles with moss as its ranks give, and fewer where fewer lie within the radius", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order:"
  const tiles = tilesAround({
    0: { revealed: false, stock: MOSS },
    2: { revealed: false, stock: MOSS },
    5: { revealed: false, stock: MOSS },
    6: { revealed: false },
  });
  const once = landed(senseRun(tiles, sensing({ widerSense: 1 })));
  assert.deepEqual(revealedPlaces(once.run), [1, 2, 3, 4, 5]);
  const twice = landed(senseRun(tiles, sensing({ widerSense: 2 })));
  assert.deepEqual(revealedPlaces(twice.run), [0, 1, 2, 3, 4, 5]);
  const fewer = tilesAround({
    2: { revealed: false, stock: MOSS },
    6: { revealed: false },
  });
  const short = landed(senseRun(fewer, sensing({ widerSense: 2 })));
  assert.deepEqual(revealedPlaces(short.run), [0, 1, 2, 3, 4, 5]);
  assert.equal(short.run.tiles[6].revealed, false);
});

// Catches the price not taken from a spell that found nothing, a practice given for it, or a practice
// counted for each tile revealed.
test("„Wyczuj” takes 10 nature energy at its landing whatever it finds, and gives one practice only where it reveals", () => {
  // decision: D-25 "It is carried out where any unrevealed tile lies within those 2 steps, and one that found nothing takes the energy and gives no practice."
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const none = landed(senseRun(tilesAround({ 6: { revealed: false } })));
  assert.equal(none.run.natureEnergy, 40.5, "50 + 0.5 − 10");
  assert.equal(none.run.practice.senseSpell ?? 0, 0);
  assert.deepEqual(revealedPlaces(none.run), [0, 1, 2, 3, 4, 5]);

  const found = landed(
    senseRun(
      tilesAround({
        0: { revealed: false, stock: MOSS },
        2: { revealed: false, stock: MOSS },
      }),
      sensing({ widerSense: 1 }),
    ),
  );
  assert.equal(found.run.natureEnergy, 40.5, "50 + 0.5 − 10");
  assert.equal(found.run.practice.senseSpell, 1, "two tiles, one practice");
});

// Catches a „Wyczuj” that needs more energy than its price at its landing, or one that lands on less
// and reveals and pays all the same. Energy only comes back while an action goes on, so the game's own
// picks never leave it short at the landing, but a saved game state the load admits can (D-213).
test("„Wyczuj” lands on energy that reaches its price exactly and leaves none, and on less reveals nothing and takes nothing", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place"
  const tiles = tilesAround({ 1: { revealed: false, stock: MOSS } });
  const exact = landed({ ...senseRun(tiles), natureEnergy: 9.5 });
  assert.equal(exact.run.natureEnergy, 0, "9.5 + 0.5 − 10");
  assert.deepEqual(revealedAt(exact.events), [{ q: 1, r: 0 }]);

  const short = landed({ ...senseRun(tiles), natureEnergy: 9 });
  assert.equal(short.run.natureEnergy, 9.5, "9 + 0.5, nothing taken");
  assert.deepEqual(revealedAt(short.events), []);
  assert.equal(short.run.tiles[1].revealed, false);
  assert.equal(short.run.practice.senseSpell ?? 0, 0);
});

// Catches the items of a tile „Wyczuj” revealed not entering the Understanding, or entering where it
// revealed none.
test("the moss and the other items lying on the tile „Wyczuj” revealed enter the Understanding in the minute of its landing", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura poniżej”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży mniej niż” and „Zapas poniżej” and the items lying on the tile it reveals, each tile revealed later adding the items lying on it, moss, fibre and stone included"
  const understanding = completeUnderstanding({
    actions: ["explore", "wander", "walkTo", "gather", "patrol", "sense"],
    conditions: ["always", "temperatureBelow", "hereBelow", "itemBelow"],
    items: ["stick"],
    trees: ["exploration", "smallItemGathering", "senseSpell"],
  });
  const sent = (tiles) => {
    const ready = createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
    const state = send(
      { ...ready.state, understanding },
      { mapId: "forest", characterId: 1 },
      1760000000000,
    ).state;
    return { ...state, run: { ...state.run, ...senseRun(tiles) } };
  };
  const revealing = advanceMinutes(
    sent(
      tilesAround({
        1: { revealed: false, stock: { moss: 2, stone: 3, stick: 1 } },
      }),
    ),
    1,
  );
  assert.deepEqual(revealing.state.understanding.items, [
    "stick",
    "moss",
    "stone",
  ]);
  const nothing = advanceMinutes(
    sent(tilesAround({ 1: { revealed: false, stock: { stone: 3 } } })),
    1,
  );
  assert.deepEqual(nothing.state.understanding.items, ["stick"]);
});

/** A piece of the club with the numbers and the wear given: written out, so a piece is told from another. */
const club = (damage, blows, wear) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});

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

/** The skills with `ranks` of „Głębsza odnowa”: 35 practice give the 3 points of the tree of „Odnów”. */
const deeper = (ranks) => ({
  renewSpell: { practice: 35, ranks: { deeperRenew: ranks } },
});

/**
 * A map run of Las whose character, of `skills`, holds the piece `hand` of the club in its main hand, or
 * the stick where `hand` is the stick, or nothing where `hand` is null, the pieces `packed` in its
 * backpack and the counts of blows `wear`, with 50 nature energy, casting `action` to land in the next
 * game minute.
 */
function renewRun(
  hand,
  { packed = [], skills = {}, wear = { stick: 0 }, action = RENEW_CLUB } = {},
) {
  const stick = hand === "stick";
  const empty = hand === null;
  const { run } = newMapRun(
    forest,
    1,
    IDLE,
    { mapId: "forest", characterId: 1 },
    {
      skills,
      backpack: { ...NO_ITEMS, club: packed.length },
      gear: {
        ...EMPTY_GEAR,
        mainHand: empty ? null : stick ? "stick" : "club",
      },
      wear,
      backpackPieces: packed,
      gearPieces: { ...NO_GEAR_PIECES, mainHand: stick || empty ? null : hand },
    },
  );
  const ready = { ...run, natureEnergy: 50 };
  return { ...ready, current: ending(ready, action) };
}

// Catches another number of blows given back, a rank of „Głębsza odnowa” not counted, a wear below 0,
// the club of the backpack renewed in place of the one in the hand, or a number of the piece changed.
test("„Odnów — Tłuk” takes 4 blows off the wear of the club in the hand, 6 with a rank of „Głębsza odnowa”, never below 0, and the club of the backpack stays as it was", () => {
  // decision: D-145 "The spell „Odnów — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife, works outside combat on the piece in the main hand and gives back 4 blows of its wear."
  // decision: D-451 "„Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest."
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order:"
  const packed = [club(10, 18, 9)];
  const after = (hand, skills) =>
    landed(renewRun(hand, { packed, skills })).run.character;
  const plain = after(club(13, 22, 7));
  assert.deepEqual(plain.gearPieces.mainHand, club(13, 22, 3));
  assert.deepEqual(plain.backpackPieces, [club(10, 18, 9)]);
  assert.deepEqual(plain.wear, { stick: 0 });
  assert.equal(plain.gear.mainHand, "club");
  assert.deepEqual(
    after(club(13, 22, 7), deeper(1)).gearPieces.mainHand,
    club(13, 22, 1),
  );
  assert.deepEqual(after(club(13, 22, 3)).gearPieces.mainHand, club(13, 22, 0));
});

// Catches the price not taken at the landing, taken twice, or a practice not given for a renewal.
test("„Odnów — Tłuk” takes 15 nature energy at its landing and gives one practice", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”."
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const { run } = landed(renewRun(club(12, 20, 5)));
  assert.equal(run.natureEnergy, 35.5, "50 + 0.5 − 15");
  assert.equal(run.practice.renewSpell, 1);
});

// Catches a stick renewed by the spell through the count of its kind, which only a target of the mark of
// repair may be.
test("„Odnów — Patyk” landing with a worn stick in the hand renews nothing and takes nothing", () => {
  // decision: D-145 "The spell „Odnów — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife, works outside combat on the piece in the main hand and gives back 4 blows of its wear."
  const { run } = landed(
    renewRun("stick", { wear: { stick: 6 }, action: RENEW_STICK }),
  );
  assert.deepEqual(run.character.wear, { stick: 6 });
  assert.equal(run.natureEnergy, 50.5, "50 + 0.5, nothing paid");
  assert.equal(run.practice.renewSpell ?? 0, 0);
});

// Catches a renewal that takes hold on a club that has lost no blow, paying for it and practising.
test("„Odnów — Tłuk” landing with a club in the hand that has lost no blow takes no energy and gives no practice", () => {
  // decision: D-145 "It is not carried out with no such piece in the main hand or with a piece that has lost no blow, and it waits for no number of lost blows."
  const { run } = landed(renewRun(club(12, 20, 0)));
  assert.deepEqual(run.character.gearPieces.mainHand, club(12, 20, 0));
  assert.equal(run.natureEnergy, 50.5, "50 + 0.5, nothing paid");
  assert.equal(run.practice.renewSpell ?? 0, 0);
});

// Catches a renewal that takes hold with nothing in the main hand, paying for it or practising, taking
// the worn club of the backpack into the hand or renewing it there.
test("„Odnów — Tłuk” landing with an empty hand takes no energy, gives no practice and leaves the club of the backpack as it was", () => {
  // decision: D-145 "It is not carried out with no such piece in the main hand or with a piece that has lost no blow, and it waits for no number of lost blows."
  // decision: D-451 "„Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest."
  const packed = [club(10, 18, 9)];
  const before = renewRun(null, { packed });
  const { run } = landed(before);
  assert.equal(run.natureEnergy, 50.5, "50 + 0.5, nothing paid");
  assert.equal(run.practice.renewSpell ?? 0, 0);
  assert.equal(run.character.gear.mainHand, null);
  assert.equal(run.character.gearPieces.mainHand, null);
  assert.deepEqual(run.character.backpackPieces, [club(10, 18, 9)]);
  assert.deepEqual(run.character.backpack, before.character.backpack);
  assert.deepEqual(run.character.wear, { stick: 0 });
});

// Catches a renewal that takes hold on another item in the hand, the worn stick or its count of blows,
// paying for it or practising, or one that reaches for the worn club of the backpack past the stick.
test("„Odnów — Tłuk” landing with another item in the hand takes no energy, gives no practice and changes no count nor piece", () => {
  // decision: D-145 "It is not carried out with no such piece in the main hand or with a piece that has lost no blow, and it waits for no number of lost blows."
  // decision: D-451 "„Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest."
  const packed = [club(10, 18, 9)];
  const before = renewRun("stick", { packed, wear: { stick: 6 } });
  const { run } = landed(before);
  assert.equal(run.natureEnergy, 50.5, "50 + 0.5, nothing paid");
  assert.equal(run.practice.renewSpell ?? 0, 0);
  assert.equal(run.character.gear.mainHand, "stick");
  assert.equal(run.character.gearPieces.mainHand, null);
  assert.deepEqual(run.character.wear, { stick: 6 });
  assert.deepEqual(run.character.backpackPieces, [club(10, 18, 9)]);
  assert.deepEqual(run.character.backpack, before.character.backpack);
});

// Catches a threshold of lost blows (a club worn by 1 blow refused), or a renewal that stops short of the
// blows it gives while the club has lost many.
test("„Odnów — Tłuk” landing with a club worn by 1 blow or by 12 is carried out, paying 15 energy and giving one practice", () => {
  // decision: D-145 "It is not carried out with no such piece in the main hand or with a piece that has lost no blow, and it waits for no number of lost blows."
  const byOne = landed(renewRun(club(12, 20, 1))).run;
  assert.deepEqual(byOne.character.gearPieces.mainHand, club(12, 20, 0));
  assert.equal(byOne.natureEnergy, 35.5, "50 + 0.5 − 15");
  assert.equal(byOne.practice.renewSpell, 1);
  const byTwelve = landed(renewRun(club(12, 20, 12))).run;
  assert.deepEqual(byTwelve.character.gearPieces.mainHand, club(12, 20, 8));
  assert.equal(byTwelve.natureEnergy, 35.5, "50 + 0.5 − 15");
  assert.equal(byTwelve.practice.renewSpell, 1);
});
