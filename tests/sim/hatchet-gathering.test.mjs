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
import {
  advanceMinutes,
  createCharacter,
  end,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { finishGathering } from "../../dist/browser/sim/gathering.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { drawPiece, pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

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
  // decision: D-387 "„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23)"
  assert.equal(pickedMinutes(gatheringRun()), 10, "with no toporek");
  assert.equal(
    pickedMinutes(runWithPocket(hatchet(4))),
    6,
    "with a toporek of 4 minutes",
  );
});

test("a gathering shortened by a toporek lasts the minutes of that toporek less, and never under one game minute", () => {
  // decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute."
  const character = runWithPocket(hatchet(4)).character;
  assert.equal(actionMinutes(10, "gather", {}, stick, character), 6);
  assert.equal(
    actionMinutes(
      10,
      "gather",
      {},
      stick,
      withPiece(character, "pocket1", hatchet(9)),
    ),
    1,
    "9 minutes of shortening leave the floor of one minute",
  );
  assert.equal(
    actionMinutes(
      10,
      "gather",
      {},
      stick,
      withPiece(character, "pocket1", hatchet(12)),
    ),
    1,
    "12 minutes of shortening leave the floor of one minute",
  );
});

test("the lowest end of the toporek's interval of minutes at the first level is at least 1 minute", () => {
  // decision: D-387 "Every hatchet shortens it by at least one game minute: the interval from which a maker of the first level (D-472) draws the minutes of a hatchet, around a preliminary centre of 4 minutes, reaches no lower than 1 minute, and a tuning of the numbers of the hatchet keeps it so."
  let lowest = Infinity;
  let state = 1;
  for (let draw = 0; draw < 400; draw += 1) {
    const drawn = drawPiece(HATCHET, null, state);
    state = drawn.state;
    lowest = Math.min(lowest, drawn.piece.numbers.shortening);
  }
  assert.equal(
    lowest,
    2,
    "the centre 4 less half of the width 4, at the first level",
  );
  assert.ok(
    lowest >= 1,
    "no toporek of the first level shortens less than a minute",
  );
});

test("the minutes of a patrol and of a gathering of another resource stay as they are with a toporek", () => {
  // decision: D-387 "„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23), while its chance, the pieces it brings and the effects of „Wprawne oko” and „Pełna garść” stay as they are, as do „Obchód — Patyk” and the gathering of other resources."
  const character = runWithPocket(hatchet(4)).character;
  assert.equal(actionMinutes(40, "patrol", {}, stick, character), 40);
  assert.equal(actionMinutes(10, "gather", {}, moss, character), 10);
  assert.equal(actionMinutes(10, "gather", {}, berry, character), 10);
});

