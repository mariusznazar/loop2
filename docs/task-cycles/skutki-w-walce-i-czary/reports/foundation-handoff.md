# Handoff — the agent of the plan's Foundation entries, stage 1

You write foundation entries of a task cycle of the-way, and no code. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, a side worktree at the base `dba8ff75`; other agents change code in the task's worktree at the same time, and the orchestrator brings your commits there.
- Your stage: read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it, and read the `SKILL.md` of an element, at the path that file gives, when you write an entry of that element.
- Frozen task, read what you need of it (its *To do*, *Questions to settle*, *Decisions in play*, *Settlements to record*): `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`. Plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md`, section "Foundation entries" alone.
- **Write only rows 1, 2, 3, 5, 6 and 7 of the plan's table.** The other rows belong to later stages.
- A new decision takes D-580 for row 1; an entry split off for the limit of 600 words takes D-582 and on (D-581 is kept for row 13). No other numbers for new decisions.
- Row 7 (D-444, *Rationale* alone): a sentence of the game now writes the instrumental of an item's name (the paragraph of a fight names the weapon of a blow), so the words that say nobody writes it are no longer true.
- The code these entries describe is made at the same time in this cycle; an invariant or a check that needs it comes later. Run the foundation check with `--skip-test-citations`; a quotation in a test that no longer follows a sentence you changed is the slices' work — name such tests in your report.
- Commit by path.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/foundation-report.md`, written as a file (it is an input of the cycle's scripts). It gives, for each entry, its row, identifier, meaning sentences and mark, the places outside your files that still state what you altered, **Unread material** and **Searches not found or unclear**. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/foundation/`.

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
