# Report — correction 1, part A (task cycle `sciany-drabiny`)

**Status:** done with concerns

## Concerns, in order of weight

1. **Pustkowie may still read „not harder than Las” under the new rule, and that is not measured.** The rule takes out of the early maps every program written for a later map, but in the order of the game maps' data Las — wyręb stands before Pustkowie, so the three programs written for Las — wyręb (P31 `forestClearcutStay`, P32 `forestClearcutRoam`, P36 `forestClearcutMaker`, all with „Otul”) count on Pustkowie, and so does P33 `wastelandWrap`, which this task wrote for Pustkowie itself (answer 5 a). On Las, only the 16 programs written for Skraj lasu or Las count (none casts „Otul”; P27 `forestSettledWrap` is written for Las — głębiej). So Las's best share falls below the 100 % Slice 17 saw, while Pustkowie keeps programs that solved it in 99.4 % to 100 % of its runs at a streak of 480; at main's 196 it is likely no lower. Whether Pustkowie measured with Las's character reads „harder” is for the measurement of part B. The table of which programs count on which map is in `correction-1-a-probe-counting.txt` (below).
2. **Skraj lasu's best program changes.** In Slices 16 and 17, P27 `forestSettledWrap` solved Skraj lasu in 100 % of the runs; it is written for Las — głębiej (its commit and tests), so it counts on neither now. Skraj lasu counts by P2, P3, P4 and P16 only (`forestNaive`, `forestDecent`, `forestBest`, `emptyProgram`), and `forestBest` solved it in 97 % on seeds 1-500 in Slice 17's ladder. The practice Skraj lasu pays to every later map, and the stock of the maps after it, change with that. Not measured, by the handoff.
3. **The maker of Las — wyręb changed behaviour** (item 4: no bandages, no gathering of moss). It now spends no time on moss or bandages, so its share on Las — wyręb and what its runs bring out (carrier, tunic) for Zbocze, Zbocze — grań and Las — matecznik may change. Part B retunes Las — wyręb and measures.
4. Commit `83b5bf8d` alone holds lines `decision:` that quote sentences only `3481f13b` writes, so `foundation_check.py` fails on `83b5bf8d` taken alone; it exits 0 on the head. The handoff's order (the rule, then the foundation) gave that.

## Commits

Branch `task/sciany-drabiny`, from `defb49c3`, head `ff2cb8c7`, nothing pushed, worktree clean.

