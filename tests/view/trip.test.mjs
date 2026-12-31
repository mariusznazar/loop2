import assert from "node:assert/strict";
import test from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
  advanceMinutes,
  setPaused,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";
import {
  readTripCount,
  tripCount,
  tripChoices,
} from "../../dist/browser/view/trip-editor.js";
import {
  emptyLoopMark,
  entersLine,
  solvedRunText,
  tripTexts,
  tripWarnings,
} from "../../dist/browser/view/trip-lines.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";

const entry = (item, count) => ({ item, count });
const plan = {
  take: [entry("stick", 5)],
  bring: [entry("stick", 3), entry("berry", 4)],
};
function sent(tripPlan = plan) {
  let state = createCharacter(withEdgeSolved(newGame()), "Tester").state;
  // One practice in each skill, so that a death goes by the team's resurrection (D-190): the death
  // of a character with no practice uses none, whatever `died` puts on the team.
  state = {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.entries(character.skills).map(([id, skill]) => [
            id,
            { ...skill, practice: skill.practice + 1 },
          ]),
        ),
      })),
      chest: { pieces: { stick: 10 } },
    },
  };
  state = setProgram(state, { ...emptyProgram(), tripPlan }).state;
  return send(state, { mapId: "forest", characterId: 1 }, 23).state;
}

// Catches accepting an invalid draft, or excluding the current row's own item.
test("trip input rejects invalid counts and offers each list's unused items in supplied order", () => {
  // decision: D-181 "The game accepts an item once on each trip list, and the same item can stand on both lists"
  // decision: D-181 "A position's count is a safe integer from 1 up — at most 9007199254740991, the largest integer a saved game state holds exactly — and below that bound its upper range is left to reality's clipping of the plan"
  // Integers beyond the safe integers, which a saved game cannot hold (D-181).
  for (const text of [
    "",
    " ",
    "0",
    "-1",
    "2.4",
    "abc",
    "Infinity",
    "9007199254740992",
    "99999999999999999999",
    "1e20",
  ])
    assert.equal(tripCount(text), null);
  assert.equal(tripCount("9007199254740991"), 9007199254740991);
  assert.equal(tripCount("12"), 12);
  assert.equal(tripCount("1000000000"), 1000000000);
  // The number field's rule: a count is committed every time, also one equal to the count held (D-181).
  assert.deepEqual(readTripCount("12"), { value: 12, commit: true });
  assert.equal(readTripCount("0"), null);
  assert.equal(readTripCount("2.4"), null);
  assert.deepEqual(
    tripChoices(["stick", "berry", "moss"], [entry("berry", 2)]),
    ["stick", "moss"],
  );
  assert.deepEqual(
    tripChoices(["stick", "berry", "moss"], [entry("berry", 2)], "berry"),
    ["stick", "berry", "moss"],
  );
  assert.deepEqual(tripChoices([], []), []);
});

test("preview follows frozen inventory and available chest room, even after the copy changes", () => {
  // decision: D-186 "During a map run, below the backpack, „Wyniesie: {item} {count}, …” in `text-secondary` gives what completion in that game minute would put in the chest from the frozen bring list, clipped by the backpack, free chest room and the map's exit cap"
  // decision: D-186 "The line stands when the snapshot lists something or differs from the copy's bring list, reads „Wyniesie: nic” when that transfer is empty, and disappears after death and completion"
  let state = sent();
  assert.deepEqual(tripTexts(state), {
    deposited: null,
    preview: "Wyniesie: patyk 3",
  });
  state = setProgram(state, {
    ...state.run.copy.program,
    tripPlan: { take: [], bring: [entry("berry", 4)] },
  }).state;
  assert.equal(tripTexts(state).preview, "Wyniesie: patyk 3");
  const crowded = {
    ...state,
    team: { ...state.team, chest: { pieces: { moss: 59 } } },
  };
  assert.equal(tripTexts(crowded).preview, "Wyniesie: patyk 1");
  const empty = sent({ take: [], bring: [] });
  assert.equal(tripTexts(empty).preview, null);
  const changed = setProgram(empty, {
    ...empty.run.copy.program,
    tripPlan: plan,
  }).state;
  assert.equal(tripTexts(changed).preview, "Wyniesie: nic");
  assert.equal(
    tripTexts({ ...state, run: { ...state.run, death: "cold" } }).preview,
    null,
  );
  assert.deepEqual(tripTexts(newGame()), {
    deposited: null,
    preview: null,
  });
});

