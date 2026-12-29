// The near hand and the weapon in it in the ready frames of a character, standing, going and dying (D-540),
// against the materials those frames are made of. The movements are held by `tests/view/weapon-hand.test.mjs`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ARCHETYPES } from "../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { READY_HANDS } from "../dist/browser/sim/data/ready-hands.js";
import { SCENE_MAGES } from "../dist/browser/sim/data/scene.js";
import { dressOf, readyFrame } from "../dist/browser/view/worn-layers.js";
import { readFigure } from "../scripts/mage-materials.mjs";
import { joinFigure } from "../scripts/mage-sprites.mjs";
import { faceInFrame, faults, OUTFITS } from "./view/figure-pixels.mjs";

const CHARACTERS = Object.keys(ARCHETYPES);
/** What the main hand can hold and shows: the weapons, and the pickaxes, which are none (D-953). */
const WIELDED = [
  ...Object.keys(ITEMS).filter((id) => ITEMS[id].weapon),
  "pickaxe",
  "ironPickaxe",
];
const SOURCES = {
  elementalMage: "mage",
  cook: "cook",
  craftsman: "craftsman",
};

/** The materials of a character: the frames of its ready sheets in the order of the columns. */
function framesOf(character) {
  const figure = readFigure(
    fileURLToPath(
      new URL(
        `../assets/sprite-sources/${SOURCES[character]}`,
        import.meta.url,
      ),
    ),
  );
  const { hands } = joinFigure(figure, ["body"]);
  return ["idle", "run", "death"].flatMap((sheet) =>
    figure.sheets[sheet].map((frame, index) => ({
      frame,
      hand: hands[sheet][index].nearArm,
    })),
  );
}

// Catches a weapon to lie behind the head in a frame where the head is not the part under the near arm,
// which would lay it behind another part.
test("a weapon lies behind the head only where the head is right under the near arm", () => {
  // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
  for (const character of CHARACTERS)
    framesOf(character).forEach(({ frame }, column) => {
      const { own, depth } = READY_HANDS[character][column];
      for (const [weapon, pose] of Object.entries(own ?? {}))
        if (pose.behindHead)
          assert.equal(
            frame.order.indexOf("head"),
            depth - 1,
            `${character}, ready frame ${column}, ${weapon}`,
          );
    });
});

// Catches a hand written down for another frame, for a frame of changed materials, or not at all.
for (const character of CHARACTERS)
  test(`the hands of the ready frames of the ${character} are those of its materials`, () => {
    const { idle, run, death } = SCENE_MAGES[character];
    assert.equal(
      READY_HANDS[character].length,
      idle.frames + run.frames + death.frames,
    );
    assert.deepEqual(
      READY_HANDS[character].map(({ x, y, depth }) => [x, y, depth]),
      framesOf(character).map(({ frame, hand }) => [
        ...hand,
        frame.order.indexOf("nearArm"),
      ]),
    );
  });

for (const character of CHARACTERS)
  test(`no weapon in a ready frame of the ${character} covers its face, leaves the hand or goes under the ground, and half of it shows where the figure stands still`, () => {
    // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
    const wrong = [];
    const { run, death } = SCENE_MAGES[character];
    // The craftsman lies with its head before the near arm in the last two frames of dying.
    const stills = [0, run.first];
    if (character !== "craftsman") stills.push(death.first + death.frames - 1);
    framesOf(character).forEach(({ frame }, column) => {
      const { drawing, turns = 0 } = frame.parts.head;
      const depth = frame.order.indexOf("head");
      const hand = READY_HANDS[character][column];
      for (const mainHand of WIELDED)
        for (const outfit of OUTFITS) {
          const layers = readyFrame(
            dressOf(character, { ...outfit, mainHand }),
            column,
            false,
          );
          const bare = dressOf(character, null).layers[0].pictures.frames;
          const head = layers.find(
            ({ picture, cell }) =>
              picture === bare && cell === depth * picture.frames + column,
          );
          const face = faceInFrame(character, drawing, turns, head);
          const picture = { layers, face, hand };
          for (const fault of faults(
            picture,
            mainHand,
            stills.includes(column),
          ))
            wrong.push(
              `ready frame ${column}, ${mainHand}, ${outfit.torso ?? "bare"}: ${fault}`,
            );
        }
    });
    assert.deepEqual([...new Set(wrong)], []);
  });
