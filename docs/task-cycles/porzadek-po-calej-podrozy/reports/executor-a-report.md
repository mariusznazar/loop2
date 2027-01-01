# Report: executor-a (part A: items 1, 2, 3, 4, 5, 6, 9, 10, 17)

**Status:** done with concerns

Concern: the proof that the game's course is unchanged (`sweep` before and after) is a long measurement and was not run. See "Long measurements left to the orchestrator".

## Commit

`db813ef8051d32abac2838c20a53e04c07413a5f` on branch `wip/porzadek-a`, base `99facb883`. Not pushed.

| File | + | - |
|---|---|---|
| src/browser/sim/branch-ranks.ts | 3 | 8 |
| src/browser/sim/closed-outings.ts | 5 | 3 |
| src/browser/sim/journey-opening.ts | 18 | 1 |
| src/browser/sim/journey-records.ts | 3 | 1 |
| src/browser/sim/journey-tiles.ts | 23 | 3 |
| src/browser/sim/loop-state.ts | 9 | 0 |
| src/browser/sim/program.ts | 9 | 11 |
| src/browser/sim/skills.ts | 2 | 3 |
| src/browser/view/character-screen.tsx | 2 | 5 |
| src/browser/view/character-status.ts | 3 | 5 |
| src/browser/view/program-panel.tsx | 3 | 11 |
| src/browser/view/run-started.ts (new) | 8 | 0 |
| src/browser/view/scene-fight.ts | 1 | 7 |
| src/browser/view/scene-gathering.ts | 1 | 1 |
| src/browser/view/scene-memory.ts | 2 | 6 |
| src/browser/view/scene-view.tsx | 1 | 1 |
| src/browser/view/screen-address.ts | 1 | 1 |
| src/browser/view/status-row.ts | 10 | 12 |
| tests/sim/journey-practice.test.mjs | 4 | 2 |
| tests/sim/journey-signposts.test.mjs | 45 | 1 |

## What was done, by item

1. `campDistance` and `farthestWithHere` in `journey-tiles.ts` (both null on a map). `program.ts` asks them and `reached` takes its number from the second.
2. `journeyGoesOn` in `loop-state.ts`, asked by `buyBranch`, `takeBackOpen` and the screen Postać.
3. `journeyAdditions` in `journey-opening.ts`. The discovery came from the journeys where it holds a lesson action that no event reveals (read from the data, not by the name „Idź — obóz”). `status-row.ts` only asks.
4. Header comment of `journey-records.ts`.
5. `startsRun` moved to `src/browser/view/run-started.ts`; the scene files and the program panel (both places) call it.
6. `clockMinute` exported from `screen-address.ts` and used twice by `statusLine`. `screen-address.ts` is a trust boundary; only the `export` keyword changed there, nothing about reading the address.
9. New test „the conditions of a journey decide a rule of a fight” in `journey-signposts.test.mjs`.
10. The test of the program change starts with threshold 2, so both records stand above 0, asserts that as a precondition, and counts expected practice from threshold 2.
17. Comments at `teamCarriedHome` and `closedOutings`.

No text or look changes. No change of the saved state's shape or version.

## Checks

