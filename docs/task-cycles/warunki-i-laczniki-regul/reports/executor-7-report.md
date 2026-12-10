# Executor report — slice 7: the saved game's version rises (20 → 21)

**Status:** `done with concerns`

Concerns: (1) the walk's version-20 save is a hand-written document sent through the ordinary save request, not a save an earlier build made (section "Walk"); (2) the depth bound 100 comes from the handoff's copy of the slice, not from the text of D-491 (section "Searches not found or unclear"); (3) the reader test for version 20 and 21 was not seen red before its change (only the saved-game file was).

## Commits (branch `task/warunki-i-laczniki-regul`, base `fc2e8aea`)

- `3e848792` feat: :sparkles: raise the saved game version to 21 for lists of conditions
- `0735066e` test: :white_check_mark: quote the first sentence of D-491 as the version-20 test's decision (a quote I had drafted by hand matched no sentence; the foundation check named it)

Not pushed.

## Files changed (commit `3e848792`, `git show --stat`: 308 insertions, 25 deletions; commit `0735066e` changes one comment line of `tests/sim/saved-game.test.mjs`)

| File | Change |
|---|---|
| `src/browser/sim/saved-game.ts` | `SAVED_GAME_VERSION` 20 → 21; a history sentence for version 21 in its comment (6 lines changed) |
| `tests/sim/saved-game.test.mjs` | new `DOCUMENT_V20` (version 20, the old document) and `DOCUMENT` as version 21 with joined conditions; `HEADQUARTERS` at 21; version-20 refusal test; a bracket at 100 deep loads and one at 101 is refused; 8 crafted cases added to `CRAFTED` (empty list, top list of one closed-list condition, connective outside the data, unlisted kind in a list, bracket with no part, a list with a part that is no condition, a list 101 deep, a list 100000 deep); the list of versions refused as another version now holds 20 instead of 21 |
| `tests/sim/previous-programs.test.mjs` | precondition 20 → 21; new document of version 21 with `LAS_JOINED`; expectation for version 21 as it stands; test that a program over the bound is skipped and named, a bracket 100 deep is read, and nothing throws (includes a list 100000 deep) |
| `tests/sim/saved-game-pieces.test.mjs` | constant pinned to 21; refused versions 13 to 20 (added 20) |
| `tests/sim/saved-game-spells.test.mjs` | constant pinned to 21 in two places (the "no second raise" check included) |
| `guidelines/testing.md` | trust-boundary row for `saved-game.ts`: "od wersji 21 także przypadek „the document of version 20 is refused as version, whatever its game holds”"; row for `previous-programs.ts`: "od 1 do 21, a 21 jest bieżącą" |

`src/browser/sim/previous-programs.ts` is unchanged, as the handoff requires. D-401 gets no sentence: the stored shape keeps a single condition of the closed list as it stands (D-491, first sentence: one condition of the closed list, or several joined), so the reader translates none. Settlement 12 is met by the reader test "Version 20 is read with its conditions as they stand".

Decision for the request (D-206): saved games of version 20 are discarded after the merge, which deploys.

## Checks (run with `npm test -- <file>` unless stated)

