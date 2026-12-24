// The movements of the two actions of a fight that a branch with no number opens, „Rzuć” and „Kopnij w
// łapę” (D-772), from the game's data alone. The scene does not play them yet.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";

const movementOf = (kind) =>
  chooseMovement(MOVEMENTS, PLAYS, { kind, target: null }, "place", () => false)
    .movement;
const shownBy = ({ images, beatMs }) => JSON.stringify([images, beatMs]);

test("„Rzuć” and „Kopnij w łapę” have a described movement that no other row of the data repeats", () => {
  // decision: D-710 "A character's movement is described in the game's data apart from any drawing, so one description moves every character, and a new character takes it with no movement written anew."
  const described = Object.values(MOVEMENTS).filter(
    ({ kind }) => kind === "described",
  );
  for (const kind of ["throwWeapon", "kickPaw"]) {
    const movement = movementOf(kind);
    assert.equal(movement.kind, "described", kind);
    assert.equal(
      described.filter((other) => shownBy(other) === shownBy(movement)).length,
      1,
      kind,
    );
  }
});

// Catches a movement that would leave the character off its place at the end of its turn.
test("each of the two plays once and ends on the place it began at, with empty hands", () => {
  for (const kind of ["throwWeapon", "kickPaw"]) {
    const { images, repeats } = movementOf(kind);
    const last = images.at(-1);
    assert.equal(repeats, false, kind);
    assert.deepEqual(last.shift ?? { forward: 0, up: 0 }, {
      forward: 0,
      up: 0,
    });
    assert.equal(last.things, undefined, kind);
  }
});

// Catches a weapon still in the hand after the throw, or one never shown before it.
test("„Rzuć” shows the thing of its hand before the fling and in no image after it", () => {
  // decision: D-774 "After the throw the main hand is empty."
  const { images, holds, still } = movementOf("throwWeapon");
  assert.deepEqual(holds, { near: null });
  assert.deepEqual(
    images.map(({ things }) => things?.near !== undefined),
    [true, false, false],
  );
  assert.ok(images[still].things.near, "the image under reduced motion");
});
