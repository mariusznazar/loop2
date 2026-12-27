// Composes the figures with a thing in a busy hand: counts face pixels it covers and pixels under
// the ground, against the hammer and the hatchet, and writes the pictures as JSON for a look.
import { writeFileSync } from "node:fs";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import { SCENE_MAGES } from "../../dist/browser/sim/data/scene.js";
import { faceOf, filled, OUTFITS } from "../../tests/view/figure-pixels.mjs";

const out = [];
const draw = (layers) => {
  const all = new Map();
  for (const layer of layers) for (const [at, c] of filled(layer)) all.set(at, c);
  return [...all];
};
for (const character of ["mage", "craftsman", "elementalMage"]) {
  const figure = ARCHETYPE_FIGURES[character];
  if (!figure) continue;
  for (const [kind, target] of [ ["chip", "ore"], ["split", "ore"], ["craft", null], ["sharpen", "pickaxe"], ["sharpen", "stoneHatchet"]]) {
    const { movement, held } = chooseMovement(MOVEMENTS, PLAYS, { kind, target }, "place", () => false);
    for (const [o, outfit] of [OUTFITS[0], OUTFITS[3]].entries())
      movement.images.forEach((image, index) => {
        const layers = figureLayers(figure, image, held, THINGS, "right", dressOf(character, outfit));
        const at = layers.findIndex((l) => l.picture === THINGS[held.near].picture);
        const head = layers.find((l) => {
          const c = figure.parts.head[image.parts.head.drawing];
          return l.picture === c.picture && l.cell === c.cell;
        });
        const face = faceOf(character, image.parts.head.drawing, head);
        let covered = 0, under = 0;
        if (at >= 0) {
          const over = new Set(layers.slice(at + 1).flatMap((l) => [...filled(l).keys()]));
          for (const p of filled(layers[at]).keys()) {
            if (!over.has(p) && face.has(p)) covered++;
            if (Number(p.split(",")[1]) > 63) under++;
          }
        }
        console.log(character, kind, target, "outfit", o, "image", index, "thing", held.near, at >= 0, "face", covered, "under", under);
        if (o === 0) out.push({ label: `${character} ${kind} ${target ?? ""} ${index}`, pixels: draw(layers) });
      });
  }
  const { idle } = SCENE_MAGES[character] ?? {};
  if (idle) out.push({ label: `${character} idle`, pixels: draw(readyFrame(dressOf(character, { mainHand: "pickaxe" }), idle.first, false)) });
}
writeFileSync(".runs/review-slice-17/figures.json", JSON.stringify(out));
