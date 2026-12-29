// The things a hand can hold (D-711): every weapon of the game has its picture, both drawings in one
// sheet, held by a filled pixel.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { READY_HANDS } from "../../dist/browser/sim/data/ready-hands.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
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

/** How the layer of a held thing lies in the frame, whichever picture it shows. */
const lieOf = (layers, id) => {
  const layer = layers.find(({ picture }) => picture === THINGS[id].picture);
  return layer && [layer.cell, layer.x, layer.y, layer.turns];
};

// Catches an iron pickaxe laid with the pose every weapon shares where the pickaxe has one of its own.
test("the iron pickaxe lies as the pickaxe does, save in the ready frames that give it a pose of its own", () => {
  // decision: D-540 "The figure wears the breastplate (D-1021) as it wears the rest of its gear, and the iron pickaxe (D-953) is in its hand as the pickaxe is."
  // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
  assert.equal(THINGS.ironPickaxe?.picture.file, "held-iron-pickaxe.png");
  // Columns of the ready sheets where the pickaxe's pose would lay the iron one over the face.
  const apart = { elementalMage: [8, 13], craftsman: [13] };
  const wrong = [];
  for (const [character, columns] of Object.entries(apart)) {
    const iron = dressOf(character, { mainHand: "ironPickaxe" });
    const usual = dressOf(character, { mainHand: "pickaxe" });
    READY_HANDS[character].forEach((_hand, column) => {
      const lies = lieOf(readyFrame(iron, column, false), "ironPickaxe");
      const as = lieOf(readyFrame(usual, column, false), "pickaxe");
      assert.ok(lies && as, `${character}, ready frame ${column}`);
      if (String(lies) !== String(as) && !columns.includes(column))
        wrong.push(`ready frame ${column}, ${character}`);
    });
    for (const [id, movement] of Object.entries(MOVEMENTS)) {
      if (movement.kind !== "described" || movement.weaponHand !== "free")
        continue;
      movement.images.forEach((image, index) => {
        const laid = (dress) =>
          figureLayers(
            ARCHETYPE_FIGURES[character],
            image,
            movement.holds,
            THINGS,
            "right",
            dress,
          );
        const lies = lieOf(laid(iron), "ironPickaxe");
        const as = lieOf(laid(usual), "pickaxe");
        assert.ok(lies && as, `${id} ${index}, ${character}`);
        if (String(lies) !== String(as))
          wrong.push(`${id} ${index}, ${character}`);
      });
    }
  }
  assert.deepEqual(wrong, []);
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
