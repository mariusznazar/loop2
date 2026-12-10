PASS 981274fc70c359cdc737c4fd5cde5710e62047cb

# Review of slice 7: one count of the acts that erase a character's judgings, saved-game version 22

Range `7bdad273..981274fc`, one commit, 8 files, 52 insertions and 49 deletions. `git rev-parse HEAD` equals the head given.

Blocking findings: 0. Minor: 1. Out of scope: 0.

## What holds

- `gearChanges` is renamed to `judgingResets` at the type, the new game, the gear act, the load and the save. Putting on, exchanging and taking off still count one each; the diff changes no other behaviour of the act.
- `SAVED_GAME_VERSION` is 22. `main` holds 20 and `origin/main` holds 21, so 22 is the next after the newest main. The doc comment names both grounds of the slice's goal (the shape, and the tiers and dodge numbers).
- The load at the trust boundary reads only `judgingResets`, through the closed key list and `count()`. Crafted documents are refused (see the probe below).
- The judging cache reads the count from the character in both its comparisons (`read` and `isAboveLoaded`) and in `write`. Its stored field and key version stay, as the slice says.
- The three test files change only names, titles and the D-463 quotation, which matches the entry's current sentence. No assertion is weakened and no expected value changes.
- The failures on the head are those the slice names, and each comes from a fixture. With the character fixtures renamed and the current-version literals raised to 22 in a throwaway copy, 7 of the 8 files pass whole; the one remaining failure is the case of each readable version in `previous-programs.test.mjs`. No other test file of the 46 I ran fails.
- Foundation entries: D-463 (count of putting on, exchanging, taking off; none for a refused act) and D-206 agree with the code. The take-back and the stored form's version belong to later slices. The slice changes no foundation entry and no invariant test.

## Findings

### Minor

1. `guidelines/testing.md:177` (row `src/browser/sim/previous-programs.ts`) says „po dokumencie każdej wersji od 1 do 21, a 21 jest bieżącą”. This change makes 22 the current version, so the sentence is now false.
   - Why it matters: the table is what a reviewer reads to find the refusal cases of the trust boundary. Row 176 of the same table lists one refusal case per earlier version („od wersji 21 także przypadek … version 20 …”) and will need the case for version 21 when it is written.
   - Evidence: `grep -o "po dokumencie każdej wersji od 1 do 21, a 21 jest bieżącą" guidelines/testing.md` matches on the head. The executor's report says no other tracked file states version 21; its search was for the English words `version 21`, which a Polish sentence does not match.
   - Suggested home: the slice that mends `previous-programs.test.mjs` and `saved-game.test.mjs` (Slice 8). I did not read the plan, so I do not know whether it already holds this.

## Declined to judge

- The stored field `gearChanges`, the cache's key version 3 and the type `HeldJudging`: the slice leaves them to Slice 9.
- The take-back raising the count: Slice 9.
- The load checks of rank against tier and of „Odskocz” damage without „Kontra” (spec, decision 2): not in this slice's goal; Slice 8 holds the saved-game tests.
- The 9 errors of the foundation check: all in four view test files that this range does not touch (D-463 six times in `judging-cache-gear.test.mjs`, D-287 and D-416 in three others).
- The version literal 21 in the comments and assertions of the saved-game tests: Slices 8 and 10.

## Note on the executor's walk judgment (not a finding)

The executor's report says the change alters no behaviour a user sees. The version raise does: a player with a saved game of version 21 gets a new game (D-206). That is what decision 2 of the spec intends, it goes through the existing refusal path with no new screen, and the slice says "No walk: no screen changes". The review of the whole change should count it as visible behaviour.

## Checks