- `f60a4c56` revert: the old maps keep main's numbers, D-388 main's text, the overlay test seed 1 (item 1)
- `83b5bf8d` feat: the mode `progression` counts a program only on its map and after; `REFERENCE_PROGRAM_MAPS` (item 2)
- `3481f13b` docs: D-438, D-448, D-468, D-477, D-427; the guidelines of the instrument; both copies of `loop2-balance` (item 3)
- `ff2cb8c7` test: the bandages out of `forestLairClub` and `forestClearcutMaker` (item 4)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/maps.ts` | 14 | 18 |
| `foundations/decisions.md` | 27 | 21 |
| `balance/progression.mjs` | 96 | 13 |
| `balance/cli.mjs` | 37 | 1 |
| `tests/sim/reference-programs.mjs` | 64 | 25 |
| `tests/balance/progression.test.mjs` | 202 | 4 |
| `tests/balance/cli.test.mjs` | 26 | 0 |
| `tests/balance/progression-character.test.mjs` | 9 | 3 |
| `tests/balance/progression-feed.test.mjs` | 8 | 1 |
| `tests/balance/overlay.test.mjs` | 3 | 3 |
| `guidelines/coding-balance-instrument.md` | 4 | 1 |
| `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` (byte for byte equal, `cmp` exit 0) | 21 each | 7 each |
| `tests/sim/acceptance.test.mjs`, `data.test.mjs`, `judging.test.mjs`, `layout.test.mjs`, `loop.test.mjs`, `map-card.test.mjs`, `saved-game-suppression.test.mjs`, `tests/view/map-lines.test.mjs`, `maps-screen.test.mjs`, `tests/invariants/test_exploring_reveal.py`, `test_minute_span_split.py`, `test_simulation_inputs.py`, `test_walk_target.py` (the revert) | 30 | 33 |

## 1. The old maps back to `origin/main` (remark 1)

Done by `git revert --no-commit b61fa346` and `git revert --no-commit 1cf52127`, both clean, in one commit with the overlay test's seed. The revert brings back the 16 test files of Slice 17 as main had them (seeds, moments, „≈ 8 z 16”, the judging case of `forestDeepDecent` seed 11).

- `git diff origin/main -- src/browser/sim/data/maps.ts`: 74 lines added, 0 removed — the three walls only; no number of Skraj lasu, Las, Las — głębiej and its rungs, Las — wataha, Pustkowie, Zbocze, Las — jar, Las — matecznik's row or Martwa strefa differs from main.
- `git diff origin/main -- foundations/decisions.md`: no line of D-388.
- Las — wyręb is back at slice 13's numbers: 7 °C, streak 780, „780 minut … oraz sześć pokonanych napaści wilka”, „Trzynaście godzin bez zmiany programu i sześć pokonanych wilków.”; its comment says again what slice 13 wrote („The streak and the attacks are harder than those of Las — głębiej IV”), which part B rewrites with its numbers.
- **Main's numbers, named for the description** (the remark's „0.3/0.25/0.3” are Slice 17's, not main's): Las berries density 0.5, stock 8, one renewed in 40 game minutes; Las — głębiej the same berries (D-388); Las — głębiej II, III and IV have no row of berries of their own on main and take Las — głębiej's 0.5; Pustkowie a streak of 196 game minutes („196 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”, „Trzy godziny i szesnaście minut bez jednej zmiany programu, na mrozie i bez jednego patyka.”).
- **The overlay test** (`tests/balance/overlay.test.mjs`, „a changed number of a map reaches the map runs…”) plays seed 1 of Las again, as on main: it passes there (exit 0, below). The fix of the three `body-row` tests of `77a91d36` stays.
- **The comments.** `1cf52127` (Martwa strefa's berries „0.5 here and 0.35 on Las”) is reverted with the numbers: main's sentence „The resources are those of Las” is true again. `876484c6` (the comment of `slopeStoneKeeper`: the stone of the maps after Zbocze comes from the runs of Zbocze's best program, `slopeStoneCarrier`) stays: it does not depend on the reverted numbers; both programs are written for Zbocze, so both count there, and in Slice 17's ladder `slopeStoneCarrier` solved Zbocze in 99.4 % against 0.2 % for `slopeStoneKeeper` and `slopeToporekKeeper`, the other programs written for Zbocze. Whether it stays best after part B is part B's.

Check: the 15 test files the revert touched, run after one build (`node scripts/test-node-file.mjs <file>` as `npm test -- <file>` runs it after its build, Python files by `npm test -- <file>`): exit 0 each (08:20:38 to 08:22:18).

## 2. The rule of the instrument (remark 1, way b)

**The data.** `tests/sim/reference-programs.mjs` exports `REFERENCE_PROGRAM_MAPS`, beside `REFERENCE_PROGRAMS` and `REFERENCE_PROGRAM_NEEDS`: every one of the 40 programs by its identifier with the map it is written for. A separate export, not a field of `REFERENCE_PROGRAM_NEEDS`, because that list holds only programs with needs and says „A program that needs neither has no entry”; the map is no need, and one list of all 40 is the place that lists every program with its map.

**The code** (`balance/progression.mjs`): `countsOn(programId, mapId)` — the map's place in `Object.keys(MAPS)` at or after the place of the program's map; a map an overlay adds stands after the game's maps, so every program of the game counts on it. It is read in two places only, which every choice of a best program goes through:

- `measureFrom`, the best of the rows of a map: the check of D-438 (`measureMap`, whose `bestProgramId` gives the practice paid, the candidates and the feeds of D-477) and the comparison with the opener of D-448 (`withOpenerOf` measures the map with the opener's character through the same function);
- `comparisonOf`, the row without the thing of D-468: the best of the programs other than the thing program and the holders, of those that count on the wall.

Every program is still measured and printed on every map; a program written for a later map counts for nothing there. The sentence under the first table says how the best program is chosen.

**The command line.** `--programs`, `--thing-program` and `--holder-programs` work as before. My choice: the rule holds for every choice of a best program whatever the caller names, so a program named with `--programs` counts where the rule says; the thing program stands in its row on the walls of `--maps` whatever map it is written for (the caller names it for that wall); holders stay as they were. A measurement whose programs leave a map measured with no counting program, or a wall with no counting program for the row without the thing, is refused before any measurement — by the command as a `UsageError` that names the flag and the map, and by `measureProgression` as an error; a program written for no map of the data is refused by `measureProgression`. Way rejected: a map with no counting program read as one that cannot be solved, with a dash as its best share — it would let a narrowed `--programs` run measure the maps after it from an empty character without saying why. Cost if wrong: a narrowed call that worked before (for example `--maps slope --programs slopeStoneCarrier`) is now refused; it measured every map before Zbocze with a program written for Zbocze, which is the very count the rule forbids.

**The tests** (`tests/balance/progression.test.mjs`, made-up maps First, Second and Third laid by an overlay, the programs' maps set for the test as the character and feed tests set their made-up programs): a program written for a later map does not count on First though it solves seeds there, and the program written for Second counts on it (D-438); the opener's best share read from the programs that count on it (D-448); the row without the thing from the programs that count on the wall, the thing program written for a later map standing all the same (D-468); a map no counting program solves is no candidate (D-477); the three refusals; and a test that every program of `REFERENCE_PROGRAMS` has a map the game's data hold and that the list names no other program (D-427). In `tests/balance/cli.test.mjs`, the two refusals of the command. The made-up programs of `progression-character.test.mjs` and `progression-feed.test.mjs` are written for their first made-up map, so they count on every made-up map as before.

Seen failing first: `run-files.sh … tests/balance/progression.test.mjs` with `REFERENCE_PROGRAM_MAPS = {}` and no rule: exit 1, the six new tests failing on their assertions (unplaced programs; `forestBest` in place of `emptyProgram`; 100 in place of 0; `forestBest` in place of `emptyProgram`; `countFirst` in place of `null`; `TypeError … null` in place of the refusal), 08:30:59 to 08:31:23. The command's test: exit 1 with the command's check switched off (`actual: Error: progression: no program measured counts on forestEdge…`, `expected: /--programs: no program it names counts on forestEdge/`), the check then restored. Passing: exit 0 (below). A mutation of the rule (`>` for `>=`, a program not counting on its own map): exit 1, 13 tests failing, restored.

**The rule measured on the whole ladder:** not run, by the handoff (part B's, after the day advisor's start signal). The static table of the counting programs is the probe below.

### Every reference program with its map, for the description

„First map where it was needed” is read in the order of the game maps' data, not in time: a program needed on two maps counts from the earlier one. Read in time, the three programs of Skraj lasu would be written for Las, and no program would count on Skraj lasu, so no measurement could start.

| Label | Program | Written for | Evidence |
|---|---|---|---|
| P1 | `forestOldAcceptance` | Las | comment „The program the acceptance test of Las ran before it ran the best program”; `62b73c35` |
| P2 | `forestNaive` | Skraj lasu | name `forest*` (Las), and needed on Skraj lasu: `tests/sim/first-map-balance.test.mjs` runs it on `forestEdge`, D-398 „a naive program of six rules solved the map on 16.8 %”; two maps, the first taken |
| P3 | `forestDecent` | Skraj lasu | as P2: `first-map-balance.test.mjs`, D-398 „a decent program of twelve rules on 96.4 %” |
| P4 | `forestBest` | Skraj lasu | comment „The best program found for Las”; `tests/sim/new-account-first-pass.test.mjs` on `forestEdge` (D-404), D-398 „the best program tried on 97 %”; two maps, the first taken |
| P5 | `forestSettled` | Las | comment „The settling program on Las” |
| P6 | `forestLoopWithStock` | Las | comment „as a program of the earning loop on Las”; `balance/players/edge-daily-decent-stock.json` names it for `forest` |
| P7 | `forestLoopWithStockV1` | Las | comment „The first version of the loop program” (P6's) |
| P8 | `forestDeepNaive` | Las — głębiej | comment „Naive on Las - głębiej” |
| P9 | `forestDeepDecent` | Las — głębiej | comment „Decent on Las - głębiej” |
| P10 | `forestDeepBest` | Las — głębiej | comment „The best program found for Las - głębiej” |
| P11 | `forestDeepBestNoStock` | Las — głębiej | comment: P10's rules with nothing taken |
| P12 | `forestSettledPatrol` | Las | comment „The patrol program on Las” |
| P13 | `forestDeepSettledPatrol` | Las — głębiej | comment „The patrol program on Las - głębiej” |
| P14 | `measureFireOnly` | Las | no map in name or comment; brought in `62b73c35` among the programs of the notes on Las (the plan of the instrument's cycle in the record of `4a8e6f3b`: „all the programs of the notes' program sources … the two measuring programs and the empty program”); evidence thin |
| P15 | `measureFireOnlyWithSticks` | Las | as P14 |
| P16 | `emptyProgram` | Skraj lasu | first in `572cc7b9` (2026-10-29, Las then the only map), the acceptance test on Las; needed on Skraj lasu by `tests/balance/campaign-fixture.mjs` (`FIRST_MAP = "forestEdge"`) and the progression test „a map no program solves is not solvable” on `forestEdge`; the first taken |
| P17 | `forestWorkingS6B3M3F3` | Las | comment „A working program for Las” |
| P18 | `forestWorkingS5B3M6F0` | Las | as P17 |
| P19 | `forestWorkingS5B3M6F0CampAtMoss` | Las | as P17 |
| P20 | `forestWorkingS4B2M4F4` | Las | as P17 |
| P21 | `deadZoneNoFire` | Martwa strefa | name; comment „For a map of cold and attackers where a mage has no campfire”; the instrument's record (`4a8e6f3b`, executor 1): written for the critique's overlay map `deadZone` |
| P22 | `wastelandCleanFlame` | Pustkowie | name; the critique's overlay `wasteland`; answer 5 a |
| P23 | `forestSettledVariantExample` | Las | name `forest*`; comment: a variant of the settling program of Las |
| P24 | `forestBandages` | Las — głębiej | comment „The best program found for Las - głębiej, written to bring bandages”; `6955a494` runs it on Las — wataha; the record of `rana-i-opatrunek` (`f016ee5c`, executor 11): „read on both Las — głębiej and Las — wataha”; the first taken |
| P25 | `slopeStoneKeeper` | Zbocze | comment „For Zbocze”; `0c784aec` |
| P26 | `ravineClub` | Las — jar | comment „For Las — jar”; `0c784aec` |
| P27 | `forestSettledWrap` | Las — głębiej | `5287a987` „two reference programs cast the spells on the deeper forest map”, its tests on `forestDeep`; the name and comment name the settling program of Las it is built on, no map it was needed on |
| P28 | `forestDeepSparkBest` | Las — głębiej | name, comment, `5287a987` |
| P29 | `deadZoneClubAndBandages` | Martwa strefa | comment „For Martwa strefa”; `40bf2bd7` |
| P30 | `slopeToporekKeeper` | Zbocze | comment „For Zbocze”; `15bca6f7` |
| P31 | `forestClearcutStay` | Las — wyręb | comment „For Las — wyręb”; `658fd0e3` |
| P32 | `forestClearcutRoam` | Las — wyręb | as P31 |
| P33 | `wastelandWrap` | Pustkowie | comment „For Pustkowie”; `658fd0e3`; answer 5 a |
| P34 | `wastelandDenFight` | Pustkowie — legowisko | comment; `658fd0e3` |
| P35 | `wastelandDenGust` | Pustkowie — legowisko | comment; `658fd0e3` |
| P36 | `forestClearcutMaker` | Las — wyręb | comment „For Las — wyręb”; `504f8f95` |
| P37 | `slopeStoneCarrier` | Zbocze | comment „For Zbocze”; `504f8f95` |
| P38 | `slopeRidgeFire` | Zbocze — grań | comment „For Zbocze — grań”; `504f8f95` |
| P39 | `slopeRidgeTunic` | Zbocze — grań | as P38 |
| P40 | `forestLairClub` | Las — matecznik | comment „For Las — matecznik”; `06987e2f` |

The `git log -S"export const <id> "` of the file gave each first commit; the 23 programs before `forestBandages` all start in `62b73c35`, which collected them from the notes of two analyses, so for them the comment, the name and the tests that first ran them carried the map.

## 3. The foundation (remark 1)

Written through `.the-way/task-cycle/skill/foundation_step.md` and `.the-way/elements/decisions/skill/SKILL.md` read as files, each edited in place by *Changing a decision*; every sentence a test quotes stays word for word, and each new rule is an added sentence. `foundation_check.py` exit 0, 0 errors, nothing listed.

| Entry | Mark | What changed | Meaning (English) | Meaning (Polish) |
|---|---|---|---|---|
| D-438 | the cycle's | third paragraph: „A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data, the map a program is written for being the one the file of the reference programs names beside it (D-427).”; *Verification* `tests:`; *Rationale*; *Rejected* | A map counts by the best of the reference programs written for it or for a map before it in the order of the maps' data; a program written for a later map counts for nothing on it. | Mapa liczy się najlepszym z programów wzorcowych napisanych dla niej albo dla mapy przed nią w kolejności danych map; program napisany dla późniejszej mapy nic się na niej nie liczy. |
| D-448 | the cycle's | new third paragraph: „The best reference program of a map and that of the map that opens it are each the best of the programs written for that map or for a map before it, as D-438 gives, so a program written for the map counts on it and not on the map that opens it.”; *Verification* `tests:`; *Rationale* | When a map is compared with the map that opens it, the best program of each is read that way, so a program written for the map counts on it and not on its opener. | Gdy mapę porównuje się z mapą, która ją otwiera, najlepszy program każdej czyta się tak samo, więc program napisany dla mapy liczy się na niej, a nie na mapie, która ją otwiera. |
| D-468 | the cycle's | second paragraph: „Of those programs, the row without the thing takes only the ones written for the wall or for a map before it, as D-438 gives for a map's best reference program, while the program with the thing is measured on the wall whatever map it is written for.”; *Verification* `tests:`; *Rationale* | The row without the thing of a wall's comparison takes only programs written for the wall or a map before it; the program with the thing stands whatever map it is written for. | Wiersz bez rzeczy w porównaniu ściany bierze tylko programy napisane dla ściany albo dla mapy przed nią; program z rzeczą stoi bez względu na to, dla jakiej mapy go napisano. |
| D-477 | the cycle's | third paragraph: „The best reference program of a candidate, and that of its supplier, is the one D-438 gives for its map.”; *Verification* `tests:`; *Rationale* | The runs of a candidate of the stock and of its supplier are made by their best program as D-438 reads it. | Przejścia mapy-kandydatki zapasu i jej dostawcy robi ich najlepszy program w rozumieniu D-438. |
| D-427 | the cycle's | first paragraph: „Beside each program the file names the map it is written for, a map of the game maps' data, which the balance instrument reads where it chooses the best reference program of a map (D-438).”; *Verification* gains `tests:` before its pair; *Rationale*; *Rejected* | Beside every reference program its file names the map it is written for, which the instrument reads where it picks a map's best program. | Obok każdego programu wzorcowego jego plik podaje mapę, dla której go napisano; przyrząd czyta ją tam, gdzie wybiera najlepszy program mapy. |
| D-388 | — | reverted to main's text (item 1) | — | — |

*Rejected* of D-438 and D-427 holds the ways the human's remark names: every program counted on every map with the early maps made harder (way a: „made harder to satisfy the instrument, not the player”), a share equal to the opener's let through (way c: „would make the check silently say nothing”), and the map kept in code („keep the map … in the data next to the program, not in code”). No pair of examples was added. No glossary entry of the reference program exists, so none changed. The *Rationale* of D-438 cites the product's own measurement of the request (an ordinary program dying of cold on 8 or 9 of the first 20 seeds of Las), marked as not open to a reader.

Beside them: `guidelines/coding-balance-instrument.md`, rule „Programy wzorcowe”, says the instrument reads the program's map from the same file (`REFERENCE_PROGRAM_MAPS`) where it picks a map's best program, and keeps it in no code of its own. Both copies of `loop2-balance`: how a program counts (section of `progression`), how a new program gets its map („What a reference program names”), that `--programs` picks among counting programs and what the command refuses, and that the third table's first row takes counting programs while the thing program stands whatever its map. Tests that quote a changed sentence: none quoted a sentence that changed; the new lines `decision:` stand in `progression.test.mjs` (D-427, D-438, D-448, D-468, D-477) and `cli.test.mjs` (D-438).

## 4. The bandages (remark 3)

- `forestLairClub`: its entry of `REFERENCE_PROGRAM_NEEDS` names `gear: ["club"]`, no bandage; its comment no longer says a bandage stands in each pocket. Its rules are unchanged: the rule „below 50 health → Ucisk — opatrunek” stays (it acts only for a character that bought „Ucisk”), and its dressing outside a fight with bandages it makes from the map's moss stays, which is its own survival on its map.
- `forestClearcutMaker`: the group „Opatrunki” (make a bandage while it holds none), `["bandage", 3]` of its bring list and the two rules of moss (`gather` and `walkTo` while it holds fewer than two) are gone, with the comment's sentences on them. It used no bandage itself: no rule of it dresses or presses.
- No map's number and no other rule changed.
- **For the description:** „Ucisk” costs 3 points of the skill „Opatrywanie małych ran”, whose levels stand at practice 10, 28, 60 and 110 (`src/browser/sim/data/skills.ts`), so it needs a practice of 60, which the maps before Las — matecznik do not give (the request, item 3: they pay a practice of 1). Whether bandages should be useful earlier is the plan's open question, by the remark.

Check: `tests/balance/progression.test.mjs`, `cli.test.mjs`, `check-map.test.mjs` (they walk every program), `progression-character.test.mjs` (`checkNeeds` of the gear), `progression-feed.test.mjs`, `threads.test.mjs`: exit 0 each (08:38:58 to 08:39:52).

## Checks

Run from the worktree's root. `run-files.sh` was a script of mine in `.runs/correction-1-a/`: one `npm run --silent build`, then each Node file as `node scripts/test-node-file.mjs <file>` (what `npm test -- <file>` runs after its build) and each Python file as `npm test -- <file>`.

| Command | Exit |
|---|---|
| the 15 files of the revert (overlay, progression, acceptance, data, judging, layout, loop, map-card, saved-game-suppression, map-lines, maps-screen, test_exploring_reveal, test_minute_span_split, test_simulation_inputs, test_walk_target) | 0 each |
| `tests/balance/progression.test.mjs` before the rule (seen failing) | 1, the 6 new tests |
| `tests/balance/cli.test.mjs` with the command's check switched off (seen failing) | 1, the new test |
| `progression`, `cli`, `progression-character`, `progression-feed`, `threads` (`tests/balance/`) after the rule | 0 each |
| `tests/balance/progression.test.mjs` with `>` for `>=` in `countsOn` (mutation, restored) | 1, 13 tests |
| `progression`, `cli`, `check-map`, `progression-character`, `progression-feed`, `threads` after item 4 | 0 each |
| own-work: `tests/sim/saved-game.test.mjs`, `loot.test.mjs`, `trip.test.mjs`, `tests/view/catalog-lines.test.mjs`, `map-catalog.test.mjs`, `maps-record.test.mjs` | 0 each |
| `npx prettier --check` and `npx eslint` on the changed JS files | 0 |
| `node tests/quality/eslint-size-rules.mjs` (D-425) | 0, „0 functions and files over a threshold in 472 files” |
| `npm run --silent typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn, 120 info |
| `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 |

Not run: the full gate (the handoff and the method); any measurement of the real maps (part B's); the Python tests of `tests/quality/` (Prettier, Ruff and the closed lists run there in the gate; I ran Prettier and ESLint on the files myself). No command ran longer than 15 minutes; the longest, the six balance files, about 1 minute.

## Own-work check

- **Requirement judged most likely unmet:** „a program written for a later map no longer counts on an earlier one” for the maps already on main — that the programs of this task with „Otul” and „Iskra” (P31-P40) and the older Otul program P27 really drop out of Skraj lasu, Las, Las — głębiej and its rungs.
- **Check:** `correction-1-a-probe-counting.mjs` (kept beside this report; run it from a directory two levels under the worktree's root after a build, as `node <dir>/counting-probe.mjs > <out>`): for every map of the data, the programs that count on it under `countsOn`, no measurement.
- **Showed** (`correction-1-a-probe-counting.txt`): Skraj lasu counts P2, P3, P4, P16; Las 16 programs, none of P8-P11, P13, P21-P40; Las — głębiej, wataha and the rungs 24, none of P21, P22, P25, P26, P29-P40 (P27 and P28 count from Las — głębiej, where they were written); Las — wyręb adds P31, P32, P36; Pustkowie adds P22 and P33 — which is concern 1. Every map counts at least four programs.
- A second check, on the revert: the six test files changed after Slice 17 that send to Las or show its cards (above) pass on main's numbers.

## Walk through the running product

A correction reports no walk (method, section 6). The change alters no screen: the maps' data go back to main's numbers, which the cards showed before the task, and the rest is the instrument and the reference programs.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `REFERENCE_PROGRAM_MAPS`, one export of all 40 | a field `map` in `REFERENCE_PROGRAM_NEEDS` — that list holds only programs with needs | a rename in one file and its readers |
| The order of the rule is the data's (`Object.keys(MAPS)`), as the handoff says, also where a test gives another `ladder` | the order of the maps measured | a caller's ladder that puts a map before the program's map would still count the program by the data's order |
| „First map where needed” read in the data's order | in time — Skraj lasu would count no program | Skraj lasu counts P2, P3, P4, P16 |
| The tests set the programs' maps for made-up maps by changing `REFERENCE_PROGRAM_MAPS` and restoring it, as the character and feed tests change `REFERENCE_PROGRAMS` | a parameter of `measureProgression` for the maps of programs | none found |
| Refusal of a measurement that leaves a map with no counting program | that map read as not solvable | see item 2 |
| `forestLairClub` keeps its rule of „Ucisk” and its own bandages of moss | taking the rule out — the handoff forbids changing rules beyond the gear | the program shows a rule that acts for no measured character |

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-397, D-398 (whole; the programs measured on Skraj lasu), D-428, D-429, D-483 (whole, next to the entries changed), D-425 (the size rule), the mentions of reference programs in D-64, D-387, D-478 (by search).
- Git history for the table: `git log -S` of each program, commits `62b73c35`, `6955a494`, `5287a987`, `0c784aec`, and the records in the history (`4a8e6f3b`: the executor-1 report and plan of the instrument's cycle; `f016ee5c`: the executor-11 report of `rana-i-opatrunek`), read in part by search.
- `tests/sim/first-map-balance.test.mjs`, `new-account-first-pass.test.mjs` (heads), `tests/balance/progression-character.test.mjs` and `progression-feed.test.mjs` (the helpers I changed), `balance/overlay.mjs`, `balance/character.mjs`, parts of `balance/cli.mjs`, `src/browser/sim/data/skills.ts` (the branch „Ucisk” and the skill's levels), `.the-way/elements/decisions/examples.md` and WAY-03.

## Working copies

- `.runs/correction-1-a/`: the runner `run-files.sh`, the commit messages, the logs of the runs, the list of first commits, the probe. Removed whole (`rm -rf` by the full path); the probe and its output are kept beside this report as `correction-1-a-probe-counting.mjs` and `.txt`.
- No worktree, clone or screenshot was made. No file went into the session's scratch directory or the system's temporary directory. `npm run build` rewrote `dist/` as the product does.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for „best program”, „best reference program”, the names of the two programs of item 4, „three bandages”, „bandage in each pocket”, and the numbers of Slice 17 („≈ 6 z 16”, „≈ 9 z 25”, „900 minut”, „Piętnaście godzin”, „Osiem godzin”, `streak: 900`, `ambientTemperature: 4`, the moments `1760000801000` and seed `1655193133`, `forestClearcutStay` in tests).

- Changed: `balance/progression.mjs` (head comment, the sentence under the first table, the docs of `measureFrom`, `comparisonOf`, `measureProgression`), `balance/cli.mjs` (the usage of `--programs`), the guidelines of the instrument, both copies of the skill, the comments of `forestClearcutMaker` and `forestLairClub`, the doc of `withMadeUp` in `progression-character.test.mjs`.
- Not changed, still true: `balance/players/edge-daily-best.json` („plays the best reference program found for each map” — the campaign's own list, not the mode `progression`); the comments of the agreement, check-map, pieces and acceptance tests that say „the best program” of a map in their own sense; `876484c6` (above); the skill's „40 programs” and its timing.
- Named, not mine to change: the request's description (`request.md`) states the five changed maps and D-388's change; the orchestrator rewrites it. The skill's section „Timing” gives the time of a full `progression` with every program counted everywhere; the rule leaves that time as it was, since every program is still measured on every map.

## Defects left uncorrected

- `tests/sim/reference-programs.mjs:1-6`, the head comment, names `REFERENCE_PROGRAMS` as what the file holds and not the two lists beside it (`REFERENCE_PROGRAM_NEEDS` before this change, now `REFERENCE_PROGRAM_MAPS` too); each list has its own comment.
- No glossary entry „reference program”, though D-427, D-428, D-438, D-448, D-468 and D-477 use the term with a meaning of the product.

## Unread material

- `.runs/task-cycles/sciany-drabiny/reports/executor-17-report.md`: lines 1-449 read; the rest of its appendix (the rows of the maps after Las — głębiej) only by search for Zbocze and Skraj lasu rows (and those of `executor-16-probe-ladder-500.md`).
- `executor-14-report.md`, `executor-15-report-2.md`, `executor-16-report.md`, `executor-12-report.md`, `executor-11-report.md`: not read; the programs' evidence came from the commits, comments and the records above.
- `guidelines/testing.md`: lines 173-249 (the rows of the table of trust boundaries) not read; a search for „balance” and „reference” found no line there.
- The method's reading of the foundation: I did not run `elements/common/decision_index.py`; I read whole the entries the handoff names (D-427, D-438, D-448, D-468, D-477) and the neighbours above.

## Searches not found or unclear

- The handoff says „The result for the maps already on main is meant to be what main printed”: the rule cannot give that alone, because programs written in this task for Pustkowie and for Las — wyręb (which stands before Pustkowie in the data) count on Pustkowie, and the Otul program P27 that solved Skraj lasu in 100 % is written for Las — głębiej, so Skraj lasu's best share falls; what main printed (PR 195) was measured with 30 programs and another instrument.
- No map is named for P14 and P15 (`measureFireOnly`, `measureFireOnlyWithSticks`) in their name, comment or any test; Las is taken from the notes of Las they came with.
- The remark's „berries 0.5 and 0.3/0.25/0.3 as they were” does not match main for the rungs: main gives them no berries of their own, so they lay Las — głębiej's 0.5.
