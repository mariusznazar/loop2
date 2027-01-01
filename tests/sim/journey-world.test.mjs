import assert from "node:assert/strict";
import { test } from "node:test";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  journeyWorldMinute,
  newJourneyWorld,
  readJourneyWorld,
  revealedTile,
  revealJourneyTile,
  saveJourneyWorld,
  takeJourneyPieces,
} from "../../dist/browser/sim/journey-world.js";

const CAMP = { q: 0, r: 0 };

// The resources of each land, written out by hand.
const RESOURCES = {
  forest: ["stick", "berry", "moss", "fiber", "mushroom", "herb"],
  wasteland: ["berry"],
  deadZone: ["stick", "berry", "moss", "fiber"],
};

/** A tile near the first axis of this land that holds every one of the resources. */
function placeWith(seed, ids, land = "forest") {
  for (let q = 1; q < 400; q += 1) {
    for (let r = -3; r <= 3; r += 1) {
      const at = { q, r };
      const tile = journeyTile(seed, at);
      if (
        tile.land === land &&
        ids.every((id) => tile.resources.some((each) => each.id === id))
      )
        return at;
    }
  }
  throw new Error(`no tile of ${land} with ${ids.join()}`);
}

const made = (seed, at, id) =>
  journeyTile(seed, at).resources.find((each) => each.id === id);
const stockOf = (world, at, id) =>
  revealedTile(world, at).resources.find((each) => each.id === id).stock;

/** The world after every minute from `from` to `to`, both included. */
function minutes(world, from, to) {
  for (let minute = from; minute <= to; minute += 1)
    world = journeyWorldMinute(world, minute);
  return world;
}

test("the camp tile is revealed from the start and no other", () => {
  const world = newJourneyWorld(11);
  assert.deepEqual(revealedTile(world, CAMP), journeyTile(11, CAMP));
  assert.equal(revealedTile(world, { q: 1, r: 0 }), undefined);
});

test("revealing a tile shows what the seed draws there", () => {
  const at = { q: 5, r: -2 };
  const before = newJourneyWorld(11);
  const world = revealJourneyTile(before, at);
  assert.deepEqual(revealedTile(world, at), journeyTile(11, at));
  assert.equal(revealedTile(before, at), undefined);
  assert.deepEqual(revealJourneyTile(world, at), world);
});

test("pieces are taken from a revealed tile, at most those that are there", () => {
  const at = placeWith(11, ["stick"]);
  const { stock } = made(11, at, "stick");
  const unrevealed = newJourneyWorld(11);
  assert.equal(takeJourneyPieces(unrevealed, at, "stick", 1).taken, 0);

  const world = revealJourneyTile(unrevealed, at);
  const one = takeJourneyPieces(world, at, "stick", 1);
  assert.equal(one.taken, 1);
  assert.equal(stockOf(one.world, at, "stick"), stock - 1);
  assert.equal(stockOf(world, at, "stick"), stock);

  const rest = takeJourneyPieces(one.world, at, "stick", stock + 5);
  assert.equal(rest.taken, stock - 1);
  assert.equal(stockOf(rest.world, at, "stick"), 0);
  assert.equal(takeJourneyPieces(rest.world, at, "stick", 1).taken, 0);
  assert.equal(takeJourneyPieces(world, CAMP, "stick", 1).taken, 0);
});

test("taking a resource counts its own stock, not the stock of one before it", () => {
  const at = placeWith(11, ["stick", "moss"]);
  // Moss comes in sixes, sticks before it in at least eight.
  const world = revealJourneyTile(newJourneyWorld(11), at);
  const sticks = stockOf(world, at, "stick");
  assert.ok(sticks > 6, "precondition: more sticks than moss");
  const taken = takeJourneyPieces(world, at, "moss", 99);
  assert.equal(taken.taken, 6);
  assert.equal(stockOf(taken.world, at, "moss"), 0);
  assert.equal(stockOf(taken.world, at, "stick"), sticks);
});

