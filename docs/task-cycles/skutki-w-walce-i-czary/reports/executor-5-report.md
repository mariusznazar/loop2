# Report — executor of slice 5

**Status:** done with concerns

## Commit and files

- `a9e5d137` feat: raise the saved game to version 28 and carry the document of version 27 (slice 5, D-206)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-documents.mjs` | 1570 | 4 |
| `tests/sim/carried-versions.test.mjs` | 41 | 3 |
| `tests/sim/saved-game-fixture.mjs` | 2 | 2 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 3 | 3 |
| `tests/sim/saved-game.test.mjs` | 11 | 3 |

`tests/sim/saved-game.test.mjs` is outside the slice's *Change*. It is in the *Checks* and holds version literals, which the *Goal* says follow ("The literals of the version in the tests follow"). There I added 27 to the refused versions and a `27:` entry to `DOCUMENT_OF_VERSION`.

`DOCUMENT_OF_27` is the fixture's `DOCUMENT` of HEAD, copied as text; a `diff` against `git show HEAD:tests/sim/saved-game-fixture.mjs` lines 58-1621 printed no difference. No former-name rule was added.

## Concerns

1. `tests/sim/carried-fields.test.mjs` checks field by field only the current version and version 26. `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") reads as if every carried version from 24 has its fields checked there. No version-27 case was added: the file is outside my *Change*, and the slice's *Goal* names only `carried-versions.test.mjs`.
2. The foundation check with `--skip-test-citations` still exits 1 with 16 errors, all "the quotation stands in no binding sentence" (the handoff announces them for D-143 and D-290, owned by slices 8, 11 and 12). No error names a `saved-game` or `carried` file. I did not run it on the base separately.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs`, test written first, version still 27 | 1 | 2 failures, both `rescued` true where false is expected (the new version-27 test and the edge-numbers test with `DOCUMENT_OF_27`) |
| same, after the raise, first run | 1 | 1 failure: my assertion compared the skill sets whole; the carried characters also hold empty archetype skills |
| same, second run | 1 | 1 failure: my assertion expected the document's skills for Ola; her loop closes and gives its practice |
| same, final | 0 | 11 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 82 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 25 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/carried-fields.test.mjs` | 0 | 3 pass |
| `npm test -- tests/sim/carried-save.test.mjs` | 0 | 49 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npx eslint` on the changed files | 0 | |
| `npx prettier --check` on `saved-game.ts` and `tests/sim/*.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 | see concern 2 |

Not run: the full gate (the cycle's run) and `tests/view` (no view file changed; they read `SAVED_GAME_VERSION` through `page-setup.mjs`, not a literal). No check ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: a version-27 game is carried with its characters, programs and skills and nothing lost. The check is the new test in `carried-versions.test.mjs`: `lost`, `emptiedTrees` and `programsPassedOver` are empty, the three characters and four program names (the fourth is the kept copy of the manual run) are there, and every skill of the document is kept. Ola's values are written by hand: exploration 14 (12 waiting in her loop and 2 of its run going on) and gathering 30. It passes.

## Walk through the running product

The change alters what a player sees: a version-27 save is now carried into a new game with a notice, where before it loaded whole.

Where: Windows 11, `npm run local` at `https://127.0.0.1:60244`, Playwright CLI 0.1.22 (Chromium), 1280x720. The version-27 document was composed with a copy of `compose-state.mjs` with a manual map run going and `version: 27` (the shape is the same as 28 today), then sent by `PUT /api/saved-game` from a made-up account.

| Case | By what | Verdict |
|---|---|---|
| A version-27 save is carried and the notice says so | reload, page text | ok: "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały." and "Trwające wyprawy i pętle zostały zakończone.", no "Przepadło" |
| Character, program, practice and bought branch stay; the outing ends | screen Siedziba and `GET /api/saved-game` | ok: 1 character „Agent”, program "Program", `run: null`, gathering practice 160 with `patrol` rank 1 |
| The carried game is saved at the new version and loads with no second notice | `GET /api/saved-game`, second reload | ok: version 28, revision 2, no notice |
| Side observation | console errors | 0 after each reload; one console error was counted before the account existed (the skill names the 401 of the account request as ordinary; I did not read it) |

Not checked: the phone layout (no screen changed); an earning loop or several custom programs in the browser (the unit test covers them); the screen „Programy” was not read (the printed result was cut off; the program list comes from the API reading). No screenshot was taken. The console and chronicle were not saved, since no error of the game showed. No requirement is left to a later slice by the walk; no error outside the task's scope.

## Other places that state what changed

Searched: `version 27`, `wersja 27`, `24, 25 and 26`, `three full documents`, `SAVED_GAME_VERSION`, `DOCUMENT_OF_26`, outside `.the-way`, `node_modules`, `dist`, `.runs`.

- Changed: the header comments of `carried-documents.mjs` and `carried-versions.test.mjs`, and the version literals and comments in the four saved-game test files and the fixture.
- Left as they are, still true: the "version before 27" rule of the mage passing over craft rules (`src/browser/sim/carried-save.ts:80` and `:130`, `src/browser/view/carried-notice.ts:17`, `tests/sim/carried-save.test.mjs:186-187`), and the "save of version 27" tests at `tests/sim/carried-save.test.mjs:591,603`, which say nothing about which version is current.

No code was taken over; the document in `carried-documents.mjs` repeats the fixture on purpose, as the earlier ones do.

## Choices

- The test compares the document's skills one by one with hand-written values for Ola. Rejected: equality of the whole carried skill table, which would fix the set of empty archetype skills. Cost if wrong: an extra wrongly added skill with practice would go unseen by this test.
- `DOCUMENT_OF_27` is copied with no added programs (unlike 26). Cost if wrong: none known.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs`, `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, `src/browser/view/carried-notice.ts` (head): for the walk and the method.
- `tests/sim/saved-game.test.mjs`, `carried-fields.test.mjs` (parts), commit `f62c0911`: to see how the previous raise was made.

## Working copies

`.runs/executor-5/` (composition script, start log, a probe), the logs `.runs/executor-5-*.log` and `.playwright-cli/` — all removed. The database of the local start under `.runs/local-start/` stays, as the skill says; the start is stopped.

## Unread material

`foundations/invariants.md`, `decisions.md`, `task.md` and `carried-documents.mjs` only in the ranges the handoff gives, and the places my changes touch. `guidelines/testing.md` lines 1-200 and 282 to the end were read; `tests/sim/saved-game-fixture.mjs`, `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game.ts` were changed by search, in passages, not read whole.

## Searches not found or unclear

none
