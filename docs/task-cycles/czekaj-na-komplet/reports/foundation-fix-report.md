# Report: fix of the blocking finding in the Foundation entries

**Status:** done

**Commit:** `daedc4d6c`, on top of 12b1d46cb: `foundations/decisions.md`, 3 lines added, 3 removed.

## Findings

1. **D-447, the part about the steps of D-520 named nowhere as unchecked — fixed.** The *Verification*
   of D-447 now names „that no step of D-520 stands at it” among what no invariant and no test checks,
   and its pair of examples covers it on both sides: the steps not standing on the screen Postać of a
   waiting character, nor on Siedziba and Mapy where every character at the camp waits; and, as the
   violation, steps that start because a waiting character is at the camp. The binding sentences and
   *Relations* are unchanged. The pair stands until the test of Slice 16 holds the sentence; the return
   step then removes both.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

The check does not read the words of *Verification*, so it shows only that nothing broke; the fix
itself is shown by the text.

**Own-work check:** the other parts of the paragraph this finding came from, read against
*Verification*: the frame, the dot, the camp line, „Zatrzymaj” and the missing button were already in
the pair; the tutorial was the one part left out.

**Other places that state what changed:** none; the fix altered no rule.

**Mark:** D-447 stays `the cycle's`; the wider pair goes with it to the description of the request.

**Defects left uncorrected:** none met.

**Unread material:** none.

**Searches not found or unclear:** none.

**Working copies:** none made.
