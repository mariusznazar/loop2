# Handoff: reviewer of the whole change, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the review of the whole change, which you did not make. Change nothing in the worktree.

- Worktree: `the task's worktree` — work from its root.
- Method: `.the-way/task-cycle/review/SKILL.md` and, for the whole change, `.the-way/task-cycle/review/whole_change.md`.
- Range to review: `f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f..a7c0ecef45a01fb269c493d27c3b8ced162a03e2`. The pin of `.the-way` did not move.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e), read whole. Spec: none. Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. Check crafted input at that boundary.
- Operation that cannot be undone: none.
- You select your own foundation and guidelines, as your method gives.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/review-whole/`.
- `cycle.md` and the files of the record directory this handoff does not name are not yours to read.
- This computer is low on memory. Run focused checks one command at a time; never the whole suite (`npm test` with no file). The mutation tool, where your method asks it, only narrowed to changed files and one run at a time; say so where you leave it out.
- Dependencies are installed in the worktree.

## Orchestrator's answers and choices that bind the change

1. The task's *Decisions in play* were read at 71cb1f1c; tasks 10, 11, 12 and the maps of the mage have been merged since; the decisions are read as they stand after those merges.
2. The words of wear take the form {n}/{limit} with the unit „użyć” (D-467), in place of the example „24 z 30 użyć” of *To do* 9, which leaves the words to the cycle.
3. *To do* 15 drops: no hint of a tutorial stands in the product at the base.
4. The identifier of the item is `stoneHatchet`, changed from `hatchet` after the review of slice 3, since `hatchet` is the name of its icon (invariant content-identifiers).
5. D-469 and D-471, which the task does not list, change as entries the code makes true; D-23 records `narrows D-474` for the toporki in the pockets (task row 6, question 7 a).
6. D-311 stays unchanged, as the task gives it.
7. Slice 6 walked no running product for the raise of the saved game's version.

## The slices and their ranges

The base of the task is `f56b65ba`. A slice without a review of its own is yours to judge.

| Slice | Range | Review of its own | Reports |
|---|---|---|---|
| Foundation entries | f56b65ba..bc59f867 | no | foundation-report.md, foundation-report-2.md |
| 1 | bc59f867..35b1f2f8 | no | executor-1-report.md |
| 2 | 35b1f2f8..3ba383d4 | yes, PASS | review-2-report.md |
| 3 | 3ba383d4..8b2c490d | yes, FAIL then fix and PASS | review-3-report.md, fix-3-report.md, review-3-fix-report.md |
| 4 | 8b2c490d..1f0b52f8 | no | executor-4-report.md |
| 5 | 1f0b52f8..63f61170 | no | executor-5-report.md |
| 6 | 63f61170..29ba6cee | yes, PASS | review-6-report.md |
| 7 | 29ba6cee..85668c2e | no | executor-7-report.md |
| 8 | 85668c2e..ad48f5e4 | no | executor-8-report.md, executor-8-report-2.md |
| 9 | ad48f5e4..946cbfe0 | no | executor-9-report.md |
| 10 | 946cbfe0..3fb55267 | no | executor-10-report.md, executor-10-report-2.md |
| 11 | 3fb55267..a7c0ecef | no | executor-11-report.md, executor-11-report-2.md |
| 12 | no commit: a measurement, no number changed | no | executor-12-report.md |

All reports stand in `docs/task-cycles/pierwsze-narzedzie/reports/`. Read the reports of the slices without a review of their own, of the foundation entries, and the Minor and out-of-scope findings of review-2-report.md, review-3-report.md and review-6-report.md, with the two lines that review-6-report.md declined to judge. Slice 10 walked the running product for what slices 3, 7, 8 and 9 left unwalked: judge their walk requirements against its report.

## Mismatches the orchestrator's mechanical checks pass to you

- Slice 4 left D-379, D-144, D-145, D-479 and the glossary entry `gear` unread, relying on quotations in the tests and the data row.
- Slice 7 walked its reasons on the built simulation alone; slice 10 walked them in the browser.
- Slice 8 first changed `stryker.config.json` outside its *Change*, read its guidelines after its first commit, and made no walk; the file was then given to it.
- Slice 9 read none of the guidelines of its *Read*, nor D-293, D-363, D-374 and D-425, and made no walk; slice 10 walked its cases.
- Slice 10 changed `foundations/decisions.md` outside its *Change*, sent back to update the *Verification* of D-340 and D-467. Its second report names ten other entries whose *Verification* still names a part of the hatchet as untested; the return step compares those.
- Slice 11 changed the two copies of the balance skill outside its *Change*, sent back for the count of reference programs; its second report names the sentence of that skill that pairs the count 30 with a time measured for 29.
- Slice 3 left `guidelines/styleguide-browser-view.md` unread, although it changed `src/browser/view/credits.ts`.

## Evidence you may use, not a grade

The report of slice 12 holds the tables of the measurement of every map and a probe (`executor-12-probe-hatchet.mjs`, `.out` beside it): no map run of that measurement holds a toporek, since the stone lies on Zbocze alone, Zbocze lays no fibre for the rope, and no best program of the maps before it gathers fibre.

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
