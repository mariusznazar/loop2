# Handoff — the agent of the plan's Foundation entries, stage 2

You write foundation entries of a task cycle of the-way, and no code. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-wpisy`, a side worktree at 7cf6e1e4 (stage 1 of this task merged with part 31 of the task `wytwarzanie-rzemieslnika`); other agents change code at the same time, and the orchestrator brings your commits to the task branch.
- Your stage: read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it, and read the `SKILL.md` of an element, at the path that file gives, when you write an entry of that element.
- Frozen task, read what you need of it: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`. Plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md`, section "Foundation entries" alone.
- **Write only rows 4, 8 to 20 of the plan's table** (row 21 changes no words). Rows 22 to 24 belong to later stages.
- New entries: D-581 is row 13; an entry split off for the limit of 600 words takes D-582 and on (row 4 will need it: D-144 holds 587 binding words). No other numbers for new decisions.
- The counts of skills and branches in titles, sentences and *Verification* stay as they stand: row 24, stage 4, corrects them.
- The code these entries describe is made at the same time in this cycle. Run the foundation check with `--skip-test-citations`; a quotation in a test that no longer follows a sentence you changed is the slices' work — name each such test and the sentence in your report.
- Also: D-580 *Rationale* keeps the approved words; report, do not change it.
- The check reports `craftsman-first-maps` as cited by no test without that switch: it belongs to the other task, leave it.
- Current ranges of entries in `foundations/decisions.md` after the merge of part 31 of the other task (7cf6e1e4); where they differ from the plan's, these hold: D-213 702-791, D-425 914-931, D-206 4033-4101, D-548 4580-4594, D-416 5107-5130, D-438 6706-6725, D-140 7600-7675, D-143 7732-7755, D-144 7757-7826, D-147 7924-7982, D-150 8001-8019, D-580 8084-8108, D-177 8163-8211, D-195 8331-8343, D-199 8397-8465, D-379 8556-8606, D-479 8608-8630, D-493 8688-8703, D-495 8721-8737, D-496 8739-8752, D-497 8754-8770, D-498 8772-8785, D-120 8896-8937, D-121 8939-9052, D-128 9222-9278, D-487 9328-9343, D-249 10915-10941, D-290 11433-11466, D-309 11641-11680. The merge changed code and tests too, so find a named place by search, not by a line range.
- Commit by path.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/foundation2-report.md`, written as a file (an input of the cycle's scripts). For each entry: its row, identifier, meaning sentences and mark, the places outside your files that still state what you altered, **Unread material** and **Searches not found or unclear**. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/foundation2/`.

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
