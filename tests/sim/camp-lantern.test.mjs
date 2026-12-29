// „Rozpal latarenką — ognisko” at the camp: its place in the lists of a camp program, who carries
// it out, what it takes from the chest at its end and when it gives nothing (D-474, D-560, D-992,
// D-1004, D-1007, D-1016).
import {
  campCharacter,
  campEntry,
  campProgramsOf,
  campStore,
  flint,
  rule,
} from "./camp-fixture.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { campLanded } from "../../dist/browser/sim/camp-landing.js";
import { campPick, campProgramFor } from "../../dist/browser/sim/camp-pick.js";
import { fitsCamp } from "../../dist/browser/sim/camp-programs.js";
import { CAMP_ACTIONS } from "../../dist/browser/sim/data/camp-programs.js";
import { createCharacter, withSaveTime } from "../../dist/browser/sim/game.js";
import { catchUp, passLoops } from "../../dist/browser/sim/loop.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";
import { frozen } from "./frozen.mjs";

const LIGHT = { kind: "lanternCampfire" };
const EAT = { kind: "eat", item: "berry" };

const FIRE = (noEnergy) => ({ kind: "fire", noEnergy });

/** A piece of the lantern that has borne `wear` of its 20 uses. */
const lantern = (wear = 0) => ({
  kind: "lantern",
  numbers: { uses: 20 },
  wear,
});

/** A chest with `sticks` and the lanterns given, in the order they came into it. */
const chestOf = (sticks, lanterns, options = {}) =>
  campStore(
    {
      ...(sticks > 0 && { stick: sticks }),
      ...(lanterns.length > 0 && { lantern: lanterns.length }),
    },
    { chestPieces: lanterns, ...options },
  );

const cook = () => campCharacter("cook");

const ending = () =>
  campEntry({ current: { action: LIGHT, minutes: 5, minutesLeft: 1 } });

const land = (store, who = cook()) => campLanded(store, who, ending());

function assertNothing(store, reason) {
  const who = cook();
  const result = land(store, who);
  assert.deepEqual(result.store, store);
  assert.deepEqual(result.character, who);
  assert.deepEqual(result.camp, { ...ending(), current: null });
  assert.deepEqual(result.practice, {});
  assert.deepEqual(result.reason, reason);
}

/** A game with a camp program of the rules given assigned to `who`. */
function assigned(who, ...rules) {
  const { programs, campPrograms } = campProgramsOf([{ rules }]);
  const game = newKnowingGame();
  return {
    ...game,
    programs: [...game.programs, ...programs],
    campPrograms: { [who.id]: campPrograms[1] },
  };
}

const startedBy = (who, store) => {
  const program = campProgramFor(assigned(who, rule(LIGHT), rule(EAT)), who);
  return campPick(store, who, campEntry(), program);
};

// Catches the action off the closed list, at another place in it, or with the words of a map.
test("a camp program may hold the lighting with a lantern, right after that with a flint", () => {
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”"
  const kinds = Object.keys(CAMP_ACTIONS);
  assert.equal(kinds[kinds.indexOf("flintCampfire") + 1], LIGHT.kind);
  assert.equal(
    CAMP_ACTIONS.lanternCampfire.description,
    "Zapala ognisko w obozie latarenką.",
  );
  assert.equal(fitsCamp(programWithRules([rule(LIGHT)])), true);
});

// Catches a mage that lights with a lantern or stops at its rule, and a craftsman or cook refused.
test("a character with no nature energy lights with the lantern, the mage goes on to the next rule", () => {
  // decision: D-560 "„Rozpal latarenką — ognisko”, an action of the group „Ogień” too, is open to every archetype with no nature energy that has the skill it grows"
  const store = chestOf(3, [lantern()]);
  for (const archetype of ["cook", "craftsman"])
    assert.deepEqual(startedBy(campCharacter(archetype), store), {
      action: LIGHT,
      minutes: 5,
    });
  const mage = startedBy(campCharacter("elementalMage"), {
    ...store,
    chest: { pieces: { ...store.chest.pieces, berry: 1 } },
  });
  assert.deepEqual(mage.action, EAT);
});

// Catches a start without the sticks or the lantern, or the one the player leaves taken.
test("a lack of the sticks or of the lantern stops the work with the stop of the fire", () => {
  // decision: D-1004 "Lighting the campfire with a lantern is work that brings the fire back too, and it takes the lantern that came to the chest first (D-474)."
  for (const store of [
    chestOf(1, [lantern()]),
    chestOf(2, []),
    chestOf(2, [lantern()], { leave: { lantern: 1 } }),
    chestOf(2, [lantern()], { leave: { stick: 1 } }),
  ]) {
    const who = cook();
    const program = campProgramFor(assigned(who, rule(LIGHT)), who);
    assert.deepEqual(
      campPick(store, who, campEntry(), program),
      FIRE(false),
      JSON.stringify(store),
    );
  }
});

// Catches the wrong lantern worn, more than one use, the sticks not taken, or the fire of a map.
test("a lighting takes 2 sticks and one use of the lantern that came first", () => {
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first"
  const store = frozen(chestOf(3, [lantern(10), lantern()]));
  const result = land(store);
  assert.deepEqual(result.store.chest.pieces, { stick: 1, lantern: 2 });
  assert.deepEqual(result.store.chestPieces, [lantern(11), lantern()]);
  assert.equal(result.store.campfireMinutes, 480);
  assert.equal(result.reason, null);
  assert.deepEqual(result.practice, { campfireCrafting: 1 });
});

