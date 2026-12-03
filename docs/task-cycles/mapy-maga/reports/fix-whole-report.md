# Report — fix of the findings of the review of the whole change, task mapy-maga

## Status

done with concerns

The concern is no fault of the fix: the comparison of Martwa strefa still comes out worse with the thing, so the stop of *To do* 5 (Q6), a blocked request that asks Mariusz, applies to the new results.

## For the orchestrator

1. **Martwa strefa: the thing does not do better.** With the club and the bandages (P29) 1 of 500 seeds, without them (P9) 27 of 500 (5.4 %). No number moved for it.
2. **Pustkowie: the thing does better by one seed** (P27 with Otul 1 of 500, the row without it 0). The probe: `wastelandCleanFlame` with the rank of „Czysty płomień” granted 473 of 500 (94.6 %); the comparison's practice cannot buy it.
3. **Both maps can be solved and are harder than their openers** at the new numbers: Pustkowie 0.2 % against Las 99.4 %, Martwa strefa 5.4 % against Las — jar 6.4 %. Every map already in the game keeps both, its rows identical to those of `31272157`. Las — matecznik: no program solves a seed.
4. **Smallest cut.** 196 and 29 are the smallest moves measured, as your answer binds. I searched no finer chance than 0.03 at a cooldown of 29, and no pair other than those of the screening of slice 14.
5. **The screenshots of slice 14 show the old numbers** (commit `64497fa`); the request should embed those of this fix, below.

## Commits

- `d68d784f` Pustkowie's streak 196, the wolf's cooldown 29 on Martwa strefa, the comment of Pustkowie, the seeds of the load test (I-1, M-2)
- `4a65de58` one judgement of a suppressed action; `outsideReason` without the unreachable line (M-5, M-7)
- `ba51cdf2` D-289's new sentence and its test (M-4)
- `61661d4b` guidelines and *Verification* fields, one `decision:` line in a test (M-1)
- `3f415df7` the skill of the balance instrument, both copies (M-3)

