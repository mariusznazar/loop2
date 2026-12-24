// The watch of the balance instrument over the maps a chunk does not play. The key of a line names the
// maps the line plays, the maps that open them and the set of the resources that lie on any map
// (`balance/fingerprint.mjs`), so a saved result is right only if its count read nothing more of the
// other maps (D-981). That is watched here while the chunk is counted, not kept as a list of the readers
// known: a new reader gives no symptom of its own. Every read gives the true value, so a marked result is
// as right as any other; it is only no result to save. The watch stands on the table of the maps in the
// memory of its thread, in the main thread as in a worker, with the overlays laid on it before. The
// number and the order of the resources of a map pass with their identifiers, since a reader takes the
// set from the list.

import { MAPS } from "../dist/browser/sim/data/maps.js";
import { prerequisitesOf } from "./engine.mjs";

/** What stands for `target` and calls `mark` at every read but those `covered` answers, `{ value }` or undefined. */
function behindWatch(target, mark, covered) {
  const marking = Object.fromEntries(
    ["has", "ownKeys", "getOwnPropertyDescriptor"].map((reading) => [
      reading,
      (...read) => {
        mark();
        return Reflect[reading](...read);
      },
    ]),
  );
  return new Proxy(target, {
    ...marking,
    get(_, field) {
      const answer = covered(field);
      if (answer) return answer.value;
      mark();
      return target[field];
    },
  });
}

/** The map `map` behind the watch, with the identifiers of its resources free to read, and its opener where `opens`. */
function watchedMap(map, mark, opens) {
  const resources = map.resources.map((resource) =>
    behindWatch(resource, mark, (field) =>
      field === "id" ? { value: resource.id } : undefined,
    ),
  );
  return behindWatch(map, mark, (field) => {
    if (field === "resources") return { value: resources };
    return field === "opensAfter" && opens
      ? { value: map.opensAfter }
      : undefined;
  });
}

/**
 * What `count`, a function that ends before it returns, gives while every map but those of `played`, the
 * maps its runs are made on, stands behind the watch: `{ result, marked }`, `marked` whether it read of
 * them anything the key of its line does not cover. The table of the maps then holds what it held before,
 * also where `count` throws; its error goes on.
 */
export function watched(played, count) {
  let marked = false;
  const mark = () => {
    marked = true;
  };
  const chain = new Set(played.flatMap(prerequisitesOf));
  const behind = Object.entries(MAPS).filter(
    ([mapId]) => !played.includes(mapId),
  );
  const watches = behind.map(([mapId, map]) => [
    mapId,
    watchedMap(map, mark, chain.has(mapId)),
  ]);
  try {
    Object.assign(MAPS, Object.fromEntries(watches));
    return { result: count(), marked };
  } finally {
    Object.assign(MAPS, Object.fromEntries(behind));
  }
}
