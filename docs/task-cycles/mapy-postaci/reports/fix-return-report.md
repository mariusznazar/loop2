# Report of the fix of the return step's finding: mapy-postaci

## Status

done

## Commits and files

Commit `39579169f` test: :white_check_mark: hold that a pick in the card leaves the pick of the whole team alone (on `db960cc21`).

| File | Added | Removed |
|---|---|---|
| tests/view/maps-who.test.mjs | 7 | 0 |

## The finding

1. **A pick in the card and the pick of „Cała drużyna” (D-1015).** The finding holds. The case „each opening of the page of a map …” now ends as the reviewer's way gives: with Ola picked in the card for „Cała drużyna”, Ola picked over the maps, Kuba picked in the card, and the return to „Cała drużyna” expecting Ola. D-1015 and its *Verification* „none” stand as they are, since the part is now held. The product code is unchanged.

## Checks

More than 5 GB free before the run, 2 processes.

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/view/maps-who.test.mjs` with the leak (`setTeamPick` added to the page's pick) in the built `card-pick.js` | 1: 12 passed, 1 failed |
| the same on the built code (13 of 13) | 0 |
| `npm run build` | 0 |
| `eslint tests`, `prettier --check tests/view/maps-who.test.mjs` | 0 each |
| `foundation_check.py` | 0 errors |

Not run: every other test, since one test case changed; `npm test` is CI's. The reviewer's probe script was read, not run: its way of breaking the built code is repeated above.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/author/` (the breakage script): removed. The breakage was made in the built `dist/` and restored by the same script.

## Other places that state what changed

none: a case of a test grew, and no file states what it covered before.

## Defects left uncorrected

- `src/browser/view/card-pick.ts`, the head comment of the module cites D-329 alone, while what a pick does with a character picked over the maps is D-1015's.

## Unread material

none

## Searches not found or unclear

none

## Choices

| Choice | Rejected way | Cost if wrong |
|---|---|---|
| lengthen the existing case | a case of its own | a longer case |

## Problems

None.
