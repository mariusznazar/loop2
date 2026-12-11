# Executor report: slice 3, the six other new branches outside combat

**Status:** done with concerns (the concerns are listed at the end of this report).

**Commits** (branch `task/specjalizacja-w-drzewach`, on top of `42c51cdf`):

- `58b3ba62` feat: add six branches of the deeper trees outside combat, with the kind of effect nourishment
- `4addb7e3` test: check the floor of one minute under „Czujny krok”

**Worktree:** clean after the commits. Working copies: see the last section.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/skills.ts` | 60 | 0 |
| `src/browser/sim/run.ts` | 5 | 2 |
| `tests/sim/deeper-branches.test.mjs` (new, and the floor test of `4addb7e3`) | 286 | 0 |
| `tests/sim/spells-data.test.mjs` | 16 | 0 |
| `tests/sim/tiers.test.mjs` | 18 | 11 |
| `tests/view/character-screen.test.mjs` | 2 | 2 |
| `tests/view/knowledge-lines.test.mjs` | 4 | 2 |
| `tests/view/knowledge-screen.test.mjs` | 17 | 4 |
| `tests/view/spell-trees.test.mjs` | 23 | 2 |

Total of `58b3ba62` plus `4addb7e3`: 431 added, 25 removed (the numbers include the prettier fix).

## What the slice does

- Data (`skills.ts`): six branches, each after the last branch of its tree (the order of the data is the tier order):
  - `waryStep` „Czujny krok”: exploration, tier 7, price 1, `duration` of `explore` by 4.
  - `nimbleFingers` „Zwinne palce”: gathering, tier 6, prices 1, 1, `duration` of `gather` by 2.
  - `quickFeeding` „Szybkie dorzucanie”: campfire, tier 6, prices 1, 1, `duration` of `feedCampfire` by 2.
  - `nourishingMeal` „Pożywny posiłek”: eating, tier 4, prices 2, 2, new effect `nourishment` (`eat`, 5 per rank), preview unit „% sytości więcej”.
  - `enduringWrap` „Trwała otulina”: wrap spell, tier 6, price 2, `wrapMinutes` by 30.
  - `quickRenew` „Szybka odnowa”: renew spell, tier 5, prices 2, 3, `duration` of `renew` by 3.
- New kind of effect `nourishment` in `BranchEffect`; `run.ts` (the `eat` landing) adds `skillBonus(skills, "nourishment", "eat")` to the food's satiety before `eatenBody`, which keeps the cap at the starting satiety. The doc comment of `landUse` now mentions it.
- No change to `castWrap`/`wrapMost`: „Trwała otulina” adds nothing under „Druga skóra” because the existing code already takes the blows and ignores the minutes then (tested).
- Tests: `tests/sim/tiers.test.mjs` gains the six branches in its table of tiers, and its broken quotations are mended (below). The list-type tests in the four view files and `spells-data.test.mjs` follow the new branches and counts.

## Checks (command and exit code)

Red first (the test written before the data):

- `npm test -- tests/sim/deeper-branches.test.mjs` before the data change: exit 1, 9 of 9 tests failed, each on an assertion for the expected reason (for example `60 !== 90` for „Trwała otulina”, `actual 10 expected 7` for „Szybka odnowa”, `0 !== 5` for „Pożywny posiłek”, and the missing branch in the order and tier tests).

Green, on the final commit (each file run on its own, since `npm test` takes one file):

- `npm test -- tests/sim/deeper-branches.test.mjs`: exit 0 (after the floor test was added: exit 0 again)
- `npm test -- tests/sim/tiers.test.mjs`: exit 0
- `npm test -- tests/sim/spells-data.test.mjs`: exit 0
- `npm test -- tests/sim/skills.test.mjs`: exit 0
- `npm test -- tests/sim/eating-time.test.mjs`: exit 0
- `npm test -- tests/sim/otulina.test.mjs`: exit 0
- `npm test -- tests/sim/sense-renew.test.mjs`: exit 0
- `npm test -- tests/sim/cheaper-spells.test.mjs`: exit 0 (not in the plan's list; a sibling of the same data)
- `npm test -- tests/sim/saved-game-spells-cast.test.mjs`: exit 0 (not in the plan's list)
- `npm test -- tests/sim/tending.test.mjs`: exit 0 (not in the plan's list)
- `npm test -- tests/view/spell-trees.test.mjs`: exit 0
- `npm test -- tests/view/knowledge-lines.test.mjs`: exit 0
- `npm test -- tests/view/knowledge-screen.test.mjs`: exit 0
- `npm test -- tests/view/character-screen.test.mjs`: exit 0
- `npm test -- tests/view/character-skills.test.mjs`: exit 0 (not in the plan's list; it reads the branches too)
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0
- `node_modules/.bin/prettier --check` on the nine changed files: exit 0 (two files needed `--write` first, then were checked again)

Foundation check, run after staging the files (it reads only tracked files):

- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 13 errors, all on the base too. Before the slice the base had 21 errors; the 8 in `tests/sim/tiers.test.mjs` are mended, and none of the new quotations fails. The 13 that remain, none of them in my Change except as noted:
  - `tests/sim/gear-acts.test.mjs:61` and `:163`, `tests/sim/gear-pieces.test.mjs:134`, `tests/sim/gear-state.test.mjs:137`, six lines of `tests/view/judging-cache-gear.test.mjs` (127, 153, 172, 195, 215, 357): quotations of D-463 that stand in no binding sentence. Not mine.
  - `tests/view/character-screen.test.mjs:415` (D-287) and `tests/view/maps-screen.test.mjs:1446` (D-287): not mine to mend under the handoff; `character-screen.test.mjs` is in my Change, so the orchestrator may want this one.
  - `tests/view/knowledge-screen.test.mjs:405` (D-416): the same line as on the base (it was line 392 before my insertions), in a file of my Change; not mended, same reason.

Not run:

- The full gate `npm test` with no file: held back by the orchestrator's rule.
- `python -B .the-way/instruction-files/check_instructions.py`: not run (not part of this slice's checks).
- The full `progression` measurement that `AGENTS.md` requires before the merge for a change of the prices of the branches (D-379). This slice changes those prices; the orchestrator should schedule it with the merge.

## Own-work check (section 3)

- Requirement that my work most likely misses: the exact tier, prices, amounts and previews of the six branches (D-379, D-496), and the order of each tree's branches.
- Check: the table test in `deeper-branches.test.mjs` (every field of each branch) and the order test; plus the walk below. Result: all pass; the walk shows the same numbers on the screens.

## Walk in the running game (section "walkthrough", done)

The change alters what a user sees, so the walk was made. Start: `npm run local` (game at `https://127.0.0.1:63008`, the start's own database), browser Chromium via `playwright-cli` 0.1.22. A state was composed by `reports/executor-3-walk-state.mjs` (a copy of the script that built it; it makes one character, „Agent”, with the practice that reaches each tier, all trees in the Understanding, and one rank of four new branches bought), and sent by the ordinary `PUT /api/saved-game` (answer `200 {"revision":1}`).

