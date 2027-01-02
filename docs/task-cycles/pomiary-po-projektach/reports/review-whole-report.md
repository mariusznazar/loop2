PASS 476b622a2e2d9633c8957beab8fdddddd8b19832

Review of the whole change, `060e67a257e53a32bf246bc86064997242bb5867..476b622a2`, one commit.

## Findings

Blocking: none. Critical: none. Important: none.

### Minor, within the task

1. **The half-and-half layout on „Las — głębiej” does not use the same loops as the all-in-loops layout, and nothing says so.**
   - Place: `foundations/decisions.md`, D-247 *Rationale*, „5.2 s and 6.8 s with six of them in such loops and six at such work”; `scripts/measure-away.mjs`, the branch `atCamp > 0`; the table of section 3 of the request text.
   - What is wrong: for the camp work the script puts 1 000 000 sticks, berries, moss and fiber in the shared chest. `forestDeepBest` takes 8 sticks and 7 berries from that chest (`tripPlan.take`), so the six loops always set off supplied. In the layout of 12 loops the chest starts empty.
   - Evidence: `away.txt` gives 443 map runs for 6 loops (74 each) against 1895 for 12 loops (158 each). My run with the sticks, moss and fiber of the chest at 0 gave 598 in place of 443. On Las, `forestBest` takes nothing and the runs per loop agree (71 and 71).
   - Why it matters: the next reader compares the layouts as if only the number of loops differed. The verdict, over 5 s, does not change.
   - Fix: say in D-247 and in the request that in this layout the chest never runs out for the loops either.

2. **One layout over 5 s has no account of where its time goes.**
   - Place: the request text, section 3, „Co trwa najdłużej w układach ponad limit”.
   - What is wrong: five measurements are over 5 s and four of them were profiled. Las, half and half (5.2 s), was not. The text gives „30 % w układzie pół na pół” and „praca w obozie: 24 %” without saying that they come from „Las — głębiej” alone. The task asks for the parts of each layout over 5 s.
   - Evidence: `profile.txt` holds forest loops, forestDeep loops, forestDeep mortal, forestDeep half and forest camp.
   - Why only Minor: both halves of that layout were profiled on Las separately.
   - Fix: profile it, or name the map beside those shares and say that Las, half and half, was not profiled.

3. **The request text does not say which full measurement the best programs come from.**
   - Place: the request text, section 2, „najlepszy program wzorcowy mapy według pełnego pomiaru równowagi” and the command `node best-programs.mjs . <pliki pełnego pomiaru>`, beside „Wszystkie pomiary: kod z commita `060e67a25`”.
   - What is wrong: the files are `progression-4836552c-1.txt` to `-4.txt`, counted on `4836552c`. Only the author's report says so. The acceptance criterion asks for the commit and the command of each measurement, so that it can be repeated.
   - Why only Minor: the result is right. The code of `src/` and `balance/` differs between the two commits in comments alone (checked), `characters.mjs` confirmed every best program and share on the base, and `best-programs.json` and `characters.json` lie in the record, so the later commands can be repeated.
   - Fix: name `4836552c` and the four files, and say why they hold for `060e67a25`.

4. **The saves with the journey do not load, and the script passes over that silently.**
   - Place: `scripts/save-size.mjs`, `bodyWith`: the load is checked only in the branch without the journey. Neither the author's report nor the request says that the check is left out for the other half of the figures.
   - What is wrong: `loadSavedGame` refuses each such save as `shape`. The copy of the journey holds functions while the account never had one, it names a program the account does not list, and the character's record of the farthest tile is below that of the journey.
   - Effect on the figures: none on the number of loops. With those fields made to agree, all nine saves tried load and each grows by 34 bytes; the tightest, the comparison account on Zbocze with 5 loops, goes from 64 407 to 64 441 B and still fits.
   - Evidence: `reports/review-whole-journey-load-probe.mjs`, run as `node <probe> . <characters.json>` from the root of the built copy.
   - Fix: make the fields agree and check the load there too, or say in the request that the save with the journey is put together for its size and differs by about 34 bytes from one the game loads.

5. **„whose earning loop is the largest of all maps” says more than was measured.**
   - Place: `foundations/decisions.md`, D-208 *Rationale*.
   - What is wrong: on „Pustkowie” and „Pustkowie — legowisko” no map run was going on at game minute 300, so those two maps have no figure. The request text says so; the decision does not.
   - Evidence: `save-size.txt`, rows `wasteland` and `wastelandDen`, 0 lived.
   - Fix: „the largest of the 51 maps on which a map run lived to that minute”.

### Out of scope

None.

## What was judged and holds

