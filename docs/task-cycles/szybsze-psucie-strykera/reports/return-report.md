# Return step report — szybsze-psucie-strykera

Status: done. Commit 6bb1ac9c on top of 8e5230b5, not pushed.

## Compared with the code

- **D-94**: the two new sentences and the *Rationale* match the runner and the configuration. *Verification* describes no test and names the unchecked part, which this change does not widen. Corrected: *Based on* lacked the behaviour its rationale rests on (below).
- **D-73, D-206, D-413, D-950**: still true; no change. D-413 and D-950 describe their tests, but this change touches neither their sentences nor those tests.
- **Invariants** `mutation-test-selection` and `saved-game-reader`: still true; the pattern takes in the new test files.
- **Facts** `stryker-simulation-execution`, `stryker-mutation-range`, `stryker-initial-test-run`, `stryker-test-file-patterns`: still true; `stryker-initial-test-run` speaks of the package's own runner.
- **Part map**: `build-tools` holds the new test and its responsibility names mutation analysis; every tracked file has its part (`foundation_check.py`).
- **Other places**: one search of `foundations`, `guidelines`, `README.md`, `AGENTS.md`, `.claude`, `.github`, `package.json`, `scripts`, `tests`, `src` by stryker, tap-runner, testRunner, carried-fields, field test, mutation test, "initial test run", "one after another", "pierwszy przebieg", "jeden po drugim". Nothing states the old behaviour as today's.
- Save version: 35 here and on the local `origin/main` (not fetched), so 26-34 is complete. Another request that raises the version adds a file.

## Settlements and where they went

- Row 1: D-94, own paragraph (commit 2089d44e).
- Row 2: `stryker.config.json`, `timeoutMS`; its reason in `guidelines/testing.md`.
- Row 3: `guidelines/coding-saved-game.md`, step 4, and `guidelines/testing.md`.

## Entries written in this step

- **Environment fact `stryker-mutant-first-failure`**, named in *Based on* of D-94 — `the cycle's`.
  - English: the TAP runner of StrykerJS 10.0.0 tries a mutant with its test files one after another and, unless `disableBail` is set, runs no further file after the first that fails.
  - Polish: narzędzie sprawdza zepsutą wersję plikami testów po kolei i, o ile nie ustawiono `disableBail`, po pierwszym, który padnie, nie puszcza dalszych.
  - Why: D-94 keeps the order of the tests because the first failing file ends the trial. The passages were read at the commit the other facts cite and found there word for word.
- Also `the cycle's`, from the author stage: the line of `tests/mutation-test-runner.test.mjs` in the part map.

Used by the change, but written as no fact, since no decision or invariant rests on them and a fact stands only while one names it: the formula of a mutant's time limit (its effect stands in `guidelines/testing.md`); that StrykerJS ends the runner's process tree; that `node --test` hands `NODE_TEST_CONTEXT` to its children.

No glossary entry: the change uses no word in a meaning of its own. No choice became a decision; those of the author report ("Choices") stay for the questions table, except that a failed initial run no longer waits for the files already started (fix-report.md).

## Parts and their checks:

- D-94, "The initial test run takes several test files at once, as many as the field `concurrency` of the configuration gives processes": held by the test "the initial test run takes as many test files at once as the configuration gives".
- D-94, "Each mutant is tried with its test files in the order the TAP runner of the tool lists them": held by the test "a run gives each change the outcome and the tests, in their order, that the runner of the package gives".

No invariant was taken away.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` on the commit: exit 0, 0 errors.
- No test was run in this step: it changes foundation text alone. Full gate not run.

## Defects left uncorrected

None known.

## Unread material

Of D-73, D-206, D-413 and D-950 I read cut lines and not all of *Rejected*. The decisions of the touched parts were found by the search above and the task's list, not by the index script. Of `way_of_working.md` only the first 150 lines were read; `rules.md` was not read again in this step.

## Working copies

None in `.runs/author/`. A script for the edit, `.runs/fact.py`, is removed.
