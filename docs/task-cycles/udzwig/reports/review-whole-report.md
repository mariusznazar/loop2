PASS b9c62cf1a2c420191cb790f55123a7da457d6314

Review of the whole change `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6..b9c62cf1a2c420191cb790f55123a7da457d6314`, branch `task/udzwig`. One author, no plan, so no slices. Blocking: 0. Minor: 1. Out of scope: 2 (the lines of Declined to judge).

## Critical

none

## Important

none

## Minor

1. **No test holds the height of the backpack at „Restart” after a death that took the ranks.** Within the task.
   - Place: `src/browser/sim/game.ts:478-481` (`teamAndHolderAtRestart`, the condition `run.deathSettlement?.kind === "progressLost"`); the test belongs in `tests/sim/strong-back.test.mjs`, beside the case of „Restart” at line 203.
   - What: the task asks for it in its own words („Restart” counts the backpack from the skills of the map run it replaces, and after a death that took the progress from those the character was left with, D-200). The code does it. The new tests cover only the first half, a restart from a pause.
   - Why it matters: if the condition broke, a character that lost its ranks would be asked for a whole set as large as its former backpack. With 15 pieces in the chest and a former height of 17, „Restart” would stay off for a set the new backpack cannot hold, and no test would say so.
   - Evidence: in the mutation run both mutants of the condition survived (condition replaced by `false`; the literal replaced by an empty string). With the condition set to `false` by hand, 16 further files that touch restarts, deaths and the whole set passed, 220 of 220: `tests/sim/` death, whole-take, wait-switch, waited-things, waiting-loop, waiting-minutes, waiting-report, saved-game-waiting, judging-whole-take, team, gear-transfer, character-maps; `tests/view/` restart-waiting, run-header, end-window, waiting-card. The existing case in `tests/sim/death.test.mjs:502` holds the skills of the new map run, not the height the whole set is measured at.
   - The unchanged code is right: the probe `reports/review-whole-probe-restart.mjs` gives a holder's height of 15 and a working „Restart” with 15 berries after `progressLost`, and 17 and a refused „Restart” after a spent resurrection. It was run as `node ../probe.mjs` from the worktree of the head, standing one directory above it; its imports start with `./head/`.
   - Assertion that would close it: two ranks bought, a list „Zabierz” of 16 or more pieces with „Czekaj na komplet”, 15 pieces in the chest, a map run ended by a death that took everything; „Restart” starts a new map run with 15 pieces.

## Declined to judge

