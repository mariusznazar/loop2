# Report: executor of slice 8 — the reader of older saves closes a waiting loop

**Status:** done

## Files and commit

Commit `e1c120f68` feat(simulation): :sparkles: close a waiting earning loop of an older save with its practice alone

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/carried-closing.ts` | 35 | 9 |
| `src/browser/sim/carried-outings.ts` | 5 | 2 |
| `tests/sim/carried-waiting-loop.test.mjs` (new) | 127 | 0 |

What changed:
- A loop with `run: null` and a readable `waiting` is no longer named as unread ("Pętle").
- A runless loop goes to the closing as `run: null`, so it pays its practice and returns no gear and no backpack.
- A runless loop with a missing or damaged `waiting` is still named as unread, its practice paid.
- `CarriedLoop` has a new field `noRun`.
- Where a damaged document holds a manual map run and a runless loop for one character, the run's gear now returns to the character. Before, it went to the chest and the team list lost it.

## Checks

Test written first, on the base code (`npm run build` exit 0, then `node --test --test-concurrency=2 tests/sim/carried-waiting-loop.test.mjs`): exit 1.
- "a waiting loop keeps the gear of its character and pays its practice once" failed: the report held `{kind: "part", name: "Pętle"}`.
- "a manual map run of the character of a waiting loop gives its gear back to the character" failed: chest `club` was 1.
- The other two tests passed on the base (every runless loop was named as unread there, and nothing threw).

The fourth test was wrong in its first form: its fixture kept Ala's `changedSlots`, which by its own rule sends the run's club to the chest, so it still failed after the change (run of the five files: 156 pass, 1 fail, exit 1). I set `changedSlots = []` in that case. Then, with the `!loop.noRun &&` line removed for a moment, it failed (`actual: null, expected: 'club'`, exit 1); with the line restored the file passed 4 of 4 (exit 0).

Invariant `saved-game-reader`: the new file was seen failing (above) and passing with `node --test --test-concurrency=2 tests/sim/carried-waiting-loop.test.mjs`.

| Command | Exit |
| --- | --- |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on `carried-waiting-loop`, `carried-outings`, `carried-save`, `carried-versions`, `closed-outings` (157 pass, 0 fail) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx eslint` on the three files | 0 |
| `npx prettier --check` on the three files | 0 |
| `node tests/quality/eslint-size-rules.mjs` (0 over a threshold) | 0 |

A first call of the size script with `npx eslint --no-config-lookup -c ...` was my own wrong command (exit 2); the run in the table replaced it.

Not run: the full suite and `tests/quality` (the cycle's run), mutation testing (the reviewer's).

## Own-work check

Requirement most likely unmet: "the gear of its character on the team's list stays with that character", also for slots the player changed, where the closing takes the outing's (empty) slot instead of the team's. Checks: the first test on a document with `changedSlots: ["pocket1", "mainHand"]`, and the walk below. Both show the club with wear 5 and the bandage still on the character, and no piece in the chest.

By reasoning only, not run: removing the `noRun` branch in `closed()` alone would be caught by no test, since the older path gives the character its own gear back, which changes nothing. The branch is kept because it states the rule (a waiting loop returns nothing) and uses the path `closedOutings` has for a waiting loop.

## Walk

The change alters what a player sees: the notice of a carried game no longer names "Pętle" for a waiting loop. Checked on Windows, headless Chromium of `playwright-core`, the local game (`npm run local` through `tests/browser/local-game.mjs`), computer 1280x720 and phone 360x740.

Limit: no released version writes a waiting loop yet, so the saved game is composed: the `HEADQUARTERS` fixture put by `PUT /api/saved-game` as version 37 with a waiting loop.

| Case | By what | Verdict |
| --- | --- | --- |
| Sound wait: notice says loops ended and names nothing lost | screen in the browser, both layouts | pass |
| Damaged wait (`{}`): notice also says "Przepadło: część Pętle, której nie dało się odczytać." | screen, both layouts | pass |
| Gear stays on the character | character screen ("2 z 9 miejsc", "15/20") and the save read back | pass |
| Practice paid once (3 + 4 = 7), `loops` empty, chest holds no gear | save read back after the game saved (version 38) | pass |
| Side observation | the run | nothing outside the task |