- `python .runs/heavy/heavy.py -- npm ci`: exit 0. It printed npm audit advice; I changed no dependency.
- `python .runs/heavy/heavy.py -- npm run build`: exit 0.
- `python .runs/heavy/heavy.py -- node --test --test-concurrency=2` on 11 sim files (journey-signposts, journey-practice, import-cycles, content-identifiers, journey-opening, journey-purchases, take-back, journey-tiles, journey-tiles-run, closed-outings, journey-run) and 13 view files (status-row, character-screen, waiting-character-screen, program-panel, scene-fight-end, scene-memory, scene-memory-fight, scene-view, journey-scene, screen-address, journey-links, journey-signposts, headquarters-screen): exit 1, 492 tests, 491 passed, 1 failed. The failure was my item 10 edit: `walked(start, 0, …)` still counted expected practice from threshold 0.
- `node --test tests/sim/journey-practice.test.mjs` after the fix: 10 passed, 0 failed.
- `node --test --test-concurrency=2` journey-signposts, journey-practice, import-cycles after the last edit: 26 passed, 0 failed. The 13 view files and the other 8 sim files were not run again; after the first run only the two journey test files changed (plus a temporary break, restored).
- `npx prettier --check` on changed files: first exit 1 (3 files), fixed with `--write`; final exit 0.
- `npx eslint` on changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Not run: the full suite, `tests/quality`, `check_instructions.py` (the cycle's run).

### Breaks made on purpose (all restored, not committed)

- Item 10: `switchProgram` zeroing both records of every character, together with `farthestWithHere` ignoring the tile underfoot. The new practice test failed; the base version of that test, run as a temporary copy against the same break, passed (1 of 1). So the new start is what catches the zeroing.
- Item 9: `campDistanceBelow` giving null inside a fight: „the conditions of a journey decide a rule of a fight” failed (exit 1); after restore it passed.
- Item 9, a finding about my own first draft: with only `program.ts` reading `run.farthest` instead of the farthest with the tile underfoot, the fight test still passed, because the journey has already recorded the tile when the fight starts. I removed the case and its comment that claimed otherwise. The fight test therefore does not hold the "tile underfoot" part of `farthestWithHere`, and I did not check whether another test does.

## Own-work check

Requirement: „To samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży co przed zmianą”. Check run: the focused tests above, among them the journey run, the journey tiles run and the practice span tests; they passed. That is not the proof the product's rule asks; the proof is the `sweep` below, not run.

## Long measurements left to the orchestrator

The proof of "A rebuild of the simulation" (`.claude/skills/loop2-balance/SKILL.md`, and `guidelines/coding-simulation-module.md`): `sweep` on every reference program, its own map, seeds 1-500, same flags, on `99facb883` and on the change (best on the merged task branch, once for parts A, B and C), then `cmp` of each pair of `--out` files. Form, one per program:

`npm run --silent balance -- sweep --map <map> --program <program> --seeds 1-500 <ranks, gear, chest as the skill section gives> --out .runs/<side>/<program>.json`

The result has to show identical files. Part A touches no code of enchanted things, so `--full` is not needed on its account.

## Walk

Part A alters no behaviour a user sees: items 1-6 rebuild code with the same output, and 9, 10 and 17 are tests and comments. No walk, no screenshot.

## Choices (rejected way, cost if wrong)

- New file `run-started.ts` for `startsRun`; rejected: putting it into an existing shared view file such as `run-screen-reading.ts`, which changes for other reasons. Cost: one small file to merge elsewhere. It has no row in the table of `guidelines/coding-browser-module.md`, which that file allows for files added after its last audit.
- `clockMinute` stays in `screen-address.ts` (the review's proposal); rejected: moving it to a shared file. Cost: `character-status.ts` imports from a trust-boundary file.
- `journeyAdditions` returns the added action (`wander` with `away`), written in `journey-opening.ts`; rejected: a second data list beside `JOURNEY_LESSONS`. Cost: a second such direction means editing this function.
- Item 10 uses threshold 2 from the existing `game` helper; rejected: setting the records on the midway state by hand. Cost: none known.

## Reach beyond the dispatch

- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation" (named by the coding guideline), to write the measurement above.
- `tests/sim/journey-attacks.test.mjs`, `journey-fixture.mjs`, `program-fixture.mjs`, `combat-rules.ts`: read to set up the fight of item 9. Not changed.

## Other places that state what changed

Searched the tracked files (without `.the-way` and `assets`) for `journeyGoing`, `clockMinute`, `discoveredActions`, `startsRun`, `journey-opening`, `journey-tiles.ts`, and for the phrases "Idź — obóz ... alone/only" and "journeys alone". Found only the code I changed, imports, and mentions that stay true (`loop2-play` skill on `journeyTile`, data comments naming `journey-opening.ts`, the guideline's file table). Changed nothing further; nothing named outside my *Change*.

Repeats merged: the start-of-run condition (3 places), the ended-run minute (3), "journey goes on" (3), "farthest with the tile underfoot" (2). `game-view.ts` tests `journeyStarted` alone and `chronicle.ts` switches on the two kinds; both are deliberately different and stay.

## Working copies

`.runs/executor-a/wt` (my git worktree of the task worktree): removed with `git worktree remove --force` and pruned; the commit stays on branch `wip/porzadek-a`. My script, logs and backup copies in `.runs/executor-a/`: removed. A temporary test copy `tests/sim/old-practice-probe.test.mjs` inside the worktree: removed right after its run. `.runs/executor-a/` is empty.

## Unread material

The invariants file: no entry was read on its own; I relied on the invariants named in the guidelines and the foundation check. The part map: read for `browser-view` and `simulation`. Everything else the handoff names was read whole.

**Searches not found or unclear:** none
