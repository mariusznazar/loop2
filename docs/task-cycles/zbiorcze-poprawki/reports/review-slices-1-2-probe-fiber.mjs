// Probe: leftmost/rightmost pixel of a character at a prop with every worn item and weapon.
import { ARCHETYPE_FIGURES } from "./head/dist/browser/sim/data/figures.js";
import { MOVEMENTS, PLAYS } from "./head/dist/browser/sim/data/movements.js";
import { SCENE, SCENE_MAGES, SCENE_PROPS } from "./head/dist/browser/sim/data/scene.js";
import { ARCHETYPE_LAYERS } from "./head/dist/browser/sim/data/worn-things.js";
import { WEAPON_THINGS } from "./head/dist/browser/sim/data/held-things.js";
import { figureLayers } from "./head/dist/browser/view/scene-figure.js";
import { chooseMovement } from "./head/dist/browser/view/scene-movement.js";
import { dressOf, readyFrame } from "./head/dist/browser/view/worn-layers.js";
import { filledAt } from "./head/tests/view/layout-rules.mjs";

const line = SCENE.groundLine;
const pixels = (figure, layers, mageAt) =>
  layers.flatMap((layer) => {
    const { width, height } = layer.picture;
    return filledAt(layer.picture, layer.cell, mageAt + layer.x, line - figure.frame.height + layer.y, (x, y) => {
      const over = layer.mirrored ? width - 1 - x : x;
      return [[over, y], [y, width - 1 - over], [width - 1 - over, height - 1 - y], [height - 1 - y, over]][layer.turns];
    });
  });
const gears = (archetype) => {
  const worn = Object.keys(ARCHETYPE_LAYERS[archetype].worn);
  const { WORN } = {};
  const byPlace = { head: [null], torso: [null], legs: [null], secondHand: [null], back: [null] };
  for (const item of worn) {
    const place = /cap|hood/i.test(item) ? "head" : /tunic/i.test(item) ? "torso" : /legg/i.test(item) ? "legs" : /shield/i.test(item) ? "secondHand" : "back";
    byPlace[place].push(item);
  }
  let out = [{}];
  for (const [place, items] of Object.entries(byPlace))
    out = out.flatMap((g) => items.map((i) => ({ ...g, [place]: i })));
  return { worn, out: out.flatMap((g) => [null, ...Object.keys(WEAPON_THINGS)].map((w) => ({ ...g, mainHand: w }))) };
};
for (const resource of ["fiber", "moss", "herb"]) {
  const spot = SCENE_PROPS[resource];
  const { movement } = chooseMovement(MOVEMENTS, PLAYS, { kind: "patrol", target: resource }, "place", () => false);
  for (const [archetype, figure] of Object.entries(ARCHETYPE_FIGURES)) {
    const { worn, out } = gears(archetype);
    for (const [label, place] of [["near", spot], ["across", spot.across]]) {
      let gather = [999, -999], run = [999, -999];
      const add = (acc, px) => { for (const [x] of px) { acc[0] = Math.min(acc[0], x); acc[1] = Math.max(acc[1], x); } };
      for (const gear of out) {
        const dress = dressOf(archetype, gear);
        for (const image of movement.images) add(gather, pixels(figure, figureLayers(figure, image, {}, {}, place.mageFaces, dress), place.mageAt));
        const { first, frames } = SCENE_MAGES[archetype].run;
        for (const mirrored of [false, true])
          for (let f = 0; f < frames; f++) add(run, pixels(figure, readyFrame(dress, first + f, mirrored), place.mageAt));
      }
      console.log(resource, archetype, label, "mageAt", place.mageAt, "gathering", gather, "run", run, "worn", worn.length, "gears", out.length);
    }
  }
}
for (const at of [-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0]) {
  const spot = SCENE_PROPS.fiber;
  const prop = filledAt(spot.picture, 0, spot.place.x, spot.place.y - spot.picture.height).map(String);
  const { movement } = chooseMovement(MOVEMENTS, PLAYS, { kind: "patrol", target: "fiber" }, "place", () => false);
  let worst = 0;
  for (const figure of Object.values(ARCHETYPE_FIGURES))
    for (const image of movement.images) {
      const c = new Set(pixels(figure, figureLayers(figure, image, {}, {}, "right"), at).map(String));
      worst = Math.max(worst, prop.filter((p) => c.has(p)).length / prop.length);
    }
  console.log("fiber across", at, "worst covered share", worst.toFixed(3));
}
for (const at of [-12, -11, -10, -9, -7, -6]) {
  const spot = SCENE_PROPS.fiber;
  const prop = filledAt(spot.picture, 0, spot.place.x, spot.place.y - spot.picture.height).map(String);
  const { movement } = chooseMovement(MOVEMENTS, PLAYS, { kind: "patrol", target: "fiber" }, "place", () => false);
  let worst = 0;
  for (const [archetype, figure] of Object.entries(ARCHETYPE_FIGURES))
    for (const gear of gears(archetype).out)
      for (const image of movement.images) {
        const c = new Set(pixels(figure, figureLayers(figure, image, {}, {}, "right", dressOf(archetype, gear)), at).map(String));
        worst = Math.max(worst, prop.filter((p) => c.has(p)).length / prop.length);
      }
  console.log("fiber across all gear", at, "worst covered share", worst.toFixed(3));
}
