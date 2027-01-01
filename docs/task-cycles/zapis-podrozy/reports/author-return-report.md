# Author's report: the return step, zapis-podrozy

**Status:** done

Commit: `8a11e9372` on `task/zapis-podrozy`, pushed. One file: `foundations/glossary.md` 1/1.

## What was compared and corrected

Compared with the code: the entries the change writes or alters (D-169, D-208, D-212, D-213, D-546, D-1010, D-1450, D-1451), those the task names, the invariants save-version, saved-game-reader, death-settled-once, trip-run-end and previous-save-slot, the glossary terms of the area, and the part map of `simulation` and `browser-view`. My own search went by the names the change's code adds (`keepCopy`, `KEPT_FROM`, `runBody`, `managedRun`, `SavedGameState`, `saveJourneyWorld`, `journeyReturned`, `keptJourneyProgram`, `OutingsAtReset`, `KeptGame` and others), by "journey" and by "save, load, reset or carry" near "map run" or "loops".

- **Corrected:** the glossary term **copy** said "the program a map run carries out", while D-169, D-546, D-1450 and D-1451 speak of the copy of a journey, and the code gives a journey one. I listed the uses of the word; those of the binding sentences that name no outing concern the screen of a map run or the list of programs. No use had to be rewritten.
  - Before: "A copy is the program a map run carries out, taken from one of the player's programs at the start of the map run, at a switch of the character to another program or at the start of an earning loop, whose changes reach a program by the player's save and on which a map run restart carries on."
  - After: "A copy is the program a map run or a journey carries out, taken from one of the player's programs at the start of either, at a switch of the character to another program or at the start of an earning loop, whose changes reach a program by the player's save and on which a map run restart or the „Restart” of a journey carries on."
  - Mark: `the cycle's`. English: the program a journey carries out is a copy too, as that of a map run. Polish: program, który wykonuje podróż, też jest kopią, tak jak program przejścia mapy.
- **Left as it is:** the term *completion*. It speaks of a map run, and the changed entries call the end of a journey a return, never a completion. The code's field `completion` of a journey came with the previous task.
- **Left as they are:** the invariants. Each still holds as written, and the change sets no rule that none of them covers and that the task asks to be one.
- **Part map:** no source file was added, and the new tests fall to the same part as their neighbours. Nothing to change.
- **Environment facts:** the change rests on no new source outside the product.

## Settlements

Row 1: D-212. Row 2: D-169. Rows 3 and 8: D-546. Row 4: D-208. Row 5: D-1450 (D-96 had no room). Row 6: D-1451 (D-402 had no room). Row 7: D-1010. None was missed. The two projected entries stay with plan task 9: the code makes only a part of them true, and the task keeps them there. Rows 1-4 stand as choices of the day's advisor, not confirmed by the author.

No further choice of the change binds after the merge beyond what the entries and `guidelines/coding-saved-game.md` hold; the saved form of the revealed tiles (steps from the tile before) stands in that guideline.

**Parts and their checks:**

- D-169, „(z podróży)” and the „(n)” where the name is taken: `tests/sim/kept-copy.test.mjs`, `carried-journey.test.mjs`.
- D-208, the sentence that names the journey, going on or ended: `tests/view/game-saver.test.mjs`. Its role `warning`: unchecked, and *Verification* of D-208 names it.
- D-212, a going journey stands paused at the minute of the save; an ended one comes back as it ended, nothing given or taken twice; no time between moves it: `tests/sim/saved-game-journey.test.mjs`.
- D-213, missing pieces of a resource not on the tile refused, an excess loads: `saved-game-journey.test.mjs`; save-version.
- D-546, a carried journey ends as a safe return, no practice, no use, gear and whole backpack: `carried-journey.test.mjs`.
- D-546, the order of the room in the chest: `closed-outings.test.mjs`, `carried-journey.test.mjs`.
- D-546, „Mapy” closes a journey as the map run: `reset-scope.test.mjs`.
- D-546, an ended journey, its unsettled death, its copy, a lost character: `carried-journey.test.mjs`, `closed-outings.test.mjs`; death-settled-once. That functions changed on a journey come along with its kept program is held by the test for a map run alone, through the one function `keepCopy` both use.
- D-546, an unreadable end gives nothing, the things and „Podróż” named: `carried-journey.test.mjs`; saved-game-reader.
- D-1010, a carrying as a return, a reset with what the character left the camp with unless it had returned: `carried-journey.test.mjs`, `reset-scope.test.mjs`.
- D-1450, both sentences and their places: `tests/view/carried-notice.test.mjs`.
- D-1451, each field of the reset and „Wszystko”: `reset-scope.test.mjs`, `tests/view/page-reset-scope.test.mjs`. The sentences of the window: `tests/view/start-anew-window.test.mjs`. The sentence after the reset with one and with two programs: `page-reset-scope.test.mjs`.

No decision the change writes carries a pair of examples that a test holds; in D-208 and D-212 the described `tests:` clause is already gone.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- Not run: tests, since one line of the glossary changed; the pull request's CI runs the whole set.

Walk: none, the step changes nothing a user sees. Reaches beyond the dispatch: none. Working copies: none made.

**Other places that state what changed:** searched the English text of the foundation for "copy" and "copies" and the source comments for "the copy is/of"; nothing else says that only a map run has one.

**Unread material:** none

**Searches not found or unclear:** none
