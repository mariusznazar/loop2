// Lays a made-up definition on a map of the game's data for the time of one callback, for the tests
// whose cases need a definition of their own.
import { MAPS } from "../../dist/browser/sim/data/maps.js";

/**
 * Runs `run`, synchronous or not, while `MAPS[id]` is the map of the data with `fields` in place of
 * its own, and gives back what `run` gave. The old definition returns however `run` ends.
 */
export function withLaidMap(id, fields, run) {
  if (!Object.hasOwn(MAPS, id))
    throw new Error(`the data hold no map ${id} to lay on`);
  const old = MAPS[id];
  const restore = () => {
    MAPS[id] = old;
  };
  MAPS[id] = { ...old, ...fields };
  let result;
  try {
    result = run();
  } catch (error) {
    restore();
    throw error;
  }
  if (typeof result?.then === "function")
    return Promise.resolve(result).finally(restore);
  restore();
  return result;
}
