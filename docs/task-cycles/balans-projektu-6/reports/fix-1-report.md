# Fix 1 — Minor findings of the review of the whole change

**Status:** done

**Commit:** `7be0d092c` docs: :pencil2: correct the forge's wolves and wrap the instrument's comments (on bc6e438cc)

Files (added/removed): `balance/cli.mjs` 3/3, `balance/progression.mjs` 13/12,
`src/browser/sim/data/map-rows-furnace.ts` 4/4, `tests/sim/furnace-maps-two.test.mjs` 1/1.

## Findings

1. **Fixed.** The comment of „Zbocze — kuźnia pod granią” no longer compares with Las — wilczy trop: "The wolves come
   often, since the breastplate takes their hides, which do not come from the chest either." The numbers are unchanged.
   The test name in `tests/sim/furnace-maps-two.test.mjs:64` stated the same false sentence ("has the wolf of Las —
   wilczy trop") and now says "has wolves that come often"; its assertions are unchanged.
2. **Fixed.** The comment above `runProgression` in `balance/cli.mjs` and the header paragraph of
   `balance/progression.mjs` are rewrapped. The comment of `fullCounting` now says that a full measurement opens this
   counting for every map, and one narrowed to maps for the named maps only, the others being counted by
   `quickCounting` (checked against `countingBy`). The header of `progression.mjs` keeps one short line rather than
   rewrapping the rest of the paragraph.

## Checks

- Before the commit, `esbuild --minify` of each of the three changed source files, HEAD against the worktree, compared by
  sha256: identical for all three, so only comments changed in them.
- `node scripts/build.mjs`, then `node --test --test-concurrency=2 tests/balance/cli.test.mjs
  tests/balance/progression.test.mjs tests/sim/data.test.mjs tests/sim/furnace-forge.test.mjs
  tests/sim/furnace-maps-two.test.mjs` (both through `heavy.py --free 5`): exit 0, 176 of 176 passed.
- After the test was renamed, `node --test tests/sim/furnace-maps-two.test.mjs`: 6 of 6 passed (exit code not printed,
  the output was piped).
- `npx prettier --check` and `npx eslint` on the four changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: "0 errors".
- Not run: the other test files that read `balance/` or the furnace maps (the changed source differs in comments only),
  `tests/quality`, the whole set (the cycle's run), any measurement. The fingerprint of the instrument changes for saved
  results only; no measurement is repeated, as the handoff says.

## Other places that state what changed

Searched (`git ls-files` without `.the-way`, `rg`): "come(s) as often as", "as often as on Las", "every map it is opened",
"tak często jak", "wolf of Las", "as often", "wolves come". Found one place stating the forge's old equality, the test
name above, and changed it. The other hits speak of other maps or other things.

## Defects left uncorrected

none

## Working copies

none made (`.runs/fix-1/` not created).

## Reaches beyond the dispatch

- `balance/progression.mjs` `countingBy` (found by search), to verify the new sentence of the `fullCounting` comment.
- `tests/sim/furnace-maps-two.test.mjs`, for the test name.
- the author's private rule on git, before the commit (the user's rule).

## Unread material

The method asks for each changed file to be read whole. `balance/cli.mjs` I read only at lines 740-820 and
`balance/progression.mjs` only at lines 1-440 (plus search hits); the changes are comments within those ranges.
Everything the handoff names was read whole.

## Searches not found or unclear

none

## Choices

- Finding 1: say only that the wolves come often and why, not the number 0.05; the number stands in the row below and a
  copy in the comment would go stale the same way. Cost if wrong: a one-line comment edit.
