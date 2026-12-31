# Report: executor-5 (Slice 5 — the action „Kopnij w łapę” is gone)

- **Status:** done with concerns
- **Commit:** `4610e12a3` — `feat: :fire: take the kick at the paw out of the game`

## Files (added / removed)

| File | + | - |
|---|---|---|
| `src/browser/sim/action-kinds.ts` | 0 | 1 |
| `src/browser/sim/action-price.ts` | 0 | 1 |
| `src/browser/sim/data/action-nouns.ts` | 0 | 1 |
| `src/browser/sim/data/actions.ts` | 0 | 17 |
| `src/browser/sim/data/former-names.ts` | 1 | 1 |
| `src/browser/sim/data/movements-branches.ts` | 3 | 104 |
| `src/browser/sim/program-check.ts` | 0 | 2 |
| `src/browser/sim/program.ts` | 0 | 1 |
| `src/browser/sim/types.ts` | 0 | 3 |
| `tests/sim/former-names.test.mjs` | 34 | 1 |

`types.ts` and `program-check.ts` hold the removal of the member alone.

## Concerns

1. `SAVED_GAME_VERSION` is still 44 (`src/browser/sim/saved-game.ts:137`), and the handoff gives 46 to this task. Until a later slice raises it, a version-44 save with a `kickPaw` rule fails the strict load and goes through the rescue reader. The walk showed the rule carried as „Kopnij”, under „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”.
2. Tests that name `kickPaw` or „Kopnij w łapę” and stand in no entry of the Goal's list of failing tests. I did not run them (not in my *Checks*, not changed by me), so I do not know their result on the base or now:
   - `tests/view/branch-fight-movements.test.mjs` (lines 18, 31) — by reading, it asks for the movement of `kickPaw` and will fail now;
   - `tests/view/branch-picks.test.mjs:80`, `tests/view/gear-editor.test.mjs:220`, `tests/view/scene-picture.test.mjs:95`, `tests/view/spells-pick.test.mjs:166`;
   - `tests/sim/data.test.mjs` (855-857, 1170, 2248, 2814), `tests/sim/spells-data.test.mjs` (67, 74, 182), `tests/sim/breastplate.test.mjs:34`, `tests/sim/weapon-powers.test.mjs:529`, `tests/sim/completed-understanding.test.mjs` (161, 234), `tests/sim/saved-game.test.mjs` (270, 3941, with `saved-game-fixture.mjs`), `tests/sim/carried-versions.test.mjs:682`.
   Some may already fail since Slice 4 or belong to another slice's repair; the orchestrator should check that each has an owner.

## Checks

