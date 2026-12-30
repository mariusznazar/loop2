# Handoff — the fix of the findings of the review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, head 54460ee1c. main is merged in.
- Method: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/fix.md`, the variant "the fix of a review's findings".
- Findings file: `docs/task-cycles/pierwsza-mapa-kucharza/reports/review-whole-findings.md` — one blocking (1) and Minor 2 to 14. Task: `docs/task-cycles/pierwsza-mapa-kucharza/task.md`; plan: `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; the review: `docs/task-cycles/pierwsza-mapa-kucharza/reports/review-whole-report.md`.
- Finding 1, the orchestrator's choice between the reviewer's two ways: (a). The code stays; a met cook now gets its first lantern in the game (D-541, merged from main after the task was written). Correct D-1098 and the *Rationale* of D-477 to that, and make the citations in the balance skill (both copies, equal) and the comments agree.
- Finding 2: correct the *Verification* fields so that each names only the unchecked part and drops the examples of a part a test holds, as `.the-way/elements/decisions/template.md` gives. Foundation entries are changed only by following `.the-way/elements/decisions/skill/SKILL.md` (read it whole). Check each entry against the tests; the reviewer's list may miss or overcount one.
- Finding 13: take the skip of a map measured by the cook alone into `balance/extraction-stock.mjs`, with a test.
- Finding 14: the two places need a verdict: walk the lower part of the send card on the phone layout, and the report after a long absence with such a loop, in the running game (`.claude/skills/loop2-play/SKILL.md`), headless, one browser, at least 6 GB free. A fault of the change you find there you report and repair; an older fault you only report.
- Tests first where a finding asks for a new case (10, 11, 13 and 5 among them), and show the case failing on the broken code.
- Run the tests of the files you touch, `foundation_check.py`, `check_instructions.py`, the size and guideline-table quality tests. The full gate runs on GitHub, not here.
- Commits by path; report `docs/task-cycles/pierwsza-mapa-kucharza/reports/fix-whole-report.md`, one line for each finding: fixed, or why not. Do not read `cycle.md`.
- Return: status, commits, a one-line check result, report path.

## Working copies

Your directory for working copies is `.runs/fix-whole/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
