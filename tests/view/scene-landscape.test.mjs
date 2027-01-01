import assert from "node:assert/strict";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  SCENE,
  SCENE_FIRE,
  SCENE_MOMENTS,
  SCENE_PROPS,
} from "../../dist/browser/sim/data/scene.js";
import {
  SCENE_FOREST,
  SCENE_KINDS,
  SCENE_LAYOUTS,
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../../dist/browser/sim/data/scene-landscape.js";
import { thingBox } from "../../dist/browser/view/scene-depth.js";
import { momentOf } from "../../dist/browser/view/scene-moments.js";
import { landscapeFaults, layoutFaults, placesLeft } from "./layout-rules.mjs";
import { decodePng } from "./png-pixels.mjs";

const BOTH = ["perspective", "equal"];
const TALL = [SCENE_TREE_PICTURES.pineTall, SCENE_TREE_PICTURES.pineTall2];

/** The edges of a tree in the frame. */
function boxOf(tree, farScale) {
  const { left, top, width, height } = thingBox(tree, farScale);
  return { left, right: left + width, top, bottom: top + height };
}

const overlap = (a, b) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

const named = (tree) => `${tree.picture.file} at ${tree.x},${tree.y}`;

test("the data name the six pictures of the trees and the tile of snow with the sizes of the files, and every picture stands", () => {
  // decision: D-314 "The background of the scene shows the landscape of the kind of place the map is"
  // decision: D-622 "An element names its picture and its place and holds no size"
  assert.equal(Object.keys(SCENE_TREE_PICTURES).length, 6);
  for (const picture of [...Object.values(SCENE_TREE_PICTURES), SCENE_SNOW]) {
    const { width, height } = decodePng(picture.file);
    assert.deepEqual(
      [picture.width, picture.height, picture.frames],
      [width, height, 1],
      picture.file,
    );
  }
  assert.deepEqual(
    new Set(SCENE_FOREST.map((tree) => tree.picture.file)),
    new Set(Object.values(SCENE_TREE_PICTURES).map((p) => p.file)),
  );
  for (const tree of SCENE_FOREST)
    assert.deepEqual(Object.keys(tree).sort(), [
      "mirrored",
      "picture",
      "x",
      "y",
    ]);
});

test("the forest stands in the tables of the landscapes: its kind, and a layout with its trees and the two points of the plaques", () => {
  assert.deepEqual(SCENE_KINDS.forest, {
    name: "Las",
    pictures: SCENE_TREE_PICTURES,
    ground: SCENE_SNOW,
    still: "forest-scene.png",
    mayLeave: {},
  });
  assert.deepEqual(SCENE_LAYOUTS.forest1, {
    kind: "forest",
    strips: [],
    marks: [],
    things: SCENE_FOREST,
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 120, y: 50 }, right: { x: 265, y: 50 } },
  });
  assert.equal(SCENE_FOREST.length, 22);
});

/** The fields an element of each list of a layout may hold: its picture and its place. */
const ELEMENT_FIELDS = {
  strips: ["mirrored", "picture", "x", "y"],
  marks: ["far", "mirrored", "near", "picture", "x"],
  things: ["mirrored", "picture", "x", "y"],
  walls: ["mirrored", "picture", "side", "y"],
};

/** The elements that hold another field, or a picture of another size than the one of their kind. */
const elementsWithSize = (kinds, layouts) =>
  Object.entries(layouts).flatMap(([of, layout]) =>
    Object.entries(ELEMENT_FIELDS).flatMap(([list, fields]) =>
      layout[list]
        .filter(
          (element) =>
            !isDeepStrictEqual(Object.keys(element).sort(), fields) ||
            !Object.values(kinds[layout.kind].pictures).some((picture) =>
              isDeepStrictEqual(picture, element.picture),
            ),
        )
        .map(({ picture }) => `${of}: ${picture.file} in ${list}`),
    ),
  );