test("completion keeps actual deposit text while later editing cannot change it", () => {
  // decision: D-185 "After completion the line „Do skrzynki: {item} {count}, ….” or „Do skrzynki nic nie trafiło.” in `text-secondary` stands in the section of the end-of-run window (D-368) saying what the end gave, until „Restart” or „Zakończ”"
  // decision: D-186 "The line stands when the snapshot lists something or differs from the copy's bring list, reads „Wyniesie: nic” when that transfer is empty, and disappears after death and completion"
  let state = sent();
  state = advanceMinutes(
    { ...state, run: { ...state.run, streak: 479 } },
    1,
  ).state;
  assert.deepEqual(tripTexts(state), {
    deposited: "Do skrzynki: patyk 3.",
    preview: null,
  });
  state = setProgram(state, emptyProgram()).state;
  assert.equal(tripTexts(state).deposited, "Do skrzynki: patyk 3.");
  const empty = sent({ take: [], bring: [] });
  assert.equal(
    tripTexts(
      advanceMinutes({ ...empty, run: { ...empty.run, streak: 479 } }, 1).state,
    ).deposited,
    "Do skrzynki nic nie trafiło.",
  );
});

test("map warning appears below desired load and backpack capacity, including a zero map cap", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} miejsc.” in `warning`, „miejsc” taking the form its number asks for, stands when its entry cap is below the smaller of the places that the things of the take list of that character's chosen program take together, without the items the map's list keeps out (D-187), and the height of the character's backpack (D-64)"
  // decision: D-188 "The same line stands on the screen of a map run beside „Restart” for the current copy and map; when the backpack's height itself clips the plan and the map does not, this line is absent"
  assert.deepEqual(tripWarnings(plan, 15, MAPS.forest), []);
  assert.deepEqual(tripWarnings(plan, 3, { ...MAPS.forest, carryIn: 3 }), []);
  assert.deepEqual(tripWarnings(plan, 15, { ...MAPS.forest, carryIn: 5 }), []);
  assert.deepEqual(tripWarnings(plan, 15, { ...MAPS.forest, carryIn: 0 }), [
    "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 0 miejsc.",
  ]);
});

// Catches a line that compares the entry cap with the pieces the take list names instead of their places,
// and one that leaves „miejsc” in one form whatever the number.
test("the map warning stands for a thing of more than one place, „miejsce” in the form its number asks for", (t) => {
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} miejsc.” in `warning`, „miejsc” taking the form its number asks for, stands when its entry cap is below the smaller of the places that the things of the take list of that character's chosen program take together, without the items the map's list keeps out (D-187), and the height of the character's backpack (D-64)"
  ITEMS.wolfHide.places = 5;
  t.after(() => delete ITEMS.wolfHide.places);
  const carcass = { take: [entry("wolfHide", 1)], bring: [] };
  const warnings = (carryIn) =>
    tripWarnings(carcass, 15, { ...MAPS.forest, carryIn });
  assert.deepEqual(warnings(5), []);
  assert.deepEqual(warnings(4), [
    "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 4 miejsca.",
  ]);
  assert.deepEqual(warnings(1), [
    "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 1 miejsce.",
  ]);
});

