# Report of executor 3 — slice 3: one zeroing function and the dead condition

**Status:** done

## Commits (branch `task/naprawy-po-mapie-kucharza`, base `49a6a6a87`, nothing pushed)

- `b72c3f249` test: :white_check_mark: discarding the copy's rule changes ends the count of the fed
- `39ead79af` refactor: :recycle: zero the map progress of a change or switch in one function

## Files changed (added / removed lines, `git diff --numstat 49a6a6a87 HEAD`)

- `tests/sim/fed.test.mjs` +35 / -0 (one new test, commit b72c3f249)
- `src/browser/sim/fed.ts` +10 / -0: new `withFedStreakZeroed`
- `src/browser/sim/made-here.ts` +2 / -4: `nothingCounted` no longer zeroes `fedStreak`; its doc no longer names the count of those fed
- `src/browser/sim/programs.ts` +17 / -7: new private `zeroedProgress`, called by `withCopyReplaced` and `switchProgram`; import of `withFedStreakZeroed`
- `src/browser/sim/waited-things.ts` +3 / -8: condition `!cooksDish(action) || cooksAt(character, action)`, its comment and the imports `cooksAt` and `cooksDish` removed; `cooksAt` stays in `camp-pick.ts`

Code lines of `programs.ts` after the change are 593 (under the 800 limit of D-425; 589 before), so no move ahead of the threshold was needed. No save version change; no new decisions.

## Design choices

- Point 5: `zeroedProgress(run)` = `withFedStreakZeroed(nothingCounted(run))` plus `streak: 0` and `defeatedAttacks: 0`. Both call sites use it. Rejected: keeping the fed count inside `nothingCounted` (that is the coupling the task removes); a third function in `fed.ts` that also zeroes the other counts (it would make `fed.ts` know the whole progress).
- The fed-count zeroing is a generic `Pick<MapRun, "fedStreak">` function; its cost if wrong is low (one line).
- Point 6: a straight removal. The branch that remains is `"kind" in action && campMayHold(action) ? [action] : []`. Behaviour is the same because `campProgramFor` already trims the program to the character's repertoire (as the task says).

## Advisor's question: a third place that zeroes the map counts after a change of the program

Found none. Every place that zeroes the streak, the beaten attacks, the made/extracted counts or the count of those fed after a change of the program goes through `withCopyReplaced` (called by `setProgram` in `game.ts:341` and by the three function edits in `function-acts.ts:179`, `:282`, `:347`, which is the change of a function during a map run, D-131) or through `switchProgram`. Both use `zeroedProgress`. Other `streak: 0` / `fedStreak: 0` / `madeHereCounts: {}` in `run.ts:205, 223, 234` are the start of a new map run; `camp-landing.ts:81` is the camp's action read, not a program change; `fed.ts:71` is the count of a game minute with no one fed. So no change was needed beyond the one function.

## Checks (each as `npm test -- <file>`, run through the shared queue, exit codes from the batch log)

- `tests/sim/fed.test.mjs`: exit 0 (17 pass, 0 fail)
- `tests/sim/streak-program-change.test.mjs`: exit 0 (5 pass)
- `tests/sim/copy-save.test.mjs`: exit 0 (5 pass)
- `tests/sim/copy-actions.test.mjs`: exit 0 (35 pass)
- `tests/sim/made-here-reset.test.mjs`: exit 0 (6 pass)
- `tests/sim/waited-things.test.mjs`: exit 0 (13 pass)
- `tests/sim/import-cycles.test.mjs`: exit 0 (3 pass)
- `tests/sim/rules.test.mjs`: exit 0 (6 pass)
- `tests/invariants/test_simulation_isolation.py`: exit 0 (6 tests OK)
- Re-run after the restore of the mutation probe and the prettier fix: the same nine commands, all exit 0 (`checks2.out`).
- `npm run typecheck`: exit 0.
- `npx eslint` on the five changed files: exit 0. `npx prettier --check` on the five files: clean after `prettier --write` on `waited-things.ts` and `fed.test.mjs` (formatting only).

