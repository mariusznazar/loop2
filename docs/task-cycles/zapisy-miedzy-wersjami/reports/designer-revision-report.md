# Designer revision report — zapisy-miedzy-wersjami

Status: done
Spec: `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`, revised in place once, against `reports/spec-findings.md`

## Questions sent and answers

None sent. Finding 2 was answered by the day advisor through the orchestrator before the rest was done, and stands in the task as Q15: the unsaved changes of the copy are kept as a new program „{name} (z wyprawy)”.

## What was done with each finding

1. **Sums and counters beyond the safe integers — fixed.** A new rule *Numbers*: a sum stops at the largest safe integer; a number that hands out the next one is readable only up to 2^52, a greater one is replaced; an unusable moment of the resurrection's clock counts as unreadable. The findings' inputs are among the tests.
2. **Unsaved changes of the copy — fixed by Q15.** A new part *The unsaved changes of the copy* and one more unit, used by carrying and by the reset with „Mapy” or „Postacie”.
3. **False conflict — fixed.** The game stands still, clock, store and saver, from the last request of step 1 until the act ends, and goes on after a failure.
4. **Reason against D-308 — fixed by staying within D-308.** The element's own place always shows the text; the reason of the rule shows only where D-308 shows one; a group with a gone condition is dark with no reason. D-308 is named as unchanged.
5. **Business event — fixed.** `saved-game-reset` covers the whole reset alone; the line of the list in `guidelines/coding.md` is among the changes. D-252 holds no list of its own.
6. **Judgings after a swap — fixed.** Every restored game takes a new moment of making; D-441 is among the changed decisions.
7. **Error of the reader during a restore — fixed.** The present game stays and goes on, one sentence, the console line of a load failure.
8. **Missing decisions — added.** D-169, D-118, D-195, D-441, and besides them D-173 (the closing asks no question) and D-207 (no moment of saving while the game stands still).

## Readings taken where no source answers

- A program made from the copy is added also when the copy's program is no longer on the list, by the game's own measure of unsaved changes, and also when the run had already ended.
- A copy equal to what its program holds at the closing adds nothing, since Q15 says "only when the copy differs from its source program".
- Q15 asks for a notice where a limit does not allow adding the program. The game has no limit on the length of a name (D-169) nor on the number of programs, and the save shrinks at the closing, so no such case was found and no sentence is designed for one; the spec says what a later limit must add.
- A program of a loop is not kept: the player cannot edit it there.
- After a restore the remembered judgings and the map's creature record start anew in the browser.
- The wording of the Q15 sentences is left to the maker, since the task gives none.

## Ways weighed

- Finding 1: stopping a sum at the bound (chosen) or calling it unreadable and naming a loss (lost: takes a good practice for a bad addition).
- Finding 3: standing still (chosen) or waiting for a late save and taking its revision (lost: the state saved and the state replaced would differ, and a save could always come after the wait).
- Finding 4: staying within D-308 (chosen) or changing it to show a reason in a dark group (lost: D-308 rejected exactly that, "a dark bar with an amber reason beside it").
- Finding 6: a new moment of making (chosen) or removing the values at the opening (lost: clears only the browser that made the swap).
- Finding 5: the event for the whole reset alone (chosen) or a reason in the body of a save (lost: the server would log the browser's word).

## The four checks

1. Placeholders, empty sections: none.
2. Contradictions: the copy stood among what is not carried, corrected; the sentence that a strictly loaded game keeps its moment, replaced; the rule of sums reached only the reader, widened to the reset that uses the same units.
3. Several independent changes: no, as before; the order of slices in the first report holds.
4. Requirements readable two ways: the readings above are each written in one way.

No test, build or check was run; the role forbids it.

## Reaches beyond the dispatch

Reading only: decisions D-118, D-131, D-169, D-173, D-195, D-205, D-308, D-310, D-323, D-440, D-441, for the findings and their neighbours; `src/browser/view/state-store.ts`, `game-saver.ts`, `app.ts` and `judging-cache.ts`, and the parts of `src/browser/sim/programs.ts` and `program.ts` on the copy and the judging of rules; `guidelines/coding.md`, the sections on logging. The rationale and rejected ways of D-205, D-310 and D-440 were not opened again.

**Unread material:** none.

**Searches not found or unclear:** a limit on the number of programs or on the length of a program's name — searched in `src/`, `guidelines/` and `foundations/`, none found; D-169 says that a name has no limit.

## Working copies

`.runs/designer`, with two small scripts that edited the text of the spec; removed before the return. No worktree and no clone was made.
