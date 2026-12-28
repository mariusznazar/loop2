// The things a hand can hold (D-711): every weapon of the game has its picture, both drawings in one
// sheet, held by a filled pixel.
import assert from "node:assert/strict";
import { test } from "node:test";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { decodePng } from "./png-pixels.mjs";

/** The items that can strike: those whose row carries a weapon. */
const WEAPONS = Object.entries(ITEMS)
  .filter(([, item]) => item.weapon !== undefined)
  .map(([id]) => id);

test("every item that can strike has its row among the held things", () => {
  assert.ok(WEAPONS.length > 0);
  assert.deepEqual(
    WEAPONS.filter((id) => !Object.hasOwn(THINGS, id)),
    [],
  );
});

// decision: D-540 "The pickaxe is in that hand as a weapon is, though it is none (D-953)."
test("the pickaxe has its row among the held things, in two drawings of its own", () => {
  const { picture, straight, slanted } = THINGS.pickaxe ?? {};
  assert.deepEqual(
    [picture?.width, picture?.height, picture?.frames],
    [20, 20, 2],
  );
  assert.notEqual(straight.cell, slanted.cell);
});

// Catches a sword put into the shared sheet of the weapons, or held in one drawing at every angle.
test("the sword has two drawings of its own, a straight and a slanted one", () => {
  // decision: D-540 "The sword is held in the hand by its hilt, with a grip and an angle of its own in every movement that shows it, so that it never looks as if it hung in front of the figure."
  const { picture, straight, slanted } = THINGS.sword ?? {};
  assert.deepEqual(
    [picture?.file, picture?.width, picture?.height, picture?.frames],
    ["held-sword.png", 20, 20, 2],
  );
  assert.notEqual(straight.cell, slanted.cell);
});

test("both drawings of every held thing lie inside its sheet, gripped at a filled pixel", () => {
  const rows = Object.entries(THINGS);
  assert.ok(rows.length > 0);
  for (const [id, { picture, straight, slanted }] of rows) {
    const { file, width, height, frames } = picture;
    const png = decodePng(file);
    assert.deepEqual([png.width, png.height], [width * frames, height], file);
    for (const { cell, grip } of [straight, slanted]) {
      assert.ok(Number.isInteger(cell) && cell >= 0 && cell < frames, id);
      assert.ok(grip.x >= 0 && grip.x < width, id);
      assert.ok(png.pixels[grip.y]?.[cell * width + grip.x]?.[3] > 0, id);
    }
  }
});

test("no two held things name the same cell of a picture", () => {
  const owners = new Map();
  for (const [id, { picture, straight, slanted }] of Object.entries(THINGS))
    for (const { cell } of [straight, slanted]) {
      const key = `${picture.file} ${cell}`;
      assert.equal(owners.get(key) ?? id, id, key);
      owners.set(key, id);
    }
  assert.ok(owners.size > 0);
});
