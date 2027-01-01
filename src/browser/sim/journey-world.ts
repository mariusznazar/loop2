import { CAMP, journeyTile, type JourneyTile } from "./journey-tiles.js";
import type { ResourceId } from "./data/resources.js";
import type { Hex } from "./types.js";

/** A tile that misses pieces, with how many it misses of each resource that misses some. */
type MissingTile = {
  at: Hex;
  pieces: Readonly<Partial<Record<ResourceId, number>>>;
};

export type JourneyWorld = {
  seed: number;
  /** Every revealed tile, by its place; the camp's from the start. */
  revealed: ReadonlyMap<string, Hex>;
  /** The revealed tiles that miss a piece not yet renewed, by their place; no other has a state. */
  missing: ReadonlyMap<string, MissingTile>;
};

/** A journey's world as a value of JSON; whatever it leaves out, the seed makes again (D-1168). */
export type SavedJourneyWorld = {
  seed: number;
  /**
   * For every revealed tile, in the order of the revealing, how far its q and r lie from those of the tile
   * before it, and of the first from the camp: such steps take about half the room of the places.
   */
  revealed: number[];
  /** For each tile that misses a piece: q, r and the pieces missing of each resource lying on it. */
  missing: number[][];
};

const placeKey = ({ q, r }: Hex): string => `${q},${r}`;

export function newJourneyWorld(seed: number): JourneyWorld {
  return {
    seed,
    revealed: new Map([[placeKey(CAMP), CAMP]]),
    missing: new Map(),
  };
}

export function revealJourneyTile(world: JourneyWorld, at: Hex): JourneyWorld {
  const key = placeKey(at);
  if (world.revealed.has(key)) return world;
  return {
    ...world,
    revealed: new Map(world.revealed).set(key, { q: at.q, r: at.r }),
  };
}

/**
 * A revealed tile with the pieces that are on it now; a resource with none left stays on it, and one that
 * misses more pieces than it was made with, as a saved game state may say (D-213), has none.
 */
export function revealedTile(
  world: JourneyWorld,
  at: Hex,
): JourneyTile | undefined {
  const key = placeKey(at);
  if (!world.revealed.has(key)) return undefined;
  const made = journeyTile(world.seed, at);
  const pieces = world.missing.get(key)?.pieces;
  return {
    ...made,
    resources: made.resources.map((resource) => ({
      ...resource,
      stock: Math.max(0, resource.stock - (pieces?.[resource.id] ?? 0)),
    })),
  };
}

export function isRevealed(world: JourneyWorld, at: Hex): boolean {
  return world.revealed.has(placeKey(at));
}

/** Takes up to `pieces` of a resource from a tile; an unrevealed tile gives none. */
export function takeJourneyPieces(
  world: JourneyWorld,
  at: Hex,
  resource: ResourceId,
  pieces: number,
): { world: JourneyWorld; taken: number } {
  const there = revealedTile(world, at)?.resources.find(
    ({ id }) => id === resource,
  );
  const taken = Math.min(pieces, there?.stock ?? 0);
  if (taken <= 0) return { world, taken: 0 };
  const key = placeKey(at);
  const before = world.missing.get(key)?.pieces;
  const missing = new Map(world.missing).set(key, {
    at: { q: at.q, r: at.r },
    pieces: { ...before, [resource]: (before?.[resource] ?? 0) + taken },
  });
  return { world: { ...world, missing }, taken };
}

/**
 * The world in minute `minute` of the journey: each resource whose renewal time on its tile `minute`
 * is a whole multiple of gains one piece there, up to the stock the tile was made with, as on a game
 * map (D-67).
 */
export function journeyWorldMinute(
  world: JourneyWorld,
  minute: number,
): JourneyWorld {
  const missing = new Map(world.missing);
  let renewed = false;
  for (const [key, { at, pieces }] of world.missing) {
    const due = journeyTile(world.seed, at).resources.filter(
      ({ id, renewMinutes }) =>
        pieces[id] !== undefined && minute % renewMinutes === 0,
    );
    if (due.length === 0) continue;
    renewed = true;
    const left = { ...pieces };
    for (const { id } of due) {
      const count = left[id]! - 1;
      if (count > 0) left[id] = count;
      else delete left[id];
    }
    if (Object.keys(left).length > 0) missing.set(key, { at, pieces: left });
    else missing.delete(key);
  }
  return renewed ? { ...world, missing } : world;
}

export function saveJourneyWorld(world: JourneyWorld): SavedJourneyWorld {
  const revealed = [...world.revealed.values()];
  return {
    seed: world.seed,
    revealed: revealed.flatMap(({ q, r }, i) => {
      const before = revealed[i - 1] ?? CAMP;
      return [q - before.q, r - before.r];
    }),
    missing: [...world.missing.values()].map(({ at, pieces }) => [
      at.q,
      at.r,
      ...journeyTile(world.seed, at).resources.map(({ id }) => pieces[id] ?? 0),
    ]),
  };
}

/** The world a saved form holds; the load checks a form from elsewhere first (`saved-game.ts`). */
export function readJourneyWorld(saved: SavedJourneyWorld): JourneyWorld {
  const revealed = new Map<string, Hex>();
  let at: Hex = CAMP;
  for (let i = 0; i < saved.revealed.length; i += 2) {
    at = { q: at.q + saved.revealed[i], r: at.r + saved.revealed[i + 1] };
    revealed.set(placeKey(at), at);
  }
  const missing = new Map<string, MissingTile>();
  for (const [q, r, ...counts] of saved.missing) {
    const at = { q, r };
    const lying = journeyTile(saved.seed, at).resources;
    const pieces = Object.fromEntries(
      lying.flatMap(({ id }, i) => (counts[i] > 0 ? [[id, counts[i]]] : [])),
    );
    missing.set(placeKey(at), { at, pieces });
  }
  return { seed: saved.seed, revealed, missing };
}
