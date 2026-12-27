PASS 34abf07881c9e9f462848d5e5335c541f254d2fb

Review of the fix, range `5bbcecf109382d7077699ae52ab6ce04fcf349e7..34abf07881c9e9f462848d5e5335c541f254d2fb` (one commit, 5 files, +56/−17). Both blocking findings are fixed. One Minor finding remains, with no code change due. New: 2 Minor. Nothing blocks.

## The findings of the findings file

| Finding | State | Evidence |
|---|---|---|
| 1. New test file missing from `stryker.config.json` (Important) | **fixed** | The file is in `tap.testFiles`; `python -B tests/quality/test_mutation_test_selection.py` exits 0. |
| 2. Focus falls to the page when the chest changes by itself (Important) | **fixed** | My probe, 2 of 2 failing before, passes 2 of 2 on a build of the new head. The two new view tests hold both cases: with the kept tile never set, 4 tests fail. A chest that empties altogether also gives the focus to the tab. jsdom evidence; not repeated in a real browser. |
| 3. No test of one piece (Minor) | **fixed** | `count <= 1` makes 2 tests of `tests/sim/chest-discard.test.mjs` fail and `held <= 1` makes 1 fail; both survived before. StrykerJS on `chest-discard.ts`: 37 killed, 3 survived, all three the `events: []` I had classed as of low value. |
| 4. Comment over the wrong test (Minor) | **fixed** | The comment stands over its test again. |
| 5. No measurement for the rebuilt gear functions (Minor) | **remains**, blocks nothing | It needs no code change, only a sentence in the request for the merge, which does not exist yet. The author agrees with the finding. The handoff says a full `progression` of the change is now running; as told, I did not touch or judge it. |

The author contests none of the findings.

## New findings in the fix diff

### Critical, Important

None.

### Minor

**6. No test holds that focus outside the details stays where it is.**
- Place: `src/browser/view/chest-grid.tsx`, the condition `document.activeElement !== document.body` in the first `useLayoutEffect`.
- Reason: the rule used to run only after the player's own throwing out. Now it runs whenever the details close by themselves, so this condition alone keeps an earning loop from pulling the focus of a player who stands elsewhere on the screen.
- Evidence: with the condition removed from the built file, `tests/view/chest-discard.test.mjs` and `tests/view/headquarters-screen.test.mjs` all pass. The code is right: in my probe, focus on the tab „Drużyna” stays there. Dropping the kept tile when the player leaves the tab is held by no test either.
- Fix, if wanted: one case with the focus on another control while the item goes.

**7. Where another piece of the same kind takes the place of the one that went, the focus goes to that piece's tile, not to the tab.**
- Place: the same block, `tile.isConnected`.
- Reason: the tiles of pieces are keyed by kind and place, so with two different clubs, when a loop takes the first, the second is drawn in the same element, which counts as the tile that opened the details. The styleguide says „Gdy kafla, który otworzył szczegóły, już nie ma, fokus bierze zakładka „Skrzynka””.
- Why only Minor: focus stays in the chest, on the neighbouring thing, so the rule's purpose is met. A throwing out of a piece already behaved so before the fix.
- Evidence: `reports/review-fix-probe.test.mjs`, case "other club left", prints the tile „Tłuk — 13/22 ciosów” as the focused element.

## Declined to judge

- The running full `progression` measurement, by the handoff.
- The focus in a real browser and with a screen reader.

## Checks run

| Command or method | Result |
|---|---|
| Type check and build of the browser code at the new head (`tsc -p tsconfig.browser.json`), in my copy | exit 0 |
| `python -B tests/quality/test_mutation_test_selection.py` | exit 0 |
| `python -B tests/quality/test_function_and_file_size.py` | OK |
| `node --test` of `review-whole-focus-probe.test.mjs` | 2 pass |
| `node --test` of `review-fix-probe.test.mjs` (it prints where focus stands and asserts nothing) | other piece at the same place: its tile; emptied chest: the tab; focus elsewhere: stays; tab left: the tile, as `over-screen.tsx` gives it |
| `node --test --test-concurrency=2` on view chest-discard, headquarters-screen, over-screen, shared-controls, knowledge-kind-tab, and sim chest-discard | exit 0, 312 pass |
| Three hand-made faults in the built `chest-grid.js`, two in the built `chest-discard.js` | kept tile never set: 4 fail; condition on the focus removed: none fails; kept tile not dropped at leaving the tab: none fails; the two one-piece faults: 2 and 1 fail |
| `stryker.js run --concurrency 2 --mutate "src/browser/sim/chest-discard.ts"`, with the committed configuration | exit 0, score 92.50 % |

To repeat a probe: put it two directories below the worktree's root, with `dist/` built, and run `node --test <path>`.

Not run: `npm test` whole, left to CI by the dispatch; ESLint, Prettier and the foundation check, which the author reports as exit 0 and I did not repeat; a real browser.

## Long commands

The StrykerJS run above took 17 min 40 s with 2 processes, while the full `progression` measurement ran on the same computer. Most of it was the first pass over all simulation tests, which runs them one after another. The same tool took 9 min 7 s in the earlier review.

## Reaches beyond the dispatch

- `src/browser/view/over-screen.tsx` and `src/browser/view/tab-closers.ts`: whether the other ways of closing give the focus back before the new rule runs. They do.

## Working copies

- `.runs/review-whole/fix`, a detached worktree of the new head: its link to `node_modules` removed first, then the worktree, then `git worktree prune`.
- `.runs/review-whole`: removed. Nothing remains.

## Unread material

None.

## Searches not found or unclear

None.
