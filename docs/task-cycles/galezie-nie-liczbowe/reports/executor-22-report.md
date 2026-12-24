# Executor report — Slice 22 (the tests of Postać, of Wiedza and of the band of a discovery know the new content)

**Status:** done with concerns

## Commits and files

- Commit `8c2a7671` on `task/galezie-nie-liczbowe`, base `066221b5`. Not pushed.
- `tests/view/knowledge-lines.test.mjs` +1 −1
- `tests/view/knowledge-trees.test.mjs` +5 −1
- `tests/view/spell-trees.test.mjs` +4 −2
- `tests/view/scene-picture.test.mjs` +10 −5
- Total: 20 insertions, 9 deletions. No product code changed.
- `tests/view/spell-trees.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/view/discovery-band.test.mjs` were already green on the base and stay as they are, as the goal says. `character-skills` and `discovery-band` needed no edit.

## What each change is

1. `knowledge-lines.test.mjs:73` and `knowledge-trees.test.mjs:104`: Kopanie has 3 branches, not 2. The new branch „Kop w łapę” (task point 1, tier 4) is placed after „Podcięcie” by the data order (`BRANCHES` in `skills.ts`).
2. `knowledge-trees.test.mjs` step-tile expectation (test at line 280): the new no-number branch „Kop w łapę” shows an empty steps list, placed between „Podcięcie” and „Głębsza odnowa”. Likewise „Wielka odnowa” shows an empty list, between „Głębsza odnowa” and „Szybka odnowa”. Each carries a one-line comment with the reason: a branch with no number shows no steps.
3. `spell-trees.test.mjs:262-263`: Wyczucie has 4 branches (new „Przywołanie”), Odnowa has 3 (new „Wielka odnowa”).
4. `spell-trees.test.mjs` branch detail: `["Przywołanie", "1 stopień", "3 pkt", null]` between „Szersze wyczucie” and „Tańsze wyczucie”; `["Wielka odnowa", "1 stopień", "3 pkt", null]` between „Głębsza odnowa” and „Szybka odnowa”. Expected values are written from the task's point 1 table (price 3, one step, no value) and the position rule (before the row-5 or row-6 branch).
5. `scene-picture.test.mjs`, "the badge shows the icon of the action ... for each action":
   - „Przywołaj” (`summon`) takes `resource: "berry"`, since its data name a resource target (`resourceTargets: { food: true }`), not an item. The loop had given it no target, which crashed `badgeWords`.
   - `COMBAT_KINDS` gains `throwWeapon` and `kickPaw`. Both are combat actions of group `foodAndCombat`, like `strike` and `kick`, which the list already excludes. `throwWeapon` ("Rzuć") took an item and had no target in the loop, so it crashed the same way after the summon fix. The precondition check still asserts that each listed kind exists in `ACTIONS`.

## Checks

