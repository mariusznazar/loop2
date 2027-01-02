import { JOURNEY, LANDS, type Bound, type LandId } from "./data/lands.js";
import type { MapId } from "./data/maps.js";
import type { ResourceId } from "./data/resources.js";
import { hexDistance } from "./hex.js";
import { nextRandom } from "./random.js";
import type { Hex, OutingRun } from "./types.js";

/** The patch of a land that holds a tile, by its place in the lattice of the patches; the camp's is 0, 0. */
export type Patch = { a: number; b: number };

/** The numbers a tile drew for one resource of its land, and whether the resource lies on it. */
export type DrawnResource = {
  id: ResourceId;
  chance: number;
  stock: number;
  renewMinutes: number;
  lies: boolean;
};

export type DrawnTile = {
  land: LandId;
  temperature: number;
  /** Every resource of the land, in the order of the land's data; none on the camp tile (D-1167). */
  resources: DrawnResource[];
};

export type JourneyTile = {
  land: LandId;
  temperature: number;
  /** The resources that lie on the tile, each with the stock it was made with. */
  resources: { id: ResourceId; stock: number; renewMinutes: number }[];
};

/** A constant for each use of a world's seed, so that no use moves the draws of another. */
const TILE_DRAWS = 0x54494c45;
const STRAY_DRAWS = 0x53545259;
const TURN_DRAW = 0x5455524e;

/** The height of a row of tiles, the steps between two tiles of a row being 1. */
const ROW_HEIGHT = Math.sqrt(3) / 2;

/** The place of the camp in every world of a journey. */
export const CAMP: Hex = { q: 0, r: 0 };

/** The generator state that a state and one more value give. */
function derive(state: number, value: number): number {
  const mixed = nextRandom((state ^ value) >>> 0).value;
  return Math.floor(mixed * 4294967296);
}

/** The stray drawn at one corner of the grid: each of its two parts from -1 to 1 times √½, so no longer than 1. */
function strayAt(seed: number, i: number, j: number): [number, number] {
  const first = nextRandom(derive(derive(derive(seed, STRAY_DRAWS), i), j));
  const second = nextRandom(first.state);
  return [
    (first.value * 2 - 1) * Math.SQRT1_2,
    (second.value * 2 - 1) * Math.SQRT1_2,
  ];
}

/** The stray at a point of the plane, evenly between the four corners of the grid around it. */
function stray(seed: number, x: number, y: number): [number, number] {
  const u = x / JOURNEY.strayScale;
  const v = y / JOURNEY.strayScale;
  const i = Math.floor(u);
  const j = Math.floor(v);
  const fx = u - i;
  const fy = v - j;
  const [a, b, c, d] = [
    strayAt(seed, i, j),
    strayAt(seed, i + 1, j),
    strayAt(seed, i, j + 1),
    strayAt(seed, i + 1, j + 1),
  ];
  const mix = (k: 0 | 1): number =>
    (a[k] * (1 - fx) + b[k] * fx) * (1 - fy) +
    (c[k] * (1 - fx) + d[k] * fx) * fy;
  return [mix(0), mix(1)];
}

/**
 * The unit vector by which the lattice of the patches of a world is turned around the camp, every
 * angle as likely as another. It takes arithmetic and a square root alone, since engines may round
 * the sine and the cosine differently, and one seed is one world in every browser.
 */
function turnOf(seed: number): [cos: number, sin: number] {
  let state = derive(seed, TURN_DRAW);
  // A point drawn in the square until it falls in the ring between a tenth and the whole of the unit
  // circle, whose direction is then even.
  for (;;) {
    const first = nextRandom(state);
    const second = nextRandom(first.state);
    state = second.state;
    const u = first.value * 2 - 1;
    const v = second.value * 2 - 1;
    const square = u * u + v * v;
    if (square >= 0.01 && square <= 1) {
      const length = Math.sqrt(square);
      return [u / length, v / length];
    }
  }
}

/**
 * The patch that holds a tile. The patches are the hexagons of a lattice `patchWidth` tiles wide, the
 * camp in the middle of one and the lattice turned around it by an angle of the world's seed, so that
 * patches lie elsewhere in every world (D-1169). The tile is looked up at a point moved by the stray of the
 * seed, which is what makes their borders irregular.
 */
