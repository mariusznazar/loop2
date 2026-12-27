# Report — the author of the whole change, task nieobecnosc-razem

**Status:** `done`

**Commit:** 306f1e11 (base 7f5d6658), one commit on `task/nieobecnosc-razem`.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 55 | 96 |
| `foundations/invariants.md` | 1 | 1 |
| `src/browser/sim/loop.ts` | 108 | 70 |
| `src/browser/sim/resurrection.ts` (a comment alone) | 2 | 2 |
| `tests/sim/catch-up.test.mjs` | 169 | 56 |
| `tests/sim/team.test.mjs` | 5 | 5 |
| `tests/view/page-saved-game.test.mjs` | 2 | 2 |

The shape of the saved game, `SAVED_GAME_VERSION`, `types.ts`, `saved-game.ts` and `run.ts` are untouched. No new saved field was needed.

## How it computes

`passTogether` in `src/browser/sim/loop.ts` is the one computation of `passLoops` (the open game) and `catchUp`. Each map run runs at once to its own end; the ends are then taken in the order of the game minute and, within one minute, of the team's list, each at its own minute's real moment; the character whose end was taken runs on at once to its next end. This gives the result of going minute by minute because characters reach one another only at an end, through the chest and the resurrection. The two callers differ only in what they write into the report. **For the furnace and tasks 3 and 11:** the comment at the function says that a rule by which a character reaches another inside a map run would break it.

## Measurements for the request

Machine: 12th Gen Intel Core i7-12700H, Windows 11, Node v24.17.0. The heavy queue was empty. "Before" is a built copy of 7f5d6658, "after" the build of this change.

**Starting state, the same before and after** (built by the same script): the state `makeState` of the balance instrument makes for the reference program, the measured map and the maps that open it solved; 1, 3 or 12 mages, each with the first character's completed maps, new characters' skills and empty gear; an empty chest; all 3 uses of the resurrection left; every character put into a loop on the measured map with the same program, each with a seed of its own (start moment + id × 7919 ms); save time 1760000000000.

**Method:** `performance.now()` around `catchUp` alone, 5 repeats from the same state, the median. "Loops still going" are the loops that lasted the whole absence; the others stopped at a death with no use left. "Character minutes" is the sum of the minutes in the report's lines.

Command: `node measure.mjs <root of the built copy> forest forestBest catchup` and the same with `forestDeep forestDeepBest`; `endless` and `reading` in place of `catchup` for the next two tables. Raw output with every repeat: `measure-node.txt`.

