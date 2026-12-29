// The tool a character holds at „Odłup”, „Rozłup” and „Naostrz” is the pickaxe of its main hand, in the
// plain or the iron drawing, for both archetypes.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import {
  figureMovement,
  GAME_MOVEMENTS,
} from "../../dist/browser/view/scene-movement.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { dressOf } from "../../dist/browser/view/worn-layers.js";

const TOOL_PICTURES = [
  "held-pickaxe.png",
  "held-iron-pickaxe.png",
  "held-hatchet.png",
];

/** The pictures of tools that each image of the movement of a doing shows, with the gear given. */
function toolsShown(archetype, mainHand, doing) {
  const figure = ARCHETYPE_FIGURES[archetype];
  const dress = dressOf(archetype, { mainHand });
  const { movement, held } = figureMovement(
    figure,
    doing,
    "place",
    GAME_MOVEMENTS,
  );
  return movement.images.map((image) =>
    figureLayers(figure, image, held, GAME_MOVEMENTS.things, "right", dress)
      .map(({ picture }) => picture.file)
      .filter((file) => TOOL_PICTURES.includes(file)),
  );
}

// Catches extraction drawing the plain pickaxe, or none, for a character that holds the iron one.
// decision: D-720 "„Odłup” and „Rozłup” are such actions, done at the prop of their material, which the character faces and works at with the pickaxe of its main hand."
test("„Odłup” and „Rozłup” swing the pickaxe the character holds", () => {
  for (const archetype of ["elementalMage", "craftsman"])
    for (const kind of ["chip", "split"])
      for (const [mainHand, file] of [
        ["pickaxe", "held-pickaxe.png"],
        ["ironPickaxe", "held-iron-pickaxe.png"],
      ]) {
        const shown = toolsShown(archetype, mainHand, {
          kind,
          target: "ore",
        });
        assert.ok(shown.length > 0, "precondition");
        for (const files of shown)
          assert.deepEqual(files, [file], `${archetype}, ${kind}, ${mainHand}`);
      }
});

// Catches the iron pickaxe sharpened as a hatchet, which a target with no row of its own gets.
test("„Naostrz” sharpens the pickaxe the character holds", () => {
  for (const archetype of ["elementalMage", "craftsman"])
    for (const [mainHand, file] of [
      ["pickaxe", "held-pickaxe.png"],
      ["ironPickaxe", "held-iron-pickaxe.png"],
    ]) {
      const shown = toolsShown(archetype, mainHand, {
        kind: "sharpen",
        target: mainHand,
      });
      assert.ok(shown.length > 0, "precondition");
      for (const files of shown)
        assert.deepEqual(files, [file], `${archetype}, ${mainHand}`);
    }
});