// Catches a lantern that stays with no use left, goes a use too soon, or takes another with it.
test("a lantern is gone after the lighting that takes its last use, and not before", () => {
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  for (const [wear, pieces, chest] of [
    [18, [lantern(19), lantern()], { lantern: 2 }],
    [19, [lantern()], { lantern: 1 }],
  ]) {
    const result = land(chestOf(2, [lantern(wear), lantern()]));
    assert.deepEqual(result.store.chestPieces, pieces, `worn ${wear}`);
    assert.deepEqual(result.store.chest.pieces, chest, `worn ${wear}`);
    assert.equal(result.store.campfireMinutes, 480);
  }
  const last = land(chestOf(2, [lantern(19)]));
  assert.deepEqual(last.store.chest.pieces, {});
  assert.deepEqual(last.store.chestPieces, []);
});

// Catches sticks taken for a lantern that is gone, or a lighting of a fire that burns.
test("a lighting that lacks the lantern or the sticks at its end takes nothing", () => {
  // decision: D-1004 "Where something that a making or a lighting with a lantern takes is lacking as it ends, nothing comes of it and nothing is taken."
  assertNothing(chestOf(2, []), FIRE(false));
  assertNothing(chestOf(1, [lantern()]), FIRE(false));
  assertNothing(
    chestOf(2, [lantern()], { leave: { lantern: 1 } }),
    FIRE(false),
  );
  assertNothing(chestOf(2, [lantern()], { fire: 1 }), null);
});

// Catches the lantern worn by the end of work that is no lighting with it.
test("the end of other work of the camp takes nothing from a lantern in the chest", () => {
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  for (const action of [
    { kind: "feedCampfire", item: "stick" },
    { kind: "craft", item: "torch" },
  ]) {
    const store = chestOf(3, [lantern(10)], { fire: 100 });
    store.chest.pieces.fiber = 3;
    const current = { action, minutes: 5, minutesLeft: 1 };
    const result = campLanded(store, cook(), campEntry({ current }));
    assert.equal(result.reason, null, "precondition: the work took hold");
    assert.ok(result.store.chest.pieces.stick < 3, "precondition");
    assert.deepEqual(result.store.chestPieces, [lantern(10)], action.kind);
  }
});

// Catches a lighting with a flint that burns the lantern of the chest beside the flint.
test("a lighting with a flint takes a use of the flint and nothing from a lantern in the chest", () => {
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  const store = campStore(
    { stick: 9, flint: 1, lantern: 1 },
    { chestPieces: [lantern(10), flint()] },
  );
  const current = {
    action: { kind: "flintCampfire" },
    minutes: 5,
    minutesLeft: 1,
  };
  const result = campLanded(store, cook(), campEntry({ current }));
  assert.equal(result.store.campfireMinutes, 480);
  assert.deepEqual(result.store.chestPieces, [lantern(10), flint({ wear: 1 })]);
});

// Catches a use taken from a lantern for the time it lies in the chest.
test("a lantern loses nothing lying in the chest while the fire burns", () => {
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  const state = cookAtCamp({ sticks: 0, fire: 100 });
  const passed = passLoops(state, S, S + 30 * 60_000).state;
  assert.deepEqual(passed.team.chestPieces, [lantern()]);
  assert.equal(passed.camp.campfireMinutes, 70);
});

const S = 1_760_000_800_000;

/** A saved game with a cook at the camp that lights with the lantern, its chest as given. */
function cookAtCamp({ sticks, fire = 0 }) {
  const made = createCharacter(newKnowingGame(), "Ala", "cook").state;
  const camp = campProgramsOf([{ rules: [rule(LIGHT)] }]);
  return withSaveTime(
    {
      ...made,
      programs: [...made.programs, ...camp.programs],
      nextProgramId: 40,
      campPrograms: camp.campPrograms,
      camp: {
        campfireMinutes: fire,
        leaveAtLeast: {},
        characters: { 1: campEntry({ satiety: 100 }) },
        report: [],
      },
      team: {
        ...made.team,
        chest: {
          pieces: { lantern: 1, ...(sticks > 0 && { stick: sticks }) },
        },
        chestPieces: [lantern()],
      },
    },
    S,
  );
}

// Catches an absence that wears the lantern or burns the fire otherwise than the open game does.
test("the catch-up gives the chest and the campfire of a running game", () => {
  const state = cookAtCamp({ sticks: 4 });
  const minutes = 500;
  let running = state;
  let clockMs = S;
  for (let minute = 0; minute < minutes; minute += 1) {
    const passed = passLoops(running, clockMs, clockMs + 60_000);
    running = passed.state;
    clockMs = passed.clockMs;
  }
  const caught = catchUp(state, S + minutes * 60_000).state;
  assert.equal(caught.team.chest.pieces.stick ?? 0, 0);
  assert.deepEqual(caught.team.chestPieces, [lantern(2)]);
  assert.deepEqual(caught.team.chest, running.team.chest);
  assert.deepEqual(caught.team.chestPieces, running.team.chestPieces);
  assert.equal(caught.camp.campfireMinutes, running.camp.campfireMinutes);
});