test("no strip, mark, thing or wall of any layout holds a size", () => {
  // decision: D-622 "An element names its picture and its place and holds no size"
  assert.deepEqual(elementsWithSize(SCENE_KINDS, SCENE_LAYOUTS), []);
  const reed = { file: "reed.png", width: 10, height: 20, frames: 1 };
  const kinds = { bog: { pictures: { reed } } };
  const upright = { picture: reed, x: 10, y: 100, mirrored: false };
  const elements = {
    strips: upright,
    marks: { picture: reed, x: 10, near: 110, far: 100, mirrored: false },
    things: upright,
    walls: { picture: reed, side: "left", y: 100, mirrored: false },
  };
  for (const [list, element] of Object.entries(elements)) {
    const withElement = (held) => ({
      bog1: { ...madeUpLayout([]), [list]: [held] },
    });
    assert.deepEqual(elementsWithSize(kinds, withElement(element)), []);
    for (const sized of [
      { ...element, scale: 0.8 },
      { ...element, picture: { ...reed, width: 8 } },
    ])
      assert.deepEqual(elementsWithSize(kinds, withElement(sized)), [
        `bog1: reed.png in ${list}`,
      ]);
  }
});

/** The maps whose layout belongs to another kind than theirs. */
const layoutsOfAnotherKind = (maps, layouts) =>
  Object.entries(maps)
    .filter(([, map]) => layouts[map.layout].kind !== map.kind)
    .map(([id]) => id);

/** A layout's elements without their order and without the sources of plaques. */
function elementsOf(layout) {
  return JSON.stringify(
    Object.entries(layout)
      .filter(([part]) => part !== "plaques")
      .map(([part, value]) => [
        part,
        Array.isArray(value)
          ? value.map((element) => JSON.stringify(element)).sort()
          : value,
      ])
      .sort(([a], [b]) => a.localeCompare(b)),
  );
}

/** The maps that repeat the elements of the layout of an earlier map of their kind. */
function repeatedLayouts(maps, layouts) {
  const seen = new Set();
  return Object.entries(maps)
    .filter(([, map]) => {
      const look = `${map.kind} ${elementsOf(layouts[map.layout])}`;
      const repeated = seen.has(look);
      seen.add(look);
      return repeated;
    })
    .map(([id]) => id);
}

/** The layouts that no map uses, or more than one. */
const layoutsNotOfOneMap = (maps, layouts) =>
  Object.keys(layouts).filter(
    (key) =>
      Object.values(maps).filter((map) => map.layout === key).length !== 1,
  );

const madeUpLayout = (things, plaque = 1) => ({
  kind: "bog",
  strips: [],
  marks: [],
  things,
  walls: [],
  groundEnd: null,
  plaques: { left: { x: plaque, y: 1 }, right: { x: 2, y: 1 } },
});
const REEDS = [
  { picture: { file: "reed.png" }, x: 10, y: 100, mirrored: false },
  { picture: { file: "reed.png" }, x: 20, y: 101, mirrored: false },
];
const BOG_MAPS = {
  first: { kind: "bog", layout: "bog1" },
  second: { kind: "bog", layout: "bog2" },
};

test("the layout of a map is of the map's kind", () => {
  // decision: D-622 "A layout belongs to one kind and to one map"
  assert.deepEqual(layoutsOfAnotherKind(MAPS, SCENE_LAYOUTS), []);
  const layouts = { bog1: madeUpLayout(REEDS), bog2: madeUpLayout([]) };
  assert.deepEqual(layoutsOfAnotherKind(BOG_MAPS, layouts), []);
  layouts.bog2 = { ...layouts.bog2, kind: "ravine" };
  assert.deepEqual(layoutsOfAnotherKind(BOG_MAPS, layouts), ["second"]);
});

test("no two maps of one kind have the same elements in the same places, whatever their order and their plaques", () => {
  // decision: D-622 "A layout belongs to one kind and to one map, and no two maps of one kind have the same elements in the same places."
  assert.deepEqual(repeatedLayouts(MAPS, SCENE_LAYOUTS), []);
  const moved = [{ ...REEDS[0], x: 11 }, REEDS[1]];
  const layouts = { bog1: madeUpLayout(REEDS), bog2: madeUpLayout(moved) };
  assert.deepEqual(repeatedLayouts(BOG_MAPS, layouts), []);
  layouts.bog2 = madeUpLayout([...REEDS].reverse(), 9);
  assert.deepEqual(repeatedLayouts(BOG_MAPS, layouts), ["second"]);
});

