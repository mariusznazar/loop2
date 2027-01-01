// The rules every layout of a landscape keeps (D-622), at both far scales, for the tests of the scene.
import { FED_PEOPLE } from "../../dist/browser/sim/data/fed-people.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  SCENE,
  SCENE_FED,
  SCENE_FIGHT,
  SCENE_FIRE,
  SCENE_FURNACE,
  SCENE_PROPS,
} from "../../dist/browser/sim/data/scene.js";
import {
  HORIZON_LINE,
  markRow,
  stripBox,
  thingBox,
  wallBox,
} from "../../dist/browser/view/scene-depth.js";
import { decodePng } from "./png-pixels.mjs";

/**
 * The layouts that cannot keep the room for props without losing what their place shows, by key:
 * `columns`, the stretches of the room a wall takes, each by its first and last column, and
 * `placesLeft`, how many of the eight places are left. A place it takes is one of a resource its map does
 * not hold, whose prop does not stand there. A layout stands here only where moving its elements would
 * break its description.
 */
export const ROOM_EXCEPTIONS = {};

// Areas are given by their edges: the columns 16 to 319 end at the edge 320.
/** The room for props. Its sides are the margin the character keeps at the right edge of the frame. */
const ROOM = { left: 16, right: 320, top: 122, bottom: 152 };
/** The paths of the specks of light after a completion. */
const SPECKS = { left: 104, right: 249, top: 113, bottom: 137 };
const NEAREST_THING = 121;
const NEAREST_GROUND_END = 112;
/** The middle of the clearing, where the mage waits. */
const CLEARING_MIDDLE = 176;
const LEAST_IN_SIGHT = 0.1;
/** Samples to a pixel of the scene, each way, where what shows is counted. */
const SAMPLES = 2;
const FRAME = { left: 0, right: SCENE.width, top: 0, bottom: SCENE.height };

const placed = ({ picture, place }) => ({
  name: picture.file,
  left: place.x,
  right: place.x + picture.width,
  line: place.y,
});

/** The eight places of the room, each with its resource, the columns its prop takes and its line. */
const PLACES = Object.entries(SCENE_PROPS).map(([resource, spot]) => ({
  resource,
  ...placed(spot),
}));
const FIRE = placed(SCENE_FIRE);
/** Where the scene draws the furnace. */
const FURNACE_PLACE = {
  left: SCENE_FURNACE.place.x,
  right: SCENE_FURNACE.place.x + SCENE_FURNACE.picture.width,
  top: SCENE_FURNACE.place.y - SCENE_FURNACE.picture.height,
  bottom: SCENE_FURNACE.place.y,
};

/**
 * The columns and rows of its frame that any standing character fills, the cook the widest and the
 * same facing either way.
 */
const STANDING = { from: 16, to: 48, height: 34 };

/** Where the scene draws those of a group of those fed, its background pictures and the character beside them. */
function fedPlace(group) {
  const people = Object.entries(SCENE_FED.people)
    .filter(([person]) => FED_PEOPLE[person].group === group)
    .map(([, spot]) => spot);
  const spots = [...SCENE_FED.backgrounds[group], ...people];
  const tall = spots.map(({ picture }) => picture.height);
  return {
    left: SCENE_FED.mageAt + STANDING.from,
    right: Math.max(...spots.map(placed).map(({ right }) => right)),
    top: SCENE.groundLine - Math.max(STANDING.height, ...tall),
    bottom: SCENE.groundLine,
  };
}

/** A figure's columns in its frame where it faces left, and its width. */
const FIGURE = { left: 19, width: 25 };

/** The first columns of the mage's figure at its places, on both sides of each prop. */
const MAGE_STANDS = Object.values(SCENE_PROPS).flatMap(({ mageAt, across }) =>
  [mageAt, across.mageAt].map((x) => x + FIGURE.left),
);

/** How many columns past the side of its standing figure a character reaches as it gathers and runs. */
const MOVING_REACH = 3;

/**
 * The characters and creatures. The figure of a character met while a creature attacks stands left of the
 * mage where it fits in the frame there; the farthest to the left is the character that runs across the
 * fibre, which starts at column 2. A creature runs in from the edge of the frame on the side it stands on.
 */
export const FIGURES = {
  name: "a character or a creature",
  left: Math.min(
    ...MAGE_STANDS.flatMap((x) => [
      x - MOVING_REACH,
      x - SCENE_FIGHT.metGap - FIGURE.width,
    ]).filter((x) => x >= 0),
  ),
  right: SCENE.width,
  line: SCENE.groundLine,
};

const decoded = new Map();

/** The rows of pixels of a picture of the game, by its file. */
function spritePixels(file) {
  if (!decoded.has(file)) decoded.set(file, decodePng(file).pixels);
  return decoded.get(file);
}

