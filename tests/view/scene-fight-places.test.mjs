import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SCENE,
  SCENE_CREATURES,
  SCENE_FIGHT,
  SCENE_MAGES,
  SCENE_PROPS,
} from "../../dist/browser/sim/data/scene.js";
import { metFigure } from "../../dist/browser/view/scene-archetype.js";
import { creaturePlace } from "../../dist/browser/view/scene-fight.js";
import { filledAt } from "./layout-rules.mjs";

// The line a character stands on, the width of its frame, and the columns at the front of the fox's
// figure that are its muzzle.
const GROUND = 136;
const FRAME_WIDTH = 64;
const MUZZLE = 10;

/**
 * Every place the scene puts a character at: both places of each resource, the fire, the waiting place,
 * the right edge and each column between them, where an attack can catch a walking character.
 */
const PLACES = (() => {
  const ends = Object.values(SCENE_PROPS)
    .flatMap((spot) => [spot.mageAt, spot.across.mageAt])
    .concat(SCENE.rightEdgeX);
  const from = Math.min(...ends);
  return Array.from(
    { length: Math.max(...ends) - from + 1 },
    (_, i) => from + i,
  );
})();

/** The filled pixels of one frame of a sheet, its bottom edge on `bottom`, mirrored where asked. */
const sheetPixels = (sheet, cell, left, bottom, mirrored) =>
  filledAt(sheet, cell, left, bottom - sheet.height, (x, y) => [
    mirrored ? sheet.width - 1 - x : x,
    y,
  ]);

const meet = (a, b) => {
  const taken = new Set(a.map(String));
  return b.some((pixel) => taken.has(String(pixel)));
};

/** The standing creature where the scene puts it at a mage at `mageX`, and that mage's facing. */
function standingCreature(id, mageX, cell = 0, sheet = "idle") {
  const picture = SCENE_CREATURES[id][sheet];
  const { side, x } = creaturePlace(
    mageX,
    FRAME_WIDTH,
    picture.width,
    SCENE.width,
  );
  const pixels = sheetPixels(
    picture,
    cell,
    x,
    GROUND + SCENE_FIGHT.sink[id],
    side === "left",
  );
  return { side, x, width: picture.width, pixels };
}

test("a creature stands clear of a character that lies dead beside it, on either side and inside the scene", () => {
  for (const [id] of Object.entries(SCENE_CREATURES))
    for (const mageX of PLACES) {
      const creature = standingCreature(id, mageX);
      assert.ok(
        creature.x >= 0 && creature.x + creature.width <= SCENE.width,
        `${id} at ${mageX}: out of the scene`,
      );
      for (const [archetype, { death }] of Object.entries(SCENE_MAGES)) {
        const lying = sheetPixels(
          death,
          death.frames - 1,
          mageX,
          GROUND,
          creature.side === "left",
        );
        assert.ok(
          !meet(lying, creature.pixels),
          `${id} on the ${creature.side} of the ${archetype} at ${mageX}`,
        );
      }
    }
});

test("the muzzle of the fox does not reach the mushroom in a fight at the herb, and its whole figure does not at the first place of the herb", () => {
  const { picture, place } = SCENE_PROPS.mushroom;
  const mushroom = filledAt(picture, 0, place.x, place.y - picture.height);
  const { herb } = SCENE_PROPS;
  for (const sheet of ["idle", "bite"])
    for (let cell = 0; cell < SCENE_CREATURES.fox[sheet].frames; cell++)
      for (const { mageAt } of [herb, herb.across]) {
        const fox = standingCreature("fox", mageAt, cell, sheet);
        const columns = fox.pixels.map(([x]) => x);
        const nose =
          fox.side === "right" ? Math.min(...columns) : Math.max(...columns);
        const muzzle = fox.pixels.filter(([x]) => Math.abs(x - nose) < MUZZLE);
        const at = `${sheet} ${cell} at ${mageAt}`;
        assert.ok(!meet(muzzle, mushroom), `${at}: the muzzle on the mushroom`);
        if (mageAt === herb.mageAt)
          assert.ok(!meet(fox.pixels, mushroom), `${at}: the fox on it`);
      }
});

test("the figure of an archetype met beside an attacking creature stands on neither the creature nor the character", () => {
  for (const [id, sheets] of Object.entries(SCENE_CREATURES))
    for (const [archetype, sheet] of Object.entries(SCENE_MAGES))
      for (const mageX of PLACES) {
        const creature = standingCreature(id, mageX);
        const drawing = {
          met: { key: "met", idle: sheet.idle },
          creature: { bite: sheets.bite },
          mage: { idle: sheet.idle },
        };
        const figure = metFigure(drawing, { x: mageX, from: null });
        const met = sheetPixels(
          sheet.idle,
          0,
          figure.idle.x,
          GROUND,
          figure.faces === "left",
        );
        const mage = sheetPixels(
          sheet.idle,
          0,
          mageX,
          GROUND,
          creature.side === "left",
        );
        const at = `${archetype} met at ${mageX} beside the ${id}`;
        assert.ok(!meet(met, creature.pixels), `${at}: on the creature`);
        assert.ok(!meet(met, mage), `${at}: on the character`);
      }
});