| Case | By what | Verdict |
|---|---|---|
| Postać: the six new branches stand in their trees, in tree order, with their tier-level prices and the line „teraz → po kupnie” | the text of `.character-screen-branch` read by `eval` | pass. „Czujny krok 1/1 · teraz 4 min skrócenia”; „Zwinne palce 1/2 · teraz 8 min → po kupnie 6 min · cena 1”; „Szybkie dorzucanie 1/2 · teraz 3 min → po kupnie 1 min · cena 1”; „Pożywny posiłek 1/2 · teraz 5 % sytości więcej → po kupnie 10 % sytości więcej · cena 2”; „Trwała otulina 0/1 · teraz 0 min dłużej → po kupnie 30 min dłużej · cena 2”; „Szybka odnowa 0/2 · teraz 10 min → po kupnie 7 min · cena 2” |
| Postać: buy „Trwała otulina” (level 6, 5 points) with its „Kup” button | click by `eval`, then the line read again | pass: the line became „Trwała otulina 1/1 · teraz 30 min dłużej”, with the Kup button enabled before the click |
| Wiedza: the steps of the new branches | the `.knowledge-branch` texts after opening the trees | pass. „Czujny krok”: „bez gałęzi 0 min skrócenia”, „I 4 min skrócenia · 1 pkt”; „Zwinne palce”: „bez gałęzi 10 min”, „I 8 min”, „II 6 min”, prices 1, 1; „Pożywny posiłek”: „bez gałęzi 0 % sytości więcej”, „I 5 %”, „II 10 %”, prices 2, 2; „Trwała otulina”: „0 min dłużej”, „I 30 min dłużej · 2 pkt”; „Szybka odnowa”: „10 min”, „I 7 min · 2 pkt”, „II 4 min · 3 pkt”. Tree counts: Eksploracja 4, Zbieranie 4, Otulina 4, Odnowa 2 |
| Wiedza: a screenshot of the top of the list | `playwright-cli screenshot`, looked at | pass by eye: no clipped text, the lines sit in their columns. This is a look, not a measurement. The screenshot was not published (see concerns) and was deleted |
| Console during the session | `playwright-cli console debug` | no `uncaught` or `saved-game-load` line; the captured list held no message |
| Refusal of a purchase below the tier, on the screen (the Kup button disabled) | not walked | unchecked. The composed state had no branch whose tier was above the level with points to spare. Covered by `tests/sim/tiers.test.mjs` (the purchase refuses below the tier) |
| „Pożywny posiłek” raising the satiety of an eaten berry in a map run | not walked in the browser | unchecked in the running game. Covered by `deeper-branches.test.mjs`: two ranks give 10 satiety more than none, and a full character gains no more than the starting satiety |
| The shortened minutes of the new branches in a running map (explore, gather, feed, renew) | not walked in the browser | unchecked in the running game. Covered by the `actionMinutes` tests in `deeper-branches.test.mjs` |
| „Trwała otulina” under „Druga skóra” gives nothing | not walked | unchecked in the running game. Covered by the `castWrap` test in `deeper-branches.test.mjs` |

