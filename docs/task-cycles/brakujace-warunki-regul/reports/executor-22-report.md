# Executor 22 — proof that carried programs decide as before

**Status:** done

## Files and commits

- `fd851157` test: :white_check_mark: prove that carried programs with every condition pick as before
  - `tests/sim/carried-decisions.test.mjs` (new, +321)
  - `tests/sim/carried-versions.test.mjs` (+19 / -7)
- Unchanged: `src/browser/sim/carried-programs.ts` (the test showed no fault of the reader), `tests/sim/carried-fields.test.mjs` (passes as it stands; it already lists the `opposite` paths). No kept document changed.

## Checks

Each through `python ../../heavy/heavy.py -- npm test -- <file>`:

| Check | Exit |
| --- | --- |
| `tests/sim/carried-versions.test.mjs`, before my change to it | 1 (9 failures: 8 "new branches ... unseen" and 1 "every identifier of version 24", all on `itemAtLeast`, as the slice announces) |
| `tests/sim/carried-versions.test.mjs`, after | 0 (47 pass) |
| `tests/sim/carried-decisions.test.mjs` | 0 (9 pass) |
| `tests/sim/carried-fields.test.mjs` | 0 |
| `tests/sim/carried-programs.test.mjs` | 0 |
| `tests/sim/carried-combat-set.test.mjs` | 0 |
| `tests/view/page-carried-save.test.mjs` | 0 (6 pass) |
| `tests/quality/test_function_and_file_size.py` (added: the versions test grew) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |

`carried-fields`, `carried-programs` and `carried-combat-set` were run before my test edits; no source file and none of those three changed after.

`eslint` and `prettier` ran on the two changed test files, with no lint finding.

## Own-work check

Requirement: a carried program picks as before, `itemAtLeast` in its direction "at least" among the rest. Check: drop `opposite: true` from the `itemAtLeast` row of `src/browser/sim/data/former-names.ts` and run the new test. Result: exit 1, the 6 pick tests fail at the first situation ("nothing but „Zawsze”"), the 3 tests of what a player knows pass (they do not depend on the direction). The row was restored with `git checkout`; the tree was clean of it before the commit.

The expected picks were written from `conditionHolds` of the base `a4ce2d94`, read with `git show`. They were not confirmed by running a worktree of the base (the slice leaves that optional). The 3 tests of known conditions were not seen failing.

## Walk

The slice adds tests only and alters no behaviour a user sees in the running product.

## Choices

- Three programs, one per place (rule, bracket, group's condition), not one program: in one program an earlier entry that holds hides every later one, so the picks could not be told apart. Cost if wrong: the test is reshaped into one program with weaker observation.
- In the rules that ask the opponent's health the action is „Kopnij”, the others „Wędruj”. The fight pick is taken from `chooseCombatRule`, the function a fight calls, with health given by hand, not from a fight played through: a fight cannot start at a chosen opponent health. So the fight case is not observed through a whole minute of a run.
- Each situation edits the run one minute before its next pick and passes that minute through `advanceMinutes` / `advanceLoopRun`.
- The document of version 33 gets Ala's completion of „Las — głębiej” (a map with attacks) and all 13 conditions as known, in a copy made in the test.
- Changed expectations in `carried-versions.test.mjs`, cause in the requirement (D-549, D-376; task point 8): the held condition list of a document is compared with `itemAtLeast` read as `itemBelow` and held once; the test of the identifiers of version 24 expects the former name of `itemAtLeast` to answer it, and its title says so.

## Reach beyond the dispatch

- `src/browser/sim/program.ts`, `data/conditions.ts`, `run.ts`, `loop.ts`, `game.ts`, `attack-cooldown.ts`, parts of `data/items.ts`, `data/maps.ts`, `data/gear.ts`, and `git show a4ce2d94:` of the first two and `saved-game.ts`: to drive the two kinds of run and to take the old meaning.
- `tests/sim/former-names.test.mjs:430-440`: the shape of the answer for a successor with a direction.

## Other places that state what changed

Searched `successor\s+with\s+a\s+direction` and `identifier\s+the\s+document\s+of\s+version\s+24` over tracked files.

- Outside my *Change*, named only: `foundations/decisions.md:4643` (D-549, *Verification*) says "No invariant and no test checks a successor with a direction". That no longer holds: `tests/sim/carried-programs.test.mjs:193` (from an earlier slice) and the new test check it with `decision:` lines quoting D-549.

## Working copies

`.runs/executor-22/` (an edit script and run logs) and the logs `.runs/executor-22-*.log`; all removed. No worktree or clone was made.

## Unread material

`task.md`, `guidelines/*` named and the decisions and invariants named were read. `src/browser/sim/carried-save.ts` read at lines 480-639 only, as *Read* gives. The invariants `saved-game-reader` and `loop-run-knowledge` read by their ranges.

## Searches not found or unclear

none

## Problems observed

none
