// The numbers and the description of the camp, which differ from a map's. Expectations are written out
// here from D-1007 in foundations/decisions.md and from the map values of the items they are worked out for.
import assert from "node:assert/strict";
import { test } from "node:test";
import { programActionDef } from "../../dist/browser/sim/camp-programs.js";
import { CAMP } from "../../dist/browser/sim/data/camp.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";

test("a stick burns 4 hours and firewood 8 hours in the campfire of the camp, where a map gives 20 and 40 minutes", () => {
  // decision: D-1007 "Fuel fed to the campfire of the camp burns 12 times longer than on a map"
  assert.equal(ITEMS.stick.fuel.burnMinutes, 20);
  assert.equal(ITEMS.firewood.fuel.burnMinutes, 40);
  assert.equal(ITEMS.stick.fuel.burnMinutes * CAMP.fuelFactor, 240);
  assert.equal(ITEMS.firewood.fuel.burnMinutes * CAMP.fuelFactor, 480);
});

test("a lighting of the campfire of the camp gives it 8 hours of burning", () => {
  // decision: D-1007 "Fuel fed to the campfire of the camp burns 12 times longer than on a map, and a lighting of that campfire gives it 8 hours of burning."
  assert.equal(CAMP.lightMinutes, 480);
});

test("„Zasil” at the camp says what the camp program does with the fuel, and on a map its own description", () => {
  assert.equal(
    programActionDef("camp", "feedCampfire").description,
    "Dokłada opał do ogniska w obozie. Czas palenia nie ma górnej granicy, więc reguła „Zawsze → Zasil” włoży w ognisko cały opał, którego nie zostawisz w skrzynce.",
  );
  assert.equal(
    programActionDef("map", "feedCampfire").description,
    "Dokłada do płonącego ogniska paliwo, które przedłuża jego palenie.",
  );
});