test("every layout is used by exactly one map", () => {
  // decision: D-314 "The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own."
  assert.deepEqual(layoutsNotOfOneMap(MAPS, SCENE_LAYOUTS), []);
  const layouts = { bog1: madeUpLayout(REEDS), bog2: madeUpLayout([]) };
  assert.deepEqual(layoutsNotOfOneMap(BOG_MAPS, layouts), []);
  const shared = { ...BOG_MAPS, third: { kind: "bog", layout: "bog1" } };
  assert.deepEqual(layoutsNotOfOneMap(shared, layouts), ["bog1"]);
  const unused = { first: BOG_MAPS.first };
  assert.deepEqual(layoutsNotOfOneMap(unused, layouts), ["bog2"]);
});

test("the pictures and the tile of every kind have the sizes of their files, and its still picture that of the scene", () => {
  for (const { pictures, ground, still } of Object.values(SCENE_KINDS)) {
    for (const picture of [...Object.values(pictures), ground]) {
      const { width, height } = decodePng(picture.file);
      assert.deepEqual(
        [picture.width, picture.height, picture.frames],
        [width, height, 1],
        picture.file,
      );
    }
    const { width, height } = decodePng(still);
    assert.deepEqual([width, height], [336, 152], still);
  }
});

test("every layout of the data keeps the rules of a layout at both scales, each picture of a kind stands in one, and every exception is needed", () => {
  // decision: D-622 "No standing thing, wall or far strip of a layout covers a character, a creature, the campfire or a prop at any place where the scene puts one"
  // decision: D-622 "Each layout gives one point on the left and one on the right of the clearing, each on a standing thing, a wall or a far strip"
  assert.ok(Object.keys(SCENE_LAYOUTS).length > 0);
  assert.deepEqual(landscapeFaults(SCENE_KINDS, SCENE_LAYOUTS), []);
});

// The probes of the rules: a made-up kind of full pictures, some with holes, and one layout that keeps
// every rule: two posts whose upper halves give the plaques.
const HOLES = {
  "hollow.png": (x, y) => y < 10,
  "half.png": (x) => x >= 40,
};
const made = (file, width, height) => ({ file, width, height, frames: 1 });
const CRAG = {
  post: made("post.png", 20, 60),
  trunk: made("trunk.png", 20, 110),
  stub: made("stub.png", 20, 105),
  rock: made("rock.png", 20, 20),
  pebble: made("pebble.png", 10, 20),
  hollow: made("hollow.png", 20, 60),
  slip: made("slip-wall.png", 2, 40),
  sliver: made("sliver-wall.png", 3, 40),
  narrow: made("narrow-wall.png", 16, 40),
  margin: made("margin-wall.png", 17, 40),
  wide: made("wide-wall.png", 40, 40),
  wider: made("wider-wall.png", 50, 40),
  widest: made("widest-wall.png", 60, 40),
  half: made("half.png", 80, 40),
  across: made("across.png", 336, 40),
  strip: made("strip.png", 336, 30),
  stream: made("stream.png", 100, 20),
};
const CRAG_KIND = {
  pictures: CRAG,
  mayLeave: { trunk: ["top"], stub: ["top"] },
};
const cragPixels = (file) => {
  const { width, height } = Object.values(CRAG).find((p) => p.file === file);
  return Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => [
      ...[0, 0, 0],
      HOLES[file]?.(x, y) ? 0 : 255,
    ]),
  );
};
const thing = (picture, x, y) => ({ picture, x, y, mirrored: false });
const wall = (picture, side, y) => ({ picture, side, y, mirrored: false });
const POSTS = [thing(CRAG.post, 60, 110), thing(CRAG.post, 290, 110)];
const CRAG_LAYOUT = {
  kind: "crag",
  strips: [],
  marks: [],
  things: POSTS,
  walls: [],
  groundEnd: null,
  plaques: { left: { x: 60, y: 60 }, right: { x: 290, y: 60 } },
};

/** The numbers of the rules the layout breaks with these parts in place of its own. */
function broken(parts, exception, kind = CRAG_KIND, resources = undefined) {
  const faults = layoutFaults({ ...CRAG_LAYOUT, ...parts }, kind, {
    exception,
    resources,
    pixelsOf: cragPixels,
  });
  return [...new Set(faults.map(({ rule }) => rule))].sort();
}
const withThing = (...added) => ({ things: [...POSTS, ...added] });

