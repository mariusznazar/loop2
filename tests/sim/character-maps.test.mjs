// The maps each character of a team has completed itself: a manual map run pays its practice at its
// character's first completion of the map (D-489), an earning loop goes only on such a map (D-490),
// and the account's own solved maps keep opening maps and returning a use of the resurrection
// (D-190). Skraj lasu is solved at the start, which opens Las; a streak of 479 stands one game minute
// short of the completion of Las (D-133).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  restart,
  send,
  setProgram,
  settleCompletion,
} from "../../dist/browser/sim/game.js";
import { teamAfterDeath } from "../../dist/browser/sim/resurrection.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
const ALA = 1;
const OLA = 2;
const EXPLORE = { kind: "explore" };
const EXPLORING = programFromRules({
  condition: { kind: "always" },
  action: EXPLORE,
});
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };

/** A team of two characters, Ala and Ola, with Skraj lasu solved and a program that explores. */
function team() {
  let state = setProgram(withEdgeSolved(newKnowingGame()), EXPLORING).state;
  state = createCharacter(state, "Ala").state;
  return createCharacter(state, "Ola").state;
}

const sendToLas = (state, characterId) =>
  send(state, { mapId: "forest", characterId }, T0).state;

/**
 * The map run of `state` completed in one more game minute, holding `practice` of small item
 * gathering gathered before it.
 */
function completed(state, practice) {
  const run = state.run;
  return advanceMinutes(
    {
      ...state,
      run: {
        ...run,
        practice: { smallItemGathering: practice },
        body: { ...HEALTHY },
        streak: 479,
        current: {
          activity: { kind: "rule", ruleId: 1, action: EXPLORE },
          startMinute: run.minute,
          endMinute: run.minute + 1,
          stepTo: null,
        },
      },
    },
    1,
  ).state;
}

const characterOf = (state, id) =>
  state.team.characters.find((character) => character.id === id);
const gathered = (state, id) =>
  characterOf(state, id).skills.smallItemGathering.practice;

/** Ala has completed Las by hand, paid 7 of practice for it, and her map run has ended. */
function alaCompletedLas() {
  return end(completed(sendToLas(team(), ALA), 7)).state;
}

test("a manual map run of a map another character completed pays its character at that character's first completion of it, and returns no use of the resurrection", () => {
  // decision: D-489 "A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map."
  // decision: D-190 "The first completion of a map the account has not solved yet returns one use at once while the stock is not full, once for each map, the clock running on as it was, and a full stock stays full"
  const after = alaCompletedLas();
  assert.equal(gathered(after, ALA), 7);
  assert.deepEqual(characterOf(after, ALA).completedMaps, ["forest"]);
  assert.deepEqual(characterOf(after, OLA).completedMaps, []);
  assert.deepEqual(after.solvedMaps, ["forestEdge", "forest"]);

  // One use of the resurrection is spent: a first completion of an unsolved map would return it.
  const spent = {
    ...after,
    team: {
      ...after.team,
      resurrectionUsesSpent: 1,
      resurrectionNextReturnAtMs: T0 + 1,
    },
  };
  const sent = sendToLas(spent, OLA);
  assert.equal(sent.run.solvedMapRun, true, "the account has solved Las");
  assert.equal(sent.run.characterCompletedMap, false, "Ola has not");
  const done = completed(sent, 5);
  assert.ok(done.run.completion);
  assert.equal(gathered(done, OLA), 5);
  assert.equal(gathered(done, ALA), 7);
  assert.deepEqual(characterOf(done, OLA).completedMaps, ["forest"]);
  assert.deepEqual(done.solvedMaps, ["forestEdge", "forest"]);
  assert.equal(settleCompletion(done, T0).state, done);
});

test("a manual map run of a map its character has completed pays no practice, a restart after that completion included", () => {
  // invariant: solved-map-manual-run
  // decision: D-489 "A manual map run of a map its character has already completed pays no practice, whichever character completed the map first."
  // decision: D-214 "A map run restart after the completion by which its character first completed the map is a run of a map its character has completed: it takes its equipment from the chest and pays no practice."
  const first = completed(sendToLas(team(), ALA), 7);
  const restarted = restart(first).state;
  assert.equal(restarted.run.characterCompletedMap, true);
  const again = completed(restarted, 4);
  assert.ok(again.run.completion);
  assert.equal(gathered(again, ALA), 7);
  assert.deepEqual(characterOf(again, ALA).completedMaps, ["forest"]);

  // Ola completes Las after Ala, and her second run of it pays nothing either.
  const second = completed(sendToLas(end(again).state, OLA), 3);
  const third = completed(restart(second).state, 9);
  assert.ok(third.run.completion);
  assert.equal(gathered(third, OLA), 3);
});

test("a character starts an earning loop only on a map it has completed itself", () => {
  // decision: D-490 "A character runs an earning loop only on a map it has completed itself."
  const state = alaCompletedLas();
  const loopOf = (characterId) =>
    startLoop(state, { mapId: "forest", characterId }, T0).state;
  assert.equal(loopOf(OLA), state, "the account's solving is not Ola's");
  assert.equal(loopOf(ALA).loops[ALA].run.mapId, "forest");
});

test("a character keeps the maps it completed through a death that spends a use of the resurrection and one that takes its practice", () => {
  // decision: D-490 "A character runs an earning loop only on a map it has completed itself."
  const state = alaCompletedLas();
  const died = characterOf(state, ALA);
  const run = { gear: died.gear, gearPieces: died.gearPieces, wear: died.wear };
  for (const [usesSpent, kind] of [
    [0, "resurrectionUsed"],
    [3, "progressLost"],
  ]) {
    const standing = {
      ...state.team,
      resurrectionUsesSpent: usesSpent,
      resurrectionNextReturnAtMs: usesSpent === 0 ? null : T0 + 1,
    };
    const settled = teamAfterDeath(standing, died, {}, T0, run);
    assert.equal(settled.settlement.kind, kind);
    const after = { ...state, team: settled.team };
    assert.deepEqual(characterOf(after, ALA).completedMaps, ["forest"], kind);
    assert.equal(
      startLoop(after, { mapId: "forest", characterId: ALA }, T0).state.loops[
        ALA
      ].run.mapId,
      "forest",
      kind,
    );
  }
});

test("the maps each character completed and a manual map run's marks load back, and the loaded run pays or pays no practice as it would have", () => {
  // decision: D-214 "A manual map run is judged by the state when it starts, both whether its character has completed its map, which decides whether it pays practice (D-489), and whether the map is solved, which decides whether its completion returns a use of the resurrection (D-190), and it stays so to its end, on the screen after its end and after a load."
  const load = (state) => {
    const loaded = loadSavedGame(savedGame({ ...state, saveTimeMs: T0 }));
    assert.equal(loaded.ok, true);
    return { ...loaded.state, paused: false };
  };
  const ola = load(sendToLas(alaCompletedLas(), OLA));
  assert.deepEqual(characterOf(ola, ALA).completedMaps, ["forest"]);
  assert.equal(ola.run.characterCompletedMap, false);
  assert.equal(gathered(completed(ola, 5), OLA), 5);

  const alaAgain = load(sendToLas(alaCompletedLas(), ALA));
  assert.equal(alaAgain.run.characterCompletedMap, true);
  assert.equal(gathered(completed(alaAgain, 5), ALA), 7);
});
