PASS d1aab0ead840af1d639587bd78ac00c093f54ccd

Review of the fix of the Important finding of the second report, range `7903f9bf..d1aab0ea`.

## Critical, Important

None.

## The finding

**Important 1, no test holds that a character's picture shows its own archetype: fixed.** Three new cases put a craftsman on the screens and compare the drawn files with the four of its starting figure. In a built working copy I made each place draw `elementalMage` alone and ran the three test files each time. Unchanged, 182 of 182 pass.

| Place drawn as the mage | Result |
|---|---|
| picture band, `camp.js` | exit 1, the case of the picture band and the card |
| card on Siedziba, `team-cards.js` | exit 1, the same case |
| header card of Postać, `character-screen.js` | exit 1, the case of the header card and the slots |
| slots of Postać, `character-figure.js` and its caller `character-gear.js`, each alone | exit 1 both, the same case |
| tile of the send card, `send-card.js` | exit 1, the case of the tile |
| the shared picture, `character-portrait.js` | exit 1, all three cases |

In each run no other test failed.

- *Verification* of D-445, D-446 and D-550 now agrees with the tests: the part is held, so it is rightly not named as unchecked, and the pairs may stay out (WAY-419). The new cases carry `decision:` lines of the three.
- The range changes three test files, 78 lines added and none taken away. No product code, no foundation entry and no existing assertion changed, as the round was bounded.
- The first review's wish for the request stands: name these tests, and put the hem of the leather kaftan and the hidden shield before the human.

## Minor

None new. The one of the second report, a worn name that ends in `-parts`, was outside this round and stays.

## Declined to judge

None.

## Checks

On `d1aab0ea`; those that need a build ran in the working copy.

| Command or method | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on the three changed files | exit 0, 182 passed |
| Seven changes by hand in the built views | each caught, as above |
| ESLint and `prettier --check` on the three files | exit 0; clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold in 973 files |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |

Not run: `npm test` whole (left to CI); the mutation tool, since neither the simulation nor its tests changed.

## Checks longer than 15 minutes

None.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-whole-3/`, a detached worktree of the head with a link to the reviewed worktree's `node_modules`. Removed: the link first, then the worktree, `git worktree prune` and the directory. `node_modules` still has 274 entries and `git status` is clean.

## Unread material

none

## Searches not found or unclear

none
