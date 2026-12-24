// Every action of the game, on every target it takes, has a movement in the scene: the check of the
// whole, beside the tests of the groups (D-720). It reads the data and names no action.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { choiceOf } from "./fight-kinds.mjs";

/** The targets the data give an action: its items, the resources it asks for, or none. */
const targetsOf = ({ itemTargets, question }) => {
  if (itemTargets !== undefined)
    return Object.keys(ITEMS).filter(
      (id) => ITEMS[id][itemTargets.property] !== undefined,
    );
  return question === undefined ? [null] : Object.keys(RESOURCES);
};

/** The sheets that show no action: the character standing, and bending at anything whatever. */
const NOT_SHOWN = [MOVEMENTS.stand, MOVEMENTS.bend];

// invariant: scene-picture-coverage
test("every action of the game plays a movement of the data, whatever it is done to", () => {
  const actions = Object.entries(ACTIONS);
  assert.ok(actions.length > 0, "precondition");
  for (const [kind, action] of actions) {
    const targets = targetsOf(action);
    assert.ok(targets.length > 0, `precondition: ${kind} has a target`);
    for (const target of targets)
      assert.ok(
        !NOT_SHOWN.includes(choiceOf(kind, target).movement),
        `the action ${kind} on ${target} has no movement in the scene; ` +
          'the section "Movements" of the skill loop2-scene-art says how to add one',
      );
  }
});
