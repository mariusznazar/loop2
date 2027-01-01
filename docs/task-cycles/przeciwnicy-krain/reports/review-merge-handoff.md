# Handoff: review of the return step and of the merge of main, "przeciwnicy krain"

The person who requested this cycle delegated it; no human answers during the work.

- Worktree: the task's worktree (run every command from its root). Read-only: you change no tracked file.
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. No skill tool.
- Two things to review in one report:
  1. The return step: range 1930389db..d3edc4c9f, against the task (.runs/task-cycles/przeciwnicy-krain/task.md) and the entries of the change (reports/author-return-report.md; no entry was written or corrected by it, one test was added).
  2. The merge of the target branch: commits e3dab1961 (main at c194ad0fa: PRs 337 landscapes, 338 whole discovered world, 339 last cook maps, save version 53) and 713b1bea3 (main at 52232642d: PR 340, the journey goes on in the background). Question: do the two sides still hold together? Judge the conflict resolutions and the semantic meeting of main's changes with attacks on a journey (the author's report: reports/author-merge-report.md). Do not review main's own code.
- Foundation entries the merge brought that bear on the touched parts: D-1490, D-1491, D-1550 (speed and standing of a journey), D-1595, D-1193, D-1551; also D-830 (the clock in a fight). The earlier reviews passed the change itself; the change: 4cd1e2ac5..1930389db.
- Save version 55 is set by the requester; 54 belongs to a branch not yet on main.
- Trust boundary: YES — the saved game document; the merge touched saved-game.ts (version 53's carrying). Irreversible operation: no.
- Checks: CI run 53144628130 ran the whole gate on 713b1bea3 and passed. Rules of this computer, binding: never the whole suite, whole tests/sim or tests/view, nor the full gate locally; only test files that concern a finding; at least 5 GB free; 2 processes; bigger batches and tests/quality in the background through python .runs/heavy/heavy.py of the main checkout -- <command>; wait with a loop; no browser.
- Reports of yours: .runs/task-cycles/przeciwnicy-krain/reports/review-merge-report.md (write it as a file), first line PASS <sha> or FAIL <sha>, with the method's sections. Your directory for working copies: .runs/review-merge/ .

## Working copies (binding, word for word)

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
