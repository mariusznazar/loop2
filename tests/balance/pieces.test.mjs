import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceMinutes, end, send } from "../../dist/browser/sim/game.js";
import { parseArgs, runCommand } from "../../balance/cli.mjs";
import {
  DEFAULT_CAP_MINUTES,
  buildGear,
  buildSkills,
  makeState,
  runOnce,
  seedRange,
  startOf,
  sweep,
} from "../../balance/engine.mjs";
import { LOOP_START_MS } from "../../balance/loop.mjs";
import { newAccount, programsOf } from "../../balance/campaign.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import best from "../../balance/players/edge-daily-best.json" with { type: "json" };
import { measureProgram, stockFor } from "../../balance/progression.mjs";
import {
  REFERENCE_PROGRAMS,
  always,
  craft,
  equip,
  forestBest,
  itemBelow,
  program,
  ravineClub,
} from "../sim/reference-programs.mjs";

// The items kept piece by piece in the instrument (D-469, D-427, invariant instrument-game-agreement):
// a chest or a gear the flags name by the kind alone starts with pieces of the kind's numbers and no
// wear, and the stock the mode progression brings out by manual runs goes into the measured state with
// the pieces those runs made. The numbers 12 and 20 are the club's, the damage and the blows of its kind.

const KIND_CLUB = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };

/** A program that takes the clubs given and does nothing else, so a run of it stands where the start left it. */
function takingClubs(count) {
  return program({
    take: [["club", count]],
    groups: [{ name: "Tłuk", rules: [[always, equip("club")]] }],
  });
}

test("a chest named by the kind alone holds that many pieces of the kind's numbers with no wear, and a counted item no piece", () => {
  const { team } = makeState({ chest: { club: 2, stick: 3 } });
  assert.deepEqual(team.chest.pieces, { club: 2, stick: 3 });
  assert.deepEqual(team.chestPieces, [KIND_CLUB, KIND_CLUB]);
  assert.deepEqual(makeState({ chest: { stick: 3 } }).team.chestPieces, []);
  assert.deepEqual(makeState({}).team.chestPieces, []);
});

test("the pieces a chest is given are kept as they are, worn ones included, and pieces that part from the counts are refused", () => {
  const worn = { kind: "club", numbers: { damage: 14, blows: 23 }, wear: 5 };
  const made = { kind: "club", numbers: { damage: 10, blows: 17 }, wear: 0 };
  const state = makeState({
    chest: { club: 2 },
    chestPieces: [worn, made],
  });
  assert.deepEqual(state.team.chestPieces, [worn, made]);
  assert.notEqual(state.team.chestPieces[0], worn, "the pieces are copies");
  assert.throws(
    () => makeState({ chest: { club: 2 }, chestPieces: [worn] }),
    /club/,
  );
  assert.throws(
    () => makeState({ chest: { stick: 2 }, chestPieces: [worn] }),
    /club/,
  );
});

test("a gear named by the kind alone holds the piece of the kind's numbers with no wear in the slot, and a map run starts with it", () => {
  const state = makeState({ gear: buildGear({ mainHand: "club" }) });
  const [character] = state.team.characters;
  assert.equal(character.gear.mainHand, "club");
  assert.deepEqual(character.gearPieces.mainHand, KIND_CLUB);
  assert.equal(character.gearPieces.head, null);
  const { run } = startOf(state, "forest", 1, buildSkills());
  assert.equal(run.character.gear.mainHand, "club");
  assert.deepEqual(run.character.gearPieces.mainHand, KIND_CLUB);
  const counted = makeState({ gear: buildGear({ mainHand: "stick" }) });
  assert.equal(counted.team.characters[0].gearPieces.mainHand, null);
});