The measurements ran on the build of `ba51cdf2`; the two commits after it change documents and one comment of a test.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/maps.ts` | 6 | 6 |
| `src/browser/sim/understanding.ts` | 28 | 11 |
| `src/browser/sim/saved-game.ts` | 7 | 25 |
| `tests/sim/saved-game-suppression.test.mjs` | 17 | 9 |
| `tests/sim/suppression-reasons.test.mjs` | 15 | 0 |
| `tests/sim/suppression-effects.test.mjs` | 1 | 0 |
| `tests/view/suppressed-pick.test.mjs` | 15 | 0 |
| `foundations/decisions.md` | 104 | 100 |
| `guidelines/coding-saved-game.md` | 17 | 1 |
| `guidelines/styleguide-browser-view.md` | 4 | 2 |
| `guidelines/testing.md` | 1 | 1 |
| `.claude/skills/loop2-balance/SKILL.md` and `.agents/…` | 5 each | 5 each |

## Findings

### I-1 — fixed

`wasteland`: `solving.streak` 196, with `solvingText` „196 minut …” and `goalText` „Trzy godziny i szesnaście minut …”. `deadZone`: `cooldownMinutes` 29 at `chancePerMinute` 0.03. Shown by the full measurement and the two comparisons below.

The walk-end case of `tests/sim/saved-game-suppression.test.mjs` broke (1 of 5, `precondition`). With a streak of 196 and the test's program every completion on Pustkowie falls at minute 196, one past the grid of five minutes on which its activities end (8296 completions over map-run seeds 1500-9862, none at a walk's end). The Pustkowie case now gives the mage the bought „Wprawny krok” (`SHORT_EXPLORING`, exploring 3 minutes shorter) with seed 10; Martwa strefa takes seed 176. No assertion changed; the cause lies in the data. The other preconditions held with their seeds.

### M-1 — fixed

- `guidelines/coding-saved-game.md`: `characterFirst` true only with „Rozbłysk” in a skill the map does not suppress; a new paragraph on what the load refuses on a suppressing map.
- `guidelines/testing.md`, the row of `saved-game.ts`: the cases of `saved-game-suppression.test.mjs` and the walk-end rule.
- `guidelines/styleguide-browser-view.md`, „Odbiera”: the lines „gasi: {umiejętność}” in `warning`.
- *Verification* of D-120, D-289, D-308, D-310, D-327, D-468, D-477: see *Foundation entries*.
- `tests/sim/suppression-effects.test.mjs`: the case of the ranks that stand after the map run got the `decision:` line of D-120 it holds.

### M-2 — fixed

The comment of Pustkowie says its numbers are the predecessor's but two: no stone, which lies on Zbocze alone, and the shorter streak.

### M-3 — fixed

Both copies: the naming of the thing stands „Where the task of a wall asks for it”, as an exception for those tables alone. `test_loop2_balance_skill.py` exit 0; `git diff --no-index` of the copies exit 0.

### M-4 — fixed

D-289 got one sentence giving the order the code has, and `tests/view/suppressed-pick.test.mjs` a case that holds it („Wyczuj” with no resource known against „Otul”). With the two checks of `actionPick` swapped the case fails (`wygaszone na tej mapie` for `nie znasz jeszcze celu`); restored, 5 of 5 pass.

One part of the finding does not hold: „Zapal — patyk” never reaches „nie znasz jeszcze celu”. `lightItem` has no item target in the data (`src/browser/sim/data/actions.ts`), so `actionPick` asks it for none; my first form of the case expected it and failed on the unchanged code with `wygaszone na tej mapie`. The order is reachable for „Wyczuj” alone among the spells.

### M-5 — fixed

`outsideReason` asks the branch and the suppression inside `if (ruleInRepertoire(known, rule))` and ends in one return of „jeszcze nieodkryte”, which the tests reach. Behaviour unchanged: `suppression-reasons` 10 of 10. I ran no StrykerJS (the reviewer's).

### M-6 — contested, nothing changed

The file stands below the threshold: `tests/quality/test_function_and_file_size.py` exit 0 on the fix. The rule of size asks for a move only before a change adds to a file over a threshold, and this fix adds nothing to `program-editor.ts`. A move now would be a refactor of the rule panel that no requirement of the task asks for and that grows the fix beyond its findings. It goes to the request's list for the next change of the rule panel.

### M-7 — fixed

`suppressedPair` moved from the load into `understanding.ts`; `outsideReason` judges the rule's pair by it, and `suppressedActionOn(kind, map)` is true only where every pair of the kind is suppressed. The load calls the same function. On today's data nothing changes. New case in `suppression-reasons` (a second grower of „Iskra” laid in the test): failing before the change (`true`, expected `false`, exit 1), passing after. `saved-game.ts` is a trust boundary: its change is the move of the function, with the five saved-game test files passing.

## Foundation entries

Written by `elements/decisions/skill/SKILL.md`; each is `the cycle's`.

| Entry | Meaning in English | Znaczenie po polsku |
|---|---|---|
| D-289, new binding sentence | A suppressed action that has no target to point at reads „nie znasz jeszcze celu”, not „wygaszone na tej mapie”. | Wygaszona czynność, która nie ma na co wskazać, ma powód „nie znasz jeszcze celu”, a nie „wygaszone na tej mapie”. |
| D-120, *Verification* | Tests now hold the whole of the sentence on suppression, so its pair of examples is gone. | Zdanie o wygaszaniu trzymają w całości testy, więc para przykładów znika. |
| D-289, *Verification* | The pick on a suppressing map is held by tests; its pair is gone. | Wybór w panelu na mapie wygaszającej trzymają testy; para znika. |
| D-308, *Verification* | The reason of a suppressed rule is held; the pair keeps the colours and the signs after a completion. | Powód wygaszonej reguły trzyma test; para zostaje dla kolorów i znaków po ukończeniu. |
| D-310, *Verification* | The reason „wygaszone na tej mapie” and the order of the three reasons are held; the pair keeps combat and the backpack. | Powód i kolejność trzech powodów trzymają testy; para zostaje dla walki i plecaka. |
| D-327, *Verification* | The lines „gasi:” are held; the pair keeps colours and layout. | Wiersze „gasi:” trzyma test; para zostaje dla kolorów i układu. |
| D-468, *Verification* | The named holders and the fed candidate are held; the pair is gone. | Programy z rzeczą i kandydata dokarmianego trzymają testy; para znika. |
| D-477, *Verification* | It gains a `tests:` clause; the pair keeps one part no test holds, that a supplier is never fed. | Dostaje klauzulę `tests:`; para zostaje dla jednej części, której żaden test nie trzyma: dostawca nie jest dokarmiany. |

