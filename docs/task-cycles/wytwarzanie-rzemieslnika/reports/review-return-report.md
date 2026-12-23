PASS de19ef789821a913380ea41c46d8019f42e525b9

# Review of the return step (34f0ec7a..de19ef78) and of the last slice's change (634d0a95..34f0ec7a)

No product code changes in either range: tests, a reference program's take list, `stryker.config.json` and two *Verification* fields.

## Critical

None.

## Important

None.

## Minor

1. **D-467, *Verification* (`foundations/decisions.md`, D-467): one part of the clothing and shield sentence has neither a test nor a pair, and the entry does not say so.** The binding sentence puts these words "in the same places of the screen Postać and of the chest", and for the chest the entry names two places, "the name and the details". The clause `tests:` rightly claims only the tile in the chest. The details are tested for a club, a hatchet and a flint, not for clothing or a shield. The base did not cover this part either, so nothing was lost (WAY-419 does not apply), and the details and the tested words share one function, `pieceNumbers` in `src/browser/view/gear-lines.ts`, so the risk is small. Fix: one assertion on `.item-details-piece` for a cap or a shield, or name the part in the lead sentence of the pair. Evidence: search for `item-details-piece` and for the clothing kinds in `tests/view/`.
2. **D-467, *Verification*: the flint in the backpack of a map run has a `violates` example and no `complies` one**, although the lead sentence now names that part. The meaning is clear, so this is form only (WAY-364). Fix: "the badge of the backpack giving the number of flints alone".
3. **`tests/sim/catalog-wearables.test.mjs`, the test "a maker above the fourth level of clothing…": the piece drawn at 35 practice is still held in a variable named `fourth`.** The renamed title and comment say it is above the fourth level (35 is the fifth: thresholds 3, 8, 15, 25, 40). A reader meets two statements in one test. No effect on what the test checks.
4. **`tests/view/flint-price.test.mjs:1` cites D-560 for "the price … as the view writes it"; the words "1 użycie krzesiwa" are given by D-363.** The moved test has no `decision:` line, as before the move, so a search for the tests of D-363 misses it. Other tests in `tests/view/rule-picks.test.mjs` and `program-editor.test.mjs` hold the same words, so no protection is lost.

## What was checked and holds

- **D-455:** the lead sentence now matches its pair. `tests/sim/gear-state.test.mjs` covers „Zasil”, „Zapal”, the cap and „Zapas poniżej” with a stick in the main hand; no test in `tests/sim/flint.test.mjs` puts a stick there. The kept part is untested, as the entry says.
- **D-467:** the removed example („Czapka z włókna” on Postać) is held by an exact assertion in `tests/view/wearable-words.test.mjs`, in the line, the pick header and the tile name; the chest tile and the shield are asserted too. The new `decision:` lines quote the binding sentence word for word and stand at tests that assert it. No test names a flint in a backpack badge.
- **Comments about the tree of simple tools:** the wearables are grown by clothing in `src/browser/sim/data/skills.ts`; the laid rows put cap and targe into clothing and blade into weapons, as the comment says. The search repeated over tests, sources, foundation and guidelines finds only mentions of the tree as removed.
- **The level comment:** the fourth level of clothing starts at 15 (D-495) and the bonus stops there (D-472): correct.
- **One stick in `forestClearcut2Bandages`:** the comment agrees with the list, with `clearcutMakerGroups` and with the figures given (83.2 % and 83.6 %; 86.4 % and 86.8 % at none and two). I confirmed the 86.4 % and 83.6 % at no stick in both earlier full-run tables. No other text says the program takes no stick.
- **Moved test:** its three assertions are unchanged; no file of `tests/sim/` imports the view any more.
- **`stryker.config.json`:** the three entries complete the list; the selection test passes.
- **Author's walk and own-work check:** no user-visible behaviour changes, which agrees with the diff.
- No invariant test changed; no reserved choice; no trust boundary; no screenshot among the commits.

## Declined to judge

- The choice of one stick and its measured results: settled by the orchestrator, as the handoff says.

## Checks

| Command | Result |
|---|---|
| `git rev-parse HEAD` | the head given |
| `npx prettier --check` on the six test files and `stryker.config.json` | 0 |
| `npx eslint` on the six test files | 0 |
| `python -B tests/quality/test_mutation_test_selection.py` | 0, 1 test |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `node --test --test-concurrency=1`, one file at a time: `tests/view/flint-price`, `tests/sim/flint`, `tests/view/wearable-words`, `tests/sim/catalog-wearables`, `tests/sim/pieces` (10.4 GB free) | 0 each |

The tests ran on the `dist/` already built in the worktree; neither range changes `src/`.

Not run, as the handoff forbids: the full test set, a browser, a balance run. **Unverified:** that every map passes every condition with one stick; the `progression` measurement of the orchestrator decides it, and it is required before the merge.

No command ran over 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-472, D-495, D-363, to judge the level comment and the moved price test.
- `src/browser/sim/data/skills.ts`, `src/browser/view/chest-lines.ts`, `gear-lines.ts` and `item-details.tsx` (passages), tests of the gear, the drop and the chest: whether the parts said to be untested are so.
- `.the-way/elements/decisions/template.md`, the passage on *Verification*: the form of the pair.
- `reports/progression-full-moved.md`, `reports/progression-full-a433af13.md`: rows of Las — wyręb and Las — wyręb II.

## Working copies

None made; `.runs/review-return/` was not created. A temporary test log in `reports/` was removed.

## Unread material

- `task.md`: read in part — the need, the *Settlements to record* and the lines that name D-467; the rest not read.
- `guidelines/testing.md`: lines 50-184 read, the rest by search (levels, the mutation run). `guidelines/coding.md` read whole.

## Searches not found or unclear

None.
