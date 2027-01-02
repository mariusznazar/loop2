// The data of the camp picture (D-1690): its places, its pictures, what each action of a camp program
// asks of the chest and the pose of a character that sits.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { CAMP_ACTIONS } from "../../dist/browser/sim/data/camp-programs.js";
import {
  CAMP_PICTURE,
  CAMP_SITTING,
} from "../../dist/browser/sim/data/camp-scene.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import {
  figureLayers,
  lackedDrawings,
} from "../../dist/browser/view/scene-figure.js";
import { dressOf } from "../../dist/browser/view/worn-layers.js";
import { faceOf, faults, OUTFITS, turned } from "../view/figure-pixels.mjs";
import { decodePng } from "../view/png-pixels.mjs";

const CHARACTERS = Object.keys(ARCHETYPE_FIGURES);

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

/** Every picture the data name, wherever it stands in them. */
function picturesIn(value) {
  if (value === null || typeof value !== "object") return [];
  if (typeof value.file === "string") return [value];
  return Object.values(value).flatMap(picturesIn);
}

test("every picture of the camp picture stands among the sprites in the size given", () => {
  const pictures = picturesIn(CAMP_PICTURE);
  assert.deepEqual([...new Set(pictures.map(({ file }) => file))].sort(), [
    "camp-signs.png",
    "chest.png",
    "fed-log.png",
    "fire-small.png",
    "fire.png",
    "forest-scene.png",
  ]);
  for (const { file, width, height, frames, rows = 1 } of pictures) {
    const pixels = decodePng(file);
    assert.deepEqual(
      [pixels.pixels[0].length, pixels.pixels.length],
      [width * frames, height * rows],
      file,
    );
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

test("every drawing of the sitting pose stands in the parts of every figure", () => {
  assert.equal(CAMP_SITTING.images.length, 1);
  for (const character of CHARACTERS)
    assert.deepEqual(
      lackedDrawings(ARCHETYPE_FIGURES[character], CAMP_SITTING, {}, THINGS),
      [],
      character,
    );
});

/** A seated character with `mainHand` in its outfit: its layers, its face and its near hand. */
function seated(character, outfit, mainHand) {
  const figure = ARCHETYPE_FIGURES[character];
  const [image] = CAMP_SITTING.images;
  const layers = figureLayers(
    figure,
    image,
    {},
    THINGS,
    "right",
    dressOf(character, { ...outfit, mainHand }),
  );
  const layerOf = (part) => {
    const { picture, cell } = figure.parts[part][image.parts[part].drawing];
    return layers.find((l) => l.picture === picture && l.cell === cell);
  };
  const arm = layerOf("nearArm");
  const { points } = figure.parts.nearArm[image.parts.nearArm.drawing];
  const { width, height } = arm.picture;
  const [right, down] = turned(
    [points.hand.x, points.hand.y],
    arm.turns,
    width,
    height,
  );
  return {
    layers,
    face: faceOf(character, image.parts.head.drawing, layerOf("head")),
    hand: { x: arm.x + right, y: arm.y + down },
  };
}

test("no weapon or pickaxe of a seated character covers its face, leaves the hand or goes under the ground", () => {
  // decision: D-832 "Neither the hand nor the thing in it covers the face of the character."
  // What the main hand can hold and shows: the weapons and the pickaxes (D-953).
  const wielded = [
    ...Object.keys(ITEMS).filter((id) => ITEMS[id].weapon),
    "pickaxe",
    "ironPickaxe",
  ];
  const wrong = [];
  for (const character of CHARACTERS)
    for (const mainHand of wielded)
      for (const outfit of OUTFITS)
        for (const fault of faults(
          seated(character, outfit, mainHand),
          mainHand,
          true,
        ))
          wrong.push(
            `${character}, ${mainHand}, ${outfit.torso ?? "bare"}: ${fault}`,
          );
  assert.deepEqual([...new Set(wrong)], []);
});
