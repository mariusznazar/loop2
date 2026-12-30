import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import {
  SCENE,
  SCENE_FED,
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
} from "../sim/understanding-fixture.mjs";
import { FIGURES, filledAt, landscapeFaults } from "./layout-rules.mjs";
import { decodePng } from "./png-pixels.mjs";
import { onTile } from "./scene-timeline-fixture.mjs";

// The room a prop has, in the pixels of the 336 × 152 frame: the frost is 16 pixels deep at its
// deepest (D-372) and would cover a prop nearer to a side; the berry bush, the farthest prop, stands
// on line 122 and the mage on line 136, and every prop stands between the two. The limits hold for
// all the resources together, though no map holds them all today, since a new map is a change of data
// alone (D-18).
const FROST = 16;
const FARTHEST_LINE = 122;
const MAGE_LINE = 136;
const CREATURE_WIDTH = 64;
// The envelope that holds the mage and the craftsman standing, which the cook reaches past: 25 columns
// of the 64-pixel frame, 20 to 44 where the figure faces right and their mirror, 19 to 43, where it
// faces left, and 34 rows over the line it stands on.
const FIGURE = {
  right: { from: 20, to: 45 },
  left: { from: 19, to: 44 },
  height: 34,
};

const boxOf = ({ picture, place }) => ({
  left: place.x,
  right: place.x + picture.width,
  top: place.y - picture.height,
  bottom: place.y,
});

const figureAt = (mageAt, faces) => ({
  left: mageAt + FIGURE[faces].from,
  right: mageAt + FIGURE[faces].to,
  top: MAGE_LINE - FIGURE.height,
  bottom: MAGE_LINE,
});

const overlap = (a, b) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

const props = Object.entries(SCENE_PROPS);

// invariant: scene-picture-coverage
test("every resource of the data has a prop of its own, whose picture is no other resource's, in its file and in its pixels", () => {
  for (const resource of Object.keys(RESOURCES))
    assert.ok(
      Object.hasOwn(SCENE_PROPS, resource),
      `the resource ${resource} has no prop in SCENE_PROPS`,
    );
  const seen = new Map();
  for (const [resource, { picture }] of props) {
    const { width, height, pixels } = decodePng(picture.file);
    // A file copied under another name is the same picture too.
    for (const key of [picture.file, JSON.stringify([width, height, pixels])]) {
      assert.equal(
        seen.get(key),
        undefined,
        `${resource} stands in the same picture as ${seen.get(key)}`,
      );
      seen.set(key, resource);
    }
  }
});

test("the size of each prop in the data is the size of its file, one still frame", () => {
  for (const [resource, { picture }] of props) {
    const { width, height } = decodePng(picture.file);
    assert.deepEqual(
      [picture.width, picture.height, picture.frames],
      [width, height, 1],
      resource,
    );
  }
});

test("no two props touch, also of resources no map holds together, and none touches the fire or the waiting mage", () => {
  const boxes = [
    ...props.map(([resource, spot]) => [resource, boxOf(spot)]),
    ["fire", boxOf(SCENE_FIRE)],
  ];
  boxes.forEach(([name, box], i) => {
    for (const [other, otherBox] of boxes.slice(i + 1))
      assert.ok(!overlap(box, otherBox), `${name} over ${other}`);
    // The waiting mage keeps the way it walked in, so both ways count.
    for (const faces of ["left", "right"])
      assert.ok(
        !overlap(box, figureAt(SCENE.clearingX, faces)),
        `${name} over the waiting mage`,
      );
  });
});

test("the place of the furnace meets no prop's nor the campfire's, and lies in the frame clear of the frost", () => {
  // decision: D-622 "The layout of a map whose data place a furnace also keeps clear the place where the scene draws it, which lies over no prop and not over the campfire"
  const furnace = boxOf(SCENE_FURNACE);
  for (const [name, spot] of [...props, ["fire", SCENE_FIRE]])
    assert.ok(!overlap(furnace, boxOf(spot)), `the furnace over ${name}`);
  assert.ok(furnace.left >= FROST && furnace.right <= SCENE.width - FROST);
  assert.ok(furnace.bottom <= MAGE_LINE);
});

test("the data of the furnace give the size of a frame of its file, which holds it cold and burning", () => {
  const { picture } = SCENE_FURNACE;
  const { width, height } = decodePng(picture.file);
  assert.deepEqual(
    [picture.width * 2, picture.height, picture.frames],
    [width, height, 2],
  );
});

