# Slice 9, fix after review-9

Status: done
Fix range: 9fd3cc1013cc9f1c4ae6448ea8acfdf5815162a5..b5cc5274f70a1dda47ddff636ce352adc954f1f1
Branch: task/pierwsza-podroz-s9 (not pushed, not merged)

## Findings

1. Important, fixed. D-281 gains "With no journey of that character, `#/postac/{n}/podroz` opens the screen Postać of that character." The code is unchanged.
   - Rationale: the clause saying only the two addresses above fall back to a nearer one now says the address of a map off the list is none of those for which a nearer screen is named.
   - Rejected: the existing "unknown" line for the journey addresses now names the fallback too.
   - Verification: the sentence "No invariant and no test checks the two addresses of a journey." is removed. The two tests of the journey addresses quote both journey sentences by `decision:` lines, so no part of those sentences is left unchecked.
   - Check: both test files and the foundation check (below).
2. Minor, left as it is, by the coordinator's direction.

## Foundation entry

- D-281, mark: the cycle's.
- Meaning (English): an address of the screen of a journey for a character with no journey opens that character's screen.
- Meaning (Polish): adres ekranu podróży dla postaci, która nie jest w podróży, otwiera ekran Postać tej postaci.
- Search: the decisions whose Relations name D-281 and the invariant page-address-fragment; none is contradicted by the sentence, none changed. A character that does not exist falls under "any other", as before.

## Other places that state what changed

The doc comment of `resolveScreen` in `src/browser/view/screen-address.ts` already states the fallback. No other place changed.

## Defects left uncorrected

- The Verification of D-1474 says no test checks any part of it; the review assigns this to the plan's closing slice.

## Checks

- `npm test -- tests/view/screen-address.test.mjs`: exit 0, 76 pass.
- `npm test -- tests/view/journey-address.test.mjs`: exit 0, 4 pass.
- `npx prettier --check` on the two test files: clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (run again after a line reflow in the rationale).
- Not run: whole `npm test`, tests/quality, browser tests.

Unread material: none needed beyond what the decision method names; of `elements/decisions/examples.md` the named entries of the-way were not opened. Searches not found or unclear: none.
Choices: the new sentence stands in the paragraph of the journey addresses. Working copies: `.runs/executor-9/` (index, test logs), removed.