test("a piece renews in each minute that is a whole multiple of the time of its tile", () => {
  const at = placeWith(11, ["stick"]);
  const { stock, renewMinutes } = made(11, at, "stick");
  let world = revealJourneyTile(newJourneyWorld(11), at);
  // Taken just before a multiple: the first piece does not wait its whole time.
  world = minutes(world, 1, renewMinutes - 1);
  world = takeJourneyPieces(world, at, "stick", 2).world;
  world = journeyWorldMinute(world, renewMinutes);
  assert.equal(stockOf(world, at, "stick"), stock - 1);
  world = minutes(world, renewMinutes + 1, 2 * renewMinutes - 1);
  assert.equal(stockOf(world, at, "stick"), stock - 1);
  world = journeyWorldMinute(world, 2 * renewMinutes);
  assert.equal(stockOf(world, at, "stick"), stock);
  world = minutes(world, 2 * renewMinutes + 1, 4 * renewMinutes);
  assert.equal(stockOf(world, at, "stick"), stock);
});

test("every resource of every land renews up to the stock it was made with", () => {
  // decision: D-1164 "A game map of a land keeps within the bounds of the land in the numbers it gives alone, so a resource that does not renew on a map is allowed there, while on a journey every resource renews."
  for (const [land, ids] of Object.entries(RESOURCES)) {
    for (const id of ids) {
      const at = placeWith(11, [id], land);
      const { stock, renewMinutes } = made(11, at, id);
      const whole = revealJourneyTile(newJourneyWorld(11), at);
      const empty = takeJourneyPieces(whole, at, id, stock).world;
      const renewed = minutes(empty, 1, stock * renewMinutes);
      assert.equal(stockOf(renewed, at, id), stock, `${land} ${id}`);
    }
  }
});

test("the saved form holds the seed, the revealed tiles and what is missing alone", () => {
  // decision: D-1168 "The saved form of a journey's world holds its seed, its revealed tiles and the state of those alone from which something is missing, and the rest is made again from the seed."
  const at = placeWith(11, ["stick", "berry"]);
  const other = { q: -4, r: 2 };
  let world = revealJourneyTile(newJourneyWorld(11), at);
  world = revealJourneyTile(world, other);
  assert.deepEqual(saveJourneyWorld(world), {
    seed: 11,
    revealed: [0, 0, at.q, at.r, -4 - at.q, 2 - at.r],
    missing: [],
  });
  // Nothing taken, of a resource that lies there or of one that does not, gives a tile no state.
  for (const [where, count] of [
    [at, 0],
    [CAMP, 1],
  ]) {
    const none = takeJourneyPieces(world, where, "berry", count).world;
    assert.deepEqual(saveJourneyWorld(none).missing, []);
  }

  world = takeJourneyPieces(world, at, "berry", 2).world;
  const pieces = journeyTile(11, at).resources.map(({ id }) =>
    id === "berry" ? 2 : 0,
  );
  assert.deepEqual(saveJourneyWorld(world).missing, [[at.q, at.r, ...pieces]]);

  const renewed = minutes(world, 1, 2 * made(11, at, "berry").renewMinutes);
  assert.deepEqual(saveJourneyWorld(renewed).missing, []);
});

test("a world written as JSON and read back is the same and renews on alike", () => {
  // decision: D-1168 "The saved form of a journey's world holds its seed, its revealed tiles and the state of those alone from which something is missing, and the rest is made again from the seed."
  const at = placeWith(11, ["stick", "berry"]);
  let world = revealJourneyTile(newJourneyWorld(11), at);
  world = takeJourneyPieces(world, at, "stick", 3).world;
  world = takeJourneyPieces(world, at, "berry", 8).world;
  world = minutes(world, 1, 47);
  let read = readJourneyWorld(
    JSON.parse(JSON.stringify(saveJourneyWorld(world))),
  );
  assert.deepEqual(read, world);
  for (let minute = 48; minute <= 500; minute += 1) {
    world = journeyWorldMinute(world, minute);
    read = journeyWorldMinute(read, minute);
    assert.deepEqual(revealedTile(read, at), revealedTile(world, at));
  }
  assert.deepEqual(revealedTile(read, at), journeyTile(11, at));
});
