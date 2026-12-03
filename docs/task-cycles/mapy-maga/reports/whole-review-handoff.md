# Handoff — reviewer of the whole change, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `31272157`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), the review of the whole change: read `whole_change.md` as it names and follow it; read it whole and a file it names only when the step that names it comes.
- The range you review: the task's base `0f1152a84ec842d7822184526f4aff871ba999fb` to HEAD `31272157`. Read-only: you change nothing tracked.
- The frozen task (read it whole): `.runs/task-cycles/mapy-maga/task.md`. The reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`. The plan, as amended by the orchestrator: `.runs/task-cycles/mapy-maga/plan.md` (slice 15 added after slice 8).
- You select your own foundation and guidelines, as your method gives.

## The slices, their ranges and whether each had a review of its own

All reports are in `.runs/task-cycles/mapy-maga/reports/`. Only slice 9 had a review of its own; judge every other slice.

| Slice | Range | Review of its own | Report |
|---|---|---|---|
| Foundation entries (part of slice 1's range) | `0f1152a8..888be596` | none | `foundation-report.md` |
| 1 | `888be596..3862efae` | none | `executor-1-report.md` |
| 2 | `3862efae..83781fd8` | none | `executor-2-report.md` |
| 3 | `83781fd8..440800ff` | none | `executor-3-report.md` |
| 4 | `440800ff..11053693` | none | `executor-4-report.md` |
| 5 | `11053693..970c2d53` | none | `executor-5-report.md` |
| 6 | `970c2d53..72b00af4` | none | `executor-6-report.md` |
| 7 | `72b00af4..7f110de1` | none | `executor-7-report.md` |
| 8 | `7f110de1..268dd646` | none | `executor-8-report.md` |
| 15 | `268dd646..a603d0b0` | none | `executor-15-report.md` |
| 9 | `a603d0b0..8b3ce975`, fix `8b3ce975..359aa790` | `slice-9-review-report.md`, `fix-slice-9-review-report.md` | `executor-9-report.md`, `fix-slice-9-report.md` |
| 10 | `359aa790..cd08d0af` | none | `executor-10-report.md` |
| 11 | `cd08d0af..91726531` | none | `executor-11-report.md` |
| 12 | `91726531..3b5f41ce` | none | `executor-12-report.md` |
| 13 | `3b5f41ce..44d1c60f` | none | `executor-13-report.md` |
| 14 | `44d1c60f..31272157` | none | `executor-14-report.md` |

## Mismatches the mechanical checks passed on to you

- Slice 5: `skillsOn` stands in `src/browser/sim/understanding.ts`, outside the slice's *Change*; `skills.ts` and `combat-spells.ts`, listed, are unchanged.
- Slice 6: the walk of the new reason was not made then (slice 7 walked it); its report gave the foundation check exit 0, but on its head the check reports an error in its new test file (`tests/sim/suppression-reasons.test.mjs`), fixed by slice 9.
- Slice 7: its report names a chosen greyed cell of the rule window that shows no chosen frame, and D-289 giving no order between „nie znasz jeszcze celu” and „wygaszone na tej mapie”.
- Slice 13: the figures of *Timing* in the skill were copied from the handoff; the report of slice 11 holds the measurement.
- Slice 14: `tests/sim/saved-game-suppression.test.mjs` changed outside the slice's *Change* (seeds, since the new numbers of the maps broke its preconditions); it moved free numbers of the two new maps under the stop condition of solvability and order.

## The findings of the slice review kept for you

From `slice-9-review-report.md`: M-1 (Minor: `guidelines/coding-saved-game.md` and the saved-game row of the trust-boundary table of `guidelines/testing.md` do not name the new refusals, the walk-end rule or the new test file) and M-2 (Minor, outside the task: practice of an action pair grown by two skills, one suppressed; no such data today).

## Answers and choices of the orchestrator that bind the change

- The row without the thing in a comparison leaves out the programs that hold the thing; on Martwa strefa a program with the club or the bandages holds it (spec decision 2).
- The instrument buys only branches that open an action; this task does not change that. A probe of `wastelandCleanFlame` with „Czysty płomień” goes to the request (slice 14's report).
- The new program of Martwa strefa takes stone alone (spec decision 5), and the rules it shares with `deadZoneNoFire` keep their order (*To do* 5: it differs from the programs without the thing by the thing alone).
- D-466 is read by its words: Pustkowie stands after Las — głębiej IV, before Zbocze; the foundation step widened the *Verification* of D-466 and D-327.
- The load of a saved game refuses on a suppressing map only what a suppressed skill alone gives and the simulation would carry on; the game's own states load (D-386).
- D-468's *Rejected* does not take the spec's ways: the decisions' template gives an entry the cycle writes `unknown` unless the human named the ways.
- The rule panel's prices and minutes on a suppressing map read the skills the map lets act (added to slice 7).
- The texts of the guidelines that follow the change (the saved game's table of refusals and checks, the card's „gasi:” lines in the styleguide) are left to the return step, as are the *Verification* fields of decisions the new tests now hold.
- The result of slice 14: on Martwa strefa the program with the club and the bandages does not solve more seeds than the best program without them. By *To do* 5 and Q6 no number of a map changes for that, and the request opens blocked with the question to the human. This is not a finding against the code unless the code measures wrongly.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (the load of a saved game); check crafted input at that boundary. `src/browser/sim/previous-programs.ts` and `src/browser/view/judging-cache.ts` are boundary files too, where the change touches them.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names (the task, the spec, the plan, the reports of the slices and what stands beside them).
- Your directory for working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/mapy-maga/reports/whole-review-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, its first line `PASS 31272157` or `FAIL 31272157`, each blocking finding with the slice it comes from or that it comes from none, with the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return the first line and the report's path. Finish or stop any background work of your own before you return.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`. A full run of the balance instrument's `progression` takes about 27 minutes and a run unfinished 30 minutes after it started is stopped.