test("a character at the furnace reaches it and is whole in the frame", () => {
  const { picture, mageAt, mageFaces } = SCENE_FURNACE;
  const box = boxOf(SCENE_FURNACE);
  const figure = figureAt(mageAt, mageFaces);
  const between =
    mageFaces === "right" ? box.left - figure.right : figure.left - box.right;
  assert.ok(between <= 0, `${between} px short of it`);
  assert.ok(-between < picture.width / 2, `${-between} px over it`);
  assert.ok(figure.left >= 0 && figure.right <= SCENE.width);
});

/**
 * The faults of the rule `rule`, 8 the place of the furnace and 9 that of those fed, in a layout with
 * one rock standing with its foot at `x` and `line`.
 */
function placeFaults(
  x,
  line,
  { furnace, fed, part = "things", width = 4, rule = 8 },
) {
  const rock = { file: "rock.png", width, height: 4, frames: 1 };
  const layout = {
    kind: "crag",
    strips: [],
    marks: [],
    things: [],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 60, y: 60 }, right: { x: 290, y: 60 } },
    [part]: [
      part === "walls"
        ? { picture: rock, side: "right", y: line, mirrored: false }
        : { picture: rock, x, y: line, mirrored: false },
    ],
  };
  const map = {
    layout: "a",
    resources: [],
    ...(furnace && { furnace }),
    ...(fed && { fed }),
  };
  return landscapeFaults(
    { crag: { pictures: {}, mayLeave: {} } },
    { a: layout },
    {
      maps: { m: map },
      pixelsOf: () => Array(4).fill(Array(width).fill([0, 0, 0, 255])),
    },
  ).filter((fault) => fault.rule === rule);
}

test("the layout of a map with a furnace keeps its place clear of what stands, and no other layout has to", () => {
  // decision: D-622 "The layout of a map whose data place a furnace also keeps clear the place where the scene draws it"
  const tile = { col: 0, row: 0 };
  const { x, y } = SCENE_FURNACE.place;
  const middle = x + SCENE_FURNACE.picture.width / 2;
  const behind = y - 20;
  assert.ok(placeFaults(middle, behind, { furnace: tile }).length > 0);
  const wall = { furnace: tile, part: "walls" };
  assert.ok(placeFaults(0, behind, { ...wall, width: 40 }).length > 0);
  // A wall of four columns at the right edge stands beside the furnace.
  assert.deepEqual(placeFaults(0, behind, wall), []);
  assert.deepEqual(placeFaults(middle, behind, {}), []);
  assert.deepEqual(placeFaults(60, behind, { furnace: tile }), []);
});

test("the layout of a map with those fed keeps their place and the character's beside them clear, and no other layout has to", () => {
  // decision: D-622 "The layout of a map with those fed (D-1090) also keeps clear the place where the scene draws them and the place of the character beside them"
  const fed = { at: { col: 0, row: 0 }, people: ["oldMan", "girl"] };
  const faults = (x, map) => placeFaults(x, 116, { ...map, rule: 9 });
  const among = SCENE_FED.people.girl.place.x + 10;
  const character = SCENE_FED.mageAt + 24;
  assert.ok(faults(among, { fed }).length > 0, "among those fed");
  assert.ok(faults(character, { fed }).length > 0, "the character");
  assert.deepEqual(faults(among, {}), []);
  assert.deepEqual(faults(60, { fed }), []);
});

test("every prop stands between the line of the berry bush and the mage's line, clear of the frost at the sides", () => {
  for (const [resource, spot] of props) {
    const { left, right, bottom } = boxOf(spot);
    assert.ok(
      bottom >= FARTHEST_LINE && bottom <= MAGE_LINE,
      `${resource}: line ${bottom}`,
    );
    assert.ok(
      left >= FROST && right <= SCENE.width - FROST,
      `${resource}: columns ${left} to ${right - 1}`,
    );
  }
});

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

