# Handoff — reviewer of slice 7

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/review/SKILL.md`; you review a slice you did not make.
- **Stage and boundary:** review the range 5bbf2165..a15d4fec (slice 7 of the plan); read-only, no commit.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/review-slice-7/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/review-slice-7-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## What you get beside the slice

- The executor's report: `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-7-report.md`.
- The risk the slice carries: a trust boundary, picture files under assets/sprites/** and assets/sprite-variants/**; check crafted input at it.

## The slice's section of the plan, word for word

### Slice 7 — the rock with ore on the scene and the place of the eighth prop

- **Goal:** The rock with ore has a picture that stands in until the human chooses: `assets/sprites/ore.png`, about 17 × 13, one frame, the boulders of `stones.png` with veins of another colour, pixels only in the PNG. Two variants of it wait on the drawings page as `A` and `B`. The prop `ore` in `SCENE_PROPS` names the new picture. The place of the prop is the eighth, and each present layout keeps it clear without moving anything, because each already keeps the whole room for props clear; the test helper and the tests that count seven places count eight (D-622 says eight). Where the place slice 6 chose is not clear in some layout, move the place, never a layout. `README.md` names the origin of the picture. The game shows the prop first on the map of slice 20, so slice 20 makes its walk (task, Pictures); here it is looked at on the drawings page, `npm run drawings`. The styleguide’s rule of the screen of a map run speaks of eight props in place of seven, with the room of the layouts and `ROOM_EXCEPTIONS` as they are.
- **Change:** `assets/sprites/ore.png` · `src/browser/sim/data/scene.ts` · `assets/sprite-variants/things/ore/A/picture.png` · `assets/sprite-variants/things/ore/B/picture.png` · `tests/view/scene-props.test.mjs` · `tests/view/scene-landscape.test.mjs` · `tests/view/layout-rules.mjs` · `README.md` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-scene-art/SKILL.md:466-600` Variants of a drawing, What a layout keeps clear · `foundations/decisions.md:6165-6182` D-601 · `foundations/decisions.md:14781-14798` D-622 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:114-120` Pictures · `README.md:31-34` First run · `assets/sprite-variants/README.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · Foundation entries, row 33
- **Model:** same — a drawing judged by eye
- **Risk:** trust boundary — `assets/sprites/**` and `assets/sprite-variants/**`
- **Checks:** `npm test -- tests/view/scene-props.test.mjs` · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/scene-fight-places.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm run drawings`
- **Depends on:** Slice 6 · Foundation entries, row 33

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 33 — D-622 — eight props in place of seven, each with a place the layouts keep clear — D-622

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-622: foundations/decisions.md:14630-14647
- D-601: foundations/decisions.md:6165-6182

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
