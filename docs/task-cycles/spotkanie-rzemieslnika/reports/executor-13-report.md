# Executor report, slice 13 — three cells in the body row of a character without nature energy

**Status:** done with concerns (the layout in a browser is not checked, see below)

**Commit:** `785f4e96` on `task/spotkanie-rzemieslnika` (base `3835da9f`), not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/body-row.ts` | 9 | 3 |
| `src/browser/view/body-row-cells.tsx` | 7 | 1 |
| `src/browser/run-screen.css` | 8 | 5 |
| `tests/view/body-row-archetype.test.mjs` (new) | 121 | 0 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |

## What changed

- `bodyRowCells` (body-row.ts) leaves the nature energy cell out when `run.hasNatureEnergy` is false (D-178). The flag comes from slice 12.
- `BodyRowCells` (body-row-cells.tsx) sets `--pair-cells` on each pair, the number of its cells.
- `.body-cell-pair` (run-screen.css) takes `flex: var(--pair-cells) 1 0`. For a mage both pairs have two cells, so the widths are as before. For a character without nature energy the computer shows temperature, satiety and health in one line of equal width; the phone layout is unchanged in structure, so temperature and satiety sit side by side and health alone spans the width.
- The styleguide rule "Karty wiersza ciała stoją w parach" (guidelines/styleguide-browser-view.md, the section "The screen of a map run") now states the three-card case and its reason.
- No new role and no new token value.

## Checks

- Test first, red: `npm test -- tests/view/body-row-archetype.test.mjs`, exit 1. Two cases failed on the assertion for the right reason: the row still drew 4 cells (`expected ["temperature","satiety","health"], got [... "natureEnergy"]`) and the row had 4 buttons instead of 3. Output: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-13-red-run.txt`.
- Green: `npm test -- tests/view/body-row-archetype.test.mjs`, exit 0, 3 of 3 pass.
- `npm test -- tests/view/body-row.test.mjs`, exit 0, 25 pass.
- `npm test -- tests/view/body-row-cells.test.mjs`, exit 0, 9 pass.
- `npm test -- tests/invariants/test_browser_view_token_values.py`, exit 0, 4 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`, exit 0, 0 errors (after quoting D-450 from the start of a sentence; the first run gave one error on my own test line, now fixed).
- `npm run build`, exit 0.
- `npx eslint` on the changed .ts/.tsx/test files, exit 0.
- `npx prettier --check`: the new test, body-row.ts, body-row-cells.tsx and run-screen.css pass. `guidelines/styleguide-browser-view.md` is reported as not matching Prettier, but the same file at the base `3835da9f` also fails it (its table at lines 14-51 and lines 825, 828); my edit at line 1705 is not in the diff Prettier would make. Pre-existing, not changed by this slice.
- `npm test` with no file argument was not run (per the handoff).

## Own-work check (section 3)

- Requirement that my work most likely misses: the phone and computer layout of three cells is CSS and jsdom does not compute it. Check run: the test asserts the DOM only (three names, no "Energia natury" text, three buttons, a click opens the health explanation), plus the mage keeping four cells.
- The equal-width claim rests on the arithmetic of flex grow: pair 1 grows 2, pair 2 grows 1, each inner cell basis 0 and grow 1, so each cell gets one third of the row.

## Browser layout: not checked

- The layout of three cells on a 1280 px window and on a phone width was not inspected in a browser. Route: no running-product path produces a character without nature energy before slice 24 (no craftsman can be created), so the walk of `walkthrough.md` is not performed here; it stays with slice 25 as the task requires. `ui_check.md` screenshot: not made, same reason; no screenshot was saved, so none is shown and no settled place was used.

## Reaches beyond the dispatch

- Read the foundation entries D-178, D-337, D-450, D-509 at the handoff's ranges; the new test quotes D-178, D-337, D-509 and D-450 sentences.
- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` (method files named by the handoff or by the method for a slice that alters what a screen shows).

## Other places that state what changed

- Searched for "four cells" / "cztery" in the body-row comments: `body-row-cells.tsx` header comment says "the four values of the body, each in a cell of its own", which stays true of the body; the CSS comment above `.body-row` was updated.
- Foundation entries D-178, D-337, D-450, D-509 already state the rule; not edited (written ahead of the code).
- `guidelines/styleguide-browser-view.md` other rules ("The screen Siedziba", mage scene rules, "Wynik oceny") are outside this slice's Change; not touched.

## Working copies

- None made. The red run log is kept in `reports/executor-13-red-run.txt`. No worktree or clone was created. Scratch logs under `.runs/executor-13-*` were removed.

## Unread material

- `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/coding.md`, `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md` (the one rule, read by search and by its line, not whole), `foundations/decisions.md` ranges read whole; `task.md` passages taken from the handoff.

## Searches not found or unclear

- `foundations/decisions.md`: the handoff's D-311 and D-337 ranges differ from the dispatch's earlier ranges; I read the handoff's ranges (12163-12306 and 12482-12609).
- Nothing else not found.

## Fix after the coordinator's message: world-look test

**Failure:** `npm test -- tests/view/world-look.test.mjs` failed on the branch head, at the case "the four cards of the body row stand in one line on a computer and in two lines of two on a phone…": it expects `.body-cell-pair` to declare `flex: 1 1 0`, and my slice had changed it to `var(--pair-cells) 1 0`.

**Fix (commit `973b8a3e`, on top of the head, two files: `src/browser/run-screen.css`, `src/browser/view/body-row-cells.tsx`):** the pair rule is back to `flex: 1 1 0`, so the mage's two-card pairs are as the test expects and the test is unchanged. The `--pair-cells` inline style is gone. A row of three cards gets the class `three` on `.body-cells`, and the rule `.body-cells.three > .body-cell-pair:first-child { flex: 2 1 0 }` gives its first pair two thirds of the width, so the three cards of a character without nature energy stand in one line of equal width on the computer. The phone layout is unchanged in structure. The styleguide rule still holds, so it is not edited.

**Checks, exit codes read directly (run after `npm run build`, exit 0):**
- `npm test -- tests/view/world-look.test.mjs`: 0
- `npm test -- tests/view/body-row-archetype.test.mjs`: 0 (3 pass)
- `npm test -- tests/view/body-row.test.mjs`: 0 (25 pass)
- `npm test -- tests/view/body-row-cells.test.mjs`: 0 (9 pass)
- `npx prettier --check` on `body-row-cells.tsx` and `run-screen.css`: 0
- `npx eslint` on `body-row-cells.tsx` and `tests/view/body-row-archetype.test.mjs`: 0
- `python -B .the-way/elements/common/foundation_check.py`: 0
- `npm test -- tests/quality/test_quality_invariants.py`: 0

Outputs: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-13-fix-*.txt`.
