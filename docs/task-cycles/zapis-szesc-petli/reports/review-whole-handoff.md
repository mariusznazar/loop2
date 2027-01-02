# Handoff — review of the whole change

Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Send questions to the orchestrator (return `questions`), never to a human.

- Worktree (your root; run every command from it): `the task's worktree`, branch `task/zapis-szesc-petli`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole.
- Range: `7978253b1..774fc2376` (the whole change; no slices, no spec, no plan; no earlier review).
- Frozen task: `.runs/task-cycles/zapis-szesc-petli/task.md` — read it whole.
- Author's report: `.runs/task-cycles/zapis-szesc-petli/reports/author-report.md`, with its probe inputs `reports/old-trial.mjs` and `reports/walk.mjs`. Its items "Choices" 2 and 3 are left for the review of the trust boundary.
- You select your own foundation and guidelines by the parts of the change.
- Your directory for working copies: `.runs/review-whole/`.
- Report: `.runs/task-cycles/zapis-szesc-petli/reports/review-whole-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, apart from those named here.

## Answers of the cycle's start

- Trust boundary: yes — network, `src/server/**`. The save route now unpacks a gzip body from the network; check crafted input at that boundary.
- Irreversible operation: none.
- Numbers of new decisions start at D-1700; two other cycles run beside this one and may change the same foundation files.

## Checks held back on this computer

- The whole set of tests (`npm test` with no file) and the whole directories `tests/sim` and `tests/view` are not run on this computer. CI runs the whole set at the pull request; the orchestrator opens it after the review and reads its result. Run only focused test files.
- Before every test run and build check that at least 5 GB of disk is free. Tests run in 2 processes. `tests/quality`, `npm ci` and larger batches always run in the background through the shared queue: `python <main checkout>/.runs/heavy/heavy.py -- <command>`. Wait by a loop that checks for the result, not by a fixed sleep.
- A browser only headless, one at a time, and only with at least 6 GB of memory free. Send nothing to any server other than a local game.
- The repository is public: no private paths in anything committed.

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
