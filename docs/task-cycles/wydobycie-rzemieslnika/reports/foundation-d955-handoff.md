# Handoff: correct D-955 after the tuning of „Zbocze — żleb”

Work from the root of the worktree `the worktree's root` (branch `task/wydobycie-rzemieslnika`). Edit only files under it.

**Task.** The whetstone now holds **6** sharpenings, not 4: the tuning of the map (commit `97fc638e`) moved the number, as the task lets it, and the price trial (`0f0fc37b`) kept it. D-955 and every text that states the old number follow.

1. Change D-955 in `foundations/decisions.md` only by following the project skill `.claude/skills/the-way-record-decision/SKILL.md` (read the file): the number, the figures that follow from it (in *Verification* „19 sharpenings”, which is 4 and 15, becomes 21; in *Rationale* „almost five times as long” becomes 3.5 times — check both against the data and the text), and what the *Rationale* needs to say why 6, taken from `reports/executor-27-report.md` (with 4 or 5 the best stock of stones wins over one whetstone brought). Nothing beyond that.
2. The quotations of D-955 in `tests/sim/extraction-tools.test.mjs` (about line 61) and `tests/view/extraction-tree.test.mjs` (about line 108) change with it.
3. `reports/executor-28-report.md` names other places that still say 4 (`tests/sim/whetstone.test.mjs` lines 3 and 26, `tests/view/extraction-tree.test.mjs` 72-73): correct a comment or a sentence that states the number of a whetstone; a test that only makes a piece by hand with some number of uses may stay, and say which you left.

Read: `reports/executor-28-report.md`, the parts above; D-955; the files named.

Checks: `python -B .the-way/elements/common/foundation_check.py`; `npm test -- tests/sim/extraction-tools.test.mjs`, `tests/view/extraction-tree.test.mjs`, `tests/sim/whetstone.test.mjs`; prettier on the changed files. Test limit: with at least 10 GB free, 6 processes through `python .runs/heavy/heavy.py --free 10 -- …`, else 2.

Commit by explicit paths, message in English. Report to `reports/foundation-d955-report.md`: what changed, commits, checks. Return the commit id and the check results.
