You are the reviewer of the whole change of one task cycle of the-way. You made none of it. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole, a file it names only when its step comes. Your variant is the review of the whole change. You are read-only on the product.
- Range to review: `a4ce2d949de5629a41ea07c4f17fba260478d573..9c5350609673dfc54c8cd67d78662b1ad99d9a37`. Read its full diff.
- Frozen task (read whole): `.runs/task-cycles/brakujace-warunki-regul/task.md`. No spec. Plan: `.runs/task-cycles/brakujace-warunki-regul/plan.md`.
- You select your own foundation and guidelines by the parts of the change, as your method gives; read `guidelines/testing.md` whole.
- Slices, their ranges and whether each had a review of its own (*Base*..*Head*):

| Slice | Base | Class | Risk | Head | Mechanical check | Own review |
|---|---|---|---|---|---|---|
| Foundation entries (plan Slices 2 and 3) | a4ce2d94 | same, one agent, sonnet (asked) | none | 142c371a | done with concerns; only foundations/decisions.md; 121 expected quotation errors | judged with Slice 1 |
| 1 | a4ce2d94 | same, sonnet (asked) | trust boundary | b16fb645 | clean, range non-empty, files equal Change, report complete | review-slice-1-report.md: PASS b16fb645, 5 Minor, none blocking; Minor and declined lines go to the review of the whole change |
| 4 | b16fb645 | same, sonnet (asked) | none | 0d6604ca | clean, range non-empty, files equal Change; test files read by passages only, bears on nothing since only quotations and titles changed | judged by the whole-change review |
| 5 | 0d6604ca | same, sonnet (asked) | none | c3b8c8ac | clean, files equal Change, report complete | judged by the whole-change review |
| 6 | c3b8c8ac | same, sonnet (asked) | none | 1dffb61d | clean, files equal Change, report complete | judged by the whole-change review |
| 7 | 1dffb61d | same, sonnet (asked) | none | c0276c41 | clean, files equal Change, report complete; data.test fails as the Goal announces; stale Verification of D-151, D-376, D-459 given to the added Slice 24; program-check and carried readers are Slices 8, 11, 12 | judged by the whole-change review |
| 8 | c0276c41 | same, sonnet (asked) | trust boundary | a7240d9f | clean; carried-programs.ts changed outside Change (needed), passed to the review | review-slice-8-report.md: PASS a7240d9f, 2 Minor, none blocking; Minor and declined lines go to the review of the whole change |
| 9 | a7240d9f | same, sonnet (asked) | none | f7f3a73d | clean; item-at-least-editor.test.mjs repaired outside Change; stale comments settled into Goals of Slices 10, 12, 13 and added Slices 24, 25 | judged by the whole-change review |
| 10 | f7f3a73d | same, sonnet (asked) | trust boundary | 73e3caa5 | clean, files equal Change; fulfillable given to Slice 12 | review-slice-10-report.md: PASS 73e3caa5, 0 Minor, 7 declined lines go to the review of the whole change |
| 11 | 73e3caa5 | same, sonnet (asked) | trust boundary | 1159e688 | clean, files equal Change; repeat and guideline place given to Slice 25 | review-slice-11-report.md: PASS 1159e688, 4 Minor, none blocking; go to the review of the whole change |
| 12 | 1159e688 | same, sonnet (asked) | none | c47d8372 | clean, files equal Change; rule-conditions.test fails as the Goal announces; D-305 Verification given to Slice 24 | judged by the whole-change review |
| 13 | c47d8372 | same, sonnet (asked) | none | 38cd2c00 | clean, files equal Change; failing tests fail on the base too; labels of the switch given to Slices 16, 18; D-306 Verification to Slice 24 | judged by the whole-change review |
| 14 | 38cd2c00 | same, sonnet (asked) | none | 4de3fd23 | clean; cli.test.mjs and carried-fields.test.mjs changed outside Change, passed to the whole review; three tests fail on the base too | judged by the whole-change review |
| 15 | 4de3fd23 | same, sonnet (asked) | none | 39c280d9 | clean, files equal Change | judged by the whole-change review |
| 16 | 39c280d9 | same, sonnet (asked) | none | 60611e55 | clean, files equal Change | judged by the whole-change review |
| 17 | 60611e55 | same, sonnet (asked) | none | adb67bab | clean, files equal Change; one test left failing for Slice 19 | judged by the whole-change review |
| 18 | adb67bab | same, sonnet (asked) | none | bd601ace | clean, files equal Change; executor read part of another report, no edit rests on it | judged by the whole-change review |
| 19 | bd601ace | same, sonnet (asked) | trust boundary | c9bf98bb | clean; five test files changed outside Change, needed | review-slice-19-report.md: PASS c9bf98bb, 2 Minor, none blocking; go to the review of the whole change |
| 20 | c9bf98bb | same, sonnet (asked) | none | a5a60fb6 | clean; failing tests also fail on the base (carried-versions, extraction-discovery left to Slices 22 and 21) | judged by the whole-change review |
| 21 | a5a60fb6 | same, sonnet (asked) | none | 50d7ca37 | clean, files equal Change; foundation check 0 errors | judged by the whole-change review |
| 22 | 50d7ca37 | same, sonnet (asked) | trust boundary | fd851157 | clean; product file unchanged | review-slice-22-report.md: PASS fd851157, 1 Minor, 1 out of scope; go to the review of the whole change |
| 23 | fd851157 | same, sonnet (asked) | none | d5eedde0 | clean; 59 reference programs byte-identical on seeds 1-500; pressure.test needed no change | judged by the whole-change review |
| 24 | d5eedde0 | same, sonnet (asked) | none | a9af897f | clean; only foundations/decisions.md; foundation check 0 errors | judged by the whole-change review |
| 25 | a9af897f | same, sonnet (asked) | trust boundary | 9c535060 | clean, files equal Change | review-slice-25-report.md: PASS 9c535060, 1 Minor; goes to the review of the whole change |

- Judge every slice that had no review of its own, and name for each blocking finding the slice it comes from, or that it comes from none.
- Reports of the executors of the slices with no review of their own, with any mismatch the mechanical check passed on in the table: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-4-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-5-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-6-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-7-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-9-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-12-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-13-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-14-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-15-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-16-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-17-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-18-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-20-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-21-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-23-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/executor-24-report.md`.
- Reports of the slice reviews, whose Minor and out-of-scope findings and *Declined to judge* lines you weigh: `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-1-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-10-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-11-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-19-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-22-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-25-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-8-report.md`. List in your report each of their Minor findings that still stands on the head and belongs to the task.
- The walk of each change in the running game is in the executors' reports.
- The sentences of the mark „!” and the descriptions of the conditions: the task gives a pattern for some; the others the cycle chose (the descriptions from a mock-up the person saw; the resource sentence „Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.” as the day advisor gave it, unconfirmed by the person).
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`): check crafted input there. No operation that cannot be undone.
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/review-whole-report.md`, its first line `PASS <sha>` or `FAIL <sha>`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/review-whole/`.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

## Limits the person set for this session

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough.
- A browser: one at a time, at least 6 GB free, headless.

## Working copies

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
