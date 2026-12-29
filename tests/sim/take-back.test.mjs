// Expectations: D-492 (the take-back of a bought rank), D-200 (when the game takes a purchase), D-463
// (the count of the acts that erase a character's judgings) and D-310 (the reason of a rule) in
// foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  end,
  newGame,
  restart,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { branchRank, skillProgress } from "../../dist/browser/sim/skills.js";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

// A state with one character whose skill `skill` holds `practice`, every tree understood, and no map
// run going on. The character's other skills hold no practice and no rank.
function characterAt(skill, practice) {
  const state = createCharacter(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    "Ola",
  ).state;
  return {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.keys(SKILLS).map((id) => [
            id,
            { practice: id === skill ? practice : 0, ranks: {} },
          ]),
        ),
      })),
    },
  };
}

const character = (state, id = 1) =>
  state.team.characters.find((entry) => entry.id === id);

// The state with a map run going on, not paused and not ended, whose purchases are closed (D-200).
function withRunGoing(state) {
  const run = newMapRun(
    MAPS.forest,
    1,
    programFromRules(),
    { mapId: "forest", characterId: 1 },
    { skills: character(state).skills },
  ).run;
  return { ...state, run, paused: false };
}

// decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
test("a take-back returns the points of the last rank, and a branch with no rank left has no entry among the ranks", () => {
  const start = characterAt("smallItemGathering", 160);
  const points = (state) =>
    skillProgress(character(state).skills, "smallItemGathering").points;
  assert.equal(points(start), 3, "precondition: three points at practice 160");

  const twice = buyBranch(
    buyBranch(start, 1, "keenEye").state,
    1,
    "keenEye",
  ).state;
  assert.equal(branchRank(character(twice).skills, "keenEye"), 2);
  assert.equal(points(twice), 1);
  const once = takeBackBranch(twice, 1, "keenEye").state;
  assert.equal(branchRank(character(once).skills, "keenEye"), 1);
  assert.equal(points(once), 2, "the rank taken back gives its one point back");

  const none = takeBackBranch(once, 1, "keenEye").state;
  assert.equal(branchRank(character(none).skills, "keenEye"), 0);
  assert.equal(points(none), 3);
  assert.equal(
    Object.hasOwn(character(none).skills.smallItemGathering.ranks, "keenEye"),
    false,
    "a branch left with no rank has no entry among the ranks",
  );
});

// decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
test("a take-back is refused while a manual map run goes on, and changes nothing", () => {
  const bought = buyBranch(
    characterAt("smallItemGathering", 160),
    1,
    "keenEye",
  ).state;
  const going = withRunGoing(bought);
  assert.equal(takeBackBranch(going, 1, "keenEye").state, going);
});

// decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”"
test("a take-back in a paused map run is taken, and the run keeps the skills of its start", () => {
  const bought = buyBranch(
    characterAt("smallItemGathering", 160),
    1,
    "keenEye",
  ).state;
  const paused = { ...withRunGoing(bought), paused: true };
  const taken = takeBackBranch(paused, 1, "keenEye").state;
  assert.equal(branchRank(character(taken).skills, "keenEye"), 0);
  assert.equal(branchRank(taken.run.character.skills, "keenEye"), 1);
  assert.equal(character(taken).judgingResets, 1);
});

test("a take-back refuses an unknown character, an unknown branch, and a branch with no rank bought", () => {
  const state = characterAt("smallItemGathering", 160);
  assert.equal(takeBackBranch(state, 99, "keenEye").state, state);
  assert.equal(takeBackBranch(state, 1, "noSuchBranch").state, state);
  assert.equal(takeBackBranch(state, 1, "keenEye").state, state);
  assert.equal(character(state).judgingResets, 0);
});

test("the count of judging resets rises by one at each take-back, a purchase counts none, and the count never falls", () => {
  assert.equal(BRANCHES.keenEye.costs[0], 1, "precondition: a rank costs 1");
  let state = characterAt("smallItemGathering", 160);
  assert.equal(character(state).judgingResets, 0);
  state = buyBranch(state, 1, "keenEye").state;
  assert.equal(character(state).judgingResets, 0, "a purchase counts none");
  state = takeBackBranch(state, 1, "keenEye").state;
  assert.equal(character(state).judgingResets, 1);
  state = buyBranch(state, 1, "keenEye").state;
  assert.equal(character(state).judgingResets, 1, "the repurchase counts none");
  state = takeBackBranch(state, 1, "keenEye").state;
  assert.equal(character(state).judgingResets, 2);
});

test("the take-back changes the one character alone", () => {
  let state = characterAt("smallItemGathering", 160);
  state = buyBranch(state, 1, "keenEye").state;
  const others = state.team.characters.filter((entry) => entry.id !== 1);
  const after = takeBackBranch(state, 1, "keenEye").state;
  assert.deepEqual(
    after.team.characters.filter((entry) => entry.id !== 1),
    others,
  );
});

