# Handoff: review of the whole change — task krotsze-testy-zapisu

You review a change you did not make, in a task cycle of the-way. The person who requested the
cycle delegated intermediate choices to the orchestrator.

- Worktree: `the task's worktree`, branch
  `task/krotsze-testy-zapisu`.
- Method: read `.the-way/task-cycle/review/SKILL.md` of the worktree whole.
- Range: `76717179d62f998354947cd0efbed518bc73316f..751a24f61514ac0a2e9fb9bf7c18760325bca236`.
- Frozen task, read it whole: `.runs/task-cycles/krotsze-testy-zapisu/task.md`. No spec, no plan.
- Author's report: `.runs/task-cycles/krotsze-testy-zapisu/reports/author-report.md`, with
  `breakages.mjs`, `breakages-before.json` and `breakages-after.json` beside it.
- Report path: `.runs/task-cycles/krotsze-testy-zapisu/reports/review-whole-report.md`. The report is
  the input of the cycle's scripts, so write it as a file. `cycle.md` and other files of the record
  directory are not yours to read.
- Working copies directory: `.runs/review-whole/`.
- You select your own foundation and guidelines, by the parts of the change.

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

## What the change carries

- Trust boundary: yes — `src/browser/sim/carried-team.ts` reads a saved document from outside;
  `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs` are trust-boundary files of build-tools.
  Check crafted input at that boundary.
- Irreversible operation: none.
- The weight of the change is in item 1: the tests of older saved-game versions read less. The
  task's hard condition is that they detect the same breakages. Judge whether the reading route can
  miss a breakage the old tests caught, not only whether the listed breakages are caught.
- The commit 751a24f61 adds one sentence to `AGENTS.md`. The frozen task lets it in only after the
  human's "yes"; that consent reached the cycle after the task was frozen, through the channel the
  user's launching instruction names (the day's advisor session). The orchestrator made this edit
  itself, after the author declined to; judge the sentence as any other line of the change (its
  wording against the content: "The full run of the tests before a merge is the run on GitHub; on
  your own computer run only single test files.").
- The times measured on GitHub do not exist yet; the request's CI run gives them.

## Rules of this computer (from the user, binding)

- Before every test run and build check that at least 5 GB of memory are free.
- Tests run in 2 processes (`--test-concurrency=2`).
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the
  shared queue: `python <the computer's shared queue script> -- <command>`, your own
  subagents' too.
- Do not run the full gate (`npm test` with no file); CI on the request is the gate.
- A deliberate breakage of code runs only with the test meant to detect it.
- A browser, if needed at all, one at a time, headless, with at least 6 GB free.
- Time matters: the next task waits for this one. Do not repeat the author's 22 breakages; probe
  where you doubt.
