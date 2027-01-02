# Report — planner

- **Status:** done with concerns
- **Plan:** .runs/task-cycles/balans-projektu-6/plan.md
- **Size report:** .runs/task-cycles/balans-projektu-6/plan-size.md — all five slices fit; slice 3 fits by ranges of `tests/sim/reference-programs.mjs`
- **Commits:** none

## Checks

- `slice_size.py` on the final plan: every slice fits.
- Joins: 1+2 barred (a move before its addition); 2+3 barred (the first quick measurement stands between); 3+4 too large (more than 10 files to change); 4+5 barred (the merge of `main` and the final measurements stand between).
- The four groups of the full measurement hold the 53 maps of the base, each once, in the order of the data. Checked by a script on the source of the data.
- No test, build or measurement was run.

## Questions

None block the plan.

## Concerns

1. **`balance/progression.mjs` stands 3 lines under the threshold of 800.** It holds 797 lines of code, by my own count without comments and blank lines, not by the ESLint run. So the plan begins with a move. `balance/cli.mjs` has 779 and gets an estimated 12.
2. **The instrument cannot give „pemikan” to a mage or a craftsman.** It brings meat into a stock only for a candidate measured with the cook (D-1352; `winsCarcass` in `balance/craftwork.mjs`; `tests/balance/meat-stock.test.mjs`, the test that a candidate measured with the mage gives no meat). Trial programs measured with `progression` would play without their dish. The plan gives them the dish and replays the printed starts on this computer. The trial branch therefore stays local and needs no run on GitHub.
3. **The search for the frequency of attacks.** A quick measurement takes about 40 minutes and two rounds are allowed, while the step is 0.001. The plan finds the number on this computer from starts that a temporary commit prints during the first quick measurement. That commit stays out of the task branch. Where the orchestrator reads the limit of two rounds as a limit on this search too, slice 3 has to change.
4. **„Las — wyręb” has far to fall**, from 92.4 % to under 57.4 %. An exception in D-448 is a real outcome there; consent to it is already given in the task.
5. **D-1350 limits the berries of „Zbocze — chata”**: the soup alone must not feed the residents. The task does not name this entry. The plan puts the limit into slice 3.
6. **Files of groups would overwrite each other.** The workflow names each result `progression-<commit>.txt`, so groups of one commit get a group number when copied. The plan puts this into the skill.
7. **The check of practice at the camp rests on a choice of mine**: the chest is filled up on both sides. The threshold of 2 has no measurement behind it, as the task says.
8. **Time.** The first proof run, on the base, can be ordered now. It plays every program on about half of the ladder; I estimate one to three hours, not measured.

## Where the day's advisor may be asked

- „Las — trzy niedźwiedzie” failing in any quick measurement.
- The backpack over its threshold, in slice 4.

Slices 3 and 4 go on without the answers; only the final measurements wait.

## Guidelines

- Missing or uncertain: none found. The styleguide was not read, since no file of `browser-view` changes, so its order-of-work example does not apply.

## Reaches beyond the handoff

- D-425 and `tests/quality/eslint-size-rules.mjs` — the threshold of a file.
- D-1350, D-1002 — limits on the hut's berries and the pace of time at the camp. Of other entries only the heading, the size and the lines found by a search were read, to name ranges for the slices: D-136, D-193, D-464, D-483, D-494, D-1007, D-1292, D-1352.
- `.the-way/task-cycle/skill/ordered_runs.md` — named by the handoff as the rule for ordered measurements.
- `.the-way/task-cycle/slice_size.py` — how it counts ranges.
- `balance/`: `counted-programs.mjs` and `progression.mjs` whole; parts of `cli.mjs`, `threads.mjs`, `fingerprint.mjs`, `lines.mjs`, `loop.mjs`, `engine.mjs`. Data of maps, archetypes, skills, dishes and the camp; `camp-minutes.ts`; the tests that name the maps to be changed.
- `.runs/pomiary/full/` of the main checkout: the second tables of `progression-03cca193.txt` and `progression-092ce3bf.txt`.
- `git fetch` of the remote, to see whether `main` had moved; it had not.

## Working copies

- `.runs/planner/` held one script that checked the groups; removed.
- One short script stood at first directly under `.runs/` of the worktree instead of `.runs/planner/`; removed. No worktree or clone was made.

**Unread material:** none of what the handoff names. Of `foundations/part_map.md` the three named parts were read, without the others.

**Searches not found or unclear:** no decision or invariant that names the frequency of attacks of the four older forest maps was found by their names; the choice of how to find it is the plan's.
