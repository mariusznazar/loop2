# Executor report — slice 2: a piece carries an enchantment

## Status

done

## Commits and files

`8fc223c31cbafd335a5693a78610a5a3a21b2b15` feat: :sparkles: carry an enchantment at a piece of an item through a map run, a save and a carrying (on `18d73549`, not pushed)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/enchanting.ts` (new) | 23 | 0 |
| `src/browser/sim/pieces.ts` | 25 | 4 |
| `src/browser/sim/character.ts` | 3 | 1 |
| `src/browser/sim/saved-game.ts` | 30 | 7 |
| `src/browser/sim/carried-team.ts` | 13 | 2 |
| `guidelines/coding-saved-game.md` | 10 | 2 |
| `guidelines/coding-content-data.md` | 1 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 8 | 1 |
| `tests/sim/enchanted-piece.test.mjs` (new) | 242 | 0 |

`tests/sim/carried-fields.test.mjs`, listed in *Change*, is unchanged: the new fields are all carried, and the test passes with the enchanted pieces in the full document. The saved game version stays 30.

## Checks

Failing runs, then passing:

- `npm test -- tests/sim/enchanted-piece.test.mjs` before the code: exit 1, 5 of 7 failed on their assertions (run end, copy, difference, load, reader). The shield/tool refusal and the „Odnów”/„Napraw”/„Załataj” case passed then, as expected: the old load refused the key altogether, and the spreads kept an unknown field.
- The same after the code: exit 0, 7 of 7.
- Breaks made for a moment, then restored: the `takesEnchantment` refusal switched off and `lessWorn` dropping the field (one run): exit 1, 4 failed, among them both `save-version` refusal tests, the `saved-game-reader` test and the „Odnów” case. The enchantment comparison removed from `samePiece`: exit 1, the run-end and difference cases failed. The field not passed on by `carriedPiece`: exit 1, both reader cases failed.
- The case of an older save whose map run ends at the carrying was added after the code (eighth test); it passes, fails with `carriedPiece` dropping the field, and does not depend on `samePiece`.

Passing, each exit 0 (queued through `heavy.py`, over the committed source; the eighth test was added and run on its own afterwards):

- `npm test -- tests/sim/<file>.test.mjs` for `enchanted-piece` (7, then 8 on its own), `saved-game` (84), `saved-game-pieces` (25), `carried-fields` (6), `carried-team` (28), `pieces` (23), `pieces-transfer` (9), `mending` (25), and beyond *Checks* `carried-save` (51), `saved-game-made-here` (8), `carried-versions` (19), `made-here-kept` (12)
- `npm run typecheck`
- Prettier and ESLint on the changed TS/JS files (run directly)

Failing on the base too:

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 27 errors, all „the quotation stands in no binding sentence” of `D-495`, `D-337` and `D-306` in `tests/`. Its output is identical on the base `18d73549` (exit 1, compared with `diff`). The run without the flag printed the same 27. No line names a file of this slice.

Not run: `npm test` whole and `tests/quality` (the handoff leaves the full gate to CI; so the size, format and isolation tests of the gate are unchecked), browser and Stryker.

## Own-work check

Requirement judged most likely unmet: „the reader carries it in the gear of a map run that ends at the carrying” (task, point 7), since that path goes through `closedOutings` and not through `carriedPiece` alone. Check: a version 29 document whose map run holds a club with „szron” where the character holds the same club plain; after `carriedSave` the character holds the enchanted one. It passed.

## Walk

No walk. No player can put an enchantment in before slice 7 and no screen shows it yet, so the slice alters no behaviour a user sees. What a player reads of it is left to slice 9, which takes the walk over.

## Foundation entries

Written none. The new test holds sentences of entries that say no test holds them, left as they are:

- D-471, "No test holds yet the enchantment at the piece.": the difference case carries a `decision: D-471` line.
- D-791, *Verification* "an agent compares a change with the decision": the tests carry `decision:` lines for "A shield, a tool and a counted item take no enchantment." and "„Odnów”, „Napraw” and „Załataj” leave the enchantment as it was."
- D-470 (numbers from the enchanter's branches) stays unheld: nothing enchants yet.

## Choices

- `ENCHANTMENTS` rows are `{ into, value }`, with `turns` for `ember` and `degreesPerMinute` for `warmth`; `into` is the property of the item's row (`weapon`, `clothing`). Rejected: a differently named number per power (`damageOff`, `minutes`), which would not match the piece's `value`. Cost if wrong: a rename in one data file and its readers in slice 7.
- `takesEnchantment(item, power)` is exported from `pieces.ts`, for the load now and the targets of the action later. Rejected: a private check in `saved-game.ts`, which slice 7 would have to repeat.
- `value` has no upper bound beyond a safe integer (the plan says "a whole number from 1"). The load does not compare it with the base numbers (D-213, D-386).
- `lessWorn` and `wornOnce` still copy a piece shallowly, so input and output share the enchantment object, as they already share `numbers`. `copyPiece` copies it.

## Reach beyond the dispatch

- `src/browser/sim/carried-save.ts` (lines around the closing of outings) and `document-checks.ts` `ownField`: read by range, to see how a map run of an older save ends.
- `.the-way/task-cycle/change/slice.md`: named by the method.
- D-472, between the ranges of D-471 and D-473, came with the read.
- `tests/quality/eslint-size-rules.mjs` and D-425: `saved-game.ts` stands over 800 lines; it is one of the two exceptions of D-425, so no move was needed.

## Working copies

- `.runs/executor-2/base`, a worktree of `18d73549` for the foundation check: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-2/` (logs, check script) and `.runs/executor-2-red.txt`, `-green.txt`, `-mut.txt`: removed.

## Other places that state what changed

Searched over `git ls-files` without `.the-way` and `assets`: "kind, numbers", "numbers and wear", "only optional", „jedyny nieobowiązkowy”, „rodzaju, liczb”, „liczb i zużycia”, "optional key".

- Changed: `guidelines/coding-saved-game.md`, the sentence naming `madeHere` as the only optional key, and a new paragraph on what the load checks; the doc comments of `Piece`, `samePiece` and `piece`; the row of the new file in `guidelines/coding-content-data.md`.
- Left: comments in `balance/`, `.claude/skills/loop2-balance/SKILL.md:248` (and its copy in `.agents/`) and test titles that say a piece moves "with its numbers and wear". They remain true; the pieces they speak of are copied whole, the enchantment with them.

## Unread material

none. The passages of *Read* were read; `src/browser/sim/saved-game.ts` (a file changed, about 2000 lines) was read by ranges around each place touched, not whole, and `tests/sim/saved-game-fixture.mjs` likewise.

## Searches not found or unclear

- `foundation_check.py --skip-test-citations` still prints the 27 quotation errors in `tests/`, the same as without the flag, so the slice's *Checks* command cannot pass on this branch.

## Problems observed

- `guidelines/coding-content-data.md` is reported by Prettier's `--check` (its table separators); markdown was not found among the gate's Prettier patterns named in `guidelines/coding.md`, and the style is the one the file had (guess: already so on the base, not run there).
