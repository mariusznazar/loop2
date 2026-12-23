# Planner's report — Mechanizm zamówień

- Status: done with concerns
- Plan: `docs/task-cycles/mechanizm-zamowien/plan.md` — 14 slices, 18 rows of foundation entries, base bf4a94ca
- Size report: `docs/task-cycles/mechanizm-zamowien/plan-size.md` — every slice fits; slices 10, 11 and 13 fit by ranges of the styleguide of the browser view, slice 14 by ranges of `tests/sim/carried-documents.mjs`

## Checks

- `git -C .the-way rev-parse HEAD` equals the gitlink: passed.
- `slice_size.py`: exit code 0.
- `foundation_check.py --skip-test-citations` at the base: 0 errors.
- `handoff_rows_check.py`, with the plan given as its own handoff, only to read whether each reference to a row of the plan resolves: no reference to a missing row.
- Unchecked: no test of the product was run and nothing was built; the worktree has no `node_modules`. That the new tests start red, and the estimates of added lines, are not measured.

## Concerns

1. Slice 14 reads 149 367 of 150 000 tokens. The slices before it and „czary” lengthen the fixture and `saved-game.ts`, so the size script may give another verdict when the slice is dispatched. Then take `saved-game.ts` in it by its ranges alone; the slice changes one constant there.
2. The guidelines for tests (about 180 000 characters) and the styleguide of the browser view (about 207 000) do not fit together in one slice. Slices 4, 7 and 9 to 14 read the guideline of tests by ranges, without the long table of trust boundaries, and the slices of the view read the styleguide by its opening part and the sections they touch. This departs from "each whole"; the plan of task 5 did the same.
3. No slice walks the new parts of the view in a browser, since no map of the game shows them, as the handoff says. A long bar, or two or three warnings one under another on a phone, is seen first in task 9, though the styleguide asks that a change is checked in both layouts. The other way is a temporary copy with a laid order; it stands in *Choices*, 6.
4. „czary” merges first and changes `saved-game.ts`, the fixture, `carried-documents.mjs`, `carried-versions.test.mjs`, `types.ts` and `data/maps.ts`. The version is therefore raised in the last slice, best after `main` is merged in. If it is made before, the number and the kept document are made again at the merge.
5. The function that takes the mark off a piece stands in `pieces.ts`, not in `made-here.ts` as decision 7 of the spec says; otherwise the two files import each other. What it does is unchanged (*Choices*, 1). The spec's sentence then differs from the code.
6. The full `progression` measurement is not among the checks, by the handoff. Slice 9 compares runs of today's maps on three seeds instead.

## Method

- **Working copies:** none. My helper files (the plan's template and its generator) lay in `.runs/planner/` and are removed. Two small measuring scripts, `s.py` and `e.py`, lay in the `/tmp` of Git Bash and are removed; they were no copies of the repository.
- **Guidelines missing or uncertain:** none missing. Uncertain: whether the guidelines may be read by ranges (concern 2).
- **Order against the styleguide's example:** the styleguide's example goes from the environment and the libraries to the values, then one screen, then its states. This change needs no library and no new value, so the first two steps fall away; the slices of the view go screen by screen: the header, Mapy, the warnings, the card, the rule panel. Slices 10, 11 and 13 change the styleguide's points together with the code; slices 9 and 12 change none; the simulation comes first, because the view reads its functions.
- **Reaches beyond the dispatch:** the plans of task 5 and of „czary” in their worktrees, read in part for the form and for files both change; `.the-way/product-guidelines/reading.md`; `.the-way/task-cycle/skill/SKILL.md`, searched for the foundation entries; `.the-way/task-cycle/handoff_rows_check.py`, its description and patterns, and the start of `remarks_check.py`; `tests/quality/eslint-size-rules.mjs` for the thresholds.
- **Unread material:**
  - `guidelines/testing.md` — the table of trust boundaries, lines 155–281, in part, its long lines cut.
  - `guidelines/coding.md` — the table at its beginning in part, and the end from about line 398 not read.
  - `guidelines/styleguide-browser-view.md` — read in part: the beginning, the sections on both layouts, the bars, the program editor, the screen Mapy and the screen of a map run, and the headings.
  - `guidelines/coding-browser-module.md` — lines 122–262 read; the table of files and the examples only in part.
  - Decisions the task names — D-136 read whole; the others only as the task quotes them in *Decisions in play*, with their ranges and sizes measured. The plan gives them to the slices whole.
- **Searches not found or unclear:**
  - The handoff says that slices 32–42 of task 5 are merged in later, while the history of the base already holds a commit named slice 42; which of them are missing was not clear.
  - The method of the plan does not say how *Read* names a file that an earlier slice creates: written as a path in backticks it makes the size script report the slice as unchecked. The plan names such files without backticks, so their size is not counted.
- **Open questions:** none.