Not run: the full `npm test` (not required by the slice; the cycle's run does it); the full `progression --full`, which the rebuild section does not require for a change of proof by sweep.

### The test "Porzuć zmiany" zeroes the count of those fed, and the case where none does

- Added to `tests/sim/fed.test.mjs`: a copy with a rule change not yet zeroed by an edit (the state is built by hand and its preconditions are asserted: count 9, `copyHasUnsavedChanges` true) → discard → count 0, longest stays 12. Second case: a trip-plan-only change saved as unsaved → discard → count stays 9.
- This test passes on the base before the move (characterization of existing behaviour, not a red-first test).
- Mutation probe: `...withFedStreakZeroed(nothingCounted(run))` replaced with `...nothingCounted(run)` in `zeroedProgress`. `npm test -- tests/sim/fed.test.mjs` exit 1, two failing tests (the existing switch test and the new discard test). Restored; the rerun is exit 0 (see Checks). The mutation log is `.runs/executor-3/mutation-fed.log`.

### Own-work check (section 3)

- Requirement: point 5 and the acceptance criterion "Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś", and "`made-here.ts` nie zna czasu najedzonych".
- Check: grep of the zeroing sites (`streak: 0`, `defeatedAttacks: 0`, `fedStreak: 0`, `nothingCounted`) after the change; the copy/discard/switch test files above; the sweep below.
- Showed: only `zeroedProgress` and `withFedStreakZeroed` zero the counts after a change; `made-here.ts` no longer mentions `fedStreak`; all listed tests pass.

### Sweep proof of "A rebuild of the simulation" (balance skill, section "A rebuild of the simulation")

- Inputs: `plan.psv` and the overlays of `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-1-probe/`. Before reuse, `sweep-plan.mjs` run on the change printed 65 lines, identical as a set to `plan.psv` (`executor-3-probe/plan-now.tsv` in `reports/executor-3-probe/`).
- Runner: `reports/executor-3-probe/run-sweeps.sh` (the executor-1 runner with its paths pointed at this slice's directory; the plan file as its third argument).
- Base side: detached worktree of `49a6a6a87` in `.runs/executor-3/base` (node_modules and `.the-way` as junctions, removed before the copy was removed). Change side: this worktree.
- First run: 49 of 65 programs produced their file on both sides; 16 failed on both sides with `--overlay ... ENOENT`. Cause: my own setup put the overlay files in the wrong directory (`.runs/.runs/overlays`). Not a product problem. Fixed by copying them to `.runs/overlays` on both sides, and the 16 programs rerun on both sides (`plan16.psv`), exit 0 on both.
- Result: 65 files on each side, all 500 rows (checked on one), `cmp` identical for all 65 pairs (`identical=65 different=0`).
- Timing: roughly 13 minutes for the first 49 per side and about 20 minutes for the 16 reruns, the two sides run side by side through the queue.
- Caveat: I reformatted `waited-things.ts` and `fed.test.mjs` with prettier while the change-side sweep was running. Formatting only; the build of the sweep does not depend on it.

## Other places that state what changed

- Searched for `nothingCounted`, `fedStreak`, `cooksAt`, `cooksDish`, `waited-things`, `made-here` in `foundations/`, `guidelines/`, `.claude/`, `AGENTS.md` and `src/`. Changed: the doc comments of `withCopyReplaced` in `programs.ts` (the name `nothingCounted` became `zeroedProgress`).
- Named, not changed (outside my *Change*): `foundations/decisions.md` D-131, *Verification*, says "No invariant and no test checks ... the count of those fed at a discard". That sentence is now false: the new test checks it. The decision text belongs to `the-way-record-decision`; I did not edit it. It needs a fix in the cycle.
- `guidelines/coding-simulation-module.md` and `guidelines/testing.md` mention `waited-things.ts` only by its file name and `takenBy`, which are unchanged.

## Other items

- Working copies: the base worktree `.runs/executor-3/base` was removed (`git worktree remove --force`, then `git worktree prune`); its junctions were removed first as links only, and the targets (`node_modules`, `.the-way` of this worktree) were checked intact. Its base sweep outputs went with it; the comparison result is recorded above. The change-side sweep outputs stay in `.runs/sweep-after/` and `.runs/executor-3/` (ignored by git, with logs). Probe inputs kept in `reports/executor-3-probe/`.
- Reach beyond the dispatch: `.the-way/task-cycle/change/SKILL.md` and `slice.md` (the method); `guidelines/coding.md`, `coding-simulation-module.md`, `testing.md` (read in full, as the guidelines before a change of code and of tests); `foundations/decisions.md` D-131 and D-126 and `foundations/invariants.md` streak-program-change, saved-program-edit, copy-save (read whole, as named); `.claude/skills/loop2-balance/SKILL.md` lines 800–901 (the section "A rebuild of the simulation" whole); `.runs/heavy/heavy.py` (its head, to see the queue). Reason: the change needs the method, the coding and testing rules and the sweep procedure.
- Unread material: the task and plan, beyond the passages the handoff quotes word for word; foundation entries `simulation-import-cycles`, `simulation-isolation` and `map-run-repeatability` and `part_map.md` (their tests ran, I did not read the entries); the reports of other executors and of the planner (not mine to read).
- No walk: this slice alters no behaviour a user sees in the running product, so there is no walk (`walkthrough.md`), one sentence why: the game plays the same, by the sweep and by the tests.
- Defects left uncorrected: none found beyond the D-131 sentence named above.
- Questions: none.
