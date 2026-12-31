# Handoff — reviewer of the whole change

You act under the delegation of the user who started the task cycle; your answers are never the human's approval. You made none of this change. You are read-only on the tracked tree.

- Worktree: the task's worktree (work from its root).
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`), the review of the whole change. Read it whole; a file it names only when its step comes.
- Range: 089ac980dfa8f15078fb590a7928995da9896a1a..2c3e5b097494a79c81e33198f699c186857fcf39 (branch task/podpowiedzi-grupy-funkcje; the target branch has not moved since the base).
- Frozen task: .runs/task-cycles/podpowiedzi-grupy-funkcje/task.md — read it whole. Its point 9 was corrected during the cycle (the words with „zapisz program” stand only over a copy that is to be saved). Plan: .../plan.md. No spec.
- Two questions at start: no trust boundary, no irreversible operation.
- Slices, none with a review of its own, so you judge each (ranges): Foundation entries 089ac980d..c32fb13eb (reports/foundation-report.md) · 1 c32fb13eb..8d0a2164e · 2 8d0a2164e..b1b6caf62 · 3 b1b6caf62..6d8143e9e · 4 6d8143e9e..b27ea41c5 · 5 b27ea41c5..6a4c2a337 · 6 6a4c2a337..801f7692e and the repair c669047e9..2c3e5b097 · 7 801f7692e..46554b638 · 8 46554b638..c669047e9. Their reports: reports/slice-<n>-report.md for n from 1 to 8. Name for each blocking finding the slice it comes from, or none.
- What the mechanical checks passed on to you: slice 3 changed tutorial-reach.ts and tutorial-step.test.mjs beyond its *Change*, and left the styleguide unread from line 1119; slice 5 wrote logs outside its directory under .runs; slice 6's Edit calls once wrote hints.ts into the main checkout (restored there; the committed change is complete), and its first foundation check ran while its new test was untracked; slice 7 changed tutorial-tracker.ts beyond its *Change*; slice 8 changed tutorial-moments.ts beyond its *Change*; an observation of slice 1: the dimming of a later step also lies over an open sheet.
- What stayed unchecked in the walks: no screen shows a step of a later moment with a real bottom sheet (stand-in element only; acceptance criterion 2 is held by jsdom tests); the moment ending under an open sheet (jsdom only); the window's room scroll in a real browser (jsdom only).
- Choices of the orchestrator and answers that bind: (a) point 9's words with „zapisz program” only over the copy; (b) the group header on the phone is three lines always, about 22 px taller; (c) the last sentence of point 9, „Odtąd poprawisz je w jednym miejscu”, stays though a variable's value is set at each use; (d) a step waits at a sheet only where closing the sheet would give its frame a place; (e) the *Context* items from PR 309, 312 and 315 are work of this task. (a) to (c) were answered by the day advisor session for the author, unconfirmed by the author.
- The run of all the tests in CI on the head 2c3e5b097: https://github.com/mariusznazar/loop2/actions/runs/52868568110 — its result is given in the message that dispatches you; repeat no test it gave on the same commit.
- Report: .runs/task-cycles/podpowiedzi-grupy-funkcje/reports/review-whole-report.md — it is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file. Its first line is PASS <sha> or FAIL <sha>.
- Working directory for your copies: .runs/review-whole/
- Do not read cycle.md or the handoffs of the record directory.

## Limits of this computer (word for word from the user who started the cycle, translated)

Another session (a different task) runs beside this one. Before every test run and build check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result with a loop or the harness's wait, never a fixed sleep. tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the author's machine> -- <command>`. Break code on purpose only with the test that must catch it. Never run the full gate locally; CI on the request is the gate. One browser at a time, at least 6 GB free, headless. The dependencies of the worktree are installed (npm ci).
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