// Catches one place counted for all the groups together, and a place counted from the people alone. By the
// data the hut of the residents ends at column 295 and their last person at 261, and the lynxes, which
// have no background, end at 237.
test("what a layout keeps clear for those fed is counted for the group of its map, so the hut of the residents asks nothing of a map of the lynxes", () => {
  const { post, rock } = CRAG;
  const kinds = { crag: { ...CRAG_KIND, pictures: { post, rock } } };
  const inPlaceOf = (people, x) =>
    landscapeFaults(
      kinds,
      { crag1: { ...CRAG_LAYOUT, ...withThing(thing(rock, x, 121)) } },
      {
        exceptions: {},
        maps: { map: { layout: "crag1", resources: [], fed: { people } } },
        pixelsOf: cragPixels,
      },
    ).some(({ rule }) => rule === 9);
  const lynxes = ["lynx", "lynxKitten"];
  const residents = ["grandfather", "mother", "daughter"];
  assert.equal(inPlaceOf(lynxes, 282), false);
  assert.equal(inPlaceOf(residents, 282), true);
  assert.equal(inPlaceOf(lynxes, 225), true);
});

test("a layout that keeps every rule has no fault, a flat mark in the room for props and a thing right behind the room included", () => {
  assert.deepEqual(broken({}), []);
  const stream = { picture: CRAG.stream, x: 168, near: 145, far: 100 };
  assert.deepEqual(broken({ marks: [stream] }), []);
  assert.deepEqual(broken(withThing(thing(CRAG.rock, 40, 121))), []);
});

test("a rock in the room for props, a tree at line 122 and a wall across the room are refused", () => {
  // decision: D-622 "Beside the campfire each layout leaves room for eight props, one for each resource, none over another and none farther away than the berry bush, of which at most six are taken on a map at once, and only marks lying flat on the ground enter that room."
  assert.deepEqual(broken(withThing(thing(CRAG.rock, 65, 130))), [1, 2]);
  assert.deepEqual(broken(withThing(thing(CRAG.rock, 40, 122))), [2]);
  // It stands over the specks and in front of the moss and the bush too.
  const across = [wall(CRAG.across, "left", 130)];
  assert.deepEqual(broken({ walls: across }), [1, 2, 3]);
});

test("a wall stands nearer than the room only in the margins, and never in front of a character that runs across the fibre or of a creature that runs in", () => {
  assert.deepEqual(broken({ walls: [wall(CRAG.narrow, "left", 135)] }), []);
  assert.deepEqual(broken({ walls: [wall(CRAG.narrow, "left", 136)] }), [2]);
  // The character that runs across the fibre starts at column 2.
  assert.deepEqual(broken({ walls: [wall(CRAG.slip, "left", 152)] }), []);
  assert.deepEqual(broken({ walls: [wall(CRAG.sliver, "left", 152)] }), [2]);
  assert.deepEqual(broken({ walls: [wall(CRAG.narrow, "right", 135)] }), []);
  assert.deepEqual(broken({ walls: [wall(CRAG.narrow, "right", 136)] }), [2]);
  assert.deepEqual(broken({ walls: [wall(CRAG.margin, "left", 130)] }), [1]);
  assert.deepEqual(broken({ walls: [wall(CRAG.margin, "right", 130)] }), [1]);
  assert.deepEqual(broken({ walls: [wall(CRAG.wide, "right", 122)] }), []);
  assert.deepEqual(broken({ walls: [wall(CRAG.wide, "right", 123)] }), [1]);
});

test("nothing stands on the horizon or beyond it, and no strip reaches into the room", () => {
  assert.ok(broken(withThing(thing(CRAG.rock, 120, 80))).includes(2));
  assert.deepEqual(broken({ walls: [wall(CRAG.narrow, "left", 80)] }), [2]);
  const strip = { picture: CRAG.strip, x: 168, y: 130 };
  assert.ok(broken({ strips: [strip] }).includes(1));
});

