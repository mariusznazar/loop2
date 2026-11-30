done

# Executor report — slice 14: the testing and saved-game guidelines name the new refusals

Worktree: `the task's worktree root` (branch `task/przedmioty-jako-egzemplarze`).
Base: `4cff637a`. Pin of `.the-way`: `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1` (checked, matches the handoff).

## Commits

- `54e84d1a` test: the club case of `tests/view/chronicle.test.mjs` (1 file, +8 / -4)
- `b0f82275` docs: `guidelines/testing.md` (1 line changed) and `guidelines/coding-saved-game.md` (2 lines changed)

Both commits add files by path. Worktree is clean after them.

## Checks (command — exit code)

- `npm test -- tests/view/chronicle.test.mjs` on the base `4cff637a` (before my change; log `.runs/executor-14/base-chronicle.log`) — **exit 1**. The failing case is „a real encounter whose first strike takes a club into the empty hand and breaks it …”; the stick case passes. Assertion: the chronicle lacks „Tłuk pękł” and the second refill.
- `npm test -- tests/view/chronicle.test.mjs` after the change (log `.runs/executor-14/after-chronicle.log`) — **exit 0**; 33 tests, 33 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py` — **exit 0** (`0 errors`).
- `python -B .the-way/instruction-files/check_instructions.py` — **exit 0** (`0 error, 0 warn, 119 info`).
- Case names in the table: every quoted case name in the two trust-boundary rows (`guidelines/testing.md` lines 176–177, 35 names, including the four I added) was searched with `grep -rqF` under `tests/sim`; **all 35 found**. The four added names are in `tests/sim/saved-game-pieces.test.mjs` (lines 305, 637, 682, 720) and the version-13 refusal name also in `tests/sim/saved-game.test.mjs:2131`.
- Not run: the full `npm test` (not mine). No new `tests/sim/*.test.mjs` file was added, so `test_mutation_test_selection.py` and `test_node_test_selection.py` were not needed for this slice.

## Choices and adaptations

1. **The club case of the chronicle (`tests/view/chronicle.test.mjs`, around lines 423–470).** The handoff says the club gets its piece „in the hand”. The case starts with an empty hand and the first strike must take a piece from the backpack, so I put the three club pieces into the backpack (`backpackPieces`), not into the hand. The first piece is `{ ...pieceOfKind("club"), wear: limit - 1 }` (19 of 20 blows), so the first strike takes it, breaks it, and the second piece (whole) is taken by the second strike. Rejected: putting a piece in `mainHand` — it would contradict „takes a club into the empty hand”. Cost if wrong: small, one line.
   - The `wear` argument drops the `club` key (`{ stick: … }` only). Slice 8 made `Wear` a record of counted weapons only; the club key was read by nothing. The assertions are unchanged.
2. **`previous-programs.ts` row (`guidelines/testing.md` line 177).** The Goal says the row should hold version 14 as the current one where it names versions. I found no place in that row that names version 13 as current: the row says „the current one included”, and version 13 appears only as the boundary of the former strike („granica wersji”), which stays correct. So I changed nothing in that row. `src/browser/sim/previous-programs.ts` names no version number other than the ceiling (`SAVED_GAME_VERSION`).
3. **`saved-game.ts` row.** Added „od wersji 14 także przypadek „the document of version 13 is refused as version, whatever its game holds””. Replaced „brak patyka albo tłuka wśród liczników” with „brak patyka wśród liczników, tłuk wśród liczników” (a club among the counts is refused now). Appended a sentence naming the four refusal cases of `tests/sim/saved-game-pieces.test.mjs` (crafted piece / holder with a key missing or one more; counts of clubs one above or below the pieces; the hand versus the pieces in each gear; the counts of blows holding the stick alone), which covers numbers out of range and wear at or above the piece's blows.
4. **`coding-saved-game.md` (the count of blows and the pieces).** The count bound now says „każdej broni liczonej w sztukach (dziś patyka)”. Added: the wear of a kind-kept-piece weapon stands at the piece and must be a whole number from 0 below its blows; the count of each kind kept piece equals the number of its pieces in every holder (chest, map run's backpack, combat result's backpack, gear); a weapon in hand has a piece exactly when its kind is kept piece by piece. The wording follows the tests the load now has (slice 8), as the table reads them.
5. Slice 8's removed case: the handoff names it as „brak … tłuka wśród liczników”. I did not find a test name for it in `tests/sim/saved-game.test.mjs`; I took the handoff's description and edited the row's wording only. See searches below.

## Own-work check (section 3)

Requirement (Goal): the table names the refusal cases of slices 2 and 8, drops the club-missing case, and the coding guideline states the count and wear rules; the chronicle club case passes with the piece form, its assertions unchanged.
Check: every quoted name in the two rows is found by `grep -rqF` (35/35); the chronicle file passes 33/33 with the club case green, and fails on the base in the club case only. Re-read of the diff: assertions in the chronicle file unchanged (only the setup of the club case moved).
No run failed, so no rerun pair to report.

## Walkthrough and UI check

Not applicable: the change alters no behaviour the user sees (tests and guidelines only); no screen or stylesheet changed, so `walkthrough.md` and `ui_check.md` are not needed for this slice.

## Reach beyond the handoff

- `guidelines/testing.md` read whole (1–510): the handoff named it (before writing a test).
- `guidelines/coding.md` read whole (named).
- `guidelines/coding-saved-game.md` read whole (named, changed).
- `tests/sim/saved-game-pieces.test.mjs` — read in parts (test names at lines 168–348, 637–745 and the case bodies there), not named by the handoff: needed to take the case names from the file as they stand, as the Goal says.
- `tests/sim/saved-game.test.mjs` lines 94–146, 1348–1356, 1432–1520, 2101–2146 (version comments and version-12/13 cases) and the name list by grep: to check the version-13 and version-14 wording.
- `tests/sim/previous-programs.test.mjs` and `src/browser/sim/previous-programs.ts` — grepped for version mentions and case names (for the previous-programs row).
- `tests/sim/pieces.test.mjs:104-114`, `src/browser/sim/types.ts:280-296` (the type `Wear`), `src/browser/sim/run.ts` `newMapRun` signature: to check the arguments of the chronicle club case.
- `foundations/decisions.md` D-471 (13234–13248), which the handoff's table gives as the row-2 entry: read in full.
- `a note in the author's private notes`: a hook blocked my first commit call and asked for this rule before commits; I read it and committed by path with English messages.
- The plan (`.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md`): not read; the handoff gives my section and the row-2 decision.

## Unread material

- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` — read lines 1–151 of 247. The handoff names only line 44 (read). Lines 152–247 not read; not named by my slice.
- The plan — not read (see above).
- `tests/view/chronicle.test.mjs` lines 1–329 and 534 onward — not read beyond the imports, the club case and the names around it; not named by the handoff except lines 330–470 (read, and the case through 504).
- `foundations/decisions.md` D-145 (7152–7197) and D-206 (3918–3970): read in full. `foundations/invariants.md` save-version (1048–1057) and previous-save-programs-reader (1378–1387): read in full.
- `tests/sim/saved-game.test.mjs` 4154–4290: read in full.
- None of the handoff's named files stayed unread.

## Searches not found or unclear

- The case that slice 8 removed („brak … tłuka wśród liczników”): I searched the handoff's wording in `tests/sim/saved-game.test.mjs` and the pieces file and found no test name for it; the row's wording is changed from the handoff's description only. The orchestrator may want the slice-8 report to name the removed test if it still exists under another name.
- The plan's „the change of D-145” (named in the handoff's Foundation-entries list): my slice's *Change* does not touch D-145; I did not look for a change to D-145 beyond its current text.

## Working copies

No worktree or checkout was made. Scratch and logs are in `.runs/executor-14/` (`base-chronicle.log`, `after-chronicle.log`, `foundation.log`, `instructions.log`, `row-names.txt`, `all-quotes.txt`); these are logs, not copies of the repository, and are inside the ignored `.runs/`.
