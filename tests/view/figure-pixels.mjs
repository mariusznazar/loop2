// The pixels of a figure's layers, the place of its face and what is wrong with a weapon in its hand, for
// the tests of what covers what.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { decodePng } from "./png-pixels.mjs";

const SKIN = new Set(["219,165,131", "240,198,164"]);

const sheets = new Map();
function pixelsOf(file) {
  if (!sheets.has(file)) sheets.set(file, decodePng(file).pixels);
  return sheets.get(file);
}

/** A pixel of a cell of `width` and `height` as it lies after quarter turns against the clock. */
export const turned = ([x, y], turns, width, height) =>
  [
    [x, y],
    [y, width - 1 - x],
    [width - 1 - x, height - 1 - y],
    [height - 1 - y, x],
  ][turns];

/** The filled pixels of a layer of a figure facing right, as `x,y` of the frame, with their colours. */
export function filled({ picture, cell, x, y, turns }) {
  const { file, width, height, frames } = picture;
  const pixels = pixelsOf(file);
  const left = (cell % frames) * width;
  const top = Math.floor(cell / frames) * height;
  const found = new Map();
  for (let row = 0; row < height; row++)
    for (let column = 0; column < width; column++) {
      const [r, g, b, a] = pixels[top + row][left + column];
      if (a === 0) continue;
      const [right, down] = turned([column, row], turns, width, height);
      found.set(`${x + right},${y + down}`, `${r},${g},${b}`);
    }
  return found;
}

const places = (found) =>
  [...found.keys()].map((at) => at.split(",").map(Number));
const least = (found, axis) =>
  Math.min(...places(found).map((place) => place[axis]));

/**
 * The face and the beard of a drawing of a head put at `x`, `y` with its quarter turns, as the set of
 * `x,y` of the frame. The dark beard of the mage has the colours of its hair, so the face is told by its
 * place: on the head as drawn, from the leftmost column and the top row of its skin on ahead and down.
 */
export function faceOf(character, drawing, { x, y, turns }) {
  const { picture, cell } = ARCHETYPE_FIGURES[character].parts.head[drawing];
  const head = filled({ picture, cell, x: 0, y: 0, turns: 0 });
  const skin = new Map([...head].filter(([, colour]) => SKIN.has(colour)));
  const [left, top] = [least(skin, 0), least(skin, 1)];
  return new Set(
    places(head)
      .filter((place) => place[0] >= left && place[1] >= top)
      .map((place) => {
        const [right, down] = turned(
          place,
          turns,
          picture.width,
          picture.height,
        );
        return `${x + right},${y + down}`;
      }),
  );
}

/** The same in a finished frame, whose `layer` holds the head of the drawing and turns given. */
export function faceInFrame(character, drawing, turns, layer) {
  const { picture, cell } = ARCHETYPE_FIGURES[character].parts.head[drawing];
  const head = filled({ picture, cell, x: 0, y: 0, turns });
  const here = filled(layer);
  const x = least(here, 0) - least(head, 0);
  const y = least(here, 1) - least(head, 1);
  return faceOf(character, drawing, { x, y, turns });
}

/** The clothes that can lie over a weapon: none, and a full dress with each tunic. */
export const OUTFITS = [
  {},
  ...["fiberTunic", "leatherTunic", "furTunic"].map((torso) => ({
    head: "fiberCap",
    torso,
    legs: "fiberLeggings",
    secondHand: "hideShield",
    back: "hideCarrier",
  })),
];

/** What is wrong with the weapon in one picture of a figure, its face and its near hand told, as words. */
export function faults({ layers, face, hand }, weapon, still) {
  const at = layers.findIndex(
    ({ picture }) => picture === THINGS[weapon].picture,
  );
  if (at === -1) return ["is not in the hand"];
  const all = [...filled(layers[at]).keys()];
  const over = new Set(
    layers.slice(at + 1).flatMap((layer) => [...filled(layer).keys()]),
  );
  const seen = all.filter((place) => !over.has(place));
  const covered = seen.filter((place) => face.has(place));
  const near = all.some((place) => {
    const [x, y] = place.split(",").map(Number);
    return Math.abs(x - hand.x) <= 1 && Math.abs(y - hand.y) <= 1;
  });
  return [
    ...(covered.length > 0
      ? [`covers ${covered.length} pixels of the face`]
      : []),
    ...(all.some((place) => Number(place.split(",")[1]) > 63)
      ? ["reaches below the ground"]
      : []),
    ...(near ? [] : ["lies off the hand"]),
    ...(still && seen.length * 2 < all.length
      ? [`shows ${seen.length} of its ${all.length} pixels`]
      : []),
  ];
}
