# Handoff — the agent of the plan's Foundation entries

You write the foundation entries of one task's plan, before any code. This is your stage; you take none of the variants of `make-change`'s table. Send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`, base `32172129f74e02aaf5609f231f519de7789fdb09`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md`; read the `SKILL.md` of an element (`.the-way/elements/<element>/skill/SKILL.md`) when you write an entry of it. You have no skill tool: a skill named by its name is read as a file.
- Frozen task, read whole: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md`
- Reviewed spec, read whole: `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`
- Plan: `.runs/task-cycles/zapisy-miedzy-wersjami/plan.md`, lines 1-68 (the table *Foundation entries* and how these entries are written). You write every row but the part-map row and the guidelines row, which slices write. Read further passages of the plan only where a row needs the meaning of a slice.
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/foundation-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/foundation/`
- Commit by path on the task branch; messages in English in the manner of the repository's history (`git log`). Do not push.
- You run no product test and no gate: Node tests are limited to one run at a time and this stage needs none. You do run `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, as the plan gives.
- The other files of the record directory are not yours to read.

## Answers already given

- Trust boundary: yes (the load of a saved game state, the reader, `src/server/**`). No operation that cannot be undone.
- The window „Zacznij od nowa” gets a new shared checkbox, as the plan's choice says, not the switch `ReactSwitch`.
- Q15 of the task was answered by the day advisor for the human during the cycle.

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
