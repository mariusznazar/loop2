# Slice 1 — report

**Status:** done

## Commits and files

`00ef12c6` refactor: :recycle: keep the progression's text and the programs' needs in files of their own

| File | Added | Removed |
|---|---|---|
| `balance/progression-text.mjs` (new) | 173 | 0 |
| `balance/program-needs.mjs` (new) | 79 | 0 |
| `balance/progression.mjs` | 28 | 181 |
| `balance/character.mjs` | 23 | 83 |
| `balance/stock.mjs` | 11 | 10 |
| `tests/balance/progression-character.test.mjs` | 13 | 8 |
| `guidelines/coding-balance-instrument.md` | 19 | 17 |

The guideline diff is large only because Prettier widened the table's first column; two rows are new.

## Checks

| Command | Exit |
|---|---|
| `npm ci` through the shared queue | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on the six test files of the slice, through the queue | 0 (131 pass, 0 fail) |
| `node tests/quality/eslint-size-rules.mjs`, through the queue | 0 ("0 functions and files over a threshold in 954 files") |
| `npx eslint balance tests/balance` | 0 (one earlier run failed on an import of `ITEMS` left unused in `character.mjs`; removed) |
| `npx prettier --check balance tests/balance` | 0 (one earlier run warned on the changed test file; formatted) |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors" |

Not run: the full gate (`npm test`), forbidden by the common constraints. No new test, as the plan says.

**Checks longer than 15 minutes:** `node balance/cli.mjs progression --seeds 1-20 --jobs 2 --out <file>` (my own-work check, not in the plan's list), run twice through the queue: about 23 minutes on the base and 21 on the change, on a shared computer. It runs in parallel by its `--jobs` switch; I used 2 threads.

## Own-work check

- **Requirement most at risk:** "Nothing the instrument prints or measures changes." Check: the command above, all maps and programs, on the base code (before any edit reached the loaded modules; all worker threads start with the command) and on the changed code, then `cmp`. Result: exit 0, both outputs 1401 lines and 82861 bytes. The run had no `--thing-program`, so the table of walls was not compared this way; the tests of the slice cover it.
- **A chunk given all it reads:** a probe of `stockSteps` showed that `stockAttempts` receives of the candidate exactly `mapId,program,branches`.
- **What a chunk loads:** an esbuild listing of inputs from `balance/engine.mjs` and `balance/stock.mjs` holds no `tests/sim/reference-programs.mjs` and no `balance/program-needs.mjs` (from `stock.mjs`: craftwork, engine, character, loop, stock, and built files).
- **Mutant:** with `standing: []` in `candidatesOf`, one test fails ("a candidate's run in a fed attempt goes with the thing its program wears, ..."); the file was restored with `git checkout` and the tree was clean.

## Walk

The slice alters no behaviour a user sees: the command prints the same text, as the comparison above shows.

## Choices

- The function that settles the standing things is `standingThings({ mapId, program, gear })` in `balance/character.mjs`, called by `candidatesOf` in `balance/progression.mjs`; the candidate carries its result as `standing` (item identifiers). Rejected: the function in `progression.mjs`, which would need `stockList` and `isThing` exported from `character.mjs`. Cost if wrong: a move of one function.
- `slotsOf` stays in `character.mjs`, which uses it too, and is now exported; `program-needs.mjs` imports it, and `character.mjs` imports nothing from `program-needs.mjs`.
- `stockSteps` builds the three-field candidate of `stockAttempts`; `fedAttempts` gets the candidate as `candidatesOf` built it.
- The sentence under the first table stays written inside `renderProgression`; only the functions it calls moved, as the plan says.

## For a later slice

`balance/worker.mjs` still loads `tests/sim/reference-programs.mjs` through `threads.mjs` and `progression.mjs`. The files that define `runSeeds`, `stockAttempts` and `fedAttempts` do not. A list of loaded files for the key must therefore start from those files (spec, decision 3, item 1), not from the worker's entry point.

## Other places that state what changed

Searched with `rg` over `balance`, `tests`, `scripts`, `.claude`, `guidelines`, `AGENTS.md`, the foundation files and the tracked files outside `.the-way`: `withThings`, `needsOf`, `checkNeeds`, `renderProgression`, `renderTable`, `REFERENCE_PROGRAM_NEEDS`, `balance/(character|progression|stock).mjs`.

- Changed, in my *Change*: the header of `balance/character.mjs`; the comments of `candidatesOf` (`balance/progression.mjs`) and of `fedAttempts`, `stocksFor` and `stockFor` (`balance/stock.mjs`); the table of files of the guideline.
- Outside my *Change*, read and still true, not changed: `tests/sim/reference-programs.mjs:1576-1584` names `balance/character.mjs` as where the gear is put on and enchanted.

No code was taken over; the code was moved, and no repeat was found or added.

## Reach beyond the handoff

`balance/craftwork.mjs:1-140` (which functions read the order of the maps); ranges of `balance/threads.mjs` (how a chunk is built and when workers start); the imports of `engine.mjs`, `loop.mjs`, `check-map.mjs`; the first 60 lines of `.the-way/task-cycle/change/walkthrough.md`; `<main checkout>/.runs/heavy/heavy.py`; searched lines of `.claude/skills/loop2-balance/SKILL.md`; the comment at `tests/sim/reference-programs.mjs:1568-1588`; D-980 and D-981 (named by the handoff, outside the *Read* list).

## Working copies

`.runs/slice-1/` (the script that moved the code, two probes, the two outputs and logs) is removed. `node_modules` and `dist` in the worktree are the product's own and stay.

## Unread material

none

## Searches not found or unclear

none
