# Author report — udzwig

**Status:** done

**Commits** on `task/udzwig` (base 3d32afc5d), not pushed: 2cadd6782d25d956c2a3233700c2bde75c41e25d (the change) and b9c62cf1a2c420191cb790f55123a7da457d6314 (D-492 and one test line: foundations/decisions.md 1/3, tests/sim/strong-back.test.mjs 1/0). The list below is of the first.

## What was made

- „Mocne plecy” (`strongBack`, smallItemGathering, level 5, costs 1,1,1,1,1,2,2,3, +1 piece a rank) and the eight further thresholds of the tree.
- `backpackCap(character, mapId)` and `backpackRoom(character, mapId)` read the branch ranks the map lets act; every caller passes skills and the map. `mapId` is `undefined` at the camp.
- „Restart” measures the whole set with the skills the new run takes (D-200).
- `suppressedOn`, `skillsWithout`, `skillsOn` moved from `sim/understanding.ts` to `sim/skills.ts` (character.ts needs `skillsOn`; importing it from understanding.ts would close an import cycle).
- `balance/engine.mjs` passes the skills to `backpackCap`; no measurement made (no map changes, AGENTS.md).

## Files changed (added / removed)

balance/engine.mjs 1/1; foundations/decisions.md 24/20; src/browser/sim: activity-start 6/2, branch-actions 9/7, character 16/6, combat 1/2, cooking 3/4, data/branch-effects 9/0, data/skills 16/1, enchanting 1/2, extraction 15/6, fault-marks 2/1, furnace 16/15, game 15/7, gathering 8/5, judging 1/1, landing 5/2, loop 2/1, loot 3/1, program 4/3, revealing-events 4/1, rule-faults 2/2, run 10/2, skills 36/0, trip 2/2, understanding 3/36, waited-things 1/1, waiting-loop 3/3; src/browser/view: backpack-badges 8/4, body-row-cells 1/1, end-window 1/1, item-target-pick 1/2, program-editor 2/2, run-header 1/1, run-screen 1/1, send-card 1/1, waiting-lines 6/1, world-area 1/1; tests/sim: strong-back (new) 269/0, actions 1/0, data 1/1, deeper-branches 1/0, discovery 1/0, former-names 1/0, fox 1/0, item-at-least 2/0, rule-faults-reference 1/1, skills 4/1, spells-data 2/1, tiers 1/0, traits 7/7, tree-entry 1/0, trip 2/2; tests/view: character-screen 2/1, character-skills 19/0, end-window 2/1, item-badges 1/0, knowledge-lines 8/1, knowledge-trees 22/2, run-header 2/1, send-card 2/1.

Changed tests, by kind: fixtures of hand-made characters gained `skills: {}` (the height is now read from skills); lists and counts of branches, thresholds and inflecting units gained the new branch; `decision: D-64` quotations follow the new sentences. No invariant test changed.

## Saved game version (D-206)

Not raised; stays 44 (46 not used). The shape is unchanged (`ranks` is a partial record by branch id), an older document loads as it is, points are derived from practice at each read, and nothing new would fail to come to an older save. Precedent: 7a0608a7f added a branch and did not raise it. Residual risk: a tab opened before the deployment refuses, as of the wrong shape, a save that holds a rank of `strongBack`; D-206 covers that path (the server keeps the previous save). If the orchestrator or the human reads D-206 the other way, the number is 46.

## Trust boundary / irreversible operation

No file of a trust boundary changed (`saved-game.ts`, `carried-*.ts` untouched). No irreversible operation.

## Foundation entries

**D-64 — the cycle's** (a projected change of the definition, the part the code makes true; its *Verification* was TODO there and the pair of examples is mine).
- EN: The backpack's height is the carrying capacity plus the item on „Plecy”; a new character's capacity is 15 pieces and each rank of „Mocne plecy” adds 1, up to 23, the last ranks taking clearly more practice.
- PL: Wysokość plecaka to udźwig postaci plus rzecz na „Plecach”; nowa postać ma 15 sztuk, każdy stopień „Mocnych pleców” dodaje 1, do 23, a ostatnie stopnie wymagają wyraźnie więcej wprawy.
- Added pair, word for word:
  - complies: a character wearing the item of „Plecy” gathering until its backpack holds its carrying capacity and the pieces that item adds; thresholds and prices under which the eighth rank of „Mocne plecy” takes many times the practice of the first
  - violates: a gathering stopped at the carrying capacity while the item is worn; thresholds and prices under which the eighth rank takes about as much practice as the first
