# Handoff — review of the whole change

You are the reviewer of the whole change of one task cycle of the-way, on the planned route; you made none of it. The person
who requested the cycle delegated intermediate choices to the orchestrator; send questions back to it, never to a human.

- Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md (with .the-way/task-cycle/change/ where it names it) — read it whole. Read-only.
- Range: the task's own changes are `git diff 1e83181b a433af13` — 1e83181b is the commit of main last merged into the branch,
  a433af13 the head. The task's base is f4565ab3; the branch holds three merges of main (other tasks, reviewed in their own
  requests). The conflicts resolved in those merges are part of your review: the last two are commits 573988d4 and e7940623,
  the first 763d68d0. Changed files with line counts: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-whole-files.txt. Read the full diff of the range.
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md — read whole. Spec: none. Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md.
- Select your own foundation entries and guidelines by the parts of the change.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-whole-report.md (write it as a file). Executor reports: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-<n>-report.md.
  Read the report of every slice the table below gives no review of its own, of slice 38 (a walk, pictures in
  reports/executor-38-shots/; slice 39 came after it and was not walked), and docs/task-cycles/wytwarzanie-rzemieslnika/reports/foundation-report.md (slice 1 had no
  review). Name for each blocking finding the slice it comes from, or that it comes from none.
- Findings of the slice reviews, Minor and out of scope, stand in docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-slice-*-report.md and
  review-fix-slice-*-report.md: read them.
- The pin `.the-way` did not move.
- Trust boundary: src/browser/sim/saved-game.ts and the carried-*.ts readers, src/browser/sim/program-check.ts, assets/icons/**,
  /package-lock.json — check crafted input there. Irreversible operation: none.
- cycle.md is not yours to read.
- Dependencies are installed (`npm ci` done). Build before tests with `npm run build`.

## Binding limits while you work

A full balance measurement runs beside you in another working copy (.runs/worktrees/measure — do not touch it). Do not open a
browser, do not run the full test set, do not run any balance measurement. Run single test files, one run at a time,
`node --test --test-concurrency=3`, only with at least 6 GB of memory free. The mutation run (StrykerJS) does not start with the
project's settings; choose its tests by hand if you use it. Do not run the full gate.

## Slices

| Slice | Range | Risk | Review |
|---|---|---|---|
| 1 | f4565ab3..4aa41316 | none | judged by the whole-change review |
| 2 | 4aa41316..01513a3b | none | judged by the whole-change review |
| 3 | 01513a3b..79c2296f | none | judged by the whole-change review |
| 4 | 98144501..704eff83 | trust boundary (package-lock.json) | PASS 704eff83, 1 Minor (reports/review-slice-4-report.md), 0 out of scope |
| 5 | 704eff83..22e23049 | none | judged by the whole-change review |
| 6 | 22e23049..5680b99d | trust boundary (saved-game.ts) | FAIL f62c0911 (I1, I2), 2 Minor; fix 5680b99d; review of the fix PASS 5680b99d (reports/review-slice-6-report.md, reports/review-fix-slice-6-report.md) |
| 7 | 5680b99d..f3cb75b3 | none | judged by the whole-change review |
| 8 | f3cb75b3..c1a1839e | none | no review of its own |
| 9 | 8ab377ca..8d97c421 | none | no review of its own |
| 10 | 8d97c421..a11d7c04 | none | no review of its own |
| 11 | a11d7c04..450866cd | none | no review of its own |
| 12 | 450866cd..b799f2e3 | trust boundary (carried-team.ts, carried-save.ts) | FAIL 30a0f98d (I1 version 26 field check), 3 Minor; fix b799f2e3; review of the fix PASS b799f2e3 (reports/review-slice-12-report.md, reports/review-fix-slice-12-report.md) |
| 13 | 763d68d0..99e71043 | trust boundary (carried-save.ts) | FAIL 8ac0ef0a (archetype ids and words outside sim/data), 1 Minor; fix 99e71043; review of the fix PASS 99e71043, 1 Minor (reports/review-slice-13-report.md, reports/review-fix-slice-13-report.md) |
| 14 | 99e71043..da904cb1 | none | no review of its own |
| 15 | da904cb1..faf211a1 | none | no review of its own |
| 16 | faf211a1..5cf3fbc6 | none | no review of its own |
| 17 | 5cf3fbc6..270030d3 | none | no review of its own |
| 18 | 270030d3..563bf931 | none | no review of its own |
| 19 | 563bf931..192abf2c | none | no review of its own |
| 20 | 2116c91c..cac5e6a9 | none | no review of its own |
| 21 | 192abf2c..2116c91c | trust boundary (saved-game.ts) | PASS 2116c91c, 0 findings (reports/review-slice-21-report.md) |
| 22 | dba8ff75..9ce1322c | none | no review of its own |
| 23 | 9ce1322c..5ce5e0a5 | none | no review of its own |
| 24 | 5ce5e0a5..cc4b3ec4 | none | no review of its own |
| 25 | cc4b3ec4..a8eddb77 | trust boundary (program-check.ts) | PASS a8eddb77, 3 Minor (reports/review-slice-25-report.md); Zasil by flint is slice 30 |
| 26 | a8eddb77..422f80d4 | trust boundary (program-check.ts) | FAIL 422f80d4 (quotation), 2 Minor; fix b09e7636; review of the fix PASS b09e7636, 1 Minor (reports/review-slice-26-report.md, reports/review-fix-slice-26-report.md) |
| 27 | cac5e6a9..bee8b376 | trust boundary (program-check.ts) | PASS bee8b376, 1 Minor (reports/review-slice-27-report.md); made in its own worktree beside slice 28 |
| 28 | d292e8be..e64c21a2 | none | no review of its own |
| 29 | d96dcd49..cc0f74ec | trust boundary (saved-game.ts) | PASS cc0f74ec, 1 Minor (flintRandom range check held by no test); reports/review-slice-29-report.md; made in its own worktree beside slice 30 |
| 30 | cc0f74ec..1afddb1d | none | no review of its own |
| 31 | 1afddb1d..c7582269 | none | no review of its own |
| 32 | bf4a94ca..dbe2f7e2 | trust boundary (assets/icons) | PASS dbe2f7e2, 0 findings (reports/review-slice-32-report.md); made in its own worktree beside slice 33 |
| 33 | dbe2f7e2..17710f51 | none | no review of its own |
| 34 | 17710f51..5f1aa82b | none | no review of its own |
| 35 | 5f1aa82b..552d99e5 | none | no review of its own |
| 36 | 552d99e5..88ab3e0d | none | no review of its own |
| 37 | 88ab3e0d..1d4d68a4 | none | no review of its own |
| 38 | e7940623..e7940623 | none | no review of its own |
| 39 | e7940623..a433af13 | none | no review of its own |
| 41 | a8eddb77..fba971fc | none | no review of its own |
| 42 | 1afddb1d..97e4955c | none | no review of its own |

## Working copies (copied from the cycle)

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

