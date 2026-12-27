You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You review one planned slice that another agent made. Method: `.the-way/task-cycle/review/SKILL.md` — read it whole, a file it names only when its step comes. You are read-only on the product.
- Range to review: `c0276c41..a7240d9f`, slice 8.
- Author reports: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-8-report.md`.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md`.
- Trust boundary: yes — check crafted input from files and the network at the boundary the range touches. No operation that cannot be undone.
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-8-report.md`, its first line `PASS <sha>` or `FAIL <sha>`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/review-slice-8/`.
- `cycle.md`, `plan.md` and the other files of the record directory are not yours to read, save those named here.

## The slice's section of the plan, word for word

### Slice 8 — a program with a second direction is admitted, saved and loaded

- **Goal:** The program check takes a condition with a second direction and the saved game holds it: a condition carries the optional key `opposite`, whose only value is `true` and which stands for the direction opposite to today's; a condition without the key keeps today's direction, and the identifiers of the kinds (`healthBelow`, `emptyPlace`, `awayFromCampfire` and the others) stay as they are. `program-check.ts` keeps `opposite: true` on every kind of today but `always` and `itemAtLeast`, and refuses it there and refuses any other value of it, on an edit and on a stored program alike; the range and the step are the same in both directions. The shape of the saved game changes, so `SAVED_GAME_VERSION` goes from 33 to 34, the full document of the current version in `saved-game-fixture.mjs` holds conditions with `opposite` in a rule, in a bracket and in a group's condition, and its comment says that until the change that raises it reaches a server the document may be rewritten under version 34 without a further raise, which Slices 10, 14 and 19 rely on. The outgoing document of version 33 stands whole and unchanged in the new `tests/sim/carried-document-33.mjs`, as `carried-document-32.mjs` holds that of 32, and `carried-versions.test.mjs` and `carried-fields.test.mjs` take it in. The failing test written first is `tests/sim/condition-direction-check.test.mjs`: what is admitted, what is refused, and a program with second directions saved and loaded as it was. `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`, which state the number 33, are left failing for Slice 11.
- **Change:** `src/browser/sim/program-check.ts` ·
  `src/browser/sim/saved-game.ts` ·
  `tests/sim/condition-direction-check.test.mjs` ·
  `tests/sim/saved-game-fixture.mjs` ·
  `tests/sim/carried-document-33.mjs` ·
  `tests/sim/carried-versions.test.mjs` ·
  `tests/sim/carried-fields.test.mjs` ·
  `tests/sim/saved-game.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:131-133` Context, saved games ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/types.ts:25-75` Condition ·
  `tests/sim/carried-document-32.mjs:1-12` the comment of a kept document ·
  `tests/sim/saved-game.test.mjs:200-300` the document of the current version ·
  `tests/sim/saved-game.test.mjs:745-760` another version ·
  `foundations/decisions.md:4086-4133` D-206 ·
  `foundations/decisions.md:4594-4610` D-546 ·
  `foundations/decisions.md:9975-10005` D-491 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/invariants.md:1427-1435` saved-game-reader ·
  `foundations/invariants.md:1077-1085` save-version ·
  `foundations/invariants.md:887-895` saved-program-edit ·
  `foundations/invariants.md:897-905` copy-save ·
  `foundations/invariants.md:363-372` program-closed-lists ·
  `foundations/part_map.md:37-53` simulation
- **Model:** same — a trust boundary and the version of the save
- **Risk:** trust boundary — `src/browser/sim/program-check.ts` and `src/browser/sim/saved-game.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-direction-check.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-save.test.mjs`.
- **Depends on:** Slice 7

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-206: `foundations/decisions.md:4086-4134`
- D-546: `foundations/decisions.md:4594-4611`
- D-491: `foundations/decisions.md:9943-9971`
- D-376: `foundations/decisions.md:9870-9897`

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

## Mechanical check

The range changes `src/browser/sim/carried-programs.ts`, outside the *Change* of the slice; the plan gives that file to Slice 11, which gives the reader of older saves the direction of a successor. `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` failing on the number 33 is left to Slice 11.
