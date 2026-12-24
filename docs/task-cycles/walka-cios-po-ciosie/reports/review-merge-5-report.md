PASS 47b4fa70b3a4206dd5cedb665aa0b030376ff071

Review of `604c4a68..47b4fa70`: the fix f3d4ed93 and the merge 47b4fa70 of `origin/main` (cb229114).

## Findings

Critical: none. Important: none. Minor: none. Out of scope: none.

## The fix

Finding 1 (the word `canvas` in a shader comment, listed twice): **fixed**. The comment is reworded and still true; the shader's code and the test are untouched. `test_browser_view_token_values.py` passes on the head.

## The merge

- Four files changed on both sides: `foundations/decisions.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `src/browser/sim/run-readouts.ts`. The merge commit differs from git's own automatic merge (`git merge-tree`) in the conflict of `run-readouts.ts` alone.
- `run-readouts.ts`: the resolution keeps the branch's import of `BALANCE` (the bound of the count of turns) and drops `CREATURES`, whose one use main moved to `attackContext` in `combat.ts`. That function returns the same two health values as the code it replaced. The bound, `encounterTurns` and `countTurns` are unchanged.
- `encounterTurns` passes the minutes of the fight through `advanceMinutes`, which since the merge also counts the faults of rules (`faultsAfterMinute`). By reading: the entries go into new objects, so the state asked about is not changed and a read-ahead leaves no waiting time or mark in the game; the cache of the search is keyed by program, Understanding, skills, map and character, so a read-ahead that discovers something costs one search more and cannot give a wrong answer; the faults do not enter the resolution of the turns. The tests of the turns, which compare the asked state before and after, pass on the merged code.
- The decisions the two sides changed do not overlap, and no decision number stands twice.

Foundation entries the merge brought that bear on what the change touches:

- **D-305** (rewritten): the mark of a rule that surely will not start stands in the game state and counts with the game minutes, which `encounterTurns` passes ahead. It bears on D-830 and D-141; they agree, since the read-ahead state is thrown away.
- **D-93, D-288, D-295, D-296, D-306, D-396** (changed), **D-810, D-811** (new): the program panel beside the scene and the advice on a common condition. They touch no file of the scene. D-810's step stops no map run, so it does not stop a fight.

## Declined to judge

- The content of PR 256 itself, beyond where it meets the branch: it was made in another cycle.

## Checks

| Check | Result |
|---|---|
| `node --test --test-isolation=none` on `tests/sim/encounter-turns`, `tests/sim/fault-marks`, `tests/sim/fault-marks-kept`, `tests/view/scene-memory-fight`, `tests/view/scene-host-fight`, `tests/view/scene-fight-plan` (`.test.mjs`) | 95 pass, 0 fail, 0 skipped (count read from the output; exit code hidden by a pipe) |
| `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npx eslint src/browser/sim/run-readouts.ts src/browser/view/stage-finish.ts` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors (exit code hidden by a pipe) |
| `npx prettier --check` on `run-readouts.ts`, `foundations/decisions.md`, `styleguide-browser-view.md` | exit 1, for `decisions.md` alone; see below |

The tests ran on the `dist/` found in the worktree; its `run-readouts.js` is newer than the merged source and holds both sides. I did not rebuild, because the maker's run uses it.

The Prettier warning is no finding: `foundations/decisions.md` is unformatted on both parents of the merge too, and the gate's patterns (`PRETTIER_PATTERNS` in `tests/quality/test_quality_invariants.py`) do not reach `foundations/`.

Not run, by the handoff: the view, sim and quality runs and the full gate. They are the maker's run, still going at the time of this review, so this PASS says nothing of their result.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/fault-marks.ts` whole, `src/browser/sim/game.ts` lines 560-780, `src/browser/view/scene-readings.ts` whole: what the read-ahead of the turns now runs, and who asks for it.
- `foundations/decisions.md`, D-305 and D-830 whole: the entries that meet in `advanceMinutes`.
- `stryker.config.json`, diff of main: whether it needed the branch's files.

## Working copies

`.runs/dec-tmp.md` in the worktree (ignored by git), for the Prettier comparison; removed.

## Unread material

- The diff of main (61 files): read whole for `combat.ts`, `game.ts`, `run-readouts.ts`, `types.ts`, `skills.ts`, `reset-scope.ts`, `stryker.config.json` and the two coding guidelines; of the foundation and styleguide the added lines, long ones cut. The other files by name only.
- The branch's own diff against main: by its file list and headings only, since earlier reviews cover it.
- `guidelines/testing.md`: the first 15 000 characters. `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`: not read whole; the range's own code is one comment and one import.
- D-93, D-288, D-295, D-296, D-306, D-396, D-810, D-811: their added lines in the diff, not each entry whole.

## Searches not found or unclear

none
