# Handoff: reviewer of the whole change

Worktree (your root; read-only for the change): 
Method: .the-way/task-cycle/review/SKILL.md — read it whole. Your review: the whole change.
Range: the task's change is git diff origin/main...HEAD (merge base 62b15e56e, head 7b61a9a38575716ecf4e0428f45b9d208790d1fb). The cycle started at 822823192; origin/main with PR 335 (the journey screen) was merged in at f2575455c with no conflict — judge also that the two sides hold together, and read the foundation entries PR 335 brought in that bear on the parts the change touches.
Trust boundary: yes (src/browser/sim/saved-game.ts, carried-*.ts; assets/**): check crafted input at it. Irreversible operation: no.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md (read whole). Spec: none. Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md.
Foundation entries writer's report: docs/task-cycles/kolejne-mapy-kucharza/reports/foundation.md.
Slices (each merged by a merge commit named "merge: slice N ..."): slice 4 had its own review (docs/task-cycles/kolejne-mapy-kucharza/reports/review-4.md, PASS, no findings); every other slice had none and you judge it. Executor reports: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-N.md for N = 1-20.
Mismatches the mechanical check passed on: slice 7 changed src/browser/drawings/drawings-list.ts and, in fixes sent back to it, camp-lines.ts, fed-lines.ts, fed-row.test.mjs and the berry density of the wasteland (0.3 to 0.2, after the measurement); slice 9 changed tests/sim/action-targets.test.mjs; slice 15 took no carrier and two pemmicans where the plan named the carrier and three.
Known to the cycle, judge what they mean: Verification lines of D-387, D-1023, D-1027, D-1092, D-1097 and D-1351 that still say no test checks (the return step follows your review); no permanent test that a layout's clear place for those fed is counted per group (slice 3); the condition „Działanie potrawy” asks at most 240 minutes while pemikan works 480 (left as is, named in the request).
Measurements (GitHub, seeds 1-100): slopeHut 28 % (opener 84 %), wastelandWreck 30 % after two allowed tries (opener 28 %, so still not harder: the task allows that and the request says it).

Checks: the full tests run on GitHub at this head (run 53122689208); run no whole test directory or suite yourself. Focused test files only where a finding needs it; before that at least 5 GB free; packages are installed in this worktree. cycle.md is not yours to read.
Your directory for working copies: .runs/review-whole/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/review-whole.md (write the file). First line PASS <sha> or FAIL <sha>. For each blocking finding name the slice it comes from, or none.

## Working copies (copied from the cycle's rules)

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
