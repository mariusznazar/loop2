# Report: executor of slice 14

**Status:** done

## Version taken

`SAVED_GAME_VERSION` is **28** (`src/browser/sim/saved-game.ts`). Read after `git fetch` from `origin/main` at `1e83181b`, where it is 26: neither task 5 nor „czary” is merged, so task 5 takes 27 and this change takes 28. The merge of `main` before the request has to ask again.

The document of version 27 is the `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at `99628910` (the commit before slice 4), copied literally into `tests/sim/carried-documents.mjs` as `DOCUMENT_OF_27`. No document of version 27 from „czary” was there.

## Files and commit

Commit `32239d86`.

| File | added | removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-documents.mjs` | 1571 | 4 |
| `tests/sim/carried-fields.test.mjs` | 13 | 6 |
| `tests/sim/carried-versions.test.mjs` | 66 | 2 |
| `tests/sim/saved-game-fixture.mjs` | 2 | 4 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 |
| `tests/sim/saved-game.test.mjs` (outside *Change*) | 12 | 4 |
| `tests/sim/carried-save.test.mjs` (outside *Change*) | 2 | 2 |

## Plan mismatch, adapted

`tests/sim/saved-game.test.mjs` and `tests/sim/carried-save.test.mjs` are not in *Change*, but the *Goal* says "the numbers of the version in the other tests move". In `saved-game.test.mjs` the comments said "27 is the current version" and the refused lists stopped at 26. In `carried-save.test.mjs` two titles said "a save of version 27" for the current `DOCUMENT`; they now say "of the current version", so the later change to 29 does not touch them.

For the change to 29: the constant; `version:` twice in the fixture; `assert.equal(SAVED_GAME_VERSION, 28)` once in `saved-game-pieces.test.mjs` and twice in `saved-game-spells.test.mjs`; the refused lists in those two files and in `saved-game.test.mjs`; two comments in `saved-game.test.mjs` and one in `saved-game-spells.test.mjs`. If „czary” merges first and takes 28, its document of version 28 joins the carried ones.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs`, before the raise | 1 | 10 pass, 2 fail, expected: the carrying of `DOCUMENT_OF_27` and the numbers at their edge (27 was still current, so the carrying reported `rescued: true`) |
| the same, after the raise | 0 | 12 pass |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 4 pass |
| `npm test -- tests/sim/carried-save.test.mjs` | 0 | 49 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 82 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 25 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/saved-game-made-here.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/page-carried-save.test.mjs` | 0 | 6 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npx prettier --check` and `npx eslint` on the changed files | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | one error: `craftsman-first-maps` reads `test` and no test cites it |

The foundation error is not this slice's: the same run on the base `ff014613`, in a working copy, gives the same single error with exit 1.

Not run: the full gate and the `progression` measurement (handoff limits). No check ran longer than 15 minutes.

The test of the solved, unsettled order passes before and after the raise, since it holds behaviour the reader already had. It was not seen failing. The fields test of version 27 was not run before the raise.

## Own-work check

Requirement most likely to be missed: "a solved, not yet settled order of that version is settled first and does not perish". The new test in `carried-versions.test.mjs` asserts that the solved map stays in `solvedMaps` and in the character's `completedMaps`, that the unsettled first completion gives one use of the resurrection back (2 spent to 1), and that the run's backpack is not handed to the chest a second time. It passed. No map of the data holds an order and the reader reads no solving condition, so a completion of the run on `forestDeep` stands for the solved order.

## Walk of the running product

The change alters behaviour: a saved game of version 27 is now carried instead of loaded whole. Checked on Windows, headless Chromium through `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:51508`. The server's answer to the first read of the save was replaced by `DOCUMENT_OF_27` under the server's own revision.

| Case | By what | Verdict |
|---|---|---|
| A save of version 27 opens with the notice of the new version | browser, screen text | passed: „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.” and „Trwające wyprawy i pętle zostały zakończone.” |
| Characters and ready pieces stay, the map runs and loops end | browser, screen text and the body of the save sent | passed: Ala, Ola, Ewa in camp, chest 35 / 60, `run` null, `loops` empty |
| The carried game is saved under 28 with no mark | the request and its status | passed: one PUT, version 28, `afterRefusedLoad`, status 200, no `madeHere` |
| Side observation | browser | A first attempt replaced the save with a made-up revision; every PUT got 409 and the page carried and sent again without stopping (about 60 times in 3 s). That revision does not exist on a real server, so this is an artefact of the stub; not examined further |

What I did not check: a solved, unsettled order in the browser (test only), a real version 27 save stored in the server's database, the phone layout (no screen changed).

## Other places that state what changed

Searched the files git lists (without `.the-way`) for "version/wersja 27", `SAVED_GAME_VERSION = 27`, "27 is the current", "rewritten without", "without raising the version" and "three full documents". Changed: the sentence above `DOCUMENT` in the fixture (removed), the head of `carried-documents.mjs` (now four documents), the heads of `carried-versions.test.mjs` and `carried-fields.test.mjs`, and the two files outside *Change* named above. Left as they are, still true: `MAGE_PASSES_OVER_FROM = 27` in `src/browser/sim/carried-save.ts` with `src/browser/view/carried-notice.ts:17` and `tests/sim/carried-save.test.mjs:186-188` (27 is the version that began to pass over, not the current one). Nothing else to change.

No code was taken over. The test of the fields of version 26 became one function run for versions 26 and 27.

## Choices

- One function and a loop over `[DOCUMENT_OF_26, DOCUMENT_OF_27]` in `carried-fields.test.mjs`; rejected: a second copy of the test. Cost if wrong: none beyond rewriting the test.
- A version 27 entry and refused cases added after the existing pattern; rejected: rewriting the lists to derive them from the constant, which the slice does not ask for. Cost if wrong: the change to 29 edits a few more lines.

## Reaches beyond the dispatch

- `tests/sim/saved-game.test.mjs`, `tests/sim/carried-save.test.mjs` (passages found by search): numbers of the version.
- `src/browser/sim/carried-save.ts`, `carried-outings.ts`, `closed-outings.ts` (passages): what the carrying does with an ended run, to write the order test.
- `tests/sim/carried-versions.test.mjs` and `carried-fields.test.mjs` whole, as files changed.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md` (lines 1-200): method and walk.

## Working copies

All under `.runs/executor-14/` of the worktree: the fixture at `99628910`, edit scripts, logs, the walk script and a git worktree `base` on `ff014613`. The worktree was removed with `git worktree remove --force` and pruned, the directory removed. The local game was stopped and the browser closed.

## Unread material

`guidelines/testing.md` lines 155-281 (outside the named ranges, except line 198 as named). `tests/sim/carried-documents.mjs` read by ranges, as the handoff says.

## Searches not found or unclear

none
