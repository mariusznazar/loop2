PASS 99e71043342b71d5730d03259d7e158a385d4e13

# Review of the fix — slice 13 (8ac0ef0a..99e71043)

Counts: blocking 0, Minor 1 new (and the slice review's Minor still open), out of scope 0.

## Findings file

### 1. Archetype identifiers and words outside `sim/data` — **fixed**

- `tests/sim/content-identifiers.test.mjs` 6/6 and `tests/sim/rules.test.mjs` 6/6, S2 included, on the new head. Both failed on 8ac0ef0a.
- `carried-programs.ts` takes the mage as `CREATED_ARCHETYPE` and the maker from the other archetypes. `carried-notice.ts` builds the sentence from the two words of the data.
- The text the player reads is unchanged. The full-report comparison in `carried-save.test.mjs` holds the words the data gives ("mag", "rzemieślnik"), and `carried-notice.test.mjs` holds the whole sentence with "Mag" capitalised.

## The fix diff

No new Critical or Important finding. No code made for a test's input. The new `throw` in `passedOverWords` depends on the game's data alone, never on the document, so the reader still throws for no saved value. No place outside the diff was found that states what the fix altered.

## Minor (blocks nothing)

- `src/browser/sim/carried-programs.ts`, the comment "The mage is the archetype a character is created with (D-96)": D-96 settles no such thing. The number reads as if a decision tied the mage to the default archetype. It is a choice of this code, which a change of `CREATED_ARCHETYPE` would turn into a wrong word and a wrong set of skills.
- Still open from the slice review, outside the findings file: the comment in `tests/view/carried-notice.test.mjs` says no decision line holds the sentence, while D-563 holds it word for word.

## Declined to judge

- A third archetype would make `passedOverWords` take the first one that teaches what the mage does not: no such archetype exists, and the task asks for none.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/rules.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/carried-save.test.mjs` | exit 0, 45/45 |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 10/10 |
| `npm test -- tests/view/carried-notice.test.mjs` | exit 0, 10/10 |
| `npm test -- tests/view/page-carried-save.test.mjs` | exit 0, 6/6 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `npx eslint` and `npx prettier --check` on the five changed files | exit 0 |

Not run: the full gate, StrykerJS, a browser.

## Reaches beyond the dispatch

- A search of `src`, `balance`, `scripts`, `guidelines` and `foundations` for the report's type and the new field, to find other users of what the fix altered.

## Working copies

- `.runs/review-slice-13/` (test logs only): removed.

## Unread material

- none

## Searches not found or unclear

- none