test("a take list naming the club takes the first pieces of the chest into the backpack with their numbers and wear, in their order", () => {
  const worn = { kind: "club", numbers: { damage: 14, blows: 23 }, wear: 5 };
  const made = { kind: "club", numbers: { damage: 10, blows: 17 }, wear: 0 };
  const left = { kind: "club", numbers: { damage: 11, blows: 19 }, wear: 2 };
  const state = makeState({
    program: takingClubs(2),
    chest: { club: 3 },
    chestPieces: [worn, made, left],
  });
  const { run, equipment } = startOf(state, "forest", 1, buildSkills());
  assert.deepEqual(equipment.backpack.club, 2);
  assert.deepEqual(equipment.chestPieces, [left]);
  assert.deepEqual(equipment.backpackPieces, [worn, made]);
  // The first activity of the run is the main hand taking the first piece, which then stands in it.
  const result = runOnce({
    mapId: "forest",
    program: takingClubs(2),
    seed: 1,
    chest: { club: 3 },
    chestPieces: [worn, made, left],
    capMinutes: 3,
  });
  assert.deepEqual(result.takenPieces, [worn, made]);
  assert.deepEqual(run.character.backpackPieces, [worn, made]);
});

test("a club in the main hand is struck with as a piece: it wears by the blows struck and its numbers stay", () => {
  const gear = buildGear({ mainHand: "club" });
  const seeds = seedRange(1, 12);
  const { results } = sweep({
    mapId: "forestRavine",
    program: ravineClub,
    seeds,
    gear,
    chest: { club: 2, stick: 8, berry: 5 },
  });
  const struck = results.filter(
    (result) =>
      result.gearPieces.mainHand === null ||
      result.gearPieces.mainHand.wear > 0,
  );
  assert.ok(struck.length > 0, "some run struck with the club it started with");
  for (const result of results) {
    const held = result.gearPieces.mainHand;
    if (held !== null && held.wear === 0) continue;
    if (held !== null) assert.deepEqual(held.numbers, KIND_CLUB.numbers);
    else
      assert.equal(result.gear.mainHand, null, "a broken club leaves the hand");
  }
});

test("the flags --chest and --gear name a club by its kind, and the commands run with its piece", async () => {
  const flags = ["--map", "forestRavine", "--program", "ravineClub"];
  assert.deepEqual(
    parseArgs(["sweep", ...flags, "--chest", "club=2"]).options.chest,
    { club: 2 },
  );
  const gear = buildGear({ mainHand: "club" });
  const direct = JSON.parse(
    JSON.stringify(
      sweep({
        mapId: "forestRavine",
        program: ravineClub,
        seeds: seedRange(1, 6),
        gear,
        chest: { club: 2 },
      }).summary,
    ),
  );
  const { options } = parseArgs([
    "sweep",
    ...flags,
    "--seeds",
    "1-6",
    "--gear",
    "mainHand=club",
    "--chest",
    "club=2",
  ]);
  assert.deepEqual(
    JSON.parse((await runCommand("sweep", options)).printed).summary,
    direct,
  );
});

test("a player's gear that names the club puts its piece of the kind's numbers on the account's character by the game's own act, and leaves the chest with no piece", () => {
  const player = { ...best, knowing: true, gear: { mainHand: "club" } };
  const { state } = newAccount(
    player,
    programsOf(player, REFERENCE_PROGRAMS),
    1,
  );
  const [character] = state.team.characters;
  assert.equal(character.gear.mainHand, "club");
  assert.deepEqual(character.gearPieces.mainHand, KIND_CLUB);
  assert.deepEqual(state.team.chest.pieces, {});
  assert.deepEqual(state.team.chestPieces, []);
});

// A stocker and a user of a made-up piece on programs laid over the reference ones for the time of one
// case. The spear is a piece kept piece by piece, and the overlay lays its making on „Wytwarzanie
// ogniska”, a skill the mage has, and sticks alone as its ingredients, so the mage makes it
// by its own skill. The stocker makes the spear first and brings it out; the user takes a spear and puts
// it in the hand. The club of the data is made by a skill of the craftsman, which the mage
// lacks (D-562), so the pieces here come from a maker of the mage's own.
const MADE = "spear";
const LAID = {
  ITEMS: {
    [MADE]: { recipe: { uses: [{ item: "stick", count: 1 }], minutes: 15 } },
  },
  SKILLS: {
    campfireCrafting: {
      grownBy: [
        { action: "craftCampfire" },
        { action: "feedCampfire" },
        { action: "craft", item: "firewood" },
        { action: "craft", item: "torch" },
        { action: "craft", item: MADE },
      ],
    },
  },
};

