# Executor report — Slice 10 (the rungs of Martwa strefa and of Las — jar)

**Status:** done

Two lines of two rungs each: `deadZone2`, `deadZone3` (Martwa strefa II, III) and `forestRavine2`, `forestRavine3` (Las — jar II, III). No line was shortened; no map already in the game changed a number or a share because of the slice. Every map of the full run on the slice's head reads `yes` in both columns (27 maps).

## Commits and files

- Commit `0672fc13` on `task/stopnie-drabiny` (base `ac7c1b8e`): `feat: :sparkles: add the rungs Martwa strefa II and III and Las — jar II and III, each line of two rungs`
- `src/browser/sim/data/maps.ts`: +44 / -0 (four rows and two comments, at the end of the data, in the order `forestLair`, `forestRavine`, `deadZone`, `deadZone2`, `deadZone3`, `forestRavine2`, `forestRavine3`)
- `tests/sim/data.test.mjs`: +28 / -3 (regions, order, openers, names and completion texts, the shared-parts case; the case now also asserts that a rung suppresses what its opener suppresses, which the Martwa strefa rungs need)
- `tests/sim/catalog-maps.test.mjs`: +10 / -10 (the two rungs of Las — jar hold mushrooms and herbs as Las — jar does)
- `tests/invariants/test_map_run_tiles.py`: +30 / -2 (`MAP_RESOURCES` rows of the four rungs; the driver's solved maps get `deadZone`, `deadZone2`, `forestRavine2`; the docstring)
- `tests/invariants/test_content_identifiers.py`: +4 / -0 (`ENTRIES` rows)
- `tests/sim/reference-programs.mjs`: not changed (see "Programs added")
- Copy of the two tables of the full run: `.runs/task-cycles/stopnie-drabiny/reports/executor-10-progression.md`

## The numbers of the rungs

Each row gives only what differs from its opener; every resource (all with density above 0), the creature, the grid, the entrance, the heat of 37 °C (Martwa strefa) or 7 °C (Las — jar), the step (5 min), the caps and the suppressed skills (`suppresses`, Martwa strefa's six spell trees) are the opener's.

| Rung (identifier, name) | Opener | Numbers that differ | Opener's value |
|---|---|---|---|
| `deadZone2`, Martwa strefa II | `deadZone` | wolf chance 0.036 per minute, cooldown 28 min, streak 570, 4 attacks to beat | 0.034, 29, 540, 3 |
| `deadZone3`, Martwa strefa III | `deadZone2` | wolf chance 0.040, cooldown 26 min, streak 600, 5 attacks | 0.036, 28, 570, 4 |
| `forestRavine2`, Las — jar II | `forestRavine` | fox chance 0.020, cooldown 70 min, streak 570, 3 attacks | 0.015, 90, 540, 2 |
| `forestRavine3`, Las — jar III | `forestRavine2` | fox chance 0.021, cooldown 66 min, streak 600, 4 attacks | 0.020, 70, 570, 3 |

Sentences written by hand (all three in each row): completion texts „Martwa strefa II rozwiązana”, „Martwa strefa III rozwiązana” (feminine ending of the opener's own text), „Las — jar II rozwiązany”, „Las — jar III rozwiązany”; the solving sentence and the short sentence carry the streak and the attacks of the row, in words as the other rows do.

No creature changed, no resource has density 0, no old map changed a number.

## Length of the lines

Both lines have **two** rungs, as the Goal aims. Neither is shortened. I did not measure a third rung of either line: the second rung of Martwa strefa already stands at 31 % best share and its first rung's margin is 18 runs of 500, and the second rung of Las — jar stands at 82 %; the Goal aims at two, so I stopped at two.

## Each rung retuned or line shortened for an old map

None needed. The rungs stand after every map of the game, so they cannot change the character of any map before them (D-438); the only maps measured with what they give are the rungs after them (Las — jar II and III with the practice of Martwa strefa II and III). Check: a diff of both tables against `executor-8-progression.md` (the last full run, before the price of „Ucisk” moved) shows only: Las — matecznik 54.8 % → 81.2 % and Martwa strefa 45.4 % → 50.8 % in the second table, and in the first table the rows of P40 on Las — matecznik, P29 and P40 on Las — jar, and P40 on Martwa strefa. All of those come from the price of „Ucisk” (Slice 9: the characters of the maps after the maps that give the practice buy the branch) and from nothing of this slice; Las — jar's own best (99.8 %) and its margin (63) are unchanged, Las — matecznik's 81.2 % equals Slice 9's report.

## Margins of every map in runs of 500 (the opener's best share less the map's best share with the opener's character, times 500)

From the full run on the committed data (`executor-10-progression.md`; margins computed as the baseline file shows, with `.runs/executor-7/margins.py`).

| Map | Opener | Opener's best share | Best share with the opener's character | Margin | Margin at the base |
|---|---|---|---|---|---|
| Las | Skraj lasu | 97 % | 71.8 % | 126 | 126 |
| Las — głębiej | Las | 94 % | 92.8 % | 6 | 6 |
| Las — wataha | Las — głębiej | 92.8 % | 46.6 % | 231 | 231 |
| Las — głębiej II | Las — głębiej | 92.8 % | 90 % | 14 | 14 |
| Las — głębiej III | Las — głębiej II | 90 % | 81.8 % | 41 | 41 |
| Las — głębiej IV | Las — głębiej III | 81.8 % | 68.2 % | 68 | 68 |
| Las — wyręb | Las — głębiej IV | 68.2 % | 53.2 % | 75 | 75 |
| Las — wyręb II | Las — wyręb | 84 % | 80.2 % | 19 | 19 |
| Pustkowie | Las | 94 % | 86.4 % | 38 | 38 |
| Pustkowie — legowisko | Pustkowie | 100 % | 98 % | 10 | 10 |
| Pustkowie — legowisko II | Pustkowie — legowisko | 98 % | 94.8 % | 16 | 16 |
| Pustkowie II | Pustkowie | 100 % | 96.2 % | 19 | 19 |
| Pustkowie III | Pustkowie II | 96.2 % | 91.8 % | 22 | 22 |
| Zbocze | Las — głębiej | 92.8 % | 81.8 % | 55 | 55 |
| Zbocze — grań | Zbocze | 97.4 % | 63.8 % | 168 | 168 |
| Zbocze — grań II | Zbocze — grań | 99.2 % | 95.6 % | 18 | 18 |
| Zbocze — grań III | Zbocze — grań II | 95.6 % | 90.8 % | 24 | 24 |
| Zbocze II | Zbocze | 97.4 % | 87.4 % | 50 | 50 (Slice 8) |
| Zbocze III | Zbocze II | 98.6 % | 93.2 % | 27 | 27 (Slice 8) |
| Las — matecznik | Las — wataha | 46.6 % | 0 % | 233 | 233 |
| Las — jar | Las — wataha | 46.6 % | 34 % | 63 | 63 |
| Martwa strefa | Las — jar | 99.8 % | 50.8 % | 245 | 272 (see above) |
| **Martwa strefa II** (new) | Martwa strefa | 50.8 % | 47.2 % | **18** | — |
| **Martwa strefa III** (new) | Martwa strefa II | 47.2 % | 31.2 % | **80** | — |
| **Las — jar II** (new) | Las — jar | 99.8 % | 93.8 % | **30** | — |
| **Las — jar III** (new) | Las — jar II | 93.8 % | 82.4 % | **57** | — |

Every map of the run reads `yes` in „Can be solved” and in „Harder than the opener”; 27 maps stand in the data (23 + 4). The thinnest margins stay Las — głębiej (6) and the legowisko (10); Martwa strefa II (18) is among the thin ones, with Zbocze — grań II (18) and Las — wyręb II (19). The margins at the base are those of the baseline file or of the earlier slices' reports; Zbocze II's 50 is the number Slice 8 left (the Slice 7 report had 28 before the wolves changed).

## Time of the full run

`npm run --silent balance -- progression --out .runs/executor-10/progression.md` on the committed data: started 22:00:48, ended 22:23:15, **22 min 27 s**, exit 0, 19 threads (the default), nothing else of mine ran beside it. Over 15 minutes. Saw: the default is 19 threads; I saw nothing of whether more threads would shorten it (the instrument's measurement of one map waits for every map before it, per the skill). Narrow tuning runs (`--maps` of the four rungs, seeds 1-100) took 20 minutes at 18 threads (while a duplicate of the same run, started by mistake, took half the machine for the first 15 minutes) and 38 minutes for three side by side at 6 threads each: about 12 minutes of the whole machine per run of 100 seeds, because each map of the data is measured before the narrowed ones. No gate ran beside them.

## Tuning (how the numbers were found)

Tool: the copy of Slice 7's `tune.mjs` (an overlay of the four rows' numbers; `.runs/executor-10/`), seeds 1-100.

- First numbers (`r0`: Martwa strefa II 0.04 / 25, streak 570, 4 attacks; III 0.046 / 22, 600, 5; Las — jar II 0.02 / 70, 570, 3; III 0.025 / 55, 600, 4): on 100 seeds the best shares were 5 % and 1 % (Martwa strefa rungs; the opener 15 %) and 94 % and 53 % (Las — jar rungs; the opener 100 %). Too steep for both lines.
- Round 2 (A, B, C): the rate alone (0.036 / 28 and 0.038 / 27) gave 10 % and 7 %; the streak alone (570, 600) 12 % and 10 %; the number of attacks to beat alone (4 and 5) gave **exactly the opener's share** (15 %, not harder) for Martwa strefa, and the same share as 3 attacks for Las — jar III. So the number of attacks to beat does not make a rung harder here (the wolves and the foxes come often enough); it only grows with the streak, as the text of the row says.
- Round 3 (D, E, F) on the Las — jar rungs: rung III at 0.021 / 66, 600 gave 80 % (margin 70 on 100 seeds), 0.0215 / 64 gave 76 %, 0.0205 / 68 gave 88 % (margin 30). Chosen: rung III 0.021 / 66, 600 (full run 82.4 %, margin 57). For Martwa strefa the choice was the rate 0.036 / 28 with the streak 570 for II and 0.040 / 26 with 600 for III (III's number was not run as a 100-seed variant; it was set between F's and `r0`'s, and the full run was the first to measure it).
- **The 100-seed runs misread Martwa strefa.** On seeds 1-100 the opener Martwa strefa read 15 % (best P41), while the full run on 500 seeds reads 50.8 % (best P40 `forestLairClub`; on 1-100 the same program read 4 %). So the margin of Martwa strefa II was read as 35 on 100 seeds and came out 18 on 500, and III read 15 and came out 80. I did not find the cause (a guess: the stock of P40's take list is brought out by manual runs on the same few seeds, so a run of 100 seeds changes which programs hold their stock). The numbers I tuned for Martwa strefa are therefore set from the 100-seed run and checked by one 500-seed run, which passes; the first rung's margin is thinner than I would have chosen (see Choices).

## Programs added

None. The best program of each rung is one that already counts on it: `forestLairClub` (P40) on the Martwa strefa rungs (50.8 / 47.2 / 31.2 %), `slopeBandages` (P42) on both Las — jar rungs (99.6 → 93.8 → 82.4 %). `REFERENCE_PROGRAM_MAPS` and `REFERENCE_PROGRAM_NEEDS` are unchanged (42 programs). The simulation's tests that write out the maps (`data.test.mjs`, `catalog-maps.test.mjs`, the two invariant tests) are extended.

## Checks

Commands and exit codes (cwd the worktree root); logs in `.runs/executor-10/`.

Failing first (written after the data rows, as in Slice 7, and seen red by putting the base `maps.ts` of `ac7c1b8e` back for a moment, restored before the commit):
- `npm test -- tests/sim/data.test.mjs` with the base data — exit 1 (deep-equal on the regions, the order, the openers).
- `npm test -- tests/sim/catalog-maps.test.mjs` the same — exit 1 (`Cannot read properties of undefined (reading 'resources')`).
- `npm test -- tests/invariants/test_map_run_tiles.py` the same — exit 1 (driver exit 1: `no map deadZone2` to send to); and the base test file of `HEAD` with the new data — exit 1, the tripwire „the data gives the game map 'deadZone2', which MAP_RESOURCES … does not hold”.
- `npm test -- tests/invariants/test_content_identifiers.py` with the old test file and the new data — exit 1, the tripwire „the data gives the map 'deadZone2' named 'Martwa strefa II', which ENTRIES … does not hold”; with the new test file and the base data it passes (exit 0), by design, since the tripwire reads the data.

Passing, on the committed files:
- `npm test -- tests/sim/data.test.mjs` — exit 0 (66 pass)
- `npm test -- tests/sim/catalog-maps.test.mjs` — exit 0 (3 pass)
- `npm test -- tests/sim/discovery.test.mjs` — exit 0 (`first-exploration-discovery` holds on the new maps)
- `npm test -- tests/sim/rules.test.mjs` — exit 0
- `npm test -- tests/sim/suppression.test.mjs` — exit 0
- `npm test -- tests/sim/saved-game-suppression.test.mjs` — exit 0
- `npm test -- tests/invariants/test_map_run_tiles.py` — exit 0
- `npm test -- tests/invariants/test_content_identifiers.py` — exit 0
- `npm test -- tests/balance/progression.test.mjs` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` (run through PowerShell) — exit 0, "0 errors"
- `npm run --silent balance -- progression --out .runs/executor-10/progression.md` — exit 0 (above)
- Also, each exit 0: `tests/balance/agreement.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/sim/dead-zone-program.test.mjs`, `tests/sim/suppression-effects.test.mjs`, `tests/sim/suppression-reasons.test.mjs`, `tests/sim/acceptance.test.mjs`; `npx prettier --check` and `npx eslint` of `maps.ts`, `data.test.mjs`, `catalog-maps.test.mjs`; `ruff format --check` and `ruff check` (config `ruff.toml`) of the two Python tests.

Not run: the product's full gate (`npm test` with no file), held back by the handoff; `.the-way/instruction-files/check_instructions.py` (not in the slice's *Checks*, and not run by `npm test -- <file>`). The handoff's *Checks* list `npm test -- tests/sim/saved-game-suppression.test.mjs` etc.; each was run.

**Tests the slice leaves failing, as its Goal announces**, with their result after my change (I did not re-run them on the base `ac7c1b8e`; the counts equal those Slice 7 reported after its change, which Slices 8 and 9 did not touch, so I take them as the base's):
- `tests/view/map-lines.test.mjs` — exit 1 (17 pass, 1 fail)
- `tests/view/catalog-lines.test.mjs` — exit 1 (11 pass, 6 fail)
- `tests/view/map-catalog.test.mjs` — exit 1 (11 pass, 4 fail)
- `tests/view/end-window-lines.test.mjs` — exit 1 (11 pass, 1 fail)
- Not named by the Goal, fails by plan (Slice 18): `tests/view/maps-screen.test.mjs` — exit 1 (53 pass, 1 fail).

## Own-work check

- Requirement most likely not met: „every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener”, and „the maps already in the game keep their numbers (To do 3, row 2)”. The rungs stand after every map of the game, but Martwa strefa's best share is low and the 100-seed tuning misread it (above).
- Check: the full 500-seed run on the committed data, all maps, every reference program, no overlay; both tables read, margins computed as the baseline file does (`f1-margins.md`), and a script diff of both tables against Slice 8's full run (`executor-8-progression.md`).
- Showed: all 27 rows `yes`; the four new rungs at margins 18, 80, 30 and 57; every old map equal to the base's except the rows the price of „Ucisk” moved (Las — matecznik, Martwa strefa, and the P29/P40 rows of Las — jar), none of them reached by a number of mine.
- A second requirement, „no rung gives a resource the density 0, and a rung of Martwa strefa takes the suppressed skills of its opener”: the shared-parts case covers the four rungs (`density > 0`, same kinds of solving condition, and now `suppresses` equal to the opener's); the walk shows the card of Martwa strefa II with the six lines „gasi: Rzucanie czaru …” as Martwa strefa's. The break it catches: a rung whose composition dropped the suppression, or a later retune that sets a density to 0. I did not run the `suppresses` assertion red against a broken composer (it would need a change of `composeRung`; the data hold no such row).
- A third, „the rungs of Las — jar lay mushrooms and herbs as Las — jar does”: `catalog-maps.test.mjs` holds the five maps' lists, and the lists of the three Las — jar maps in order; seen red with the base data. The Co daje view in the running game lists Las — jar II and III under grzyb and zioło.
- Mutation in my head: a wrong completion text of a rung — caught by the literals of the names test; a rung opened by the wrong map — caught by the `openedBy` assertions and the order; a missing `MAP_RESOURCES` or `ENTRIES` row — caught by the two tripwires (seen red); rung numbers that make it easier than its opener, or unsolvable — **not caught by any test of the repository, by design** (D-449): the check is the instrument's full run, reported here.

## Walk of the running product (`walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `https://127.0.0.1:65364` (`npm run local`, since stopped: "Local starts stopped: 1"), a made-up account `walk10@example.test`; three states composed with a copy of Slice 7's `compose.mjs` and sent by the skill's PUT (`200 {"revision":1}`, 2, 3): (X) every map before Martwa strefa solved; (Y) plus Martwa strefa and Las — jar II; (Z) plus Martwa strefa II and Las — jar III.

What the change alters, in the player's words: four new maps stand in the catalog of Mapy, in the regions Las and Pustkowie, after the maps already there: „Martwa strefa II” and „III” (more wolves, sooner, a longer streak, no spells) and „Las — jar II” and „III” (more foxes, sooner, a longer streak); each has a card and can be entered. Shared code touched: the maps' data read by the catalog (`Dokąd`, `Co daje`, `Postęp`), the card, the opening rule, the map run.

| Case | By what | Verdict |
|---|---|---|
| With Las — jar solved only (X), Las — jar II and Martwa strefa stand open; the regions read „Las · 11 z 13” and „Pustkowie · 5 z 8”; the header „24 poznane · 22 rozwiązane” | screen Mapy, text of the page | passed |
| Card of Las — jar II: „odsłania ją Las — jar”, 570 min, 3 to beat, the fox „2 % szansy na minutę, 70 min spokoju …”, the six resources of Las — jar with mushroom and herb | same, state X | passed |
| Card of Martwa strefa (unchanged): 540 min, wolf 3,4 % / 29 min, four resources, six lines of „Odbiera” | same, state X | passed |
| With Martwa strefa and Las — jar II solved (Y), Martwa strefa II and Las — jar III open; card of Martwa strefa II: „odsłania ją Martwa strefa”, 570 min, 4 to beat, wolf „3,6 % … 28 min”, the four resources, the same six lines of „Odbiera” (the suppression stays) | same, state Y | passed |
| Card of Las — jar III: „odsłania ją Las — jar II”, 600 min, 4 to beat, fox „2,1 % … 66 min”, the six resources | same, state Y | passed |
| In `Postęp` the Las group stands as … Las — matecznik, Las — jar, Las — jar II, Las — jar III, and the Pustkowie group as … Martwa strefa, Martwa strefa II, Martwa strefa III (III not yet open, shown as open circle); the headers read „Las · 13 z 13” and „Pustkowie · 7 z 8” | tab „Postęp”, state Z | passed |
| In `Co daje` mushrooms and herbs list Las — wataha, the three of Zbocze and Las — jar, Las — jar II, Las — jar III; moss and fibre list the rungs of Martwa strefa and of Las — jar in the data's order, with Martwa strefa III (not solved) last | tab „Co daje”, state Z | passed |
| Entering Martwa strefa III: the map run opens at `#/postac/1/przejscie`, „Martwa strefa III”, „Passa 2/600”, „Pokonane napaści 0/5”, 37,0 °C „nie stygnie”, the sentence „Czeka — żadna reguła nie pasuje”; no entry refused | click on „Wejdź: Agent, mapa Martwa strefa III” | passed |
| No console error during the walk (the two errors at the login card are the ordinary 401 and the favicon) | `playwright-cli console error` — 0 errors | passed |
| Side observation | — | the row of Las — jar II reads „570 min” where the others read whole hours (the existing rule of the card: a streak that is no whole number of hours reads in minutes), as Slice 7 noted for its rungs; nothing wrong |

What I did not check: the phone layout (360 px) of the new rows and cards (the names are no longer than the existing „Las — jar” plus a numeral and no code of the view changed); the completion of a map by playing (not played, the instrument measures it); the end-of-run window after a completion of Las — jar or Martwa strefa (Slice 15's: it should show „Otwarte: Martwa strefa →” and „Otwarte: Las — jar II →”), whose test fails by plan; whether a character in Martwa strefa II really lacks its spells in a fight (the data test holds the inheritance and the card shows the suppression; the simulation's own suppression tests pass); `ui_check.md` not read (no screen or style changed). The requirements left to later slices: the four view tests above (Slices 12-15) and `maps-screen.test.mjs` (Slice 18). Errors outside the task's scope: none observed.

## Choices

- **Both lines of two rungs.** Rejected: a line of three for Las — jar (the third rung would sit near 70 % and the step from 82 % is small); a third for Martwa strefa (the shares are already 47 % and 31 %). Cost if wrong: one rung fewer than a line of three would give.
- **The number of attacks to beat grows with the streak** though it does not change the difficulty (round 2 above). Rejected: leaving the opener's count (the card would then say „3 do pokonania” on three maps of one line). Cost if wrong: none for the measure; the sentence promises one more wolf that the character beats anyway.
- **Martwa strefa II is only 18 runs of 500 from its opener** (47.2 % against 50.8 %). I did not retune it after the full run: another full run costs 22 minutes, the margin is the size of the thin margins the earlier slices accepted (18, 19), and the verdict reads `yes`. A harder first rung would shrink the step of III against II (80 now). If the reviewer wants a flatter line, the rate of II (0.036 / 28) is the number to raise. Cost if wrong: a noisy flip of the check on a later change of the character (a change of the price or of a program of an earlier map moves Martwa strefa by points, as the price of „Ucisk” just did, 45.4 → 50.8 %).
- **No program written for the rungs.** The existing best programs carry both lines; the tuning does not need a program that counts on a rung. Rejected: a program for Martwa strefa II and III (the best share is 47 % and 31 % already, so no solving is missing).
- **Comments in the data** on the two lines (how they grow, where they stand); no number of the moment in them beyond what the row shows.
- **`suppresses` asserted in the shared-parts case** of `data.test.mjs` for every rung of the game, not for the Martwa strefa rungs alone: the sentence is D-464's („takes all the rest from that map”), and the assertion costs one line.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/slice.md` and `walkthrough.md` (named by `SKILL.md`); `reports/executor-7-report.md` and `reports/executor-9-report.md` (for the method of Slices 7 and 9); `.runs/executor-7/tune.mjs`, `compose.mjs`, `margins.py`, `s2.sh` (copied to `.runs/executor-10/`), `.runs/task-cycles/stopnie-drabiny/reports/executor-8-progression.md` and `executor-9-lair.md` (the base tables for the diff).
- Listed the reference programs with their maps and needs through a one-line `node` import of `tests/sim/reference-programs.mjs` to read the labels `P40`, `P41`, `P42`; no program read in full.
- Read D-485 by its heading only (see Unread material); ran `git show` of the base `maps.ts` and of the base tests for the red runs.

## Other places that state what changed

Searched for: `deadZone`, `Martwa strefa`, `forestRavine`, `Las — jar`, counts of maps („23 maps”, „twenty-three”, „27”) across the repository outside `.runs`, `.the-way`, `node_modules`, `dist`.

Changed in the files of my *Change*: the five files above.

Found outside my *Change*, named, not changed:
- `foundations/decisions.md`, D-466 (*Verification*, line 6373): the order of the game's data ends „… Las — matecznik, Las — jar, Martwa strefa” and lacks every rung since Slice 4. Written by Slice 17.
- `.claude/skills/loop2-balance/SKILL.md:42-50` and `.agents/skills/loop2-balance/SKILL.md:42-50`: the list of the game's maps for `--map` names `forestRavine` and `deadZone` and lacks the four new rungs (and the earlier rungs). Slice 17.
- `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs`, `end-window-lines.test.mjs`: write out the order of the data, the counts of a region or the buttons after a completion and fail now (Slices 12-15, as announced); `tests/view/maps-screen.test.mjs` (Slice 18). `tests/view/suppressed-pick.test.mjs` names Martwa strefa and passes.
- No count of the maps in a sentence outside the data.

## Unread material

- `foundations/decisions.md`: D-438, D-448, D-449, D-464, D-465, D-466 and D-427 read whole; D-485 not read (found by its heading, line 6381; the Goal quotes its rule and nothing of my change needed more).
- `guidelines/testing.md`: read lines 1-199 and 250-509; lines 200-249 (the end of the table of trust boundaries) not read, since nothing of the slice touches a trust boundary.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`: read whole. `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`: read whole.
- `foundations/invariants.md` content-identifiers (236-246), map-run-tiles (297-307), first-exploration-discovery (1388-1396), function-and-file-size (1428-1436): not read; I read the docstring of `tests/invariants/test_map_run_tiles.py` (lines 1-70) and ran the invariants' tests.
- `tests/sim/data.test.mjs`: read lines 90-210, 395-505 and the blocks I edited, not the whole file (about 2000 lines). `tests/sim/reference-programs.mjs`: not read (listed by the import above).
- `.runs/task-cycles/stopnie-drabiny/task.md`: lines 20-138 read; lines 1-19 not. `reports/baseline-margins.md`: read whole; `baseline-progression.md`: not read.
- `.claude/skills/loop2-scene-art/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`: not read (no picture, effect or screen was changed).

## Searches not found or unclear

- The handoff's range for D-427 (`13341-13357`) held; its Read passage gives `13326-13341`; I used the handoff's.
- The Goal says the rungs of Las — jar are measured with the practice of the rungs of Martwa strefa before them: the instrument's second table measures each rung with the character of its opener, so the Las — jar rungs' verdict does not use that practice; the first table (the own character) does. Not a mismatch of the data, only how the two columns read.
- The 100-seed tuning runs misread Martwa strefa (the opener's best read 15 % on 1-100 and 50.8 % on 1-500, with a different best program); cause not found (see Tuning). It matters for anyone who tunes the Martwa strefa line on a narrow run.
- Executor 9's report says `python` is not found from the Bash tool; here it was found (Bash ran `python` scripts) and the foundation check ran through PowerShell as before.
- `rg` is not installed on this computer; searches were made with the Grep tool and `git grep`.
- The first tuning command, started with a `( … ) &` subshell in a background Bash call, was not killed when the call ended and ran besides its re-run; I stopped the duplicate by process number. Both wrote the same file (`r0.out`); the surviving run's table is the one read.

## Working copies

- `.runs/executor-10/` (ignored by git) stands: the measurement files (`r0.out`, `rA`…`rF.out`, `f1.md` equivalents `progression.md`, `f1-margins.md`, logs), the overlays `ov/`, the scripts `tune.mjs`, `run.sh`, `full.sh`, `compose.mjs`, `mksend.sh`, `card.sh`, the copy `maps.new.ts` of the committed data, `new-*.py` (copies of the new test files used for the red runs), logs of the checks and the walk's texts. They are the evidence of the numbers above and are left for the cycle to remove.
- `.playwright-cli/` deleted; the Playwright session closed and `npm run local:stop` ended the start (1 start stopped); its database directory under `.runs/local-start/` stays until the next start removes it. The base `maps.ts` and test files put back for the red runs were restored before the commit (`git status` clean).

## Defects left uncorrected

- none observed in the slice's scope.