// Catches a take-back that removes every rank of the tree, as `ranks = {}` would: D-492 rejects one
// control that takes back every rank of a tree at once (its Verification names that as a violation).
test("a take-back of one branch keeps the other branch of its tree bought", () => {
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
  let state = characterAt("smallItemGathering", 280);
  assert.equal(
    skillProgress(character(state).skills, "smallItemGathering").points,
    4,
    "precondition: four points at practice 280",
  );
  state = buyBranch(state, 1, "keenEye").state;
  state = buyBranch(state, 1, "patrol").state;
  assert.equal(
    branchRank(character(state).skills, "patrol"),
    1,
    "precondition",
  );

  const taken = takeBackBranch(state, 1, "keenEye").state;
  assert.equal(branchRank(character(taken).skills, "keenEye"), 0);
  assert.equal(branchRank(character(taken).skills, "patrol"), 1);
  assert.equal(
    skillProgress(character(taken).skills, "smallItemGathering").points,
    1,
    "the rank of keenEye's one point comes back, and patrol's three stay spent",
  );
});

// Catches a take-back that acts on the first character of the team whatever the id, since the take-back
// names character 2 and character 1 holds no rank to take back.
test("a take-back names its character: it takes back the rank of character 2 and leaves character 1", () => {
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
  const start = characterAt("smallItemGathering", 160);
  const bought = buyBranch(start, 2, "keenEye").state;
  assert.equal(
    branchRank(character(bought, 2).skills, "keenEye"),
    1,
    "precondition",
  );
  assert.equal(
    branchRank(character(bought, 1).skills, "keenEye"),
    0,
    "precondition",
  );

  const taken = takeBackBranch(bought, 2, "keenEye").state;
  assert.equal(branchRank(character(taken, 2).skills, "keenEye"), 0);
  assert.equal(character(taken, 2).judgingResets, 1);
  assert.equal(character(taken, 1).judgingResets, 0);
  assert.deepEqual(
    character(taken, 1),
    character(bought, 1),
    "character 1 is as it was",
  );
});

test("a take-back refuses an unknown character even where a rank is bought, and changes nothing", () => {
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200), and the character gets back the points that rank cost, at no other cost."
  const bought = buyBranch(
    characterAt("smallItemGathering", 160),
    1,
    "keenEye",
  ).state;
  assert.equal(
    branchRank(character(bought).skills, "keenEye"),
    1,
    "precondition",
  );
  assert.equal(takeBackBranch(bought, 99, "keenEye").state, bought);
  assert.equal(branchRank(character(bought).skills, "keenEye"), 1);
});

const SENT = { mapId: "forest", characterId: 1 };

// Catches a take-back in the wait that reaches the map run going on or the one „Restart” starts, one
// that the next map run sent after „Zakończ” does not see, and a take-back that costs practice.
test("a rank taken back while the map run waits or has ended stays in it and in „Restart”, and the next map run starts without it", () => {
  // decision: D-492 "A rank taken back stops acting from the character's next map run, as a bought rank starts acting from it."
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces"
  const bought = buyBranch(
    characterAt("smallItemGathering", 160),
    1,
    "keenEye",
  ).state;
  const running = send(bought, SENT, 1).state;
  for (const [name, waiting] of [
    ["a pause", setPaused(running, true).state],
    [
      "a completion",
      { ...running, run: { ...running.run, completion: { minute: 1 } } },
    ],
    [
      "a death",
      {
        ...running,
        run: { ...running.run, death: { minute: 1, cause: "cold" } },
      },
    ],
  ]) {
    const taken = takeBackBranch(waiting, 1, "keenEye").state;
    assert.equal(branchRank(character(taken).skills, "keenEye"), 0, name);
    assert.equal(
      character(taken).skills.smallItemGathering.practice,
      160,
      `${name}: the practice stays`,
    );
    const restarted = restart(taken).state;
    assert.equal(
      branchRank(restarted.run.character.skills, "keenEye"),
      1,
      `${name}: „Restart” keeps the skills of the map run it replaces`,
    );
    const next = send(end(restarted).state, SENT, 2).state;
    assert.equal(branchRank(next.run.character.skills, "keenEye"), 0, name);
  }
});

// Catches a rule with the action of a branch taken back that the take-back removes from the program, or
// that reads no reason of its own.
test("a rule with the action of a branch taken back stays in the program and reads „gałąź niewykupiona”", () => {
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "patrol", resource: "berry" },
  });
  const start = setProgram(
    characterAt("smallItemGathering", 160),
    program,
  ).state;
  const bought = buyBranch(start, 1, "patrol").state;
  const holding = send(bought, SENT, 1).state;
  assert.notEqual(
    ruleSigns(holding).judgement.rules[1].reason,
    "gałąź niewykupiona",
    "precondition: with the branch bought the rule is in the repertoire",
  );

  const taken = takeBackBranch(end(holding).state, 1, "patrol").state;
  const without = send(taken, SENT, 2).state;
  assert.deepEqual(without.programs[0].program, holding.programs[0].program);
  assert.deepEqual(ruleSigns(without).judgement.rules[1], {
    bar: "blocked",
    reason: "gałąź niewykupiona",
  });
});
