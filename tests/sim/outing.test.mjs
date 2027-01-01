// A journey shown in the place of the map run: what its screen reads and changes through the functions
// written for a map run, and that the map run of another character beside it never notices.
import assert from "node:assert/strict";
import { test } from "node:test";
import { LANDS } from "../../dist/browser/sim/data/lands.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { standingMarks } from "../../dist/browser/sim/fault-marks.js";
import {
  deleteFunction,
  deleteRefusal,
  editFunctionInCopy,
  makeFunctionInCopy,
  unfoldUseInCopy,
} from "../../dist/browser/sim/function-acts.js";
import {
  advanceMinutes,
  end,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  setJourneyPaused,
} from "../../dist/browser/sim/journey.js";
import {
  inJourney,
  journeyShown,
  mapRun,
  shownRun,
} from "../../dist/browser/sim/outing.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  copyHasUnsavedChanges,
  deleteProgram,
  discardCopyChanges,
  programHasChangesCopyLacks,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import {
  encounterTurns,
  nowAndNext,
  ruleSigns,
} from "../../dist/browser/sim/run-readouts.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { frozen } from "./frozen.mjs";
import {
  ALWAYS,
  below,
  EXPLORE,
  functionOf,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
  WANDER,
  withCondition,
} from "./function-fixture.mjs";
import {
  aboutToEnter,
  atCamp,
  setOff,
  T,
  withJourney,
} from "./journey-fixture.mjs";

const COLD = below("temperatureBelow", 31);
const PLAIN = programOf([rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, WANDER)]);
const EDITED = programOf([rule(1, ALWAYS, EXPLORE), rule(2, COLD, WANDER)]);
const OTHER = programOf([rule(1, ALWAYS, WANDER)]);
/** A program whose one rule uses the function 7. */
const USING = programOf([rule(1, ALWAYS, { use: 7 })]);
const WALK = functionOf(7, "Spacer", [
  rule(1, ALWAYS, EXPLORE),
  rule(2, ALWAYS, WANDER),
]);

/** The fields that stand beside the map run of the game state and belong to it alone. */
const OF_MAP_RUN = [
  "run",
  "ruleCounts",
  "countsProgram",
  "ruleFaults",
  "paused",
  "discovery",
  "realMsCarry",
];

/** The game at the camp with the programs 1, `program`, and 2, and the functions given. */
function camp(program = PLAIN, functions) {
  return {
    ...atCamp(PLAIN),
    programs: [saved(1, "Las", program), saved(2, "Inny", OTHER)],
    nextProgramId: 10,
    ...(functions && { functions, nextFunctionId: 20 }),
  };
}

/**
 * Ala (1) on a journey and Ola (2) on a map run, both with program 1 and some minutes gone, the streaks
 * of both above zero. Frozen, so an act that writes into it throws.
 */
function beside(program, functions) {
  const sent = send(
    camp(program, functions),
    { mapId: "forest", characterId: 2, programId: 1 },
    T,
  ).state;
  const state = advanceJourney(advanceMinutes(setOff(sent), 10).state, 6).state;
  assert.ok(state.run.streak > 0, "precondition: a streak of the map run");
  assert.ok(state.journey.streak > 0, "precondition: a streak of the journey");
  return frozen({ ...state, realMsCarry: 300 });
}

const assertMapRunKept = (after, before) => {
  for (const field of OF_MAP_RUN)
    assert.deepEqual(after[field], before[field], field);
};

/** `state` after `act` in the journey, which tells of nothing and leaves the map run beside it. */
function acted(state, act) {
  const { state: after, events } = inJourney(state, act);
  assert.deepEqual(events, [], "a journey tells of no lost streak");
  assertMapRunKept(after, state);
  return after;
}

const edited = (state, program = EDITED) =>
  acted(state, (shown) => setProgram(shown, program));

const copyOf = (state) => state.journey.copy;