| Command | Exit | Result |
|---|---|---|
| `heavy.py -- npm run build` (new test written, code unchanged) | 0 | |
| `heavy.py -- node --test --test-concurrency=2 tests/sim/former-names.test.mjs` (same state) | 1 | 21 pass, 1 fail: the new case, `kickPaw` where `kick` was expected |
| `heavy.py -- npm run build` (after the change, and again before the commit) | 0 | |
| `heavy.py -- node --test --test-concurrency=2` of the six files of *Checks* (twice) | 0 | 100 pass |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` (twice) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 131 errors, all quotations; the same lines as on the slice's base (diff of the sorted outputs is empty). Output: `reports/executor-5-foundation.txt` |
| `npx eslint <changed files>` | 0 | |
| `npx prettier --check <changed files>` | 1, then 0 | first run flagged `movements-branches.ts` after an import line was removed; fixed with `--write` |

Memory before the first build: 15.3 GB free. No command ran longer than 15 minutes. The full suite was not run. No long measurement left to the orchestrator.

The new test carries `decision: D-1244 "A game carried from before that fight holds „Kopnij” wherever its programs held „Kopnij w łapę”."`.

## Own-work check

Requirement most likely unmet: „no program, pick or price knows `kickPaw`”, and an older rule is carried as „Kopnij”. Check: search of `src/` for `kickPaw` (only the row in `former-names.ts` remains), the new test (program and function), and the walk below (pick, Wiedza, carried rule).

## Walk

The change alters what a user sees: the action is gone from the game. Checked on Windows 11, headless Chromium of `playwright-core`, the local start of `npm run local` through `tests/browser/local-game.mjs`, computer layout 1280 x 720, state sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| With everything known and bought, the pick of a rule's action offers „Kopnij” and no „Kopnij w łapę” (item 10) | text of the program screen with the pick open, screenshot inspected | passed |
| Wiedza, „Czynności”, does not list „Kopnij w łapę” (item 10) | text of each tab of Wiedza | passed |
| An older save with a rule `kickPaw` shows the rule as „Kopnij” (item 16) | version-44 document with `kickPaw` in a rule and in the Understanding, then the program screen and its pick | passed, by the rescue path (concern 1) |
| Side observation | page errors and console | no `uncaught` or `saved-game-load` line; for the older save the line `saved-game-rescue version=44 kind=shape` |

**What I did not check:** the phone layout (the change only removes a cell); a function with `kickPaw` in the browser (the new test covers it); a fight; the carry from a version below 44 in the browser. Noticed on the way: the rescue of the composed state also lists seven lost character skills and many refunded trees; my guess is that the state of `known-game.mjs` (one character with every skill and every rank) causes it — not verified.

**Left to later slices:** item 10 — the icon file (Slice 15), the sign (Slice 17), the effect of the cut (Slice 7); item 16 — the version of the saved game, the emptied trees as the player meets them on a carry, and the notice sentence.

The screenshot was inspected and is not shown (a cell less in a list); it was removed with my working directory.

## Choices

- The movement `KICKS_PAW` went with what only it used: `LEG_LOW_OUT`, `LEG_FREE`, `WAIST`, the local type `Legs` and four imports. The header comment now says one movement of a fight. Rejected: keeping them unused; cost if wrong: a later movement writes them again.
- `AT_SIDE`, `SWORD_AT_SIDE` and `UP_AHEAD` stay in `ready-hands.ts`: other movements use them.

No mismatch between the plan and the code.

## Reaches beyond the dispatch

- `foundations/decisions.md:8223-8369` (D-771 and, following it, D-774 to D-1244): what decisions still say about the action, and the sentence the new test holds.
- `src/browser/sim/carried-programs.ts` (the exported readers) and `tests/sim/carried-programs.test.mjs` (lines 1-135): to write the new case.
- `.claude/skills/loop2-play/SKILL.md`, `tests/browser/local-game.mjs`, `known-game.mjs`, `screens.mjs`, `.the-way/task-cycle/change/ui_check.md`: the walk.

## Working copies

All under `.runs/executor-5/`: the worktree `base` (foundation check on the base), `walk.mjs`, two screenshots, `base-foundation.txt`. The worktree was removed with `git worktree remove --force` and `git worktree prune`, the directory removed. A helper script stood in the session's scratch directory, against the rule that keeps copies under `.runs/`; it was removed. No remainder.

## Other places that state what changed

Searched: `kickPaw`, `kick-paw`, „Kopnij w łapę” (also broken across lines), „Kop w łapę”, `blowCut`, `paw`, the unused names of the removed movement.

Changed: only places in the files of my *Change*.

Named only, outside my *Change*:
- `src/browser/sim/combat.ts:164`, `:305`, `:400` — comments that name „Kopnij w łapę” as acting today;
- `src/browser/sim/combat-spells.ts` (52, 166-212), `data/actions.ts:55` (the member `blowCut` of `LastingEffect`) — the unused effect, Slice 7;
- `src/browser/sim/data/fight-effects.ts:200`, `data/creature-movements.ts:82`, `src/browser/view/scene-turn-looks.ts:30` — its sign, Slice 17;
- `foundations/decisions.md:8225` D-771 — still says what „Kopnij w łapę” does, and names the branch „Kop w łapę”; it is a foundation entry that no file of this slice holds;
- the tests of concern 2.

## Unread material

none

## Searches not found or unclear

none
