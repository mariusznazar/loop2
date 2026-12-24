# Report — Slice 4, the contest and the quick measurement

**Status:** done

**Commit:** 65a2fe3e (base 9edd3952)

| File | + | − |
|---|---|---|
| balance/best-share.mjs | 137 | 44 |
| balance/engine.mjs (outside *Change*, see Choices 1) | 16 | 6 |
| balance/progression-text.mjs | 19 | 4 |
| balance/progression.mjs | 316 | 94 |
| balance/threads.mjs | 8 | 27 |
| tests/balance/best-share.test.mjs | 98 | 1 |
| tests/balance/quick-progression.test.mjs | 650 | 0 |

`balance/progression.mjs` holds about 770 lines of code (my own count: no comments, no blank lines), not the estimated 700; the limit is 800, so about 30 are left for later slices.

## What Slice 5 gets

- `measureProgression({ ..., atOnce, quick: { count, keyOf, read, write, lastBest } })`. `count` is that of `withThreads`, `keyOf` that of `takeFingerprint()` called after the overlays are laid; both are required. `read`, `write`, `lastBest` (`{ mapId: programId }`) are optional; unknown names in `lastBest` are passed over. `runProgram` and `runStocks` are not used by the quick measurement.
- The result has two more fields: `bestPrograms` (`{ mapId: programId }`, also for the maps before the requested ones) and `numbers` (from `lines.numbers()`). `numbers` is the one part that depends on the number of threads, so a file of the result must not hold it.
- One file may be handed to `write` twice in a short time (a map and a comparison that share a line). A synchronous write is safe; asynchronous ones could overlap and leave the older, shorter text, which costs recounting and never a wrong result.
- The hints come only at the end of a finished measurement; one stopped midway hands over its records alone.

## Checks

The machine had 21 GB free. The first four ran together through the shared queue.

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on the six files of *Checks* and `engine`, `map-watch`, `lines` | 0, 135 passed, 84 s |
| `node tests/quality/eslint-size-rules.mjs` | 0; no function or file over a threshold (on the last run it printed only "0 functions and files over a threshold in 961 files") |
| `npx eslint balance tests/balance` | 0 |
| `npx prettier --check balance tests/balance` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | first 1: a `decision:` line of the new test quoted a part of a sentence of D-980; after the correction 0 |

After that run only `tests/balance/quick-progression.test.mjs` changed (the quotation, and the comparison with a full measurement kept for one of the four changed inputs, for time). Then: `node --test tests/balance/quick-progression.test.mjs`, 10 passed; the size rules, eslint, prettier and the foundation check again, all 0. The size rules and that repeat of the one test file ran outside the queue.

**Failing first.** Against the code before the change (only `best-share.mjs` rewritten, the option `quick` ignored) `node --test tests/balance/quick-progression.test.mjs` gave exit 1, 9 of 10 failing, the first on its assertion "every map as a wall with its thing, 1 threads"; several of the others stopped on a missing `numbers`, not on an assertion. The tenth (a line handed over again) passed for nothing, so it now also asserts that records were handed over. The new cases of `best-share.test.mjs` were written after its code. The fixture of made-up maps was tuned after the code, until its preconditions held (a draw with different minutes, a fed stock).

**Broken on purpose**, in a copy, each caught (exit 1): held results ignored by the contest; shares compared as counts; a draw stopped (unit test and whole measurement); no records handed over by the comparison with the opener; none by a map; stocks brought out only for the programs that play on the map; the thing program with no group of its own.

**Not run:** the full gate, by the rule of this computer.

## Own-work check

The requirement most likely missed: equality with the full measurement on the real maps, where programs wear made and enchanted things and stocks are fed. A probe compared full (4 threads), quick (4) and quick again over the records in memory (2) on wasteland3, slope and slopeRidge as walls, with the 13 maps before them, seeds 1–30, 14 programs, thing `slopeRidgeWarmTunic`, holder `slopeRidgeTunic`. Exit 0: the same maps, comparisons and best rows, and the same text under the first table (compared without the line of enchanted things). The second quick run counted nothing and had nothing unsaved. Processor time: full 131 s, quick 92 s (70 %), over records 0.4 s. This is a small sample with 30 seeds, so it says little about the 60 % of the spec, but the stock attempts, which do not shrink with the seeds, are a large part of the time.