| Map and program | Characters | Absence | Before: time | Before: loops still going | Before: character minutes | After: time | After: loops still going | After: character minutes |
|---|---|---|---|---|---|---|---|---|
| Las, `forestBest` | 1 | 8 h | 6.6 ms | 1 of 1 | 480 | 4.8 ms | 1 of 1 | 480 |
| Las, `forestBest` | 1 | 1 d | 10.4 ms | 1 of 1 | 1440 | 12.0 ms | 1 of 1 | 1440 |
| Las, `forestBest` | 1 | 7 d | 79.8 ms | 1 of 1 | 10080 | 76.0 ms | 1 of 1 | 10080 |
| Las, `forestBest` | 1 | 30 d | 278.0 ms | 1 of 1 | 43200 | 305.6 ms | 1 of 1 | 43200 |
| Las, `forestBest` | 3 | 8 h | 9.8 ms | 3 of 3 | 1440 | 12.6 ms | 3 of 3 | 1440 |
| Las, `forestBest` | 3 | 1 d | 27.9 ms | 3 of 3 | 4320 | 28.9 ms | 3 of 3 | 4320 |
| Las, `forestBest` | 3 | 7 d | 217.4 ms | 2 of 3 | 26997 | 205.2 ms | 3 of 3 | 30240 |
| Las, `forestBest` | 3 | 30 d | 418.7 ms | 1 of 3 | 55511 | 621.8 ms | 2 of 3 | 105571 |
| Las, `forestBest` | 12 | 8 h | 47.4 ms | 12 of 12 | 5760 | 31.1 ms | 12 of 12 | 5760 |
| Las, `forestBest` | 12 | 1 d | 167.8 ms | 12 of 12 | 17280 | 106.8 ms | 12 of 12 | 17280 |
| Las, `forestBest` | 12 | 7 d | 352.2 ms | 2 of 12 | 50341 | 630.2 ms | 7 of 12 | 90531 |
| Las, `forestBest` | 12 | 30 d | 507.1 ms | 1 of 12 | 78855 | 1308.5 ms | 2 of 12 | 188579 |
| Las — głębiej, `forestDeepBest` | 1 | 8 h | 7.5 ms | 1 of 1 | 480 | 7.3 ms | 1 of 1 | 480 |
| Las — głębiej, `forestDeepBest` | 1 | 1 d | 13.8 ms | 1 of 1 | 1440 | 14.0 ms | 1 of 1 | 1440 |
| Las — głębiej, `forestDeepBest` | 1 | 7 d | 100.9 ms | 1 of 1 | 10080 | 103.7 ms | 1 of 1 | 10080 |
| Las — głębiej, `forestDeepBest` | 1 | 30 d | 375.0 ms | 1 of 1 | 43200 | 381.5 ms | 1 of 1 | 43200 |
| Las — głębiej, `forestDeepBest` | 3 | 8 h | 12.0 ms | 3 of 3 | 1440 | 12.7 ms | 3 of 3 | 1440 |
| Las — głębiej, `forestDeepBest` | 3 | 1 d | 33.1 ms | 3 of 3 | 4320 | 35.5 ms | 3 of 3 | 4320 |
| Las — głębiej, `forestDeepBest` | 3 | 7 d | 228.6 ms | 2 of 3 | 27389 | 233.9 ms | 2 of 3 | 27653 |
| Las — głębiej, `forestDeepBest` | 3 | 30 d | 679.3 ms | 1 of 3 | 81543 | 668.2 ms | 1 of 3 | 82392 |
| Las — głębiej, `forestDeepBest` | 12 | 8 h | 49.3 ms | 12 of 12 | 5760 | 50.3 ms | 12 of 12 | 5760 |
| Las — głębiej, `forestDeepBest` | 12 | 1 d | 145.4 ms | 12 of 12 | 17280 | 137.4 ms | 12 of 12 | 17280 |
| Las — głębiej, `forestDeepBest` | 12 | 7 d | 905.7 ms | 7 of 12 | 103348 | 956.2 ms | 8 of 12 | 109627 |
| Las — głębiej, `forestDeepBest` | 12 | 30 d | 1891.8 ms | 1 of 12 | 220517 | 1850.3 ms | 1 of 12 | 224284 |

The limit, 12 characters after 30 days in at most 5 s: 1.3 s on Las, 1.9 s on Las — głębiej. **Met.** On Las the time after is longer than before because more loops live longer (188579 character minutes against 78855); a character minute costs the same.

**12 loops that never stop, 30 days (information, no limit).** The same state with the uses of the resurrection never running out (in memory only: a count of spent uses far below zero).

| Map and program | Before | After | Character minutes |
|---|---|---|---|
| Las, `forestBest` | 3895.6 ms | 3543.2 ms | 518400 |
| Las — głębiej, `forestDeepBest` | 4567.0 ms | 4830.2 ms | 518400 |

It takes 2.6 to 2.7 times as long as the 12 loops of the table above, for 2.3 to 2.7 times the minutes, so the cost per minute is the same; on Las — głębiej it stands just under 5 s, with one repeat of 6.9 s. The task asks for a mention in "For you to decide" when it comes out much longer.

**An ordinary reading of the open game.** One loop minute: 1000 readings one after another, median of 5 rounds, divided by 1000. No whole minute, what most ticks bring: 100000 readings, the same way.

