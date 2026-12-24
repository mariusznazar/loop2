# Handoff — the agent of the plan's *Foundation entries*

You are the agent that writes the foundation entries of one task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root): `the task worktree`, branch `task/zaklinanie`, head `6f6a61a55630a9040c569eef856aa2a69e2d89d0`. Commit your work there, `git add` by path only (never `-A`, `.` or `-a`), commit messages in English in the form the history of the repository uses (`git log --oneline`). Do not push.
- Stage: the foundation step of the plan. Method: `.the-way/task-cycle/change/SKILL.md` as far as it bears on writing entries, and `.the-way/task-cycle/skill/foundation_step.md` — read it whole; it names the `SKILL.md` of each element, which you read when you write an entry of that element.
- What to write: the section *Foundation entries* of `.runs/task-cycles/zaklinanie/plan.md`, rows 1 to 9 and 11 to 30 with its introduction. Row 10 is NOT written in this step (it waits for task 11).
- Frozen task, the source of every meaning: `.runs/task-cycles/zaklinanie/task.md` — read it whole. Its sections *Settlements to record* and *Decisions in play* give the rows.
- New decisions take numbers from D-790, never above D-809.
- No code and no tests change in this step. The foundation check runs as `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`; quotations in tests stay broken until a later slice.
- Task 11 runs in parallel, merges first and changes many of the same decisions (D-58, D-71, D-120, D-121, D-144, D-147, D-290, D-306, D-379, D-380, D-450, D-495, D-496). Add a separate sentence for this task's matter and do not rewrite standing sentences, except where the plan's table says a count or a list changes inside a sentence.
- Row 29 rests on pages of game-icons.net; fetch them to confirm each title. A page you cannot fetch is reported, its title never guessed.
- Glossary, row 28: „zaklęcie” is the power put into a piece of an item; what the mage casts is „czar”.
- Report: `.runs/task-cycles/zaklinanie/reports/foundation-entries-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with the sections your method gives (**Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the line on working copies) and each entry's meaning sentence in English and in Polish, its mark and its row in the plan, as the foundation step gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/foundation-entries/`. Other files of the record directory are not yours to read.
- Before any test or build, at least 5 GB of memory must be free; never run `npm test` whole (the full gate runs in CI only); no browser is needed here.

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
