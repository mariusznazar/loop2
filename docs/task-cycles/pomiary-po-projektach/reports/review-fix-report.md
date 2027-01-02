PASS dbb3fed6efb8938d630a08ae1ec281554e694c32

Review of the fix, `476b622a2..dbb3fed6e`, one commit, `foundations/decisions.md` alone (+24 −17), with the changed request text in `author-report.md` and the changed files of `scripts/`.

## The findings of the findings file

1. **Half and half does not use the same loops: fixed.** D-247 says that the chest never runs out for the loops either, so they set off with their whole list and end fewer map runs. The request adds the figures, 74 and 158 map runs a loop, which follow from `away.txt` and `away-2.txt` (443 of 6 and 1895 of 12).
2. **One layout over 5 s with no account of its time: fixed.** Las, half and half, is profiled in `profile.txt`. Every share of the new table matches it, and each column names its map.
3. **The full measurement is not named: fixed.** The request names `4836552c`, the four files and why they hold for `060e67a25`.
4. **The saves with the journey do not load: fixed.** `save-size.mjs` makes the fields agree and now throws on any counted save that does not load, with the journey or without. My run gave the same bytes as `save-size.txt`. Each save with the journey grew by 34 bytes, no number of loops changed, and the four new totals stand in D-208 and in the request. The old totals stand nowhere among the tracked files.
5. **„the largest of all maps”: fixed.** „the largest of the 51 maps on which a map run was going on at that minute”.

## New in the fix

Blocking: none.

### Minor, within the task

1. **„up to about twice as slowly” is too low for the single character.**
   - Place: `foundations/decisions.md`, D-247 *Rationale*, „the computer ran the same code up to about twice as slowly in the first as in the second”; the request text, section 3, „nawet około dwa razy wolniej”.
   - What is wrong: for the 12 characters it holds: the ratios run from 1.5 to 2.0. For one character on „Las — głębiej” the same paragraph gives 24 ms against 7 ms and 0.41 s against 0.13 s, over three times.
   - Evidence: `away.txt` 23.5 and 412.7 ms; `away-2.txt` 7.4 and 128.0 ms.
   - Why only Minor: the figures themselves are right, and the verdict on the limit rests on the 12 characters.
   - Fix: „about twice as slowly with 12 characters and up to three times with one”.

## The second set of timings

It goes beyond the findings and is sound. Both sets stand side by side with the reason, so neither hides the other.

- Every figure of D-247, D-239 and the request's tables matches `away.txt` and `away-2.txt`. The figures used are those of the runs at whose end no other heavy command stood; the rejected tries (5.2, 8.5, 8.7 and 6.2 s) were repeated by the script's own rule, set before the results were known.
- The claim on the limit follows. Both sets exceed 5 s on „Las — głębiej” with all 12 in loops that never stop (12.9 and 6.8 s) and in loops that can die (9.7 and 5.4 s). The first alone exceeds it on Las in loops that never stop and, on both maps, in the half-and-half layout.
- The claim on the state of the computer follows from the control on `8a481df6`: 4.9–5.6 s and 7.0–8.1 s beside the first set, 2.9–3.5 s and 3.8–6.0 s around the second, against 3.5 s and 4.8 s at PR #280. The cause is stated as not settled.
- The claim that today's code is 1.3–1.6 times slower than the old one follows from the eight pairs, whose ratios run from 1.31 to 1.64.
- The task asks for one measurement of each layout; the second changes neither the conditions nor the commit measured, since `src/` is the same.

## Declined to judge

none

## Checks run

| Command | Exit | Result |
|---|---|---|
| `node save-size.mjs . characters.json` | 0 | same bytes as `save-size.txt` |
| `python -B .the-way/elements/common/foundation_check.py` | not captured (piped) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | not captured (piped) | 0 error, 0 warn |
| `git diff --check 476b622a2 dbb3fed6e` | 0 | clean |
| `bash -n second-set.sh` | 0 | parses |
| search for absolute paths in `scripts/`, `author-report.md` and `fix-report.md` | | none |
| by hand: the figures of D-208, D-239, D-247 and the request against the raw outputs | | all match |

Not run: the timings, which the handoff says need not be repeated; the tests, since the fix touches no code and no test. `second-set.sh` was not run in the form kept in the record, as the fix report says too; I read it, and it names the same commands as the output shows.

Longer than 15 minutes: none.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/`, with one output file: removed.

## Unread material

none

## Searches not found or unclear

none
