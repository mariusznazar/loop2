// The actions that read and change the tiles of a journey, whose world has no list of tiles:
// „Eksploruj” with „Zwiad”, „Wyczuj”, „Przywołaj”, „Zbierz” and „Idź — ognisko”, and what is not on a
// journey: a furnace and those fed. Each stands on tiles of seed 1 written here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceJourney } from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  isRevealed,
  revealedTile,
  revealJourneyTile,
} from "../../dist/browser/sim/journey-world.js";
import { attackPossibleWithin } from "../../dist/browser/sim/attack-cooldown.js";
import { judgeProgram } from "../../dist/browser/sim/program.js";
import {
  aboutToEnter,
  always,
  atCamp,
  practised,
  setOff,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";

const SEED = 1;
const HERE = { q: 1, r: 0 };
/** The six tiles beside `HERE`, by row and then by column. */
const AROUND = [
  { q: 1, r: -1 },
  { q: 2, r: -1 },
  { q: 0, r: 0 },
  { q: 2, r: 0 },
  { q: 0, r: 1 },
  { q: 1, r: 1 },
];
const IDLE = { kind: "eat", item: "berry" };

/**
 * A journey on `HERE` whose character ends `action` in the next minute, with the ranks `ranks` of its
 * skills and the tiles `revealed`.
 */
function ending(action, { ranks = {}, revealed = [] } = {}) {
  const gone = setOff(practised(atCamp(tripProgram({}, always(IDLE)))));
  const placed = aboutToEnter(gone, SEED, HERE, HERE);
  const { character, current, world } = placed.journey;
  const skills = { ...character.skills };
  for (const [skill, held] of Object.entries(ranks))
    skills[skill] = { practice: 50, ranks: held };
  return withJourney(placed, {
    world: revealed.reduce(revealJourneyTile, world),
    character: { ...character, skills },
    natureEnergy: 100,
    current: {
      ...current,
      stepTo: null,
      activity: { kind: "rule", ruleId: 1, action },
    },
  });
}

const revealedIn = ({ state }) =>
  AROUND.filter((at) => isRevealed(state.journey.world, at));

test("precondition: berries lie on the tile and on two tiles beside it", () => {
  const berries = (at) =>
    journeyTile(SEED, at).resources.find(({ id }) => id === "berry")?.stock;
  assert.equal(berries(HERE), 8);
  assert.equal(berries({ q: 2, r: 0 }), 7);
  assert.ok(berries({ q: 1, r: 1 }) > 0);
});

test("„Eksploruj” reveals the tile of the character, with „Zwiad” those beside it too", () => {
  const alone = advanceJourney(ending({ kind: "explore" }), 1);
  assert.ok(isRevealed(alone.state.journey.world, HERE));
  // The camp's tile is revealed from the start.
  assert.deepEqual(revealedIn(alone), [{ q: 0, r: 0 }]);

  const scout = { exploration: { scout: 1 } };
  const wide = advanceJourney(ending({ kind: "explore" }, { ranks: scout }), 1);
  assert.deepEqual(revealedIn(wide), AROUND);
  assert.deepEqual(
    wide.events
      .filter(({ kind }) => kind === "tileRevealed")
      .map(({ at }) => at),
    [
      { q: 1, r: -1 },
      { q: 2, r: -1 },
      HERE,
      { q: 2, r: 0 },
      { q: 0, r: 1 },
      { q: 1, r: 1 },
    ],
  );
});

test("„Wyczuj” reveals the nearest tile with the thing, of equally near ones that of the smaller row", () => {
  // decision: D-1166 "The same order of rows and columns settles which of equally near tiles „Wyczuj” reveals and „Przywołaj” takes from, since a journey has no list of tiles."
  const cast = ending(
    { kind: "sense", resource: "berry" },
    { revealed: [HERE] },
  );
  const { state } = advanceJourney(cast, 1);
  const holding = AROUND.filter(
    (at) =>
      (at.q !== 0 || at.r !== 0) &&
      journeyTile(SEED, at).resources.some(({ id }) => id === "berry"),
  );
  assert.ok(holding.length > 1, "precondition: a tie");
  assert.ok(isRevealed(state.journey.world, holding[0]));
  assert.equal(isRevealed(state.journey.world, holding.at(-1)), false);
  assert.ok(state.journey.natureEnergy < 100);
});

test("„Przywołaj” takes a piece from the nearest revealed tile, of equally near ones from that of the smaller row and column", () => {
  // decision: D-1166 "The same order of rows and columns settles which of equally near tiles „Wyczuj” reveals and „Przywołaj” takes from, since a journey has no list of tiles."
  const [first, second] = [
    { q: 2, r: 0 },
    { q: 1, r: 1 },
  ];
  const summon = { kind: "summon", resource: "berry" };
  const ranks = { senseSpell: { summoning: 1 } };
  const stockAt = (state, at) =>
    revealedTile(state.journey.world, at).resources.find(
      ({ id }) => id === "berry",
    ).stock;
  for (const revealed of [
    [first, second],
    [second, first],
  ]) {
    const before = ending(summon, { ranks, revealed });
    const { state } = advanceJourney(before, 1);
    assert.equal(state.journey.character.backpack.berry, 1);
    assert.equal(stockAt(state, first), stockAt(before, first) - 1);
    assert.equal(stockAt(state, second), stockAt(before, second));
  }
});

test("a gathering takes from the tile, which renews in its own time", () => {
  const before = ending(
    { kind: "gather", resource: "berry" },
    { revealed: [HERE] },
  );
  // The generator of the gathering from one of whose values the draw succeeds.
  const taken = [1, 2, 3, 4, 5]
    .map((gatherRandom) =>
      advanceJourney(withJourney(before, { gatherRandom }), 1),
    )
    .map(({ state }) => state)
    .find((state) => state.journey.character.backpack.berry > 0);
  assert.ok(taken, "precondition: one draw succeeds");
  const left = ({ journey }) =>
    revealedTile(journey.world, HERE).resources.find(({ id }) => id === "berry")
      .stock;
  assert.equal(left(taken), 7);
  const { renewMinutes } = journeyTile(SEED, HERE).resources.find(
    ({ id }) => id === "berry",
  );
  assert.equal(renewMinutes, 44);
  const { minute } = taken.journey;
  assert.equal(minute, 1);
  const still = withJourney(taken, {
    character: {
      ...taken.journey.character,
      backpack: { ...taken.journey.character.backpack, berry: 0 },
    },
  });
  assert.equal(left(advanceJourney(still, 42).state), 7);
  assert.equal(left(advanceJourney(still, 43).state), 8);
});

test("„Idź — ognisko” leads to the nearest campfire of the journey, and there is no furnace and nobody to feed", () => {
  const program = tripProgram(
    {},
    always({ kind: "walkToCampfire" }),
    always({ kind: "walkToFurnace" }),
    always({ kind: "walkToWanderers" }),
  );
  const { journey } = setOff(atCamp(program));
  const rules = (campfires) =>
    judgeProgram({ ...journey, campfires }, program).rules;
  const fire = {
    at: { q: 0, r: 2 },
    minutesLeft: 9,
    emberMinutesLeft: 0,
    embersUsed: false,
  };
  assert.equal(rules([fire])[1].bar, "go");
  assert.equal(rules([])[1].bar, "blocked");
  assert.equal(rules([fire])[2].reason, "nie ma tu pieca");
  assert.equal(rules([fire])[3].bar, "blocked");

  const lit = withJourney(setOff(atCamp(program)), { campfires: [fire] });
  const { current } = advanceJourney(lit, 1).state.journey;
  assert.deepEqual(current.stepTo, { q: 0, r: 1 });
});

test("on a journey „Czas do możliwej napaści” is that of a map without attacks", () => {
  const { journey } = setOff(atCamp(tripProgram({}, always(IDLE))));
  assert.equal(attackPossibleWithin(journey, 999), false);
  const quietMap = { ...journey, mapId: "forestEdge", tiles: [] };
  delete quietMap.world;
  assert.equal(attackPossibleWithin(quietMap, 999), false);
});
