// The judging of a program with „Czekaj na komplet” (D-439, D-440, D-243): each of its twelve map runs
// enters with the whole take list, whatever the chest lacks, and its mark does not read the stock. The
// lines and the creature's health lost are checked against a judging of the same program without the
// switch from a chest that holds the whole list, so no value comes from today's run. A missing piece has
// the numbers of the club in the data, written out below.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import {
  judgeAndRecord,
  judgeOnSeeds,
} from "../../dist/browser/sim/judging.js";
import { markOfRecord } from "../../dist/browser/sim/judging-record.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";
import { frozen } from "./frozen.mjs";
import "./rare-attack-fixture.mjs";

const entry = (item, count) => ({ item, count });
const ALWAYS = { kind: "always" };
const ASKED = { mapId: "forestDeep", characterId: 1, programId: 1 };

/** A club with the numbers of its kind and no wear: damage 12, blows 20. */
const ORDINARY = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };
/** A club that breaks at its first blow and deals none. */
const USELESS = { kind: "club", numbers: { damage: 0, blows: 1 }, wear: 0 };

const CLUB_RULES = programFromRules(
  { condition: ALWAYS, action: { kind: "equip", item: "club" } },
  { condition: ALWAYS, action: { kind: "strike", item: "club" } },
);

/**
 * A knowing game with Ala, the program of the list taking `take` by the club rules, waiting for the
 * whole set where `waits`, and the chest holding `clubs` with `berries`.
 */
function game({ take, waits, clubs = [], berries = 0, archetype }) {
  let state = createCharacter(newKnowingGame(), "Ala", archetype).state;
  state = editProgram(state, 1, {
    ...CLUB_RULES,
    tripPlan: { take, bring: [], ...(waits ? { waitForAll: true } : {}) },
  }).state;
  const pieces = {};
  if (clubs.length > 0) pieces.club = clubs.length;
  if (berries > 0) pieces.berry = berries;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: { ...state.team, chest: { pieces }, chestPieces: clubs },
  });
}

/** What a judging shows of its map runs. */
const runsOf = ({ results, creatureDamage }) => ({ results, creatureDamage });

test("a judging of a program that waits enters each run with the whole list from an empty chest, a missing piece with the numbers of its kind", () => {
  // decision: D-243 "For a program with that switch the judging of „Puść w pętlę” takes the whole set, whatever the chest lacks (D-439)."
  // decision: D-439 "Where the trip plan of the program holds „Czekaj na komplet” (D-179), the character enters each of the twelve runs with the whole take list as the map and the backpack let it in, whatever the chest lacks, a missing piece of a kind kept piece by piece being a new one with the numbers of its kind, and the result says so and what the chest lacks today."
  const take = [entry("club", 1), entry("berry", 99)];
  // The backpack of a new character holds 15 pieces, so the berries are cut to 14 beside the club.
  const whole = [entry("club", 1), entry("berry", 14)];
  const empty = game({ take, waits: true });

  const judging = judgeOnSeeds(frozen(empty), ASKED);

  assert.equal(judging.wholeTake, true);
  assert.deepEqual(judging.equipment, whole);
  const full = judgeOnSeeds(
    game({ take, waits: false, clubs: [ORDINARY], berries: 14 }),
    ASKED,
  );
  assert.deepEqual(runsOf(judging), runsOf(full));
  // Precondition: the lines tell an ordinary club from one that does nothing.
  const useless = judgeOnSeeds(
    game({ take, waits: false, clubs: [USELESS], berries: 14 }),
    ASKED,
  );
  assert.notDeepEqual(runsOf(full), runsOf(useless), "precondition");
});

