// The weapon a character wields in every movement that leaves its hand free (D-540, D-832), from the
// game's data and pictures, so that a new movement, character or weapon that lacks its place in the hand,
// or lies badly in it, is named here. The hands of the ready frames, which need the materials of the
// figures, are held by `tests/ready-hands.test.mjs`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { READY_HANDS } from "../../dist/browser/sim/data/ready-hands.js";
import {
  CHARACTER_FIGURE,
  SCENE_MAGES,
} from "../../dist/browser/sim/data/scene.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import { faceOf, faults, filled, OUTFITS, turned } from "./figure-pixels.mjs";

const CHARACTERS = Object.keys(ARCHETYPES);
const WEAPONS = Object.keys(ITEMS).filter((id) => ITEMS[id].weapon);
/** What the main hand can hold and shows: the weapons, and the pickaxes, which are none (D-953). */
const WIELDED = [...WEAPONS, "pickaxe", "ironPickaxe"];
const DESCRIBED = Object.entries(MOVEMENTS).filter(
  ([, { kind }]) => kind === "described",
);
const FREE = DESCRIBED.filter(([, { weaponHand }]) => weaponHand === "free");

/** The layers of an image of a movement with its face and near hand, for a character in a gear. */
function imageOf(character, movement, image, gear, held = {}) {
  const figure = ARCHETYPE_FIGURES[character];
  const layers = figureLayers(
    figure,
    image,
    { ...movement.holds, ...held },
    THINGS,
    "right",
    dressOf(character, gear),
  );
  const { drawing } = image.parts.head;
  const cellOf = (part) => figure.parts[part][image.parts[part].drawing];
  const indexOf = (part) =>
    layers.findIndex(
      ({ picture, cell }) =>
        picture === cellOf(part).picture && cell === cellOf(part).cell,
    );
  const arm = layers[indexOf("nearArm")];
  return {
    layers,
    head: layers[indexOf("head")],
    hand: handPoint(arm, cellOf("nearArm").points.hand),
    face: faceOf(character, drawing, layers[indexOf("head")]),
  };
}

/** The point of a part's cell where its layer lies in the frame. */
function handPoint({ picture: { width, height }, x, y, turns }, point) {
  const [right, down] = turned([point.x, point.y], turns, width, height);
  return { x: x + right, y: y + down };
}

test("every movement says whether it leaves the weapon hand free", () => {
  // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
  for (const [id, { weaponHand }] of Object.entries(MOVEMENTS))
    assert.ok(["free", "busy"].includes(weaponHand), `${id}: ${weaponHand}`);
});

test("every image of a movement with the weapon hand free says how the weapon lies in it, and no image of another", () => {
  // decision: D-720 "The weapon the character wields is no prop of an action: D-540 says when it is in the hand."
  // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
  assert.ok(FREE.length > 0, "precondition");
  for (const [id, { images, weaponHand, holds }] of DESCRIBED) {
    images.forEach(({ weapon }, index) =>
      assert.equal(
        weapon !== undefined,
        weaponHand === "free",
        `${id}, image ${index}, the hand ${weaponHand}`,
      ),
    );
    if (weaponHand === "free")
      assert.ok(!("near" in holds), `${id} holds a thing in the free hand`);
  }
});

// Catches a pickaxe that the main hand holds and the scene does not draw.
test("a craftsman with a pickaxe in the main hand holds its thing while he stands", () => {
  // decision: D-540 "The pickaxe is in that hand as a weapon is, though it is none (D-953)."
  const { idle } = SCENE_MAGES.craftsman;
  const files = readyFrame(
    dressOf("craftsman", { mainHand: "pickaxe" }),
    idle.first,
    false,
  ).map(({ picture }) => picture.file);
  assert.ok(files.includes("held-pickaxe.png"), files.join(", "));
});

/** The leather of the hilt of the sword, a colour that nothing else of its drawing has. */
const HILT = "110,72,44";

/** Whether the hand lies on the hilt of the sword among the layers, or at most a pixel aside. */
function heldByHilt(layers, hand) {
  const sword = layers.find(({ picture }) => picture === THINGS.sword?.picture);
  if (sword === undefined) return false;
  return [...filled(sword)]
    .filter(([, colour]) => colour === HILT)
    .map(([place]) => place.split(",").map(Number))
    .some(([x, y]) => Math.abs(x - hand.x) <= 1 && Math.abs(y - hand.y) <= 1);
}

/**
 * The farthest from the point of the hand that what is seen of the sword may begin: 3 pixels, just past the
 * fist, and one more for the beard, which lies between them where the mage falls with the fist at its chin.
 */
const REACH = 4;

/** Whether what the layers over the sword leave of it begins at the hand, and not beyond a sleeve. */
function seenAtHand(layers, hand) {
  const at = layers.findIndex(
    ({ picture }) => picture === THINGS.sword.picture,
  );
  const over = new Set(
    layers.slice(at + 1).flatMap((layer) => [...filled(layer).keys()]),
  );
  return [...filled(layers[at]).keys()]
    .filter((place) => !over.has(place))
    .map((place) => place.split(",").map(Number))
    .some(
      ([x, y]) => Math.max(Math.abs(x - hand.x), Math.abs(y - hand.y)) <= REACH,
    );
}

