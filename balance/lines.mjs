// The lines of the balance instrument's quick measurement and their records. A line is all that one
// start gives: one kind of chunk with one set of arguments, less its seeds or take lists, with one entry
// for each seed or list. It stands under the key of its start (`balance/fingerprint.mjs`), so two askers
// with the same start share it, whatever they measure, and an entry is counted once. A record is a line
// kept on disk by its key, and holds the entries a measurement counted so far; it is taken only in place
// of the very same count (D-981). Whatever leaves a doubt is counted: a line with no key shares nothing,
// a result the watch marked (`balance/map-watch.mjs`) is used and never saved, and a record that is not
// whole counts as absent. Records are read here and handed to the caller to write (invariant
// balance-instrument-file-writes); nothing here reads the clock.

import { readFileSync } from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { LINES, sha256 } from "./fingerprint.mjs";

/** The reader of the records in `directory`: the text of the file `name`, or undefined where it cannot be read. */
export function savedRecords(directory) {
  return (name) => {
    try {
      return readFileSync(path.join(directory, name), "utf8");
    } catch {
      return undefined;
    }
  };
}

/** The file of the record of the line with the key `key`. */
function fileOf(key) {
  return `${key}.record`;
}

/** The text of a record: the digest of its body, and the body, the key with the entries by their names. */
function recordText(key, entries) {
  const body = JSON.stringify({ key, entries });
  return `${sha256(body)}\n${body}`;
}

/** The entries of the record `text` where it is whole and of the line with the key `key`, else none. */
function recordEntries(text, key) {
  if (text === undefined) return [];
  const end = text.indexOf("\n");
  const body = text.slice(end + 1);
  if (end < 0 || text.slice(0, end) !== sha256(body)) return [];
  let record;
  try {
    record = JSON.parse(body);
  } catch {
    return [];
  }
  return record.key === key ? record.entries : [];
}

/** What a line keeps of a map run: what the quick measurement reads of it. */
function cutRun({ outcome, minute, cause, practice }) {
  return { outcome, minute, cause, practice };
}

const whole = (attempt) => attempt;
const textName = (item) => JSON.stringify(item);

/**
 * The name of an entry of a fed attempt. The chunk takes the own items out of the take list by identity,
 * so which places of the list they are belongs to the name; and the key of the line holds the own items
 * of the first entry of `args` alone, so an entry with other ones would stand under the key of another
 * start.
 */
function fedEntryName({ take, ownItems }, args) {
  if (!isDeepStrictEqual(ownItems, args.entries[0]?.ownItems))
    throw new Error("lines: an entry has other own items than its line");
  return JSON.stringify([take, take.map((each) => ownItems.includes(each))]);
}

/** Of each chunk, what its entries are named by and cut to, and the number they are counted in. */
const KINDS = {
  runSeeds: { nameOf: textName, cut: cutRun, number: "runs" },
  stockAttempts: { nameOf: textName, cut: whole, number: "attempts" },
  fedAttempts: { nameOf: fedEntryName, cut: whole, number: "attempts" },
};

/** Whether a record would give `result` back as it is. */
function survivesRecord(result) {
  return isDeepStrictEqual(JSON.parse(JSON.stringify(result)), result);
}

/** One line of the chunk `name` with the arguments `args` under `key`, undefined where it has none. */
function openLine({ count, read, write }, numbers, { name, args, key }) {
  const { nameOf, cut, number } = KINDS[name];
  const { spared, played } = LINES[name];
  const tally = numbers[number];
  const recorded = new Map(
    key === undefined ? [] : recordEntries(read(fileOf(key)), key),
  );
  const entries = new Map(recorded);
  const savable = new Map(recorded);
  const underWay = new Map();
  let handedOver = savable.size;

  /** The result of an entry, which counts as taken the first time one of the record is used. */
  const use = (entry) => {
    if (recorded.delete(entry)) tally.taken += 1;
    return entries.get(entry);
  };

  /** Counts one chunk of the items given by their entries' names, and enters its results. */
  const countItems = async (items, rank) => {
    const chunk = { ...args, [spared]: [...items.values()] };
    const { result: results, marked } =
      key === undefined
        ? { result: await count(name, chunk, { rank }), marked: true }
        : await count(name, chunk, { rank, played: played(chunk) });
    [...items.keys()].forEach((entry, index) => {
      const result = cut(results[index]);
      entries.set(entry, result);
      tally.counted += 1;
      if (!marked && survivesRecord(result)) savable.set(entry, result);
      else tally.unsaved += 1;
    });
  };

  const names = (items) => items.map((item) => nameOf(item, args));

  return {
    held: (items) => names(items).map(use),
    async results(items, { rank } = {}) {
      const asked = names(items);
      const missing = new Map();
      asked.forEach((entry, index) => {
        if (!entries.has(entry) && !underWay.has(entry))
          missing.set(entry, items[index]);
      });
      if (missing.size > 0) {
        const counting = countItems(missing, rank).finally(() => {
          for (const entry of missing.keys()) underWay.delete(entry);
        });
        for (const entry of missing.keys()) underWay.set(entry, counting);
      }
      await Promise.all(asked.map((entry) => underWay.get(entry)));
      return asked.map(use);
    },
    async save() {
      if (savable.size === handedOver) return;
      handedOver = savable.size;
      await write(fileOf(key), recordText(key, [...savable]));
    },
  };
}

/**
 * The lines of one measurement. `keyOf` gives the key of a start, as `takeFingerprint` gives it; `count`
 * counts one chunk, as `withThreads` gives it; `read` gives the text of a record by the name of its file,
 * as `savedRecords` does, and `write`, given that name and the text, puts a record there. Where the last
 * two are not given, no record is taken or handed over.
 *
 * `of(name, args)` is the line of the chunk `name` with its arguments `args`, whole but for the seeds or
 * take lists, which may be any and are not counted yet; a fed attempt needs one entry at least, for the
 * own items of its start. Of a line:
 * - `held(items)`: the results it holds already of these seeds, take lists or entries of a fed attempt,
 *   in their order, undefined for one it does not; it counts nothing;
 * - `results(items, { rank })`: a promise of the results of all of them, those it lacks counted in one
 *   chunk, but for those under way for another asker, which are waited for;
 * - `save()`: hands over the record with every entry that may be saved, where one was added since the
 *   last time.
 *
 * `numbers()` gives how many map runs, `runs`, and stock attempts, `attempts`, were `taken` from records,
 * each entry once and only where it was used, `counted`, and `unsaved`, those of the counted that no
 * record may hold.
 */
export function openLines({
  keyOf,
  count,
  read = () => undefined,
  write = () => undefined,
}) {
  const numbers = {
    runs: { taken: 0, counted: 0, unsaved: 0 },
    attempts: { taken: 0, counted: 0, unsaved: 0 },
  };
  const byKey = new Map();
  return {
    of(name, args) {
      if (!Object.hasOwn(KINDS, name))
        throw new Error(`lines: ${name} is no chunk a line is counted by`);
      const { digest: key } = keyOf(name, args);
      const held = byKey.get(key);
      if (held !== undefined) return held;
      const line = openLine({ count, read, write }, numbers, {
        name,
        args,
        key,
      });
      if (key !== undefined) byKey.set(key, line);
      return line;
    },
    numbers: () => structuredClone(numbers),
  };
}
