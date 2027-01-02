// The data of the camp picture (D-1690): its places, what each action of a camp program asks of the
// chest and the movement it shows.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CAMP_ACTIONS } from "../../dist/browser/sim/data/camp-programs.js";
import { CAMP_PICTURE } from "../../dist/browser/sim/data/camp-scene.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";

test("the camp picture has 16 places apart, each inside it and facing the fire", () => {
  // decision: D-1690 "The picture has 16 places."
  const { places, width, height, fire } = CAMP_PICTURE;
  assert.equal(places.length, 16);
  assert.equal(new Set(places.map(({ x, y }) => `${x},${y}`)).size, 16);
  for (const { x, y, faces } of places) {
    // The box of a standing figure, 32 × 34 px on the place.
    assert.ok(x - 16 >= 0 && x + 16 <= width, `${x},${y} across`);
    assert.ok(y - 34 >= 0 && y <= height, `${x},${y} down`);
    assert.equal(faces, x < fire.x ? "right" : "left", `${x},${y} ${faces}`);
  }
});

test("the data say of every action of a camp program whether it takes from the chest", () => {
  // A lighting by the spell takes its stick only without the branch „Czysty płomień” (D-63).
  assert.deepEqual(CAMP_PICTURE.takesFromChest, {
    eat: true,
    lightCampfire: "bySkills",
    flintCampfire: true,
    lanternCampfire: true,
    feedCampfire: true,
    craft: true,
    cookDish: true,
    cookPot: true,
    dress: true,
  });
  assert.deepEqual(
    Object.keys(CAMP_PICTURE.takesFromChest),
    Object.keys(CAMP_ACTIONS),
  );
});

test("every action of a camp program has a movement that repeats", () => {
  for (const action of Object.keys(CAMP_ACTIONS)) {
    const movement = MOVEMENTS[PLAYS[action].movements];
    assert.ok(movement.repeats === true, action);
  }
});
