# Handoff: the description of the request and the end of the record

You write, you publish nothing and you commit nothing. Current directory: .runs/worktrees/zmienne-w-funkcjach, branch task/zmienne-w-funkcjach, head 4002faf0b (origin/main merged: pull requests 311 and 312). The pin of the-way: d1746f451396b8a38e49c22eb75156fcd703d8ed.

## Do

1. Read .the-way/task-cycle/skill/request_template.md whole and step 13 of .the-way/task-cycle/skill/SKILL.md. Write .runs/task-cycles/zmienne-w-funkcjach/request.md by the template. The top part is in English plain words; the block repeats it in Polish (the language of the task), with full diacritics, plain words, no jargon; in the game and in Polish the word is „zmienna”.
2. Run request_check.py (with --task .runs/task-cycles/zmienne-w-funkcjach/task.md) and private_paths_check.py on it, until both exit 0.
3. Fill in cycle.md: Status, the lines of "Spec and execution route" that say "to come" (the plan has 16 slices; review rounds), Artifacts, Verification (with the row step 10 of SKILL.md gives for a CI final gate; the runs of checks you find in the reports, and the CI run 52757673047), Return step, Request handoff (description; URL stays "none yet"). Add nothing you cannot show from a file.

## Sources

The record directory .runs/task-cycles/zmienne-w-funkcjach/: cycle.md, task.md, plan.md, stages.md, mechanism_measures.md, reports/. Read for findings, choices and unrun checks: reports/reviewer-whole-report.md (both sections), fix-whole-report.md, return-step-report.md (with its Return), reviewer-return-report.md (both sections), reviewer-{2,3,4,5,16}-report.md, foundation-report.md, fix-run-1-report.md, and in every executor report the parts on unchecked walks, choices, problems, unread material and screenshots. The diff is `git diff origin/main...HEAD`.

## Facts of the orchestrator that no report may hold

- review_reminder.py origin/main: tag foundation-review/2026-11-13, merges 196, threshold 60, reminder: yes. Look in the backlog for an open line of the review as step 13 gives (the author's locations file outside the repository, key tasks under loop2; read only, change nothing there).
- The full gate was never run locally (the human ordered so at the start); CI on the request is the final gate. Run 52757673047 on f5478deab was red in two test files, fixed in f15927763, and no full run came after.
- The merge of pull request 312 got no review of its own: only foundations/decisions.md changed on both sides, merged with no conflict; build, foundation and instruction checks exit 0.
- The values of the two colour roles --variable-field and --variable-place are the agent's choice; the second was read from a mockup, which the styleguide's rule on sources does not allow: say both at the merge.
- The task's Context asks to check whether the planned tutorial hint of another task ("choose „Zrób z tego funkcję”, then put it into that program") still leads well: a choice of variables now stands between the two steps. Nothing of this change touches that hint; tell the human.
- To do 11 read narrower: a changed value that no rule of the function reads resets and erases nothing (the reviewer of the return step ran it: the player loses nothing, the change is kept by a save from the map run). The human confirms it at the merge.
- Directories of earlier tasks kept and their reasons: in cycle.md, "Request handoff".
- Screenshots: only links the reports give to the public screenshots repository; open each before you use it, and use only one that shows the head's behaviour.

## Report

Return in a few lines: the checks with their exit codes, and the items of "For you to decide" by number with one line each, in Polish.