// D-180, D-189: the line names what a send takes, which is the cut the send makes.
// Catches a line that writes the take list as asked, not as cut; and an empty take that stands
// without „nic”.
test("the enter line gives what a send takes, cut by the chest, the capacity and the entry cap", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warnings of D-188 and D-327"
  // decision: D-180 "The page of a map shows what of the plan enters"
  const take = (...entries) => ({ take: entries, bring: [] });
  const stocked = { pieces: { stick: 10, berry: 10 } };
  assert.equal(
    entersLine(
      take(entry("stick", 6), entry("berry", 4)),
      stocked,
      15,
      MAPS.forest,
    ),
    "Wejdzie: patyk 6, jagoda 4",
  );
  // The chest holds no berry: the berry is not taken, so it is not listed.
  assert.equal(
    entersLine(
      take(entry("stick", 6), entry("berry", 4)),
      { pieces: { stick: 10 } },
      15,
      MAPS.forest,
    ),
    "Wejdzie: patyk 6",
  );
  assert.equal(
    entersLine(take(entry("stick", 6)), { pieces: {} }, 15, MAPS.forest),
    "Wejdzie: nic",
  );
  // The entry cap of 3 cuts the stick to 3 and leaves the berry nothing.
  assert.equal(
    entersLine(take(entry("stick", 6), entry("berry", 4)), stocked, 15, {
      ...MAPS.forest,
      carryIn: 3,
    }),
    "Wejdzie: patyk 3",
  );
  assert.equal(entersLine(take(), stocked, 15, MAPS.forest), "Wejdzie: nic");
});

// D-326: a program whose bring list is empty earns nothing for the chest, so the earning loop mark
// stands; a list with an item in it does not. Catches the mark on a non-empty list, and no mark on
// an empty one.
test("the earning loop mark stands when the bring list is empty, and only then", () => {
  // decision: D-326 "Where the bring list of the program picked is empty"
  assert.equal(
    emptyLoopMark({ take: [entry("stick", 5)], bring: [] }),
    "Pętla nic nie zarobi do skrzynki",
  );
  assert.equal(emptyLoopMark({ take: [], bring: [entry("stick", 3)] }), null);
  assert.equal(
    emptyLoopMark({ take: [entry("stick", 5)], bring: [entry("stick", 3)] }),
    null,
  );
});

const SOLVED_LINE =
  "Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.";

/**
 * A run on a map its character had completed before it started, the bring list set so the preview has
 * text.
 */
function solvedSent() {
  const unmarked = sent();
  return send(
    completedByAll({
      ...unmarked,
      run: null,
      solvedMaps: ["forestEdge", "forest"],
    }),
    { mapId: "forest", characterId: 1 },
    23,
  ).state;
}

/** A run on a map the account solved before it started and the character has not completed. */
function solvedByAnotherSent() {
  const unmarked = sent();
  return send(
    { ...unmarked, run: null, solvedMaps: ["forestEdge", "forest"] },
    { mapId: "forest", characterId: 1 },
    23,
  ).state;
}
// The minute is set with the streak and the record, as the load admits a streak no longer than the
// run and game minutes by action that sum to the minute: 479 minutes of waiting, a streak of 479.
const completed = (state) =>
  advanceMinutes(
    {
      ...state,
      run: {
        ...state.run,
        minute: 479,
        streak: 479,
        longestStreak: 479,
        minutesByAction: { ...state.run.minutesByAction, wait: 479 },
      },
    },
    1,
  ).state;
/**
 * The state's run played on to the character's death and settled at the real moment 1_000, with
 * `usesSpent` uses of the team's resurrection spent before the death; a spent use returns at the
 * moment 9_000_000, after the settlement.
 */
function died(state, usesSpent) {
  let dying = {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: usesSpent,
      resurrectionNextReturnAtMs: usesSpent > 0 ? 9_000_000 : null,
    },
  };
  for (let round = 0; round < 50 && !mapRunEnded(dying.run); round += 1)
    dying = advanceMinutes(setPaused(dying, false).state, 5000).state;
  assert.ok(dying.run.death, "precondition: the run ended in a death");
  return settleDeath(dying, 1_000).state;
}

