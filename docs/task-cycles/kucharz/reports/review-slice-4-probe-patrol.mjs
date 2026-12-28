// Pixels of the gathering movement of the fibre left of the scene's edge at its far place, with the hide carrier worn.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { ARCHETYPE_LAYERS } from "../../dist/browser/sim/data/worn-things.js";
import { dressOf } from "../../dist/browser/view/worn-layers.js";
import { filledAt } from "../../tests/view/layout-rules.mjs";

const { movement } = chooseMovement(MOVEMENTS, PLAYS, { kind: "patrol", target: "fiber" }, "place", () => false);
console.log("figureLayers arity", figureLayers.length, String(figureLayers).slice(0, 200));
for (const [a, figure] of Object.entries(ARCHETYPE_FIGURES))
  for (const at of [-12, -14]) {
    const counts = movement.images.map((image) =>
      new Set(figureLayers(figure, image, {}, {}, "right", dressOf(a, { back: "hideCarrier" })).flatMap((l) => {
        const { width, height } = l.picture;
        return filledAt(l.picture, l.cell, at + l.x, 72 + l.y, (x, y) => {
          const o = l.mirrored ? width - 1 - x : x;
          return [[o, y], [y, width - 1 - o], [width - 1 - o, height - 1 - y], [height - 1 - y, o]][l.turns];
        }).filter(([x]) => x < 0).map(String);
      })).size);
    console.log(a, at, counts.join(","));
  }
