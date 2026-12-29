# Handoff — review of the whole change (review-change)

The person who requested this cycle delegated intermediate choices to the orchestrator. You made none of this change. Read-only on tracked files.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, head ff1822fa3). Work from its root.
Method: .the-way/task-cycle/review/SKILL.md (read it and what it names).

Range: the task's base is 4a8e461b. origin/main (7c87b2e14) has been merged into the branch twice (6f7afe13 with PR 284; 5ad118c16 with PRs 285, 286), so the task's own change is `git diff origin/main...HEAD` (127 files, +5291/-550). Read that diff whole. No class of review but yours judged the two merges and the two renumberings (e0239fc0, f2703b852): judge them too (both sides hold, saved game version 38, numbers of main untouched).

Inputs, all under .runs/task-cycles/rzeczy-z-pieca/:
- task.md (the frozen task), plan.md (slices, choices, amendments), cycle.md (its Slices table gives each slice's base and head and whether it had a review of its own; its questions table gives the delegated decisions, Q1-Q11, which are settled scope).
- Slices without a review of their own: the foundation entries (reports/foundation-report.md), 1, 2, 4, 5, 6, 6b, 7, 8, 9, 10, 10b, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20: their reports reports/executor-<n>-report.md (those of slices with a walk describe it). Merge reports: reports/merge-report.md, reports/merge-2-report.md.
- Slice 3 had its own review: reports/review-slice-3-report.md (PASS, 6 Minor findings, not fixed: carry into your report those that still hold and are within the task).

Mismatches the mechanical checks passed on: files outside a slice's Change listed in cycle.md's Slices table; slice 9 pushed one screenshot to the screenshots repository (allowed: the human chose the drawings and allowed public screenshots); slice 19 ran other sweeps beside its short check for about a minute (result unaffected by its account); D-956 was rewritten and D-477 given a pointer by slice 20, marked "the cycle's".

Known and for the return step, not for you to report again unless wrong in a further way: stale Verification lines of D-953, D-24, D-1021, D-481, D-450; sentences of D-998, D-469, D-561, D-376, D-71, D-58; neighbouring entries in foundation-report.md.

Select your own foundation entries and guidelines. Name for each blocking finding the slice it comes from, or none. No full gate: CI on the request is the final gate (the human's instruction). Focused checks only; before any test or build check at least 5 GB free; larger test sets through `python .runs/heavy/heavy.py of the main checkout -- <command>`, 2 test processes, never --free 10; never tests/quality whole. Leave no queued or running command and a clean worktree.

Report: write .runs/task-cycles/rzeczy-z-pieca/reports/review-whole-report.md as review-change gives (first line PASS or FAIL). Trust boundary: yes (src/browser/sim/saved-game.ts, assets/icons/**); irreversible operation: no.
