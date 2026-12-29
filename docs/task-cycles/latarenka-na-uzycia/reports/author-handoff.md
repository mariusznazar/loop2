# Handoff — the one author (make-change)

## Delegation
The person who requested this cycle (the product's owner) delegated intermediate choices to the orchestrator. Send questions back to the orchestrator in your return; do not ask a human. You do not push the task branch, open a request, merge, or run the product's full gate (`npm test`).

## What you make
The whole change as the one author, the foundation step included, and return before review.

## Worktree and method
- Worktree (your working root): `the worktree of the task`; branch `task/latarenka-na-uzycia`, base `f3b324a5b` (holds PR 300 and 301).
- Method: `.the-way/task-cycle/change/SKILL.md`, row "the whole change as the one author". Read it whole; read the files it names only when their step comes. For the foundation step: `.the-way/task-cycle/skill/foundation_step.md` (read whole).
- Frozen task: `.runs/task-cycles/latarenka-na-uzycia/task.md` (read whole). No spec and no plan. Its *Settlements to record* are yours to write into the foundation.
- Answers of the start: trust boundary **yes** — you change readers of saved games (`src/browser/sim/carried-*.ts`, `saved-game.ts`), which take in data from outside; the review will check crafted input there. Irreversible operation: no.
- New decisions, if you write any new entry, take numbers from **D-1110** upward (parallel cycles use lower ones). Changing sentences of existing decisions needs no new number.

## Foundation to read (by identifier)
- Decisions (`foundations/decisions.md`): D-1016, D-560, D-71, D-340, D-344, D-451, D-467, D-469, D-471, D-472, D-474, D-479, D-562, D-1004, D-206, D-541, D-121, D-1017, D-1006, D-1019, D-1020, D-470, D-548, D-386. `python -B .the-way/elements/common/decision_index.py --output <file in your working dir> --decision 1016 --decision 560 ...` writes an index of them.
- Invariants (`foundations/invariants.md`): save-version, simulation-inputs, simulation-isolation, content-identifiers, program-closed-lists, action-in-progress.
- Part map: `foundations/part_map.md`, parts simulation, browser-view, balance-tools.

## Guidelines (each whole)
`guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`; before touching a file of the browser view: `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`; `guidelines/coding-balance-instrument.md` only if you change `balance/`. To run the game and take screenshots: `.claude/skills/loop2-play/SKILL.md`.

## Context from the orchestrator
- The save version on the base is 41; this task raises it. Another task waits for this one's save version, so speed matters. A parallel task changes the expedition screen.
- The new way of testing old saves stands in `guidelines/coding-saved-game.md` (a `carried-fields-<version>.test.mjs` per older version).
- No difficulty measurement of maps is made (no map changes).

## Screenshots (required by the requester for the request's description)
The welcome window of the craftsman, the welcome window of the cook (each with the sentence about the tool left in the chest), and the lantern in the chest with its uses line. Take them in the running game and put them where `.the-way/task-cycle/change/ui_check.md` says (the screenshots repository the foundation settles; a push to that repository is part of this); name each address in your report.

## Resource rules (this computer is shared; binding)
- Before every test run or build, check that at least 5 GB of memory is free.
- Run tests in 2 processes. Wait for a result with a loop or the completion notification, never a fixed `sleep`.
- `tests/quality`, `npm ci` and every larger batch of tests run **always in the background**, through the shared queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`.
- A deliberate breaking of code as a probe is run only with the test that is meant to catch it.
- Do not run the full gate locally; CI on the request does.
- One browser at a time, headless (no window), only with at least 6 GB free; close it when done.

## Working copies
Your directory: `.runs/author/` of the worktree.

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

## Records not yours
`cycle.md` and other files of `.runs/task-cycles/latarenka-na-uzycia/` besides `task.md` and this handoff are not yours to read.

## Report
Write your full report to `.runs/task-cycles/latarenka-na-uzycia/reports/author-report.md` as your method gives it (it is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it, so writing that file is required). Return only your status, commits, a one-line check result and the report path.
