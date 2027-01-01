PASS 46272d243f85239d5c6a28fbea75b329a5c84f78

# Review of the whole change, `zapis-podrozy`

Range `cf8c8a40588a9005c7d638a3730ad39ce14ec28f..46272d243`, three commits, by one author without slices. Blocking: 0. Minor: 6. Out of scope: 2 (both under Declined to judge).

The change does what the task asks: version 50 holds the journey, the strict load refuses a journey that cannot be one, a carrying ends a going journey as a safe return, a reset closes it as a manual map run, and the page says so. Rows 1 to 4 of the settlements are choices of the day's advisor; I judged the code against them and do not call them approved by the author.

## Findings

### Critical, Important

None.

### Minor

1. **`guidelines/coding-saved-game.md:278` against the new section at 395-414.** The older paragraph still says the load compares nothing else with the game's data ("Niczego innego z danymi gry nie porównuje (D-213)"), and the next one says a change of data does not raise the version by itself, with its exceptions listed. The new section adds a comparison with the data (the pieces missing from a tile against what the seed puts there) and says a change of that raises the version; the older list of exceptions does not name it. Someone who tunes `src/browser/sim/data/lands.ts` and reads only the version rule gets the opposite instruction, and the saved journeys of players would then be refused and ended by the reader. D-213 itself is right. Evidence: reading both places; `journeyWorld` in `src/browser/sim/saved-game.ts:2226`. Slice: none.
2. **`foundations/decisions.md:4276`, the Rationale of D-208.** "only by stopping earning loops by ending a journey and by deleting programs" lacks a comma, so it reads as if loops are stopped by ending a journey; the same sentence goes on with "those two ways", which are now three. Form only, the binding text is right. Evidence: the line. Slice: none.
3. **`tests/sim/saved-game-fixture.mjs:294-304`, the comment over `DOCUMENT`.** It says the document holds "a manual map run, a journey, an earning loop and a report" and, eight lines on, "It holds no journey: `WITH_JOURNEY` does". The first list is wrong; at the base it read "a manual map run, two earning loops and a report". Evidence: the lines and the base's text. Slice: none.
4. **`src/browser/sim/journey-world.ts:66`, a clamp no test holds.** `Math.max(0, …)` keeps a tile's stock from going below zero where a save counts more missing pieces than the tile had. The test "a character on a tile not revealed and more pieces missing…" (`tests/sim/saved-game-journey.test.mjs:342`) looks only through `takeJourneyPieces`, which gives 0 for a negative stock too. With the clamp removed from a copy's `dist/`, all five test files of the journey stay green. The behaviour today is right; an assertion on `revealedTile(...)` would hold it. Slice: none.
5. **`src/browser/sim/carried-closing.ts`, `readOutings`: the order of two unsettled deaths has no test.** `teamAfterRun` settles the death of the map run before it asks whether the journey's death still finds a use of the resurrection. Replacing `teamAfterRun(team.team, run, nowMs)` by `team.team` survives the five journey files and `carried-outings` and `carried-save`. My probe of a save with both deaths shows the right result with 0, 1, 2 and 3 uses spent (with 2 spent the run takes the last use and the journey's character comes back bare), so this is a gap in the tests, not a fault. Slice: none.
6. **Comments not wrapped after the edit**, among them in `src/browser/sim/carried-closing.ts`, `carried-outings.ts`, `kept-copy.ts` and `closed-outings.ts`: single lines of up to about 140 characters beside lines of about 100. Nothing checks it; it only reads worse. Slice: none.

## Structure

The size rules report nothing over a threshold. `saved-game.ts` grew from 2766 to 2923 lines (the one file D-425 exempts); `carried-closing.ts` 384 to 462, `carried-save.ts` 686 to 722, `closed-outings.ts` 186 to 209, `reset-scope.ts` 194 to 226, `start-anew-lines.ts` 95 to 126. Map run and journey share `runBody` and `managedRun` in the load and `single` / `closing` in the carrying, so no reader was copied. I found no code left without a user.

## The author's walk

The walk covers each sentence a user can read, in both layouts, and its verdicts agree with the code and tests. What was not walked in the browser is listed with a reason (no screen starts a journey yet) and has tests. No picture is among the files of the three commits; the screenshots stand in the repository for them.

## Declined to judge