**What I did not check:** the phone layout (not in this slice's cases); the „Cofnij” button, which is absent from the screen as the plan puts it in a later slice; a run of the map that eats or fights with the new branches, because building it would have needed time the slice did not have.

**Side observation:** the „Wytwarzanie ogniska” tree was not opened on Wiedza in the walk; it was read on Postać, where „Szybkie dorzucanie” stands as expected. Nothing wrong seen.

**Requirements left to a later slice:** the „Cofnij” button and the take-back rules (D-200), per the plan's section 4 and later slices.

## Choices made

- The preview unit of „Pożywny posiłek” is „% sytości więcej”, so that the preview reads „0 → 5 % sytości więcej” as the plan asks. Rejected: unit „%” alone, which would drop the word „sytości”. Cost if wrong: a one-line change of data and the spells-data test.
- The effect `nourishment` names its actions (`eat`), like `spellEnergy`, so it reaches only „Zjedz”. Rejected: no actions list, which would reach every action. Cost if wrong: a future action that eats would need the name added.
- The six branches come after the last branch of their tree in the data, so the order of the data is the tier order, as D-496 and the plan give.
- The quotations in `tests/sim/tiers.test.mjs` now quote words that begin a sentence of D-494, D-495 or D-496, as the checker requires. Rejected: deleting the lines that could not be quoted; the decision line is what the check keeps.
- The tests that held the old counts (`3 gałęzie` for Eksploracja and Zbieranie, `1 gałąź` for Odnowa, the lists of branches, `6` open branches now `8`, `2` lines of steps now `3`) changed. The cause is the six new branches, which the plan's section 1 and row 8 require; these are changes the task expressly makes, not weakened assertions.
- A floor assertion was added to the „Czujny krok” test (commit `4addb7e3`), because the test name promised the floor of one minute and nothing checked it.

## Adaptations of the plan (section 4)

None. The plan's numbers matched the data and the decisions for the six branches. The quotations in `tiers.test.mjs` were mended as the handoff asked.

## Other places that state what changed

- Searched the tracked files (outside `.the-way`) for the six names and for the word `nourishment` (`git ls-files -z` with `xargs -0 rg`). Hits: `foundations/decisions.md` (the decisions, the source), `src/browser/sim/run.ts`, `src/browser/sim/data/skills.ts`, and the test files above. No other place states the list or the count of the branches.
- Searched for phrases that state the count of branches of the deeper trees („czternaście drzew”, „14 drzew”, „fourteen trees”): only `tests/view/knowledge-lines.test.mjs:41`, a generic count table of the words for numbers, not about the branches. Nothing to change.
- Named, not changed: `foundations/decisions.md`, D-379, Verification. It says that the branches of the second paragraph other than some listed ones have no test yet; the six new branches now have tests in `tests/sim/deeper-branches.test.mjs`. The entry belongs to the foundation, so I did not write it; the orchestrator decides whether the foundation step takes it.

## Unread material

- `.runs/task-cycles/specjalizacja-w-drzewach/task.md` lines 25-99: read. The plan's Read ranges were read as the handoff quotes them.
- `foundations/decisions.md`: D-379 read whole (7992-8054), D-495, D-496, D-497 and D-498 read whole (8173-8239), D-374 read only in part (7945-7952: its text; its Verification was not read), D-387 (6830-6859) not read.
- `foundations/invariants.md` action-duration-minimum (968-977) and simulation-isolation / simulation-inputs (214-235): read, but only after the change was made.
- `foundations/part_map.md` lines 35-66 (simulation): not read.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md`: read whole, after the change was made. I found no conflict with what I wrote.
- `guidelines/testing.md`: read by its headings and by the rules whose names matched my tests, not whole.
- `tests/view/character-screen.test.mjs` lines 1-60 not read; lines 722-758 read.
- `.claude/skills/loop2-play/SKILL.md`: read whole. `task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.

## Searches not found or unclear

- none

## Reaches beyond the dispatch (section 1)

- Read the guidelines and two invariants after the code change, not before. That was a gap in my process, and I say so.
- Read `task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md` (named by the method).

## Working copies

- `.runs/executor-3/` (scratch, logs, the composed state and its script): removed. The walk's state script was kept as `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-3-walk-state.mjs`, the input of the walk. The composed state JSON was removed with the directory.
- `.playwright-cli/` (browser session files, screenshot, console): removed.
- `.runs/checks/specjalizacja-slice3-console.txt`: removed (it held no message).
- The local start (`npm run local`): stopped with `npm run local:stop`. Its database under `.runs/local-start/` stays until the next start, as the skill says; it holds one made-up account, `agent@example.test`.
- No git worktree was created by me.

## Concerns for the orchestrator

1. My mistake, now undone: while I was editing `tests/view/spell-trees.test.mjs`, two of my edits went to the main checkout `tests/view/spell-trees.test.mjs` (a wrong path). I reverted that file in the main checkout with `git checkout --`; its diff held only my two inserts, and the main checkout had no other change. `git status` there is empty now. Nothing else was edited outside the worktree.
2. The screenshot of Wiedza was looked at and deleted, not published to the public screenshots repository. The procedure (D-418/D-419) would push it to a public repo; I did not do that without a request. If the human wants it in the request, that is a step for the orchestrator to ask about.
3. The full gate `npm test` was not run (held back). The progression measurement required by `AGENTS.md` for the branch prices (D-379) was not run either; it is needed before the merge.
4. Foundation errors outside this slice remain (13): see the foundation section. Two of them are in files of my Change (`character-screen.test.mjs:415`, `knowledge-screen.test.mjs:405`), and I left them because the handoff named only `tiers.test.mjs`.
5. `foundations/decisions.md` D-379 Verification is now partly stale (see "Other places").
