# Report: executor of slice 9

**Status:** done

## Commit and files

One commit, `a75f4a3b5` `feat(simulation): :sparkles: hold the switch, a waiting loop and the time waited in saved game version 39` (not pushed).

| File | + | - |
|---|---|---|
| src/browser/sim/saved-game.ts | 98 | 28 |
| tests/sim/carried-document-38.mjs (new) | 1930 | 0 |
| tests/sim/carried-fields-38.test.mjs (new) | 8 | 0 |
| tests/sim/saved-game-waiting.test.mjs (new) | 168 | 0 |
| tests/sim/carried-fields-fixture.mjs | 1 | 0 |
| tests/sim/carried-versions.test.mjs | 31 | 2 |
| tests/sim/saved-game-documents.mjs | 7 | 0 |
| tests/sim/saved-game-fixture.mjs | 7 | 4 |
| tests/sim/saved-game.test.mjs (outside *Change*) | 12 | 4 |
| tests/sim/saved-game-pieces.test.mjs (outside *Change*) | 2 | 2 |
| tests/sim/saved-game-spells.test.mjs (outside *Change*) | 8 | 3 |

What the strict load now does: version 39; `waiting` in place of the map run (`run: null`) for a program with the switch, on a map the character has completed, uint32 seed, safe integer moment, same counters as a running loop, no changed slots; `waited` on a report line. The switch itself needed no new code: the program check of slice 3 already admits it in a map program and refuses it in a camp program; a test now holds that at the load. `saved-game.ts` is a named exception of D-425 from the file limit, so nothing was moved out first.

## Checks

- Test first: `node --test --test-concurrency=2 tests/sim/saved-game-waiting.test.mjs`, before the code: exit 1, "a waiting loop survives a save and a load" got `{ok:false, reason:"shape"}`.
- Invariant save-version, refusal tests seen failing (command above):
  - with the switch check, the "more minutes than the line's" check, the completed-map check of a wait and the program kind passed to the check removed for a moment: exit 1 (waiting loop, switch and report line refusals fail);
  - with `waiting` admitted beside a running map run: exit 1 ("a map run that goes on beside a wait is refused" fails);
  - code restored (`git checkout` of the committed file, rebuild): exit 0, 7 of 7.
