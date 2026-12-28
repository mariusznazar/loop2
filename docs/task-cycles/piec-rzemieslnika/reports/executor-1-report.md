# Report: executor of slice 1

**Status:** done with concerns

The trial of point 1 holds: the instrument gives the mage 6 ore of „Zbocze — żleb” in 1 run for the ore (30 runs with the 29 for the supplies), within the bound of 100. The rest of the task need not wait.

## Commits and files

Commit `3e1849b54adb3c4c252b11eddae8d0cac7a2ea27`, base `8dd2fa8ed65dc4715ea29b3832002c601d9c35ae`.

| File | Added | Removed |
|---|---|---|
| `balance/extraction-stock.mjs` | 156 | 21 |
| `balance/progression-text.mjs` | 10 | 2 |
| `balance/progression.mjs` (a comment alone) | 2 | 1 |
| `balance/stock.mjs` (outside my *Change*, see Adaptations) | 13 | 9 |
| `tests/balance/extraction-stock.test.mjs` | 162 | 16 |

`guidelines/coding-balance-instrument.md` stands in my *Change* and is unchanged: no file of the kind was added and none of its rules states what changed.

## Trial of 6 ore, seeds 1-500, through the instrument

Command, from the worktree's root, the script kept as `reports/executor-1-trial.mjs` (it ran as `.runs/executor-1/trial-instrument.mjs`; its imports are relative to a directory two levels under the root):
`python .runs/heavy/heavy.py -- node .runs/executor-1/trial-instrument.mjs 2` — exit 0, 22:34:08 to 22:59:14, 25 minutes on 2 threads. The whole output is `reports/executor-1-trial-result.md`. The script lays two made-up maps of the mage behind `slopeGully` with an overlay, and a made-up program for each that carries 6 or 12 ore in; the game's data are untouched.

| Ore asked | Ore in the mage's chest | Runs reported | Of them for the supplies | Runs for the ore |
|---|---|---|---|---|
| 6 | 6, nothing else | 30 | 29 | 1 |
| 12 | 12, nothing else | 180 | 174 | 6 |

Both agree with the orchestrator's trial. `slopeGully` itself reads 43.4 % and 29 manual runs, as before.

This command ran longer than 15 minutes. It can run in parallel: the number of threads is its argument; 6 were not used because 9.8 GB were free, below the 10 GB asked for. It also resumes from saved results, which I removed with my directory.

## Checks

| Command | Exit |
|---|---|
| `node --test tests/balance/extraction-stock.test.mjs`, before the code: 6 of 14 failed, the new test of the first failing test at `false !== true` for the complete stock | 1 |
| `npm test -- tests/balance/extraction-stock.test.mjs` (14 pass) | 0 |
| `npm test -- tests/balance/progression-archetype.test.mjs` (15 pass) | 0 |
| `npm test -- tests/balance/progression-feed.test.mjs` (26 pass) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 |
| beside the slice's checks: `npm test --` of `fingerprint`, `lines`, `quick-progression`, `progression`, `ore-mark` in `tests/balance/` | 0 each |
| `python -B -m unittest tests.invariants.test_balance_instrument_file_writes tests.invariants.test_balance_instrument_repeatability` (wrong way to call them: `No module named 'balance_source_scan'`) | 1 |
| `python -B -m unittest discover -s tests/invariants -p "test_balance_instrument_*.py"` | 0 |
| `node_modules/.bin/eslint balance tests/balance`, `prettier --check` of the same files | 0 |

Of the 6 failures before the code, 3 were for the expected reason (the stock not complete; 3 runs in place of 24; the missing words of the report), and 3 came from a mistake of the test's set-up, a list longer than the chest holds, which I corrected; those three guard behaviour of before or a precondition. The test on fewer runs between two maps was therefore not seen failing at its own assertion.

Not run: the full gate, by the handoff. The other test files of `tests/balance/` were not run (`threads`, `saved-progression`, `cli`, `campaign` and the rest); CI runs them.

## Own-work check

