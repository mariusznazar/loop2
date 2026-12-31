# Handoff: review of the whole change — porzadek-po-tuszach

The person who requested this cycle delegated intermediate choices to the orchestrator.

- Worktree (read-only for you; work only here): `the task's worktree`, branch `task/porzadek-po-tuszach`.
- Method: read `.the-way/task-cycle/review/SKILL.md` of the worktree whole. You review the whole change.
- Range: `152fb7732df93d658ff86a6d746de1bdba01a69f..24fa1dd894bf9f5889118bee6e8f73725702a9b1`. Read its full diff.
- Frozen task, read whole: `.runs/task-cycles/porzadek-po-tuszach/task.md`. No spec, no plan, no slices; one author made the change. No foundation entry is to be written.
- Author's report: `.runs/task-cycles/porzadek-po-tuszach/reports/author-report.md` (its sweep driver beside it, `author-sweep.mjs`).
- Trust boundary: no. Irreversible operation: no.
- Select your own foundation and guidelines by the parts of the change.
- Your directory for working copies: `.runs/review-whole/`.
- Report path: `.runs/task-cycles/porzadek-po-tuszach/reports/review-whole-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- The other files of `.runs/task-cycles/porzadek-po-tuszach/` are not yours to read, save the ones named here.

## Another session works beside you

A second cycle changes this repository in its own worktree; do not enter it. The files it changes are listed in `.runs/task-cycles/porzadek-po-tuszach/neighbour-files.txt`; the task forbids this change to touch them, save the import line of `src/browser/sim/waited-things.ts` and a new file's row in a guideline table.

## Running checks on this computer (binding)

- Run `tests/quality`, `npm ci`, mutation runs and any larger batch of tests in the background through the shared queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`; before any other test run or build check that at least 5 GB of memory are free.
- Tests in 2 processes at most. Wait with a loop that checks for the result, not one fixed sleep.
- Break code on purpose only together with the one test that is to catch it, and only in your own copy.
- The full gate (`npm test`) is held back from you: CI on the request runs it. So is a repeat of the author's `sweep` proof (about 14 minutes a side), unless a finding turns on it.
- No browser is needed; if you use one: one at a time, headless, at least 6 GB free.

## Working copies (word for word)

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