- `foundations/decisions.md:10096` (D-376): „its cap, which what the character wears on the back raises (D-64)” stays true but no longer names everything that raises the cap. Outside the task, which says D-376 stays.
- The screen Wiedza at 360 px: the eight prices of „Mocne plecy” take the right column, so its description wraps in about half the width (seen on the author's picture `wiedza-360.png`). Everything is readable and nothing leaves its frame. The cause is the existing shared layout (D-416), which the task does not change; the author named it too.

## Parts neither checked nor named

none. Checked part by part:

- D-64: 15 pieces for a new character, +1 for each rank, 8 ranks to 23, all items counted together, the raise by the item on „Plecy”: `strong-back.test.mjs` and `traits.test.mjs`. „The last ranks take clearly more practice than the first”, and a gathering and the badges with the item worn: named unchecked in *Verification*, each with a pair of examples.
- D-379, the row of „Mocne plecy” (effect and the eight prices): `strong-back.test.mjs`.
- D-495, the eight thresholds: `strong-back.test.mjs`, `skills.test.mjs`.
- D-496, level 5: `strong-back.test.mjs` (279 and 280 practice), `tiers.test.mjs`.
- D-200 and D-492 changed only in *Verification*. The parts taken off their lists of unchecked parts, a rank bought and a rank taken back at a character waiting for its whole set, are held by the case of `strong-back.test.mjs` at line 218, which I opened.

## Checks the product gives this review

From `guidelines/testing.md`:

- **Mutation run on the changed rules — run**, exit 0, 39 seconds, 131 mutants in 10 files, 22 test files found, 124 killed, 7 survived. Ranges: `character.ts:107-135`, `skills.ts:33-66`, `game.ts:209-217` and `457-484`, `revealing-events.ts:88-94`, `gathering.ts:104-115`, `furnace.ts:148-176`, `extraction.ts:66-73`, `waiting-loop.ts:16-37`, `loot.ts:36-38`, `program.ts:226`. Not covered: the changed call sites in `activity-start`, `branch-actions`, `judging`, `landing`, `loop`, `run`, `trip`, `waited-things` and the later lines of `extraction.ts` and `program.ts`, where the change only passes the map or the skills on; the tool makes almost no mutant of an argument. Survivors:
  - `game.ts:479`, two mutants: a real gap, Minor 1.
  - `skills.ts:48` (every skill dropped on a map that suppresses one): held by a test not given to the run. By hand, 2 of 120 tests failed in the suppression files. The function is moved, not changed.
  - `character.ts:113` (the optional access to `carries`): equivalent with today's data, since the hide carrier is the only item that fits „Plecy”.
  - `skills.ts:36` and `37` (a made-up name in the empty list): equivalent, since no skill bears that name.
  - `skills.ts:45` (the early return left out): equivalent in value; it only keeps the same object.
- **Source of the expected value at each assertion — run.** The numbers of the new cases are written out and follow D-64, D-379, D-495, D-496, D-200 and D-120; none is computed by the function under test. The changed older tests gained the new branch in their lists or `skills` in hand-made characters; no assertion was loosened.
- **Whether each assertion checks required behaviour, and at the smallest level that detects it — run.** Rules in `tests/sim/`, words of the tile and of Wiedza in `tests/view/`; no remark.
- **Return conditions of the deliberate exclusions — run.** The change meets none of them: no font, server, deployment, drawing or real-browser behaviour is touched.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; commit of `.the-way` against the gitlink | the given head; equal |
| `python -B .the-way/elements/common/foundation_check.py`, reviewed worktree | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py`, reviewed worktree | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py 3d32afc5d b9c62cf1a` | exit 0; 61 files, +424 lines. `game.ts` 959 to 967, `run.ts` 889 to 897, `skills.ts` 356 to 392, `understanding.ts` 1096 to 1063, `data/skills.ts` 784 to 799 |
| `npm test -- tests/quality/test_function_and_file_size.py`, head | exit 0, 2 tests; no function or file over a threshold, so no run on the base |
| `npm ci` and `npm run build`, base and head | exit 0 both |
| `node --test --test-concurrency=2` on the touched test files and neighbours, head | exit 0, 873 of 873 |
| `node balance/cli.mjs sweep --seeds 1-200 --chest stick=12,berry=12`, base against head, `cmp` | the same bytes for all 7 pairs: forest with forestDecent and with forestBest, forestDeep with forestDeepBest, slope with slopeStoneKeeper, deadZone with deadZoneClubAndBandages, slopeGully with slopeGullyOre, slopeForge with slopeForgeArms. So a character without the branch plays the same map run from the same seed, and the instrument gives the same results |
| Probe of „Restart” and of Martwa strefa, which suppresses other skills | as required: heights 15 and 17 as under Minor 1, 17 on Martwa strefa |
| `npm run typecheck`, head | exit 0 |
| `eslint` and `prettier --check` on the changed `.ts`, `.tsx`, `.mjs` files, head | exit 0 both |
| Added lines of the diff read for private paths; both commit messages | none; as the rules ask |
| The author's four pictures of the walk, opened | agree with the report: 23 places, eight dots, „Kup” off; 18 to 19 places at 360 px; nine tiles on Wiedza, words declined |

**Not run:** the full `npm test`, by the handoff; CI runs it on the request. No walk of my own in a browser: the author's walk covers what the player sees, and each case left out has a reason and a test.

**Structure of the code:** the moved helpers keep their users, no code is left without one, no code is repeated, the names stay true, and the comments keep the product's rule. The helpers moved to avoid an import cycle and not because of a threshold, so WAY-365 was not due. The growth is small and below the thresholds.

**Saved game's version:** left at 44, rightly. The shape is unchanged, and the points are computed from practice at each read, so an older save gets them without the reader (D-206); `strong-back.test.mjs` holds the load.

**Checks over 15 minutes:** none.

## Reaches beyond the dispatch

- The author's four pictures, from the public repository of screenshots named in the author's report: to judge the walk.

## Working copies

All under `.runs/review-whole/`: the worktrees `base` (3d32afc5d) and `head` (b9c62cf1a), scripts, logs, sweep results and pictures. Both worktrees were removed with `git worktree remove --force` and `git worktree prune`, and then the directory. Kept in `reports/`: `review-whole-probe-restart.mjs`.

## Unread material

Decisions of the index read whole: 20 (D-64, D-120, D-179, D-187, D-188, D-191, D-192, D-193, D-199, D-200, D-206, D-376, D-379, D-386, D-463, D-492, D-493, D-495, D-496, D-770; for D-379, D-495 and D-496 the *Rationale* and *Rejected* as the diff shows them). The index of the chosen sections and parts gives 87 decisions with their binding sentences, which I read, and 512 by heading alone. No decision that bears on the change stayed unread. Guideline files not read whole among those that apply: none. The part map: the entries of the touched parts, their longest cells cut.

## Searches not found or unclear

- Searched all tracked files for other places that state what changed (carrying capacity, 15 pieces, the names of the branch, the list of thresholds, lists of branches): besides D-376 above, none left stale.
- Unclear: the author's one run of 514 test files that ended with exit 1, no summary and no failing test named. The same command then passed, and my 873 tests passed; with no test named there is nothing to record as a flaky test (D-432). The run in CI is the next evidence.
