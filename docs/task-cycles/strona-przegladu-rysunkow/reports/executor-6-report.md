Status: `questions`. Slice 6 partly done (the agent returned this answer as its report; the write of the report file was refused by its session).

Commits: `62c32fa5` (test: quote D-373 from the start of its sentence; `tests/view/scene-marks.test.mjs`), `ab99ef5b` (test: match a built drawings file to its source; `tests/invariants/test_cross_part_imports.py`). `motion.ts` not started.

Checks: `npm test -- tests/invariants/test_cross_part_imports.py` exit 1 then exit 0 (11 tests); `npm test -- tests/view/scene-marks.test.mjs` exit 0; `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` exit 0; `npx prettier --check tests/view/scene-marks.test.mjs` exit 0. Not run: scene-timeline tests, drawings-motion (not written), eslint.

Question: the row of the list does not say whether its figure is a character or a creature, and `run` and `death` take different tempos. a) a field on `DrawingRow` in `drawings-list.ts` (recommended); b) a fourth argument; c) rename the creature rows' keys. Smaller: export `DEATH_REST_MS = 1000` from `scene-timeline.ts`.

Reaches: `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`, D-317, D-319, D-351, `tsconfig.drawings.json`. Working copies: none; logs in `.runs/executor-6/`.

**Unread material:** `guidelines/styleguide-browser-view.md` (left out on purpose by the handoff).

**Searches not found or unclear:** none

## After the answer (returned as the answer; the write of the report file was refused again)

Status: `done`. Commits: `62c32fa5`, `ab99ef5b`, `26aa455e` (`motion.ts` new; `drawings-list.ts`: `DrawingRow.kind`; `scene-timeline.ts`: `DEATH_REST_MS`, `frameAt`; `tests/view/drawings-motion.test.mjs` new, 12 tests; `tests/view/drawings-list.test.mjs`).

Checks, all exit 0 at the end: `npm test -- tests/view/drawings-motion.test.mjs` (red first), `drawings-list`, `scene-timeline`, `scene-timeline-effects`, `scene-marks`, `tests/invariants/test_cross_part_imports.py` (red first), `npx eslint src/browser`, `npx prettier --check`, `foundation_check.py --skip-test-citations`, `npm test -- tests/quality/test_function_and_file_size.py`. Not run: the full gate; the foundation check without the switch.

Choices: `kind` on the row; `frameAt` a new export; a creature's death plays 300 ms, then rests. Note: the comment above `BUILT_FROM` describes `rootDir src/browser` and does not state that the drawings entry is a folder deeper.

Own-work check: the expectation of a 5-frame bite was corrected in the test (800 ms, not 640), not in the code.

**Unread material:** `guidelines/styleguide-browser-view.md` (left out on purpose by the handoff).

**Searches not found or unclear:** none

**Other places that state what changed:** none outside `motion.ts` (`DrawingRow`, `rows: [`, `frameAt`, `DEATH_REST_MS` searched).
