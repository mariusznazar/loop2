# Executor report — slice 5 of the task katalog-przedmiotow

**Status:** done

**Commits:** `e0661881` on `task/katalog-przedmiotow` (base `f17e4fec`). Not pushed.

**Check result (one line):** all 10 checks of the slice pass after the change (9 focused runs, 0 failing; foundation check 0 errors). Not run: the full `npm test`, which the handoff forbids, and the quality checks of `ruff format` / `ruff check` (no quality venv in the worktree, so Ruff was not run; line lengths were checked by hand, see below).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/invariants/test_simulation_inputs.py` | 11 | 17 |
| `tests/invariants/test_program_closed_lists.py` | 6 | 5 |
| `tests/invariants/test_minute_span_split.py` | 3 | 3 |
| `tests/invariants/test_map_run_repeatability.py` | 4 | 4 |
| `tests/invariants/test_simulation_randomness.py` | 3 | 3 |
| `tests/invariants/test_program_rule_pick.py` | 1 | 1 |
| `tests/sim/spells-actions.test.mjs` | 3 | 2 |

Total: 31 added, 35 removed.

Files of the slice's *Change* that needed no change: `tests/sim/spells-data.test.mjs` and `tests/sim/gear-wear.test.mjs`. They name `eat` only as a member of a list of action ids (group order); no verb needs a target there. Both pass on the base and after the change.

## What each file now holds

- `test_simulation_inputs.py`: the verbs in `CAMPFIRE_ACTIONS` and in the acceptance program carry `"item": "berry"` for `eat` and `"item": "stick"` for `lightItem` and `feedCampfire`. The `"itemFor"` entry of the table and the `call('program.js', 'itemFor', ...)` line are removed. The `uses` input (`["fuel", "food", "lightable"]`), which only that call read, is removed, and the docstring no longer names "the uses of an item". Every other call is kept.
- `test_program_closed_lists.py`: the valid program holds `lightItem` and `feedCampfire` with the stick and `eat` with the berry. The docstring names those targets. The tripwire lists (`CONDITION_KINDS`, `ACTION_KINDS`) are unchanged: the kinds did not change, only their targets.
- `test_minute_span_split.py`, `test_map_run_repeatability.py`, `test_simulation_randomness.py`: the programs they build carry the same targets as above.
- `test_program_rule_pick.py`: the control action injected into the comparison (`wrong_action`) is `{"kind": "eat", "item": "berry"}` instead of a target-less `eat`. It is not a program; see choices.
- `spells-actions.test.mjs`: the local `price` helper takes an optional item and passes it to `actionPrice`; the case `price("lightItem", CHEAPER_TWICE, "stick")` expects 10, as before.

## Checks run

Baseline (on `f17e4fec`, before any edit), each run once:

- `npm test -- tests/invariants/test_program_closed_lists.py`: exit 1, 2 failures ("item undefined is not a target of the action kind lightItem").
- `npm test -- tests/invariants/test_simulation_inputs.py`: exit 1, 2 failures.
- `npm test -- tests/invariants/test_minute_span_split.py`: exit 1, 9 failures.
- `npm test -- tests/invariants/test_map_run_repeatability.py`: exit 1, 3 failures.
- `npm test -- tests/invariants/test_simulation_randomness.py`: exit 1, 3 failures.
- `npm test -- tests/invariants/test_program_rule_pick.py`: exit 0, 8 tests OK.
- `npm test -- tests/sim/spells-actions.test.mjs`: exit 1, 1 failure at line 319 (`0 !== 10`).
- `npm test -- tests/sim/spells-data.test.mjs`: exit 0, 15 pass.
- `npm test -- tests/sim/gear-wear.test.mjs`: exit 0, 16 pass.

After the change (on `e0661881`, each run once):

- `npm test -- tests/invariants/test_program_closed_lists.py`: exit 0, 4 tests OK. Run again after the docstring rewrap: exit 0, OK.
- `npm test -- tests/invariants/test_simulation_inputs.py`: exit 0, 2 tests OK.
- `npm test -- tests/invariants/test_minute_span_split.py`: exit 0, 9 tests OK.
- `npm test -- tests/invariants/test_map_run_repeatability.py`: exit 0, 3 tests OK.
- `npm test -- tests/invariants/test_simulation_randomness.py`: exit 0, 6 tests OK.
- `npm test -- tests/invariants/test_program_rule_pick.py`: exit 0, 8 tests OK.
- `npm test -- tests/sim/spells-actions.test.mjs`: exit 0, 13 pass, 0 fail.
- `npm test -- tests/sim/spells-data.test.mjs`: exit 0, 15 pass.
- `npm test -- tests/sim/gear-wear.test.mjs`: exit 0, 16 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `node node_modules/prettier/bin/prettier.cjs --check tests/sim/spells-actions.test.mjs`: exit 0, all files use Prettier code style.

Not run: `npm test` with no file (forbidden by the handoff); the one command's `check_instructions.py` and quality tests (not in the slice's *Checks*); Ruff format and check on the changed Python files (no quality venv in the worktree). By hand: no added line is longer than 100 characters (the limit in `ruff.toml`).

The invariant checks were seen failing on the base (the baseline list above) and pass after the change. `program-rule-pick` passed before and after; its edit is a control input, not a change of its invariant.

## Own-work check (section 3)

- Requirement: every program these files build with `eat`, `feedCampfire` or `lightItem` names its target (`Zjedz — Jagoda`, `Zasil — Patyk`, `Zapal — Patyk`), and each case checks what it checked.
- Check 1: search the nine files for a target-less `eat`, `feedCampfire` or `lightItem` written as `{"kind": ...}` and for any `itemFor` reference. No hit remains in the nine files.
- Check 2: the baseline runs. Each invariant that builds a target-less verb fails on the base, with the product's refusal ("item undefined is not a target of the action kind lightItem"). So the checks do catch a target-less verb, and the passing runs after the change show the verbs with targets are accepted.
- Check 3: the price case in `spells-actions` (line 319) keeps its expected 10. Without a target the product gives 0 (`actionPrice` returns 0 for `lightItem` with no item), so the case still distinguishes the target-bearing price from the bare verb.
- Result: requirement met in the nine files; no check weakened, skipped or re-expected.

## Walkthrough

Not read and not applied. This change alters test files only and no behaviour a user sees in the running product, so `walkthrough.md` does not apply.

## Reaches beyond the dispatch

- `src/browser/sim/program.ts`, lines 112-175 (`actionPrice`, its signature and the item handling), read to learn whether the price of `lightItem` depends on its target. Needed for the `spells-actions` change.
- `ruff.toml` line 9, read for the line-length limit (100).
- `.the-way` foundation check run as the handoff names it; no other part of the-way read.
- `a private note of the author`, read because the commit hook required it before the first commit attempt, then the commit was made from a message file with `git add` by path.

## Working copies

- No worktree or clone was made. The only files I made in `.runs/executor-5/` are the commit message file `.runs/executor-5/commit-message.txt` and the check logs `executor-5-*.log` in the same directory (baseline runs `executor-5-base-*.log`, after-change runs `executor-5-after-*.log`, plus `executor-5-foundation.log` and `executor-5-prettier.log`). These are logs, not copies; they are kept in `.runs/executor-5/` and nothing needed removal.

## Other places that state what changed

- Search: the term `itemFor` in `src/` and `tests/`; and the target-less verbs `"eat"`, `"lightItem"`, `"feedCampfire"` in `{"kind": ...}` form across `tests/`.
- `itemFor`: no reference remains in `src/` or `tests/` after the change (the two lines in `test_simulation_inputs.py` are removed). Changed by this slice.
- Places outside this slice's *Change*, named and not changed:
  - `tests/sim/previous-programs.test.mjs`, lines 1420, 1448, 1450 (`FORMER_EAT`, `FORMER_FEED`, `FORMER_LIGHT`): the former verbs without a target, which the reader of previous programs translates (D-401, D-443). These are deliberate inputs of the translation and probably stay; not my decision.
  - `tests/sim/repertoire.test.mjs`, lines 252 and 370: `{ kind: "eat" }` inside rules.
  - `tests/sim/saved-game.test.mjs`, line 276: `action: { kind: "lightItem" }`.
  - `tests/view/chronicle-entries.test.mjs` (lines 28, 79), `tests/view/chronicle.test.mjs` (166, 278, 525, 543, 826, 861), `tests/view/scene-picture.test.mjs` (383, 732), `tests/view/scene.test.mjs` (633, 669, 670, 921, 1167), `tests/view/status-row.test.mjs` (105), `tests/view/tabs-area.test.mjs` (435, 631, 739), `tests/view/terrain-picture.test.mjs` (239), `tests/view/tile-list.test.mjs` (141): view tests that name an action kind without a target. Not in this slice's files; they belong to the browser-view side and the slice that covers them.
- Foundation text: `guidelines/testing.md` lists the test names of `previous-programs.test.mjs` for D-401 and D-443 in its trust-boundary table; this slice changes none of those names.
- The sentence in `foundations/decisions.md` D-443 (*Verification*) and the D-401 text are unchanged here (they belong to the cycle's later step, per the task passage).

## Searches not found or unclear

- none

## Unread material

- none. `guidelines/coding.md` and `guidelines/testing.md` were read whole (testing.md in four reads). The foundation ranges named in the handoff were read: `foundations/decisions.md:8840-8866` (D-443), `foundations/invariants.md:364-373`, `165-185`, `548-556`, `248-262`, `foundations/part_map.md:34-65`. The handoff's task passage (`task.md:44`) was taken as given in the handoff.

## Choices made

1. The `wrong_action` control in `test_program_rule_pick.py` now names its target (`"item": "berry"`). It is not a program, so the goal's wording does not strictly require it. Alternative: leave `{"kind": "eat"}`. Cost if wrong: none for the check's result (equality still differs from the real activity); the change only keeps every `eat` in the nine files written with its target.
2. The `uses` input and the `itemFor` call are removed rather than kept as an unused input. Alternative: keep `uses` and drop only the call. Cost if wrong: an unused input in the table, no check loss. The removal is required because `itemFor` no longer exists (removed in slice 1).
3. The `price` helper in `spells-actions.test.mjs` takes an optional third argument, instead of calling `actionPrice` directly at line 319. Alternative: a direct call at that one line. Cost if wrong: none; the helper's other callers pass two arguments and get the same results.

## Changed invariant test, named

- `tests/invariants/test_simulation_inputs.py`, the `itemFor` call and its table entry (and the `uses` input that only it read): removed. Cause: the requirement of slice 1, which removed `itemFor` from the simulation; the handoff asks to take these calls out and keep what the check holds. Every other call and table entry is kept.

## Questions

- none

## Problems observed

- none in the product. The target-less verbs listed under "Other places" are outside this slice and are reported, not fixed.
