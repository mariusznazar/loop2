# Report of the executor of slice 1

**Status:** done with concerns

## Commit and files
- Commit `89bba296` `refactor: :recycle: move the clothing and the shield rows out of items.ts` (base 8d8aa9fb, not pushed).
- Commit `3f28deff` `docs: :memo: name both files of the items' rows in the comment on the gear places`: `src/browser/sim/data/gear.ts` +1 -1, **changed outside the slice's Change**, on the orchestrator's instruction. After it: `npm run typecheck` 0, `prettier --check` on the file 0.
- `src/browser/sim/data/items-worn.ts` +133 (new; `WORN_ITEMS ... as const`, no import)
- `src/browser/sim/data/items.ts` +2 -127 (import and `...WORN_ITEMS` at the same place)
- `guidelines/coding-content-data.md` +1 (row of the new file)
- Size after the move (lines that are not blank or comment, rough grep count): items.ts 619, items-worn.ts 127.

## Concern
The `satisfies` of `items.ts` covers the types of the spread rows but no longer rejects an unknown key in them. TypeScript checks excess properties only on a literal written in place. Probes: `bogusKey: 1` added to the fiberCap row in `items-worn.ts`, `npm run typecheck` exit 0; the same key added to an inline row of `items.ts`, exit 1 (TS2353, `does not exist in type 'ItemRow'`). So a misspelled optional field (for example `patch` or `drawn`) in a worn row would now pass the type check. Both probes were reverted. I did not change the shape: the slice's Goal asks for plain `as const` literals with no import from `items.ts`. A way to restore the check, if wanted: move the row type to a third file that both import (it needs `ItemDef`, so the types of items.ts would move too).

## Checks
| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/data.test.mjs` | 0 |
| `npm test -- tests/sim/pieces.test.mjs` | 0 |
| `npm test -- tests/sim/former-names.test.mjs` | 0 |
| `python .../heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` (2 tests, 17 s) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `prettier --check` and `eslint` on items.ts and items-worn.ts | 0, 0 |

No test was written first: a pure move. Not run: the full suite (the cycle's run).

## Own-work check
Requirement most likely to be missed: order and every value of the items unchanged. I bundled with esbuild the `items.ts` of the base and the new one and compared the two `ITEMS`: 33 items, identical `JSON.stringify` (which holds order and values), identical key order. Exit 0.

## Walk
The slice alters no behaviour a user sees: the game reads the same `ITEMS`, as the comparison above shows.

## Choices
- Name `WORN_ITEMS`, after the file name; rejected `ITEMS_WORN`. Cost if wrong: a rename.
- The rows' comments moved unchanged with them.

## Reaches beyond the dispatch
- Search of the repository for `items.ts`, and `README.md` lines 41-93, to find places that say where item data stand.

## Working copies
`.runs/executor-1/` (bundles of the base and new items, logs, probe copies); removed.

## Other places that state what changed
Searched outside `.the-way`, `foundations`, `.runs`, `node_modules`, `docs` for `items.ts|WORN_ITEMS|items-worn|ITEM_ROWS`, and in `foundations` for `items.ts` (no match).
- Changed: `guidelines/coding-content-data.md`, table of files.
- Changed outside my Change (sent back to it by the orchestrator): `src/browser/sim/data/gear.ts:21` now names `fits` in items.ts and items-worn.ts (commit `3f28deff`).
- Still true, unchanged: `README.md:91` (the bandage's icon title is in items.ts); `tests/view/icons.test.mjs:258` and `tests/sim/run-record.test.mjs:6` (order of the data in items.ts, which the spread keeps); `src/browser/sim/data/branches-of-making.ts:16` (marks of binding are on weapons, which stayed).
- Code taken over: none (moved, not copied).

**Unread material:** none. (`foundations/part_map.md` read by the named range 37-54.)

**Searches not found or unclear:** none.
