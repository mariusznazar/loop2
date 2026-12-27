You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You review one planned slice that another agent made. Method: `.the-way/task-cycle/review/SKILL.md` — read it whole, a file it names only when its step comes. You are read-only on the product.
- Range to review: `a4ce2d949de5629a41ea07c4f17fba260478d573..b16fb645`, slice 1.
- Author reports: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-1-report.md`, `.runs/task-cycles/brakujace-warunki-regul/reports/foundation-1-report.md`.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md`.
- Trust boundary: yes — check crafted input from files and the network at the boundary the range touches. No operation that cannot be undone.
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-1-report.md`, its first line `PASS <sha>` or `FAIL <sha>`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/review-slice-1/`.
- `cycle.md`, `plan.md` and the other files of the record directory are not yours to read, save those named here.

## The slice's section of the plan, word for word

### Slice 1 — room in `program.ts` and an editor that reads the data

- **Goal:** The functions `fittedPlaces` and `placeHasEmptySlot` stand in the new file `src/browser/sim/gear-places.ts`, each with its comment, and `program.ts`, `program-check.ts`, `condition-edits.ts` and `rule-picks.ts` import them from there. Behaviour does not change. `program.ts` neither re-exports them nor lends the new file any definition, types included. `program.ts` holds 797 of the 800 lines of code D-425 allows a file, and Slices 7 and 10 add about 14 to it, so this move comes first. In the two files of the view, which this slice opens anyway, the code that makes and offers a condition stops naming kinds one by one where the data tell enough: a condition that points at an item is handled by that, `itemBelow` and `itemAtLeast` unnamed, and a kind with a number and no target gets its default number, so that a later slice adds or removes a kind in the data and the simulation alone. The new file has its line in the table of files of `guidelines/coding-simulation-module.md`. In `program-check.ts`, a trust boundary, only the import changes. The proof by `sweep` that the guideline asks of a move is given for the whole change by Slice 23.
- **Change:** `src/browser/sim/program.ts` ·
  `src/browser/sim/gear-places.ts` ·
  `src/browser/sim/program-check.ts` ·
  `src/browser/view/condition-edits.ts` ·
  `src/browser/view/rule-picks.ts` ·
  `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-simulation-module.md` ·
  `foundations/decisions.md:898-915` D-425 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/invariants.md:1487-1495` function-and-file-size ·
  `foundations/invariants.md:1287-1295` cross-part-imports ·
  `foundations/invariants.md:214-224` simulation-isolation ·
  `foundations/part_map.md:37-53` simulation ·
  `foundations/part_map.md:3-35` browser-view
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/gear-condition.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/view/gear-editor.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` in the background.
- **Depends on:** none

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-425: `foundations/decisions.md:898-916`
- D-459: `foundations/decisions.md:15251-15269`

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

## Also part of this range

The first three commits of the range are the plan's *Foundation entries*, written before any code (the plan's Slices 2 and 3, only `foundations/decisions.md`): the decisions the task's *Settlements to record* (rows 1-8) and its *Decisions in play* settle, and the new names of the conditions in the decisions that only carried the old ones. Judge them against the task (read `task.md` whole). The foundation check's 121 errors are quotations in test files that later slices fix; that is planned.