- *Rationale* and *Rejected* follow the definition without the carcass, with „pieces” for „places”; one sentence reworded so it states no change in progress („a scope the human's choice has changed”). *Relations* stays `none` (the definition had TODO).

**D-379 — row 1.** EN: „Mocne plecy” gives 1 more piece of carrying capacity a rank, at prices 1,1,1,1,1,2,2,3. PL: „Mocne plecy” dają +1 miejsce za stopień, w cenach 1,1,1,1,1,2,2,3. *Rationale* gained one sentence (the numbers are not the old game's), *Rejected* the ways of questions 1 and 2.

**D-495 — row 2.** EN: the gathering tree gives a level and a point also at 1350, 1800, 2350, 3000, 3900, 5000, 6300 and 7800. PL: drzewo zbierania daje poziom i punkt także przy tych ośmiu progach. *Rationale* one sentence, *Rejected* the way of question 2.

**D-496 — row 3.** EN: „Mocne plecy” stands at level 5. PL: „Mocne plecy” są od poziomu 5. *Rejected*: „what was weighed is unknown” for this tier (the row's source keeps no way about the tier).

**D-200 — no mark.** Only *Verification*: the part on a rank bought at a waiting character is now held by a test, so it left the unchecked part together with its two examples.

**D-492 — no mark.** Only *Verification*, now `none`: its one unchecked part, a rank taken back at a waiting character, is held by the new test's `decision:` line, so the part and its two examples went.

D-1280–D-1289: none used.

## Checks

| Command | Exit | Note |
|---|---|---|
| `git -C .the-way rev-parse HEAD` vs gitlink | 0 | equal |
| `npm run typecheck` | non-zero, then 0 | failed while call sites were being completed |
| `node --test ... strong-back former-names skills import-cycles character-skills` | non-zero, then 0 | first run: 2 of 81 failed by mistakes in my new test |
| mutation: branch bonus removed from `backpackCap`, `strong-back.test.mjs` | non-zero | 4 of 8 failed as meant |
| mutation: `character.skills` for the restart holder, same file | non-zero | 1 of 8 failed, after the restart case was strengthened (its first form passed under the mutation) |
| `node --test --test-concurrency=2` on the 481 test files of the changed code | 1 | 27 of 6968 failed: fixtures without skills, lists of branches; fixed |
| 33 further files naming the tree or the backpack | non-zero, then 0 | 2 of 362 failed (list of branches); fixed |
| 514 files (the two sets and strong-back) | 1 | the run ended with no summary after 318 log lines, no failure printed; cause unknown |
| the same command again | 0 | 7397 of 7397 passed; took roughly 10 to 20 minutes, exact time not kept, `--test-concurrency=2` |
| `npx eslint <changed>` | 1, then 0 | two unused imports |
| `npx prettier --check` (changed files, `src`) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | non-zero, then 0 | 4 errors (quotations of tests), fixed; 0 errors on the commit |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B -m unittest discover -s tests/quality -t .` | 1 | wrong invocation of mine, ImportError, no test ran |
| `python -B .the-way/gate/run_tests.py tests/quality` (heavy queue) | 0 | 128 tests, OK, 337 s |

After the second commit: foundation check 0 errors, `strong-back.test.mjs` 9 of 9, Prettier clean.

The tests in `tests/sim/strong-back.test.mjs` were written after the code; the two mutations stand in place of a test-first failing run. The last case of that file („Rozłup”/„Przekuj”) was added after the mutations and ran green alone and in the 7397 run.

**Not run:** the full `npm test` (browser tests, Python tests of the invariants and the node files outside the two sets), by the handoff: CI runs it on the request.

## Own-work check

Requirement judged most likely unmet: the new height read by *all* readers (task point 4), above all extraction and things recovered at the furnace, which no case of mine covered. Added the case „Rozłup” and „Przekuj” count their room up to the raised height; it passed.

## Walk

The change alters what a user sees. Checked on Windows 11, headless Chrome through Playwright CLI 0.1.22, local start `https://127.0.0.1:49202`, 1280×720 and 360×740 with touch, with composed states (two characters, gathering practice 7800).

| Case | By what | Verdict |
|---|---|---|
| Existing practice above the new thresholds gives points at load | Postać | passed: 15 points |
| Tile reads the description and 15→16, 17→18, 23 with its declension, 8 dots, „Kup” off when full | Postać | passed; 3 points left after 8 ranks |
| Purchase and take-back change a waiting character's set at once | Siedziba, card of Ola | passed: 2 z 15 → 17 → 16 |
| Send card reads the raised height | page of Las | passed: „Brakuje do kompletu: jagoda 15” at height 17 with 2 in the chest |
| Map run counts the raised height | map run | passed: 17/17 |
| Rank bought in a pause does not act in the run going on | tile, then „Wróć do przejścia” | passed: tile 18, run 17/17 |
| „Restart” keeps the replaced run's height | map run | passed: 8/17 |
| The next run takes the new height | send after „Zakończ” | passed: 0/18 |
| Wiedza gives 8 steps 15→23 and prices | Wiedza, both layouts | passed |
| Phone layout: nothing over frames, no side scroll, touch areas | phone-measure.js on Wiedza and Postać | passed (the tabs bar of Wiedza may scroll) |
| Side observation | — | at 360 px the eight prices of „Mocne plecy” in Wiedza take the right column, so its name line and description wrap into about half the width; readable, nothing overflows; left as it is (existing layout, D-416) |

**Not walked:** the condition „Wolne miejsca w plecaku”, extraction, the furnace, loot and program judging (held by tests); the tile below level 5 (the shared greyed tier); a map that suppresses gathering (the data hold none; held by a test). The console's one error was the ordinary 401 of the account request before sign-in; it is saved in `.runs/checks/udzwig-console.txt`.

**Screenshots** (public repository of screenshots, only the made-up account; all four looked at):
- https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/postac-1280.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/postac-360.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/wiedza-1280.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/ee7af55137fa2585ac1f2723c70d86c64817e055/loop2/udzwig/wiedza-360.png?raw=true

## Reaches beyond the dispatch

- `guidelines/coding-balance-instrument.md` — because `balance/engine.mjs` changed (named conditionally).
- `.claude/skills/loop2-play/SKILL.md`, its `compose-state.mjs`, `ui_check.md`, `walkthrough.md` — for the walk.
- D-416 (start) — to judge the steps on Wiedza at 360 px.
- D-200 and D-492 — their *Verification*, which the new test made stale.
- The definition, lines 160–180 (the handoff names 164–177).

## Working copies

`.runs/author/` (edit scripts, compose script and state, test lists and logs, temporary copies of two files for the mutations), `.runs/screenshots/` (clone for the push) and `.playwright-cli/` in the worktree: all removed. Kept: `.runs/checks/udzwig-console.txt` (the skill keeps it to the end of the cycle) and `.runs/local-start/` (the product's own). The local start and the browser are closed.

## Other places that state what changed

Searched all tracked files outside `.the-way` for: carrying capacity, 15 pieces/places/miejsc, piętnaście, Udźwig, height/cap of the backpack, seven/7 thresholds, „no branch raises”, „Zbieranie małych przedmiotów” with tree/branch/threshold, and the lists of branch ids.
- Changed: D-64, D-379, D-495, D-496, D-200 and D-492 (*Verification*), the tests' lists and quotations, comments of `character.ts` and `teamAndHolderAtRestart`.
- Left, still true: D-376 („which what the character wears on the back raises” — true, though the branch raises the cap too; the task says D-376 stays); D-192 („traits holding carrying capacity alone”); comments of `loot.ts`, `trip.ts`, `data/items.ts`.
- No hit in `guidelines/`, `.claude/`, the part map or the glossary.

No code was taken over.

## Unread material

none

## Searches not found or unclear

none

## Choices (way rejected; cost if wrong)

1. The map id is a required parameter of `backpackCap` (rejected: callers strip suppressed skills themselves — a forgotten caller would be silent). Cost: a wide diff.
2. Helpers moved to `sim/skills.ts` (rejected: a parameter carrying the already reduced skills). Cost: a few import lines.
3. `SAVED_GAME_VERSION` not raised — see above.
4. The branch stands before „Zwinne palce” in the data, so a tree stands by tier as the others do (rejected: last).
5. The fixtures got skills (rejected: `backpackCap` tolerating a character with no skills, which the type rules out).
6. D-64 marked `the cycle's` and its pair rewritten (rejected: no pair — the parts no test holds would have none).

## Problems observed

- One run of the 514 test files ended with exit 1 and no summary; the same command then passed. Cause unknown.
- A `rm` with a wildcard after `cd` and the first git commands were stopped by the hooks of this computer and were repeated in a permitted form.