- `npm run build`: exit 0.
- The 13 test files of the slice's *Checks* plus saved-game-pieces and saved-game-spells, final run: exit 0, 352 of 352.
- Every other sim and view test file that reads the changed fixtures, documents or version constant, plus carried-fields-26 to -36: exit 0, 312 of 312 (through the heavy queue).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK, 2 tests.
- ESLint and Prettier on `saved-game.ts` and `tests/sim/*.mjs`: clean.
- Not run: the full suite and `npm test` (forbidden by the handoff); Stryker (the reviewer's).
- No check command ran longer than 15 minutes.

An earlier run of the slice's *Checks* had 3 failures caused by my own unfinished fixtures (not flaky): the loop program's switch had no row in the skipped list; the lanterns of the version 38 document were missing from the shared expectation of carried pieces; the `waited` minutes of the fixture exceeded the "open line of one minute" edge case (the fixture now says 1).

## Own-work check

Requirement most at risk: "a state saved while a loop waits loads into the same state and passes on as if never closed", in the running product and not only in the functions. Checked by the walk below and by the test "a game saved in the middle of an action of a waiting character passes on as if never closed". Both passed.

## Walk

What the user sees differently: a saved game of version 38 is carried into the new version once; a saved waiting loop loads instead of being refused. The switch cannot be set in the view yet (slice 12). Where: `npm run local`, https://127.0.0.1:63874, Playwright CLI (headless Chromium), Windows 11, desktop layout. Saved games were put on two new accounts through `POST /api/accounts` and `PUT /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| A version 38 save (`DOCUMENT_OF_38`) is carried: the page says the game has a new version, the three characters and the chest stay, the stored save becomes version 39, no program has the switch | screen after sign-in, `GET /api/saved-game` | passed |
| A version 39 save with a waiting loop loads as a game, the card says „czeka na komplet”, and after a reload the stored save still holds `run: null` with the same `waiting` | screen after sign-in and reload, `GET /api/saved-game` | passed |
| side observation | browser console | one 401 on `/api/account` before signing in, the signed-out probe; nothing else |

Not checked: the phone layout (no screen changed); the reload of a waiting loop made by play, and the line and sentence of the report for a loop that waited, which the plan leaves to the walk of slice 19 (point 13 and the reload of point 14). Today the sentence above the team still says „1 pętla chodziła bez przeszkód” for a loop that waited the whole absence; that is slice 19's change, not an error of this one.

## Choices and adaptations

- "A map the game has and has opened" is read as: a map of the data that the character of the loop has completed (D-490, the same rule as for a running loop; a completed map is always among the game's `solvedMaps`). Rejected: any solved or sendable map. Cost if wrong: stricter than meant, so a save the game could make would be refused; the game starts a loop only on a completed map, so none can today.
- The plan says the wait of a loop stands in the skipped list of `carried-fields-fixture.mjs` with its reason. It cannot: taking out any path of `waiting` from a current document changes what the reader gives (the loops are named as unread, slice 8), and the list's test fails a row that changes the outcome. Only `game.loops.*.program.tripPlan.waitForAll` needed a row, under the existing reason for a loop's program.
- *Change* did not name `saved-game.test.mjs`, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs`; they hold the number of the version and failed or went stale with the raise, as at the raise to 38 (`aa20af453`). Changed: the number and the lists of refused versions. No assertion weakened.
- For the orchestrator's renumbering, the number 39 (and 38 as "the one before") stands in: the constant; `saved-game-fixture.mjs` (both documents and the comment); `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`; `carried-versions.test.mjs`; the names `carried-document-38.mjs`, `carried-fields-38.test.mjs`, `DOCUMENT_OF_38`; the commit message.

## Concern

`readableWait` in `src/browser/sim/carried-closing.ts:85` wants `sinceMs` of 0 or more, while the strict load takes any safe integer, as the plan says. Only a refused current-version document with a moment before 1970 would differ (its loop named as unread, practice still paid). Not changed: outside this slice.

## Other places that state what changed

Searched (rg with `\s+` over `git ls-files`): "Przebieg pętli zarobkowej", "nieobowiązkowe są", "map run going on or".
- Named, outside my *Change*, not changed: `guidelines/coding-saved-game.md:93-101`, the list of the keys a document may leave out, names `waitForAll` and `waited` but not `waiting`, which a waiting loop alone has; `guidelines/coding-saved-game.md:296-298` says the map run of an earning loop comes back going on and says nothing of a loop that waits.
- `foundations/decisions.md:10657` (D-241) and `src/browser/sim/skills.ts:422` already speak of waiting; nothing to change.
- Repeats of code: the new `loopRun` is the former body of `earningLoop`, moved; `loopWait` repeats one condition of it (the completed map) on a different value. None merged, none added to another file.

## Reaches beyond the dispatch

- D-179, D-490 (`decisions.md`): to settle what "a map the game has and has opened" admits.
- D-425 and `tests/quality/eslint-size-rules.mjs`: the size rule for `saved-game.ts`.
- `plan.md`, searched by words, which showed the goals of slices 1, 3, 5, 6, 7, 12, 17, 18 and 19: to know which walk is left to whom.
- `program-check.ts`, `trip.ts`, `loop.ts`, `waiting-loop.ts`, the tests of slices 5 to 7 and 8: facts of earlier slices.
- Commit `aa20af453`: which tests a raise of the version writes.
- `.the-way/task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`: the walk.

## Working copies

`.runs/executor-9/` in the worktree (edit, mutation and seeding scripts, logs): removed. The local start was stopped with `npm run local:stop` and the browser session closed. No worktree or clone was made. `.playwright-cli/` holds the browser tool's own files, ignored by git.

## Unread material

none

## Searches not found or unclear

- "a map the game has and has opened" in the slice's Goal does not say which of the game's lists "opened" means; see the choices above.
