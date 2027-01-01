# Fix report: drogowskazy-w-programie

**Status:** done with concerns

Concern: the first CI attempt on the final head failed in one test of the local start (see Checks); the rerun of the same commit passed.

Saved-game version is now **56**.

## Heads

- **Fix head:** `bb25ff4f4` (the fix of the findings alone).
- **Merge 1:** `0ce070aa9`, `main` with PR 341, made before the signal about version 55. No conflicts. Version stayed 54.
- **Merge 2 and final head:** `76ab191fe`, `origin/main` at `22ba8b964` (PR 342), with the move from version 54 to 56. Pushed.

## Merge 2: conflicts and how I resolved them

- `sim/saved-game.ts` (54 against 55): 56.
- `saved-game-fixture.mjs`, `saved-game-dish`, `-fight`, `-pieces`, `-spells`, `saved-game.test.mjs`: current version 56. In `saved-game.test.mjs` the older versions now include 53, 54 and 55, each with its minimal document.
- `carried-document-53.mjs`, added on both sides: `main`'s file taken; the two documents were deeply equal.
- `carried-versions.test.mjs`: `main`'s comments, plus the document of version 55 in the version lists.
- `foundations/decisions.md`, both sides appended at the same place: both kept, `main`'s D-1510 and following first, then D-1575 and following.

Changed in the same step, without a conflict:

- New `tests/sim/carried-document-55.mjs` (`WITH_JOURNEY` of `main`'s fixture at `22ba8b964`, written out by a script and formatted) and `carried-fields-55.test.mjs`. A saved game of version 55 loads and is carried like any older one, with `main`'s new fields; the field test and the journey, version and carried-knowledge tests read it.
- `carried-journey.test.mjs` and `carried-save.test.mjs`: version lists extended.
- `carried-fields-versions.test.mjs`: version 54 stays in `VERSIONS_WITH_NO_DOCUMENT`; its comment now says that no server ever saved a game of version 54.

No guideline and no decision names the version 54.

## Findings

Each new check was run against the reviewer's mutant, applied to the built file in `dist/` and restored after; all 13 mutants made their test fail.

| # | Verdict | How | Check |
| --- | --- | --- | --- |
| 1 | fixed | A carried-save case and the reset case now check „Wędruj” and the three conditions, and that no announcement is set, under D-548 and D-118 lines. | mutants: carrying with the old lessons; reset with the old lessons |
| 2 | fixed | Case on the way back, farthest 12 and distance 9. | mutant: the distance falls through to the farthest |
| 3 | fixed | `data.test` asserts first number, least, greatest and step of both rows. | mutants: first number 11 of each, greatest 300 of the farthest |
| 4 | fixed | Two cases in `rule-pick-view`: the pick of a land changes the program; the pick of a direction changes it both ways and the action's field reads it. | mutants: land branch off, direction branch off, direction left out of the field |
| 5 | fixed | All farther tiles revealed. | mutant `return true ? unrevealed : around` |
| 6 | fixed | A test where each of the three conditions decides a minute from the condition of a group, and `D-1575` lines on it, on the map case and on the learning case. Turning back stays named as unchecked in *Verification*. | the new test |
| 7 | fixed | Three lands, the first two named. | mutant `slice(index - 1)` |
| 8 | fixed | `["forest"]` refused. | mutant without the `typeof` check |
| 9 | fixed | Sentence in D-443 and a case under it. | mutant without the exception |
| 10 | fixed | `away` moved inside the parenthesis of the optional fields. | reading |
| 11 | fixed | The headers and titles say three conditions. | reading |
| 14 | fixed | The comment of `landOfMap` says what the game reads it for. | reading |
| 15 | fixed | `D-1575` line in `land-bounds.test.mjs`; that part left *Verification*. | foundation check |

## Foundation changes

- D-443, one sentence added (the cycle's, from finding 9). English: a rule that holds „away from the camp” is still asked the direction after a reset closed the journeys. Polish: „A rule that holds „Dalej od obozu” is asked it also where a reset closed the journeys, so that the player can turn it back.”
- D-1575, *Verification*: the part about the names of the lands removed, with its two examples.

## Checks

- After the fix: `npm run build`, `npm run typecheck`, `foundation_check.py` (0 errors), eslint on the changed files, size rules: exit 0. The seven affected test files: 168 pass.
- After merge 2: the same static checks, exit 0; 562 tests pass over the carried, saved-game, journey, data, closed-list and rule-pick files, through the heavy queue.
- CI run 53151356682 on `76ab191fe`, attempt 1: **failure**. Parts 2, 3 and 4 passed; part 1 failed in `tests/invariants/test_local_start_access.py::test_the_certificate_holds_for_the_address_the_game_stands_at`: the local server met `EADDRINUSE` on its port. This branch changes nothing in `scripts/` or `tests/invariants`; that the cause is a port taken by chance on the runner is my guess.
- Attempt 2 (`gh run rerun --failed`), same commit: **success**, all four parts and `tests-manual`.
- Earlier runs I cancelled: 53148942276, 53149255697 (each superseded by a merge).

Not run locally: the whole sets, the four carried sweeps and `carried-version-groups` (CI ran them).

## Walk

On the merged state (`76ab191fe`), local game, headless Chromium, made-up account, composed saved game. Computer 1280 x 720; phone 360 x 740 with touch.

| Case | Computer | Phone |
| --- | --- | --- |
| Program made in the editor: „Najdalej w tej podróży co najmniej 10” → „Idź — obóz”; „Jestem w: Las” and „Zawsze” → „Wędruj — dalej od obozu” | pass | pass |
| The three cells at the end of „Teren”, the three lands, „Dokąd wędrować?” | pass | pass |
| The journey goes to 10 tiles and returns with no change, window „Postać wróciła do obozu” | pass | pass |
| Text over frame, sideways scroll (`phone-measure.js`) | not applicable | pass after the build and after the journey |
| Side observation | none new | none new |

Not checked: a map run, group conditions (walked before the merges), attacks on the journey (none happened in either run), Firefox, Edge, a real phone.

## Images for the pull request

All in `mariusznazar/screenshots`, branch `loop2/drogowskazy-w-programie`, on the merged state. They replace the earlier set.

- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-pick-cells.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-pick-lands.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-wander-direction.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-editor.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-journey.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/computer-end.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-pick-cells.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-pick-lands.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-wander-direction.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-editor.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-journey.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/8e2ae4597708cbd4fa7c8d42620d5996dc519ff2/loop2/drogowskazy-w-programie/merged/phone-end.png?raw=true

## Choices

- Version 54 keeps no frozen document. Rejected: keeping a made-up one. Cost: none, since no server ran that version.
- The reviewer's findings 12 and 13 are not in the findings file and were not touched.

## Reaches beyond the dispatch

- One rerun of the failed CI part; two of my own CI runs cancelled.

## Defects left uncorrected

- `tests/invariants/test_local_start_access.py`: the failure above can recur, since the local start can meet a taken port. Outside the task.

## Other places that state what changed

Searched `src`, `tests`, `guidelines`, `foundations`, `.claude`, `.agents`, `scripts` for the version numbers 54 and 55 and for the subjects of findings 10, 11 and 14. Changed: the places listed under merge 2 and in the findings table. No other place found.

## Working copies

Removed: `.runs/author/` (probe scripts, test logs, shots, the screenshots clone), `.playwright-cli/`, `.runs/local-start/`. The local server and the browser are stopped.

## Unread material

- `.the-way/task-cycle/change/fix.md` was read after the fix and the walk, before this report. Its rule that a fix does not repeat the walk is not followed here because the handoff asked for a brief look after the merge.

## Searches not found or unclear

- `fix.md` says a handoff asking for a walk does not make the fix walk it (WAY-406); the handoff and the coordinator asked for the walk and screenshots, which I did.
