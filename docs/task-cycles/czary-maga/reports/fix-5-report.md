# Fix 5 report — the findings of the review of slice 5 (FAIL on `dc2e8966`)

**Status:** done

## Commit

- `c0ecb393` fix: the list of test files the mutation tool reads (`tap.testFiles` in `stryker.config.json`) now names the three spells tests (review of slice 5, I-1).

The base is `dc2e8966`. The orchestrator widened the slice's *Change* by `stryker.config.json` for this fix.

## File changed

| File | + | − |
|---|---|---|
| `stryker.config.json` | 3 | 0 |

## Findings

**I-1 — fixed.**

- **What changed:** `tap.testFiles` in `stryker.config.json` now names three more files, each where the list's alphabetical order puts it:
  - `tests/sim/saved-game-spells.test.mjs` (this slice), after `saved-game-pieces`;
  - `tests/sim/spells-data.test.mjs` and `tests/sim/spells-discovery.test.mjs` (earlier slices), after `skills`.
- **Why it is the right list:** `guidelines/testing.md` ("Mutation testing", "Test files in the gate") requires the list to name every `tests/sim/*.test.mjs` except `tests/sim/rules.test.mjs`.
- **Run before the fix:** the review's run of `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` gave exit 1, naming exactly these three files. The log is `.runs/task-cycles/czary-maga/reports/review-5-mutation-selection.log`. I did not repeat that run.
- **Run after the fix:** `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` → **0** ("Ran 1 test … OK").

I fixed no finding outside the findings file. The review's Minor findings M-1 to M-4 are not mine to fix, as the orchestrator gives.

## Other checks (command → exit code)

- `node node_modules/prettier/bin/prettier.cjs --check stryker.config.json` → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors")

**Not run:**
- The node tests of the slice: the edit touches only the mutation tool's configuration, which no node test reads.
- The full gate (`npm test`), by the handoff.

## Working copies

The log of the selection check was written once, by mistake, to `a path on the author's disk`, outside the worktree's `.runs/`. It was removed in the same command, right after it was read. No other copy was made.

## Unread material

The review's full report, `reports/review-5-report.md`, was not read. The findings file quotes the finding I fix, and the orchestrator named the review only for context.

## Searches not found or unclear

none