The pair added to D-477, word for word, after „For the runs of a supplier, an agent compares a change with the part no test holds:”

- complies: a supplier whose own stock came from a fed attempt filling the chest by runs of its map alone
- violates: the runs of a supplier fed in their turn by runs of its own supplier

No other binding sentence changed. The *Verification* blocks I edited are re-wrapped whole.

## The measurements on the new numbers

Build of `ba51cdf2`, seeds 1-500. Main measurement in three runs split by `--maps`, assembled as in slice 14; outputs `fix-whole-progression.md`, `fix-whole-cmp-wasteland.md`, `fix-whole-cmp-deadzone.md`, records `fix-whole-runs.txt`.

### The comparisons, with the thing each row holds or lacks

| Map | Program | The thing | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | P1 | without Otul | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | with Otul | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Martwa strefa | P9 | without the club and the bandages | 5.4 % | 540 | combat 462, hunger 11 | 0 |
| Martwa strefa | P29 | with the club and the bandages | 0.2 % | 540 | hunger 124, combat 375 | 0 |
| Las — jar | P10 | without the club | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P26 | with the club | 7 % | 586 | combat 362, cold 103 | 0 |

- Pustkowie: first row the best program other than P27; stock from Skraj lasu, Las, Las — głębiej: P1 no manual run, P27 no manual run. P1 stands there as the first of the programs that all solve nothing.
- Martwa strefa: first row the best program other than P29, P26 and P24; stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — jar, Las — głębiej II, Pustkowie, Zbocze: P9 4 manual runs, P29 12 manual runs on Zbocze fed by manual runs of Skraj lasu.
- Las — jar: **not run again**, the rows are those of `31272157`. The change cannot move them: Martwa strefa is no candidate of the jar's comparison; Pustkowie is one, but it lays berries alone, so no attempt on it completes either row's list, and it has no fed attempt since its best program (still P27, the main measurement) takes nothing. The jar's own rows in the new main measurement are identical.
- Club and stone (`fix-whole-club.txt`): Martwa strefa P29 carries two stones and makes the club in 72 of 500 map runs, its one solved run ends without it; Las — jar P26 in 18 of 500, 6 of its 35 solved runs ending with it.

### The probe of `wastelandCleanFlame`

`fix-whole-probe-output.txt`; input and command `executor-14-probe.mjs`, unchanged.

| Variant | Solved | Median minutes of solved runs | Deaths |
|---|---|---|---|
| without the branch | 0 % | — | cold 500 |
| the branch asked of `buyBranch` from the comparison's practice | 0 % (not bought: 2 points, price 3) | — | cold 500 |
| the rank granted | 94.6 % (473) | 277 | cold 27 |

