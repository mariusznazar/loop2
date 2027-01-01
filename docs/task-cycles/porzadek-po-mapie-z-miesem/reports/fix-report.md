# Fix report: porzadek-po-mapie-z-miesem

## Status

Done. All four findings are fixed. Range of the fix: `13f3d5f404190ff2b7703785e08b33d9dfe9cbdb..296e70fbe`, committed, not pushed. The tree is clean.

## Commits

1. `74796e9ef` docs(foundation): :memo: say in D-443 that „Nakarm” also takes what those fed list
2. `ee5708479` docs(sim): :memo: bring the comments on the targets of an action up to date and wrap them
3. `296e70fbe` test(sim): :white_check_mark: hold that one thing no carcass gives is enough to feed those fed

| File | + | - |
| --- | --- | --- |
| foundations/decisions.md | 2 | 2 |
| src/browser/sim/action-targets.ts | 4 | 3 |
| src/browser/sim/data/actions.ts | 2 | 2 |
| src/browser/sim/data/items.ts | 5 | 5 |
| tests/sim/action-targets.test.mjs | 6 | 4 |
| tests/sim/fed.test.mjs | 9 | 0 |
| tests/sim/saved-game-fed.test.mjs | 2 | 1 |

## Findings

1. D-443 says the opposite of the code (Important): fixed. Its paragraph on those fed now says what „Nakarm” takes. The first sentence of the entry is unchanged, and the new paragraph names itself the one exception to it; the many test lines that quote that sentence stay true of what they hold. The quotation in saved-game-fed.test.mjs is now two lines `decision:`, each a start of the new sentence, and the test of a thing put on the list of the lynxes carries a line for the second new sentence.
2. No test of "other food feeds them" (Minor): fixed. A case lays `berry` on the list of the lynxes and expects `couldEverFeed` to be true for the elemental mage.
3. Two unwrapped comments (Minor): fixed, in action-targets.ts and over `TargetProperty` in items.ts.
4. The comment over `itemTargets` in `ActionDef` (Minor): fixed, it now names what `fedLists` adds.

## Foundation entry

D-443, mark: `the cycle's` (no row and no projected entry carries it).

- English: „Nakarm” takes the items that are a food and also the things that the lists of those fed name, which need no property of their own for it.
- Polish: „Nakarm” bierze jako cel przedmioty, które są jedzeniem, a także to, co stoi na listach jedzenia podopiecznych, bez żadnej cechy na wierszu przedmiotu.

*Rejected* gained: "for the things the lists of those fed name, what was weighed is unknown". No other field changed. No new decision number was taken. The search of the foundation and guidelines for „Nakarm”, D-443 and "properties of the items" found no other entry that the new wording makes false; no invariant derives from D-443.

## Checks

| Command | Result |
| --- | --- |
| `npm.cmd run build` (shared queue) | exit 0 |
| `node --test --test-concurrency=2` on tests/sim fed, action-targets, saved-game-fed, feed (queue) | exit 0, 91 of 91 pass |
| `prettier --check` on the changed files other than .md | pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 154 info |

Breaks of `dist/browser/sim/fed.js`, each with `node --test tests/sim/fed.test.mjs`:

- `every(fromCarcass)` turned into `some(fromCarcass)`: exit 1, 18 pass, 1 fails.
- The condition of that line turned into `if (false)`: exit 1, 18 pass, 1 fails.
- Restored: exit 0, 19 of 19 pass.

Memory free before the runs: 16.4 GB.

## Not run

The full gate (CI on the request) and the `sweep` comparison, which stays with the orchestrator. The fix changes comments, tests and one decision, no running code, so what the first report says of `sweep` and of the walk holds.

## Working copies

`.runs/author/` (edit scripts, logs, a saved copy of one built file): removed. It was not a git worktree.

## Own-work check

The requirement most at risk was finding 1: D-443 has to say what the code does without making the test lines that quote its first sentence false. The first sentence stays unchanged, the new sentences name the one exception, each quotation that moved starts a sentence of the entry, and the foundation check passes with them.

## Unread material

`elements/common/rules.md` and `elements/decisions/examples.md` of the-way, which the way of working of a skill names, were not read. The related entries were found by word search, not through `decision_index.py`.

## Searches not found or unclear

None.
