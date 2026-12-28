Handoff: the planner of the task „praca w obozie" (stage: plan, method `plan-task`).

Delegation: the orchestrator of the task cycle, for the user. No open design choice; no spec.

- Worktree (work from its root): the task's worktree
- Your method, read it whole: .the-way/task-cycle/plan/SKILL.md
- Frozen task, read it whole: .runs/task-cycles/praca-w-obozie/task.md
- Task branch task/praca-w-obozie, base 0fb06f6e. The pin of the-way is not moved; no checks are carried by a move.
- Plan: .runs/task-cycles/praca-w-obozie/plan.md; size report: .runs/task-cycles/praca-w-obozie/plan-size.md
- Your report: .runs/task-cycles/praca-w-obozie/reports/planner-report.md (the input of the cycle's scripts)
- Your directory for working copies: .runs/planner/
- You do not read cycle.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes — src/browser/sim/saved-game.ts (the save document read from the server). Mark the slices that change what it takes in.
- Operation that cannot be undone: no.

## The time probe (To do 1, done)
Read .runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md whole. Verdict: fits in 5 s with the recommended form (minute by minute in the team's order over a working copy; a standing character picks again only after a change of what its pick reads). Its "What an implementer must not do" binds the plan. No slice asks the human about the limit unless a measurement on the finished code exceeds 5 s; then the cycle stops and asks, and nobody raises the limit.

## Answers that bind (the day's advisor for the human, not confirmed by the human)
1. Acceptance "all in the camp" is measured in both cases, supplies topped up and a real chest; loops on Skraj lasu; the request gives both, and for the real chest the naive and the guarded time.
2. Several characters lighting at once: the losers spend no sticks, no flint use, no energy (held by a test), their time is no stop, the report says nothing of it.
3. A lighting rule that holds while the fire already burns: the next rule is checked; no stop.
4. A test compares the guarded form with the naive minute-by-minute form, on several seeds and mixed teams (in camp, in loops, standing): chest, fire, characters, practice and report identical. A change after which the rules are read again is everything a condition or action reads: the chest (also changed by a loop in the same minute), "leave at least N", satiety, nature energy, and for the fire its lighting, going out and the crossing of the threshold of „Czas palenia ogniska".
The order of stop reasons of "To do" 5 decides where two hold (hunger before "leave at least N").

## Added to the task by the human
Also a test from a remark in the description of PR 282: src/browser/sim/carried-save.ts line 647 — an opened map that is no text must mark the list unreadable (today the mutant `read = true` survives).

## Running beside
The kiln task (branch task/piec-rzemieslnika, another session) changes types.ts, saved-game.ts with SAVED_GAME_VERSION (35 on the base) and foundations/decisions.md, probably program.ts, understanding.ts, data/actions.ts, data/conditions.ts, view/rule-picks.ts and their tests. It likely merges first; the orchestrator then merges main and renumbers. Plan on 36 and the next free decision numbers, and keep the edits of the shared files as small as the task allows.

## Foundation and guidelines (read by identifier from foundations/; "Reading the foundation" for what you read whole)
- Decisions of the task: D-22, D-63, D-68, D-69, D-193, D-206, D-207, D-239, D-240, D-242, D-246, D-447, D-503, D-560, D-562; further, of the parts touched: D-23, D-71, D-145, D-170, D-187, D-190, D-247, D-248, D-250, D-380, D-387, D-409, D-502, D-991, D-992
- Invariants: simulation-randomness, catch-up-state, catch-up-minutes, catch-up-death-moment, save-version, saved-game-reader, copy-save, program-closed-lists, loop-practice-payment, loop-run-knowledge, browser-view-token-values
- Part map: foundations/part_map.md (simulation, browser-view, balance-tools)
- Guidelines: guidelines/coding.md, coding-simulation-module.md, coding-saved-game.md, coding-content-data.md, coding-browser-module.md, testing.md, styleguide-browser-view.md; src/browser/AGENTS.md

In the plan: the foundation entries of the task's *Decisions in play* and *Settlements to record*; each slice's Model (your class of the orchestrator is Sonnet; "cheaper" is below it, "same" is Sonnet, "strongest" is Opus — give a class other than cheaper its reason) and Risk; no run of the full gate in any slice's Checks.

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Return to me only the short form of your method and the report path.
