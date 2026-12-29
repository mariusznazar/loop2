// Face pixels the held pickaxe covers in each image of the sharpening movement, per character.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { dressOf } from "../../dist/browser/view/worn-layers.js";
import { faceOf, filled } from "../../tests/view/figure-pixels.mjs";

for (const character of ["cook", "craftsman", "elementalMage"])
  for (const tool of ["pickaxe", "ironPickaxe"]) {
    const figure = ARCHETYPE_FIGURES[character];
    const movement = MOVEMENTS.sharpen;
    const counts = movement.images.map((image) => {
      const layers = figureLayers(figure, image, { ...movement.holds, near: tool }, THINGS, "right", dressOf(character, { torso: "breastplate" }));
      const head = figure.parts.head[image.parts.head.drawing];
      const headLayer = layers.find((l) => l.picture === head.picture && l.cell === head.cell);
      const face = faceOf(character, image.parts.head.drawing, headLayer);
      const at = layers.findIndex((l) => l.picture === THINGS[tool].picture);
      if (at === -1) return "-";
      const over = new Set(layers.slice(at + 1).flatMap((l) => [...filled(l).keys()]));
      return [...filled(layers[at]).keys()].filter((p) => face.has(p) && !over.has(p)).length;
    });
    console.log(character, tool, "still", movement.still, JSON.stringify(counts));
  }
