PASS e9ed291ed93d7ddffd425863a6f4bbc56dfc5eec

# Review of the whole change, range b36ae9aa2..e9ed291ed

0 Critical, 0 Important, 17 Minor, 1 out of scope.

## Findings

### Critical

none

### Important

none

### Minor

1. **A waiting loop that a death then stops says nothing of its waiting in the report.** `src/browser/view/away-report.ts`, `stoppedText` (slice 19, 91a374ef6). D-246 now says without exception that the line of a loop that waited in the absence says how long; the same entry fixes the exact words of the stopped line, which has no place for it. The code follows the fixed words, though the line holds `waited`. Why: two sentences of one entry differ and the player loses the time waited. Evidence: `stoppedText` reads only `minutes` and the generation. Fix: an exception in D-246, or the part in the line.
2. **D-179, *Verification*, complies example says "the earning loop not starting"** (`foundations/decisions.md:10318`; slice 1 finding 1, still there). D-243 says the loop starts with waiting; what does not start is its map run.
3. **D-244 says "takes from the chest or wears"** (`foundations/decisions.md:10814`; slice 1 finding 2, still there). Meant is "wears out"; "wears" stands elsewhere in the same change for gear put on.
4. **D-246, Rationale, "at the ends of its map runs"** (`foundations/decisions.md:10935`; slice 1 finding 3, still there) leaves out the things taken at a set-off after waiting, which the line of the report counts.
5. **D-246 gives no format of the time waited** (slice 1 finding 4, still there). The format, minutes below an hour and whole hours rounded down, stands in D-244 for the line of the loop only.
6. **`textKeys` is exported from `src/browser/sim/carried-closing.ts`** (slice 1 finding 5, still there), while `guidelines/coding.md` puts checks of an outside document in `document-checks.ts`.
7. **The header comment of `src/browser/sim/carried-closing.ts` tells the history of the file**, that it takes the part out to stay under the rule of size (slice 1 finding 6, still there), which the comment rule of `guidelines/coding.md` excludes.
8. **D-546, *Verification*, says no test checks the closing of a waiting loop** (slice 8 finding M1, still there), while `tests/sim/carried-waiting-loop.test.mjs` does. For the return step.
9. **Tests miss two bounds of `readableWait`** in `src/browser/sim/carried-closing.ts` (slice 8 finding M2, still there): a negative or non-number `sinceMs`, and the largest valid seed `0xffffffff`. The code is right; only whether the notice names „Pętle” hangs on it. Evidence: the mutants of the slice 8 review.
10. **The bound of a seed is written a second time** in `readableWait` (slice 8 finding M3, still there), repeating the private `uint32` of `src/browser/sim/saved-game.ts`.
11. **`guidelines/coding-saved-game.md:91-101` and the section „Przebieg mapy po wczytaniu” (about line 296) do not say that a loop may hold `run: null` with `waiting`** (slice 9 finding 1, still there). They read as a full list and say a loop's run always comes back going on.
12. **D-241, *Verification*, says no test checks a waiting loop in the game state** (slice 9 finding 2, still there), while `tests/sim/saved-game-waiting.test.mjs` does. For the return step.
13. **More *Verification* texts call unchecked what tests of this branch check:** D-179, D-180, D-182, D-207, D-239, D-243, D-244, D-389, D-439, D-440, D-447, D-453, D-460, D-462, D-1010 and D-1022, and in part D-246 and D-505. A reader would compare by hand what a test holds. For the return step. Named unchecked and really unchecked: D-200, D-492, D-985 and the words of the tile in D-505.
14. **No test holds „ · czeka na komplet” on the dimmed tile of the card.** `src/browser/view/send-lines.ts` (`stateOutsideCamp`). Removing the words from the built file left the tests of `send-lines`, `waiting-character` and `send-card` green. D-505 names it as unchecked, so it is not an unnamed gap.
15. **The comment of `enterActive` stopped being true.** `src/browser/view/send-lines.ts`: "Whether the main button is active: a character is picked and no manual map run stands". Both users, `send-card.tsx:477` and `maps-phone-bar.tsx:96`, now also ask whether something of the whole set is missing. The condition is written twice for the same reason. The header of `src/browser/view/headquarters.tsx` likewise still speaks of „Wybierz mapę →” on the card of the first character at the camp, while a waiting one is at the camp and has no such button.
16. **The end window does not measure its height anew when the missing things appear under „Restart” while it stands.** `src/browser/view/end-window.tsx`, `useWindowRoom` (slice 15): it watches the page header and the sentences above, not its own fixed parts. The body may be too tall until the next resize. Read from the code and named by the executor; not seen in a browser.
17. **Small structure and style.** Unwrapped doc lines far over the width of their neighbours in `src/browser/sim/loop.ts` (`endLoopRun`), `gear.ts`, `judging.ts` and `types.ts`; and one question answered in two places, whether the whole set is short, by `lacksWholeSet` (`src/browser/sim/game.ts:183`) and `waitsForWholeSet` (`src/browser/sim/waiting-loop.ts`).

### Out of scope