/**
 * The filled pixels of a picture placed in the scene, as keys, each cell of it `width` wide, the cells
 * counted along a line of `frames` and then down.
 */
export function filledAt(
  { file, width, height, frames },
  cell,
  left,
  top,
  place = (x, y) => [x, y],
) {
  const pixels = spritePixels(file);
  const column = cell % frames;
  const row = Math.floor(cell / frames);
  const filled = [];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (pixels[y + row * height][column * width + x][3] > 0) {
        const [right, down] = place(x, y);
        filled.push([left + right, top + down]);
      }
  return filled;
}

const named = ({ picture, x, side, y, near }) =>
  `${picture.file} at ${x ?? side},${y ?? near}`;

/** An upright element with the edges of its box and its opaque pixels. */
function upright(element, box, pixelsOf) {
  const { picture, mirrored } = element;
  const pixels = pixelsOf(picture.file);
  return {
    ...box,
    right: box.left + box.width,
    bottom: box.top + box.height,
    picture,
    line: element.y,
    name: named(element),
    opaque: (column, row) =>
      pixels[row][mirrored ? picture.width - 1 - column : column][3] >= 128,
  };
}

/** The columns of the frame in which opaque pixels of an upright element lie inside the area. */
function columnsInside(standing, area) {
  const { picture } = standing;
  const across = standing.width / picture.width;
  const down = standing.height / picture.height;
  const columns = new Set();
  for (let row = 0; row < picture.height; row++) {
    const top = standing.top + row * down;
    if (top >= area.bottom || top + down <= area.top) continue;
    for (let column = 0; column < picture.width; column++) {
      if (!standing.opaque(column, row)) continue;
      const from = Math.max(area.left, standing.left + column * across);
      const to = Math.min(area.right, standing.left + (column + 1) * across);
      for (let x = Math.floor(from); x < to; x++) columns.add(x);
    }
  }
  return [...columns].sort((a, b) => a - b);
}

/** Whether a point of the frame lies on an opaque pixel of an upright element. */
function covers(standing, x, y) {
  const across = (x - standing.left) / standing.width;
  const down = (y - standing.top) / standing.height;
  if (!(across >= 0 && across < 1 && down >= 0 && down < 1)) return false;
  return standing.opaque(
    Math.floor(across * standing.picture.width),
    Math.floor(down * standing.picture.height),
  );
}

/** How many of the eight places for props are left where the stretches of columns given are taken. */
export function placesLeft(taken) {
  return PLACES.filter(
    ({ left, right }) =>
      !taken.some(([first, last]) => first < right && last >= left),
  ).length;
}

function roomFaults({ things, walls, strips }, exception) {
  const enters = ({ name }, columns) =>
    `${name} enters the room for props, columns ${columns[0]} to ${columns.at(-1)}`;
  const faults = [];
  for (const standing of [...things, ...strips]) {
    const columns = columnsInside(standing, ROOM);
    if (columns.length > 0) faults.push(enters(standing, columns));
  }
  const listed = exception?.columns ?? [];
  const taken = new Set();
  for (const wall of walls) {
    const columns = columnsInside(wall, ROOM);
    for (const x of columns) taken.add(x);
    const beyond = columns.filter(
      (x) => !listed.some(([first, last]) => x >= first && x <= last),
    );
    if (beyond.length > 0) faults.push(enters(wall, beyond));
  }
  if (exception === undefined) return faults;
  if (listed.length === 0) faults.push("the exception lists no columns");
  for (const [first, last] of listed)
    if (![...taken].some((x) => x >= first && x <= last))
      faults.push(`no wall takes the listed columns ${first} to ${last}`);
  const left = placesLeft(listed);
  if (exception.placesLeft !== left)
    faults.push(
      `the exception lists ${exception.placesLeft} places left, its columns leave ${left}`,
    );
  return faults;
}

/**
 * What stands over a place the layout of a map keeps clear, of the furnace or of those fed. A far
 * strip is left out: it is the backdrop at the horizon, drawn behind everything that stands, and the
 * slope behind Zbocze reaches below the top of the furnace from edge to edge.
 */
function placeFaults({ things, walls }, place, of) {
  return [...things, ...walls]
    .filter((standing) => columnsInside(standing, place).length > 0)
    .map(({ name }) => `${name} stands over the place of ${of}`);
}

/** `resources` are those the map of the layout holds, so those whose props may stand in its scene. */
function orderFaults({ things, walls }, resources) {
  const props = PLACES.filter(({ resource }) => resources.includes(resource));
  const faults = things
    .filter(({ line }) => line <= HORIZON_LINE || line > NEAREST_THING)
    .map(({ name }) => `${name} is not between the horizon and the props`);
  for (const wall of walls) {
    if (wall.line <= HORIZON_LINE)
      faults.push(`${wall.name} does not reach the ground`);
    const columns = columnsInside(wall, FRAME);
    for (const { name, left, right, line } of [...props, FIRE, FIGURES])
      if (wall.line >= line && columns.some((x) => x >= left && x < right))
        faults.push(`${wall.name} stands in front of ${name}`);
  }
  return faults;
}

