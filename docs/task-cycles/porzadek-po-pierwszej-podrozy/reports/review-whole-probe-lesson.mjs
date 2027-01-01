// Run from a built tree's tests/sim: what an entry of the journeys' list does when no event of the data reveals it.
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { JOURNEY_LESSONS } from "../../dist/browser/sim/journey-opening.js";
import { withRecipe } from "../../dist/browser/sim/map-recipe.js";
const without = ({ revealedBy, notRevealedYet, ...row }) => row;
CONDITIONS.probeCondition = without(CONDITIONS.healthBelow);
ACTIONS.probeAction = without(ACTIONS.walkToCamp);
JOURNEY_LESSONS.conditions.push("probeCondition");
JOURNEY_LESSONS.actions.push("probeAction");
const start = newUnderstanding();
console.log("new game holds:", start.conditions, start.actions);
const { revealed } = withRecipe({ completion: { minute: 1 }, mapId: "forestDeep" }, {}, start, null);
console.log("announced:", revealed.conditions, revealed.actions);
