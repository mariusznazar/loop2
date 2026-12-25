// Every item worn on the body has its pictures on each character, from the game's data alone, so that
// an item that enters without them, or with those of another item, is named here (D-720).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import {
  ARCHETYPE_LAYERS,
  WORN_PLACES,
} from "../../dist/browser/sim/data/worn-things.js";
import { decodePng } from "./png-pixels.mjs";

const WORN = Object.keys(ITEMS).filter((id) => ITEMS[id].fits in WORN_PLACES);

const pictures = new Map();
function pictureOf(file) {
  if (!pictures.has(file)) pictures.set(file, decodePng(file));
  return pictures.get(file);
}

/** Whether a cell of a layer's picture holds a filled pixel. */
const isDrawn = ({ file, width, height }, column, row) =>
  pictureOf(file)
    .pixels.slice(row * height, (row + 1) * height)
    .some((line) =>
      line
        .slice(column * width, (column + 1) * width)
        .some(([, , , alpha]) => alpha > 0),
    );

/** The cells of the drawings of a part, by the drawings' names. */
function cellsOf(archetype, part) {
  const { torso, parts } = ARCHETYPE_FIGURES[archetype];
  return Object.entries({ torso, ...parts }[part]);
}

for (const archetype of Object.keys(ARCHETYPES)) {
  const { worn } = ARCHETYPE_LAYERS[archetype];

  // invariant: scene-picture-coverage
  test(`every item worn on the body has both its pictures on the ${archetype}, drawn in each cell of its place's parts`, () => {
    // decision: D-720 "The game's data name the movement of each action of a fight, a movement for each thing a creature does, a picture of each weapon and a picture of each item worn on the head, the torso, the legs, in the second hand or on the back, and each of these enters the game together with them."
    assert.ok(WORN.length > 0, "precondition");
    const lacking = WORN.filter((id) => !worn[id]);
    assert.deepEqual(
      lacking,
      [],
      `${lacking.join(", ")} has no layer on the ${archetype}`,
    );
    for (const id of WORN) {
      const { frames, parts } = worn[id];
      const who = archetype === "elementalMage" ? "mage" : archetype;
      for (const { file } of [frames, parts])
        assert.ok(
          file.split("/").at(-1).startsWith(`${who}-`),
          `${id} has no picture of its own on the ${archetype}: ${file}`,
        );
      const place = WORN_PLACES[ITEMS[id].fits];
      for (const part of place.parts)
        for (const [drawing, { cell }] of cellsOf(archetype, part))
          assert.ok(
            isDrawn(parts, cell, 0),
            `${id} is not drawn on the ${part}'s ${drawing} of the ${archetype}`,
          );
      // In a ready frame each part lies at a depth of its own, which differs from frame to frame.
      for (let frame = 0; frame < frames.frames; frame++)
        assert.equal(
          place.depths.filter((depth) => isDrawn(frames, frame, depth)).length,
          place.parts.length,
          `${id} is not drawn on each part of its place in the ready frame ${frame + 1} of the ${archetype}`,
        );
    }
  });

  // invariant: scene-picture-coverage
  test(`no two items worn on the ${archetype} share a picture`, () => {
    const files = new Map();
    const drawings = new Map();
    for (const [id, layer] of Object.entries(worn))
      for (const { file } of [layer.frames, layer.parts]) {
        assert.equal(
          files.get(file),
          undefined,
          `${id} has the file ${file} of ${files.get(file)} on the ${archetype}`,
        );
        files.set(file, id);
        const drawn = JSON.stringify(pictureOf(file).pixels);
        assert.equal(
          drawings.get(drawn),
          undefined,
          `${id} is drawn as ${drawings.get(drawn)} on the ${archetype}`,
        );
        drawings.set(drawn, id);
      }
  });

  // invariant: scene-picture-coverage
  test(`every worn layer of the ${archetype} is of an item worn on the body`, () => {
    for (const id of Object.keys(worn))
      assert.ok(
        WORN.includes(id),
        `the ${archetype} has a layer of ${id}, which is no item worn on the body`,
      );
  });
}