test("a listed wall passes in its own columns alone, and is refused past them, in front of a prop, with a wrong count and once it is not needed", () => {
  // decision: D-622 "A landscape that cannot hold eight without losing what its kind of place shows is not drawn anew for them: its layout is named beside the check of the layouts with the part of the room it takes and the number of props it still holds, and it keeps every other rule"
  const right = (picture) => ({ walls: [wall(picture, "right", 130)] });
  const listed = { columns: [[296, 319]], placesLeft: 8 };
  assert.deepEqual(broken(right(CRAG.wide)), [1]);
  assert.deepEqual(broken(right(CRAG.wide), listed), []);
  assert.deepEqual(broken(right(CRAG.wider), listed), [1]);
  const toBush = { columns: [[276, 319]], placesLeft: 7 };
  assert.deepEqual(broken(right(CRAG.widest), toBush), [2]);
  assert.deepEqual(broken(right(CRAG.wide), { ...listed, placesLeft: 7 }), [1]);
  assert.deepEqual(broken(right(CRAG.narrow), listed), [1]);
  assert.deepEqual(broken({}, { columns: [], placesLeft: 8 }), [1]);
});

test("a listed wall may take the place of a prop only where the map does not hold its resource, and never that of the fire", () => {
  // decision: D-622 "No standing thing, wall or far strip of a layout covers a character, a creature, the campfire or a prop at any place where the scene puts one"
  const walls = [wall(CRAG.widest, "right", 130)];
  const toBush = { columns: [[276, 319]], placesLeft: 7 };
  const held = (...resources) =>
    broken({ walls }, toBush, CRAG_KIND, resources);
  assert.deepEqual(held("stick", "moss"), []);
  assert.deepEqual(held("stick", "berry"), [2]);
  assert.deepEqual(broken({ walls }, undefined, CRAG_KIND, ["stick"]), [1]);
  const options = { exceptions: { crag1: toBush }, pixelsOf: cragPixels };
  const { post, widest } = CRAG;
  const kinds = { crag: { ...CRAG_KIND, pictures: { post, widest } } };
  const layouts = { crag1: { ...CRAG_LAYOUT, walls } };
  const rules = (...ids) => {
    const map = { layout: "crag1", resources: ids.map((id) => ({ id })) };
    const faults = landscapeFaults(kinds, layouts, {
      ...options,
      maps: { map },
    });
    return [...new Set(faults.map(({ rule }) => rule))];
  };
  assert.deepEqual(rules("stick"), []);
  assert.deepEqual(rules("stick", "berry"), [2]);
});

test("an exception is for walls alone: a thing in the listed columns is refused", () => {
  const listed = { columns: [[296, 319]], placesLeft: 8 };
  const parts = {
    ...withThing(thing(CRAG.rock, 308, 131)),
    walls: [wall(CRAG.wide, "right", 130)],
  };
  assert.deepEqual(broken(parts, listed), [1, 2]);
});

test("only the opaque pixels of a wall take the room, on the side its mirroring puts them", () => {
  const half = wall(CRAG.half, "right", 130);
  // Opaque in its left 40 columns, so over 256 to 295; mirrored over 296 to 335.
  const listed = { columns: [[296, 319]], placesLeft: 8 };
  assert.deepEqual(broken({ walls: [half] }, listed), [1, 2]);
  assert.deepEqual(
    broken({ walls: [{ ...half, mirrored: true }] }, listed),
    [],
  );
});

test("the room holds the places of the eight props, and a taken stretch takes those it touches", () => {
  // decision: D-622 "Beside the campfire each layout leaves room for eight props, one for each resource"
  assert.equal(placesLeft([]), 8);
  // The fibre takes columns 17 to 34, the moss 39 to 52, the ore 59 to 75,
  // the berry bush 252 to 280.
  assert.equal(placesLeft([[16, 16]]), 8);
  assert.equal(placesLeft([[16, 17]]), 7);
  assert.equal(placesLeft([[34, 39]]), 6);
  assert.equal(placesLeft([[35, 38]]), 8);
  assert.equal(placesLeft([[53, 58]]), 8);
  assert.equal(placesLeft([[75, 75]]), 7);
  assert.equal(placesLeft([[281, 319]]), 8);
  assert.equal(placesLeft([[280, 319]]), 7);
  assert.equal(
    placesLeft([
      [16, 16],
      [39, 39],
      [252, 252],
    ]),
    6,
  );
  assert.equal(placesLeft([[16, 319]]), 0);
});

test("a thing over the paths of the specks and ground that ends nearer than line 112 are refused", () => {
  assert.deepEqual(broken(withThing(thing(CRAG.rock, 150, 113))), []);
  assert.deepEqual(broken(withThing(thing(CRAG.rock, 150, 114))), [3]);
  assert.deepEqual(broken({ groundEnd: 112 }), []);
  assert.deepEqual(broken({ groundEnd: 113 }), [3]);
});

