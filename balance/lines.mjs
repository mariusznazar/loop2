// The lines of the balance instrument's quick measurement and their records. A line is all that one
// start gives: one kind of chunk with one set of arguments, less its seeds or take lists, with one entry
// for each seed or list. It stands under the key of its start (`balance/fingerprint.mjs`), so two askers
// with the same start share it, whatever they measure, and an entry is counted once. A record is a line
// kept on disk by its key, and holds the entries a measurement counted so far; it is taken only in place
// of the very same count (D-981). Whatever leaves a doubt is counted: a line with no key shares nothing,
// a result the watch marked (`balance/map-watch.mjs`) is used and never saved, and a record that is not
// whole counts as absent. The manual runs of a candidate are counted in steps (`balance/stock.mjs`), and
// a mark goes with the state from a step to all that follow it, since they are counted from that state. Records are read here and handed to the caller to write (invariant
// balance-instrument-file-writes); nothing here reads the clock.

import { readFileSync } from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { LINES, sha256 } from "./fingerprint.mjs";
import { stockLimits, walkedBy } from "./stock.mjs";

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
 * so which places of the list they are belongs to the name; and it brings them out once for all its
 * entries, so an entry with other own items than `args` has would get the result of another start.
 */
function fedEntryName({ take, ownItems }, args) {
  if (!isDeepStrictEqual(ownItems, args.entries[0]?.ownItems))
    throw new Error("lines: an entry has other own items than its line");
  return JSON.stringify([take, take.map((each) => ownItems.includes(each))]);
}

/**
 * Of each chunk, what its entries are named by and cut to, and the number they are counted in; and
 * whether it is counted `inSteps`, an entry then standing for a list given up too, as `stockLimits` says.
 */
const KINDS = {
  runSeeds: { nameOf: textName, cut: cutRun, number: "runs" },
  stockAttempts: {
    nameOf: textName,
    cut: whole,
    number: "attempts",
    inSteps: true,
  },
  fedAttempts: { nameOf: fedEntryName, cut: whole, number: "attempts" },
};

/** Whether a record would give `result` back as it is. */
function survivesRecord(result) {
  return isDeepStrictEqual(JSON.parse(JSON.stringify(result)), result);
}

