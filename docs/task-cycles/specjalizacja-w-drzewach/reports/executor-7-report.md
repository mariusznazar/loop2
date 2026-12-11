# Executor report: slice 7 — one count of the acts that erase a character's judgings, and saved-game version 22

**Status:** done
**Commit:** `981274fc` on `task/specjalizacja-w-drzewach` (one commit, on top of `7bdad273`)
**Worktree:** `the task's worktree`, left clean (`git status` empty).

## Files changed

| File | +/- |
|---|---|
| `src/browser/sim/game.ts` | 2 / 2 (no line added; raw line count 1066, which the size rule counts without comments and blank lines) |
| `src/browser/sim/gear.ts` | 2 / 2 |
| `src/browser/sim/saved-game.ts` | 8 / 5 (version 22, its doc comment, the key list and the character's count) |
| `src/browser/sim/types.ts` | 2 / 2 |
| `src/browser/view/judging-cache.ts` | 11 / 11 |
| `tests/sim/gear-acts.test.mjs` | 14 / 14 |
| `tests/sim/gear-pieces.test.mjs` | 9 / 9 |
| `tests/sim/gear-state.test.mjs` | 4 / 4 |

Total: 8 files, 52 insertions, 49 deletions.

## What changed

- The count `gearChanges` on `Character` is now `judgingResets` in the type, the new game (`game.ts`), the gear act (`gear.ts`, one count each for putting on, exchanging and taking off, as before), the load and the save (`saved-game.ts`).
- `SAVED_GAME_VERSION` rises from 21 to 22. Its doc comment says why: the shape of the character holds the count (D-463), and the tiers and the dodge numbers change what the rules make (D-206).
- `judging-cache.ts` reads the count from the character (`judgingResetsOf`, formerly `gearChangesOf`). The stored value keeps its field name `gearChanges`, its key prefix and its version, as the slice says until Slice 9. The comments that spoke of gear changes now speak of judging resets.
- The three test files were renamed to the new name, and their titles and D-463 quotations were brought to the current sentence of D-463. No assertion was weakened; the expected values are unchanged.
- No new checks: the take-back, the load checks and the cache's version are for slices 8, 9 and 10.

## Choices made

- **Helper renamed, stored field not.** `gearChangesOf` became `judgingResetsOf`, since it reads the character. The stored value's `gearChanges` field stays, per the slice. Rejected: renaming the stored field now; that is Slice 9's work and would raise the cache's version earlier than planned. Cost if wrong: none now; Slice 9 renames it.
- **Version comment wording.** The doc comment states what version 22 holds and why, in the present tense, without the history of the change. Rejected: "in place of the count of its gear changes", which describes the change rather than the state.

## Checks

Commands run from the worktree root. All exit codes are from the shell.

| Check | Command | Exit | Result |
|---|---|---|---|
| Red run of the renamed test, against the base sources | `npm test -- tests/sim/gear-acts.test.mjs`, with the source diff set aside (`.runs/executor-7/src-change.patch`) | 1 | 17 failing tests, all with `undefined` for `judgingResets` (`.runs/executor-7/red-gear-acts.txt`) |
| Gear acts, green | `npm test -- tests/sim/gear-acts.test.mjs` | 0 | 0 failing (before and after the comment rewrap; `.runs/executor-7/final-gear-acts.txt`) |
| Gear pieces | `npm test -- tests/sim/gear-pieces.test.mjs` | 0 | 14 pass, 0 fail |
| Gear state | `npm test -- tests/sim/gear-state.test.mjs` | 0 | 13 pass, 0 fail |
| Gear transfer | `npm test -- tests/sim/gear-transfer.test.mjs` | 0 | 17 pass, 0 fail |
| Function and file size | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests, OK |
| Foundation check, on the head | `python -B .the-way/elements/common/foundation_check.py` | 1 | 9 errors (`.runs/executor-7/foundation-check.txt`) |
| Foundation check, on the base | same, with the slice's changes set aside | 1 | 13 errors (`.runs/executor-7/foundation-check-base.txt`) |

The 4 errors the slice removed are the stale D-463 quotations in the gear tests. The 9 that remain are on the base too: 6 in `tests/view/judging-cache-gear.test.mjs` (quotations of D-463, Slice 9's file, which I did not change), and 3 in other view tests that quote D-287 and D-416 (`character-screen.test.mjs:415`, `maps-screen.test.mjs:1446`, `knowledge-screen.test.mjs:410`). None is from this slice.

Not run: the full gate `npm test` with no file, which the orchestrator holds back. Not run: `python -B .the-way/instruction-files/check_instructions.py`, since it is part of the full gate, not of this slice.

### The named failing tests, on the base and on the head

All eight files were run on the base (the slice's changes set aside) and on the head.

| File | Base | Head | Named as failing until |
|---|---|---|---|
| `tests/sim/saved-game.test.mjs` | 0 fail | 40 fail | Slice 8 |
| `tests/sim/team.test.mjs` | 0 fail | 1 fail (a created character joins the team) | Slice 8 |
| `tests/sim/previous-programs.test.mjs` | 0 fail | 1 fail (each readable version) | Slice 8 |
| `tests/sim/saved-game-spells.test.mjs` | 0 fail | 2 fail (version 14 refused as version; the „Iskra” load) | Slice 8 |
| `tests/sim/saved-game-pieces.test.mjs` | 0 fail | 1 fail (version 13 refused as version) | Slice 10 |
| `tests/view/judging-cache.test.mjs` | 0 fail | 1 fail (a value written by hand in the stored form) | Slice 9 |
| `tests/view/judging-cache-gear.test.mjs` | 0 fail | 7 fail | Slice 9 |
| `tests/view/judging-cache-record.test.mjs` | 0 fail | 0 fail | not named |

The failures on the head are the ones the slice named, and their causes are the rename and the version: fixture documents of version 21 and fixtures that carry `gearChanges` are refused as version or shape. No test outside the named list fails on the head. The `saved-game-pieces` and `saved-game-spells` tests that check version 21 are named as failing until their slices.

The failing-first step used the reverse order: the renamed tests were run against the base sources (red, exit 1), then the source change was applied (green). The source change was saved as a patch before the reset.

## Other places that state what changed

- `src/browser/sim/gear.ts:111`, `src/browser/sim/types.ts:644`, `src/browser/sim/game.ts:499`, `src/browser/sim/saved-game.ts:600` and the version comment at `saved-game.ts:129-137`: changed.
- `src/browser/view/judging-cache.ts` comments at lines 41, 47, 175, 183, 250, 393 and 521: changed to "judging resets". The stored field `gearChanges` (lines 88, 176, 210, 221, 226, 236, 408, 419, 523, 531) is deliberately kept until Slice 9.
- `guidelines/testing.md:178`: names the judging-cache tests and the gear-change count of the stored value. Not changed; it is Slice 9's text and the stored field is unchanged here. Named, not changed.
- Tests outside the slice's *Change*, which still use `gearChanges` and fail until their slices: `tests/sim/saved-game.test.mjs` (lines 119, 1066-1070, 2020, 4773-4821, 5653-5656), `tests/sim/team.test.mjs` (104, 118, 132), `tests/view/judging-cache.test.mjs`, `tests/view/judging-cache-gear.test.mjs`, `tests/view/judging-cache-record.test.mjs` (lines 28 and 246, a stored-value fixture, which passes and is Slice 9's). Named, not changed.
- `SAVED_GAME_VERSION` is read by `src/browser/sim/previous-programs.ts:66` as the upper bound; no change needed there.
- No tracked file other than the above states the count or version 21 (search: `git ls-files` with `rg -U` for `gearChanges`, `gear\s+changes`, `SAVED_GAME_VERSION\s*=`, `version 21`).

## Unread material

The handoff named more files than I read. I read the handoff, `.the-way/task-cycle/change/SKILL.md` and `slice.md` whole, the D-463 entry as it stands (`foundations/decisions.md:14170-14198`), and the spec passage the handoff copies word for word. I did not read whole, and did not need for the code change:

- `foundations/decisions.md:3896-3948` (D-206), `foundations/invariants.md:1048-1057` (save-version), `:1478-1487` (judging-cache-reading), `:1428-1437` (function-and-file-size), `foundations/glossary.md:338-343`, `foundations/part_map.md:3-66`.
- `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md:766-793`.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read. The change alters no screen and no behaviour a user sees, which only a rename and a version number do; the `walkthrough.md` step applies to changes of visible behaviour.

The guidelines and the foundation entries above were not read, so the slice relies on the handoff's own copy of the spec and on the code. The size rule was checked by its test instead of by reading D-425 at `foundations/decisions.md:865`.

## Reaches beyond the dispatch

- Searched the foundation for D-463's older quotations and for the version number (search only, no reading beyond the matched line).

## Working copies

No worktree or clone was made. The directory `.runs/executor-7/` holds the outputs and two patches of this slice: `src-change.patch` (the source diff, set aside for the red run), `full-change.patch` (the whole change, set aside for the base runs and the foundation base check), and the run outputs. The patches and outputs are kept for the cycle's record; they are not working copies of the product.

## Searches not found or unclear

- The commit's author address is `the author's private address`, from the conditional git config, not from the repository's own `[user]` entry. Not changed; noted because it came from a rule that depends on the remote URL.
- None else.

## Problems observed

- `foundations/decisions.md:14170-14198` (D-463) is the current text; `tests/view/judging-cache-gear.test.mjs` quotes D-463 by a sentence that is no longer in it (6 errors of the foundation check). Verified by the foundation check; the cause is the foundation step's change of D-463 without the test's quotation following. Slice 9 owns that file.

## Own-work check

**Requirement most likely missed:** the load of a saved game is a trust boundary, and the slice renames the count the load reads from a team character. A document that still carries the old field `gearChanges` must be refused, not loaded with the new count missing or zero; a document with the new field must load with the count the save wrote, and a count the load admits must be a safe integer from 0 (decision 1 and D-463: the count never goes down, and the shape changes with it). The version of the old document must be refused whole as `version`.

**Check made:** `.runs/executor-7/load-check.mjs` (output `.runs/executor-7/load-check.txt`), run with `node` against the built `dist/`, on a fresh character saved through `savedGame()` and read back through `loadSavedGame()`, with one field changed per case. Exit code 0 of the script; each line below is the load's answer.

| Case | Load's answer |
|---|---|
| untouched document of version 22, `judgingResets` 0 | ok, count 0, no `gearChanges` field in the loaded character |
| `judgingResets` 3 | ok, count 3 |
| `judgingResets` deleted | refused `shape` |
| old `gearChanges` 2 in place of `judgingResets` | refused `shape` |
| both fields present | refused `shape` (the closed key list admits no extra key) |
| `judgingResets` -1, 2.5, `"3"`, `null`, 2**53 | each refused `shape` |
| version 21 with `judgingResets` | refused `version` |
| version 21 with `gearChanges` (an old document) | refused `version` |
| round trip of a fresh save | loads, count 0 |

**What it showed:** the load does what the slice needs for the character of the team. It reads only `judgingResets`, refuses the old field in every form, and refuses the old version whole. No fix was needed; no code changed in this check, and no new commit was made.

**Probe error, corrected:** the first run refused even the untouched document as `shape`. The cause was in the probe, not in the slice: `newGame()` leaves `saveTimeMs` at `null`, and the load reads it as an integer (`saved-game.ts`, the game-level check that calls `integer(read.saveTimeMs)`). The save path sets it, so the probe now sets `saveTimeMs: 0` as a real save would. The refusal trace came from a temporary edit of `dist/browser/sim/saved-game.js`, restored from `.runs/executor-7/saved-game.dist.bak` the same minute; `dist/` is build output and is not tracked.

**Map-run character:** `RunCharacter` (`src/browser/sim/types.ts:371`) holds no count, so the new field has no second place in a document to check.

**Scope:** the check covers the team character's load only. The tests that still fail on the head (`tests/sim/saved-game.test.mjs` and the others named above) are the slices 8 to 10 work; their fixtures carry `gearChanges` and are refused as `shape` for that reason.