- `tests/sim/saved-game.test.mjs` before the constant rose (red, first run): exit 1, 41 of 71 failing, the new version-21 document refused as `version` (log: `reports/executor-7-red-saved-game.txt`).
- Same file after the change: exit 0, 71 of 71 (`reports/executor-7-green-saved-game.txt`, rerun at the end: 71/71).
- Invariant `save-version` seen failing: `CONDITION_DEPTH_BOUND` set to 101 in `src/browser/sim/programs.ts` for one run: exit 1, two failing tests (the 101-deep bracket case and the crafted table), file restored from git afterwards (`reports/executor-7-mutant-depth-101.txt`).
- `tests/sim/saved-game-pieces.test.mjs`: exit 0, 23 of 23.
- `tests/sim/saved-game-spells.test.mjs`: exit 0, 16 of 16.
- `tests/sim/saved-game-spells-cast.test.mjs`: exit 0, 3 of 3.
- `tests/sim/saved-game-suppression.test.mjs`: exit 0, 5 of 5.
- `tests/sim/previous-programs.test.mjs`: exit 0, 39 of 39 (not run before its change).
- `tests/view/previous-save.test.mjs`: exit 0, 46 of 46 (not in the handoff's list; run since it reads the version).
- `tests/view/account-screen.test.mjs`: exit 0, 135 of 135 (not in the handoff's list).
- `tests/view/judging-cache-page.test.mjs`: exit 0, 6 of 6 (not in the handoff's list).
- `tests/invariants/test_program_closed_lists.py` (`npm test -- <file>`): exit 0, 4 tests.
- `npx prettier --check` on the changed JS/TS files: clean (after `--write` on the two test files; the HEAD versions were clean, so only my lines moved).
- `python -B .the-way/elements/common/foundation_check.py` run after commit `0735066e`: exit 0, 0 errors (after `3e848792` alone: 1 error, the quote fixed in `0735066e`; `reports/executor-7-foundation-check.txt`).
- Not run: the full `npm test` (the handoff forbids it), the full `progression` measurement (forbidden by the handoff), ruff (no Python file changed).

## Own-work check

- Requirement most likely missed: a document of version 21 must not load when it carries a list the shape refuses, and a list deeper than 100 must refuse with `shape` and never throw. Check: the crafted table with eight new cases plus the 100000-deep list, run through `assertRefused`, and the 101/100 boundary test. Result: all pass; the mutation with bound 101 showed the boundary test catches an off-by-one in the bound.
- Requirement: the version-20 document is refused as `version`, whatever its game holds. Check: `DOCUMENT_V20` and `HEADQUARTERS_V20` at version 20, and that version 20 under the current number loads. Result: refused as `version` at version 20; loads as it stands under version 21, since a single condition is the valid stored form (asserted, with the reason).
- Requirement: the reader reads version 20 with exact content and version 21 with its joined condition as it stands, and skips and names an over-bound program without throwing. Check: the version list in `previous-programs.test.mjs` and the new over-bound test. Result: pass.

## Walk (`.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/walkthrough.md`)

Local start of this checkout (`npm run local`), `https://127.0.0.1:58779`, browser operated with Playwright CLI 0.1.22. Account made through the login card with the made-up address `walk-v20@example.test`. The server's answers were read in the browser.

Plan of cases:

1. A player with a saved game of version 20 starts anew with the D-206 sentence. Result: **pass**. The version-20 document went through the ordinary save request (`PUT /api/saved-game`, answer `200 {"revision":1}`, because no earlier save existed). After a reload the visible text holds "Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa." and the team is empty ("Drużyna nie ma jeszcze postaci.").
2. A version-21 save loads normally. Result: **pass**. The composed state (`compose-state.mjs`, version 21) went through the same request (`200 {"revision":3}`); after a reload the team shows "Agent", "Wskrzeszenie drużyny: użycia 3 z 3", and no refusal sentence.
3. Side observation: the one console error on opening is `401` on `GET /api/account` before sign-in, which is the signed-out check, not a defect.

Not checked:

- A real version-20 save made by the previous build. The local start holds none, so the document was written by hand with `version` 20 and sent through the save request. This is a stand-in: the server accepts a save of any version it has none newer for, so the case shows the page's refusal, not how an existing player's save reaches it.
- The previous-save path (the button that pulls programs from a previous save of version 20). It needs an owner-role account and a previous-save grant; the reader's behaviour is covered by `previous-programs.test.mjs`.

Evidence kept in `reports/`: `executor-7-walk-console.log`, `executor-7-walk-send-v20.js`.

## Reach beyond the dispatch

- `foundations/decisions.md:9035-9064` (D-491): read whole, because my test decision lines quote it. The handoff does not name it.
- `src/browser/sim/programs.ts` lines 150-260 (the check of conditions and the depth bound), `src/browser/sim/types.ts` lines 30-100, `src/browser/sim/data/conditions.ts` lines 40-80, `tests/sim/program-fixture.mjs`: read for the shape of a condition and for `programFromRules`.
- `src/browser/view/app.ts` lines 40-56: the refusal sentences, for the walk's expected value.
- `guidelines/testing.md`: lines 1-340 and the trust-boundary rows (176-177) read; the rest of the file not read.
- `.the-way/task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`: read for the walk.
- `a note in the author's private notes` and `git.md`: read through the hook before my first script and commit.

## Working copies

- `.runs/executor-7/` (in this worktree): held test logs, a copy of the HEAD test file, the build and local-start logs, and the walk's console copy. Evidence moved to `.runs/task-cycles/warunki-i-laczniki-regul/reports/` as listed above, and the directory removed. Nothing remains.
- `.playwright-cli/` (state files, send scripts, page snapshots): removed after the walk; the send script and console kept in `reports/`.
- The local start (`npm run local`): stopped with `npm run local:stop` ("Local starts stopped: 1"); the background task has completed.
- No worktree was made.

## Choices made

- The version-20 document under the current number: asserted to load (not refused), because D-491 keeps a single condition as the valid form. Cost if wrong: a relabelled version-20 document would load; the version number itself still refuses every real version-20 save.
- The joined conditions are written by one transform, `joinedProgram`, applied to the programs, each earning loop's program and the copy and its base, rather than by a literal per place. Rejected: a literal per place (more lines, same result). The copy holds joined rules (ids 1 and 3); its group is not joined, the groups are joined in the programs and loops.
- The depth tests use the literals 100 and 101, not `CONDITION_DEPTH_BOUND`: importing the constant would test it against itself. Cost if wrong: none found.

## Searches not found or unclear

- The value 100 for the depth bound: not in D-491 (searched D-491 for "100" and "głęboko"; the decision says only that a condition too deep to read is refused). It comes from the handoff's copy of the slice ("Choice „depth bound”"); the task file was not opened to confirm it.
- Whether a condition of the Understanding list must be discovered before a program may use it (`itemAtLeast` is not in the version-21 document's Understanding, and the load accepts it): not searched in the invariants; the load does not check it.

## Other places that state what changed

Searched every tracked file outside `.the-way` for "version 20", "wersja/wersji/wersję 20", "current version 20", "20 jest bieżącą" (regex over whole files, `rg -U`):

- Changed: `guidelines/testing.md` lines 176-177 (both rows named by the handoff); `tests/sim/saved-game.test.mjs` comment at the version-19 block (the document of version 19 "before version 20"); `tests/sim/saved-game-pieces.test.mjs` line 281 comment and its version list; `tests/sim/saved-game-spells.test.mjs` lines 223-226 and 600.
- Historical, left as they are: `tests/sim/saved-game.test.mjs` comments describing the conversion of version 19 to 20 (`inShapeOf20`, `HEADQUARTERS_V19`), the record of each earlier version in its header comment.
- No match in `foundations/`, `.claude/skills/loop2-play/`, `guidelines/coding-saved-game.md`, `src/server/`, `src/browser/view/` (the refusal sentence does not state a number).

## Unread material

- `.runs/task-cycles/warunki-i-laczniki-regul/task.md` lines 54, 113-117, 156, 162, 228: read through the handoff's copies only.
- `foundations/decisions.md` D-206 (3896-3948), D-401 (4306-4324), D-213 (699-743): not read; handoff ranges used only as pointers. The decision sentences quoted in my test lines come from the test file's existing quotes (D-206, D-213) and from D-491 (read).
- `foundations/invariants.md` save-version (1048-1057) and previous-save-programs-reader (1378-1387): not read.
- `guidelines/testing.md` lines 341-511: not read. `guidelines/coding.md` and `guidelines/coding-saved-game.md`: read whole. `guidelines/coding-simulation-module.md`, named in the handoff's *Read*: not read.
- `tests/sim/saved-game.test.mjs`: ranges read: 1-180, 181-215 (version history), 2078-2280, 2440-2470, 2790-2830, 3060-3075 (the table heading), 3150-3270, 4300-4335, 5362-5400, 5936-6071. The handoff's `2085-2180` etc. were covered by these reads. Other ranges (e.g. the bulk of the CRAFTED table) not read.
- `tests/sim/previous-programs.test.mjs`: lines 1-372 and 1170-1196 read; the rest not read.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole. `ui_check.md`: not read (no screen changes; the walk covers the saved-game screen only).

## Problems as observed

- The first `Read` and `Edit` attempts for `src/browser/sim/saved-game.ts` used the main checkout's path (`...`), not the worktree's. Both edits failed without effect, and the main checkout's file was only read. `git -C the main checkout status --short` printed nothing after my edits, so the main checkout is unchanged as far as git shows.
- Prettier check on the first draft of two test files failed; `--write` applied to those two files only.
- The version-20 relabel case first asserted a refusal, which was wrong: the game of version 20 under version 21 loads (D-491). The test now asserts the load and the reason.
