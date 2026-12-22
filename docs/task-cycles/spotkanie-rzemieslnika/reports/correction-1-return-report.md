# Correction 1: the return step

**Status:** done

**Range judged:** `1d9176f5..8eb90e6e` (the width of the three body cards). HEAD is `8eb90e6e`.

**Changes and commits:** none. Nothing this correction altered is left saying the old thing. Nothing pushed.

**Settlements written:** none, so there is no place to name. No foundation entry, glossary word, environment fact or row of *Settlements to record* comes from the range. The range changes one `flex` basis, the comment above it and adds one test case. The way the basis is set is a choice of how to make the styleguide's rule, and nothing after the merge is bound by it. The part map needs no change: both files already existed.

## Compared with the code

- `guidelines/styleguide-browser-view.md`, "The screen of a map run", the rule on the cards of the body row (line 1707): three cards in one line of equal width on the computer, pair and single under each other on the phone, "każda para bierze tyle szerokości, ile ma kart". Matches; the correction makes the computer part hold.
- D-509 (whole): says nothing of the cards' widths. Matches.
- D-178 (whole): a body row of three values for a character without nature energy. Matches.
- `src/browser/view/body-row-cells.tsx:259-260`, comment: the row's class `three` gives the first pair the width of its two cells. Matches.
- `src/browser/run-screen.css`, the comment above the rules and the rules: `var(--space-s)` in the basis is the `gap` of `.body-cell-pair`. Matches.
- `tests/view/body-row-archetype.test.mjs`, header lines 1-4: the laid-out lines are read in the browser. Still true; the new case reads the stylesheet's declarations, not a layout.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `git status --short` after it | empty |

Not run: the tests of the range, `npm test`, `progression`. This step changed no file of the product.

**Own-work check:** the step changes nothing, so no requirement of its own was checked. No walk: the step alters no behaviour.

**Other places that state what changed:** searched the tracked files outside `.the-way` for `body-cells`, `body-cell-pair`, `body-row`, `two thirds`, `dwie trzecie`, `three cells`, `trzy karty`, `equal width`, `równej szerokości`, `space-s`, and for `three`/`trzy` near cards or cells in the styleguide; searched `stylesheet-rules` and `body-row-archetype` in guidelines, foundations and tests. The places that state the widths are those listed above; none needed a change. No code was taken over.

**Defects left uncorrected:** none.

**Reaches beyond the dispatch:** `reports/correction-1-report.md` and `reports/correction-1-review-report.md` (what the correction and its review found), D-509, D-178, search hits in D-396 and D-337, the styleguide lines above, and `tests/view/stylesheet-rules.mjs` (what the new case reads). `cycle.md` not read.

**Working copies:** none made. Three extracts of decisions were written to the session's scratchpad, outside the repository.

**Unread material:** none.

**Searches not found or unclear:** none.

**Problems observed:** none.