- Base run before any edit (red evidence):
  - `node --test --test-concurrency=2` on the five view files: exit 1, 56 tests, 52 pass, 4 fail at knowledge-lines:63, knowledge-trees:81, knowledge-trees:280, spell-trees:242. Log: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-22-red-focused-base.log`.
  - `node --test tests/view/scene-picture.test.mjs`: exit 1, 87 pass, 1 fail at line 469 (TypeError in `badgeWords` for `summon`). Log: `reports/executor-22-red-scene-picture-base.log`.
- `npm run build`: exit 0 (before the first test run; free memory 12.68 GB).
- After edits, same five view files: exit 0, 56 pass, 0 fail (`reports/executor-22-green-focused.log`).
- After edits, `scene-picture.test.mjs`: exit 0, 88 pass, 0 fail (`reports/executor-22-green-scene-picture.log`). An intermediate run after the summon fix alone failed on `throwWeapon`; that run is in `.runs/executor-22/scene-picture-run3.log` and is superseded by the COMBAT_KINDS edit.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- Not run: `npm test` and any whole-gate run (not allowed by the handoff); `npm run typecheck` (not in the slice's Checks); the browser (no browser check in this slice); the heavy queue (only single test files were run).
- Free memory before the runs: 12.68 GB at start, 12.10 GB before the last scene-picture run.

## Own-work check (section 3)

- Requirement: each expected value is what the task's tables say, the new branches show no steps when they give no number, and no assertion is weakened or deleted. Checked by reading the diff: only expectations were added or changed, and every new value is written by hand. No `skip`, no relaxed comparison.
- What a wrong change would look like, and which test catches it: a new branch shown with steps (knowledge-trees steps test); a branch placed at the wrong position in its tree (spell-trees and knowledge-trees list tests); a wrong count of branches (the count tests); a badge crash for summon or throwWeapon (scene-picture test).

## Choices made

- Summon's badge target as `resource: "berry"`. Rejected: an item target `"berry"`, because `summon` takes a resource in the data; the item form would not match the action's shape.
- Excluding `throwWeapon` and `kickPaw` from the badge loop (via `COMBAT_KINDS`) instead of giving `throwWeapon` an item target (`"club"`). Rejected: an item target, because the badge is not shown for a combat action outside a fight (the `actionUnderWay` contract in `scene-picture.ts` returns null in combat), so testing its icon there checks a case the screen never shows. Cost if wrong: if `throwWeapon` does show a badge outside combat, the loop no longer checks its icon. `kickPaw` was added for the same reason as `kick`; it had no crash of its own.

## Reaches beyond the dispatch

- Read `foundations/decisions.md:8541-8610` (D-199), which the handoff named, after the edits. It says the Postać screen omits before-and-after values for a branch with no number, which agrees with the expected `null` values. No change followed from it.
- Read `guidelines/testing.md` (1-154 and 284-592), `guidelines/coding.md` and `guidelines/coding-browser-module.md` as the handoff names them. The handoff's copy of the task passages was used; I did not open `task.md` or any plan file of the cycle.

## Working copies

- No worktree or clone was made. The only files outside the tracked diff are the build output in `dist/` (ignored) and run logs in `.runs/executor-22/`. `.runs/executor-22/` holds logs only and is kept as evidence. Nothing to remove.

## Other places that state what changed

- Search: `rg` for the tree names together with their branch counts and for the new branch names across `tests/`, `src/`, `scripts/` and `balance/`. Hits: only the four expectations edited above. The new branch names also appear in `src/browser/sim/data/branches-without-number.ts` and `tests/sim/*.test.mjs`, which state the content and were not changed by this slice.
- No other place states the changed counts.

## Defects left uncorrected

- none found in the product code.

## Unread material

- `.runs/task-cycles/galezie-nie-liczbowe/task.md` — not read; the handoff's copies of its passages were used.
- `.runs/task-cycles/galezie-nie-liczbowe/plan.md` — not read (not named as mine).
- D-196 to D-198 in the range I read were read only as context, not checked.

## Searches not found or unclear

- The tree costs and thresholds the handoff names for the seven trees (costs 14, 10, 12, 9, 9, 12, 11; the threshold lists with 900, 1200, 1760, 260, 175, 500, 710, 325) are not held by any of the six files, nor by `tests/view/` as a whole. I searched `tests/view/*.mjs` for them and found none. Either another test holds them or nothing does; this slice cannot tell. The orchestrator should check whether they are held anywhere.
- `tests/view/discovery-band.test.mjs` holds no case for the band naming the first attack's condition („Napaść możliwa za mniej niż”, „Czujność”): a search for „Napaść”, „attackPossible” and „Unik” in that file found nothing. The file is green and the rule says a green test stays as it is, so I did not add a case. The gap is for the orchestrator to decide.

## Process notes

- Two Bash calls were blocked by the `rules-on-demand` hook for the first time in the session; I read the named rule files (`scripts.md`, `git.md`) and reran the calls unchanged.
- Some edits were lost silently: the first batch of parallel Edit calls on the same files (knowledge-lines, knowledge-trees, spell-trees, and one COMBAT_KINDS edit) reported success but were not in the file on the next read. `git diff` showed it. I reapplied each edit one at a time with an exact-match replacement that checks for one match, and confirmed each by reading the file back and by the test runs. Cause: a guess — parallel edits to the same file raced. The final commit holds the verified state.
