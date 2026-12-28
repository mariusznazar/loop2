# Report: renumbering and merge of origin/main

**Status:** done

**Commits:** d9eafbdf (renumbering alone), 398d7a6f (merge of origin/main 4a8e461b). Nothing pushed.

## Map of numbers

References counted in the tracked files and in the record's original, before and after the one pass; every pair of counts is equal and no old number stands where it is not also a new one.

| Old | New | References |
|---|---|---|
| D-993 | D-1002 | 29 |
| D-994 | D-1003 | 12 |
| D-995 | D-1004 | 60 |
| D-996 | D-1005 | 14 |
| D-997 | D-1006 | 8 |
| D-998 | D-1007 | 67 |
| D-999 | D-1008 | 41 |
| D-1000 | D-1009 | 46 |
| D-1001 | D-1010 | 29 |
| D-1002 | D-1011 | 11 |

The commit changes 27 files, `foundations/decisions.md` among them, 114 lines each way. Left as they are: `merge-handoff.md` (it gives the map), `task.md` (no such number), and in `cycle.md` the one "decisions to D-1001", which is main's number. The row with this map in the *Events* of `cycle.md` is the orchestrator's to write; I added none.

## Conflicts

| File | Resolution |
|---|---|
| `foundations/decisions.md`, D-560 | Both paragraphs stand (furnace, then the campfire of the camp). Relations are the camp's, which hold main's three. Verification is main's, with "on a map" added, since tests hold the camp's part. Rationale and Rejected hold both additions |
| `foundations/decisions.md`, D-1006 beside main's D-998 | Both entries stand |
| `foundations/decisions.md`, D-992 Verification | `none`: main's tests hold the part on things that need a furnace, the camp's tests the part on the chest and the campfire, so neither gap is left |
| `src/browser/sim/saved-game.ts` | Imports of both, without `CampfireId`, which main no longer uses; version 37 |
| `tests/sim/carried-document-35.mjs` | Main's; the two differed in the header alone |
| `tests/sim/carried-fields-fixture.mjs` | The pattern holds the camp's branches and `furnace` |
| `tests/sim/saved-game-fixture.mjs` | Version 37; the comment names the furnace of 36 and the camp of 37 |
| `tests/sim/saved-game.test.mjs` | 37 is current, 36 one of the others |

Merged by git but wrong together, and changed: two tests of the carrying of version 35 in `tests/sim/carried-versions.test.mjs`, now one for 35 and 36; the version numbers in `camp-programs`, `saved-game-camp`, `saved-game-pieces` and `saved-game-spells` tests.

## Saved game

`SAVED_GAME_VERSION` is 37. New: `tests/sim/carried-document-36.mjs` (main's `DOCUMENT` at 4a8e461b) and `tests/sim/carried-fields-36.test.mjs`. Versions 35 and 36 start the camp extinguished and every character full, their camp programs and assignments kept. A test holds that the sword and the furnace in the Understanding, „Rozpal — piec”, ore and a map rule making the sword stay after the carrying of 36.

## What main brings against the camp

| Point | How it is held | Test |
|---|---|---|
| The camp's view of a map run had no `furnace` field, and its type cast hid that | `campView` gives `furnace: null`; the cast is now `satisfies Omit<RunView, "mapId">`, so the next new field of a run stops the type check | typecheck |
| The sword in a camp program | The program check refuses it (main). In `camp-pick.ts` an action no camp program may hold also gives way to the next rule and gives no stop | `camp-pick.test.mjs`, "the making of a thing that needs a furnace gives way to the next rule and stops nothing" |
| The sword under way in a loaded save | Fixed. Before, its end would have paid practice and reported a sword, with nothing made and no ore taken. Now `camp-landing.ts` ends it in nothing and the next rule is looked at | `camp-landing.test.mjs`, "an action no camp program holds ends in nothing" |
| An older program that names the sword | The reader makes a gone part of it (D-992, D-547). The rule is passed over, the next one works, and its reason is told where it cannot | `saved-game-camp.test.mjs`, "a camp program of version 36 that names the sword is carried, makes none and works by its next rule" |
| No action of the furnace at the camp | None is on the closed list; one under way in a loaded save, „Przekuj” too, ends in nothing | the same test of `camp-landing.test.mjs`; the closed-list tests of `camp-programs.test.mjs` |
| „Wytwórz” of the camp program leaves out what needs a furnace | Main's code and tests, unchanged | `tests/sim/camp-programs.test.mjs`, `tests/view/camp-programs.test.mjs` |

**One case without a reason on the card:** a camp program whose only rule names the sword shows „W obozie” alone and counts no stop, since a gone part never holds (D-547; task To do 5: with no rule that matches, „W obozie” and no stop). The game never writes such a program, as main refused it from the start, and the editor marks the rule „nie działa w tej wersji”. A stop with a reason of its own would need a new kind of stop in the saved game; I added none.

## Checks

| Check | Exit |
|---|---|
| `heavy.py -- node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"`, on 398d7a6f, 13 min | 0, no failing test |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| ESLint on the changed code files | 0 |
| Prettier `--check` on the changed code files | 0 |
| `foundation_check.py` | 0, 0 errors |
| `check_instructions.py` | 0, 0 errors, 0 warnings |
| `tests/quality/test_function_and_file_size.py`, since both sides grew `saved-game.ts` | passed, 2 tests |
| `tests/invariants/test_simulation_isolation.py` | passed, 6 tests |

- The two camp tests seen failing with both guards switched off in `dist/`: `camp-pick` and `camp-landing`, one test each; the built files were put back.
- One earlier focused run (543 tests, before the commit) had 1 failure, in the new test of the older program: my test gave the program to a mage, who has no skill of making. It gives it to the craftsman now; the rerun of that file passed, 16 of 16.
- That focused run went outside the heavy queue, with 2 processes and about 12.9 GB free.
- The full run used 2 processes, since 9.1 to 9.3 GB was free and 6 need 10.
- **Not run:** the full gate, `tests/balance`, the rest of `tests/invariants` and `tests/quality`, `tests/browser`, the tests in `tests/` itself, any mutation run, any walk in a browser. CI runs the gate on the request. The time limit of the catch-up (5 s) was not measured again.

**Other places that state what changed:** searched for the version numbers 35 to 37 beside "version" in `src`, `tests`, `foundations`, `guidelines`, `.claude` and `docs`; those found are changed as above. No other place found.

**Reach beyond the handoff:** D-206, D-547, D-560, D-992, D-994, D-996, D-1004, D-1010 in `foundations/decisions.md`, for the conflicts and the gone part.

**Working copies:** none made.

**Unread material:** none. `guidelines/coding.md`, `coding-saved-game.md`, `coding-simulation-module.md` and `testing.md` were read whole only after the commit, and the change compared with them: nothing to correct.

**Searches not found or unclear:** none