| Map | Characters | One loop minute, before | One loop minute, after | No whole minute, before | No whole minute, after |
|---|---|---|---|---|---|
| forest | 1 | 0.1064 ms | 0.1181 ms | 0.154 us | 0.121 us |
| forest | 3 | 0.3548 ms | 0.3447 ms | 0.138 us | 0.120 us |
| forest | 12 | 1.1846 ms | 1.1153 ms | 0.184 us | 0.175 us |
| forestDeep | 1 | 0.1139 ms | 0.1069 ms | 0.132 us | 0.100 us |
| forestDeep | 3 | 0.3379 ms | 0.2452 ms | 0.132 us | 0.103 us |
| forestDeep | 12 | 1.1908 ms | 1.2173 ms | 0.182 us | 0.211 us |

The differences go both ways and lie within the scatter of the repeats: no slowdown shows.

**In a browser (information, no limit):** headless Chromium 160 of the pinned playwright-core, CPU slowed 4 times by `Emulation.setCPUThrottlingRate`, the built simulation loaded into the page of the game, after the change, median of 5. No real phone was measured. Command: `node --test .runs/task-cycles/nieobecnosc-razem/reports/walk.mjs`; output `walk.txt`.

| Map | Characters | Absence | Chromium, no slowdown | Chromium, CPU slowed 4 times | Loops still going | Character minutes |
|---|---|---|---|---|---|---|
| forest | 1 | 8 h | 6 ms | 15 ms | 1 | 480 |
| forest | 1 | 30 d | 244 ms | 1156 ms | 1 | 43200 |
| forest | 3 | 8 h | 8 ms | 40 ms | 3 | 1440 |
| forest | 3 | 30 d | 490 ms | 3649 ms | 2 | 105571 |
| forest | 12 | 8 h | 31 ms | 393 ms | 12 | 5760 |
| forest | 12 | 30 d | 1011 ms | 6430 ms | 2 | 188579 |
| forestDeep | 1 | 8 h | 4 ms | 12 ms | 1 | 480 |
| forestDeep | 1 | 30 d | 300 ms | 1381 ms | 1 | 43200 |
| forestDeep | 3 | 8 h | 10 ms | 111 ms | 3 | 1440 |
| forestDeep | 3 | 30 d | 580 ms | 4094 ms | 1 | 82392 |
| forestDeep | 12 | 8 h | 34 ms | 239 ms | 12 | 5760 |
| forestDeep | 12 | 30 d | 1360 ms | 6428 ms | 1 | 224284 |

**The balance instrument** gives byte-identical `--out` files before and after (`cmp`; sizes and hashes in `instrument-compare.txt`), run as `node balance/cli.mjs` on both built copies:

- `loop --map forest --program forestBest --seeds 1-200 --hours 8,24,72 --chest stick=12,berry=6`
- `loop --map forestDeep --program forestDeepBest --seeds 1-200 --hours 8,24,72`
- `loop --map forestDeep --program forestDeepDecent --seeds 1-200 --hours 8,24,72 --no-resurrection`
- `campaign --player <p> --seeds 1-10` for `edge-daily-best`, `edge-daily-decent` and `edge-daily-decent-stock`

## Checks

