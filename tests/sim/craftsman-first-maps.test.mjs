import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, programOf } from "../../dist/browser/sim/game.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { backpackCap, newBackpack } from "../../dist/browser/sim/character.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { movedToBackpack } from "../../dist/browser/sim/pieces.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { sendTake } from "../../dist/browser/sim/trip.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import {
  craft,
  forestBest,
  itemBelow,
  program,
} from "./reference-programs.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

// invariant: craftsman-first-maps
// The craftsman with one stone in its trip plan passes Skraj lasu and Las by the mage's survival
// skills, without a spell: on the judging's twelve seeds (D-439) each map is solved on at least one
// seed, and on the first such seed every fire is struck with „Skrzesaj” by a flint the run made, and
// no action paid with nature energy is carried out (D-560). The program is forestBest with
// „Skrzesaj — ognisko” in the place of „Zapal — ognisko” and the rule „Wytwórz — krzesiwo”, which the
// backpack with fewer than one flint starts (D-560, D-63). The expected results are not the code's:
// a flint lit before it is made, or a fire lit by a spell, would break the sentences above.

const EDGE = "forestEdge";
const LAS = "forest";
const LISTED = 1;
const SKRZESAJ_OGNISKO = { kind: "flintCampfire" };

// The derived program: the groups of forestBest, one rule changed and one rule added. The rule of
// lighting by the spell becomes the flint's lighting, and the rule of making the flint comes before it,
// where the backpack holds fewer than one flint; the trip plan takes one stone and brings out what
// forestBest brings.
const CRAFTSMAN_PROGRAM = program({
  take: [["stone", 1]],
  bring: forestBest.tripPlan.bring.map(({ item, count }) => [item, count]),
  groups: forestBest.groups.map((group) => ({
    name: group.name,
    when: group.condition,
    rules: group.rules.flatMap(({ condition, action }) =>
      action.kind === "lightCampfire"
        ? [
            [itemBelow("flint", 1), craft("flint")],
            [condition, SKRZESAJ_OGNISKO],
          ]
        : [[condition, action]],
    ),
  })),
});

/** A knowing game with one character of `archetype`, the chest `pieces`, and the list's program. */
function gameWith(archetype, programOfTest, pieces) {
  let state = createCharacter(newKnowingGame(), "Postać", archetype).state;
  state = editProgram(state, LISTED, programOfTest).state;
  return completedByAll({
    ...state,
    solvedMaps: [EDGE],
    team: { ...state.team, chest: { pieces } },
  });
}

/**
 * One seed of the judging, run the way `judgeOnSeeds` runs it, with the events of every minute kept.
 * The set-up is copied from the judging so that the events can be read; the test checks that its end
 * agrees with the judging's result for the same seed.
 */
function runSeed(state, mapId, characterId, seed) {
  const map = MAPS[mapId];
  const character = state.team.characters.find(
    (listed) => listed.id === characterId,
  );
  const chosen = state.programs[LISTED - 1].program;
  const equipment = sendTake(
    chosen.tripPlan,
    state.team.chest,
    backpackCap(character),
    map,
  );
  const backpack = newBackpack();
  for (const { item, count } of equipment) backpack[item] = count;
  const { backpackPieces } = movedToBackpack(state.team.chestPieces, equipment);
  const running = programOf(
    state,
    chosen,
    character.id,
    character.skills,
    suppressedOn(mapId),
  );
  const started = newMapRun(
    map,
    seed,
    running,
    { mapId, characterId: character.id },
    {
      traits: { ...character.traits },
      skills: character.skills,
      backpack,
      gear: character.gear,
      wear: character.wear,
      backpackPieces,
      gearPieces: character.gearPieces,
      hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
    },
  );
  let run = started.run;
  const events = [...started.events];
  while (!mapRunEnded(run) && run.minute < BALANCE.judgingCapMinutes) {
    const stepped = stepMinute(run, map, running);
    run = stepped.run;
    events.push(...stepped.events);
  }
  return { run, events };
}

/** The rule activities started in a seed's run, in order, as the events give them. */
function startedActions(events) {
  return events
    .filter((event) => event.kind === "activityStarted")
    .filter((event) => event.activity.kind === "rule")
    .map((event) => event.activity.action);
}

for (const mapId of [EDGE, LAS]) {
  test(`a craftsman with one stone passes ${mapId} by a flint of its own, with no spell`, () => {
    // The craftsman's start is set by the Understanding and the team as the game gives them; the
    // mage's judging of the same program is only counted in the report, not here.
    const state = gameWith("craftsman", CRAFTSMAN_PROGRAM, { stone: 1 });
    const characterId = state.team.characters[0].id;
    const judged = judgeOnSeeds(state, {
      mapId,
      characterId,
      programId: LISTED,
    }).results;
    const solvedSeeds = BALANCE.judgingSeeds.filter(
      (_seed, index) => judged[index].kind === "solved",
    );
    assert.ok(
      solvedSeeds.length >= 1,
      `the craftsman solves ${mapId} on no seed of the judging`,
    );

    const seed = solvedSeeds[0];
    const { run, events } = runSeed(state, mapId, characterId, seed);

    // The run the test reads is the judging's run of the same seed (D-439).
    assert.ok(run.completion, `seed ${seed} of ${mapId} is solved in the run`);
    assert.equal(
      run.hasNatureEnergy,
      false,
      "the craftsman has no nature energy",
    );

    let flintsMade = 0;
    let firesStruck = 0;
    for (const event of events) {
      if (event.kind === "activityFinished" && event.activity.kind === "rule") {
        const action = event.activity.action;
        if (action.kind === "craft" && action.item === "flint") flintsMade += 1;
      }
      if (event.kind === "activityStarted" && event.activity.kind === "rule") {
        const { kind } = event.activity.action;
        // The fires are lit by „Skrzesaj” alone, and no action paid with nature energy starts.
        assert.equal(
          ACTIONS[kind].natureEnergy,
          undefined,
          `${kind} at minute ${event.minute} is paid with nature energy`,
        );
        if (kind === "flintCampfire") {
          assert.ok(
            flintsMade > 0,
            `a fire struck at minute ${event.minute} before any flint was made in the run`,
          );
          firesStruck += 1;
        }
      }
    }
    assert.ok(firesStruck > 0, "the run lit a fire with its flint");
    assert.ok(
      startedActions(events).some((action) => action.kind === "craft"),
      "the run made the flint it struck with",
    );
  });
}

test("the seeds of the judging are the twelve fixed seeds, and the run of a seed agrees with its judging", () => {
  assert.deepEqual(
    BALANCE.judgingSeeds,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
  const state = gameWith("craftsman", CRAFTSMAN_PROGRAM, { stone: 1 });
  const characterId = state.team.characters[0].id;
  const judged = judgeOnSeeds(state, {
    mapId: EDGE,
    characterId,
    programId: LISTED,
  }).results;
  const firstSeed = BALANCE.judgingSeeds[0];
  const { run } = runSeed(state, EDGE, characterId, firstSeed);
  assert.equal(
    judged[0].kind === "solved",
    run.completion !== null && run.completion !== undefined,
  );
});
