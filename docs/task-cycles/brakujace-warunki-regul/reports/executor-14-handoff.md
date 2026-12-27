You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 14 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-14-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-14/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 14 — fixtures and reference programs write „Zapas co najmniej”

- **Goal:** The shared inputs of the tests hold no `itemAtLeast`: the condition is written `itemBelow` with `opposite: true` and the same item and number, which the game reads alike since Slices 7, 8 and 12. In `reference-programs.mjs` the helper `itemAtLeast` returns that shape and keeps its name and its uses, so the programs decide as before; Slice 23 proves it by `sweep`. In the document of `saved-game-fixture.mjs` the known conditions lose `itemAtLeast`, `itemBelow` being known there. `balance/describe.mjs` writes name, direction, number and target of a condition, the words from the field `directions` of its data. `rule-conditions.test.mjs` and `rule-faults.test.mjs` state the general shape of a contradiction that Slice 12 gave, and their lines `decision:` quote D-305 as Slice 2 reworded it.
- **Change:** `balance/describe.mjs` ·
  `tests/balance/progression-archetype.test.mjs` ·
  `tests/sim/reference-programs.mjs` ·
  `tests/sim/saved-game-fixture.mjs` ·
  `tests/sim/saved-game.test.mjs` ·
  `tests/sim/fault-marks-fixture.mjs` ·
  `tests/sim/fault-marks-kept.test.mjs` ·
  `tests/sim/saved-game-suppression.test.mjs` ·
  `tests/sim/rule-conditions.test.mjs` ·
  `tests/sim/rule-faults.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:70-70` To do, point 9 ·
  `guidelines/coding.md` ·
  `guidelines/coding-balance-instrument.md` ·
  `guidelines/testing.md` ·
  `tests/sim/saved-game.test.mjs:205-300` the document of the current version ·
  `foundations/decisions.md:11526-11593` D-305 ·
  `foundations/part_map.md:133-143` balance-tools
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** none
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/saved-game.test.mjs`, `tests/sim/fault-marks-kept.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`, `tests/sim/rule-conditions.test.mjs`, `tests/sim/rule-faults.test.mjs`, `tests/sim/rule-faults-reference.test.mjs`, `tests/balance/progression-archetype.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/agreement.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, which names none of the files of this slice.
- **Depends on:** Slice 11 · Slice 12

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-305: `foundations/decisions.md:11495-11567`

Ranges of code and test files may have moved by earlier slices: find the passage again by its name.

## Limits the person set for this session (they hold over the section's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough. These limits do not hold back a walk through the running product that your section asks for.
- A browser: one at a time, at least 6 GB free, headless.
- `node_modules` of the worktree is installed.

## Working copies

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
