# Handoff — fix of the red CI run (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, head eda8663edb6b0be227a0bbab6511a1325f972273 (the pushed head; its parent 57101415 holds the code). The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings", and `fix.md`; read both whole.
- Findings file: `reports/ci-findings.md` (in `.runs/task-cycles/sciany-drabiny/`): the four tests that failed in the CI run, with the log's words. The full log of the failed step is `.runs/orchestrator/ci-failed.log` (you may read it; search it by the test names).
- Fix each of the four: establish the cause by running the test in the worktree (`npm test -- tests/view/body-row.test.mjs`, `npm test -- tests/balance/overlay.test.mjs`) and bring the test to what the change made true, as the fix of earlier slices did (a made-up character with the empty gear of the data, `newGear()` of the simulation; a seed or moment found by a probe where the data of Las changed). No expectation is weakened and no product code changes; where you find a product fault, return `questions` with it. Name each test's cause in your report with its evidence.
- Because the CI run showed that earlier slices missed these four, search the tests of the repository for the same cause before you finish — a hand-made map run or character with no `gear` read by `backpackCap`, and a test that plays a map run of Las or Pustkowie by a fixed seed or moment — by reading and by running the files you find one by one (not whole directories, not `npm test` with no file), and fix those that fail the same way; name each file you looked at and what you did.
- Run the files you change, `npm run typecheck`, `python -B .the-way/elements/common/foundation_check.py`. Commit by path, no push, English messages in the style of the log. No run of the full gate. Put no file into the session's scratch directory or the system's temporary directory.
- Your directory for working copies: `.runs/fix-ci/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/fix-ci-report.md`; the report file is the input of the cycle's scripts, so write it as a file. It holds each of the four tests as fixed — how, with the check that shows it — or contested, your checks with command and exit code, **Own-work check**, **Other places that state what changed**, **Defects left uncorrected**, **Unread material**, **Searches not found or unclear**, working copies.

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
