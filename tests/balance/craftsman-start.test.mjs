import assert from "node:assert/strict";
import { test } from "node:test";
import { makeState, startOf } from "../../balance/engine.mjs";

// The balance instrument's start of a craftsman, the case of `tests/sim/craftsman-run.test.mjs`, and
// of a cook: a character without nature energy holds no „Energia natury” rule, whatever number it asks
// for (D-175), and the instrument starts its map run as the game does (D-427). The rule is stored
// with 101, past the editor's range of 0 to 100 (D-376), as a saved program may hold it (D-213).

const MAP = "forest";
const WANDER = { kind: "wander" };

// A program of one group with one rule, written out as the game stores it.
function programWith(rule) {
  return {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: { kind: "always" },
        rules: [{ ...rule, id: 1 }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
}

for (const archetype of ["craftsman", "cook"])
  test(`the balance instrument's start of the ${archetype} passes over the rule of „Energia natury poniżej 101”`, () => {
    // decision: D-175 "A character without nature energy has no spells and pays nothing for them, and in its map run the condition „Energia natury” never holds, whatever number it asks for, while the condition stays in its repertoire."
    const base = makeState({ archetype });
    const state = {
      ...base,
      programs: base.programs.map((entry, index) =>
        index === 0
          ? {
              ...entry,
              program: programWith({
                condition: { kind: "natureEnergyBelow", value: 101 },
                action: WANDER,
              }),
            }
          : entry,
      ),
    };
    const [character] = state.team.characters;
    const started = startOf(state, MAP, 1, character.skills);
    assert.equal(started.run.hasNatureEnergy, false);
    assert.equal(started.run.current.activity.kind, "wait");
  });

test("the balance instrument's start of the mage holds „Energia natury poniżej 101” at its full start", () => {
  // The control: the mage starts at the cap of 100, so the same rule starts.
  // decision: D-176 "A mage starts every map run, a new one and one started by „Restart”, with its nature energy at the cap."
  const base = makeState();
  const state = {
    ...base,
    programs: base.programs.map((entry, index) =>
      index === 0
        ? {
            ...entry,
            program: programWith({
              condition: { kind: "natureEnergyBelow", value: 101 },
              action: WANDER,
            }),
          }
        : entry,
    ),
  };
  const [character] = state.team.characters;
  const started = startOf(state, MAP, 1, character.skills);
  assert.equal(started.run.hasNatureEnergy, true);
  assert.equal(started.run.current.activity.kind, "rule");
});