- Siedziba shows a character on a journey as if it stood in the other character's map run (observed by the author): the screens of the journey belong to task 4 of the plan.
- Practice and the records „Najdalej” for a journey ended by a carrying (point 33 of the project): task 9 of the plan; D-546 says now that no practice is paid.

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- Mutation testing (`guidelines/testing.md`): run, incomplete. StrykerJS on the changed statements of `closed-outings.ts`, `reset-scope.ts`, `carried-save.ts`, `carried-closing.ts`, `saved-game.ts`, `journey-world.ts` with five test files reached the 15 minute limit and was stopped with no result table. In its place I broke 31 points by hand in the copy's `dist/`: 23 were caught by the five files. Of the 8 that were not:
  - a character standing in several outings (`taken`): caught by `carried-outings.test.mjs` / `carried-save.test.mjs`;
  - a gap in the tests: the clamp (finding 4) and the order of two deaths (finding 5);
  - no difference a player or a test could see, by reading: the check of an odd number of revealed values (the count of tiles refuses it already), `journey.death` without the settled check (settling twice changes nothing), the fate "completion" of a journey (given only for a crafted `solvedMapRun`; probed, harmless), the number -1 for a journey of an unlisted character, and the order of the run's and the journey's pile of pieces that reach `goodsOf` (the order of the backpacks that D-546 binds is held by the tests of `closed-outings`).
  - Not covered by any break: the view files and the text lines.
- Where the expected values come from: read for the new tests; they come from the task, the decisions or values written in the fixture, none copied from the code's output.
- Version and its document: version 50 with `DOCUMENT` and `WITH_JOURNEY`; version 49 copied whole to `carried-document-49.mjs` and carried in `carried-versions` and `carried-fields-49`.

## Checks run

- `git rev-parse HEAD`: `46272d243…`; `git status --short`: empty before and after.
- `.the-way` HEAD `05c7b2724b8d246d007518ad38d3e955c977fef8` equals the gitlink.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/task-cycle/change_file_sizes.py cf8c8a4… 46272d243`: exit 0.
- `node tests/quality/eslint-size-rules.mjs` through the shared queue: exit 0, nothing over a threshold in 1398 files.
- `gh run view 53068451553`: head `46272d243…`, success, all four parts and the manual tests. I did not repeat these tests here.
- Probe of crafted and of real saves, in my copy (script removed), exit 0:
  - 36 journeys of three programs played to their end (13 deaths, 23 returns), 1043 states saved and loaded: each came back equal, paused where it went on; at the sampled moments both a reset with „Mapy” and a carrying kept the count of every piece, lost ones named, and took no use of the resurrection.
  - Places near the largest safe integer: refused within 16 ms, and the reader still carried the rest. 12 000 revealed tiles: loaded in 24 to 35 ms.
  - Keys named `__proto__`, one character in a map run and a journey, `solvedMapRun` put into a journey, two unsettled deaths: each carried to a game the strict load takes, nothing given twice, „Podróż” named where it could not be read.
- The `decision:` lines of D-208, D-212, D-546, D-1010, D-1450 and D-1451 compared with their sentences: each new part has a test; D-546 itself names its one unchecked part.
- Not run: no browser of my own; I relied on the author's walk and on the tests of the views.

Long command: `stryker.js run --concurrency 2 …`, stopped at 14.5 minutes. It ran two processes, as this machine allows; its first run of the five files took 33 s, and every break that the tool cannot narrow repeats such a run.

Reach beyond the dispatch: none. Read outside the repository, as the handoff allows: the project's definition.

Working copies: `.runs/review-whole/` with the diffs, the probes and a detached worktree `wt`; the worktree was removed with `git worktree remove --force` and pruned, and the directory removed. The dependencies of the reviewed worktree, linked into it, stand as they were.

**Unread material:** 13 decisions of the index of my selection read whole (D-96, D-104, D-169, D-171, D-206, D-207, D-213, D-386, D-402, D-546, D-1010, D-1160, D-1168), and besides them D-1450 and D-1451, added by the change. D-208 and D-212 read in their binding text and in the diff. Of the other decisions of the selection listed in full I read only the part up to D-546 in the index, and those listed by heading I ran through by heading, picking out those on saves, resets, copies, the chest and the resurrection; none of those seemed to bear on the change unread, apart from D-168, D-172, D-173, D-183, D-217, D-219, D-474 and D-661, which touch the same area and stayed unread. Guidelines not read whole: `guidelines/styleguide-browser-view.md` (read: the roles, the sections of screens, the phone layout, touch, the check in both layouts and the screen Programy) and `guidelines/coding-browser-module.md` (read: its rules; not the table of files nor the rest of its sections). Of the project's definition: points 7, 33, 35 and the account of size.

**Searches not found or unclear:** I searched `src`, `foundations`, `guidelines`, `tests` and `.claude` for places that still say a journey stays out of the save or that version 49 is the current one, and found none beyond the findings above.
