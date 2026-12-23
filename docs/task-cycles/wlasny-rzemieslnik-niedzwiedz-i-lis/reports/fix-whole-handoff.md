# Handoff: fix-whole, the fix of the findings of the review of the whole change

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval.

- Tree: `the task's worktree` (branch `task/wlasny-rzemieslnik-niedzwiedz-i-lis`, head ebc661ab). Nobody else writes
  to it while you do.
- Method: `.the-way/task-cycle/change/SKILL.md` and its file `fix.md` beside it, the fix of a
  review's findings. Read both whole.
- Findings: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/findings-whole.md`. The full report beside it:
  `reviewer-whole-report.md`. Frozen task `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md`, plan `plan.md`, style `style.md`.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/fix-whole-report.md`. Directory for your own scripts: `.runs/fix-whole/`.

## What holds

- Finding 1 (blocking): join the branch `task/wlasny-mag-i-wilk` at `a41535c3` with a merge commit
  (`git merge a41535c3`; no rebase, nothing rewritten, no push). It conflicts in `README.md`,
  `foundations/part_map.md` and `guidelines/testing.md`: keep what both sides say. That branch belongs to
  another session: never write in its worktree. After the merge both checks
  (`check_instructions.py`, `foundation_check.py`) end with no warning and no error. Then check
  whether a motion or a figure's data changed for craftsman, bear or fox (`src/browser/sim/data/`).
- Minor findings: fix each in a commit of its own or with its neighbours. Where a finding is wrong,
  or fixing it would mean redrawing the figures the human is about to choose between (finding 8), or
  it belongs to phase 2 (finding 2, where the merge does not settle it), leave it and say why with
  evidence. Finding 3 may be fixed now that task 4's file is joined, only if the change stays in that
  comment.
- Drawings are fixed under the same label. The drawing code of each figure is under
  `.runs/drawing-code/`; a craftsman is joined by `node scripts/craftsman-variants.mjs`. After a
  drawing fix, look at the changed frames enlarged, and check that no other variant's file changed.
- Node tests: run in the background, one run at a time, `--test-concurrency=3`:
  `tests/craftsman-variants.test.mjs`, `drawing-variants`, `mage-sprites`, `craftsman-sprites`.
  No full `npm test`. No browser is needed; if you open one, headless, one at a time, with 6 GB free.
- Commits: English, conventional with the emoji the repository uses, `git add` by path. Do not stage
  anything under `.runs/`.