test("a journey stands in the place of the map run with its own counts, pause and discovery", () => {
  const state = setJourneyPaused(beside(), true).state;
  const shown = journeyShown(state);
  assert.deepEqual(shownRun(shown).world, state.journey.world);
  assert.deepEqual(shown.ruleCounts, state.journey.ruleCounts);
  assert.equal(shown.paused, true);
  assert.equal(state.paused, false, "the map run beside it goes on");
  assert.equal(shown.realMsCarry, 0);
  assert.equal(shown.countsProgram, null);
  assert.equal(mapRun(shown), null);
  assert.equal(journeyShown(state), shown, "one object for one state");

  assert.equal(shownRun(state), state.run);
  assert.equal(mapRun(state), state.run);
  assert.equal(journeyShown(camp()), null);
  assert.equal(shownRun(camp()), null);
  assert.equal(mapRun(camp()), null);
});

test("an edit of the copy changes the journey alone, with the counts of the changed rules from zero", () => {
  const state = beside();
  const counts = state.journey.ruleCounts;
  const after = edited(state);
  assert.deepEqual(copyOf(after).program, EDITED);
  assert.deepEqual(listed(after, 1).program, PLAIN);
  assert.ok(counts[1] > 0, "precondition");
  assert.deepEqual(after.journey.ruleCounts, { 1: counts[1], 2: 0 });
  assert.equal(after.journey.minute, state.journey.minute);
  assert.equal(copyHasUnsavedChanges(journeyShown(after)), true);
  assert.equal(copyHasUnsavedChanges(after), false, "that of the map run");

  // The map run is edited on its own screen, and the journey keeps its version.
  const both = setProgram(after, OTHER).state;
  assert.deepEqual(both.journey, after.journey);
  assert.deepEqual(both.run.copy.program, OTHER);
});

test("the copy of a journey may name a resource of every land", () => {
  // decision: D-990 "A journey goes over no map, so the check of an edit of its copy takes a resource of any map."
  const state = beside();
  const ids = Object.values(LANDS).flatMap(({ resources }) =>
    resources.map(({ id }) => id),
  );
  const ofForest = MAPS.forest.resources.map(({ id }) => id);
  assert.ok(
    ids.some((id) => !ofForest.includes(id)),
    "precondition: one that the map of the map run lacks",
  );
  for (const resource of ids) {
    const program = programOf([rule(1, ALWAYS, { kind: "sense", resource })]);
    assert.deepEqual(copyOf(edited(state, program)).program, program);
  }
});

test("„Zapisz w programie” writes the journey's copy, which the map run sees as a change from Programy", () => {
  const changed = edited(beside());
  const after = acted(changed, saveCopyIntoProgram);
  assert.deepEqual(listed(after, 1).program, EDITED);
  assert.equal(copyHasUnsavedChanges(journeyShown(after)), false);
  assert.deepEqual(after.journey.ruleCounts, changed.journey.ruleCounts);
  assert.equal(programHasChangesCopyLacks(after), true);
  assert.equal(programHasChangesCopyLacks(journeyShown(after)), false);
  assert.deepEqual(after.run.copy.program, PLAIN);

  // And the other way round.
  const back = saveCopyIntoProgram(setProgram(after, OTHER).state).state;
  assert.deepEqual(back.journey, after.journey);
  assert.equal(programHasChangesCopyLacks(journeyShown(back)), true);
});

test("„Zapisz jako nowy program” gives the journey the new program and its character alone", () => {
  const changed = edited(beside());
  const after = acted(changed, (shown) =>
    saveCopyAsNewProgram(shown, "Wędrowny"),
  );
  assert.equal(listed(after, 10).name, "Wędrowny");
  assert.deepEqual(listed(after, 10).program, EDITED);
  assert.deepEqual(listed(after, 1).program, PLAIN);
  assert.equal(after.nextProgramId, 11);
  assert.equal(copyOf(after).programId, 10);
  assert.equal(copyHasUnsavedChanges(journeyShown(after)), false);
  assert.deepEqual(after.mapPrograms, { 1: 10, 2: 1 });
});