The key from label to program is that of `executor-14-report.md`; P9 is forestDeepDecent.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 1, then 0 | the new case before and after the change of M-5 and M-7; 10 of 10 |
| `npm test -- tests/view/suppressed-pick.test.mjs` | 1, 0, 1 | first form of the new case expecting „Zapal — patyk” failed (M-4); corrected form passes; with the order swapped it fails; restored |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 1, then 0 | after the new numbers, the walk-end case; then 5 of 5. On the reviewed head `31272157` the file passes (the review's run), and on the slice's base `44d1c60f` too (slice 14) |
| `npm test -- <file>` for `tests/sim/saved-game`, `saved-game-pieces`, `saved-game-spells`, `saved-game-spells-cast`, `saved-game-suppression`, `suppression`, `suppression-effects`, `suppression-reasons`, `dead-zone-program`, `data`, `discovery`, `map-card`; `tests/view/suppressed-pick`, `map-lines`, `maps-screen`, `map-catalog`, `catalog-lines`; `tests/balance/agreement`, `check-map`, `cli`; `tests/invariants/test_cross_part_imports.py`, `test_content_identifiers.py`, `test_map_run_tiles.py`; `tests/quality/test_function_and_file_size.py`, `test_mutation_test_selection.py` | 0 each | on the code of `ba51cdf2` (`fix-whole-test-runs.txt`) |
| `npm test -- tests/sim/suppression-effects.test.mjs`, `tests/agent_workflow/test_loop2_balance_skill.py` | 0 | after the documents |
| `npx --no-install eslint` and `prettier --check` on the changed code and tests | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 | after D-289 and after the *Verification* fields; 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node balance/cli.mjs progression --maps forestEdge,forest,forestDeep,forestPack,forestRavine,deadZone` | 0 | 861 s |
| `… --maps forestDeep2,forestDeep3,forestDeep4` | 0 | 720 s |
| `… --maps slope,forestLair,wasteland` | 0 | 1169 s |
| `… --maps wasteland --thing-program forestSettledWrap` | 0 | 733 s |
| `… --maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestBandages` | 0 | 1402 s, with priority AboveNormal on the performance cores, four runs side by side |
| `node scripts/build.mjs && node .runs/executor-14/probe.mjs` | 0 | |

Not run: the full `npm test` (the session's rule); StrykerJS (the reviewer's); the comparison of Las — jar (above).

## Own-work check

- Requirement most likely unmet: after the numbers moved to the smaller cut, both new maps still read "can be solved" and "harder than the opener" in the full measurement, which the screening had shown only with chosen programs (and 197-199 only with one).
- Check: the full mode `progression` on the build of the fix, and a diff of its tables against those of `31272157`.
- Showed: both maps yes/yes; only Pustkowie's P27 row (median 365 -> 366) and rows of Martwa strefa differ; the second table differs in Martwa strefa's row alone.

## Screens

The fix reports no walk. Since it changes what two cards show, I checked them in the running game (`npm run local`, Chromium through Playwright CLI 0.1.22, Windows 11, a made-up account and a composed state): Pustkowie „passa 196 min”, „196 minut …”, „Trzy godziny i szesnaście minut …”; Martwa strefa „29 min spokoju … średnio co ≈ 62 min” (29 + 1/0.03 = 62.3) and the six lines „gasi:”. At 360 px with touch: no side scroll, nothing wider than its box or outside the window; no `uncaught` line in the console. Screenshots (D-418, D-419):

![Karta Pustkowia, 1280 px](https://github.com/mariusznazar/screenshots/blob/a94fd46083c635865b84f054e3248b295aa6b15c/loop2/mapy-maga/karta-pustkowie-passa-196-1280.png?raw=true)
![Karta Pustkowia, telefon](https://github.com/mariusznazar/screenshots/blob/a94fd46083c635865b84f054e3248b295aa6b15c/loop2/mapy-maga/karta-pustkowie-passa-196-360.png?raw=true)
![Karta Martwej strefy, 1280 px](https://github.com/mariusznazar/screenshots/blob/a94fd46083c635865b84f054e3248b295aa6b15c/loop2/mapy-maga/karta-martwa-strefa-napasci-29-1280.png?raw=true)
![Karta Martwej strefy, telefon](https://github.com/mariusznazar/screenshots/blob/a94fd46083c635865b84f054e3248b295aa6b15c/loop2/mapy-maga/karta-martwa-strefa-napasci-29-360.png?raw=true)

## Reaches beyond the dispatch

- `.the-way`: `task-cycle/change/fix.md`, `ui_check.md`; `task-cycle/skill/foundation_step.md`; `elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`), `elements/decisions/template.md`, `examples.md`, WAY-03; `elements/common/way_of_working.md`, `rules.md`: to write the entries.
- `task.md`, *To do* 1-3 and 5-9: the reason Pustkowie lays no stone.
- `src/browser/sim/skills.ts`, `action-targets.ts`, `data/actions.ts`, `data/skills.ts`, `view/item-target-pick.ts`, parts of `view/program-editor.ts`, `tests/sim/program-fixture.mjs`, the tests that carry `decision:` lines of the seven entries: M-1, M-4, M-7 and the seeds.
- `.claude/skills/loop2-play/SKILL.md`: the screen check.
- A search of `foundations/` for „nie znasz jeszcze celu” and D-289: only D-289 and the relation of D-310.

## Working copies

- `.runs/executor-14/` (scripts, outputs, logs, a copy of `program-editor.ts` and of the decision log, the clone of the screenshot repository): removed.
- `.playwright-cli/` (composed state, scripts, screenshots): removed. The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` stays until the next start.
- No worktree was made. Kept beside this report: `fix-whole-progression.md`, `-cmp-wasteland.md`, `-cmp-deadzone.md`, `-probe-output.txt`, `-club.txt`, `-runs.txt`, `-test-runs.txt`.

## Unread material

- `spec.md`: not read again for this fix; of it I have Decisions 2 and 4, copied in the handoff of slice 14.
- D-289, D-308, D-310: read in their binding sentences and *Verification*; their *Rationale* and *Rejected* in part or not. D-120, D-327, D-468, D-477 read whole.
- The glossary entries of the terms used and the index of `decision_index.py`: not read or run; the findings name the entries.

## Searches not found or unclear

- M-4 names „Zapal — patyk” as reachable for the order; the data give it no item target (see M-4).
- Nothing else.

## The two tables of the mode `progression`, every map, labels only

Put together from the three runs at `ba51cdf2`.

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P1 | 0 % | — | cold 497, hunger 3 | 0 |
| Skraj lasu | P2 | 16.8 % | 840 | hunger 415, cold 1 | 0 |
| Skraj lasu | P3 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P5 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P6 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P7 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P8 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P9 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P10 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P11 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P12 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P13 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P14 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P15 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P16 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P17 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P18 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P19 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P20 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P21 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P22 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P23 | 97.4 % | 733 | cold 13 | 0 |
| Skraj lasu | P24 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P25 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P26 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P27 | 100 % | 480 | none | 0 |
| Skraj lasu | P28 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P29 | 0 % | — | cold 500 | 0 |
| Las | P1 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P2 | 7.4 % | 850 | hunger 313, cold 150 | 0 |
| Las | P3 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P4 | 71.8 % | 754 | cold 141 | 0 |
| Las | P5 | 62.4 % | 775 | cold 188 | 0 |
| Las | P6 | 93.8 % | 480 | cold 31 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las | P8 | 50.4 % | 923 | cold 75, hunger 171 | 2 |
| Las | P9 | 92.2 % | 480 | cold 39 | 0 |
| Las | P10 | 99.4 % | 480 | cold 3 | 0 |
| Las | P11 | 62.4 % | 775 | cold 188 | 0 |
| Las | P12 | 0 % | — | cold 500 | 0 |
| Las | P13 | 0 % | — | cold 498, hunger 2 | 0 |
| Las | P14 | 0 % | — | hunger 350, cold 150 | 0 |
| Las | P15 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P16 | 0 % | — | cold 500 | 0 |
| Las | P17 | 93.8 % | 480 | cold 31 | 0 |
| Las | P18 | 93.8 % | 480 | cold 31 | 0 |
| Las | P19 | 64.8 % | 633 | cold 176 | 0 |
| Las | P20 | 93.8 % | 480 | cold 31 | 0 |
| Las | P21 | 0 % | — | cold 500 | 0 |
| Las | P22 | 0 % | — | cold 500 | 0 |
| Las | P23 | 94 % | 480 | cold 30 | 0 |
| Las | P24 | 99.4 % | 480 | cold 3 | 0 |
| Las | P25 | 95.8 % | 480 | cold 13, hunger 8 | 0 |
| Las | P26 | 98.6 % | 586 | cold 7 | 0 |
| Las | P27 | 99.4 % | 480 | cold 3 | 0 |
| Las | P28 | 99.4 % | 480 | cold 3 | 0 |
| Las | P29 | 0 % | — | cold 500 | 0 |
| Las — głębiej | P1 | 0 % | — | combat 407, cold 93 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 288, cold 77, hunger 135 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 384, cold 41, hunger 75 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 397, cold 103 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 385, cold 115 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P8 | 2 % | 865 | cold 137, combat 241, hunger 112 | 0 |
| Las — głębiej | P9 | 35 % | 586 | cold 191, combat 134 | 0 |
| Las — głębiej | P10 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P11 | 1 % | 852 | cold 345, combat 150 | 0 |
| Las — głębiej | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P13 | 0 % | — | cold 386, combat 114 | 0 |
| Las — głębiej | P14 | 0 % | — | combat 252, cold 113, hunger 135 | 0 |
| Las — głębiej | P15 | 0 % | — | combat 395, cold 59, hunger 46 | 0 |
| Las — głębiej | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P17 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P18 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P19 | 0 % | — | combat 391, cold 109 | 0 |
| Las — głębiej | P20 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P21 | 0 % | — | cold 393, combat 107 | 0 |
| Las — głębiej | P22 | 0 % | — | combat 374, cold 126 | 0 |
| Las — głębiej | P23 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej | P24 | 91.6 % | 654 | combat 24, cold 18 | 0 |
| Las — głębiej | P25 | 28 % | 1382 | cold 129, hunger 93, combat 138 | 0 |
| Las — głębiej | P26 | 76.8 % | 667 | combat 61, cold 55 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 419, combat 81 | 0 |
| Las — wataha | P1 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P2 | 0 % | — | combat 457, cold 22, hunger 21 | 0 |
| Las — wataha | P3 | 0 % | — | combat 474, cold 11, hunger 15 | 0 |
| Las — wataha | P4 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P5 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P8 | 0 % | — | combat 225, cold 206, hunger 69 | 0 |
| Las — wataha | P9 | 30.6 % | 969 | combat 186, cold 161 | 0 |
| Las — wataha | P10 | 45.4 % | 1014 | combat 249, cold 24 | 0 |
| Las — wataha | P11 | 0 % | — | combat 174, cold 326 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 277, cold 223 | 0 |
| Las — wataha | P14 | 0 % | — | combat 452, cold 27, hunger 21 | 0 |
| Las — wataha | P15 | 0 % | — | combat 479, cold 18, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P19 | 0 % | — | combat 478, cold 22 | 0 |
| Las — wataha | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P21 | 0 % | — | combat 153, cold 347 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Las — wataha | P24 | 45.4 % | 1014 | combat 249, cold 24 | 0 |
| Las — wataha | P25 | 5.6 % | 1117 | combat 312, cold 107, hunger 53 | 0 |
| Las — wataha | P26 | 27.8 % | 1016 | combat 310, cold 51 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 47.4 % | 1014 | combat 249, cold 14 | 0 |
| Las — wataha | P29 | 0 % | — | combat 155, cold 345 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 423, cold 77 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 339, cold 58, hunger 103 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 400, cold 35, hunger 65 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 421, cold 79 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 403, cold 97 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P8 | 0.4 % | 912 | combat 207, cold 176, hunger 115 | 0 |
| Las — głębiej II | P9 | 35 % | 790 | cold 186, combat 139 | 0 |
| Las — głębiej II | P10 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P11 | 0.6 % | 884 | cold 373, combat 124 | 0 |
| Las — głębiej II | P12 | 0 % | — | combat 237, cold 263 | 0 |
| Las — głębiej II | P13 | 0 % | — | cold 406, combat 94 | 0 |
| Las — głębiej II | P14 | 0 % | — | combat 314, cold 83, hunger 103 | 0 |
| Las — głębiej II | P15 | 0 % | — | combat 422, cold 48, hunger 30 | 0 |
| Las — głębiej II | P16 | 0 % | — | combat 257, cold 243 | 0 |
| Las — głębiej II | P17 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P18 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P19 | 0 % | — | combat 414, cold 86 | 0 |
| Las — głębiej II | P20 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P21 | 0 % | — | cold 432, combat 68 | 0 |
| Las — głębiej II | P22 | 0 % | — | combat 393, cold 107 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej II | P24 | 87.8 % | 763 | combat 38, cold 23 | 0 |
| Las — głębiej II | P25 | 22 % | 1412 | cold 129, hunger 84, combat 177 | 0 |
| Las — głębiej II | P26 | 71 % | 807 | combat 89, cold 56 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 400, combat 100 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 403, cold 39, hunger 58 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 442, cold 19, hunger 39 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 459, cold 41 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 451, cold 49 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P8 | 0 % | — | cold 190, combat 228, hunger 82 | 0 |
| Las — głębiej III | P9 | 35 % | 885 | cold 176, combat 149 | 0 |
| Las — głębiej III | P10 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P11 | 0 % | — | cold 407, combat 93 | 0 |
| Las — głębiej III | P12 | 0 % | — | cold 339, combat 161 | 0 |
| Las — głębiej III | P13 | 0 % | — | combat 123, cold 377 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 389, cold 53, hunger 58 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 441, combat 59 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 453, cold 47 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 483, cold 17 | 0 |
| Las — głębiej III | P24 | 78.2 % | 830 | combat 82, cold 27 | 0 |
| Las — głębiej III | P25 | 11.8 % | 1272 | cold 112, combat 249, hunger 80 | 0 |
| Las — głębiej III | P26 | 55.4 % | 853 | combat 158, cold 65 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej III | P29 | 0 % | — | combat 105, cold 395 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 473, cold 27 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 437, cold 30, hunger 33 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 462, cold 13, hunger 25 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 470, cold 30 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P8 | 0 % | — | combat 222, cold 205, hunger 73 | 0 |
| Las — głębiej IV | P9 | 32 % | 933 | combat 176, cold 164 | 0 |
| Las — głębiej IV | P10 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P11 | 0 % | — | combat 125, cold 375 | 0 |
| Las — głębiej IV | P12 | 0 % | — | cold 395, combat 105 | 0 |
| Las — głębiej IV | P13 | 0 % | — | combat 236, cold 264 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 429, cold 38, hunger 33 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 471, cold 29 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 106, cold 394 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 475, cold 25 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 491, cold 9 | 0 |
| Las — głębiej IV | P24 | 65.4 % | 899 | combat 150, cold 23 | 0 |
| Las — głębiej IV | P25 | 5 % | 1295 | combat 308, cold 113, hunger 54 | 0 |
| Las — głębiej IV | P26 | 43.4 % | 899 | combat 226, cold 57 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — głębiej IV | P29 | 0 % | — | cold 371, combat 129 | 0 |
| Pustkowie | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie | P22 | 0 % | — | cold 500 | 0 |
| Pustkowie | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | 0.2 % | 366 | cold 483, hunger 16 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Zbocze | P1 | 0 % | — | combat 189, cold 311 | 0 |
| Zbocze | P2 | 0 % | — | hunger 204, combat 67, cold 229 | 0 |
| Zbocze | P3 | 0 % | — | hunger 109, combat 178, cold 213 | 0 |
| Zbocze | P4 | 0 % | — | combat 209, cold 291 | 0 |
| Zbocze | P5 | 0 % | — | combat 146, cold 354 | 0 |
| Zbocze | P6 | 0 % | — | combat 325, cold 173, hunger 2 | 0 |
| Zbocze | P7 | 0 % | — | combat 327, cold 171, hunger 2 | 0 |
| Zbocze | P8 | 0 % | — | hunger 115, combat 124, cold 260 | 1 |
| Zbocze | P9 | 0 % | — | cold 337, combat 83, hunger 1 | 79 |
| Zbocze | P10 | 0 % | — | hunger 307, combat 117, cold 76 | 0 |
| Zbocze | P11 | 0 % | — | combat 113, cold 371, hunger 16 | 0 |
| Zbocze | P12 | 0 % | — | cold 500 | 0 |
| Zbocze | P13 | 0 % | — | cold 340, combat 160 | 0 |
| Zbocze | P14 | 0 % | — | hunger 214, cold 258, combat 28 | 0 |
| Zbocze | P15 | 0 % | — | combat 151, hunger 122, cold 227 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | combat 326, cold 172, hunger 2 | 0 |
| Zbocze | P18 | 0 % | — | combat 326, cold 172, hunger 2 | 0 |
| Zbocze | P19 | 0 % | — | cold 478, combat 22 | 0 |
| Zbocze | P20 | 0 % | — | combat 325, cold 173, hunger 2 | 0 |
| Zbocze | P21 | 0 % | — | combat 102, cold 398 | 0 |
| Zbocze | P22 | 0 % | — | combat 148, cold 352 | 0 |
| Zbocze | P23 | 0 % | — | combat 329, cold 169, hunger 2 | 0 |
| Zbocze | P24 | 0 % | — | hunger 307, combat 117, cold 76 | 0 |
| Zbocze | P25 | 4.2 % | 2738 | hunger 161, cold 190, combat 98 | 30 |
| Zbocze | P26 | 0 % | — | hunger 304, cold 81, combat 115 | 0 |
| Zbocze | P27 | 0 % | — | combat 455, cold 44, hunger 1 | 0 |
| Zbocze | P28 | 0 % | — | hunger 206, combat 111, cold 183 | 0 |
| Zbocze | P29 | 0 % | — | combat 102, cold 398 | 0 |
| Las — matecznik | P1 | 0 % | — | combat 382, cold 118 | 0 |
| Las — matecznik | P2 | 0 % | — | combat 263, cold 133, hunger 104 | 0 |
| Las — matecznik | P3 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P4 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P5 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P6 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P7 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P8 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P9 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P10 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P11 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P14 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P15 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P17 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P18 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P19 | 0 % | — | combat 287, cold 213 | 0 |
| Las — matecznik | P20 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P21 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P22 | 0 % | — | combat 362, cold 138 | 0 |
| Las — matecznik | P23 | 0 % | — | combat 367, cold 133 | 0 |
| Las — matecznik | P24 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P25 | 0 % | — | combat 343, cold 157 | 0 |
| Las — matecznik | P26 | 0 % | — | combat 336, cold 164 | 0 |
| Las — matecznik | P27 | 0 % | — | combat 492, cold 8 | 0 |
| Las — matecznik | P28 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P29 | 0 % | — | combat 377, cold 123 | 0 |
| Las — jar | P1 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P2 | 0 % | — | combat 457, cold 22, hunger 21 | 0 |
| Las — jar | P3 | 0 % | — | combat 474, cold 11, hunger 15 | 0 |
| Las — jar | P4 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P5 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P6 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P7 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P8 | 0 % | — | cold 285, combat 200, hunger 15 | 0 |
| Las — jar | P9 | 4.4 % | 586 | combat 362, cold 116 | 0 |
| Las — jar | P10 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P11 | 0 % | — | cold 314, combat 186 | 0 |
| Las — jar | P12 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P13 | 0 % | — | cold 219, combat 281 | 0 |
| Las — jar | P14 | 0 % | — | combat 452, cold 27, hunger 21 | 0 |
| Las — jar | P15 | 0 % | — | combat 479, cold 18, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P18 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P19 | 0 % | — | combat 478, cold 22 | 0 |
| Las — jar | P20 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P21 | 0 % | — | cold 351, combat 149 | 0 |
| Las — jar | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — jar | P23 | 0 % | — | combat 492, cold 8 | 0 |
| Las — jar | P24 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P25 | 0 % | — | combat 430, cold 60, hunger 10 | 0 |
| Las — jar | P26 | 4.4 % | 586 | combat 351, cold 127 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 6.4 % | 586 | combat 413, cold 55 | 0 |
| Las — jar | P29 | 0 % | — | combat 343, cold 157 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0 % | — | combat 416, hunger 84 | 0 |
| Martwa strefa | P9 | 5.4 % | 540 | combat 462, hunger 11 | 0 |
| Martwa strefa | P10 | 5.4 % | 540 | combat 473 | 0 |
| Martwa strefa | P11 | 1.2 % | 540 | combat 481, hunger 13 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 296, hunger 204 | 0 |
| Martwa strefa | P13 | 0 % | — | combat 493, hunger 7 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 3 % | 540 | combat 463, hunger 22 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 5.4 % | 540 | combat 473 | 0 |
| Martwa strefa | P25 | 5.2 % | 540 | combat 471, hunger 3 | 0 |
| Martwa strefa | P26 | 5.2 % | 540 | combat 472, hunger 2 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 5.4 % | 540 | combat 473 | 0 |
| Martwa strefa | P29 | 0.2 % | 540 | hunger 108, combat 391 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Pustkowie: no manual run; Zbocze: 4 manual runs; Las — matecznik: no manual run; Las — jar: 4 manual runs; Martwa strefa: 4 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 99.4 % | yes | Skraj lasu | 100 % | 99.4 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 99.4 % | 92.8 % | yes |
| Las — wataha | 47.4 % | yes | Las — głębiej | 92.8 % | 47.4 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Pustkowie | 0.2 % | yes | Las | 99.4 % | 0.2 % | yes |
| Zbocze | 4.2 % | yes | Las — głębiej | 92.8 % | 4.2 % | yes |
| Las — matecznik | 0 % | no | Las — wataha | 47.4 % | 0 % | yes |
| Las — jar | 6.4 % | yes | Las — wataha | 47.4 % | 6.4 % | yes |
| Martwa strefa | 5.4 % | yes | Las — jar | 6.4 % | 5.4 % | yes |
