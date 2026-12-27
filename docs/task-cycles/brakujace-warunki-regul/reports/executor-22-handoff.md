You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 22 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-22-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-22/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 22 — proof that carried programs decide as before

- **Goal:** A program of a save of version 33 with every kind of condition of that version, in a rule, in a bracket and in a group's condition, decides after the carrying as it did before, in a manual map run and in an earning loop started with it after the carrying, since a carried game ends the run and the loops under way (D-546). The expected decisions are worked out from the old meaning of each kind, written in the test — below the number, at least the number for `itemAtLeast`, no campfire on the tile, an empty place — and not read from the new code; they may be confirmed on a worktree of the base. A player of the older save who knew only „Zapas poniżej”, only „Mam co najmniej” or both knows „Zapas” once, and every other known condition stays known. A document kept whole in the tests of the carried versions holds `itemAtLeast`, which the reader now gives as `itemBelow` with `opposite: true`; `carried-versions.test.mjs` and `carried-fields.test.mjs` expect that, and no kept document changes. The test is `tests/sim/carried-decisions.test.mjs`. Where it shows a fault of the reader, the fault is mended in `carried-programs.ts`.
- **Change:** `src/browser/sim/carried-programs.ts` ·
  `tests/sim/carried-decisions.test.mjs` ·
  `tests/sim/carried-versions.test.mjs` ·
  `tests/sim/carried-fields.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:133-133` Context, what a carried game ends ·
  `guidelines/coding.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/carried-save.ts:520-610` what stays known ·
  `tests/sim/program-fixture.mjs` ·
  `src/browser/sim/data/former-names.ts` ·
  `foundations/decisions.md:4086-4133` D-206 ·
  `foundations/decisions.md:4594-4610` D-546 ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/invariants.md:1427-1435` saved-game-reader ·
  `foundations/invariants.md:1207-1215` loop-run-knowledge
- **Model:** same — the promise to the players' saved programs
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts`
- **Checks:** each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/carried-decisions.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-programs.test.mjs`, `tests/sim/carried-combat-set.test.mjs`, `tests/view/page-carried-save.test.mjs`.
- **Depends on:** Slice 19 · Slice 20

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-206: `foundations/decisions.md:4086-4134`
- D-546: `foundations/decisions.md:4594-4611`
- D-549: `foundations/decisions.md:4634-4652`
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
