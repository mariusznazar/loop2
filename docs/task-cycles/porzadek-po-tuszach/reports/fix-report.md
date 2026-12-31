# Fix report — porzadek-po-tuszach, findings of the review of the whole change

**Status:** done

## Findings

1. **No test sees the room a cooking's pieces take in an over-full chest — fixed.** New case in `tests/sim/camp-cooking-pick.test.mjs`, „a chest over its capacity has no room for the portion once the pieces left”: 3 berries and `BALANCE.chestCapacity` moss, expected `{ kind: "full" }`. Seen failing with the reviewer's mutant (`chestRefusal(store, uses, {})` in `camp-pick.ts`): 13 pass, 1 fail, actual a started `cookDish`, expected `full`. The file restored; the case passes. No product code changed.
2. **Uneven comment lines in `chronicle-entries.ts` — fixed.** The paragraph of `lootEntry`'s comment is wrapped again; its words are the same.

## Commits and files

- `0e6fbd0de92a1d1ba576bc5767e722b76137efcd` test: hold that a cooking asks an over-full chest for room — `tests/sim/camp-cooking-pick.test.mjs` +13 -0
- `29637ccba212ed775e97cfe4e48b43b9f813c66f` style: wrap the comment of the loot entry again — `src/browser/view/chronicle-entries.ts` +3 -3

The fix range is `24fa1dd894bf9f5889118bee6e8f73725702a9b1..29637ccba212ed775e97cfe4e48b43b9f813c66f`. Neither file is in `neighbour-files.txt`.

## Checks

- With the mutant: `node scripts/build.mjs` (0), `node --test tests/sim/camp-cooking-pick.test.mjs`: 1 fail, as above.
- Restored: `node scripts/build.mjs` (0), `node --test --test-concurrency=2 tests/sim/camp-cooking-pick.test.mjs tests/view/chronicle-loot.test.mjs tests/view/chronicle-entries.test.mjs`: 45 pass, 0 fail.
- `prettier --check src tests`: clean. `eslint` on the two files: 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Not run: the full gate and the other tests (CI on the request); `sweep` again, since the only product file changed differs in a comment.

## Defects left uncorrected

none

## Other places that state what changed

none: the fix adds a test case and wraps a comment, and alters nothing a file states.

## Working copies

`.runs/author/` (a backup of `camp-pick.ts` and a build log): removed.

## Reaches beyond the dispatch

`.the-way/task-cycle/change/fix.md`, which the method names for this variant.

## Unread material

none

## Searches not found or unclear

none
