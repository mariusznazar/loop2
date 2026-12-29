# Report: executor of slice 3 (the trip plan holds the switch)

**Status:** done with concerns

## Files and commit

Commit `b49f332a4` `feat(simulation): :sparkles: hold the switch „Czekaj na komplet” in the trip plan`

| File | Added | Removed |
| --- | --- | --- |
| guidelines/coding-saved-game.md | 2 | 0 |
| src/browser/sim/camp-programs.ts | 4 | 3 |
| src/browser/sim/carried-programs.ts | 22 | 9 |
| src/browser/sim/program-check.ts | 18 | 7 |
| src/browser/sim/types.ts | 6 | 1 |
| tests/sim/camp-programs.test.mjs | 6 | 2 |
| tests/sim/wait-switch.test.mjs (new) | 155 | 0 |

A copy of a program, the content revision and the content fingerprint needed no code: they share or
compare the whole `tripPlan`. Tests in `wait-switch.test.mjs` hold each of the three.

## Checks

Test written first, after `npm run build` and before the code:
`node --test --test-concurrency=2 tests/sim/wait-switch.test.mjs`, exit 1, 9 tests, 7 failed on
assertions (key dropped, no refusal, no change counted). The 2 that passed ("the reader drops the
switch from a camp program", "a new program holds no switch") hold behaviour the code already had.
The `saved-game-reader` refusal tests are among those seen failing.

After the code:

- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on wait-switch, program, camp-programs, carried-programs,
  content-revision, judging-record, trip: exit 0, 157/157.
- Same command on saved-game, carried-save, carried-outings, carried-versions, program-closed-lists,
  condition-direction-check, carried-fields, rules (tests of the code touched, beyond the slice's
  Checks): exit 0, 256/256.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1, 4 errors (four
  `decision:` quotations of the new test began mid-sentence); quotations widened; rerun exit 0,
  0 errors, and exit 0 again before the commit. After it, wait-switch rerun: exit 0, 9/9.
- `npx eslint` on `src/browser/sim` and the two test files: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold. A first call with
  file arguments exited 2 (wrong usage of the script, no result).
- Not run: the full suite and `tests/quality` (the cycle's run). Mutation testing is the reviewer's.

## Own-work check

Requirement most likely missed: the reader of an older saved game drops the switch from a camp
program and does not turn a bad value into a silent setting in a map program. Checks: the tests "the
reader drops the switch from a camp program" and "a map program with a value that is no switch is
lost by its name" (`false`, `"true"`, `null`). Both pass.

## Walk

None: the slice alters no behaviour a user sees, since nothing in the view sets or shows the switch
before Slice 12. Point 1 of the task (the switch on the screen, „czeka na komplet” in the folded
line) is left to that slice, as the Goal says.

## Choices

- A map program of an older document whose `waitForAll` is anything but `true` is lost by its name
  (the reader passes the value to the check). Rejected: dropping the bad value and keeping the
  program, which would change the player's setting silently; D-206 says a bad value takes with it the
  thing it belongs to. Cost if wrong: one program lost from a damaged document.
- `TripPlan` is checked by its own function `checkTripPlan` in program-check.ts. Rejected: the lines
  inside `checkProgramBy`. Cost if wrong: none beyond style.
- The reader builds the map trip plan in `carriedTripPlan`, in place of the local `tripList` of
  `rebuilt`.
- No changed invariant test. In camp-programs.test.mjs only the version literal became
  `SAVED_GAME_VERSION`, as the Goal says (same value, 38).

## Concerns

- `SAVED_GAME_VERSION` stays 38 although the shape of `TripPlan` changed. I took the raise as a
  later slice's (the Goal speaks of "a raise of the version"); I did not read the plan to verify it.
  That slice also owes what `guidelines/coding-saved-game.md` asks of the author of a shape change:
  `waitForAll` in the full current-version document of `tests/sim/saved-game.test.mjs` and its
  carried handling for `tests/sim/carried-fields*`. Without the raise, a tab older than the change
  refuses a document that holds the key as `shape`, not `version`.

## Reach beyond the dispatch

- `src/browser/sim/programs.ts` (copyProgram, contentDiffers), `judging-record.ts`
  (contentFingerprint), `saved-game.ts` (`program`, `programList`), `carried-outings.ts`
  (`programOf`), `kept-copy.ts` (search hits), `loop.ts` and `judging.ts` (passages): to confirm that
  a copy, a change count, the load and the reader of run copies keep the key.
- `.the-way/task-cycle/change/walkthrough.md`: the method asks it of a slice that leaves a walk.
- D-425 and `tests/quality/eslint-size-rules.mjs`, `test_function_and_file_size.py`: rule of size,
  since program-check.ts is a long file.
- `tests/sim/program-fixture.mjs`: fixture of the new test.

## Other places that state what changed

Searched: `opposite`, `madeHere`, "optional key", `nieobowiązkow` (the lists of optional keys);
`trip plan` / `plan wyprawy` in any wrapping (statements of what a trip plan or a camp program
holds).

- Changed: the list of optional keys in `guidelines/coding-saved-game.md`; the comments on what a camp
  program holds in `camp-programs.ts`, `carried-programs.ts`, `program-check.ts`; the doc comment of
  `TripPlan` in `types.ts`.
- Named only, outside my Change: the comment above `program()` in `src/browser/sim/saved-game.ts:308`
  ("an empty trip plan"; still true, since the check refuses the switch too).
- Left as it is: `guidelines/coding-saved-game.md`, section "Plan wyprawy i skrzynia", names the
  lists `take` and `bring` as read by the program check; the switch stands in the list of optional
  keys.
- Foundation entries (D-179, D-180, D-182) already state the switch.
- Code taken over: none.

## Working copies

No worktree or clone. Scratch scripts and logs stood directly in the worktree's `.runs/`
(`executor-3-edit.py`, `executor-3-edit2.py`, `executor-3-build.log`, `executor-3-test.log`,
`executor-3-test2.log`), not in `.runs/executor-3/` as the handoff names; all are removed.

## Unread material

none

## Searches not found or unclear

none
