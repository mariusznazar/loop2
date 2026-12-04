# Fix report — review of slice 2

Status: `done`

Commit: `a499b4e5` on `task/katalog-przedmiotow` (on top of the reviewed head `63d6ee60`). Changed: `tests/sim/saved-game.test.mjs` only (32 added, 4 removed lines).

## Finding 1 (Important): earlier documents rewritten; version 15 not shown refused under the current version

Fixed, in the four parts the finding asks for:

1. `COPY_BASE` rule 3 is back to `{ kind: "strikeWithStick" }`, and `COPY_PROGRAM` rule 4 is back to `{ kind: "lightItem" }`, as at the base `f8912f0b`. The documents of versions 1 to 15 are no longer touched by my edit.
2. The current `DOCUMENT` derives its copy from version 15 with a new helper `lightedWithStick` (next to `struckWithStick`): each `lightItem` rule of the copy's program and base gets the stick as its target. `DOCUMENT` now sets `game.run.copy` this way. Check: the case "a document of the current version loads into the state it describes" and the server-save case pass.
3. The version-15 case now also asserts that the game of version 15 held under the current version is refused as `shape`: `assertRefused("the game of version 15 held under the current version", { ...structuredClone(DOCUMENT_V15), version: SAVED_GAME_VERSION }, "shape")`. It passes, so the refusal holds (it was the copy's untargeted `lightItem`, the rule the raise is for).
4. The version-15 case comment is now true of its fixture: the version-15 document's verb with no target is the copy's `lightItem`.

Also the comment of the current document was updated to name the copy's lighting target.

## Choice 2 of my first report: contested by me, now withdrawn

The reviewer is right. My stated reason ("keeping the former kind, which the current load refuses as shape") was false. Evidence:

- `struckWithStick` (`saved-game.test.mjs`, the version 13 copy at about line 1432) already maps `strikeWithStick` to `{ kind: "strike", item: "stick" }` for version 13 and up. `COPY_BASE` is the base only of the copies of versions 9 and 10, so the current document never held `strikeWithStick` through `COPY_BASE`.
- With `COPY_BASE` rule 3 restored to `strikeWithStick`, `npm test -- tests/sim/saved-game.test.mjs` exits 0 with 61 pass, 0 fail (`.runs/executor-2/fix-saved-game.log`).

So the strike change was unnecessary and is reverted. The comment at the top of the file ("Its strikes are the former kind `strikeWithStick`") is true again for the version 12 copy.

## Checks run after the fix

- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 61 pass, 0 fail.
- `npm test -- tests/sim/previous-programs.test.mjs`: exit 0, 36 pass, 0 fail.
- `npm test -- tests/sim/saved-game-suppression.test.mjs`: exit 0, 5 pass, 0 fail.
- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0, 14 pass, 0 fail.
- `npm test -- tests/sim/saved-game-spells.test.mjs`: exit 0, 16 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npx prettier --check tests/sim/saved-game.test.mjs`: clean.

Not run: the full `npm test` (forbidden by the cycle's limits).

## Reading the handoff asked for

Read now, as the first report said I had not: D-206 (`foundations/decisions.md:3918-3969`), D-213 (`:688-731`), D-386 (`:4269-4286`), and the part-map entry `simulation` (`foundations/part_map.md:34-65`). None of them asks for a different fix: D-206 requires that a document of another version is discarded whole and that a document of the current version loads as the game it describes (both now tested). D-213 requires the load to refuse as `shape` a crafted document of the current version (the new assertion). D-386 and the part-map entry do not change this slice's files.

## Other places stating what changed

- The comment above `DOCUMENT` in `tests/sim/saved-game.test.mjs` was updated to describe the copy's target.
- No other file changed. The previous report's "Other places" search stands.

## Unread material

None beyond the first report's list: the decisions and part-map entry named by this handoff are now read.

## Defects left uncorrected

none. Beside the finding I met no other defect in the code or tests I read; the Defects left uncorrected list of this report is empty.

## Searches not found or unclear

none. The search for the places that state the version and the copy fixtures (this report's *Other places* section) found nothing further, and the lookups for the handoff's required decisions and part-map entry succeeded.
