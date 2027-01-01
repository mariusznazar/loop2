// The journey of a carried saved game (D-206, D-546, D-1010): one that goes on ends as a return to the camp,
// one that ended gives nothing twice, and a damaged one gives back what can still be told of it. The places
// of a journey are swept with every other one in `carried-sweep-<share>.test.mjs`. With them stand what
// the carrying gives a game for the journeys: their pace and the action „Idź — obóz” (D-118, D-130).
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT_OF_49 } from "./carried-document-49.mjs";
import { DOCUMENT_OF_50 } from "./carried-document-50.mjs";
import { DOCUMENT_OF_51 } from "./carried-document-51.mjs";
import { DOCUMENT_OF_52 } from "./carried-document-52.mjs";
import { DOCUMENT_OF_53 } from "./carried-document-53.mjs";
import { DOCUMENT_OF_55 } from "./carried-document-55.mjs";
import { DOCUMENT, WITH_JOURNEY } from "./saved-game-fixture.mjs";

/** The real moment of the carrying, after the save of every document here. */
const NOW = 1_760_000_100_000;
/** Ula of `WITH_JOURNEY`, whose journey it is. */
const ULA = 4;
/** What the camp held of Ula when she set off. */
const BEFORE = { satiety: 88.5, natureEnergy: 33 };
const CHEST_CAPACITY = 60;

/**
 * `WITH_JOURNEY` carried, with `change` applied to its journey and its game; the load takes the game it
 * gives.
 */
function carried(change = () => {}) {
  const document = structuredClone(WITH_JOURNEY);
  const { game } = document;
  game.camp.characters[ULA] = { ...game.camp.characters[3], ...BEFORE };
  change(game.journey, game);
  const answer = carriedSave(document, NOW);
  assert.equal(answer.kind, "carried");
  assert.equal(loadSavedGame(savedGame(answer.state)).ok, true);
  assert.equal("journey" in answer.state, false, "no journey goes on");
  return answer;
}

/** The same with no manual map run and no loop beside the journey, and its chest empty. */
const carriedAlone = (change = () => {}) =>
  carried((journey, game) => {
    Object.assign(game, { run: null, loops: {}, ruleCounts: null });
    game.ruleFaults = { rules: {}, outing: null };
    game.team.characters[1].changedSlots = [];
    game.team.chest.pieces = {};
    game.team.chestPieces = [];
    change(journey, game);
  });

const ulaOf = ({ state }) => state.team.characters.find(({ id }) => id === ULA);
const campOf = ({ state }) => {
  const { satiety, natureEnergy } = state.camp.characters[ULA];
  return { satiety, natureEnergy };
};
const held = (pieces) =>
  Object.fromEntries(Object.entries(pieces).filter(([, count]) => count > 0));
const sumOf = (pieces) =>
  Object.values(pieces).reduce((sum, count) => sum + count, 0);

/** The copy of the journey with changes its base does not hold. */
function unsaved(journey) {
  const [{ rules }] = journey.copy.program.groups;
  rules.push({
    id: 2,
    condition: { kind: "always" },
    action: { kind: "wander" },
  });
  journey.copy.program.nextRuleId = 3;
  journey.ruleCounts[2] = 0;
}

const BACKPACK = { fiber: 4, herb: 2, bandage: 2, stoneHatchet: 1 };

// invariant: saved-game-reader
// decision: D-546 "A journey that goes on ends at the carrying as a safe return to the camp, with no practice paid and no use of the resurrection taken"
// decision: D-1010 "A carried game ends a journey that goes on as such a return, while a reset leaves the character with those it left the camp with unless the journey had returned."
test("a journey that goes on ends as a safe return: its gear stays on, its whole backpack is in the chest whatever „Wynieś” says, and the camp takes its satiety and energy", () => {
  const answer = carriedAlone();
  const ula = ulaOf(answer);
  // `bringPlan` gives 6 pieces of fiber and 2 of herb, and the bandages and the hatchet come back too.
  assert.deepEqual(held(answer.state.team.chest.pieces), BACKPACK);
  assert.deepEqual(answer.state.team.chestPieces, [
    { kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 1 },
  ]);
  assert.equal(ula.gear.mainHand, "stick");
  assert.equal(ula.gear.head, "fiberCap");
  assert.equal(ula.gear.pocket1, "bandage");
  assert.equal(ula.gearPieces.head.wear, 31);
  assert.equal(ula.wear.stick, 5);
  assert.deepEqual(campOf(answer), { satiety: 52.25, natureEnergy: 12.5 });
  const { report } = answer;
  assert.equal(report.journeyReturned, true);
  assert.equal(report.outingEnded, false);
  assert.deepEqual(report.lost, []);
  assert.equal(report.keptJourneyProgram, null);
});