test("„Porzuć zmiany” and a switch give the journey the saved program, and it goes on", () => {
  const changed = edited(beside());
  const discarded = acted(changed, discardCopyChanges);
  assert.deepEqual(copyOf(discarded).program, PLAIN);
  assert.equal(copyHasUnsavedChanges(journeyShown(discarded)), false);

  const switched = acted(changed, (shown) => switchProgram(shown, 2));
  assert.deepEqual(copyOf(switched).program, OTHER);
  assert.equal(copyOf(switched).programId, 2);
  assert.deepEqual(switched.journey.ruleCounts, { 1: 0 });
  assert.deepEqual(switched.mapPrograms, { 1: 2, 2: 1 });
  for (const field of ["seed", "minute", "world", "current", "body"])
    assert.deepEqual(switched.journey[field], changed.journey[field], field);
});

// Catches the silence of the journey spreading to the map run.
test("the same changes of the program in a map run still tell of its lost streak", () => {
  const state = beside();
  const { streak, minute } = state.run;
  const lost = { kind: "streakLost", minute, streak };
  assert.deepEqual(setProgram(state, EDITED).events, [
    { ...lost, cause: "programChanged" },
  ]);
  assert.deepEqual(switchProgram(state, 2).events, [
    { ...lost, cause: "programSwitched" },
  ]);
});

test("an edit of a function in the journey's copy acts there alone until „Zapisz w programie”", () => {
  const state = beside(USING, [WALK]);
  const changed = acted(state, (shown) =>
    editFunctionInCopy(shown, 7, withCondition(WALK, 2, COLD)),
  );
  const conditions = ({ rules }) => rules.map(({ condition }) => condition);
  assert.deepEqual(conditions(copyOf(changed).functions[0]), [ALWAYS, COLD]);
  assert.deepEqual(listedFunction(changed, 7), WALK);
  const written = acted(changed, saveCopyIntoProgram);
  assert.deepEqual(conditions(listedFunction(written, 7)), [ALWAYS, COLD]);
});

test("a function made in the journey's copy takes a number no function of the map run takes", () => {
  const made = acted(beside(), (shown) => makeFunctionInCopy(shown, 1));
  assert.equal(copyOf(made).functions[0].id, 1);
  assert.deepEqual(made.functions, []);
  const second = makeFunctionInCopy(made, 1).state;
  assert.equal(second.run.copy.functions[0].id, 2);
  assert.deepEqual(second.journey, made.journey);

  const plain = acted(made, (shown) => unfoldUseInCopy(shown, 3));
  assert.deepEqual(
    copyOf(plain).program.groups[0].rules.map(({ action }) => action),
    [EXPLORE, WANDER],
  );
});

test("the counts beside a program after „Zakończ” start anew where a save from the journey changes its rules", () => {
  const ended = end(beside(USING, [WALK])).state;
  const [explored, wandered] = [1, 2].map((inner) =>
    innerRuleId({ user: 1, inner }),
  );
  assert.equal(ended.countsProgram, 1, "precondition: counts beside it");
  assert.ok(ended.ruleCounts[explored] > 0, "precondition: the rule acted");
  /** The game once the function with the rule `ruleId` changed in the journey is saved from there. */
  const savedFrom = (ruleId) => {
    const changed = acted(ended, (shown) =>
      editFunctionInCopy(shown, 7, withCondition(WALK, ruleId, COLD)),
    );
    return inJourney(changed, saveCopyIntoProgram).state;
  };
  assert.equal(savedFrom(1).ruleCounts[explored], 0);
  assert.equal(
    savedFrom(2).ruleCounts[explored],
    ended.ruleCounts[explored],
    "a rule that stays keeps its count",
  );
  assert.equal(savedFrom(2).ruleCounts[wandered], 0);
});

