# Handoff: the fix of the review of the whole change

You are the agent of the fix in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`, head de129b92 as you start (the base of your fix range). Dependencies are installed; Ruff is `.runs/quality-venv/Scripts/ruff.exe`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "the fix of a review's findings".
- Findings: `reports/review-whole-findings.md` of the cycle's record (`.runs/task-cycles/warunki-i-laczniki-regul/reports/review-whole-findings.md`) — one blocking finding with a contradiction with the settlements, and 15 Minor findings within the task. Fix each; answer with evidence one you hold wrong. The reviewer's full report is `reports/review-whole-report.md`, which you may read.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. A foundation entry is written through its element's `SKILL.md` as `.the-way/task-cycle/skill/foundation_step.md` gives, which you read as a file; mark in your report each entry `the cycle's` with its meaning in English and in Polish, and the words the request shows.
- D-288 holds binding sentences near the limit of its words (WAY-05): the foundation check reports it.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- The pairs of examples "until a test holds ..." of the entries are the return step's, which follows; leave them.
- A finding about what a screen draws (the indent, the pick deep in brackets, a way to take a bracket off) is walked in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.
- Limits on checks (they hold back no walk): never run `npm test` without a file (the whole gate) nor the full `progression` measurement; one test file as `npm test -- <file>`. `foundation_check.py` reads only the files git tracks: run it after your commit.
- Accepted mockup, read-only, outside the worktree: `.runs/project-refinement/makieta-warunki-i-laczniki-regul/`.
- Your directory for working copies: `.runs/author-fix/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/author-fix-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file, with the sections `Own-work check`, `Unread material`, `Searches not found or unclear`, `Other places that state what changed` and `Defects left uncorrected`. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.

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
