// The toporek in the gathering of sticks: how many minutes a „Zbierz — Patyk” lasts with a hatchet in a
// pocket of the belt, which hatchet it takes, how its wear grows and when it breaks, the event of its
// break, and the lowest end of the interval its minutes are drawn from. The numbers are written out
// here by hand: the toporek's centre is 4 minutes of shortening and 30 uses, and its draw is a width
// of 4 for the minutes, so at the first level the minutes lie from 2 to 6. A gathering lasts 10 game
// minutes; the floor is one game minute (D-374). The expectations come from D-387 (rows 1 and 16),
// D-374, D-23, D-145, D-457 and D-451 in foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { finishGathering } from "../../dist/browser/sim/gathering.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { drawPiece } from "../../dist/browser/sim/pieces.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
// The first character a new game creates takes the id 1.
const characterId = 1;
const [stick, berry, moss] = forest.resources.map((resource) => resource.id);
const HATCHET = "stoneHatchet";
const ALWAYS = { kind: "always" };
const gather = (resource) => ({ kind: "gather", resource });
const rule = (condition, action) => ({ condition, action });
const GATHER_STICK = programFromRules(rule(ALWAYS, gather(stick)));
const IDLE = programFromRules();

/** A piece of the toporek with the given shortening, uses and wear. */
function hatchet(shortening, uses = 30, wear = 0) {
  return { kind: HATCHET, numbers: { shortening, uses }, wear };
}

/** The character with `piece` put in `slot`, the toporek named by its gear. */
function withPiece(character, slot, piece) {
  return {
    ...character,
    gear: { ...character.gear, [slot]: HATCHET },
    gearPieces: { ...character.gearPieces, [slot]: piece },
  };
}

/** The run of Las at minute 3, its character's tile revealed and holding `stock` sticks. */
function gatheringRun(stock = 12) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId });
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at)
        ? { ...tile, revealed: true, stock: { [stick]: stock } }
        : tile,
    ),
  };
}

/** The run of `gatheringRun` with `piece` in the first pocket of the character. */
function runWithPocket(piece, stock = 12) {
  const run = gatheringRun(stock);
  return { ...run, character: withPiece(run.character, "pocket1", piece) };
}

/** The state `finishGathering` takes from a run. */
function endingState(run) {
  return {
    tiles: run.tiles,
    character: run.character,
    gatherRandom: run.gatherRandom,
  };
}

/** The minutes a gathering of sticks lasts, as the game picks it from the run. */
function pickedMinutes(run) {
  const picked = pickActivity(run, GATHER_STICK).run;
  assert.equal(picked.current.activity.action.kind, "gather");
  return picked.current.endMinute - picked.current.startMinute;
}

test("a gathering of sticks lasts 6 minutes with a toporek of 4 minutes in a pocket, and 10 with none", () => {
  assert.equal(pickedMinutes(gatheringRun()), 10, "with no toporek");
  assert.equal(
    pickedMinutes(runWithPocket(hatchet(4))),
    6,
    "with a toporek of 4 minutes",
  );
});

test("a gathering shortened by a toporek lasts the minutes of that toporek less, and never under one game minute", () => {
  const character = runWithPocket(hatchet(4)).character;
  assert.equal(actionMinutes(10, "gather", {}, stick, character), 6);
  assert.equal(
    actionMinutes(10, "gather", {}, stick, withPiece(character, "pocket1", hatchet(9))),
    1,
    "9 minutes of shortening leave the floor of one minute",
  );
  assert.equal(
    actionMinutes(10, "gather", {}, stick, withPiece(character, "pocket1", hatchet(12))),
    1,
    "12 minutes of shortening leave the floor of one minute",
  );
});

test("the lowest end of the toporek's interval of minutes at the first level is at least 1 minute", () => {
  let lowest = Infinity;
  let state = 1;
  for (let draw = 0; draw < 400; draw += 1) {
    const drawn = drawPiece(HATCHET, null, state);
    state = drawn.state;
    lowest = Math.min(lowest, drawn.piece.numbers.shortening);
  }
  assert.equal(lowest, 2, "the centre 4 less half of the width 4, at the first level");
  assert.ok(lowest >= 1, "no toporek of the first level shortens less than a minute");
});

