# Handoff: executor of slice 2

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 3e1849b54adb3c4c252b11eddae8d0cac7a2ea27
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-2-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-2/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 2 — two moves out of a full file and a full function, proven by `sweep`

- **Goal:** No behaviour changes. `program.ts` holds 790 code lines of the 800 of D-425 and later slices add about 35; `landUse` in `landing.ts` holds 195 of the 200 of a function and later slices add about 8. (1) `combatItem`, `pieceSlots`, `combatPiece`, `healsInCombat`, `missingInCombat` and `otherInHand` move whole from `program.ts` to the new file `src/browser/sim/combat-pieces.ts`, which says from where a combat action takes its item; `shortOfOne`, which both files use, moves to `character.ts`, beside `holds` and `lacking`. `combatDamage` stays. No re-export; each importer points at the new place; the new file imports nothing from `program.ts`. (2) Inside `landing.ts` the cases of the campfire and of lighting a thing leave `landUse` for a function of their own in the same file. `guidelines/coding-simulation-module.md` gets the new file where it lists the files. The proof is the one of a rebuild of the simulation: `sweep` of every reference program on its map on the seeds 1–500, before on a checkout of the base under `.runs/` of the worktree and after on the change, with identical files. That checkout is removed at the end by its full path. The rules for heavy work hold: every larger batch, build of a copy or measurement goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 processes, or 6 processes with `--free 10` where at least 10 GB are free; it is waited for by a loop, not by a fixed sleep; never the full gate.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/combat-pieces.ts` · `src/browser/sim/character.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/rule-faults.ts` · `src/browser/view/combat-line.ts` · `src/browser/view/scene-turn-looks.ts` · `tests/sim/pressure.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:898-915` D-425 · `foundations/invariants.md:1488-1496` function-and-file-size · `.claude/skills/loop2-balance/SKILL.md:710-761` A rebuild of the simulation
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/throw.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/flint.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `sweep` before and after, compared with `cmp`
- **Depends on:** Slice 1

## Current ranges of the foundation entries (they hold over the ranges above)

- D-425: `foundations/decisions.md:898-916`
- invariant function-and-file-size: `foundations/invariants.md:1488-1497`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
