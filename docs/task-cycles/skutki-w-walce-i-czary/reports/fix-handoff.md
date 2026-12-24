# Handoff — the fix of the Minor findings of the review of the whole change

You fix findings of a task cycle of the-way, with `make-change`. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`, branch `task/skutki-w-walce-i-czary` at 00fb6063, with `node_modules` installed. Commit on this branch, by path; push nothing.
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole and followed for the fix of a review's findings. An entry of the foundation you change, change through `.claude/skills/the-way-record-decision/SKILL.md` and the file it names, read as files.
- Findings file: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/fix-findings.md`. Fix each; where you hold one wrong, or nothing is to be changed, answer it with evidence.
- Frozen task, read what you need: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`. The review's report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-whole-report.md`.
- `src/browser/sim/saved-game.ts` is a trust boundary (`guidelines/coding-saved-game.md`): the strict load must admit every record the game itself writes (D-386), and reads no game data (D-213).
- The *Verification* lines the report lists as out of date are not yours: the cycle's return step corrects them.
- Run focused test files of what you change, one at a time; never the full gate or the full `progression`. Run `python -B .the-way/elements/common/foundation_check.py`. Node tests with at most 3 processes.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/fix-report.md`, written as a file.
- Your directory for working copies: `.runs/fix/`.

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
