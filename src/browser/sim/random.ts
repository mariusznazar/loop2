/** Kinds of draw; each has its own generator, derived from the map run's seed. */
export type Stream =
  | "layout"
  | "wander"
  | "gather"
  | "attack"
  | "next"
  | "piece"
  | "sparing"
  | "extraction"
  | "cooking"
  | "dodge"
  | "dressing";

/** A fixed distinct constant per stream: adding a stream changes no existing one. */
const STREAM_CONSTANT: Record<Stream, number> = {
  layout: 0x4c41594f,
  wander: 0x57414e44,
  gather: 0x47415448,
  attack: 0x4154544b,
  next: 0x4e455854,
  piece: 0x50494543,
  sparing: 0x464c4e54,
  extraction: 0x45585452,
  cooking: 0x434f4f4b,
  dodge: 0x444f4447,
  dressing: 0x44524553,
};

/** MurmurHash3's 32-bit finaliser. */
function fmix32(value: number): number {
  let h = value >>> 0;
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** One mulberry32 step over a uint32 state: a value in [0, 1) and the next state. */
export function nextRandom(state: number): { value: number; state: number } {
  const next = (state + 0x6d2b79f5) >>> 0;
  let t = next;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { value: ((t ^ (t >>> 14)) >>> 0) / 4294967296, state: next };
}

/**
 * The draw of a chance from the generator at `state`, made only where the chance is above 0 (D-22):
 * whether it falls under the chance, and the state after it, `state` itself where nothing is drawn.
 */
export function drawnUnder(
  chance: number,
  state: number,
): { hit: boolean; state: number } {
  if (chance <= 0) return { hit: false, state };
  const draw = nextRandom(state);
  return { hit: draw.value < chance, state: draw.state };
}

/** Initial state of a stream of the map run with this seed. */
export function streamState(seed: number, stream: Stream): number {
  return fmix32(seed ^ STREAM_CONSTANT[stream]);
}

/** The seed of the next send: a pure hash of the previous seed and the real time, not a draw. */
export function mixSeed(previous: number, realMs: number): number {
  const lo = realMs % 4294967296;
  const hi = Math.floor(realMs / 4294967296);
  return fmix32(previous ^ fmix32(lo ^ fmix32(hi + 0x9e3779b9)));
}

/**
 * The seed of the next map run of an earning loop: one draw, as a uint32, from the generator that
 * `streamState` starts for the stream "next" from the seed of the map run that ended. It draws from
 * no other stream and takes no real time (D-22).
 */
export function nextSeed(seed: number): number {
  return Math.floor(nextRandom(streamState(seed, "next")).value * 4294967296);
}

/** Who dodges in a fight. */
export type DodgeSide = "character" | "creature";

/**
 * The draw of a dodge of the `side` in the `round`, counted from 1, of the attack at `minute` of the
 * map run with this seed: a number in [0, 1). Made anew from these four alone, so neither the program
 * nor the draws before it change it, and it moves no other draw (D-1261, D-22).
 */
export function dodgeDraw(
  seed: number,
  minute: number,
  round: number,
  side: DodgeSide,
): number {
  let state = streamState(seed, "dodge");
  for (const part of [minute, round, side === "creature" ? 1 : 0])
    state = fmix32(state ^ part);
  return nextRandom(state).value;
}