function speckFaults({ things, walls, strips }, groundEnd) {
  const faults = [...things, ...walls, ...strips]
    .filter((standing) => columnsInside(standing, SPECKS).length > 0)
    .map(({ name }) => `${name} touches the paths of the specks`);
  if (groundEnd !== null && groundEnd > NEAREST_GROUND_END)
    faults.push(`the ground ends too near, at line ${groundEnd}`);
  return faults;
}

function plaqueFaults({ things, walls, strips }, { left, right }) {
  const faults = [];
  if (left.x >= CLEARING_MIDDLE)
    faults.push("the left plaque does not come from the left");
  if (right.x <= CLEARING_MIDDLE)
    faults.push("the right plaque does not come from the right");
  for (const { x, y } of [left, right])
    if (
      ![...things, ...walls, ...strips].some(
        (standing) =>
          y <= (standing.top + standing.bottom) / 2 && covers(standing, x, y),
      )
    )
      faults.push(`the plaque at ${x},${y} is in no upper half of an element`);
  return faults;
}

/** The edges of the frame beyond which a box reaches. */
function edgesPassed({ left, right, top, bottom }) {
  // Room for the rounding of the fractions of a pixel.
  const slack = 1e-6;
  return [
    left < FRAME.left - slack && "left",
    right > FRAME.right + slack && "right",
    top < FRAME.top - slack && "top",
    bottom > FRAME.bottom + slack && "bottom",
  ].filter(Boolean);
}

/** The box around a mark: its middle and width change evenly with the line, so its two end lines bound it. */
function markBox(mark, farScale) {
  const rows = [mark.near, mark.far].map((line) =>
    markRow(mark, line, farScale),
  );
  return {
    left: Math.min(...rows.map(({ middle, width }) => middle - width / 2)),
    right: Math.max(...rows.map(({ middle, width }) => middle + width / 2)),
    top: mark.far,
    bottom: mark.near,
    picture: mark.picture,
    name: named(mark),
  };
}

function wholeFaults({ things, walls, strips }, layout, kind, farScale) {
  const mayLeave = ({ picture }) => {
    const key = Object.keys(kind.pictures).find(
      (name) => kind.pictures[name].file === picture.file,
    );
    return kind.mayLeave[key] ?? [];
  };
  const marks = layout.marks.map((mark) => markBox(mark, farScale));
  const faults = [...things, ...walls, ...strips, ...marks].flatMap((box) =>
    edgesPassed(box)
      .filter((edge) => !mayLeave(box).includes(edge))
      .map((edge) => `${box.name} leaves the frame by the edge ${edge}`),
  );
  for (const thing of things)
    if (mayLeave(thing).includes("top") && thing.top > 0)
      faults.push(`${thing.name} is cut by no upper edge`);
  const groundFrom = layout.groundEnd ?? HORIZON_LINE;
  for (const { name, top, bottom } of marks)
    if (top <= HORIZON_LINE || top < groundFrom || bottom <= top)
      faults.push(`${name} does not lie on the ground`);
  return faults;
}

/** The things and strips of which too little shows; what leaves the frame counts as hidden. */
function sightFaults({ things, walls, strips }, groundEnd) {
  const across = SCENE.width * SAMPLES;
  const owner = new Array(across * SCENE.height * SAMPLES).fill(null);
  const own = new Map();
  const lay = (standing, lowest) => {
    let count = 0;
    const firstRow = Math.floor(standing.top * SAMPLES);
    const firstColumn = Math.floor(standing.left * SAMPLES);
    for (let row = firstRow; row < standing.bottom * SAMPLES; row++)
      for (
        let column = firstColumn;
        column < standing.right * SAMPLES;
        column++
      ) {
        const x = (column + 0.5) / SAMPLES;
        const y = (row + 0.5) / SAMPLES;
        if (!covers(standing, x, y)) continue;
        count++;
        if (x > 0 && x < SCENE.width && y > 0 && y < lowest)
          owner[row * across + column] = standing;
      }
    own.set(standing, count);
  };
  // The stage draws in this order: the strips, the ground over them, then what stands on it, by line.
  const byLine = (a, b) => a.line - b.line;
  for (const strip of [...strips].sort(byLine))
    lay(strip, groundEnd ?? HORIZON_LINE);
  for (const standing of [...things, ...walls].sort(byLine))
    lay(standing, SCENE.height);
  const seen = new Map();
  for (const standing of owner)
    if (standing !== null) seen.set(standing, (seen.get(standing) ?? 0) + 1);
  return [...things, ...strips]
    .map((standing) => ({
      name: standing.name,
      share: (seen.get(standing) ?? 0) / Math.max(1, own.get(standing)),
    }))
    .filter(({ share }) => share < LEAST_IN_SIGHT)
    .map(({ name, share }) => `${name} shows ${share.toFixed(2)} of itself`);
}

