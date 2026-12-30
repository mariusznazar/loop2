# Handoff — review of the whole change

User's delegation: the person who requested this cycle delegated intermediate choices to the orchestrator; never label an answer as that person's approval. Send your questions back to the orchestrator.

- Worktree (work from its root): the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md — the review of the whole change. You made none of it. Read-only.
- Range to review: 691d0f6f6..773dc485a on task/idz-z-kilkoma-rzeczami (one author, no plan, no spec, no pin move). The target branch has moved since the base (PR 316); review the range, not the merge.
- Frozen task (read whole): .runs/task-cycles/idz-z-kilkoma-rzeczami/task.md
- Author's report: .runs/task-cycles/idz-z-kilkoma-rzeczami/reports/author-report.md. Do not read other files of .runs/task-cycles/idz-z-kilkoma-rzeczami except those named here.
- Report path: .runs/task-cycles/idz-z-kilkoma-rzeczami/reports/review-whole-report.md. The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Your directory for working copies: .runs/review-whole/

Working copies (copied word for word):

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

## Answers of the start of the cycle
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried readers: the saved game comes from outside and now carries several things of „Idź”; check crafted input at that boundary.
- Irreversible operation: no.
- Save version: 47 is binding (46 belongs to a parallel task, not merged yet).
- New decisions have numbers from D-1230 to D-1239.

Select your own foundation and guidelines, by the parts of the change. Mockups (outside git): .runs/refine/idz-kilka/m1a-komputer.png, m1a-telefon.png.

## Rules of this computer (another session works beside you)
- Before every test run and build: at least 5 GB of memory free. Tests in 2 processes. Run test files by name, never a directory or a pattern.
- tests/quality, npm ci and larger batches of tests in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Wait on completion or in a loop, never with a fixed sleep.
- Break the code on trial only running just the test that is to catch it.
- Do not run the whole gate (npm test); CI on the request is the final gate.
- Browser: one at a time, only with at least 6 GB free, headless.