/** A program that takes the pieces of `item` given and equips them, so a run of it stands where the start left it. */
function takingPieces(item, count) {
  return program({
    take: [[item, count]],
    groups: [{ name: "Włócznia", rules: [[always, equip(item)]] }],
  });
}

/** The groups of a built program in the notation `program` takes. */
function notationOf(built) {
  return built.groups.map((group) => ({
    name: group.name,
    when: group.condition,
    rules: group.rules.map((rule) => [rule.condition, rule.action]),
  }));
}

const STOCKER = program({
  bring: [[MADE, 1]],
  groups: [
    {
      name: "Włócznia",
      rules: [[itemBelow(MADE, 1), craft(MADE)]],
    },
    ...notationOf(forestBest),
  ],
});

/** The pieces the chest holds after the first manual runs of the stocker on Skraj lasu, made by the game's own acts. */
function chestAfterManualRuns(wanted) {
  let state = makeState({
    program: STOCKER,
    skills: buildSkills(),
    solvedMaps: ["forestEdge"],
  });
  const characterId = state.team.characters[0].id;
  for (let runs = 1; state.team.chestPieces.length < wanted; runs += 1) {
    assert.ok(runs <= 20, "the stocker brings a spear out within 20 runs");
    const sent = send(
      { ...state, lastSeed: runs },
      { mapId: "forestEdge", characterId },
      LOOP_START_MS,
    ).state;
    state = end(advanceMinutes(sent, DEFAULT_CAP_MINUTES).state).state;
  }
  return {
    chestPieces: state.team.chestPieces,
    chest: state.team.chest.pieces,
  };
}

test("the stock the mode progression brings out holds the pieces its manual runs made, with their numbers and wear, beside the counts", () => {
  const restore = applyOverlay(LAID);
  try {
    const stock = stockFor({
      take: [{ item: MADE, count: 1 }],
      candidates: [{ mapId: "forestEdge", program: STOCKER }],
      practice: {},
    });
    const played = chestAfterManualRuns(1);
    assert.equal(stock.complete, true);
    assert.equal(stock.chest[MADE], played.chest[MADE]);
    assert.deepEqual(stock.chestPieces, played.chestPieces);
    assert.equal(stock.chestPieces.length, stock.chest[MADE]);
    for (const piece of stock.chestPieces) {
      assert.equal(piece.kind, MADE);
      assert.equal(piece.wear, 0);
    }
  } finally {
    restore();
  }
});

test("a stock that holds no piece of a kind kept piece by piece holds no piece", () => {
  const stock = stockFor({
    take: [{ item: "stick", count: 8 }],
    candidates: [{ mapId: "forestEdge", program: forestBest }],
    practice: {},
  });
  assert.equal(stock.complete, true);
  assert.deepEqual(stock.chestPieces, []);
  assert.deepEqual(
    stockFor({ take: [], candidates: [], practice: {} }).chestPieces,
    [],
  );
});

test("a program measured after a stock starts each map run with the pieces of that stock in its backpack", () => {
  const restore = applyOverlay(LAID);
  REFERENCE_PROGRAMS.userOfTheClub = takingPieces(MADE, 1);
  try {
    const { row, results } = measureProgram({
      mapId: "forest",
      programId: "userOfTheClub",
      practiceIn: {},
      candidates: [{ mapId: "forestEdge", program: STOCKER }],
      seeds: seedRange(1, 3),
      labels: { userOfTheClub: "P99" },
      gear: {},
    });
    assert.equal(row.stock.complete, true);
    const played = chestAfterManualRuns(1);
    assert.deepEqual(row.stock.chestPieces, played.chestPieces);
    for (const result of results)
      assert.deepEqual(result.takenPieces, played.chestPieces);
  } finally {
    delete REFERENCE_PROGRAMS.userOfTheClub;
    restore();
  }
});