test("the first pocket holding a toporek serves, in the order of the pockets", () => {
  // decision: D-23 "Of several hatchets in the pockets of the belt, „Zbierz — Patyk” takes instead the one of the first pocket that holds one, in the order in which „Załóż — {rzecz}” fills the pockets (D-458), also where a newer hatchet went into a pocket before that of an older one, and the others wait as spares, the next in that order serving with no rule of the program once it breaks."
  const base = gatheringRun().character;
  const both = {
    ...base,
    gear: { ...base.gear, pocket1: HATCHET, pocket2: HATCHET },
    gearPieces: {
      ...base.gearPieces,
      pocket1: hatchet(2),
      pocket2: hatchet(6),
    },
  };
  assert.equal(
    actionMinutes(10, "gather", {}, stick, both),
    8,
    "pocket 1 serves",
  );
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

// Catches a search of the pockets that stops before the last one, so that a toporek of the third pocket,
// where „Załóż — Toporek” puts it past two taken pockets, neither shortens a gathering nor wears.
test("a toporek in the third pocket alone shortens a gathering of sticks and takes its use, whether the two pockets before it hold bandages or nothing", () => {
  // decision: D-387 "„Zbierz — Patyk” with a hatchet in a pocket of the belt lasts shorter by the minutes of that hatchet (D-23)"
  // decision: D-145 "Each finished „Zbierz — Patyk” with a hatchet in a pocket of the belt, a hit or a miss (D-66), takes one use from the hatchet it takes (D-23)."
  for (const [name, before] of [
    ["bandages", "bandage"],
    ["nothing", null],
  ]) {
    const empty = gatheringRun();
    const character = withPiece(
      {
        ...empty.character,
        gear: { ...empty.character.gear, pocket1: before, pocket2: before },
      },
      "pocket3",
      hatchet(4),
    );
    const run = { ...empty, character };
    assert.equal(pickedMinutes(run), 6, `${name} before it: the minutes`);
    const end = finishGathering(endingState(run), stick, false, {});
    assert.equal(end.character.gearPieces.pocket3.wear, 1, `${name}: the use`);
  }
});

/** The map run one game minute after a gathering of sticks of `run` ends in that minute. */
function afterGathering(run) {
  const ending = {
    ...run,
    current: {
      activity: ruleActivity(gather(stick)),
      startMinute: run.minute - 6,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(ending, forest, IDLE).run;
}

// The gathering's one draw from the state 1 lies below the chance 0.7, a hit, and from the state 2
// above it, a miss; the piece moved or not moved into the backpack shows which one was drawn.
// Catches a practice added for a toporek that only wore, since a gathering with a toporek changes the
// character whether or not a stick reaches the backpack.
test("a gathering of sticks with a toporek adds one practice where a stick reaches the backpack, and none where it misses or no stick lies on the tile", () => {
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  // decision: D-145 "Each finished „Zbierz — Patyk” with a hatchet in a pocket of the belt, a hit or a miss (D-66), takes one use from the hatchet it takes (D-23)."
  for (const [name, stock, gatherRandom, sticks, practice] of [
    ["a hit", 12, 1, 1, { smallItemGathering: 1 }],
    ["a miss", 12, 2, 0, {}],
    ["no stick on the tile", 0, 1, 0, {}],
  ]) {
    const run = { ...runWithPocket(hatchet(4), stock), gatherRandom };
    const after = afterGathering(run);
    assert.equal(after.character.backpack[stick], sticks, `${name}: sticks`);
    assert.equal(after.character.gearPieces.pocket1.wear, 1, `${name}: a use`);
    assert.deepEqual(after.practice, practice, `${name}: practice`);
  }
});

test("a finished gathering with a toporek in a pocket takes one use from its piece, though no stick lies on the tile", () => {
  // decision: D-145 "Each finished „Zbierz — Patyk” with a hatchet in a pocket of the belt, a hit or a miss (D-66), takes one use from the hatchet it takes (D-23)."
  const run = runWithPocket(hatchet(4, 30, 0), 0);
  const end = finishGathering(endingState(run), stick, false, {});
  assert.equal(end.character.gearPieces.pocket1.wear, 1);
  assert.equal(end.character.gear.pocket1, HATCHET);
  assert.equal(end.broken, null);
  assert.deepEqual(end.character.backpack, run.character.backpack);
});

test("the piece whose wear reaches its uses breaks and leaves its pocket, and the end names the item", () => {
  // decision: D-145 "The uses a hatchet has borne are a number of the piece (D-471) and last from map run to map run, and a hatchet whose borne uses reach the uses it withstands breaks and leaves its pocket."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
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
  // decision: D-457 "„Zbierz — Patyk” takes no hatchet from the backpack: with no hatchet in a pocket it gathers as it does with no hatchet at all"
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
  assert.equal(
    end.character.backpack[HATCHET],
    1,
    "the spare stays in the backpack",
  );
  assert.deepEqual(end.character.gearPieces, withSpare.character.gearPieces);
  assert.ok(ITEMS[HATCHET].tool, "precondition: the toporek is a tool");
});

// The wear of a toporek lasts from map run to map run with the piece: a gathering that wears it in a map
// run leaves it worn in the character's gear after the run ends, and a piece that broke is gone from it,
// through the game's own functions, for a manual map run and for a map run of an earning loop (D-145,
// D-183, D-460). The team's character carries the toporek into the map run; the map run's gathering
// wears it; the game's end, restart and next send, and the merge of the loop, give the character back.
const T0 = 1_760_000_000_000;
const MIN = 60_000;
const ALA = 1;
const FOREST = { mapId, characterId: ALA };
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
const NO_SLOTS = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
};

/** A new game with Ala (1) and the empty program, Skraj lasu and Las solved. */
function game() {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  state = createCharacter(state, "Ala").state;
  return { ...state, solvedMaps: ["forestEdge", "forest"] };
}

const ala = (state) =>
  state.team.characters.find((listed) => listed.id === ALA);

/** `state` with a toporek of `wear` uses in the first pocket of Ala, carried by her from the team. */
function withHatchet(state, wear) {
  const character = ala(state);
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((listed) =>
        listed.id === ALA
          ? {
              ...listed,
              gear: { ...character.gear, pocket1: HATCHET },
              gearPieces: {
                ...NO_SLOTS,
                pocket1: { ...pieceOfKind(HATCHET), wear },
              },
            }
          : listed,
      ),
    },
  };
}

/** A map run one game minute from its end with a gathering of sticks ending in that minute, healthy. */
const gatheringNext = (run) => ({
  ...run,
  body: { ...HEALTHY },
  streak: 479,
  current: {
    activity: ruleActivity(gather(stick)),
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

// Catches a gathering whose wear stays in the map run and never reaches the character, and a „Zakończ”,
// „Restart” or next send that takes the toporek out of the gear or sets its wear back.
test("a toporek worn by a gathering of a manual map run stands worn in the gear after the completion, „Zakończ” and „Restart”, and in the next map run", () => {
  // decision: D-145 "The uses a hatchet has borne are a number of the piece (D-471) and last from map run to map run, and a hatchet whose borne uses reach the uses it withstands breaks and leaves its pocket."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const sent = send(withHatchet(game(), 3), FOREST, T0).state;
  assert.equal(
    sent.run.character.gearPieces.pocket1.wear,
    3,
    "precondition: the map run starts with the piece worn 3",
  );
  const after = advanceMinutes(
    { ...sent, run: gatheringNext(sent.run) },
    1,
  ).state;
  assert.ok(after.run.completion, "precondition: the map run completed");
  assert.equal(
    ala(after).gearPieces.pocket1.wear,
    4,
    "the gathering wore the piece by one use",
  );
  assert.equal(ala(after).gear.pocket1, HATCHET);
  const ended = end(after).state;
  assert.equal(ala(ended).gearPieces.pocket1.wear, 4, "Zakończ");
  const next = send(ended, FOREST, T0 + MIN).state;
  assert.equal(
    next.run.character.gearPieces.pocket1.wear,
    4,
    "the next map run",
  );
  const restarted = restart(after).state;
  assert.equal(ala(restarted).gearPieces.pocket1.wear, 4, "Restart");
});

test("a toporek that broke in a gathering of a manual map run is gone from the gear after the end, and from the next map run", () => {
  // decision: D-145 "The uses a hatchet has borne are a number of the piece (D-471) and last from map run to map run, and a hatchet whose borne uses reach the uses it withstands breaks and leaves its pocket."
  const sent = send(withHatchet(game(), 29), FOREST, T0).state;
  const after = advanceMinutes(
    { ...sent, run: gatheringNext(sent.run) },
    1,
  ).state;
  assert.ok(after.run.completion, "precondition: the map run completed");
  assert.equal(ala(after).gear.pocket1, null, "the completion");
  assert.equal(ala(after).gearPieces.pocket1, null);
  const ended = end(after).state;
  assert.equal(ala(ended).gear.pocket1, null, "Zakończ");
  const next = send(ended, FOREST, T0 + MIN).state;
  assert.equal(next.run.character.gear.pocket1, null, "the next map run");
});

/** The earning loop of Ala started at T0 from the team, its map run changed by `change`. */
function loopWith(state, change) {
  const started = startLoop(state, FOREST, T0).state;
  const loop = started.loops[ALA];
  return {
    ...started,
    loops: { ...started.loops, [ALA]: { ...loop, run: change(loop.run) } },
  };
}

/** The earning loop passed one game minute to its end, and that end taken at T0. */
function endedLoop(state) {
  const passed = advanceLoopRun(state, ALA, 1).state;
  assert.ok(
    passed.loops[ALA].run.death || passed.loops[ALA].run.completion,
    "precondition: the map run ended",
  );
  return endLoopRun(passed, ALA, T0).state;
}

test("a toporek worn by a gathering of a map run of an earning loop stands worn in the gear after the loop's merge", () => {
  // decision: D-460 "At the end of a map run of an earning loop the character's gear is merged slot by slot: a slot the player changed since that map run started keeps the player's choice, and the piece the map run left in it goes to the chest, or is lost where the chest has no room, as loot beyond the free room of the chest is; any other slot takes what the map run left."
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const loop = loopWith(withHatchet(game(), 3), gatheringNext);
  assert.equal(
    loop.loops[ALA].run.character.gearPieces.pocket1.wear,
    3,
    "precondition: the run starts with the piece worn 3",
  );
  const ended = endedLoop(loop);
  assert.equal(
    ala(ended).gearPieces.pocket1.wear,
    4,
    "the merge takes what the map run left",
  );
});

test("a toporek that broke in a gathering of a map run of an earning loop is gone from the gear after the loop's merge", () => {
  // decision: D-145 "The uses a hatchet has borne are a number of the piece (D-471) and last from map run to map run, and a hatchet whose borne uses reach the uses it withstands breaks and leaves its pocket."
  const loop = loopWith(withHatchet(game(), 29), gatheringNext);
  const ended = endedLoop(loop);
  assert.equal(ala(ended).gear.pocket1, null, "the merge");
  assert.equal(ala(ended).gearPieces.pocket1, null);
});