test("a judging of a program that waits takes the pieces of the chest first and makes up the rest", () => {
  // decision: D-439 "Where the trip plan of the program holds „Czekaj na komplet” (D-179), the character enters each of the twelve runs with the whole take list as the map and the backpack let it in, whatever the chest lacks, a missing piece of a kind kept piece by piece being a new one with the numbers of its kind, and the result says so and what the chest lacks today."
  const take = [entry("club", 2)];
  const state = game({ take, waits: true, clubs: [USELESS] });

  const judging = judgeOnSeeds(frozen(state), ASKED);

  assert.deepEqual(judging.equipment, take);
  const chestFirst = judgeOnSeeds(
    game({ take, waits: false, clubs: [USELESS, ORDINARY] }),
    ASKED,
  );
  assert.deepEqual(runsOf(judging), runsOf(chestFirst));
  // Precondition: the lines tell which club comes first.
  const newFirst = judgeOnSeeds(
    game({ take, waits: false, clubs: [ORDINARY, USELESS] }),
    ASKED,
  );
  assert.notDeepEqual(runsOf(chestFirst), runsOf(newFirst), "precondition");
});

test("a judging of a program that does not wait takes only what lies in the chest", () => {
  // decision: D-439 "The character enters each of the twelve runs with the take list of the program cut by what lies in the chest, by the height of the character's backpack (D-64) and by the map's entry cap and its list of items that do not go in (D-187), all twelve starting with the same equipment, and nothing leaves the chest."
  const judging = judgeOnSeeds(
    game({ take: [entry("club", 1)], waits: false }),
    ASKED,
  );
  assert.equal(judging.wholeTake, false);
  assert.deepEqual(judging.equipment, []);
});

test("the mark of a program that waits keeps its badge and shows no short stock with an empty chest", () => {
  // decision: D-440 "Where the trip plan of the program holds „Czekaj na komplet” (D-179), the badge stays and that sentence does not stand, whatever the chest lacks, since the earning loop does not start without it."
  const state = game({ take: [entry("club", 1)], waits: true });
  const { record } = judgeAndRecord(state, ASKED);
  assert.deepEqual(record.equipment, [entry("club", 1)]);
  const solving = (solved) => ({
    ...record,
    results: record.results.map((_, at) => (at < solved ? "solved" : "death")),
  });

  assert.deepEqual(markOfRecord(state, ASKED, solving(12)), {
    solved: 12,
    allSolved: true,
    stockShort: false,
    badge: true,
  });
  assert.deepEqual(markOfRecord(state, ASKED, solving(9)), {
    solved: 9,
    allSolved: false,
    stockShort: false,
    badge: false,
  });
});

// The program drops one thing twice before it lights a campfire. Where it drops the flints, both of the
// list are gone, so only a flint beyond the two would light it.
const droppingRules = (item) =>
  programFromRules(
    { condition: ALWAYS, action: { kind: "drop", item } },
    { condition: ALWAYS, action: { kind: "explore" } },
    { condition: ALWAYS, action: { kind: "craftCampfire" } },
    { condition: ALWAYS, action: { kind: "flintCampfire" } },
  );

test("a judging of a program that waits adds to the pieces of the chest only as many as the list lacks", () => {
  // decision: D-439 "Where the trip plan of the program holds „Czekaj na komplet” (D-179), the character enters each of the twelve runs with the whole take list as the map and the backpack let it in, whatever the chest lacks, a missing piece of a kind kept piece by piece being a new one with the numbers of its kind, and the result says so and what the chest lacks today."
  const take = [entry("flint", 2), entry("stick", 10), entry("moss", 2)];
  const judged = (flints, dropped = "flint") => {
    // A craftsman, who has no nature energy and so lights with a flint.
    const known = game({ take, waits: true, archetype: "craftsman" });
    const state = editProgram(known, 1, {
      ...droppingRules(dropped),
      tripPlan: { take, bring: [], waitForAll: true },
    }).state;
    const chest = { pieces: { flint: flints.length } };
    const team = { ...state.team, chest, chestPieces: flints };
    return runsOf(judgeOnSeeds(frozen({ ...state, team }), ASKED));
  };
  // Dropping the moss instead takes as long and keeps the flints, so these runs tell a flint apart.
  assert.notDeepEqual(judged([], "moss"), judged([]), "precondition");
  // A new flint of the chest is the same as a missing one, so the runs do not tell the chests apart.
  assert.deepEqual(judged([pieceOfKind("flint")]), judged([]));
});
