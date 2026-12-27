You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 11 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-11/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 11 — a carried condition keeps its direction and its name

- **Goal:** The reader of older saves can give a condition that left the data a successor with a direction. An entry of `former-names.ts` that says what an identifier became may also say `opposite: true`; the answer of `formerIdentifier` then carries it, a chain of entries combining the directions it passes; `carried-programs.ts` gives the condition that direction, keeps an `opposite: true` the document itself holds (Slice 8 already made this part, outside its *Change*; keep it), and names a condition it cannot keep by name, direction, number and target, as the program's lines do since Slice 9 — the label, then the word from the field `directions` of the condition's data, by `conditionName` of `element-words.ts`. The table itself gains no entry here: Slice 19 adds the one for `itemAtLeast`, and this slice tests the mechanism with made-up tables. The tests `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` state the current version as 34, which Slice 8 raised. The failing test written first is a case of `tests/sim/former-names.test.mjs` with a successor that carries a direction.
- **Change:** `src/browser/sim/data/former-names.ts` ·
  `src/browser/sim/former-names-lookup.ts` ·
  `src/browser/sim/carried-programs.ts` ·
  `tests/sim/former-names.test.mjs` ·
  `tests/sim/carried-programs.test.mjs` ·
  `tests/sim/saved-game-pieces.test.mjs` ·
  `tests/sim/saved-game-spells.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/element-words.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:10007-10022` D-547 ·
  `foundations/decisions.md:4086-4133` D-206 ·
  `foundations/invariants.md:1437-1445` former-identifiers ·
  `foundations/invariants.md:1427-1435` saved-game-reader ·
  `foundations/part_map.md:37-53` simulation
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/former-names.test.mjs`, `tests/sim/carried-programs.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`.
- **Depends on:** Slice 8 · Slice 9 · Slice 10

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-549: `foundations/decisions.md:4634-4652`
- D-547: `foundations/decisions.md:9972-9988`
- D-206: `foundations/decisions.md:4086-4134`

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
