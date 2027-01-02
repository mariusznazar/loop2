# Return step — szybsze-nadrabianie

**Status:** done

The step changed nothing in the repository and made no commit; the head stays at `234666172`.

## What was compared with the code

- **Entries the change writes:** D-247 and D-239, rationales. Their times and conditions agree with the measurements of the code of `82221acb3`, which `234666172` leaves as it is.
- **Entries the task names:** D-240 and D-242 (the order of the characters and the one shared computation: the catch-up code is untouched), D-300 (the marks still come from `judgeProgram`, judged without `throughWinner`). All hold.
- **Found by a search for what the code adds** (the pick of the winner making no marks, the bought branches, the paths over the map): D-308, D-518 and the invariant `rule-state-from-pick`. The signs and the animation still come from the function that picks the rule; `throughWinner` is passed only by the three picks that read the winner. No sentence changes.
- **Part map:** no file added, moved or removed, and no responsibility of `simulation` changes.
- **Other places stating what the change altered** (comments, names of test cases, guidelines): the search of the author's report stands; nothing further found.

## Settlements

- Rows of *Settlements to record* and projected entries: none.
- Environment facts: none, the change rests on no source outside the product.
- Glossary: no word used in a new meaning.
- Choices that bind after the merge: none. The merge of the marks' option into `throughWinner` and the dropped lines of the trial are choices of how this code is written and stay with the cycle's record.

## Parts and their checks

`none`: the change writes and alters no binding sentence and takes no invariant's part away.

## Findings taken over:

none

## Checks

| Command | Exit |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |

No test was run: nothing changed since the review.

## Working copies

None made.

## Unread material

none. `return_step.md` was read whole in this step; `foundation_step.md` and the frozen task were read whole earlier in this same session, as the one author, and were not read again.

## Searches not found or unclear

none