| Check | Command or method | Exit | Result |
|---|---|---|---|
| Gear acts | `npm test -- tests/sim/gear-acts.test.mjs` | 0 | 28 pass |
| Gear pieces | `npm test -- tests/sim/gear-pieces.test.mjs` | 0 | 14 pass |
| Gear state | `npm test -- tests/sim/gear-state.test.mjs` | 0 | 13 pass |
| Gear transfer | `npm test -- tests/sim/gear-transfer.test.mjs` | 0 | 17 pass |
| Function and file size | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| Type check | `npm run typecheck` | 0 | clean |
| Format | `node node_modules/prettier/bin/prettier.cjs --check <the 8 changed files>` | 0 | clean |
| Lint | `node node_modules/eslint/bin/eslint.js <the 8 changed files>` | 0 | clean |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 9 errors, none in a file of the range |
| Every test file touching the changed code | `node --test <file>`, one by one, for the 46 files under `tests/` matching `saved-game.js`, `judging-cache.js`, `gear.js`, `previous-programs.js`, `SAVED_GAME_VERSION`, `loadSavedGame`, `savedGame(` or `changedSlots` | 1 for 7 files | failing: `saved-game` 40, `saved-game-spells` 2, `saved-game-pieces` 1, `previous-programs` 1, `team` 1, `judging-cache` 1, `judging-cache-gear` 7; all named by the slice |
| Same failing files with fixtures renamed (throwaway copy of the head) | `sed` of `gearChanges` to `judgingResets` in the character fixtures (stored cache values left as they are) and of the current version literal 21 to 22; `tsc -p tsconfig.browser.json`; `node --test` for the 7 files and `judging-cache-record` | 1 for 1 file | `saved-game` 71/71, `team` 27/27, `saved-game-spells` 16/16, `saved-game-pieces` 23/23, `judging-cache` 118/118, `judging-cache-gear` 11/11, `judging-cache-record` 70/70, `previous-programs` 38 pass and 1 fail |
| Mutation testing of the changed simulation lines (`guidelines/testing.md`, "Mutation testing") | StrykerJS in the throwaway copy, `--mutate "src/browser/sim/gear.ts:126-130,src/browser/sim/saved-game.ts:603-657,src/browser/sim/game.ts:515-516"`, test files of gear, saved game, team, loop, skills and copy actions, with the fixtures renamed as above | 0 | 30 mutants, 30 killed, 0 survived; 3 min 7 s |
| Load against crafted documents | a script of mine: `savedGame()` of a new character, one change per case, `loadSavedGame()` | 0 | version 22: count 0 and 5 load; old name only, both names, field missing, -1, 1.5, `"1"`, `null`, 2**53, `{}` give `shape`; version 21 and 23 give `version` |
| Other places that state what changed | `git grep` for `gearChanges`, `gearChangesOf`, `gear change(s)`, `gear-change`, `SAVED_GAME_VERSION`, `version 21` | - | no code outside the range still reads the old field from a character; finding 1 is the one stale statement not owned by a later slice's tests |

Not run: the full gate (`npm test` with no file), as the handoff says. No command ran longer than 15 minutes. No screenshot: no screen changes.

## Reaches beyond the dispatch

- `.runs/task-cycles/specjalizacja-w-drzewach/task.md`, lines 1-153: opened with the executor's report; nothing in the verdict rests on it.
- `src/browser/sim/previous-programs.ts:40-100`: `SAVED_GAME_VERSION` is the upper bound of the readable versions.
- `src/browser/sim/saved-game.ts:185-265` and `:2050-2072`: the strict-reading helpers and `loadSavedGame`, for the trust boundary.
- `SAVED_GAME_VERSION` on `main` and `origin/main`: to check "the next number after main's".
- `stryker.config.json`, `package.json`, `scripts/build.mjs`, `tsconfig.browser.json`: to run the checks in the copy.

## Working copies

`.runs/review-slice-7/` in the task's worktree held a detached worktree `wt/` at `981274fc` (with the renamed fixtures, a temporary Stryker config and its sandbox), the outputs of the runs and the load script. The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the whole directory was removed. No remainder. The checks in the task's worktree rebuilt its ignored `dist/`; `git status` is empty.

## Unread material

`guidelines/styleguide-browser-view.md`: read only lines 766-793, the range the slice's *Read* names.

## Searches not found or unclear

Whether a later slice updates the rows of `guidelines/testing.md` for version 22: the plan is not among the files this handoff gives me.
