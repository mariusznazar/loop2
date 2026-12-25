# Report: executor-2, Slice 2

- **Status:** `done`
- **Commit:** `0f04b971636b005e322656a043823327f4e4e172`
- **Files:** `balance/fingerprint.mjs` +63 −11 · `tests/balance/fingerprint.test.mjs` +130 −1

## What was made

While `dist/browser/sim/data/maps.js` is itself left out of the digest of the game's code, a file is left
out with it when every loaded file that imports it is `maps.js`, by a static import, and its text holds
only `export const NAME = <list, object, string, number, boolean or null>;` and comments. Every other
file counts as code: one that a second loaded file or a file of the instrument imports, one imported at
run time, one that computes, one that imports or re-exports anything, and every such file while `maps.js`
itself counts as code.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/balance/fingerprint.test.mjs`, before the code | 1: 17 pass, the 2 new tests fail at their assertions; every key changed where only the key of the line that plays the map should, and a plain data file counted as code |
| `npm test -- tests/balance/fingerprint.test.mjs`, after the code (first directly, then through the queue on the committed text) | 0 and 0: 19 pass |
| `npm test -- tests/balance/saved-progression.test.mjs` | 0: 6 pass |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 0: 0 errors |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npx eslint` and `npx prettier --check` on both files | 0 and 0 |

Beyond the slice's *Checks*, run because the change touches them: the last five rows. No failing run was
rerun into a pass. One direct call, `npx eslint --config tests/quality/eslint-size-rules.mjs ...`, ended
with 2, since that file is a script and no configuration; the test of size stands in its place. No check
ran longer than 15 minutes. Not run: the full `npm test`, as the handoff gives. No measurement was made.

## Own-work check

- **Keys of today's repository stay but for the instrument's code:** the digest of the game for
  `forestBest`, which covers the code and data and not the instrument, is
  `f3b1985fcf815f44bc6eb065985a1de1bb78264155388a863aead0a506858d26` before and after the change; the
  digest of the instrument changed, as it must. So every result saved so far is counted anew once.
- **The requirement most likely missed: that the game's real rows, as the repository's compiler writes
  them, pass as plain data.** Probe `reports/executor-2-probe-rows.mjs`: in a copy of the tree it moves all
  of today's `ROWS` into `map-rows-orders.ts`, spreads them back into `maps.ts` as Slice 7 will, compiles
  with the repository's `tsc` and takes the fingerprint. The rows, comments and `as const satisfies`
  included, were left out: a comment added to the built file left the key; `export const n = 1 + 1;` added
  to it changed the key. The probe is run as `node .runs/executor-2/rows.mjs` from the worktree's root,
  from a directory two levels below the root.

## Walk

None: the change alters no behaviour a user sees in the running product, only which files the balance
instrument puts into its digest.

## Choices

- **The text of the file is read by a small strict reduction in `fingerprint.mjs`** (each literal to `0`,
  then each list and object of them), and what it does not know leaves the file in the code. Rejected: a
  parser package, since `balance/` imports `esbuild` alone of npm packages, by its guidelines, and
  `esbuild` gives no syntax tree. Cost if wrong: a harmless form not known here only makes saved results
  useless, as today.
- **The data file is left out only together with `maps.js`.** Rejected: leaving it out by itself, since a
  function of `maps.js` could then read of it what is not in `MAPS`.
- **The first new test counts by the instrument of each copy**, with a junction to `node_modules`, so a
  changed number in the file of the copy reaches the tables in memory of that copy.

## For Slice 7 and the slices that tune the order maps

`map-rows-orders.ts` stays out of the keys only while it holds written literals. A template literal, two
strings joined with `+`, a shared constant, a spread, `undefined`, or an import that is no `import type`
makes it code, with no message: every saved result is then counted anew at each tuned number.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-425: whether the two files stay under the thresholds of size.
- `plan.md`, a search for `map-rows-orders`: the form Slice 7 gives the file, so that it is accepted.
- `tests/sim/source-text.mjs`, its first 60 lines: whether an existing splitter does the work. It is a
  helper of the tests that `balance/` does not import, and it judges no data.
- `balance/map-watch.mjs`, its first 60 lines; `tsconfig.sim.json`; `scripts/build.mjs` by search.

## Working copies

All stood in `.runs/executor-2/` of the worktree: the scripts of the edit and the probe, the outputs of
the checks and `tree/`, the copy the probe compiled. The directory is removed; the probe is kept as
`reports/executor-2-probe-rows.mjs`. The copies of the tests are made and removed by the tests themselves.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: `file of the maps`, `maps' file`, `comments alone in`,
`MAPS alone`, `plik map`, `fingerprint`, `odcisk`.

- Changed: the comment over `gameCode` in `balance/fingerprint.mjs`.
- Named only, outside my *Change*: `.claude/skills/loop2-balance/SKILL.md:429-430` and its copy
  `.agents/skills/loop2-balance/SKILL.md:429-430`, "a change of comments alone in a loaded file counts as a
  change of code". It already left out the exception of `maps.js`; the new data file is a second one.
- D-981 holds as it reads: the maps' data stand in each key as the game's data.
- Code taken over: none. The reading of a file's bytes in `hashedFiles` became `bytesOf`, which both users call.

## Unread material

none

## Searches not found or unclear

none

## Problems

none
