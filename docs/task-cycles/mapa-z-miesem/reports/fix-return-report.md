# Fix of the review of the return step

**Status:** done

Head before: f02166c6f; head after: 80b76f74e3095030cfabfbf0f87133f761f4df04. Not pushed.

## Finding 1 (Important, D-1331): fixed

Of the two ways the review gives, the test: a case in `tests/view/order-maker-warning.test.mjs` draws the card of „Las — wykrot” for a mage, reads the sentence in `.send-card .trip-warning` and its colour `var(--warning)`, and carries the line `decision:` of D-1331. The card and the role are now held, so *Verification* of D-1331 stays as it is (unchecked: ability and not the archetype's name, and that sending stays allowed). The log is not changed.

## The same shape in the other *Verification* fields

Looked at where a removed part names something shown on a screen. D-19 and D-302 already have drawn tests. Two had a sentence held by pure functions and by drawn tests of other cases only; each got a drawn case:

- D-1027 (the stew under health and its explanation), `stew-dish.test.mjs`: the drawn body row holds the line under „Zdrowie” alone, and the opened explanation names it.
- D-1094 (the page of a map with those fed), `fed-map-lines.test.mjs`: the drawn page of „Las — wykrot” holds the count, the row of „Teren” and the bar.

The other removed parts (D-144, D-466, D-1023, D-1028, D-1091, D-380, D-1330) speak of the simulation or of the maps' data, where their tests stand. D-1093 names its unchecked part and was not changed.

## Seen failing

Each new case with the built file broken for a moment (`node --test <the file>`, one case fails, the others pass); the build was restored and rebuilt.

| Break | File of the test |
|---|---|
| `send-card.js`: no sentence of `cannotMakeSentence` on `forestUprooted` (probe 1 of the review) | `order-maker-warning.test.mjs` |
| `body-row-cells.js`: no dish line in the cell of health | `stew-dish.test.mjs` |
| `map-page.js`: the row „rysie” left out of „Teren” | `fed-map-lines.test.mjs` |

## Commit

- 80b76f74e test(view): draw the warning of the card, the line of the stew and the page of the lynxes (3 test files, +84 -2)

## Checks

| Command | Result |
|---|---|
| `node --test --test-concurrency=2` on the three files | 22 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `prettier --check`, `eslint` on the three files | pass |

Not run: the full set and `tests/quality` (CI on the new head).

## Left, as told

The two Minor findings (no case of the wanderers eating „gulasz”; „the cook's map” at line 78 of both copies of `loop2-balance`), for the request's description.

## Rest

- **Defects left uncorrected:** none beside the two Minor findings.
- **Other places that state what changed:** none; the change adds tests. The header comment of `order-maker-warning.test.mjs` is brought to its new case.
- **Reaches beyond the dispatch:** none.
- **Working copies:** a probe backup and an edit script directly under `.runs/`, removed.
- **Unread material:** none.
- **Searches not found or unclear:** none.
