PASS daedc4d6c4451785382429b4cf023f0d6ff18221

# Review of the fix of slice 1's blocking finding, range 12b1d46cb..daedc4d6c

## Findings of the findings file

1. **D-447, the tutorial part named nowhere as unchecked (Important): fixed.** *Verification* of D-447
   (`foundations/decisions.md`, about line 5251) now names „that no step of D-520 stands at it” among
   what no invariant and no test checks, and both examples of its pair cover the part: in *complies*
   the steps not standing on Postać of a waiting character, nor on Siedziba and Mapy where every
   character at the camp waits; in *violates* steps starting because a waiting character is at the
   camp. Both agree with the unchanged binding sentence and with D-520's condition „a character is at
   the camp”.

## The fix diff

One commit, `daedc4d6c`, changes only the *Verification* lines of D-447. No binding sentence, no
*Relations*, no code and no test changed, and no rule was altered, so no other place had to follow.
No new finding.

The six Minor findings of the first review are not in the findings file and were not looked at again.

## Declined to judge

none

## Checks

| Check | Exit | Result |
|---|---|---|
| `git diff --word-diff 12b1d46cb..daedc4d6c` and `git rev-parse HEAD` | 0 | head is daedc4d6c; only the lines above |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

No build or test was run: the fix changes no file that either reads for behaviour, and the foundation
check is the one that reads it.

## Reaches beyond the dispatch

none; D-520 was read in the first review.

## Working copies

none made

## Unread material

none

## Searches not found or unclear

none
