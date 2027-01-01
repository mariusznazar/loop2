# Executor report — Slice 21: the test of a saved fight names version 51

**Status:** done

## Files and commits

- `tests/sim/saved-game-fight.test.mjs` — 1 added, 1 removed (line 148: `50` to `51`).
- Commit `c59f9109f4ad1da74f836a880b5fd43ab6cf42a9`, on slice base `28b63ade8bd4bdc8ae3c87492d4aad737139c545`.

## Checks

- `npm test -- tests/sim/saved-game-fight.test.mjs` before the change: exit 1; 6 pass, 1 fail: "the document of the current version loads with the rounds of its fights", `51 !== 50` at line 148. This is the failing case the slice names.
- The same command after the change and `git add`: exit 0; 7 pass, 0 fail.
- Free memory before the runs: 17.3 GB. One test file, which the runner runs with `--test-concurrency=1`.
- Not run: full suite and directories of tests (forbidden by the handoff and the method); foundation check (no `decision:` line or quoted sentence changed); format and lint checks (one number literal changed).

## Own-work check

- Requirement: the assertion names 51 as the current version and nothing else changes.
- Check: `git show --numstat HEAD` gives `1 1` for the one file; `SAVED_GAME_VERSION = 51` in `src/browser/sim/saved-game.ts:153`; the test passes.

## Walk

The change alters no behaviour a user sees: it changes one assertion of a test.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts` and `tests/sim/saved-game-fixture.mjs`, by search for the version number, to confirm 51 is the current one.
- The frozen task, by search for point 11 ("Zapis gry"), to see the requirement the slice's Goal names.
- `a note in the author's private notes` and `scripts.md`, required by the user's global instructions.

## Working copies

- `.runs/executor-21/` (the two test logs only), removed.

## Other places that state what changed

Searched `tests` for `version, 50`, `version === 50` and `version ... 50)`. The hits are in `tests/sim/carried-document-50.mjs`, `tests/sim/carried-fields-50.test.mjs` and `tests/sim/carried-versions.test.mjs`; they speak of version 50 as a past version. None changed. No other place was found that names 50 as the current one.

## Choices and adaptations

- None.

## Unread material

none

## Searches not found or unclear

none
