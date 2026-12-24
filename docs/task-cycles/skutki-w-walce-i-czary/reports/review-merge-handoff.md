# Handoff — review of the merge of `main`

You review a reconciliation with the target branch in a task cycle of the-way, read-only, as an agent that did not make the change. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at 93374e0a, with `node_modules` installed. All Node tests run at the same time in the task's own worktree; leave that one alone.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- What is under review: the merge commit 93374e0a. Its first parent, bfff68db, is the task branch; the second, 72ebd332, is `main` with the pull request #244 (own drawings of the craftsman, the bear and the fox, and pictures of resources). Git reported no conflict. The task's own change is `git diff a433af13 bfff68db` (a433af13 holds another task's commits, which you do not review); what `main` brought is `git diff bfff68db 93374e0a`. Files both sides changed: `foundations/decisions.md`, `environment_facts.md`, `invariants.md`, `src/browser/view/credits.ts`, `tests/view/icons.test.mjs`, `tests/view/scene-picture.test.mjs`.
- The question: do the two sides still hold together, and which foundation entries that the merge brought in bear on the parts the task's change touches. Name them in the report.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-merge-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-merge/`.
- Memory: Node tests with at most 3 processes; run only focused test files; no full gate, no `progression`.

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
