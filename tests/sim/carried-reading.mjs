// What the tests of the fields know of one carrying (D-206): which places of the document the reader
// looked at. The reader is a function of its document, so a place it never looked at changes nothing
// when it is taken out, and no document without it has to be carried.
import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";

/** The real moment of the carrying, after the save of every document of the tests of the fields. */
const NOW = 1_760_000_100_000;

/**
 * What the reader gives for `document`. A refusal inside the reader is an error it catches itself, and
 * writing down the stack of each takes a good part of the time, so only an error that leaves the
 * reader gets its stack, from a second carrying.
 */
export function carry(document) {
  const limit = Error.stackTraceLimit;
  Error.stackTraceLimit = 0;
  try {
    return carriedSave(document, NOW);
  } catch {
    Error.stackTraceLimit = limit;
    return carriedSave(document, NOW);
  } finally {
    Error.stackTraceLimit = limit;
  }
}

/** The object or list that holds the place `path` of `document`. */
export const holderOf = (document, path) =>
  path.slice(0, -1).reduce((value, key) => value[key], document);

/** `document` behind proxies that write down every key looked at, and the question they answer. */
function watched(document) {
  const keysOf = new Map();
  const proxies = new Map();
  const look = (holder, key) => {
    if (!keysOf.has(holder)) keysOf.set(holder, new Set());
    keysOf.get(holder).add(key);
  };
  const proxyOf = (value) => {
    if (typeof value !== "object" || value === null) return value;
    if (!proxies.has(value)) proxies.set(value, new Proxy(value, traps));
    return proxies.get(value);
  };
  const ALL = Symbol("the list of the keys");
  const traps = {
    get(holder, key) {
      look(holder, key);
      return proxyOf(holder[key]);
    },
    has(holder, key) {
      look(holder, key);
      return Reflect.has(holder, key);
    },
    ownKeys(holder) {
      look(holder, ALL);
      return Reflect.ownKeys(holder);
    },
    getOwnPropertyDescriptor(holder, key) {
      look(holder, key);
      const found = Reflect.getOwnPropertyDescriptor(holder, key);
      return found && { ...found, value: proxyOf(found.value) };
    },
  };
  return {
    document: proxyOf(document),
    // An element taken out of a list moves those after it, so any look at a list is one at each.
    looksAt(holder, key) {
      const keys = keysOf.get(holder);
      return (
        keys !== undefined &&
        (Array.isArray(holder) || keys.has(ALL) || keys.has(key))
      );
    },
  };
}

/** What the carrying of `document` gives, and whether it looked at the key `key` of a `holder` in it. */
export function watchedCarrying(document) {
  const { document: behind, looksAt } = watched(document);
  const answer = carry(behind);
  // The comparison walks the whole answer, so a value of the document handed on counts as looked at.
  assert.ok(
    isDeepStrictEqual(answer, carry(document)),
    "precondition: a watched document is carried as the document itself",
  );
  return { answer, looksAt };
}

/** A copy of `document` with each of `paths` taken out, none of which lies in another. */
export function withoutPlaces(document, paths) {
  const copy = structuredClone(document);
  const holders = paths.map((path) => holderOf(copy, path));
  for (const [at, holder] of holders.entries()) {
    const key = paths[at].at(-1);
    if (Array.isArray(holder)) holder.splice(Number(key), 1);
    else delete holder[key];
  }
  return { copy, holders };
}

/** One place out of every holder of the depth of the first of `paths`, and the rest of them. */
function oneOfEachHolder(paths) {
  const taken = new Map();
  const rest = [];
  for (const path of paths) {
    const holder = JSON.stringify(path.slice(0, -1));
    if (path.length !== paths[0].length || taken.has(holder)) rest.push(path);
    else taken.set(holder, path);
  }
  return { taken: [...taken.values()], rest };
}

/**
 * Fails with the places of `paths` whose absence makes the reader throw, a game its own load refuses
 * included. One carrying takes a place out of many holders at once: a place the reader still looked
 * at is done with, and one that another absence kept it from waits for a later carrying.
 */
export function carriesWithoutEach(document, paths, nameOf) {
  let waiting = [...paths];
  while (waiting.length > 0) {
    const { taken, rest } = oneOfEachHolder(waiting);
    const { copy, holders } = withoutPlaces(document, taken);
    const { document: behind, looksAt } = watched(copy);
    try {
      carry(behind);
    } catch (error) {
      const alone = taken.filter((path) => throwsWithout(document, path));
      const names = (alone.length > 0 ? alone : taken).map(nameOf);
      throw new Error(`${[...new Set(names)]}: missing, the reader throws`, {
        cause: error,
      });
    }
    const missed = taken.filter(
      (path, at) => !looksAt(holders[at], path.at(-1)),
    );
    // Where one absence hid every place, each is taken out alone, so that the walk always ends.
    if (missed.length === taken.length)
      for (const path of missed)
        assert.ok(
          !throwsWithout(document, path),
          `${nameOf(path)}: missing, the reader throws`,
        );
    waiting = missed.length === taken.length ? rest : [...missed, ...rest];
  }
}

function throwsWithout(document, path) {
  try {
    carry(withoutPlaces(document, [path]).copy);
    return false;
  } catch {
    return true;
  }
}
