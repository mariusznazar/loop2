// The layers of a figure on a flat canvas: where each cell of a picture lands, mirrored before it is
// turned. The canvas writes down the matrix in force at each draw; the expected corners are worked out
// by hand for a cell of 4 × 2 pixels.
import assert from "node:assert/strict";
import { test } from "node:test";
import { drawLayers } from "../../dist/browser/view/figure-canvas.js";

const PICTURE = { file: "a.png", width: 4, height: 2, frames: 3 };
const HREF = "/sprites/a.png";

/** Draws the layers and gives, for each, its source cell and where its corners land. */
function drawn(layers, ...at) {
  let matrix = [1, 0, 0, 1, 0, 0];
  const out = [];
  const pen = {
    imageSmoothingEnabled: true,
    setTransform: (...given) => (matrix = given),
    resetTransform: () => (matrix = [1, 0, 0, 1, 0, 0]),
    drawImage(picture, sx, sy, sw, sh, x, y, width, height) {
      const [a, b, c, d, e, f] = matrix;
      // A sum with 0 turns a negative zero into zero.
      const land = (u, v) => [a * u + c * v + e + 0, b * u + d * v + f + 0];
      out.push({
        picture: picture.id,
        cell: [sx, sy, sw, sh],
        // Where the top left and the bottom right corner of the cell land.
        corners: [land(x, y), land(x + width, y + height)],
      });
    },
  };
  drawLayers(pen, layers, new Map([[HREF, { id: "a" }]]), ...at);
  assert.equal(pen.imageSmoothingEnabled, false);
  assert.deepEqual(matrix, [1, 0, 0, 1, 0, 0]);
  return out;
}

const layer = (turns, mirrored) => ({
  picture: PICTURE,
  cell: 4,
  x: 10,
  y: 20,
  turns,
  mirrored,
});

// The cell as turned stands with its top left corner at (110, 220): 4 × 2, or 2 × 4 on its side.
const CASES = [
  [0, false, [110, 220], [114, 222]],
  [1, false, [110, 224], [112, 220]],
  [2, false, [114, 222], [110, 220]],
  [3, false, [112, 220], [110, 224]],
  [0, true, [114, 220], [110, 222]],
  [1, true, [110, 220], [112, 224]],
  [2, true, [110, 222], [114, 220]],
  [3, true, [112, 224], [110, 220]],
];

for (const [turns, mirrored, from, to] of CASES)
  test(`a cell with ${turns} quarter turns${mirrored ? ", mirrored" : ""} lands where it is put`, () => {
    const [one] = drawn([layer(turns, mirrored)], 100, 200);
    assert.deepEqual(one.corners, [from, to]);
    assert.deepEqual(one.cell, [4, 2, 4, 2]);
    assert.equal(one.picture, "a");
  });

test("the layers are drawn from the back to the front, with no offset where none is given", () => {
  const two = drawn([layer(0, false), { ...layer(0, false), x: 0 }]);
  assert.deepEqual(
    two.map(({ corners }) => corners[0]),
    [
      [10, 20],
      [0, 20],
    ],
  );
});
