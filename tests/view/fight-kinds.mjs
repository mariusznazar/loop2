// What a fight holds, read from the game's data, and the choice the scene makes for it, for the tests of
// the fight's movements and of their coverage.
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";

/** The states of the character in a fight that are no action. */
const STATES = ["hitTaken", "hitHeldOff", "readiness"];
export const COMBAT = Object.entries(ACTIONS).filter(
  ([, { combat }]) => combat !== undefined,
);
/** Every action a fight can hold: its own and those it takes from outside it, as „Załóż”. */
const HELD_IN_FIGHT = Object.keys(ACTIONS).filter(
  (kind) => ACTIONS[kind].combat !== undefined || ACTIONS[kind].alsoInCombat,
);
export const FIGHT = [...HELD_IN_FIGHT, ...STATES];

/** The choice for a kind of doing at its place; `things` is the table of things where not the game's. */
export const choiceOf = (kind, target = null, things = undefined) =>
  chooseMovement(
    MOVEMENTS,
    PLAYS,
    { kind, target },
    "place",
    () => false,
    things,
  );
