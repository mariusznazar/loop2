FAIL 306f1e11c5cc1cb4a6f662b438695fa311b1d573

Review of the whole change, range 7f5d665880ca9d8818600aa72b07c5dc7f5e9719..306f1e11. One blocking finding, in the text of one invariant; the code has no finding. The code computes what the task asks: the catch-up and the open game equal a minute-by-minute reference in every case I ran.

## Findings

### Critical

none

### Important

**I1. `catch-up-state` now claims more than the code does: it is false while a manual map run goes on.** `foundations/invariants.md`, entry `catch-up-state` (line 1180). Blocking, within the task (item 6 of *To do*, *Decisions in play*). It comes from no slice.

- What is wrong: the entry says that "every character, the chest and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes". The open game also passes the manual map run; the catch-up leaves it paused (D-212, and the comment of `catchUp` in `src/browser/sim/loop.ts`). So the character in the manual map run differs. A character in an earning loop differs too, where the manual map run ends in a death or a completion that reaches the resurrection or the chest.
- Evidence: `reports/review-probe.mjs`, probe 2, output in `reports/review-probe.txt`. One use is left, character 1 is in a loop, character 2 is in a manual map run, 300 minutes pass. Open game: character 1 has generation 2 and its loop is gone. Catch-up: character 1 has generation 1 and its loop goes on.
- Why it matters: the former text left this case out for characters in loops, since it spoke only of a character "whose team's chest and resurrection no other character's map run reaches". The change drops the qualification with no replacement, so the entry is broader than the code (WAY-263, WAY-364). *Violated* says `no`. An agent that takes the entry at its word would make the catch-up pass the manual map run, which D-212 rejects. The *Rationale* of D-212 itself weighs `catch-up-state` against the pause of the manual map run.
- The sentence is the one the task quotes from the definition of the project, less the words about the camp. The defect is therefore mandated by the task, and the author copied it faithfully. The correction changes accepted words, so the request should name it for the human.
- The smallest correction: end the sentence with a condition such as "…over the same game minutes with no manual map run going on". The code and the tests need no change; the tests of the invariant already hold states with no manual map run.

### Minor

**M1. The table "An ordinary reading of the open game" does not name its starting state.** `reports/author-report.md`, section "Measurements for the request". Within the task (item 4 of *To do* and the third acceptance criterion).
The report describes one starting state for all tables, with "all 3 uses of the resurrection left". `measure.mjs` in the mode `reading` calls `start(n, true)`, the state whose uses never run out, as for the table of 12 endless loops. The comparison before and after stays fair, since both sides use the same state. The request should say which state the table uses.

**M2. The *Rationale* of D-54 still gives the time away as a calculation that goes through the characters one by one.** `foundations/decisions.md`, D-54: "the later calculations that go through the characters one by one, such as adding up the time away and sharing out loot when the chest has no room for all of it". Outside the task: D-54 is not among *Decisions in play*.
After the change the list decides only within one game minute. The author's report attributes this passage to D-55, which does not hold it. D-56 has a like phrase, "when time away is computed character by character". No binding sentence is wrong.

## The claims of the measurement tables

I compared the tables with the scripts and the raw outputs.

| Claim | Verdict |
|---|---|
| Table of 1, 3 and 12 characters, all 24 rows | Agrees with `measure-node.txt`: medians, loops still going, character minutes |
| 12 loops that never stop | Agrees with the output. "2.6 to 2.7 times as long" and "2.3 to 2.7 times the minutes" follow from it |
| Ordinary reading | Numbers agree; the starting state is not named (M1) |
| "No slowdown shows" for an ordinary reading | Supported: the differences go both ways |
| Browser table | Agrees with `walk.txt`; it holds 8 h and 30 d, after the change alone |
| D-247: 0.005 to 0.015 ms a minute, 1.3 s, 1.9 s, 3.5 s, 4.8 s | Agrees with the output |
| Machine, empty queue, "before" from a copy of 7f5d6658 | Stated by the author; the outputs do not prove it |

**For the request, no finding.** The 5 s hold for the state the task measures. For 12 loops that never stop the median on „Las — głębiej” is 4.8 s, with one repeat of 6.9 s, so the margin there is thin. Item 4 of *To do* asks to describe this under "For you to decide" if it comes out much longer.

**My spot check** ran with an empty queue, but a game (Fortnite) ran on the computer, so its absolute times are no evidence about the limit:

| Case | Median, after |
|---|---|
| Las, 12 characters, 30 days | 1.7 s |
| Las — głębiej, 12 characters, 30 days | 3.3 s and 3.2 s |
| Las, 12 endless loops | 5.4 s |
| Las — głębiej, 12 endless loops | 8.6 to 13.9 s, five runs |
| Las — głębiej, 12 endless loops, before the change, same load | 10.2 s and 10.8 s |

The loops still going and the character minutes were the same as in the author's table. Even under that load the case of the acceptance criterion stayed under 5 s.

## Against the task

| Item | Verdict |
|---|---|
| 1. Same state as the open game, order by minute and list, last room and last use by time | Met; probe 1 and the tests |
| 2. The report keeps its shape | Met; each line's own change of the chest and minutes checked against the reference in probe 1 |
| 3. Tests hold the new order, characters meet at the chest and the resurrection | Met |
| 4. Measurements | Met for the request, with M1 |
| 5. One shared computation, compared with minute by minute | Met: `passTogether` |
| 6. Foundation | Met but for I1 |
| Settlement 1 (D-247), settlement 2 (D-242) | Both sentences stand, with the meaning of the task |
| D-240 | The definition's sentence less the camp; the *Rationale* and *Rejected* carry today's reason, as the task says |
| D-246, D-190 | Rule unchanged, the named clauses corrected |
| Balance instrument identical | `instrument-compare.txt` shows it; I did not repeat it |
| Saved shape, version, `types.ts`, `saved-game.ts`, `run.ts`; in `invariants.md` only `catch-up-state` | Kept |

