# Planner report — split of slice 13

Status: done with concerns

Work at head 38e4d291, with slice 12 in progress in the worktree. `docs/task-cycles/wyglad-wspolny/plan.md` is edited and `plan-size.md` is written anew. No tracked file was touched. No code, test, gate, walk or commit.

## The cut

| Slice | Holds | Files | Estimated tokens | Depends on |
|---|---|---|---|---|
| 13 — signs, „Usuń” of a rule row, headings of the pick | „↑”, „↓”, „✕” of rows, headers, window and „Plan wyprawy” as squares, „✕” of a hint, „Usuń” of a row and of the window's bar small, group headings in the pick | 6 | about 139 000 | 11, 12 |
| 23 — the controls of the field „Warunek” | „↑”, „↓” of an open condition, the field's word buttons small, the combiner pill, the padding of a condition's row | 5 | about 147 000, by ranges of `src/browser/styles.css` | 13 |

- Every requirement of slice 13 stands in one of the two. The cut is by the field „Warunek”, since every change of a button there moves the cases of `tests/view/condition-window.test.mjs` (about 60 000 characters), which one slice alone then reads. The two lines the message gives of what slice 11 left are written into the Goal of slice 13.
- The pick cell (7 px, 10 px, radius 6 px) and the number field (6 px, 10 px, no height of its own) read as already made in `src/browser/styles.css` at 38e4d291, so slice 13 leaves them to its walk.
- Slice 23 gained files the old slice 13 did not name: `src/browser/styles.css`, since the padding of a condition's row is the look of a control (D-265), and `tests/view/condition-window.test.mjs`. `src/browser/program-panel.css` is in both, for the word „i” / „lub” beside a taller row.
- The places that named slice 13 are updated: row 29 of *Foundation entries*, *Depends on* of slice 16, and the coverage rows of To do 1, 4 and 14.

## Concerns

1. Slice 23 stands about 3 000 estimated tokens under the limit; the walk is not measured.
2. `TripPlanView` stood at about 199 of the 200 lines of D-425 at 38e4d291, counted by a rough script. Slice 13 adds a property to its two arrows; where slice 12 has not brought it well under the limit, the check of size fails and a part has to move out first.
3. `slice_size.py` still exits 1 for slices already made, whose files have grown.

## Guidelines

Missing or uncertain: none new.

## Reaches beyond the dispatch

At 38e4d291, in part: `reports/executor-11-report.md` (its first 120 lines); the buttons of `rule-list.tsx`, `rule-window.tsx`, `condition-field.tsx`, `trip-plan.tsx`, `rule-pick.tsx` and `react-hint.tsx`; the variants, number field and pick cell in `src/browser/styles.css`; the size tokens; the rules of the condition and of the phone layout in `src/browser/program-panel.css`; the headings of the styleguide; the cases of `tests/view/` that assert classes; the *Change* and *Depends on* of slice 22.

## Working copies

`.runs/planner/` held short scripts that read files at 38e4d291, counted lines and edited the plan. The directory was removed. No worktree, clone or screenshot was made.

## Open questions

None.

**Unread material:** `plan.md` was not read again whole: slices 11 and 13, the lines of slice 22 named above, and the lines that name slice 13. The guideline files were not read again.

**Searches not found or unclear:**

- None.