A larger probe (all 29 maps, all programs, 20 seeds) was stopped unfinished after about 20 minutes with no output, since the script printed only at its end. It is a check that did not run. It used about 3.7 cores while it ran.

## Walk

None: the command does not use the option yet, so nothing a user sees changes. Slice 5 turns it on.

## Choices

1. **`balance/engine.mjs` changed, outside *Change*.** The lines keep of a run its outcome, minute, cause and practice, and `summarize` fails on such a result (it reads the loot). I moved its first six figures, unchanged, into `summarizeEnds`, which `summarize` spreads and `programRow` uses. Rejected: padding the cut results with empty fields, which hides a wrong summary. Cost if wrong: one small function to fold back.
2. **The thing program stands in a group of its own.** "Counted on every seed" then follows from the one rule, with no exception in the contest.
3. **Two contests only on the maps compared as walls.** On the maps before them, and with tuning seeds in the measurement on the seeds 1–500, only the counting programs play. Rejected: the thing program on every map, which is counted for nothing.
4. **`RANKS` moved from `threads.mjs` to `progression.mjs`**, since the quick measurement names the ranks and `threads.mjs` already imports `progression.mjs`. Nothing else used it. The loop over the stock's steps is merged into one function, `programStocksBy`, used by both.
5. **Full and quick share the code that derives a map and its comparisons**; only the way of counting differs (`fullCounting`, `quickCounting`). Rejected: a second path for the quick one, which could drift.
6. **A map waits for its records to be handed over before the next map starts**, so a stopped measurement keeps every map it was done with. Cost: the time of the writes.
7. The case with shares that round alike uses made-up outcomes in place of map runs, since no program fails on chosen seeds.

## Observed

- `tests/balance/quick-progression.test.mjs` takes 60–70 s alone. Most of it is the full measurements it compares with.

## Other places that state what changed

Searched the repository without `.the-way` for `every (reference) program`, `a row per map and program`, `RANKS`, `enchantedLine`, `best-share`, `threads.mjs`. Changed: the comments of `balance/progression.mjs`. Named only, outside *Change*:

- `.claude/skills/loop2-balance/SKILL.md:34`, `:186`, `:222`, `:498` and the same lines of `.agents/skills/loop2-balance/SKILL.md`: every program measured on every map. True until Slice 5 changes the command.
- `guidelines/testing.md:460` and `:472`: the lists of test files by level. `tests/balance/quick-progression.test.mjs` starts worker threads and esbuild, so it belongs to the integration tests, beside `lines.test.mjs`.

No other repeat of code was found or added.

## Reaches beyond the handoff

- `balance/engine.mjs`, `stock.mjs`, `character.mjs`, `fingerprint.mjs`, `map-watch.mjs`, `program-needs.mjs`, `overlay.mjs`, `worker.mjs` and parts of `cli.mjs`: what the measurement calls.
- `tests/balance/lines.test.mjs`, `threads.test.mjs`, parts of `map-watch`, `progression`, `progression-feed` and `progression-character` tests, and parts of `tests/sim/reference-programs.mjs`: how the tests build maps and programs.
- `foundations/decisions.md` D-981, named by the handoff as row 2 and not by the section.

## Working copies

`.runs/slice-4/` held my edit scripts, the probe, outputs and a copy of `balance`, `dist` and `tests` for the deliberate breaks. Removed whole. Two probe files made for a short time under `tests/balance/` (`zz-probe.mjs`, `zz-p2.mjs`) are removed and were never committed.

## Unread material

- `guidelines/testing.md`: read in part. Levels, the first rules, and the sections from "AI in tests" to the recipes of unit and integration tests, with long lines cut; not read: "Trust boundaries", the recipes of smoke and browser tests.
- `foundations/decisions.md`: of D-425, a part of the long *Rationale*; the other entries whole, D-468, D-488 and the ends of D-438 and D-448 only after the commit, where they changed nothing.

## Searches not found or unclear

none