Invariant tests the change alters: of `catch-up-state`, `catch-up-death-moment`, `trip-transfer`, `minute-span-split` and `resurrection-renewal`. Each changed expectation follows from D-240 or D-190.

No code made for a test, no reserved choice, no screenshot in the range. No trust boundary and no operation that cannot be undone is touched. The author's own-work check fits the weakest requirement, and I repeated it. The walk's cases follow from the task, and what it left unchecked has a reason.

## The structure of the code

`src/browser/sim/loop.ts` grew from 669 to 707 lines, comments included. The size test passes on the head, so it was not run on the base. `passTogether` is 39 lines, and `passLoops` and `catchUp` each lost their own loop, so repeated code went away. No code is left without a user. The new comments give reasons.

## Declined to judge

- Whether the clauses `tests:` of D-189, D-239, D-241 and D-386 should also leave: tests with their lines changed, but not in what they check of those decisions, as the author says.
- The survivor of the mutation run in the label of the error of `catchUp`: the line is older than this change.
- What the page shows during a long catch-up: question 2 of the task leaves it as it is.
- The 30 vulnerabilities `npm ci` reports: the change touches no dependency.

## Parts neither checked nor named

none. The new part of D-242 (one shared computation) and the new part of D-247 (the 5 s) are named as unchecked in *Verification*. The three sentences of D-240 each have a test with its line `decision:`, which I opened. `catch-up-state` has its tests; I1 is about its reach.

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, "Mutation testing"): **run** over the whole functions with changed lines. 99 faults: 94 killed, 2 timed out, 3 survived. Log: `reports/review-stryker.txt`.
  - `loop.ts:596` and `:598`, a string put into the empty lists `ends` and `waiting`: equivalent, since its fields are undefined and no comparison takes it.
  - `loop.ts:669`, the label "catchUp" in a RangeError emptied: not worth holding.
- The choice of level, the source of each expected value and the reason of each changed expectation: **run**, by reading. All are unit tests with values from D-240, D-190 and D-246, or relations.
- Comments compared with `### Comments`, and the size rule: **run**.
- The return conditions of "Not tested on purpose": **run**, none reached.
- Reviews of trust boundaries: **not run**, no boundary is touched.
- The identical `sweep` of a rebuild (`guidelines/coding-simulation-module.md`): **not run**. No code of a map run changed, and the change is meant to alter the game for several characters; the author's `loop` and `campaign` comparison covers one character.

## Checks

| Command or method | Result |
|---|---|
| `npm run build` in the copy of the head | exit 0 |
| `node --test` over `tests/sim/catch-up.test.mjs`, `tests/sim/team.test.mjs`, `tests/view/page-saved-game.test.mjs`, `tests/view/clock.test.mjs` | 111 pass, 0 fail |
| `python -B -m unittest tests.quality.test_function_and_file_size` | OK, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` | ran; numbers above |
| `node reports/review-probe.mjs <built head>`, probe 1: 24 cases of 5 characters over 6000 minutes with trip plans that share the chest | equal in state, events, minutes and own change of the chest; 1602 ends, 537 changes of the chest, 3 stopped loops |
| the same, probe 2 | shows I1 |
| `node reports/compare.mjs <base> <head>` | all 10 cases equal |
| `node reports/review-mutate.mjs`, ten faults put by hand into the built `loop.js` | all 10 caught by `catch-up.test.mjs` |
| StrykerJS through `heavy.py` | exit 0 |

Not run: the whole `npm test` (CI, as the handoff says), `tests/quality` apart from the size test, the browser walk and the browser measurement (read from the author's output), the balance instrument's comparison.

**Longer than 15 minutes:** `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/loop.ts:47-50,src/browser/sim/loop.ts:572-701"`, 23 minutes 23 seconds. 18 minutes of it were the first run of all the simulation's test files, one after another; the faults then ran in 4 processes and took about 5 minutes.

## Reaches beyond the dispatch

- the project's definition in the author's notes: the entries D-240 and `catch-up-state`, and the lines a search for them and for manual entries hit, to compare the change with its source and to see whether the source holds the missing condition of I1. It does not.
- `src/browser/view/clock.ts`, `src/browser/sim/game.ts` and `balance/engine.mjs` in part: the caller of both functions, and what the scripts build on.

## Working copies

All stood under `.runs/review-whole/`: `head/` (a git worktree of 306f1e11), `base/` (an export of 7f5d6658 with the browser code compiled), the index of decisions and logs. Removed, the worktree with `git worktree remove --force` and `git worktree prune`. Kept beside this report: `review-probe.mjs`, `review-probe.txt`, `review-mutate.mjs`, `review-stryker.txt`. `review-mutate.mjs` expects the built copy of the head as `head/` in the directory it is run from.

## Unread material

18 decisions of the index read whole: D-07, D-54, D-55, D-56, D-140, D-189, D-190, D-207, D-212, D-239, D-240, D-241, D-242, D-246, D-247, D-248, D-250, D-386. The index listed 56 in full and 247 by heading.

- Decisions that bear on the change and stayed unread whole: D-04, D-179, D-219, D-221 and D-460, read in their binding sentences alone.
- Guideline files not read whole: `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md`, since no code of `browser-view` changed, only two quotations in a test under `tests/view/`. `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `guidelines/testing.md` were read whole.

## Searches not found or unclear

- "The game runs without a break" in `catch-up-state` does not say whether a manual map run goes on in it; no entry I read settles it (I1).