test("a function that only the copy of a journey uses is not deleted until „Zakończ”", () => {
  // decision: D-1144 "A journey holds a function as a map run does: one going on through its copy, counted among the programs, and one that ended until „Zakończ”"
  const state = beside(USING, [WALK]);
  // The map run goes on with another program, and no program of the list uses the function.
  const switched = switchProgram(state, 2).state;
  const alone = deleteProgram(switched, 1).state;
  assert.deepEqual(deleteRefusal(alone, 7), { kind: "programs", count: 1 });
  assert.throws(() => deleteFunction(alone, 7), /refused/);
  assert.deepEqual(
    deleteRefusal(switched, 7),
    { kind: "programs", count: 1 },
    "the program of the list and its copy count once",
  );
  // The map run that uses it too belongs to the same deleted program.
  const both = deleteProgram(state, 1).state;
  assert.deepEqual(deleteRefusal(both, 7), { kind: "programs", count: 1 });

  // The copy uses it no more, but „Porzuć zmiany” would give the use back.
  const dropped = {
    ...edited(switched, PLAIN),
    programs: [listed(switched, 2)],
  };
  assert.deepEqual(deleteRefusal(dropped, 7), { kind: "programs", count: 1 });

  const ended = withJourney(alone, { completion: { minute: 6 } });
  assert.deepEqual(deleteRefusal(ended, 7), {
    kind: "endedRun",
    journey: true,
  });
  assert.throws(() => deleteFunction(ended, 7), /refused/);
  const { journey, ...home } = alone;
  assert.ok(journey, "precondition");
  assert.equal(deleteRefusal(home, 7), null);
});

test("deleted programs of the map run and of the journey count apart at a function both use", () => {
  const state = beside(USING, [WALK]);
  const renamed = {
    ...state,
    run: {
      ...state.run,
      copy: { ...state.run.copy, programId: null, deletedName: "Dawny" },
    },
  };
  assert.deepEqual(deleteRefusal(deleteProgram(renamed, 1).state, 7), {
    kind: "programs",
    count: 2,
  });
});

test("the deletion of a function nothing uses takes it out of the copy of a journey too", () => {
  const state = beside(USING, [WALK]);
  // Dropped from the copy and saved, so that neither the copy nor its base uses it.
  const held = withJourney(edited(state, PLAIN), {
    copy: {
      ...copyOf(edited(state, PLAIN)),
      base: PLAIN,
      functions: [WALK],
      baseFunctions: [WALK],
    },
  });
  const free = {
    ...held,
    run: null,
    programs: [saved(1, "Las", PLAIN), listed(held, 2)],
  };
  assert.equal(deleteRefusal(free, 7), null);
  const after = deleteFunction(free, 7).state;
  assert.deepEqual(after.functions, []);
  assert.deepEqual(copyOf(after).functions, []);
  assert.deepEqual(copyOf(after).baseFunctions, []);
});

test("„Teraz” of a journey names what the character does, its return and its death", () => {
  const state = setOff(camp());
  const shown = journeyShown(state);
  const { current } = state.journey;
  assert.deepEqual(nowAndNext(shown).now, {
    kind: "action",
    ruleId: 2,
    action: WANDER,
    minutesLeft: current.endMinute,
    minutes: current.endMinute,
  });
  const back = advanceJourney(
    aboutToEnter(state, 1, { q: 1, r: 0 }, { q: 0, r: 0 }),
    1,
  ).state;
  assert.ok(back.journey.completion, "precondition: the return");
  assert.deepEqual(nowAndNext(journeyShown(back)).now, {
    kind: "completion",
    text: "Postać wróciła do obozu",
  });
  const dead = withJourney(state, { death: { minute: 0, cause: "cold" } });
  assert.deepEqual(nowAndNext(journeyShown(dead)).now, {
    kind: "death",
    cause: "cold",
  });
});

test("„Potem” of a journey is the rule its character goes on with", () => {
  // At the camp nothing is left to explore, so the character wanders; on the next tile it explores.
  const state = frozen(setOff(camp()));
  const { current } = state.journey;
  assert.equal(current.activity.ruleId, 2, "precondition");
  const after = advanceJourney(state, current.endMinute).state.journey;
  assert.equal(after.minute, current.endMinute, "precondition: no discovery");
  assert.equal(after.current.activity.ruleId, 1, "precondition: another rule");
  assert.deepEqual(nowAndNext(journeyShown(state)).next, {
    kind: "rule",
    ruleId: 1,
    action: EXPLORE,
  });
});

