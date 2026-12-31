# Handoff: return-step (the return step of the cycle)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, head `c05aa1b29`; no other agent writes in it
- Method of the stage: `.the-way/task-cycle/change/SKILL.md` (the return step of a planned change) and `.the-way/task-cycle/skill/return_step.md`
- Foundation entries only through the skills `the-way-record-*`
- Task: `.runs/task-cycles/walka-z-zapowiedzia/task.md` (changes since it was frozen: the fox has 30 health and blows 4 and 10; saved-game version 47); plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (its *Settlements to record*); the foundation step's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-report.md`
- Change: `git diff origin/main...HEAD`
- Left to you by earlier agents: the three new Minor findings of `.runs/task-cycles/walka-z-zapowiedzia/reports/review-whole-fix-report.md` (the *Verification* of D-1243, D-1260, D-1261, D-1262, D-21, D-22, D-177; comments in `tests/sim/catch-up.test.mjs:157,161` and `tests/sim/saved-game-spells.test.mjs:106`); the part maps of new files (`src/browser/sim/fight-resources.ts` and others)
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/return-step-report.md`; your directory for working copies: `.runs/return-step/`
- Commit by paths, English messages; no push. Do not run the full gate

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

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