The requirement most likely missed: nothing of the supplies enters the mage's stock. Ore itself can be a supply, where the ore map's best program carries raw ore in, and could come back out as ore brought. My first test of it passed with the guard removed, so it showed nothing; I rewrote it. With the guard removed it now gives 4 ore in place of 3 (fails), with the guard 3 (passes). No program of today carries raw ore in; the first map with a furnace may.

## Walk

None: the change alters the balance instrument alone, nothing a user sees in the running game.

## Changed tests, with the cause in the requirement

- „the ore comes from the craftsman's map fed by the supplier…” and „a map of ore whose supplier the mage measures too goes without it”: both now stand on a Gully whose own stock is not complete, since D-956 keeps the supplier's way for that case alone.
- „the comparison of a wall names the maps of both parts…”: the words of the report now name the runs for the supplies.
- No invariant's test was changed.

## Adaptations

- `balance/stock.mjs` is outside my *Change*. I exported `holdsList` and `bestAttempt` and moved the loop of `stocksFor` into an exported `countedHere`, with no change of behaviour. Without it the choice of the best stock and that loop would stand in the code twice, against „Jedno miejsce wspólnej rzeczy”.
- D-477's order „the earliest on a tie” between two ore maps: one with no supplies stands before one with supplies, whatever their order in the data. It matters only for equal counted runs.

## Choices

- The runs with supplies go through the chunk `fedAttempts` with an empty fill target, so no supplier runs and the threads, saved results and fingerprints need no change. Rejected: a chunk of its own, which changes `stock.mjs`, `fingerprint.mjs`, `lines.mjs` and `threads.mjs`. Cost if wrong: the indirect use has to be explained by its comment.
- A map with complete supplies runs with them alone; it gets neither a try from an empty chest nor its supplier, whose fill target the supplies hold already. Cost if wrong: a map that gives ore from an empty chest reads dearer than it is.
- Between several ore maps the stock with the fewest runs is taken with the runs for the supplies counted.
- The supplies are the list the map's best program asked for, not surplus pieces the chest came to hold.

## Concerns

- What the character wears lasts from one run for the ore to the next, as in every fed attempt: the ingredients come anew, but a new pickaxe is made only once the worn one is gone. So a later run may start with a used pickaxe. The orchestrator's trial had the same, and the first run is not touched by it. I read this in the code; I did not measure how many more runs it costs. Starting each run with a new pickaxe needs a change of the loop in `balance/stock.mjs`; I recommend leaving it unless the reviewer reads „anew” in D-956 as covering worn gear.

## Reaches beyond the dispatch

- `balance/character.mjs`, `craftwork.mjs`, `ore-things.mjs`, `counted-programs.mjs`, and parts of `engine.mjs`, `fingerprint.mjs`, `lines.mjs`, `threads.mjs`, `cli.mjs`: how a fed run makes its things and how chunks are keyed and counted.
- `src/browser/sim/` `trip.ts`, `pieces.ts`, `game.ts`, `data/items.ts`, `data/maps.ts`, in part: which kinds are kept piece by piece, what a run takes and brings out.
- `tests/sim/reference-programs.mjs`, in part: the programs of `slopeGully`.

## Working copies

`.runs/executor-1/` held scripts, logs and the saved results of the trial, no worktree or clone; removed.

**Other places that state what changed:** searched the tracked files outside `.the-way`, `foundations/` and `src/` for `extraction alone`, `supplier`, `kept apart`, `brought out apart`, `stocksFor`, `stocksBy`. Changed: the comments of `balance/extraction-stock.mjs`, `balance/progression-text.mjs` and `balance/progression.mjs`. Named only, outside my *Change*: the paragraph „The ore of the mage's stock.” in `.claude/skills/loop2-balance/SKILL.md:372-380` and its copy `.agents/skills/loop2-balance/SKILL.md:372-380` says nothing of the supplies or their counted runs, and „Such a map is fed only by a supplier that the same archetype alone measures” now holds only where the map's own stock was not complete. No code was taken over with a repeat left.

**Unread material:** `.runs/trial/progression.md` was read whole; none unread.

**Searches not found or unclear:** none

**Problems:** `.runs/trial/trial.mjs` does not run on the tree as it stands: it imports `candidatesOf`, which `balance/progression.mjs` exports only with `.runs/trial/patch.py` applied. I compared with the numbers in my section instead.
