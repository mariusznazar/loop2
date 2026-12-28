// Pixels of a run or death frame left of the scene's edge at the far place of the fibre, at -14 and -12.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { SCENE_MAGES } from "../../dist/browser/sim/data/scene.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import { filledAt } from "../../tests/view/layout-rules.mjs";

const cut = (layers, mageAt) =>
  new Set(layers.flatMap((l) =>
    filledAt(l.picture, l.cell, mageAt + l.x, 72 + l.y, (x, y) => [l.mirrored ? l.picture.width - 1 - x : x, y])
      .filter(([x]) => x < 0).map(String))).size;
for (const a of Object.keys(ARCHETYPE_FIGURES))
  for (const [name, gear] of [["no gear", null], ["hide carrier", { back: "hideCarrier" }]])
    for (const kind of ["run", "death"]) {
      const { first, frames } = SCENE_MAGES[a][kind];
      const row = (at) => [...Array(frames).keys()].map((f) => cut(readyFrame(dressOf(a, gear), first + f, false), at)).join(",");
      console.log(a, name, kind, "| -14:", row(-14), "| -12:", row(-12));
    }