test("a plaque comes out of the upper half of an element, on an opaque pixel, on its own side of the clearing", () => {
  const { left, right } = CRAG_LAYOUT.plaques;
  const from = (plaques) => ({ plaques: { left, right, ...plaques } });
  assert.deepEqual(broken(from({ left: { x: 60, y: 90 } })), [4]);
  assert.deepEqual(broken(from({ left: { x: 90, y: 60 } })), [4]);
  assert.deepEqual(broken(from({ left: right })), [4]);
  assert.deepEqual(broken(from({ right: left })), [4]);
  const strip = { picture: CRAG.strip, x: 168, y: 80 };
  const onStrip = from({ left: { x: 90, y: 60 } });
  assert.deepEqual(broken({ ...onStrip, strips: [strip] }), []);
  const hollow = [thing(CRAG.hollow, 60, 110), POSTS[1]];
  assert.deepEqual(broken({ things: hollow }), []);
  assert.deepEqual(
    broken({ things: hollow, ...from({ left: { x: 60, y: 54 } }) }),
    [4],
  );
});

test("an element leaves the frame only by an edge its kind allows, and a trunk that may leave by the upper edge reaches it at both scales", () => {
  // decision: D-622 "The game's data give each kind of place (D-314) its pictures, its tile of the ground and the edges of the frame by which a picture of it may leave the frame"
  assert.deepEqual(broken(withThing(thing(CRAG.rock, 5, 110))), [5]);
  assert.deepEqual(broken(withThing(thing(CRAG.trunk, 120, 110))), []);
  const closed = { ...CRAG_KIND, mayLeave: {} };
  const trunk = withThing(thing(CRAG.trunk, 120, 110));
  assert.deepEqual(broken(trunk, undefined, closed), [5]);
  // In perspective it is 112.5 lines tall and reaches the edge; at equal scale 105 do not.
  assert.deepEqual(broken(withThing(thing(CRAG.stub, 120, 110))), [5]);
});

test("a mark lies whole in the frame, on the ground and in front of its end", () => {
  const mark = { picture: CRAG.stream, x: 168, near: 145, far: 100 };
  assert.deepEqual(broken({ marks: [{ ...mark, x: 40 }] }), [5]);
  assert.deepEqual(broken({ marks: [{ ...mark, near: 153 }] }), [5]);
  assert.deepEqual(broken({ marks: [{ ...mark, far: 80 }] }), [5]);
  assert.deepEqual(broken({ marks: [{ ...mark, far: 145 }] }), [5]);
  assert.deepEqual(broken({ marks: [mark], groundEnd: 101 }), [5]);
});

test("a thing hidden behind another and a strip hidden by the ground are refused", () => {
  assert.deepEqual(broken(withThing(thing(CRAG.pebble, 60, 105))), [6]);
  const strip = { picture: CRAG.strip, x: 168, y: 111 };
  assert.deepEqual(broken({ strips: [strip] }), [6]);
  assert.deepEqual(broken({ strips: [strip], groundEnd: 111 }), []);
});

test("a picture of another kind in a layout, a picture of a kind in no layout and an exception of no layout are refused", () => {
  const { post, ...others } = CRAG;
  const strange = { ...CRAG_KIND, pictures: others };
  assert.deepEqual(broken({}, undefined, strange), [7]);
  const options = { exceptions: {}, pixelsOf: cragPixels };
  const layouts = { crag1: CRAG_LAYOUT };
  const kinds = { crag: { ...CRAG_KIND, pictures: { post } } };
  assert.deepEqual(landscapeFaults(kinds, layouts, options), []);
  const idle = { crag: { ...CRAG_KIND, pictures: { post, rock: CRAG.rock } } };
  assert.deepEqual(
    landscapeFaults(idle, layouts, options).map(({ rule }) => rule),
    [7],
  );
  options.exceptions = { crag2: { columns: [[296, 319]], placesLeft: 7 } };
  assert.deepEqual(
    landscapeFaults(kinds, layouts, options).map(({ rule }) => rule),
    [1],
  );
});

