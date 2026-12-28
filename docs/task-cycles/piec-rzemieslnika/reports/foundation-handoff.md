# Handoff: the foundation entries of the plan

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base 3bbc8265d9d5258a03802b65c5f3908a800a4578
- Stage: the agent of the plan's *Foundation entries* (no row of a variants table). Read whole `.the-way/task-cycle/skill/foundation_step.md`, and the `SKILL.md` of an element it gives when you write an entry of that element. Write the 33 entries of the plan's *Foundation entries* table and nothing else: no product code, no test.
- Plan: `docs/task-cycles/piec-rzemieslnika/plan.md` - the *Foundation entries* table, the *Choices* and the slices whose numbers an entry states. Entries are written with the plan's starting numbers.
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`
- Decisions to read: those of the table, those of the task's *Decisions in play*, by "Reading the foundation"; the log is large, so use `decision_index.py` and read ranges.
- Settlements 3, 4 and 5 of the task rest on answers of the day's adviser that the human has not confirmed; say so in your report.
- A parallel cycle (task/nieobecnosc-razem) also adds decisions; take the free numbers of this branch, a later merge renumbers.
- Commit your entries by path on this branch.
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/foundation-report.md`; it is the input of the cycle's scripts. It gives each entry its row of the plan and names every place outside your entries' files that still states what an entry altered, under **Other places that state what changed**.
- Your directory for working copies: `.runs/foundation/`
- `cycle.md` and the other files of the record directory (except those named here) are not yours to read.

## Answers of step 4

- Trust boundary: yes (saved game state; new picture files). Irreversible operation: no. No spec.

## Working copies (copied word for word)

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
