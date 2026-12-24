# Handoff — reviewer of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. You review a change you did not make, read-only on tracked files.

- Worktree (your root for every command and every file): the task's worktree — branch task/zbieranie-kazdego-zasobu. Other worktrees are other people's work: read only. Pin of .the-way: 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad.
- Method: .the-way/task-cycle/review/SKILL.md, read whole; the review of the whole change. Do not call skills; read their files.
- Range: 6f6a61a55630a9040c569eef856aa2a69e2d89d0..54486d4fc68216cd4e9c96e31475118377394b13. One author made it, without spec or plan.
- Frozen task, read whole: .runs/task-cycles/zbieranie-kazdego-zasobu/task.md. Its answers Q1–Q4 and settlement rows were accepted by the day's advisor, not yet by the human; review against them as the task gives them.
- Author's report: .runs/task-cycles/zbieranie-kazdego-zasobu/reports/author-report.md.
- You select your own foundation and guidelines by the parts of the change.
- Trust boundary: yes — the part map names `src/browser/drawings/*.png` and `scripts/drawings.mjs`; the change removes the trial movement and its picture. Check crafted input at that boundary. Irreversible operation: none.
- Look at the appearance with your own judgment: the recording and screenshots linked in the author's report (public repository mariusznazar/screenshots); run the game only if your method needs it.
- Directory for your working copies: .runs/review-whole/
- Report: .runs/task-cycles/zbieranie-kazdego-zasobu/reports/review-whole-report.md (read by task-cycle/remarks_check.py, so write it as a file). Its first line is `PASS <sha>`, `FAIL <sha>` or `questions`, as the method gives.
- Other files of .runs/task-cycles/zbieranie-kazdego-zasobu/ are not yours to read.

## Working copies (word for word from the cycle's rules)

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

## The human's constraints for this computer (binding)

- Memory is nearly full. Before every test run and every build check that at least 5 GB is free (PowerShell: (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB).
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) go in the background through the shared queue: python the shared memory queue script of the computer -- <command...>. A single test file or the browser does not go through it.
- Tests in at most 2 processes (node --test --test-concurrency=2). Never the full gate (`npm test` without a path); CI on the request is the gate.
- One browser at a time, headless, only with at least 6 GB free. Close it when done; leave no server running.

No push, no commit, no request. Questions go back to the orchestrator by returning.
