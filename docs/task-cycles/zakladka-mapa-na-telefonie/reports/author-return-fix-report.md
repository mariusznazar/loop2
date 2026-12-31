# Report of the fix of the findings of the review of the return step — zakladka-mapa-na-telefonie

## Status

done

## Commits

- `73ad44650` test: check the two tabs of Siedziba in both layouts (range of the change now `fb2698582..73ad44650`; not pushed)

## Finding 1 (D-276, Siedziba's tabs in the computer layout)

Fixed by the first of the reviewer's two ways: the test of the two tabs in `tests/view/headquarters-screen.test.mjs`, which carries the line `decision:` of D-276, now runs its part on which content shows at the widths `COMPUTER` and `PHONE` of the file. The claim of my return report that a test held the part was wrong: the test ran at jsdom's default width alone. `foundations/decisions.md` stays as the return step left it, since the part is now held by a test.

## Files changed (added / removed lines)

- `tests/view/headquarters-screen.test.mjs` 23/16

## Checks

- `node scripts/build.mjs`, then `node --test tests/view/headquarters-screen.test.mjs`: exit 0, 70/70.
- The reviewer's mutation of `dist/browser/view/headquarters.js` (both contents hidden only below 1280 px), with the same test file: 69/70, the test of the two tabs failed with `1400: expected true, got false`. The file restored: 70/70.
- `npx prettier --check` and `npx eslint` on the test file: exit 0.
- `foundation_check.py`: 0 errors.
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py`: exit 0.
- Not run: the whole gate and the browser tests, left to CI.

No walk: nothing a screen shows changes.

## Own-work check

The requirement most likely unmet: the test now fails where the computer layout shows both sections at once. The mutation above showed it.

## Parts and their checks:

D-276, „one section shown at once, in the computer layout and in the phone layout alike” for Drużyna and Skrzynka of Siedziba: the test „the tabs carry under their names the number of characters declined…”, at both widths.

## Working copies

`.runs/author/` (an edit script and a copy of the mutated file of `dist/`): removed; `dist/` holds the built file again.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

none

## Choices

none

## Defects left uncorrected

- `tests/view/character-screen.test.mjs`, the test „the gear and the skills stand as two tabs, one content shown at once…” with its line `decision:` of D-276: it sets no width either, so by reading it holds „Wyposażenie” and „Umiejętności” of Postać as tabs at jsdom's default width alone, not in the computer layout. It is not the change's: the change altered neither that part of D-276 nor its examples, and I did not probe it.
