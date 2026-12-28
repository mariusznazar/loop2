# Slice 15 — the saved game holds the lantern in version 38

**Status:** done

## Files and commits

Commit `e8d34c52ac495fbfa1ae406c6965e1c6834996ba` on `task/kucharz` (base `02ef4142`).

| File | + | - |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 5 | 3 |
| `tests/sim/carried-document-37.mjs` (new) | 1911 | 0 |
| `tests/sim/carried-fields-37.test.mjs` (new) | 8 | 0 |
| `tests/sim/carried-versions.test.mjs` | 38 | 2 |
| `tests/sim/saved-game-fixture.mjs` | 28 | 6 |

- `SAVED_GAME_VERSION` 37 to 38 (`origin/main` and the base hold 37; the local `main` ref is behind, at 36).
- The `energy` entry of `CAMP_STOPS` now reads `{ kind: "energy" }` with exactly that key.
- The lantern pieces, the counts and the action need no code in the load: they come from the data and the program check.
- The reader has no new branch; `carried-save.ts` is unchanged.

## Checks

- Written first, on version 37: `npm test -- tests/sim/carried-versions.test.mjs` (through `heavy.py`), exit 1, 65 tests, 3 failed. The new case got `reason: 'shape'` where it expects `'version'`; the two loops over the carried documents got `rescued: true` for the document of 37, which was still current.
- `npm run typecheck`: exit 0.
- `npm test -- tests/sim/carried-versions.test.mjs`: exit 0, 65 pass (again after the last edit of its comment, exit 0).
- `npm test -- tests/sim/carried-fields.test.mjs`: exit 0, 2 pass.
- `npm test -- tests/sim/carried-fields-versions.test.mjs`: exit 0, 1 pass.
- `npm test -- tests/sim/carried-fields-37.test.mjs`: exit 0, 1 pass.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 (`carried-versions.test.mjs:212: the quotation does not begin a sentence of D-206`); I quoted the whole sentence; rerun exit 0, 0 errors.
- `node --test --test-concurrency=2` through `heavy.py` over the 53 test files of `tests/sim`, `tests/view` and `tests/balance` that import the changed modules or fixtures and are not announced as left failing: exit 0, 938 pass, 0 fail.
- `npx prettier --check` and `npx eslint` on the five files: exit 0. `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold.
- Not run: the full gate (handoff; CI on the pull request is the gate), and the test files the slice announces as left failing for Slices 16 and 17, so their state was not measured.
- No check ran longer than 15 minutes.

## Own-work check

Requirement most likely to be missed: the strict load reads a lantern's minutes and wear and the stop `energy` of a character at the camp. The full document holds the stop only in the camp report (`stops`), not as a character's `stop`. A probe over `DOCUMENT` showed:

- as is: loads; a character's `stop: { kind: "energy" }`: loads and keeps the stop;
- the stop with an extra key `item`: `shape`;
- a lantern in the chest with wear 340 of 340 minutes: `shape`; in the backpack with minutes 0: `shape`; a count of 1 with no piece: `shape`.

"Loses nothing": the case of version 37 shows nothing lost, the camp's campfire minutes, left-at-least numbers, satiety and energy carried, and no lantern.

## Walk

This slice alters what a user sees only in that a saved game of version 37 now goes through the reader. The section of the plan neither leaves a walk to a later slice nor takes one over. I ran no browser walk. Cases, each checked by a Node test on Windows, not in a browser: an older save is carried with nothing lost (pass); the new version loads with the lantern, the action and the stop (pass). Not checked: the notice and the camp screen in a real browser.

## Reach beyond the dispatch

To see what the load and the reader already do with the new item: the lantern row of `data/items.ts`, `pieces.ts`, `run-record.ts` (`MINUTE_KINDS`), `completed-understanding.ts`, `revealing-events.ts`, parts of `carried-save.ts` outside the named ranges (`carriedCamp`), `saved-game-documents.mjs`, `carried-fields.test.mjs`, and the diff of `e3bcef95..HEAD` for the simulation.

## Working copies

`.runs/executor-15/` held edit scripts, logs and the probe; removed. No worktree or clone was made.

## Other places that state what changed

Searched with `rg -U` over the tracked files for "version 37", "versions 24 to 36", `version: 37` and `SAVED_GAME_VERSION` with a number, and `foundations`/`guidelines` for "version 37".

- Changed: the header of `carried-versions.test.mjs` ("versions 24 to 37" and the list of documents), the comment above `DOCUMENT` in `saved-game-fixture.mjs`.
- Only named, outside my *Change*: `tests/sim/saved-game-spells.test.mjs:230` says "versions 17 to 36 are earlier versions the current version 37 refuses too" (a file Slice 16 repairs).
- Code taken over: `carried-document-37.mjs` is a whole copy of `DOCUMENT` at `e3bcef95` and `carried-fields-37.test.mjs` follows `carried-fields-36.test.mjs`. Both repeat on purpose, by step 4 of the steps in `guidelines/coding-saved-game.md`.

## Choices

- The lantern added to the chest (piece `minutes: 340, wear: 25`) and to the manual run's backpack (`minutes: 300, wear: 17`); every other backpack gets `lantern: 0`. Rejected: the data's 360 with wear 0, which a default could imitate. Cost if wrong: an edit of the fixture.
- The action stands as a new rule 12 of map program 4 and rule 3 of the camp program. The Understanding of the fixture was not extended: the load does not compare programs with it. Cost if wrong: Slice 16 adds the two identifiers.
- The stop stands in the camp report with 0 minutes, so the three characters keep their `null`, `hunger` and `fire` stops. Cost if wrong: Slice 16 moves it to a character.
- No test of a version 37 game that had met the cook: the data at the base hold no meeting of the cook, so no save of 37 can hold one.
- No changed invariant test. The two loops of `carried-versions.test.mjs` got the document of 37 added.

## Unread material

None of the named foundation entries, guideline files or ranges. `carried-fields-36.test.mjs` and the fixture head were read whole.

## Searches not found or unclear

none
