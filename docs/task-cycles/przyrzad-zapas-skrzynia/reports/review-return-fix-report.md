PASS 52c9e1857ef86b0a14735448b6e78a88f6a9f619

Review of the fix, range `0a339fccaa61a5fb76063387b0aae5803837a1ad..52c9e1857ef86b0a14735448b6e78a88f6a9f619`
(one commit, *Verification* of D-952 alone). HEAD was the head given; the tree was clean.

## Findings of the findings file

### 1. D-952 leaves one part of its closing-fill sentence neither tested nor named as unchecked — fixed

*Verification* of D-952 now says that no invariant and no test checks "that the closing fill brings no own item
of the candidate that the supplier's map holds at a density of 0 alone", which is the part "at a density
above 0" of the sentence, and the pair gained an example on each side. This is the first of the two repairs
the finding gave, and WAY-419 accepts it: neither the base of the task's change nor its foundation step gave
that part a test or a pair that was then lost.

The new text agrees with the code, by reading: `fedAttempt` in `balance/stock.mjs` keeps an own item in the
closing fill only where `lays(feed.mapId, entry.item)` holds, and `lays` asks a density above 0, so no
run is made for an own item laid at 0; without the condition the fill would go on to `maxRuns`, as the violating example
says.

## New findings in the fix diff

- Critical, Important: none. The three other unchecked parts and their examples are kept word for word, and no
  binding sentence changed.
- Minor: the new words say the map "holds" an item at a density of 0 where the binding sentence says "lays".
  The meaning is clear; it blocks nothing.
- No other place states what the fix altered: which parts of D-952 are unchecked stands in this field alone.

## Declined to judge

- The two Minor findings of the first review (missing lines `decision:` for the raw ingredients; the
  symptom named in the comment above the test of the first attempts) stand as they were. The findings file does
  not hold them, so they are outside this review and block nothing.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| The new text of D-952 against `fedAttempt` and `lays`, by reading | agrees |

Not run, as ordered: every test, build, mutation and measurement. No code or test changed in the range.
No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none beyond what the first review read (`balance/stock.mjs`, WAY-419, the decisions template)

## Working copies

none made

## Unread material

none

## Searches not found or unclear

none
