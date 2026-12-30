PASS 368d64818cf94b11f26620fbd6595c72803fa0d4

Reviewed: the fix `82adf9b75..368d64818`, two commits, against `review-whole-findings.md`.
Counts: 0 blocking, 0 Minor, 0 out of scope. All four findings are fixed; the author contested none.

## Findings of the findings file

**1. The row of saplings in the background cannot be seen (Important): fixed.**

- The layout `forest5` now has 29 trees. The row stands on lines 106-111, where light snow takes 0.55 to 0.32 of a tree's colour; six trees stand nearer at the sides, on lines 113-116. No tree stands farther than line 106.
- The author's new screenshots of the running game, computer and phone, show the row from edge to edge, the nearer trees at the sides and an empty clearing. That is what To do 4 asks for and close to variant a) of the mock-up.
- The rules of a layout, the two moved plaque points among them (40,80 and 298,80), hold in `tests/view/scene-landscape.test.mjs`. Nothing in the scene looks like a prop to gather.
- The new comment over the layout is right: in light snow the fog is whole from about line 99.
- The author says openly that no test guards a layout against the fog. The finding did not ask for one.

**2. A count left behind (Minor): fixed.** `tests/view/map-lines.test.mjs:87` says 44. No "43 maps" is left in `src`, `tests`, `.claude`, `foundations`, `guidelines` or `README.md`.

**3. A comment over the wrong map (Minor): fixed.** In `tests/sim/kept-out-items.test.mjs` the comment stands right over `forestCrossroads`.

**4. Comment lines left unwrapped (Minor): fixed.** Both named blocks are wrapped again, and two more in `balance/character.mjs`. Their wording is unchanged, and no code line of `balance/` changed.

## New findings in the fix

None.

## Declined to judge

None.

## Checks run

All in my own copy of 368d64818.

| Check | Result |
|---|---|
| `git submodule update --init -- .the-way`, `npm ci` (through the queue), `npm run build` | exit 0 each |
| `node --test --test-concurrency=2` on the files named below | exit 0, 217 passed, 0 failed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold |
| `npx prettier --check` on the changed files | exit 0 |
| `review-whole-fog.mjs` with a count of the trees on each line | the fog shares given above |
| The two new screenshots, looked at | the row shows in both layouts |

Test files: in `tests/view` scene-landscape, those matching map-landscape, forest-variants, scene-frost-contrast, scene-stage-landscape, drawings-list, map-lines; in `tests/sim` kept-out-items, map-landscapes; `tests/scene-stills.test.mjs`; in `tests/balance` craftwork, dishes.

Not run:

- The full gate and `tests/browser/`: left to CI.
- The game in a browser: I judged from the author's screenshots. The frost measured anew (3.09:1), and the views with a campfire and with the full streak, are the author's word; the frost test passes.
- A plaque of a discovery on the new trees in the game: neither the author nor I looked. The test holds its points.

Commands over 15 minutes: none.

## Reaches beyond the dispatch

- The two new screenshots, from the public repository of screenshots: to judge finding 1.

## Working copies

- `.runs/review-fix/head`, a worktree of the head: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-fix`: removed.
- Kept beside this report: `the reviewer's screenshot of the scene after the fix (computer layout, kept beside the working record only)`.

The reviewed worktree is clean and on the same head.

## Unread material

none

## Searches not found or unclear

none