test("in every image of its movement, at both places, each character is whole in the frame and leaves a third of the prop seen", () => {
  // decision: D-364 "With „Obchód” the character crosses to the other side of the prop after each repeat"
  for (const [resource, spot] of props) {
    const prop = filledAt(
      spot.picture,
      0,
      spot.place.x,
      spot.place.y - spot.picture.height,
    ).map(String);
    const { movement } = chooseMovement(
      MOVEMENTS,
      PLAYS,
      { kind: "patrol", target: resource },
      "place",
      () => false,
    );
    for (const [archetype, figure] of Object.entries(ARCHETYPE_FIGURES))
      for (const place of [spot, spot.across])
        movement.images.forEach((image, index) => {
          const pixels = figurePixels(figure, image, place);
          const at = `${archetype}, ${resource} from ${place.mageAt}, image ${index}`;
          const columns = pixels.map(([x]) => x);
          assert.ok(Math.min(...columns) >= 0, `${at}: out on the left`);
          assert.ok(
            Math.min(...columns) >= FIGURES.left,
            `${at}: left of the columns no wall may cover`,
          );
          assert.ok(
            Math.max(...columns) < SCENE.width,
            `${at}: out on the right`,
          );
          const covering = new Set(pixels.map(String));
          const covered = prop.filter((pixel) => covering.has(pixel)).length;
          assert.ok(
            covered <= (prop.length * 2) / 3,
            `${at}: covers ${covered} of ${prop.length} pixels`,
          );
        });
  }
});

test("a character that runs between the two places of a prop is whole in the frame, also with the longest weapon in its hand", () => {
  for (const [resource, spot] of props)
    for (const [archetype, figure] of Object.entries(ARCHETYPE_FIGURES)) {
      const { first, frames } = SCENE_MAGES[archetype].run;
      for (const { mageAt } of [spot, spot.across])
        for (const gear of [null, { mainHand: "spear" }])
          for (const mirrored of [false, true])
            for (let frame = 0; frame < frames; frame++) {
              const layers = readyFrame(
                dressOf(archetype, gear),
                first + frame,
                mirrored,
              );
              const columns = layerPixels(figure, layers, mageAt).map(
                ([x]) => x,
              );
              const at = `${archetype}, ${resource} from ${mageAt}, frame ${frame}`;
              assert.ok(Math.min(...columns) >= 0, `${at}: out on the left`);
              assert.ok(
                Math.min(...columns) >= FIGURES.left,
                `${at}: left of the columns no wall may cover`,
              );
              assert.ok(
                Math.max(...columns) < SCENE.width,
                `${at}: out on the right`,
              );
            }
    }
});

test("a creature beside the mage at a prop stands whole in the frame, on the right but at both sides of the berry bush and the far side of the mushroom", () => {
  for (const [resource, spot] of props)
    for (const { mageAt } of [spot, spot.across]) {
      const { side, x } = creaturePlace(
        mageAt,
        SCENE.mageMiddle * 2,
        CREATURE_WIDTH,
        SCENE.width,
      );
      const left =
        resource === "berry" ||
        (resource === "mushroom" && mageAt === spot.across.mageAt);
      assert.equal(side, left ? "left" : "right", `${resource} at ${mageAt}`);
      assert.ok(x >= 0 && x + CREATURE_WIDTH <= SCENE.width, resource);
    }
});

test("the mage at a prop reaches it from both of its places", () => {
  for (const [resource, prop] of props)
    for (const spot of [prop, prop.across].map((place) => ({
      ...prop,
      ...place,
    }))) {
      const box = boxOf(spot);
      const figure = figureAt(spot.mageAt, spot.mageFaces);
      const between =
        spot.mageFaces === "right"
          ? box.left - figure.right
          : figure.left - box.right;
      assert.ok(between <= 0, `${resource}: ${between} px short of it`);
    }
});

test("on a tile that holds each resource of its map the scene of each map shows their props and no others, each at its place", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const sent = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  for (const [mapId, map] of Object.entries(MAPS)) {
    const stock = Object.fromEntries(map.resources.map(({ id }) => [id, 1]));
    const state = { ...sent, run: { ...sent.run, mapId } };
    const drawing = sceneDrawing(onTile(state, stock));
    assert.deepEqual(
      drawing.props.map(({ resource }) => resource).sort(),
      map.resources.map(({ id }) => id).sort(),
      mapId,
    );
    for (const { resource, x, y, href } of drawing.props) {
      const { place, picture } = SCENE_PROPS[resource];
      assert.deepEqual(
        [x, y, href],
        [place.x, place.y, `/sprites/${picture.file}`],
        `${mapId}: ${resource}`,
      );
    }
  }
});