// invariant: death-settled-once
// decision: D-546 "A journey that goes on ends at the carrying as a safe return to the camp, with no practice paid and no use of the resurrection taken"
test("a carried journey takes no use of the resurrection, and its practice is lost as that of a map run", () => {
  const answer = carriedAlone();
  const { characters, resurrectionUsesSpent } = WITH_JOURNEY.game.team;
  assert.equal(answer.state.team.resurrectionUsesSpent, resurrectionUsesSpent);
  const before = characters.find(({ id }) => id === ULA);
  assert.deepEqual(ulaOf(answer).skills, before.skills);
  assert.equal(ulaOf(answer).generation, before.generation);
});

// invariant: saved-game-reader
// decision: D-546 "The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then that of a journey, then those of the loops in the order of the characters; what does not fit is lost and named"
test("with a manual map run, a journey and a loop the room of the chest goes to the gear with no place, then to the backpack of the run, of the journey and of the loop, and the rest is named", () => {
  const answer = carried((journey, game) => {
    unsaved(journey);
    game.team.chest.pieces = { stone: 35 };
    game.team.chestPieces = [];
  });
  const { state, report } = answer;
  const { pieces } = state.team.chest;
  assert.equal(sumOf(pieces), CHEST_CAPACITY);
  // The club of the slot Ola changed takes 1 of the 25 places, and the 19 things of the run all enter.
  const run = held(DOCUMENT.game.run.character.backpack);
  assert.equal(sumOf(run), 19);
  for (const [item, count] of Object.entries(run))
    assert.ok(pieces[item] >= count, item);
  assert.equal(pieces.club, 2);
  assert.equal(pieces.stick, 10);
  // 5 of the 9 things of the journey enter, and nothing of the loop's 3 sticks and 1 rope.
  const lost = Object.fromEntries(
    report.lost.map(({ name, count }) => [name, count]),
  );
  assert.equal(sumOf(lost), 8);
  assert.equal(lost["patyk"], 3);
  assert.equal(lost["sznur"], 1);
  // Ola's hand stays as the player changed it, and the two others wear what their outings held.
  const hands = state.team.characters.map(({ gear }) => gear.mainHand);
  const [, ola, ewa] = WITH_JOURNEY.game.team.characters;
  assert.deepEqual(hands, [
    "stick",
    ola.gear.mainHand,
    ewa.gear.mainHand,
    "stick",
  ]);
  assert.equal(report.outingEnded, true);
  assert.equal(report.journeyReturned, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
  // The unsaved changes of both, each a program of its own.
  assert.equal(report.keptProgram, "Program 2 (z wyprawy)");
  assert.equal(report.keptJourneyProgram, "Program (z podróży)");
  assert.deepEqual(
    state.programs.slice(-2).map(({ name }) => name),
    ["Program 2 (z wyprawy)", "Program (z podróży)"],
  );
  assert.deepEqual(
    state.programs
      .at(-1)
      .program.groups.flatMap(({ rules }) => rules)
      .map(({ action }) => action.kind),
    ["explore", "wander"],
  );
  assert.equal(new Set(state.programs.map(({ id }) => id)).size, 6);
});

// decision: D-169 "One kept from the copy of a journey is named by the same rule with „(z podróży)” in place of „(z wyprawy)”."
test("the changes of a journey whose program was deleted are kept under the name that program had", () => {
  const { report } = carriedAlone((journey) => {
    unsaved(journey);
    Object.assign(journey.copy, { programId: null, deletedName: "Nad rzekę" });
  });
  assert.equal(report.keptJourneyProgram, "Nad rzekę (z podróży)");
});

/** The journey ended in its game minute by `end`. */
function endedBy(journey, end) {
  Object.assign(journey, {
    paused: false,
    discovery: null,
    realMsCarry: 0,
    current: null,
    ...end,
  });
}

// invariant: saved-game-reader
// decision: D-546 "What this decision says of a manual map run that ended, of its death not yet settled, of its copy and of an outing of a lost character holds for a journey too."
test("a journey that returned gives nothing twice: the chest stays as it was, and the camp takes its satiety and energy", () => {
  const answer = carriedAlone((journey, game) => {
    endedBy(journey, {
      completion: { minute: journey.minute },
      deposited: [{ item: "fiber", count: 4 }],
    });
    unsaved(journey);
    // The return put this into the chest and the gear on the character in the minute it came.
    game.team.chest.pieces = { fiber: 4 };
    game.team.characters[3].gear.mainHand = "stick";
  });
  assert.deepEqual(held(answer.state.team.chest.pieces), { fiber: 4 });
  assert.equal(ulaOf(answer).gear.mainHand, "stick");
  assert.equal(ulaOf(answer).gear.head, null);
  assert.deepEqual(campOf(answer), { satiety: 52.25, natureEnergy: 12.5 });
  assert.equal(answer.report.journeyReturned, false);
  assert.deepEqual(answer.report.lost, []);
  assert.equal(answer.report.keptJourneyProgram, "Program (z podróży)");
});

// invariant: death-settled-once
// invariant: saved-game-reader
// decision: D-546 "What this decision says of a manual map run that ended, of its death not yet settled, of its copy and of an outing of a lost character holds for a journey too."
test("a journey ended in a death settled before gives nothing twice: no use, no gear, no backpack, and the camp keeps what it held at the start", () => {
  const answer = carriedAlone((journey, game) => {
    endedBy(journey, {
      death: { minute: journey.minute, cause: "cold" },
      deathSettlement: { kind: "resurrectionUsed", usesSpent: 2 },
    });
    unsaved(journey);
    game.team.resurrectionUsesSpent = 2;
  });
  assert.equal(answer.state.team.resurrectionUsesSpent, 2);
  assert.deepEqual(held(answer.state.team.chest.pieces), {});
  assert.equal(ulaOf(answer).gear.head, null);
  assert.deepEqual(campOf(answer), BEFORE);
  assert.equal(answer.report.journeyReturned, false);
  assert.deepEqual(answer.report.lost, []);
  assert.equal(answer.report.keptJourneyProgram, "Program (z podróży)");
});

// invariant: death-settled-once
// decision: D-546 "What this decision says of a manual map run that ended, of its death not yet settled, of its copy and of an outing of a lost character holds for a journey too."
test("a death of a journey nobody settled is settled first: one use, the gear back and the backpack gone", () => {
  const answer = carriedAlone((journey, game) => {
    endedBy(journey, { death: { minute: journey.minute, cause: "cold" } });
    game.team.resurrectionUsesSpent = 0;
    game.team.resurrectionNextReturnAtMs = null;
  });
  assert.equal(answer.state.team.resurrectionUsesSpent, 1);
  assert.equal(ulaOf(answer).gear.head, "fiberCap");
  assert.deepEqual(held(answer.state.team.chest.pieces), {});
  assert.deepEqual(campOf(answer), BEFORE);
  assert.deepEqual(answer.report.lost, []);
});

// Catches the death of the journey read against the uses from before the death of the map run.
// invariant: death-settled-once
// decision: D-546 "What this decision says of a manual map run that ended, of its death not yet settled, of its copy and of an outing of a lost character holds for a journey too."
test("of two deaths nobody settled that of the map run comes first: with one use left the character of the journey comes back bare, and its gear is no loss of the carrying", () => {
  const both = (usesSpent) =>
    carried((journey, game) => {
      for (const outing of [journey, game.run])
        endedBy(outing, { death: { minute: outing.minute, cause: "cold" } });
      for (const key of ["paused", "discovery", "realMsCarry"])
        delete game.run[key];
      Object.assign(game, { paused: false, discovery: null, realMsCarry: 0 });
      game.team.resurrectionUsesSpent = usesSpent;
      game.team.resurrectionNextReturnAtMs = NOW + 1;
      // Gear nobody knows any more is named as lost only where the gear comes back.
      journey.character.gear.offHand = "lostShield";
    });
  const namesShield = ({ report }) =>
    report.lost.some(({ name }) => name === "lostShield");

  const twoLeft = both(1);
  assert.equal(twoLeft.state.team.resurrectionUsesSpent, 3);
  assert.equal(ulaOf(twoLeft).gear.head, "fiberCap");
  assert.equal(namesShield(twoLeft), true);

  const oneLeft = both(2);
  assert.equal(oneLeft.state.team.resurrectionUsesSpent, 3);
  assert.equal(ulaOf(oneLeft).gear.head, null);
  assert.equal(namesShield(oneLeft), false);
});

// invariant: saved-game-reader
// decision: D-546 "A journey whose end cannot be read gives nothing back either, its character stays at the camp as it set off, and the notice names the things it held that no character wears, and „Podróż”, as lost."
test("a journey whose end cannot be read gives nothing back: its things are named, the camp keeps what it held, and no sentence says it returned", () => {
  for (const key of ["death", "completion"]) {
    const answer = carriedAlone((journey) => delete journey[key]);
    assert.deepEqual(held(answer.state.team.chest.pieces), {});
    assert.equal(ulaOf(answer).gear.head, null);
    assert.deepEqual(campOf(answer), BEFORE);
    assert.equal(answer.report.journeyReturned, false);
    const named = Object.fromEntries(
      answer.report.lost.map(({ name, count }) => [name, count]),
    );
    assert.equal(named["Podróż"], 1);
    assert.equal(named["włókno"], 4);
    // The cap it wore is not on the character, so it is named too.
    assert.equal(sumOf(named), 1 + sumOf(BACKPACK) + 3);
  }
});

// invariant: saved-game-reader
// decision: D-546 "What this decision says of a manual map run that ended, of its death not yet settled, of its copy and of an outing of a lost character holds for a journey too."
test("the gear and the backpack of a journey whose character is lost go to the chest", () => {
  const { state, report } = carriedAlone((_, game) => {
    game.team.characters.pop();
  });
  assert.equal(state.team.characters.length, 3);
  assert.deepEqual(held(state.team.chest.pieces), {
    ...BACKPACK,
    bandage: BACKPACK.bandage + 1,
    stick: 1,
    fiberCap: 1,
  });
  assert.equal(report.journeyReturned, true);
});

// invariant: saved-game-reader
test("what nobody can read of a journey is named „Podróż”, and the rest of the game is carried", () => {
  for (const broken of [5, "podróż", []]) {
    const { state, report } = carriedAlone(
      (_, game) => (game.journey = broken),
    );
    assert.equal(state.team.characters.length, 4);
    // Its copy is lost with it and is named by the name it would be kept under, as that of a map run.
    assert.deepEqual(report.lost, [
      { kind: "program", name: "Program 2 (z podróży)", count: 1 },
      { kind: "part", name: "Podróż", count: 1 },
    ]);
    assert.equal(report.journeyReturned, false);
  }
  const { report } = carriedAlone((journey) => {
    journey.character.backpack = 5;
  });
  assert.ok(report.lost.some(({ name }) => name === "Podróż"));
});

/** The game of `document` carried, with `change` applied to it; the load takes the game it gives. */
function carriedOf(document, change = () => {}) {
  const copy = structuredClone(document);
  change(copy.game);
  const answer = carriedSave(copy, NOW);
  assert.equal(answer.kind, "carried");
  assert.equal(loadSavedGame(savedGame(answer.state)).ok, true);
  return answer;
}

// invariant: saved-game-reader
// decision: D-130 "A journey has in that place a switch of its own with the two buttons „1×” and „2×”, and the game keeps the pace picked there in the saved game state."
test("a carried game of version 52 on or the current one keeps the pace of journeys it holds, and one from before that pace gets „1×”", () => {
  assert.equal(
    WITH_JOURNEY.game.journeyPace,
    2,
    "precondition: the pace of a new game is another one",
  );
  assert.equal(carriedOf(WITH_JOURNEY).state.journeyPace, 2);
  for (const paced of [DOCUMENT_OF_52, DOCUMENT_OF_53, DOCUMENT_OF_55])
    assert.equal(carriedOf(paced).state.journeyPace, 2, `${paced.version}`);
  for (const older of [DOCUMENT_OF_49, DOCUMENT_OF_50, DOCUMENT_OF_51])
    assert.equal(carriedOf(older).state.journeyPace, 1, `${older.version}`);
  for (const broken of [3, "2", null])
    assert.equal(
      carriedOf(WITH_JOURNEY, (game) => (game.journeyPace = broken)).state
        .journeyPace,
      1,
    );
});

// invariant: saved-game-reader
// decision: D-546 "A journey that goes on ends at the carrying as a safe return to the camp, with no practice paid and no use of the resurrection taken"
for (const document of [
  DOCUMENT_OF_50,
  DOCUMENT_OF_51,
  DOCUMENT_OF_52,
  DOCUMENT_OF_53,
  DOCUMENT_OF_55,
])
  test(`a journey of version ${document.version} that goes on ends as one of the current version does`, () => {
    const older = carriedOf(document);
    const now = carriedOf({ ...document, version: SAVED_GAME_VERSION });
    assert.equal(older.report.journeyReturned, true);
    assert.equal("journey" in older.state, false);
    assert.deepEqual(older.state.team, now.state.team);
    assert.deepEqual(older.state.camp.characters, now.state.camp.characters);
  });

// invariant: saved-game-reader
// decision: D-548 "It adds the action „Idź — obóz” too where the carried game has the map „Las — głębiej” solved (D-118)."
test("a carried game with „Las — głębiej” solved knows „Idź — obóz”, not yet seen on Wiedza, and one without does not", () => {
  const knows = ({ state }) =>
    state.understanding.actions.filter((kind) => kind === "walkToCamp").length;
  const solved = (game) => game.solvedMaps.push("forestDeep");
  // A map a character completed counts as solved too.
  const completed = (game) =>
    game.team.characters[1].completedMaps.push("forestDeep");
  for (const document of [
    DOCUMENT_OF_49,
    DOCUMENT_OF_50,
    DOCUMENT_OF_51,
    DOCUMENT_OF_52,
    DOCUMENT_OF_53,
    DOCUMENT_OF_55,
    WITH_JOURNEY,
  ]) {
    const without = carriedOf(document);
    assert.equal(knows(without), 0, `${document.version}`);
    for (const change of [solved, completed]) {
      const answer = carriedOf(document, change);
      assert.equal(knows(answer), 1, `${document.version}`);
      // It stands last, past the entries the player saw.
      assert.equal(answer.state.understanding.actions.at(-1), "walkToCamp");
      assert.equal(
        answer.state.knowledgeSeen.actions,
        without.state.knowledgeSeen.actions,
      );
    }
  }
  const held = carriedOf(WITH_JOURNEY, (game) => {
    solved(game);
    game.understanding.actions.unshift("walkToCamp");
  });
  assert.equal(knows(held), 1);
});

// invariant: saved-game-reader
// decision: D-548 "Where that map is solved it adds „Wędruj” and the conditions „Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” as well."
// decision: D-118 "A load of an older saved game state and a reset of „Odkrycia” give them with no announcement."
// decision: D-1575 "The player gets these actions and conditions at the solving of „Las — głębiej”, which opens the journeys, and where that map is already solved, at the load of the game."
test("a carried game with „Las — głębiej” solved knows „Wędruj” and the three conditions of a journey, with no announcement", () => {
  const conditions = ["campDistanceBelow", "farthestBelow", "inLand"];
  const without = (game) => {
    const held = game.understanding;
    held.actions = held.actions.filter((kind) => kind !== "wander");
    held.conditions = held.conditions.filter((id) => !conditions.includes(id));
  };
  const known = ({ state }) =>
    ["wander", ...conditions].filter(
      (id) =>
        state.understanding.actions.includes(id) ||
        state.understanding.conditions.includes(id),
    );
  for (const document of [DOCUMENT_OF_52, DOCUMENT_OF_55, WITH_JOURNEY]) {
    const unsolved = carriedOf(document, without);
    assert.deepEqual(known(unsolved), [], `${document.version}`);
    const solved = carriedOf(document, (game) => {
      without(game);
      game.solvedMaps.push("forestDeep");
    });
    assert.deepEqual(known(solved), ["wander", ...conditions]);
    assert.equal(solved.state.discovery, null);
    for (const list of ["actions", "conditions"])
      assert.equal(
        solved.state.knowledgeSeen[list],
        unsolved.state.knowledgeSeen[list],
      );
  }
});