| Command | Exit |
|---|---|
| `node --test tests/sim/catch-up.test.mjs`, new tests, old code (`red-before-code.txt`): 5 fail, each on an assertion of the new order | 1 |
| the same after the code | 0 |
| `node compare.mjs .runs/author/base .` (own-work check, below) | 0 |
| `heavy.py -- node --test --test-concurrency=2` over 22 files of `tests/sim`, `tests/view`, `tests/balance` that use the passing, a death or the report: 384 pass | 0 |
| `heavy.py -- python -B .the-way/gate/run_tests.py tests/quality`: 127 tests, 232 s | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py`: 6 tests | 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn | 0 |

The invariant test of `catch-up-state` for characters that meet was among the 5 seen failing. Five breaks put by hand into the built `loop.js` (the tie of one minute, the moment of an end, the minutes left, the minutes of a stop, a stopped loop run on) each made `catch-up.test.mjs` fail, the third by running until its time limit.

**Not run:** the whole `npm test` (left to CI, as the handoff says); StrykerJS (the reviewer's); `sweep`, since no code of a map run changed. No check ran longer than 15 minutes.

**Own-work check.** The requirement most likely missed: "a wynik otwartej gry się nie zmienia: te same stany, zdarzenia i ich kolejność". The tests compare the new code with itself one minute at a time, so `compare.mjs` sets the new `passLoops` against the base commit's own minute-by-minute `passLoops`: whole state with its report, events and clock identical in 10 cases (both maps; 1, 3 and 12 characters; 4 to 30 days; all uses left or none). The catch-up had the same state and events as that open game in all 10, and for one character the same whole result as the base's catch-up, report included. Output: `compare.txt`.

## Walk through the running game

Windows 11, headless Chromium 160, `npm run local`'s own start on 127.0.0.1 through the helpers of the browser tests; states put on the server by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Return after 2 min: Ola, second on the list, brings 4 sticks in minute 1; Ala ends in minute 2 and takes 2 | Siedziba, text of the page; the save read back from the API | Right: „2 min · skrzynka: patyk −2 …” and „… patyk +4 …”; chest 2 / 60; the save holds the same report |
| Return with one use left: Ola dies in minute 1, Ala in minute 2 | Siedziba | Right: „pętla stanęła po 2 min — śmierć bez wskrzeszenia…” once and „3 min · wskrzeszenie zużyte” once; „Bez ciebie 1 pętla stanęła, 1 chodziła bez przeszkód.” |
| The report after a reload | the same page reloaded | Right: unchanged, minutes not added twice |
| The page stays open and 3 minutes pass at once (a computer that slept), the same deaths | Siedziba in the phone layout, the page's clock moved on | Right: one stopped loop, „pętla stanęła — śmierć bez wskrzeszenia…” with no minutes, as before the change |
| Side observation | all of the above | No unhandled error on the page |

What I did not check: a real sleep of a computer (the clock of the page was moved instead) and a real phone. The look is not changed, so no screenshot was made. My first run of the walk failed on my own prepared state, which the strict load rightly refused (a streak longer than the map run's minutes); I corrected the state, not the product.

## Foundation entries

| Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|
| D-240 | projected, the part the code makes true | After a return the game computes the absence for all characters together, minute by minute, as if it had been open. | Po powrocie gra dolicza nieobecność wszystkim postaciom razem, minuta po minucie, tak jakby była cały czas otwarta. |
| `catch-up-state` | projected, the part the code makes true | After an absence every character, the chest and the resurrection are as they would be had the game run all along. | Po nieobecności każda postać, skrzynka i wskrzeszenia są w takim stanie, jakby gra cały czas działała. |
| D-242 | row 2 | The open game and the catch-up go through one shared computation. | Otwarta gra i doliczanie nieobecności idą przez jedno wspólne liczenie. |
| D-247 | row 1 | 12 characters over 30 days take at most 5 s in Node on the owner's computer; work that does not fit returns with the measurement and a question. | Doliczanie 12 postaci po 30 dniach trwa najwyżej 5 s na komputerze Mariusza, w Node; praca, która się nie mieści, wraca z pomiarem i pytaniem. |
| D-246 | named by the task, rationale and *Verification* alone | The rule stays; the reason now says how each character's own change is counted. | Reguła zostaje; uzasadnienie mówi, jak liczy się własna zmiana skrzynki każdej postaci. |
| D-190 | named by the task, rationale and *Verification* alone | The rule stays; the clause that the list decides the last use is gone. | Reguła zostaje; znika zdanie, że ostatnie wskrzeszenie idzie według listy. |

- Left out of D-240 and `catch-up-state`: the stores and the campfire of the camp, and the sentence about the cook. The second rejected way of D-240 gives today's reason (the chest and the last use) in place of the cooking.
- D-240 gains the link `derives from D-242`, since its sentence now stands on it.
- The clause `tests:` left the *Verification* of D-240, D-242, D-246, D-247 and D-190, as the decisions' template asks at such a touch. I set the clauses of D-190 and D-246 against the names of the tests that hold their sentences and found no part without a test. Those of D-242 now say that the sharing of one computation is checked by no test (two separate computations with equal results would pass), and D-247 that no test checks the 5 s.
- No pair of examples was added.
- The sentences of D-242 (row 2) and D-247 (row 1) come from answers of the day's advisor that `task.md` marks "niepotwierdzone przez Mariusza"; the meaning of every entry above still waits for his acceptance at the merge.

## Changed tests

- `with room in the chest for one…`, `the death earlier in real time starts the clock…` and `with one use left for two deaths…` held the old order; the requirement (To do 1 and 3) changes it. Their values are worked out by hand from D-240 and D-190.
- New: a character takes what another brought in an earlier minute and not what comes later; three characters meeting at the chest and the resurrection, the catch-up and one long reading against minute by minute.
- `assertRelation` now compares the whole team, all loops and the events, where it compared the first character.
- `team.test.mjs`: the test that a clock is never moved back by a death settled at an earlier moment stays, since the browser's date can turn back; it now holds the sentence of D-190, as the one of D-240 is gone.
- `page-saved-game.test.mjs`: only the quotation of D-240.
- Invariant tests altered: of `catch-up-state`, `catch-up-death-moment`, `trip-transfer`, `minute-span-split` (added) and `resurrection-renewal`.

## Choices

- **Ends in order, not minute by minute.** Rejected: passing every minute of every character, 26 s for the 12 × 30 days by the task's trial. Cost if wrong: a future rule that lets characters meet inside a map run gives a wrong order; the relation test catches it only if its state holds such a meeting.
- **A plain search for the earliest end, no priority queue.** With at most a dozen loops a queue gains nothing.
- **`loop.ts` not split.** It stays under the 800 lines of D-425 (the size test passes).
- **D-386, D-207, D-239, D-241 and D-248 keep their clause `tests:`.** Tests that quote them changed only in assertions of the new order or in the line of D-240, not in what they check of those decisions.

## Reaches beyond the dispatch

- D-425 (size), the elements' `SKILL.md`, templates and `rules.md`, for the entries.
- the project's definition in the author's notes, only D-240 and `catch-up-state`: the task quotes their sentences but not the *Rationale* and *Rejected* it says to take from there.
- The passages of D-55, D-56 and D-207 that the search below hit, and other entries read only where the changed ones or the search pointed (no full list kept).

## Other places that state what changed

Searched, with any whitespace between words: "one at a time", "each to the end", "earlier on the list", "lock-step", "one by one", "character by character", "catch-up", "time away", "absence", "D-240", "catch-up-state", "po kolei", "jedna po drugiej", over all tracked files outside `.the-way`.

- Changed: the entries and tests above, the comments of `passLoops`, `catchUp` and `teamAfterDeath`.
- Named only, all *Rationale* or *Rejected*, which stay: D-55 ("go through the characters one by one, such as adding up the time away"), D-56 ("when time away is computed character by character"), D-207 ("the same course at one earning loop", now true for several loops too).
- The glossary's "catch-up", the part map, the guidelines and the skills say nothing of the order.
- Repeated code: the change removes one, the two loops of `passLoops` and `catchUp`, and adds none.

## Working copies

All stood under `.runs/author/`: `base/` (an export of 7f5d6658 with its build, no git worktree), `out/` (the instrument's files), my edit scripts and logs. Removed. Kept beside this report: `measure.mjs`, `measure-node.txt`, `compare.mjs`, `compare.txt`, `walk.mjs`, `walk.txt`, `instrument-compare.txt`, `red-before-code.txt`. To make the "before" again: `git archive 7f5d6658`, unpacked in a directory inside the worktree, then `npm run build` there.

**Unread material:** `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md`, since no file of browser-view changed; `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-balance/SKILL.md` in part (the start and the ways of operating; the flags and "A rebuild of the simulation").

**Searches not found or unclear:** `none`

## Problems as observed

- `npm ci` reported 30 vulnerabilities (24 moderate, 6 high) in the locked dependencies; this change touches no dependency.