test("no tree covers a prop or the fire: it stands farther, or their boxes do not touch, at both scales", () => {
  const things = [...Object.values(SCENE_PROPS), SCENE_FIRE];
  for (const farScale of BOTH)
    for (const tree of SCENE_FOREST)
      for (const { picture, place } of things) {
        const box = {
          left: place.x,
          right: place.x + picture.width,
          top: place.y - picture.height,
          bottom: place.y,
        };
        assert.ok(
          tree.y < place.y || !overlap(boxOf(tree, farScale), box),
          `${farScale}: ${named(tree)} over ${picture.file}`,
        );
      }
});

test("the path of every speck lies on the snow of the clearing and touches no box of a tree, at both scales", () => {
  assert.ok(SCENE_MOMENTS.specks.length > 0);
  for (const { x, y, rise } of SCENE_MOMENTS.specks) {
    const path = { left: x, right: x + 1, top: y - rise, bottom: y + 1 };
    assert.ok(
      path.left >= 104 &&
        path.right <= 248 &&
        path.top >= 113 &&
        path.bottom <= 136,
      `speck ${x},${y} rising ${rise} leaves the clearing`,
    );
    for (const farScale of BOTH)
      for (const tree of SCENE_FOREST)
        assert.ok(
          !overlap(path, boxOf(tree, farScale)),
          `${farScale}: speck ${x},${y} passes over ${named(tree)}`,
        );
  }
});

test("the place each plaque comes out of lies in the upper half of the box of a tall pine, at both scales", () => {
  const places = Object.values(SCENE_LAYOUTS.forest1.plaques);
  assert.equal(places.length, 2);
  for (const { x, y } of places)
    for (const farScale of BOTH)
      assert.ok(
        SCENE_FOREST.some((tree) => {
          if (!TALL.includes(tree.picture)) return false;
          const box = boxOf(tree, farScale);
          return (
            x > box.left &&
            x < box.right &&
            y > box.top &&
            y <= (box.top + box.bottom) / 2
          );
        }),
        `${farScale}: ${x},${y} is in no crown of a tall pine`,
      );
});

// The sizes the stylesheet gives the plaque and the badge, in CSS pixels. At the scene's larger size a
// pixel of the scene is two CSS pixels and the plaque is its 24 px icon in a padding of 4 and a frame
// of 2; at the smaller one a pixel is one CSS pixel and the plaque is its 16 px icon in the frame
// alone. The badge is a line of 12 px text, 1.4 high, in a padding of 4 at both, its bottom edge 56 %
// of the mage's frame above that frame's bottom edge.
const SIZES = [
  { cssPixels: 2, plaque: 24 + 2 * 4 + 2 * 2 },
  { cssPixels: 1, plaque: 16 + 2 * 2 },
];
const BADGE_HEIGHT = 12 * 1.4 + 2 * 4;
const BADGE_BOTTOM = 0.56 * 64;

/** Every plaque a discovery can show at once, and one. */
function discoveries() {
  const everything = {
    trees: [],
    conditions: [],
    actions: Object.keys(ACTIONS),
    items: [...Object.keys(ITEMS), "campfire"],
    creatures: Object.keys(CREATURES),
    archetypes: Object.keys(ARCHETYPES),
  };
  const one = {
    ...everything,
    actions: everything.actions.slice(0, 1),
    items: [],
    creatures: [],
    archetypes: [],
  };
  return [one, everything].map(
    (discovery) =>
      momentOf({ discovery }, { mapId: "forest", minute: 1 }, "discovery")
        .plaques,
  );
}

// The badge stands at the same height wherever the mage stands or walks and its width follows its
// words, so it is taken as wide as the frame: no place of the mage is left out.
test("the plaques of a discovery and the badge do not overlap, at every place the mage stands, at both sizes of the scene", () => {
  const [one, most] = discoveries();
  assert.equal(one.length, 1);
  assert.ok(most.length > SCENE_MOMENTS.discovery.perRow);
  const bottom = SCENE.groundLine - BADGE_BOTTOM;
  for (const { cssPixels, plaque } of SIZES)
    for (const { x, y } of [...one, ...most])
      assert.ok(
        y + plaque / cssPixels / 2 <= bottom - BADGE_HEIGHT / cssPixels,
        `the plaque at ${x},${y} reaches the badge at ${cssPixels} CSS px a pixel`,
      );
});