const elementsOf = ({ strips, marks, things, walls }) => [
  ...strips,
  ...marks,
  ...things,
  ...walls,
];

/** That the pictures of a kind are the game's own is held where the packs are listed, in icons.test.mjs. */
function pictureFaults(layout, kind) {
  const files = new Set(Object.values(kind.pictures).map(({ file }) => file));
  return elementsOf(layout)
    .filter(({ picture }) => !files.has(picture.file))
    .map((element) => `${named(element)} is no picture of its kind`);
}

/**
 * What a layout of the kind breaks, each fault with the number of its rule: 1 the room for props, 2 the
 * order of what stands, 3 the paths of the specks, 4 the sources of plaques, 5 whole things, 6 things in
 * sight, 7 the pictures of its own kind, 8 the place of the furnace, 9 that of those fed with the
 * character beside them. `furnace` says that the map of the layout has one, and `fed` names the groups
 * of those fed on the maps of the layout. `exception` is the layout's entry in the list of exceptions,
 * `resources` are those its map holds, every one of the data where it is left out, and `pixelsOf` gives
 * the rows of pixels of a picture by its file.
 */
export function layoutFaults(
  layout,
  kind,
  {
    exception,
    resources = Object.keys(SCENE_PROPS),
    furnace = false,
    fed = [],
    pixelsOf = spritePixels,
  } = {},
) {
  return ["perspective", "equal"].flatMap((farScale) => {
    const standing = {
      things: layout.things.map((thing) =>
        upright(thing, thingBox(thing, farScale), pixelsOf),
      ),
      walls: layout.walls.map((wall) => upright(wall, wallBox(wall), pixelsOf)),
      strips: layout.strips.map((strip) =>
        upright(strip, stripBox(strip), pixelsOf),
      ),
    };
    return [
      roomFaults(standing, exception),
      orderFaults(standing, resources),
      speckFaults(standing, layout.groundEnd),
      plaqueFaults(standing, layout.plaques),
      wholeFaults(standing, layout, kind, farScale),
      sightFaults(standing, layout.groundEnd),
      pictureFaults(layout, kind),
      furnace ? placeFaults(standing, FURNACE_PLACE, "the furnace") : [],
      fed.flatMap((group) =>
        placeFaults(standing, fedPlace(group), "those fed"),
      ),
    ].flatMap((texts, at) =>
      texts.map((text) => ({ rule: at + 1, farScale, text })),
    );
  });
}

const mapsOf = (of, maps) =>
  Object.values(maps).filter(({ layout }) => layout === of);

/** The groups of those fed on the maps shown in the layout, each once. */
function fedGroupsOf(of, maps) {
  const groups = mapsOf(of, maps).flatMap(({ fed }) =>
    fed === undefined ? [] : [FED_PEOPLE[fed.people[0]].group],
  );
  return [...new Set(groups)];
}

/** The resources of the maps shown in the layout; undefined where no map names it. */
function resourcesOf(of, maps) {
  const shown = mapsOf(of, maps);
  if (shown.length === 0) return undefined;
  return shown.flatMap(({ resources }) => resources.map(({ id }) => id));
}

/**
 * What the tables of the landscapes break: the faults of every layout, an exception that names no layout
 * and a picture of a kind that stands in none of its layouts.
 */
export function landscapeFaults(
  kinds,
  layouts,
  { exceptions = ROOM_EXCEPTIONS, maps = MAPS, pixelsOf } = {},
) {
  const faults = Object.entries(layouts).flatMap(([of, layout]) =>
    layoutFaults(layout, kinds[layout.kind], {
      exception: exceptions[of],
      resources: resourcesOf(of, maps),
      furnace: mapsOf(of, maps).some(({ furnace }) => furnace !== undefined),
      fed: fedGroupsOf(of, maps),
      pixelsOf,
    }).map((fault) => ({ of, ...fault })),
  );
  for (const of of Object.keys(exceptions))
    if (!Object.hasOwn(layouts, of))
      faults.push({ of, rule: 1, text: "the exception is of no layout" });
  for (const [of, kind] of Object.entries(kinds)) {
    const standing = new Set(
      Object.values(layouts)
        .filter((layout) => layout.kind === of)
        .flatMap(elementsOf)
        .map(({ picture }) => picture.file),
    );
    for (const { file } of Object.values(kind.pictures))
      if (!standing.has(file))
        faults.push({ of, rule: 7, text: `${file} stands in no layout` });
  }
  return faults;
}
