// „Zostaw co najmniej” (D-1008): the player's act that sets how many pieces of a kind the camp leaves in
// the team's chest, and the map run and the earning loop, which do not read that number.
import assert from "node:assert/strict";
import { test } from "node:test";
import { setLeaveAtLeast } from "../../dist/browser/sim/chest-leave.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;

/** A new game with `numbers` as what the camp leaves in the chest. */
function leaving(numbers) {
  const state = newKnowingGame();
  return { ...state, camp: { ...state.camp, leaveAtLeast: numbers } };
}

// Catches a bound off by one and a number for one kind that takes another's away.
test("the number is set for the kind it names, from 0 to the 60 places the chest holds, and 0 takes its entry away", () => {
  const state = leaving({ stick: 3 });
  for (const [item, count, expected] of [
    ["berry", 1, { stick: 3, berry: 1 }],
    ["berry", 60, { stick: 3, berry: 60 }],
    // A kind kept piece by piece has one number for the kind too.
    ["flint", 2, { stick: 3, flint: 2 }],
    ["stick", 5, { stick: 5 }],
    ["stick", 0, {}],
  ]) {
    const result = setLeaveAtLeast(state, item, count);
    assert.deepEqual(
      result.state.camp.leaveAtLeast,
      expected,
      `${item} ${count}`,
    );
    assert.deepEqual(result.events, [], `${item} ${count}`);
  }
  assert.deepEqual(state.camp.leaveAtLeast, { stick: 3 });
});

test("a number out of range or not whole, an unknown item and the number that stands give back the very state", () => {
  const state = leaving({ stick: 3 });
  for (const [item, count] of [
    ["stick", -1],
    ["stick", 61],
    ["stick", 2.5],
    ["stick", Number.NaN],
    ["stick", 3],
    ["berry", 0],
    ["gold", 4],
    ["toString", 4],
  ])
    assert.equal(
      setLeaveAtLeast(state, item, count).state,
      state,
      `${item} ${count}`,
    );
});

// Catches a sending cut to what lies above the number.
test("a map run and an earning loop take from the chest the pieces the number would leave", () => {
  // decision: D-1008 "That number binds the camp alone, and map runs and earning loops take from the chest without it."
  let state = createCharacter(newKnowingGame(), "Ala").state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    programs: state.programs.map((saved) => ({
      ...saved,
      program: {
        ...saved.program,
        tripPlan: { take: [{ item: "berry", count: 10 }], bring: [] },
      },
    })),
    team: { ...state.team, chest: { pieces: { berry: 10 } } },
  });
  state = setLeaveAtLeast(state, "berry", 10).state;
  assert.deepEqual(state.camp.leaveAtLeast, { berry: 10 }, "precondition");
  const order = { mapId: "forest", characterId: 1 };
  for (const [name, start] of Object.entries({ send, startLoop })) {
    const next = start(state, order, T0).state;
    assert.equal(next.team.chest.pieces.berry ?? 0, 0, name);
  }
});
