# Report — executor of slice 4

## Status

done with concerns

## Files and commits

- `guidelines/styleguide-browser-view.md` — +40 / -124, commit fdcb726d (on `task/skrocic-przewodnik-wygladu`, not pushed).
- `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` — section "Slice 4" appended, 64 entries (outside git).

## Lengths, in Unicode characters

| | before (6909063c) | after |
|---|---|---|
| whole file | 173 860 | 164 982 |
| general rules | 124 235 | 115 357 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — "0 errors", exit 0.
- `python -B .the-way/instruction-files/check_instructions.py` — "0 error, 0 warn, 157 info", exit 0.
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, 19.3 GB free before the start — 2 tests OK, exit 0.
- `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole before the commit: hunks only in the table of Roles, „Every background with its text” and „Contrast of every pair”; no `### ` line removed or changed; each removed line is answered by an entry of the list or by a shorter sentence.
- The checks ran on the working tree before the commit; the file did not change after them.
- Not run: the full suite and the full gate (not mine, and the handoff forbids it). No walk: the slice changes nothing a user sees.

## Own-work check

The requirement most likely missed: "a sentence is removed only when another place covers at least the same cases". Check: the script of the edit asserted that each quoted sentence stands word for word in the base (passed for all 64), and for the places that are tests I read the assertion or the test's name before quoting it (strip frame, round mark, unchosen tab, destructive and selected button, badge of an item, `over-screen` shadow). What I found by it: the unselected item of the menu bar has no place (no assertion of its `text-secondary`, D-277 names only the marked one), so it stays in the cell of `text-secondary`.

Weakest places, for the review to weigh:

- The place of the note under temperature and satiety is two texts read together: D-40 (`text-secondary` means a note) and D-337 (a grey note, „marznie” and „głoduje” in red). No test asserts the role of a note that is not in `danger`.
- „Brak cienia” bullet: the requirement left to `tests/view/over-screen.test.mjs` (every `.over-screen` rule), to the entry of `react-more-menu.tsx` in „States of shared controls” (menu „⋯”) and to „A block over the screen closes where the click lands” (the sheet dims nothing). Only the exception from the mockups and its reason stay.
- Notes "adds no pair and no threshold" were removed where a binding sentence states the threshold; the note on the light core of the temperature marker stays, since no other place exempts it.

## Choices

- *Good* and *Bad* lines of the three rules are unchanged, though most could count as standing in a decision or the invariant. Rejected: setting them to `none`. Cost if wrong: about 600 characters stay.
- „także błędny wpis w polu” stays in the cell of `warning`: part of the meaning, not a use. Rejected: removing it by D-39. Cost: about 30 characters.
- „Each role in its meaning” is unchanged: no place found for its sentences (only the-way's template says them).
- The *Decision* column of the table is unchanged, also where a removed use stands in a decision the cell does not name (D-274, D-331, D-329, D-533 for `accent`). Rejected: adding identifiers. Cost: an author of a change of one of these finds no row for it, and the row no longer restates that use.
- The sentences on the tracks with no text role became one, which keeps „Ta reguła nie mówi, czy … potrzebuje roli tekstu”; „kod nie ustawia na nich żadnej roli tekstu” went as state of the code. The bar of practice left that sentence, since its track is `text-disabled`, a role of the kind text (D-513).
- A new lead sentence of the list in „Contrast of every pair” says that the pairs and thresholds stand in D-42 and `design-token-contrast`, so the four bullets left do not read as all the pairs.

## Reaches beyond the dispatch

- Decisions D-133 to D-535 were read by the current ranges of the handoff, without *Rationale* and *Rejected* for most. Besides them: D-327 (binding sentence, through the line a test of `tests/view/map-page.test.mjs` quotes and a search hit), D-337 (whole but the rationale; the notes of the body row), D-533 (the line of the pinned bar), D-329 (the framed card „Wyślij na wyprawę”, by search hit and the test's quote).
- `tests/invariants/test_design_token_contrast.py` whole; assertions in `tests/view/` (shared-controls, send-card, region-strips, run-controls-look, over-screen, map-page, body-row-cells); `src/browser/styles.css` (menu bar, note of a cell).
- Passages of the styleguide outside my sections, as places: the entries of `react-more-menu.tsx` and of the tutorial in „States of shared controls”, the menu „Konto”, „A block over the screen closes where the click lands”.

## Working copies

`.runs/executor-4/` held only the script of the edit (`edit.py`); it and the directory are removed. No worktree or clone made.

## Other places that state what changed

Searched with `git grep` / `rg` over `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/`, `.agents/skills/` for the names of the three rules, the table of Roles and `styleguide`. Found comments and tests that point at the table (`src/browser/kitchen-sink/role-samples.tsx:12` and `:59`, `src/browser/program-panel.css:446` and `:585`, `tests/view/item-details.test.mjs:267`, `tests/invariants/test_browser_view_token_values.py:55` and `:303`); what each points at still stands. None points at a removed sentence. Nothing changed outside my *Change*.

## Defects seen and left (outside my slice)

- `tests/invariants/test_design_token_contrast.py`, `PAIRS`: no pair of `text-secondary` on `text-disabled`, though the sentence of the invariant `design-token-contrast` (`foundations/invariants.md`, about line 499) holds it at 3:1. The removed bullet on the switch now stands in D-42 and that sentence only; the test does not catch a break of this pair. It did not before my change either.
- „Every background with its text” lists five backgrounds (`page`, `panel`, `highlight`, `rule-winning`, `rule-running`) and not `bracket`, a role of the kind `background` with „Text on it” `text` in the table.

## Unread material

- `foundations/decisions.md`: *Rationale* and *Rejected* of most of the entries named by the handoff were cut from what I read; D-133, D-199, D-246 and D-38 to D-43 were read whole.
- `.the-way/foundations/decisions.md` WAY-312 and `foundations/part_map.md` agent-workflow: read whole. `task.md`: lines 30–74.

## Searches not found or unclear

- No test or decision states the colour of an unselected item of the menu bar (`src/browser/styles.css`, `.menu-bar-item`).