// Catches a map-run screen that shows the deposit or the settlement in the world area, which the
// window of the end holds (D-185, D-216, D-311), or that shows the solved-map line (D-215) on a run
// that does pay; the lines the world area reads for the six screens of a map run.
test("the six screens of a map run give the world area the solved-map line and the preview, and no deposit and no settlement", () => {
  // decision: D-215 "On the screen of a manual run of a map its character has already completed, from game minute zero until „Restart” or „Zakończ”, below the body row and the backpack and above the line of the practice of the run (D-201), the line „Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.” stands in `text-secondary`"
  // decision: D-214 "A manual map run is judged by the state when it starts, both whether its character has completed its map, which decides whether it pays practice (D-489), and whether the map is solved, which decides whether its completion returns a use of the resurrection (D-190), and it stays so to its end, on the screen after its end and after a load."
  // decision: D-186 "During a map run, below the backpack, „Wyniesie: {item} {count}, …” in `text-secondary` gives what completion in that game minute would put in the chest from the frozen bring list, clipped by the backpack, free chest room and the map's exit cap"
  // decision: D-186 "The line stands when the snapshot lists something or differs from the copy's bring list, reads „Wyniesie: nic” when that transfer is empty, and disappears after death and completion"
  // decision: D-311 "After a character's death or a completion that window (D-368) stands in place of this screen"
  const lines = (state) => ({
    solved: solvedRunText(state),
    preview: tripTexts(state).preview,
  });

  // going on, unmarked run: the preview alone
  assert.deepEqual(lines(sent()), {
    solved: null,
    preview: "Wyniesie: patyk 3",
  });
  // going on, a map another character completed: no line, the run pays this one (D-489)
  assert.deepEqual(lines(solvedByAnotherSent()), {
    solved: null,
    preview: "Wyniesie: patyk 3",
  });
  // going on, marked run: the solved line, and the preview of what the run brings out (D-189)
  assert.deepEqual(lines(solvedSent()), {
    solved: SOLVED_LINE,
    preview: "Wyniesie: patyk 3",
  });
  // completion, unmarked: no line of the deposit in the world area
  assert.deepEqual(lines(completed(sent())), { solved: null, preview: null });
  // completion, marked: the solved line alone
  assert.deepEqual(lines(completed(solvedSent())), {
    solved: SOLVED_LINE,
    preview: null,
  });
  // death, unmarked: no line of the settlement in the world area
  assert.deepEqual(lines(died(sent(), 0)), { solved: null, preview: null });
  assert.deepEqual(lines(died(sent(), BALANCE.resurrectionUses)), {
    solved: null,
    preview: null,
  });
  // death, marked: the solved line alone
  assert.deepEqual(lines(died(solvedSent(), 0)), {
    solved: SOLVED_LINE,
    preview: null,
  });
});

// Catches a screen that reads the settlement from anything but the state's own record: a death
// not yet settled has no settlement, and a loaded game holds the same record, which the window of the
// end reads after a load too (D-216).
test("a death not yet settled has no settlement record, and a loaded game holds the same record and the same lines", () => {
  // decision: D-214 "A manual map run is judged by the state when it starts, both whether its character has completed its map, which decides whether it pays practice (D-489), and whether the map is solved, which decides whether its completion returns a use of the resurrection (D-190), and it stays so to its end, on the screen after its end and after a load."
  const unsettled = sent();
  const dying = { ...unsettled, run: { ...unsettled.run, death: "cold" } };
  assert.equal(dying.run.deathSettlement, null);
  assert.equal(newGame().run, null);
  assert.equal(solvedRunText(newGame()), null);
  assert.equal(
    died(solvedSent(), 0).run.deathSettlement.kind,
    "resurrectionUsed",
  );
  assert.equal(
    died(sent(), BALANCE.resurrectionUses).run.deathSettlement.kind,
    "progressLost",
  );
  for (const state of [
    died(solvedSent(), 0),
    died(sent(), BALANCE.resurrectionUses),
    completed(solvedSent()),
    solvedSent(),
  ]) {
    // D-248: every document is stamped, and the load refuses one that is not.
    const loaded = loadSavedGame(savedGame(withSaveTime(state, 9_000_000)));
    assert.equal(loaded.ok, true, String(state.run.completion?.minute));
    assert.deepEqual(solvedRunText(loaded.state), solvedRunText(state));
    assert.deepEqual(
      loaded.state.run.deathSettlement,
      state.run.deathSettlement,
    );
    assert.deepEqual(tripTexts(loaded.state), tripTexts(state));
  }
});
