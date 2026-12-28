import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import {
  SCENE,
  SCENE_FIRE,
  SCENE_FURNACE,
  SCENE_MAGES,
  SCENE_PROPS,
} from "../../dist/browser/sim/data/scene.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { creaturePlace } from "../../dist/browser/view/scene-fight.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../../tests/sim/understanding-fixture.mjs";
import { FIGURES, filledAt, landscapeFaults } from "../../tests/view/layout-rules.mjs";
import { decodePng } from "../../tests/view/png-pixels.mjs";

// The room a prop has, in the pixels of the 336 × 152 frame: the frost is 16 pixels deep at its
// deepest (D-372) and would cover a prop nearer to a side; the berry bush, the farthest prop, stands
// on line 122 and the mage on line 136, and every prop stands between the two. The limits hold for
// all the resources together, though no map holds them all today, since a new map is a change of data
// alone (D-18).
const FROST = 16;
const FARTHEST_LINE = 122;
const MAGE_LINE = 136;
const CREATURE_WIDTH = 64;
// The envelope that holds each character standing: 25 columns of its 64-pixel frame, 20 to 44 where it
// faces right and their mirror, 19 to 43, where it faces left, and 34 rows over the line it stands on.
const FIGURE = {
  right: { from: 20, to: 45 },
  left: { from: 19, to: 44 },
  height: 34,
};

/** The pixels the layers of a character fill in the scene, its frame's left edge at `mageAt`. */
const layerPixels = (figure, layers, mageAt) =>
  layers.flatMap((layer) => {
    const { width, height } = layer.picture;
    return filledAt(
      layer.picture,
      layer.cell,
      mageAt + layer.x,
      MAGE_LINE - figure.frame.height + layer.y,
      (x, y) => {
        const over = layer.mirrored ? width - 1 - x : x;
        return [
          [over, y],
          [y, width - 1 - over],
          [width - 1 - over, height - 1 - y],
          [height - 1 - y, over],
        ][layer.turns];
      },
    );
  });

/** The pixels a character fills in an image of a movement at a place, in the scene's. */
const figurePixels = (figure, image, { mageAt, mageFaces }) =>
  layerPixels(figure, figureLayers(figure, image, {}, {}, mageFaces), mageAt);


const props = Object.entries(SCENE_PROPS);
for (const [resource, spot] of props) {
  const prop = filledAt(spot.picture, 0, spot.place.x, spot.place.y - spot.picture.height).map(String);
  const { movement } = chooseMovement(MOVEMENTS, PLAYS, { kind: "patrol", target: resource }, "place", () => false);
  for (const [archetype, figure] of Object.entries(ARCHETYPE_FIGURES))
    for (const place of [spot, spot.across]) {
      const worst = Math.max(...movement.images.map((image) => {
        const c = new Set(figurePixels(figure, image, place).map(String));
        return prop.filter((p) => c.has(p)).length;
      }));
      if (worst > (prop.length * 2) / 3 || resource === "fiber")
        console.log(resource, archetype, place.mageAt, place.mageFaces, worst, "of", prop.length);
      if (worst > (prop.length * 2) / 3) {
        for (let dx = -8; dx <= 8; dx++) {
          const w = Math.max(...movement.images.map((image) => {
            const px = figurePixels(figure, image, { ...place, mageAt: place.mageAt + dx });
            const c = new Set(px.map(String));
            return prop.filter((p) => c.has(p)).length;
          }));
          const minx = Math.min(...movement.images.flatMap((image) => figurePixels(figure, image, { ...place, mageAt: place.mageAt + dx }).map(([x]) => x)));
          console.log("  dx", dx, w, "minx", minx);
        }
      }
    }
}