1. **Outside the task: twelve loops that never wait can pass the 5 s limit of a catch-up (D-247).** Executor 7 measured about 7.4 s, and 7.49 s at the base, so the change did not cause it. The control run of this review, 12 loops that do not wait over 30 days, took 6.56 s. Worth passing on.

## Declined to judge

- The number of D-1022: settled in the handoff, it changes at the merge.
- Point 15, the button in sight at 1280 x 720: settled in the handoff.
- That a map run counts from the minute after the set-off stands in no entry: tests hold it (`tests/sim/waiting-minutes.test.mjs`), and the task asks for no more.
- A loop that sets off in the last minute of an absence counts as one that waited the whole absence: it stood at the camp in every minute, so the sentence is true.
- main has moved, with its own version 39 of the saved game: the handoff says not to compare.

## Parts neither checked nor named

none

## Checks the product gives this review

From `guidelines/testing.md`, read whole:

- StrykerJS over the changed functions of `simulation`: **not run**. The handoff allows only the focused checks and at most 2 test processes, and the first pass of the tool runs every simulation test in several processes. The product lets the run be skipped only for changes of data alone or with the human's consent, so this stays open for the orchestrator. In its place: 17 breaks made by hand (below), a substitute and not the same check.

## Checks run

| Check | Result |
| --- | --- |
| `git rev-parse HEAD`; `git status --short` at start and end | e9ed291ed; clean |
| `.the-way` against the pinned commit | same, bc3ad67ed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py b36ae9aa2 e9ed291ed` | 96 files, +6770 lines |
| `npm ci`, `npm run build` in a worktree of the head, through the queue | exit 0 |
| `node --test --test-concurrency=2` over 41 files of `tests/sim` and `tests/view` that touch the change | exit 0, no failure |
| `tests/quality`: `test_function_and_file_size.py`, `test_guideline_tables.py`, `test_styleguide_length.py` | OK |
| `tests/invariants`: `test_browser_view_token_values.py`, `test_browser_view_focus_outline.py` | OK |
| `npx eslint src/browser tests/sim tests/view` | exit 0; an earlier run gave 9 errors while my own probe file stood in `tests/sim`, none after I removed it |
| `npx prettier --check src/browser guidelines` | clean |
| `reports/executor-7-measure.mjs 1` (30 days, 12 loops, 6 waiting, one run each) | 3.12 s and 3.89 s in the two arrangements of the acceptance criteria; the longest of the others 6.12 s |

**Breaks by hand** (`reports/review-whole-mutants.mjs`, run from a built worktree): 14 of 17 made the tests fail. Three survived: the words of the tile (finding 14); `leftCamp` at a set-off, equivalent as executors found too; and the character left out of the memory of `wholeSetCheck`, equivalent in a pass, as the backpack's height does not change there without the chest. An 18th found no place in the code and tested nothing.

**Random crowds** (`reports/review-whole-probe.test.mjs`): 60 games of 2 to 5 characters over 700 minutes, some waiting, some with no resurrection left. The strict load took every state; a save, a load and a further catch-up at a random minute gave the state of one catch-up; the open game gave the same as the catch-up. Exit 0. Only 2 set-offs fell in it, so the set-off rests on the tests of the branch and not on this probe. Two earlier failures came from my probe: a program number left unset, and a save cut before the minute the made-up runs could be saved at (their streak was longer than the run).

**Programs without the switch, base against head** (`reports/review-whole-compare.mjs`): each reference program on two maps, 120 cases, a judging and a 4000-minute absence of two loops with a craftsman at work. Identical once the keys of objects are sorted (exit 0); before that all 120 states differed, and the one compared in full differed only in the order of the keys of a loop. So a program that does not wait plays as before in these cases.

**Read instead of run:** the whole diff against the task, the crafted-save paths of `saved-game.ts` and `carried-closing.ts`, and the walks taken over by slices 12 to 19: each requirement left to them has a case with a verdict or a reason.

Not run: `npm test` and the full gate (forbidden by the handoff); a browser (the walks of the executors were judged from their reports). Not walked by anyone in a browser: a rank changing the whole set, „komplet gotowy, kończy pracę” on the card of Siedziba, and the save at a set-off; tests cover the last two, and the first is named unchecked in D-200 and D-492.

## Checks longer than 15 minutes

none

## Reach beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-365 and WAY-419: to judge the move of code and the unnamed parts.
- `reports/review-slice3-report.md`, first part: opened beside the reports of slices 8 and 9, though the handoff lists no finding of it.
- The transcript of my own session: to state correctly what I had read.

## Working copies

- `.runs/review-whole/wt`, worktree of the head: removed.
- `.runs/review-whole/base`, worktree of the base: removed.
- `.runs/review-whole`: removed, `git worktree prune` run. The three probe files named above stay in `reports/`.

## Unread material

57 of the 57 decisions of the index: their binding text was read, the *Rationale* of most was not. No decision that bears on the change stayed unread that I know of. Guideline files that bear on the change were read whole. The reports of executors 12, 13, 14 and 16 to 19 were printed with long lines cut, so parts of some lines went unread.

## Searches not found or unclear

- The handoff allows only focused checks, while `guidelines/testing.md` has the reviewer of the whole change run StrykerJS and allows no skipping without the human's consent; which one holds is not said.