/** Whether some of the hand, a pixel around its point, shows beside a head drawn over it. */
function handShows({ layers, head, hand }) {
  const sword = layers.findIndex(
    ({ picture }) => picture === THINGS.sword.picture,
  );
  if (layers.indexOf(head) < sword) return true;
  const hidden = filled(head);
  return [-1, 0, 1].some((right) =>
    [-1, 0, 1].some(
      (down) => !hidden.has(`${hand.x + right},${hand.y + down}`),
    ),
  );
}

// Catches a sword that the main hand holds and the scene does not draw, and a pose of a ready frame that
// moves the hand along the weapon on to the blade or lays the hilt under a sleeve, apart from the blade seen.
for (const character of CHARACTERS)
  test(`the ${character} holds the sword by its hilt in every ready frame, standing first`, () => {
    // decision: D-540 "The sword is held in the hand by its hilt, with a grip and an angle of its own in every movement that shows it, so that it never looks as if it hung in front of the figure."
    const dress = dressOf(character, { mainHand: "sword" });
    const { idle } = SCENE_MAGES[character];
    const files = readyFrame(dress, idle.first, false).map(
      ({ picture }) => picture.file,
    );
    assert.ok(files.includes("held-sword.png"), files.join(", "));
    const off = OUTFITS.flatMap((outfit) => {
      const worn = dressOf(character, { ...outfit, mainHand: "sword" });
      return READY_HANDS[character].flatMap((hand, column) => {
        const layers = readyFrame(worn, column, false);
        return heldByHilt(layers, hand) && seenAtHand(layers, hand)
          ? []
          : [`${column}, ${outfit.torso ?? "bare"}`];
      });
    });
    assert.deepEqual(off, []);
  });

// Catches a hand off the hilt, and one hidden behind the head, over which the blade would grow out of a hat.
test("the hand lies on the hilt of the sword in every image of a movement that shows it, a blow and a throw too", () => {
  // decision: D-540 "The sword is held in the hand by its hilt, with a grip and an angle of its own in every movement that shows it, so that it never looks as if it hung in front of the figure."
  const off = [];
  const look = (character, id, index, picture) => {
    const { layers, hand } = picture;
    if (
      !heldByHilt(layers, hand) ||
      !seenAtHand(layers, hand) ||
      !handShows(picture)
    )
      off.push(`${id} ${index}, ${character}`);
  };
  for (const character of CHARACTERS) {
    for (const [id, movement] of FREE)
      for (const outfit of OUTFITS)
        movement.images.forEach((image, index) =>
          look(
            character,
            id,
            index,
            imageOf(character, movement, image, {
              ...outfit,
              mainHand: "sword",
            }),
          ),
        );
    for (const id of ["strike", "throwWeapon"])
      MOVEMENTS[id].images.forEach((image, index) => {
        if (image.things?.near === undefined) return;
        const held = { near: "sword" };
        look(
          character,
          id,
          index,
          imageOf(character, MOVEMENTS[id], image, null, held),
        );
      });
  }
  assert.deepEqual(off, []);
});

for (const character of CHARACTERS)
  test(`no weapon in the hand of the ${character} covers its face, leaves the hand or goes under the ground in an image of a movement, and half of it shows in the still one`, () => {
    // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
    // decision: D-832 "Neither the hand nor the thing in it covers the face of the character."
    const wrong = [];
    for (const mainHand of WIELDED)
      for (const outfit of OUTFITS) {
        const gear = { ...outfit, mainHand };
        for (const [id, movement] of FREE)
          movement.images.forEach((image, index) => {
            const picture = imageOf(character, movement, image, gear);
            const still = index === movement.still;
            for (const fault of faults(picture, mainHand, still))
              wrong.push(
                `${id} ${index}, ${mainHand}, ${outfit.torso ?? "bare"}: ${fault}`,
              );
          });
      }
    assert.deepEqual([...new Set(wrong)], []);
  });

test("a weapon thrown or struck with leaves the face free, the beard with it, and half of the thrown one shows in the still image", () => {
  // decision: D-832 "Under reduced motion the one still picture shows the weapon in the hand drawn back."
  // decision: D-832 "Neither the hand nor the thing in it covers the face of the character."
  const wrong = [];
  for (const id of ["strike", "throwWeapon"])
    for (const character of CHARACTERS)
      for (const near of WEAPONS)
        MOVEMENTS[id].images.forEach((image, index) => {
          if (image.things?.near === undefined) return;
          const picture = imageOf(character, MOVEMENTS[id], image, null, {
            near,
          });
          const still = id === "throwWeapon" && index === MOVEMENTS[id].still;
          for (const fault of faults(picture, near, still))
            wrong.push(`${id} ${index}, ${character}, ${near}: ${fault}`);
        });
  assert.deepEqual(wrong, []);
});

test("a standing character with any weapon and in any dress fits its picture on the pages", () => {
  // decision: D-445 "The figure wears what the character has on its gear, as in the scene (D-540), and changes at once when the player puts an item on or takes it off."
  for (const character of CHARACTERS) {
    const { idle } = SCENE_MAGES[character];
    for (const mainHand of WIELDED)
      for (const outfit of OUTFITS)
        for (let frame = 0; frame < idle.frames; frame++)
          for (const layer of readyFrame(
            dressOf(character, { ...outfit, mainHand }),
            idle.first + frame,
            false,
          ))
            for (const place of filled(layer).keys()) {
              const [x, y] = place.split(",").map(Number);
              const side = (64 - CHARACTER_FIGURE.width) / 2;
              assert.ok(
                x >= side && x < 64 - side && y >= 64 - CHARACTER_FIGURE.height,
                `${character}, ${mainHand}, frame ${frame}: ${place}`,
              );
            }
  }
});
