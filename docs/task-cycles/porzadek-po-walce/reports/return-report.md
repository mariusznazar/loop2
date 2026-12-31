# Return step: porzadek-po-walce

**Status:** done

**Commit:** `b2d610a3f` on `task/porzadek-po-walce` (from `625df2036`), not pushed, tree clean. `foundations/decisions.md`, +2 -4.

## What was compared and corrected

- D-213, *Verification*: the example pair lost two clauses that illustrate parts tests hold. "a document whose minutes of the actions of a map run do not sum..." is the agreement of fields (the review's Minor finding). "the load filling a missing key so that the reader need not" is the load refusing a missing key and repairing nothing, also held by tests with lines `decision:`. The clauses left are on parts the field names as unchecked. No binding sentence changed.
- D-1262, D-498, D-1260, D-177, D-1263, D-1240: compared with the code by the names and words it adds; each still holds, the data now carrying what the code named before. No edit.
- Guidelines: "Gdzie dochodzi nowa mechanika" of coding-simulation-module.md matches (program.ts only calls). coding-saved-game.md and the table of files were corrected in the change itself.
- Part map: `src/browser/sim/**` claims the new `combat-rules.ts`; the trust boundary list is unaffected.
- Comment of `combat-pieces.ts` on the pick of the program in `program.ts`: still true.

**Settlements written by this step:** none. No source outside the product, no glossary word and no further choice that binds after the merge. The one foundation meaning of the task stands in D-213, written with the change (`the cycle's`, sentences in the author report).

## Parts and their checks

Binding sentences written by the change: the one new paragraph of D-213.

| Part | Held by |
|---|---|
| The reaction is refused where the data name its action neither way | tests/sim/saved-game-fight.test.mjs: "a round whose fields disagree is refused" („Rzuć”, „Podmuch”) and "a reaction loads after every action..." |
| It is admitted after an action a creature defends against, or one that takes its defence | "a reaction loads after every action..." (both data sources) |
| Refused also where a later data change took the action out | the same test, its assertion after the data is restored |

The new paragraph is also covered by the invariants `save-version` (the `invariant:` line of that test) and `saved-game-reader` as before. No part whose invariant the change took away.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` exit 0, 0 error, 0 warn.
- Not run: tests and build; only the *Verification* field of one decision changed.

**Unread material:** none. The review report of the fix, the method and the foundation step were read whole.

**Searches not found or unclear:** none