- Point 1: 289 and 290 reproduced; the figure stays; the test prints both results when it passes; the assertion and the number are unchanged. The comment's reason holds: the new account alone fails seeds 116 and 297 and solves both with the condition of satiety known; seed 254 is solved only by the new account. D-404 is withdrawn with no successor, and no other reference to it is left. *Derives from* is D-121 and D-397, and D-397 and D-121 both name the invariant.
- Point 2: every figure of D-207, D-208 and the two tables of the request matches `save-size.txt`, which I reproduced byte for byte. The body has the fields that `src/browser/account-api.ts` sends. The maps, the median, the accounts and the fourth map follow the task. The threshold is met on no map, and the request asks the question. The code has no limit on the number of characters: `createCharacter` and the view hold none.
- „One stack of every thing” taken as one piece: a reasonable reading, and the request states it.
- Point 3, judged from the scripts and raw outputs as the handoff gives: every figure of D-239, D-247 and the request matches `away.txt`, `control-280.txt` and `profile.txt`. `measure-280.mjs` is the script of PR #280 unchanged, and the new script keeps its start, programs, clock and median. The run beside which a heavy command started was repeated. The request asks the question on a speed-up.
- Nothing in `src/` changed. No script of the record holds an absolute path. No binding sentence of D-207, D-208, D-239 or D-247 changed.
- Changed invariant test: `tests/sim/new-account-first-pass.test.mjs`, for `new-account-first-pass`. Its strength is the same; `first-pass-why.mjs` shows that it falls to 280 when one condition is taken away, below the threshold.
- No reserved choice, no trust boundary, no code made to pass a test. The author's own-work check fits. No walk was due, since nothing a player sees changes.

## Structure

`change_file_sizes.py`: `decisions.md` 18267 to 18244, `invariants.md` 1667 to 1667, the test file 88 to 94 lines. Nothing is over a threshold, no repeated code, no code without a user. The comment gives the reason for the difference, as the task asks.

## Declined to judge

- Why the computer ran the code of PR #280 slower than on the day of that request: outside the task, and the request states it as not settled.
- Whether the limits of the save and of the catch-up should change: the task leaves both to the human.

## Parts neither checked nor named

none. The sentence of D-404 that is withdrawn stays held by the invariant `new-account-first-pass` and its test.

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, „Mutation testing”): not run; it is due where a change touches the rules of `simulation`, and this one changes no code of the game.
- Where the expected value comes from (D-82): checked. 289 stands in the invariant.
- Changing an existing test: checked. No assertion is weaker.
- Return conditions of „Not tested on purpose”: none is reached.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/new-account-first-pass.test.mjs` | not captured (piped) | 3 pass, 0 fail, prints 289 and 290 |
| `node save-size.mjs . characters.json` | 0 | same bytes as `save-size.txt` |
| `node first-pass-why.mjs .` | 0 | same bytes as `first-pass-why.txt` |
| `node best-programs.mjs . <the four files of 4836552c>` | 0 | same bytes as `best-programs.json` |
| `node review-whole-journey-load-probe.mjs . characters.json` | 0 | nine saves load after the repair, +34 B each, all fit |
| `measure-away.mjs forestDeep forestDeepBest half`, one repeat, chest full and with no sticks | 0 | 443 and 598 map runs ended |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold in 1478 files |
| `npx eslint` and `npx prettier --check` on the test file | 0 | clean |
| `git diff --check 060e67a25 476b622a2` | 0 | clean |
| `git diff 4836552c 060e67a25 -- src balance` | 0 | comments only |

The size rule ran as the script its test reads, in the reviewed worktree, which it changes in nothing, and not as the test in a separate worktree.

Not run, held back by the handoff: the whole suite, `tests/sim` and `tests/view` as directories, the product gate, the timings of point 3. `characters.mjs` (2721 s in the author's run) was not repeated; its result was compared with `best-programs.json`. The author's trial with the broken density was not repeated.

Longer than 15 minutes: none.

## Reaches beyond the dispatch

- `src/browser/account-api.ts`, `src/browser/sim/saved-game.ts`, `game.ts`, `run.ts`, `balance/engine.mjs`, the fixtures of the journey: to check what the scripts measure.
- `.claude/skills/loop2-balance/SKILL.md`, passages on the full measurement, and its four files in the main checkout, read only: to repeat the choice of the best programs.
- `git show 8a481df6:…/measure.mjs`: to compare the control script.

## Working copies

`.runs/review-whole/` in the worktree, with a copy of the built game and the probes: removed. The probe of finding 4 is kept in `reports/`. No git worktree was made.

## Unread material

Read whole: 9 decisions of the index, D-82, D-83, D-121, D-207, D-208, D-239, D-247, D-397 and D-398, save that the rejected ways of D-82 and D-83 were cut in the display. The index (65 in full, 596 by heading) was read in part: D-73 to D-75 and D-240 to D-242 in its sentences, D-243 to D-245 cut, and the headings through a search for the words of the change, not one by one. Of the decisions that bear on the change none stayed unread. The guidelines `testing.md` and `coding.md` were read whole; no kind file matches a test file or the foundation.

## Searches not found or unclear

none
