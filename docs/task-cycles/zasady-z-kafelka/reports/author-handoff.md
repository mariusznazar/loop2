# Handoff: author — zasady-z-kafelka

The person who requested this cycle delegated its intermediate choices to the orchestrator. You are the one author of this change. Your variant of `make-change` is "the whole change as the one author".

- Worktree (work only here, run everything from its root): `the task's worktree`
- Branch `task/zasady-z-kafelka`, base `152fb7732df93d658ff86a6d746de1bdba01a69f` (main after tusze-i-mieso).
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; a file it names only when its step comes.
- Foundation entries: `.the-way/task-cycle/skill/foundation_step.md` — read it whole. You write the two rows of *Settlements to record* (a sentence of D-58, a sentence of D-120) with your code.
- Frozen task, read whole: `.runs/task-cycles/zasady-z-kafelka/task.md`. No spec, no plan.
- Start answers: no trust boundary, no irreversible operation, no reserved choice, no open design choice (the shape of the one common point is yours to choose; name the choice in your report).
- Directory for your working copies: `.runs/author/`
- Report path: `.runs/task-cycles/zasady-z-kafelka/reports/author-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, save this handoff and `task.md`.

## Read

- Foundation, `foundations/decisions.md`: D-58, D-120, D-71, D-126, D-127, D-300, D-310, D-791, D-793, D-1161, D-1162, D-1340.
- `foundations/invariants.md`: `map-run-repeatability`, `simulation-isolation`, `save-version`, `balance-instrument-repeatability`, and any invariant a test you alter cites.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (its example of the order of work is an example), `guidelines/testing.md`; `src/browser/AGENTS.md`. Add `guidelines/coding-content-data.md`, `coding-saved-game.md` or `coding-balance-instrument.md` only if you change a file of that kind.
- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation" (how sweep plays the reference programs; the task widens its proof and departs from its order).

## From the person who started the cycle (binding)

- The task's *Context* lists what to check after the tusze merge (the „Opraw” action and its branches and fault mark, `backpackCap`/`backpackRoom` after counting in places, new files and new reads, whether the file list still holds). Do it on this base and give in your report the list of places checked — it goes into the description of the request (an acceptance criterion).
- The comparison that proves "same runs give the same result" is yours and is made before you return, on the code you return, against the base `152fb7732` (a checkout of it under `.runs/author/`). Keep the script and the input it needs in `reports/`, so it can be run again after a later fix, and state its command, the number of programs, maps, seeds and the result in the report. Do the small sensitivity probe first (broken temperature, and separately broken suppression, each detected).
- The two `progression --full` measurements are the orchestrator's: order none.
- The save version does not change; no screen text changes.
- New decision numbers, should one be needed (the task expects none): D-1380 to D-1389, after checking which are free.

## Running commands on this computer (binding)

- Before any test or build run check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result with a loop that checks for it, never a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests (the comparison runs too) always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- When you break code on purpose as a probe, run only the test (or comparison) that has to catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request runs it.
- A browser, if you need one, one at a time, headless, only with at least 6 GB free.
- A question goes back to me with status `questions`.

## Working copies (word for word from the skill)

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