test("the minutes of a patrol and of a gathering of another resource stay as they are with a toporek", () => {
  const character = runWithPocket(hatchet(4)).character;
  assert.equal(actionMinutes(40, "patrol", {}, stick, character), 40);
  assert.equal(actionMinutes(10, "gather", {}, moss, character), 10);
  assert.equal(actionMinutes(10, "gather", {}, berry, character), 10);
});

test("the first pocket holding a toporek serves, in the order of the pockets", () => {
  const base = gatheringRun().character;
  const both = {
    ...base,
    gear: { ...base.gear, pocket1: HATCHET, pocket2: HATCHET },
    gearPieces: { ...base.gearPieces, pocket1: hatchet(2), pocket2: hatchet(6) },
  };
  assert.equal(actionMinutes(10, "gather", {}, stick, both), 8, "pocket 1 serves");
  const secondOnly = {
    ...both,
    gear: { ...both.gear, pocket1: null },
    gearPieces: { ...both.gearPieces, pocket1: null },
  };
  assert.equal(
    actionMinutes(10, "gather", {}, stick, secondOnly),
    4,
    "pocket 2 serves once pocket 1 is empty",
  );
});

test("a finished gathering with a toporek in a pocket takes one use from its piece, though no stick lies on the tile", () => {
  const run = runWithPocket(hatchet(4, 30, 0), 0);
  const end = finishGathering(endingState(run), stick, false, {});
  assert.equal(end.character.gearPieces.pocket1.wear, 1);
  assert.equal(end.character.gear.pocket1, HATCHET);
  assert.equal(end.broken, null);
  assert.deepEqual(end.character.backpack, run.character.backpack);
});

test("the piece whose wear reaches its uses breaks and leaves its pocket, and the end names the item", () => {
  const worn = runWithPocket(hatchet(4, 30, 28), 0);
  const once = finishGathering(endingState(worn), stick, false, {});
  assert.equal(once.broken, null, "wear 29 of 30 holds the piece");
  assert.equal(once.character.gearPieces.pocket1.wear, 29);

  const last = runWithPocket(hatchet(4, 30, 29), 0);
  const broke = finishGathering(endingState(last), stick, false, {});
  assert.equal(broke.broken, HATCHET);
  assert.equal(broke.character.gear.pocket1, null);
  assert.equal(broke.character.gearPieces.pocket1, null);
});

test("the break of the toporek is one event after the end of the gathering, in the minute the gathering ends", () => {
  const run = runWithPocket(hatchet(4, 30, 29), 0);
  const gathering = {
    ...run,
    current: {
      activity: ruleActivity(gather(stick)),
      startMinute: run.minute - 6,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  const { events } = stepMinute(gathering, forest, IDLE);
  const finished = events.findIndex(
    (event) => event.kind === "activityFinished",
  );
  const broken = events.findIndex((event) => event.kind === "pieceBroke");
  assert.ok(finished >= 0, "the activity finishes");
  assert.ok(broken > finished, "the break comes after the end of the activity");
  assert.deepEqual(events[broken], {
    kind: "pieceBroke",
    minute: run.minute + 1,
    item: HATCHET,
  });
});

test("without a toporek in a pocket a gathering takes nothing from the backpack, though a spare lies there", () => {
  const run = gatheringRun(12);
  const withSpare = {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, [HATCHET]: 1 },
    },
  };
  const end = finishGathering(endingState(withSpare), stick, false, {});
  assert.equal(end.broken, null);
  assert.equal(end.character.backpack[HATCHET], 1, "the spare stays in the backpack");
  assert.deepEqual(end.character.gearPieces, withSpare.character.gearPieces);
  assert.ok(ITEMS[HATCHET].tool, "precondition: the toporek is a tool");
});
