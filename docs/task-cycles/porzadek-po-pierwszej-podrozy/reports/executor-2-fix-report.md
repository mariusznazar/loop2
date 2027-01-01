# Fix of the review's findings of slice 2 — report

**Status:** done

**Commit:** `050db239b` on `task/porzadek-po-pierwszej-podrozy--slice-2` (on top of `55faecc80`), not pushed.

## Findings

### 1. The scene works out the land of the journey's character by itself — fixed

`sceneMapOf` in `src/browser/view/map-landscape.ts` now calls `journeyStanding(run)` and imports it in place of `journeyTile`. Shown by a search of `src` for `journeyTile\b`: the callers left outside `journey-tiles.ts` (`ground.ts`, `journey-world.ts`, `saved-game.ts` in `journeyWorld`, `program-editor.ts`) all ask for the resources of a tile, none for the land the character stands in.

## Files

`src/browser/view/map-landscape.ts` 2/2.

## Checks

- `npm run typecheck` exit 0; `npm run build` exit 0.
- `node --test --test-concurrency=2 tests/view/map-landscape.test.mjs tests/view/journey-scene.test.mjs tests/view/journey-scene-host.test.mjs`: 16 of 16 pass.
- ESLint and Prettier `--check` on the changed file: exit 0.
- No new test: no behaviour changes.
- The other tests of the slice were not run again; no file they were picked for changed.
- The `sweep` comparison named in `executor-2-report.md` is still not run; this fix touches the view only.

## Other places that state what changed

Searched `src` for `journeyTile\b` and for `revealedTile(` with the character's tile: the one other hit, `scene-picture.ts`, reads the resources. No text states which function the scene calls. No code was repeated.

## Defects left uncorrected

none

## Working copies

The directory junction `slice-2/node_modules` to the task worktree's `node_modules`: made for the build and removed; the target is intact. One edit script went to the session's scratchpad.

## Unread material

none of what the fix dispatch names: the findings file and `fix.md` read whole, `map-landscape.ts` read whole.

## Searches not found or unclear

none