test("„Potem” of a journey does not betray its return to the camp", () => {
  const state = aboutToEnter(setOff(camp()), 1, { q: 1, r: 0 }, { q: 0, r: 0 });
  assert.ok(
    advanceJourney(state, 1).state.journey.completion,
    "precondition: the return in the minute the step ends",
  );
  assert.deepEqual(nowAndNext(journeyShown(state)).next, {
    kind: "rule",
    ruleId: 1,
    action: EXPLORE,
  });
});

test("the signs at the rules of a journey are those of its own copy", () => {
  const program = programOf([rule(1, COLD, WANDER), rule(2, ALWAYS, EXPLORE)]);
  const state = acted(beside(), (shown) => setProgram(shown, program));
  const signs = ruleSigns(journeyShown(state));
  assert.equal(signs.judgement.winner.id, 2);
  assert.equal(signs.judgement.rules[1].bar, "unmet");
  assert.equal(signs.judgement.rules[2].bar, "go");
});

test("the turns of a fight on a journey are those its minutes bring, one by one", () => {
  const kick = programOf([rule(1, ALWAYS, { kind: "kick" })]);
  const state = setOff(camp(kick));
  const fought = frozen(
    withJourney(state, {
      current: null,
      activeCombat: { creatureId: "fox", attackMinute: 0, resolveMinute: 5 },
    }),
  );
  const shown = journeyShown(fought);
  const turns = encounterTurns(shown);
  const passed = advanceJourney(fought, 5);
  const { result } = passed.state.journey.lastCombat;
  assert.ok(result.exchanges.length > 0, "precondition: a fight of turns");
  assert.equal(turns.kind, "turns");
  assert.deepEqual(turns.result, result);
  assert.equal(turns.gearAfterTurns.length, result.exchanges.length);
  assert.deepEqual(nowAndNext(shown).now, {
    kind: "combat",
    creatureId: "fox",
  });
  assert.deepEqual(encounterTurns(journeyShown(state)), {
    kind: "noEncounter",
  });
});

test("a journey shows its own marks, and leaves those of the map run", () => {
  const contradictory = {
    connective: "all",
    parts: [COLD, { ...COLD, opposite: true }],
  };
  const program = programOf([
    rule(1, contradictory, WANDER),
    rule(2, ALWAYS, EXPLORE),
  ]);
  const state = acted(beside(program), (shown) =>
    setProgram(shown, { ...program, nextRuleId: 9 }),
  );
  assert.ok(state.ruleFaults.rules[1], "precondition: one in the map run");
  const passed = advanceJourney(state, 200).state;
  const shown = journeyShown(passed);
  assert.deepEqual(shown.ruleFaults, passed.journey.ruleFaults);
  assert.equal(standingMarks(shown, { kind: "copy" })[1].kind, "contradictory");
  assert.deepEqual(passed.ruleFaults, state.ruleFaults);
});

test("an act in a journey goes only on a journey, and one that changes nothing gives the very state", () => {
  const state = beside();
  assert.equal(
    inJourney(state, (shown) => setPaused(shown, false)).state.run,
    state.run,
  );
  const nothing = (shown) => ({ state: shown, events: [] });
  assert.equal(inJourney(state, nothing).state, state);
  assert.throws(() => inJourney(camp(), nothing), /there is no journey/);
  const dropped = (shown) => ({ state: { ...shown, run: null }, events: [] });
  assert.throws(() => inJourney(state, dropped), /left no journey/);
  // „Zakończ” of a map run needs a map run, which a journey is not.
  assert.throws(() => inJourney(state, end), /there is no map run/);

  const paused = acted(state, (shown) => setPaused(shown, true));
  assert.equal(paused.journey.paused, true);
});

test("the game after the acts of a journey is saved and loads back with them", () => {
  let state = acted(beside(USING, [WALK]), (shown) =>
    editFunctionInCopy(shown, 7, withCondition(WALK, 2, COLD)),
  );
  state = acted(state, (shown) => saveCopyAsNewProgram(shown, "Wędrowny"));
  state = acted(state, (shown) => setPaused(shown, true));
  const stamped = withSaveTime(setPaused(state, true).state, T);
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(stamped))));
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.journey, stamped.journey);
  assert.deepEqual(loaded.state.run, stamped.run);
});
