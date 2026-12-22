# Handoff: reviewer of slice 26 (review-change, a planned slice)

You work for the orchestrator of a the-way task cycle. You made none of this change. Read-only: change no tracked file, commit nothing.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika
- Method: `.the-way/task-cycle/review/SKILL.md`; read it whole, and a file it names only when that step comes.
- Range to review: 89989e8f..ead113e3 (slice 26)
- The author's report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-26-report.md`
- The change touches a trust boundary of the part map: files from outside under `assets/**`. It publishes pictures of a third-party pack in a public repository; the human decided that on 2026-12-22 (spec.md of the record directory, section 9), so the decision itself is not under review. No operation of the code cannot be undone.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/review-slice-26-report.md`, under the worktree. Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/review-slice-26/`
- Never run the full gate (`npm test` with no file argument) or a `progression` measurement.

## The slice's section of the plan

- **Goal:** The four strips of the craftsman's body (idle 4, run 6, bend 6, death 8 frames: 24), byte for byte as they lie in `.runs/craftsman-body/` of the worktree, are committed in `assets/sprite-sources/craftsman/`. `scripts/craftsman-sprites.mjs` reads that directory when it gets no argument; a directory named to it still works. A test compares each committed sheet of `assets/sprites/craftsman-*.png` with what the script joins from the committed inputs, pixel by pixel. The credit of the pack covers these frames (`README.md`, the paragraph on the graphics of `assets/sprites/`, and `assets/sprite-sources/craftsman/` named there or in a README beside the strips, saying whose they are). D-539 says the new answer, changed as `the-way-record-decision` gives (read `.claude/skills/the-way-record-decision/SKILL.md` and what it names), in its own commit first: the human decided on 2026-12-22 that the strips stand in the repository; its sentences, its complies and violates, its Rationale and Rejected agree with that. The Rationale stays true that the pack's terms say nothing of handing its pictures on in source form. Every other sentence in the tree that says the strips stand in no commit (guidelines, part map, README, comments of the script and tests) says the new state.
- **Change:** `assets/sprite-sources/craftsman/` · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `README.md` · `foundations/decisions.md` · the sentences found by search
- **Checks:** `npm test -- tests/craftsman-sprites.test.mjs`, the new comparing test first, failing · `python -B .the-way/elements/common/foundation_check.py` · `npx prettier --check` and `npx eslint` on the changed `.mjs` files

