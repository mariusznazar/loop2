# Handoff: executor of slice 26 (make-change, a planned slice)

You work for the orchestrator of a the-way task cycle.

- Worktree (your repository): the task worktree - branch task/spotkanie-rzemieslnika. Every file you read, write or edit lies under it: a path beginning  outside `.runs/worktrees/` is the wrong checkout.
- Method: `.the-way/task-cycle/change/SKILL.md` and the file it names for a slice; read them.
- Commit by explicit paths, English messages in the repository's form; do not push.
- Read `guidelines/coding.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md` and `.claude/skills/loop2-scene-art/SKILL.md` before changing.
- Read the exit code of each check directly, not through a pipe, after your last edit.
- Never run the full gate (`npm test` with no file) or a `progression` measurement.
- The record directory's `spec.md`, section "9. The human's answer", may be read; `cycle.md`, `task.md` and `plan.md` may not.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-26-report.md`.

## Your section of the plan

- **Goal:** The four strips of the craftsman's body (idle 4, run 6, bend 6, death 8 frames: 24), byte for byte as they lie in `.runs/craftsman-body/` of the worktree, are committed in `assets/sprite-sources/craftsman/`. `scripts/craftsman-sprites.mjs` reads that directory when it gets no argument; a directory named to it still works. A test compares each committed sheet of `assets/sprites/craftsman-*.png` with what the script joins from the committed inputs, pixel by pixel. The credit of the pack covers these frames (`README.md`, the paragraph on the graphics of `assets/sprites/`, and `assets/sprite-sources/craftsman/` named there or in a README beside the strips, saying whose they are). D-539 says the new answer, changed as `the-way-record-decision` gives (read `.claude/skills/the-way-record-decision/SKILL.md` and what it names), in its own commit first: the human decided on 2026-12-22 that the strips stand in the repository; its sentences, its complies and violates, its Rationale and Rejected agree with that. The Rationale stays true that the pack's terms say nothing of handing its pictures on in source form. Every other sentence in the tree that says the strips stand in no commit (guidelines, part map, README, comments of the script and tests) says the new state.
- **Change:** `assets/sprite-sources/craftsman/` · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `README.md` · `foundations/decisions.md` · the sentences found by search
- **Checks:** `npm test -- tests/craftsman-sprites.test.mjs`, the new comparing test first, failing · `python -B .the-way/elements/common/foundation_check.py` · `npx prettier --check` and `npx eslint` on the changed `.mjs` files