export function journeyPatch(seed: number, at: Hex): Patch {
  const x = at.q + at.r / 2;
  const y = at.r * ROW_HEIGHT;
  const fade =
    (hexDistance(at, CAMP) - JOURNEY.startRadius) / JOURNEY.startRadius;
  const reach = JOURNEY.patchStray * Math.min(Math.max(fade, 0), 1);
  const [dx, dy] = stray(seed, x, y);
  const [cos, sin] = turnOf(seed);
  const strayedX = x + reach * dx;
  const strayedY = y + reach * dy;
  // Turning keeps every distance, so the stray alone bounds how far apart two tiles are looked up.
  const r = (sin * strayedX + cos * strayedY) / ROW_HEIGHT;
  const q = cos * strayedX - sin * strayedY - r / 2;
  // The nearest centre of the lattice, by rounding the three coordinates of a hex (cube rounding).
  const exact = [q / JOURNEY.patchWidth, r / JOURNEY.patchWidth] as const;
  const third = -exact[0] - exact[1];
  let a = Math.round(exact[0]);
  let b = Math.round(exact[1]);
  const c = Math.round(third);
  const offA = Math.abs(a - exact[0]);
  const offB = Math.abs(b - exact[1]);
  const offC = Math.abs(c - third);
  if (offA > offB && offA > offC) a = -b - c;
  else if (offB > offC) b = -a - c;
  // Adding 0 turns a -0 into 0.
  return { a: a + 0, b: b + 0 };
}

/**
 * The land of a patch. `a - b` leaves another remainder by 3 for each of the six patches beside one,
 * so no two that touch share a land (D-1163). Which of the two other lands lies on a side follows from
 * the turn of the lattice.
 */
function landOfPatch({ a, b }: Patch): LandId {
  const remainder = (((a - b) % 3) + 3) % 3;
  if (remainder === 0) return JOURNEY.startingLand;
  return JOURNEY.otherLands[remainder - 1];
}

/**
 * Everything the world of this seed draws at this place, the same whatever was asked for before. Each
 * number is drawn on its own from the half of the bounds that the distance from the camp gives
 * (D-1165).
 */
export function drawnTile(seed: number, at: Hex): DrawnTile {
  const land = landOfPatch(journeyPatch(seed, at));
  const distance = hexDistance(at, CAMP);
  const hardness = Math.min(distance / JOURNEY.fullHardnessDistance, 1);
  let state = derive(derive(derive(seed, TILE_DRAWS), at.q), at.r);
  const draw = (): number => {
    const next = nextRandom(state);
    state = next.state;
    return next.value;
  };
  const number = ([easy, hard]: Bound): number =>
    easy + (hard - easy) * ((hardness + draw()) / 2);
  // Adding 0 turns a -0 into 0.
  const whole = (bound: Bound): number => Math.round(number(bound)) + 0;
  const temperature = whole(LANDS[land].temperature);
  if (distance === 0) return { land, temperature, resources: [] };
  const resources = LANDS[land].resources.map((resource) => {
    const chance = number(resource.chance);
    const stock = whole(resource.stock);
    const renewMinutes = whole(resource.renewMinutes);
    return {
      id: resource.id,
      chance,
      stock,
      renewMinutes,
      lies: draw() < chance,
    };
  });
  return { land, temperature, resources };
}

/** The tile of the world of this seed at this place. */
export function journeyTile(seed: number, at: Hex): JourneyTile {
  const { land, temperature, resources } = drawnTile(seed, at);
  return {
    land,
    temperature,
    resources: resources
      .filter(({ lies }) => lies)
      .map(({ id, stock, renewMinutes }) => ({ id, stock, renewMinutes })),
  };
}

/** The tiles of the hex grid between a place of a journey and the camp. */
export function tilesToCamp(at: Hex): number {
  return hexDistance(at, CAMP);
}

/**
 * Where the character of a journey stands: the land and the temperature of its tile and its way from
 * the camp. The one answer for the rules, the reader of saved games and the screens.
 */
export function journeyStanding({
  world,
  character,
}: {
  world: { seed: number };
  character: { at: Hex };
}): { land: LandId; temperature: number; tilesToCamp: number } {
  const { land, temperature } = journeyTile(world.seed, character.at);
  return { land, temperature, tilesToCamp: tilesToCamp(character.at) };
}

/** A run as far as its way from the camp goes: that of a journey holds a world, that of a map none. */
type Wayfarer = { character: { at: Hex } } & (
  { world: { seed: number }; farthest: number } | { mapId: MapId }
);

/** The tiles between the character of a journey and the camp, and null on a map, which has no camp. */
export function campDistance(run: Wayfarer): number | null {
  return "world" in run ? tilesToCamp(run.character.at) : null;
}

/**
 * The farthest a journey has been from the camp, the tile it stands on counted in, which its run takes
 * only after the game minute; null on a map.
 */
export function farthestWithHere(run: Wayfarer): number | null {
  return "world" in run
    ? Math.max(run.farthest, tilesToCamp(run.character.at))
    : null;
}

/** A journey's run with the tile it stands on counted into the farthest it has been; a map run as it is. */
export function reached<Run extends OutingRun>(run: Run): Run {
  if (!("world" in run)) return run;
  const farthest = farthestWithHere(run)!;
  return farthest > run.farthest ? { ...run, farthest } : run;
}
