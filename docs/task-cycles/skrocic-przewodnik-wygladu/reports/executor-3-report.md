# Report — executor of slice 3

**Status:** done

## Files and commit

- `guidelines/styleguide-browser-view.md`: +22 -121.
- Commit 6909063c, on top of 2eaa6936. Not pushed.
- `reports/removed-sentences.md` (outside git): section „Slice 3” appended.

## What changed in the rule „States of shared controls”

- Entries removed whole: select list, number field, value cell, gear tile, item tile.
- Entries shortened: pick cell, thing tile, explanation button, tutorial step and window.
  - Pick cell keeps: chosen look; reason of a greyed cell in `text-secondary`; no `highlight` under the pointer when greyed; how the description breaks; the reason belongs to the accessible name.
  - Thing tile keeps: name in `text-strong`, broken between words, and the reason.
  - Explanation button keeps: it is not a „plakietka” (no decision's binding sentence says it).
  - Tutorial keeps: the shadow (D-40 only says it "may" cast one, no test) and the reason.
- Closing paragraph rewritten to both halves of the rule; it also names decision, invariant, rule and test as places that release an entry.
- No `### ` line, field or heading changed; all hunks are inside this slice's range.

## Lengths (Unicode characters)

| | before | after |
|---|---|---|
| whole file | 182 748 | 173 860 |
| general rules | 133 123 | 124 235 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` (background, 19.4 GB free) — exit 0, 2 tests OK.
- `git diff -U0` of the styleguide read whole (before the commit, against the slice's base).
- Not run: the full suite (the cycle's run).

## Own-work check

Requirement most at risk: every removed sentence is in the list with a place covering its cases. Check: subtracted every listed quote from the old text of the edited range and read the remainder. What remained is only paths, identifiers and the sentences kept. It does not prove that each place covers each case; that is judgement, and these are the closest calls for a reviewer:

- value cell, note in `text-secondary`: no test; rests on D-337 (note in grey) together with D-40 (a note is `text-secondary`).
- gear tile, „at most one chosen”: the character-gear-pick case „a second touch of the chosen tile closes the pick…” checks the pick moving between two tiles.
- tutorial, „a button is not disabled”: rests on the reason on the kitchen-sink page (a state that does not apply).
- tutorial, phone layout (frame not wider than the page, text breaks, touch target): D-396 and rule Hints of the tutorial; no test of its own.
- pick cell, frame `dashed` as a keyword with no new value: D-43 and the greyed-look test.

## Walk

No change of behaviour a user sees: only the styleguide changed.

## Other places that state what changed

Searched: the rule's name in `foundations/`, `tests/`, `.claude/skills/`, `.agents/skills/`, `scripts/`, `guidelines/`; „styleguide” in `src/`; the closing paragraph's wording („odstępuje od (tej) listy”, "departs from the list") over `git ls-files`. Changed: only the rule itself. Only named:

- Comments outside my *Change* that say the reasons are „in the words of the styleguide's rule” (task item 7), while the reasons now stand only on the page: `src/browser/kitchen-sink/sample-parts.tsx:104` (list, pick, number reasons), `src/browser/kitchen-sink/tile-kind-samples.tsx:16`, `:56`, `:91`; `src/browser/kitchen-sink/run-control-samples.tsx:39` to be checked (its entries are not of this slice).
- `guidelines/styleguide-browser-view.md`, rule The kitchen-sink page, „z powodem, dla którego nie dotyczą (reguła States of shared controls)” about the tutorial step and window: the rule now gives only the general statement, no reasons of theirs. Outside this slice's range; still true in general.
- `tests/view/saved-game-controls.test.mjs:212` cites the rule for focus after a wait; that sentence stays.

No repeated code taken over.

## Reaches beyond the dispatch

- `tests/view/shared-controls.test.mjs`, `tests/view/knowledge-controls-look.test.mjs`, `tests/view/character-gear-pick.test.mjs`, `tests/view/tutorial-step.test.mjs` (cases read), names of cases in `tests/view/rule-pick-view.test.mjs` and `body-row*.test.mjs` — to find the assertion that holds a sentence.
- `src/browser/styles.css` (rules of the tiles, pick cell, value cell, step) and `src/browser/kitchen-sink/control-samples.tsx` — to see what a test must catch and what the page shows.
- `foundations/decisions.md` D-504 (inside a range printed with D-503 and D-505); D-509 and D-450 were in *Read*.
- `guidelines/styleguide-browser-view.md` outside the range: rules Contrast of every pair and Hints of the tutorial (is the shadow of a step said elsewhere), and the lines that cite this rule.

## Working copies

`.runs/executor-3/` held a one-off edit script, a coverage script, its output and the test log; no worktree or clone. Removed.

## Unread material

The files and ranges of *Read* were read. Long outputs of some of them were shown cut in the middle and reread in smaller parts; `.the-way/product-guidelines/template.md` was read from line 18, its first 17 lines only as a preview.

## Searches not found or unclear

- A test asserting the shadow of the tutorial step or window: none found.
- A test asserting the colour of a greyed pick cell's reason, of the value cell's note, or the role of a thing tile's name: none found.

## Choices, with the way rejected

- Kept the pick cell's sentence on the chosen look whole rather than cutting the frame (held by D-288) from it; cost if wrong: a few tens of characters.
- Kept sentences whose only place would be a meaning in D-40 (reason of a greyed cell, name of a thing tile); rejected: removing them on the meaning alone. Cost if wrong: two short sentences stay.
- Removed the value cell entry whole, although its hover departs from the list: D-40, D-337 and tests state it (as slice 2 did).

## Problems observed

- The whole file is 173 860 characters after this slice, above 170 000 of D-931; later slices or D-931's „length plus 7000” clause settle it.
