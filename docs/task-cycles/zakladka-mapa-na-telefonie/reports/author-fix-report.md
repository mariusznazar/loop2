# Report of the fix of the review's findings — zakladka-mapa-na-telefonie

## Status

done

## Commits

- `bac1674dc` docs: cite D-1420 for the screen of a map run and mark the tests that hold D-276 (on top of `4e42b2917`; not pushed)

## Findings

1. Fixed. D-1420 stands in *Decision* of „The screen of a map run” in `guidelines/styleguide-browser-view.md`, and in the citation of the sentence on the four tabs under „Two layouts and one threshold between them”.
2. Fixed. A line `decision:` quoting the sentence of D-276 on sections in tabs stands in the four tests named (`run-screen-phone`, `map-catalog`, `tabs-area`, `map-page`), and D-276 *Verification* no longer lists the phone tabs of a map run as unchecked. Its pair of examples stays as it was.
3. Fixed. Rewrapped the comments of the change in `world-area.tsx`, `tabs-area.tsx`, `run-screen-phone.test.mjs`, `run-screen-phone-look.test.mjs` and the styleguide line. Lines `decision:` stay on one line each, and long lines the change did not write stay as they were.

## Files changed (added / removed lines)

- `foundations/decisions.md` 2/3, `guidelines/styleguide-browser-view.md` 3/3
- `src/browser/view/tabs-area.tsx` 8/8, `world-area.tsx` 6/5 (comments only)
- `tests/view/map-catalog.test.mjs` 1/0, `map-page.test.mjs` 1/0, `tabs-area.test.mjs` 1/0, `run-screen-phone.test.mjs` 5/4, `run-screen-phone-look.test.mjs` 2/2

## Checks

- `node scripts/build.mjs`: exit 0.
- `node --test --test-concurrency=2` on `run-screen-phone`, `run-screen-phone-look`, `map-catalog`, `tabs-area`, `map-page`, `world-area` under `tests/view/`: exit 0, 89/89. After the last rewrap of `tabs-area.tsx`, the build again and `tabs-area.test.mjs`: 18/18.
- `npx prettier --check` and `npx eslint` on the changed `.tsx` and `.mjs` files: exit 0; prettier again on `tabs-area.tsx` after the last rewrap: exit 0.
- `foundation_check.py`: 0 errors, also after the last rewrap. `check_instructions.py`: 0 error, 0 warn.
- `python -B scripts/test.py` on `tests/quality/test_function_and_file_size.py`, `test_styleguide_length.py`, `test_guideline_tables.py`: exit 0 each.
- Not run: the whole gate and the browser tests, left to CI.

No walk: nothing a screen shows changes (comments, citations and one Verification field).

## Own-work check

The requirement most likely unmet: each added quotation stands word for word in D-276. `foundation_check.py` compares them and gave 0 errors.

## Working copies

`.runs/author/` (edit scripts): removed.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

none

## Choices

- The added lines quote the whole first sentence of the second paragraph of D-276, since the phone tabs are named near its end. Rejected: a shorter quotation from its start, which would not reach the part each test holds. Cost if wrong: a later edit of the sentence touches four lines.

## Defects left uncorrected

none
