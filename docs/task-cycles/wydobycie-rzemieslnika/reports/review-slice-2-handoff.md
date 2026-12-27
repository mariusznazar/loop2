# Handoff — reviewer of slice 2

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 548a01d3..87483875 (slice 2 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-2/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-2-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-2-report.md`.
- The risk the slice carries: a trust boundary, the saved game (`src/browser/sim/saved-game.ts`): check crafted input at it.

## The slice's section of the plan, word for word

### Slice 2 — saved game version 33 with the generator of extraction

- **Goal:** The saved game takes version 33 (32 today) and the map run a field `extractionRandom`, the state of a generator of its own seeded from the seed of the map run through `streamState`, as `flintRandom` is, since D-22 asks for one generator for each kind of draw. Nothing draws from it yet; slice 11 brings the draw. The strict load asks for the field as an unsigned 32-bit number like its neighbours; an older saved map run needs none, since carrying closes the map runs of an older version (D-546). The version covers everything of saved shape this change brings: this field, three items, two ordinary actions, a skill and its branches; it is raised once. The document of version 32 is kept whole in `tests/sim/carried-document-32.mjs`, made as the one of version 31 was, and the carrying of it is held by the tests of carried versions. `guidelines/coding-saved-game.md` gets what its steps of a new version ask. First failing test: the document of version 32 is carried and the strict load refuses it as `version`. Tests left failing until slice 3: `tests/sim/saved-game.test.mjs` and `tests/sim/simulation-randomness.test.mjs`, where they list the fields or the version.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/run.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/carried-document-32.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `foundations/decisions.md:6247-6306` D-22 · `foundations/decisions.md:4636-4652` D-546 · `foundations/invariants.md:1077-1085` save-version · `foundations/invariants.md:1427-1435` saved-game-reader · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:49-59` 2. The unit of extraction in the simulation · `src/browser/sim/saved-game.ts:110-125` SAVED_GAME_VERSION · `src/browser/sim/saved-game.ts:1440-1660` the fields of a saved map run
- **Model:** same — raised by the orchestrator at the plan's review: its reading stands near the size limit and it shapes data or saved state that later slices build on
- **Risk:** trust boundary — the saved game, `saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-22: foundations/decisions.md:6247-6306
- D-546: foundations/decisions.md:4636-4652
- save-version: foundations/invariants.md:1077-1085
- saved-game-reader: foundations/invariants.md:1427-1435

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

## Working copies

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
