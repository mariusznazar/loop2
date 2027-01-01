import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { JOURNEY_LESSONS } from "../../dist/browser/sim/journey-opening.js";
import { withRecipe } from "../../dist/browser/sim/map-recipe.js";
// A condition no event of the data reveals, which only the list of the journeys names.
CONDITIONS.probe = { ...CONDITIONS.healthBelow }; delete CONDITIONS.probe.revealedBy;
JOURNEY_LESSONS.conditions.push("probe");
const start = newUnderstanding();
console.log("new game holds:", start.conditions, start.actions);
console.log("announced:", withRecipe({ completion: { minute: 1 }, mapId: "forestDeep" }, {}, start, null).revealed);