Not checked: a reset with "Mapy" over a waiting loop (it goes through `closed-outings.ts`, which this slice does not change); a document of the future version that the load of Slice 9 writes. No screenshot: no look changed.

One first run of the probe failed with `409 save-outdated`: my script put a second version 37 save on an account whose game had already saved version 38. The script was changed to use one account per case.

Probe: `executor-8-walk.test.mjs` and its output `executor-8-walk.log` beside this report. To rerun, copy the script to `.runs/executor-8/` (its imports are relative to that place) and run `node --test --test-concurrency=1` on it.

Walk requirements left to a later slice: none of this slice's.

## Working copies

`.runs/executor-8/` in the worktree (the walk script and log): removed. `.runs/executor8-tests.log` and `.runs/edit8.py` (helper files): removed. No worktree or clone was made.

## Other places that state what changed

Searched all tracked files outside `.the-way` for phrases on the closing of a waiting loop (`closing of an earning loop`, `waiting loop`, `earning loop that waits`, `loop that waits`, `czekająca pętla`).

- `foundations/decisions.md:4610`, D-546 *Verification*: "No invariant and no test checks the closing of an earning loop that waits, ..." is no longer true for the carried game, since `tests/sim/carried-waiting-loop.test.mjs` checks it (invariant `saved-game-reader`). Outside my *Change*, **named only**.
- `src/browser/sim/closed-outings.ts:104` and `:141`: already agree, unchanged.
- The comment of `closed()` in `carried-closing.ts` and the header of `carried-outings.ts`: changed.

Code taken over: none. `readableWait` uses `count`, `finite` and `orNothing` of `saved-game.ts` and `ownField` of `document-checks.ts`.

## Choices

- A readable `waiting` is: `mapId` a string, `seed` a safe integer from 0 to 2^32-1, `sinceMs` a finite number from 0. Rejected: also requiring a map the data know (a removed map would name "Pętle" as unread although nothing is lost). Cost if wrong: Slice 9's strict load may read `sinceMs` more narrowly; the reader is only more lenient, and it changes only whether "Pętle" is named.
- Extra keys in `waiting` are ignored, as elsewhere in the reader.
- A loop counts as runless only where `run` is exactly `null`; a missing `run` or one of another shape keeps the earlier path.
- The manual-run case above (run gear returns beside a runless loop): rejected keeping the old rule, which loses the gear from the team list. Cost if wrong: one condition in `closed()`.

No adaptation of the plan and no changed invariant test.

## Reaches beyond the dispatch

- `src/browser/sim/loop-state.ts` and `types.ts` (`LoopWait`, `EarningLoop`): for the shape of a waiting loop.
- `src/browser/sim/saved-game.ts:160-250` (`orNothing`, `finite`, `count`): to reuse the checks.
- `tests/sim/saved-game-fixture.mjs` (`HEADQUARTERS`, `HOSTILE_VALUES`): fixtures of the new test.
- `tests/browser/local-game.mjs`, `src/browser/view/carried-notice.ts`, `screen-address.ts`, `.claude/skills/loop2-play/SKILL.md` (lines 1-80), `walkthrough.md`: for the walk.

## Unread material

`carried-save.ts`: read lines 140-170, 360-400 and 455-614 and searched the rest, not the whole of 773-948 of the base (the file is 614 lines now). `foundations/invariants.md` and `decisions.md`: the named entries only. `task.md:51-57` and D-206, D-546: read. `foundations/part_map.md:35-55`: read. Plan rows *Foundation entries* 3 and 18: the words in the handoff.

## Searches not found or unclear

- The handoff's range `carried-save.ts:773-948` does not exist at HEAD (614 lines); the passage was found by name (`carriedGame`, `carriedSave`).
