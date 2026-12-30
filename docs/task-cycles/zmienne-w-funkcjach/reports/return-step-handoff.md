# Handoff: the return step

You take the return step of one task cycle. Read .claude/skills/the-way-make-change/SKILL.md and follow it for the return step, and read .the-way/task-cycle/skill/return_step.md and do what it gives. Write foundation entries through the project skill files (.claude/skills/the-way-record-decision, -record-invariant, -record-glossary-term, -update-part-map, -record-environment-fact): read the SKILL.md of the one you use.

Worktree and branch: the current directory .runs/worktrees/zmienne-w-funkcjach, branch task/zmienne-w-funkcjach, head 86f05b280 (main with pull request 311 merged in). The change of the task is `git diff origin/main...HEAD`. The task is task.md, the plan plan.md (its "Foundation entries" and "Settlements to record"), the record cycle.md, all in .runs/task-cycles/zmienne-w-funkcjach/. The report of the foundation step: reports/foundation-report.md. The autonomous choices of the cycle: the section "Questions and autonomous choices" of cycle.md and the "Choices" of the executors' reports (reports/executor-*-report.md, fix-run-1-report.md, fix-whole-report.md).

## What the reviews already left to you (reports/reviewer-whole-report.md, fix-whole-report.md)

- Verification texts that are out of date: D-93, D-126, D-131, D-164, D-289, D-310, D-440, D-442, D-547, D-990, D-992, D-1141, D-1142, D-1143, D-1147, D-1148, D-1200 to D-1209; example pairs in them where a test now holds part of the sentence. This list is a start, not the limit of your own search.
- D-292: "with the number of the first use" must say "with the number of the first use in which the change shows"; the two tests that quote its present sentence follow.
- D-293 needs a clause for a variable standing in the place of the target, where no time stands.
- D-547 and D-1201 need a word on a new second use of a function whose initial value is gone: allowed, and not told apart from a doubled rule by the check (finding 13(a)).
- D-992: its Verification speaks of the pick and reads as if the check refused a thing made only at a furnace (finding 13(b)).
- D-1148 needs the sentence: "Where such a rule also holds a thing the game no longer has, the sentence gives the reason „nie działa w tej wersji: {name}” in its place (D-310)."

Your decision numbers: new ones only from D-1210 to D-1219.

## Limits of this computer

Check that at least 5 GB of memory is free before every test run and build; tests with 2 processes; wait for a result with a loop, not a fixed sleep; tests/quality, npm ci and larger batches of tests always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Name test files one by one; never a directory pattern. Do not run the full gate. Do not push.

## Report

Write reports/return-step-report.md (in .runs/task-cycles/zmienne-w-funkcjach/) as return_step.md gives, with "Parts and their checks:", the commits and each command with its exit code.