/** One line of the chunk `name` with the arguments `args` under `key`, undefined where it has none. */
function openLine({ count, read, write }, numbers, { name, args, key }) {
  const { nameOf, cut, number, inSteps } = KINDS[name];
  const { spared, played } = LINES[name];
  const tally = numbers[number];
  const recorded = new Map(
    key === undefined ? [] : recordEntries(read(fileOf(key)), key),
  );
  const entries = new Map(recorded);
  const savable = new Map(recorded);
  const underWay = new Map();
  let toHandOver = false;

  /** The result of an entry, which counts as taken the first time one of the record is used. */
  const use = (entry) => {
    if (recorded.delete(entry)) tally.taken += 1;
    return entries.get(entry);
  };

  /** Counts one chunk, a chunk of a line with no key being marked, since none of it may be saved. */
  const countChunk = async (chunk, rank) =>
    key === undefined
      ? { result: await count(name, chunk, { rank }), marked: true }
      : count(name, chunk, { rank, played: played(chunk) });

  /**
   * Puts the result of an entry into `results`, in place of a list given up after fewer runs; one given
   * up after more says more, and stays.
   */
  const put = (results, entry, result) => {
    if (!(results.get(entry)?.notWithin > result.notWithin))
      results.set(entry, result);
  };

  /** Enters the result of an entry just counted. */
  const enter = (entry, result, marked) => {
    put(entries, entry, result);
    recorded.delete(entry);
    tally.counted += 1;
    if (!marked && survivesRecord(result)) {
      put(savable, entry, result);
      toHandOver = true;
    } else tally.unsaved += 1;
  };

  /** Counts the items given by their entries' names and enters their results. */
  const countItems = async (items, { rank, limits }) => {
    const all = { ...args, [spared]: [...items.values()] };
    if (!inSteps) {
      const { result: results, marked } = await countChunk(all, rank);
      [...items.keys()].forEach((entry, index) =>
        enter(entry, cut(results[index]), marked),
      );
      return;
    }
    let anyMarked = false;
    await walkedBy(all, limits, {
      count: async (chunk) => {
        const { result, marked } = await countChunk(chunk, rank);
        anyMarked ||= marked;
        return result;
      },
      settle: (item, answer) =>
        enter(nameOf(item, args), cut(answer), anyMarked),
    });
  };

  /** Whether the line holds what the asker with these `limits` needs of the item. */
  const holds = (item, limits) => {
    const result = entries.get(nameOf(item, args));
    if (result === undefined) return false;
    return !inSteps || limits.answers(item, result);
  };
  const useOf = (item) => use(nameOf(item, args));

  /** Teaches `limits` the attempts held of `items`. */
  const learn = (items, limits) => {
    for (const item of items) {
      const result = entries.get(nameOf(item, args));
      if (inSteps && result !== undefined) limits.learn(item, result);
    }
  };

  return {
    learn,
    unknown: (items) =>
      items.filter((item) => !entries.has(nameOf(item, args))),
    held: (items) =>
      items.map((item) =>
        holds(item, stockLimits()) ? useOf(item) : undefined,
      ),
    async results(items, { rank, limits = stockLimits() } = {}) {
      // Another asker may give a list up under limits of its own, too early for this one, so what
      // was waited for is looked at again.
      for (;;) {
        learn(items, limits);
        const lacking = items.filter((item) => !holds(item, limits));
        if (lacking.length === 0) return items.map(useOf);
        const asked = lacking.map((item) => nameOf(item, args));
        const missing = new Map();
        asked.forEach((entry, index) => {
          if (!underWay.has(entry)) missing.set(entry, lacking[index]);
        });
        if (missing.size > 0) {
          const counting = countItems(missing, { rank, limits }).finally(() => {
            for (const entry of missing.keys()) underWay.delete(entry);
          });
          for (const entry of missing.keys()) underWay.set(entry, counting);
        }
        await Promise.all(asked.map((entry) => underWay.get(entry)));
      }
    },
    async save() {
      if (!toHandOver) return;
      toHandOver = false;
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
 * - `results(items, { rank, limits })`: a promise of the results of all of them, those it lacks counted
 *   in one chunk, but for those under way for another asker, which are waited for. The runs of a
 *   candidate are counted in steps, and a list that `limits`, as `stockLimits` gives them, rules out is
 *   given up, its result `{ notWithin }`; with none given, no list is;
 * - `learn(items, limits)`: teaches `limits` the attempts of the lists the line holds;
 * - `unknown(items)`: those of the items the line holds nothing of, not even that a list was given up;
 * - `save()`: hands over the record with every entry that may be saved, where one was added or changed
 *   since the last time.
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

/**
 * A promise of the results of a batch of `stockSteps` in its order, each chunk through the line that
 * `lineOf` gives for its name and arguments. What every line holds already is learned before the first
 * is counted, so a list that a saved attempt decides costs no run it does not need. A list known as
 * given up on a candidate waits until the others have their answers, since one of them may well rule
 * the candidate out again.
 */
export async function batchThrough(batch, lineOf, rank) {
  const asks = batch.map(({ name, args, limits }) => ({
    line: lineOf(name, args),
    items: args[LINES[name].spared],
    limits,
  }));
  for (const { line, items, limits } of asks) line.learn(items, limits);
  await Promise.all(
    asks.map(({ line, items, limits }) =>
      line.results(line.unknown(items), { rank, limits }),
    ),
  );
  return Promise.all(
    asks.map(({ line, items, limits }) =>
      line.results(items, { rank, limits }),
    ),
  );
}
