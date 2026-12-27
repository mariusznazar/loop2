PASS e18f5e01df65db56d144641edbffacb8e52958db

Review of the fix, range `eff7702e..e18f5e01` (commits ae8da2a8, e18f5e01).

## Findings of the findings file

- **I-1 — fixed.** The blocks of step 3 and of the close pair in the skill each set `main` themselves. Both blocks, cut out of the skill and run in a shell with `main` unset and `npm` replaced by a printer of its arguments, give paths under `.runs/pomiary/`.
- **I-2 — fixed.** `AGENTS.md:19` says "such a change", that is of how the game plays, and names the proof of a rebuild with its section. The skill's first paragraph of the short check limits both sentences to a change of how the game plays and points to "A rebuild of the simulation". Neither contradicts that section or `guidelines/coding-simulation-module.md` now.
- **M-1 — fixed.** "the newest file of `.runs/pomiary/full/` made before this task".
- **M-2 — fixed.** D-449 names D-488 in the binding sentence and in the violating example of the same bound.
- **M-3 — fixed.** `src/browser/sim/data/enchanting.ts` is named beside the `branches-*.ts` files.

None contested.

## New findings in the fix diff

- **Critical, Important:** none.
- **Minor, m-1:** D-449 now rests its second paragraph on D-488 too, while its *Relations* name only D-448 and D-438. The text itself links D-488, so no reader is misled.
- **Minor, m-2:** the skill's lines are wrapped unevenly at two edited places ("whose name gives its" and the line on `BRANCHES`). Look of the source only.

## Declined to judge

none

## Checks run

- `git rev-parse HEAD`: the head given.
- `cmp` of the two skill copies: identical.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill`: 3 tests, OK.
- The two command blocks with `main` unset, as under I-1.
- Places that state what the fix altered: the only other full command, in "Saved results", sets `main` in its block; the simulation guideline and D-438, D-448, D-980 agree with the new wording.

Not run: a measurement of every map and `--full` (forbidden by the handoff); the full gate (CI). No command ran longer than 15 minutes.

## Reach beyond the dispatch

none

## Working copies

none made

## Unread material

none

## Searches not found or unclear

none
