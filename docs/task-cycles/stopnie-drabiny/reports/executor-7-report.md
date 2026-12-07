# Executor report — Slice 7 (the rungs of Zbocze — grań and of Zbocze)

**Status:** done

Two lines of two rungs each: `slopeRidge2`, `slopeRidge3` (Zbocze — grań II, III) and `slope2`, `slope3` (Zbocze II, III). No line was shortened; no map already in the game changed a number or a share.

## Commits and files

- Commit `1ba14451` on `task/stopnie-drabiny` (base `e49f995e`): `feat: :sparkles: add the rungs Zbocze — grań II and III and Zbocze II and III, each line of two rungs`
- `src/browser/sim/data/maps.ts`: +49 / -0 (four rows and two comments, between `slopeRidge` and `forestLair`; data order `slope`, `slopeRidge`, `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3`, `forestLair`, D-466)
- `tests/sim/data.test.mjs`: +27 / -2 (regions, order, openers, names and completion texts, the shared-parts case incl. "no density 0"; the title of the openers case)
- `tests/sim/catalog-maps.test.mjs`: +17 / -13 (the rungs of Zbocze hold mushrooms and herbs as Zbocze does, in the same order of the list)
- `tests/invariants/test_map_run_tiles.py`: +26 / -2 (`MAP_RESOURCES` rows of the four rungs; the driver's solved maps get `slopeRidge`, `slopeRidge2`, `slope2`, the openers of the new rows; the docstring)
- `tests/invariants/test_content_identifiers.py`: +4 / -0 (`ENTRIES` rows)
- `tests/sim/reference-programs.mjs`: not changed — no program was written (see "Programs added").
- Copy of the two tables of the full run: `.runs/task-cycles/stopnie-drabiny/reports/executor-7-progression.md` (copy of `.runs/executor-7/f1.md`, the run on the committed data).

## The numbers of the rungs

Each row gives only what differs from its opener; every resource (all with density above 0), every attacker's creature, the grid, the entrance, the step (8 min), the caps and the kinds of solving condition are the opener's. The stones in the backpack stay: `backpackItem` = 10 stones in `slope2` and `slope3`; the rungs of the grań have no stones, as their opener has none.

| Rung (identifier, name) | Opener | Numbers that differ | Opener's value |
|---|---|---|---|
| `slopeRidge2`, Zbocze — grań II | `slopeRidge` | ambient temperature -25 °C, streak 570 | -20 °C, 540 |
| `slopeRidge3`, Zbocze — grań III | `slopeRidge2` | ambient temperature -28 °C, streak 600 | -25 °C, 570 |
| `slope2`, Zbocze II | `slope` | ambient temperature 0 °C, wolf chance 0.008 per minute, cooldown 180 min, streak 540 | 7 °C, 0.004, 240, 480 |
| `slope3`, Zbocze III | `slope2` | ambient temperature -2 °C, wolf chance 0.014 per minute, cooldown 100 min, streak 570 | 0 °C, 0.008, 180, 540 |

Sentences written by hand (all three of each row are in the data): completion texts „Zbocze — grań II rozwiązane”, „Zbocze — grań III rozwiązane”, „Zbocze II rozwiązane”, „Zbocze III rozwiązane” (neuter ending of the openers' own texts, as in Slice 6).

No creature changed; no resource has density 0; no old map changed a number.

### The stone count is not changed (a choice)

The handoff says a rung of Zbocze keeps the stones, "their count a number it may change" (D-464). I kept it at 10. First tries had 12 and 14 stones: `slope2` then had **best share 0 %** (first run, `.runs/executor-7/t1.out`, 100 seeds, `slope2: best 0 (P1)`), because the one program that solves Zbocze, `slopeStoneCarrier` (P37), keeps exactly ten (`itemBelow("stone", 10)` in its rules), so no reference program solved it. A count above ten would need a program written for the rung; I judged the cold and the wolf enough to order the rungs and chose not to add programs (Slice 8 and later slices may add the rungs' programs where they want them). Cost if wrong: the rungs differ from their opener by no new pile of stones, only by cold, wolf and streak.

## Length of the lines

Both lines have **two** rungs, as the Goal aims. Neither line is shortened.

## Each rung retuned or line shortened for an old map

None needed. No rung overturned the check of a map after it: in the full run every old map's rows of both tables are identical to Slice 6's (`executor-6-progression.md`), checked by a diff of the first table's rows and the second table (below). The practice of Zbocze's rungs did not move the character of Las — matecznik (still 17 manual runs for its stock, 54.8 % best share), Las — jar or Martwa strefa.

## Tuning (how the numbers were found)

Tools: copies of Slice 6's `tune.mjs` and `s2.sh` (a wrapper) with overlays of the rung rows (`.runs/executor-7/ov/*.json`), seeds 1–100, 6 or 18 threads, three runs side by side; the final numbers were confirmed by one full 500-seed run.

- First numbers (`t1.out`): grań II -22 °C / 570, grań III -24 °C / 600 gave margins of 10 and 25 runs of 500 on 100 seeds (both `yes`); the stone rungs with 12 and 14 stones were unsolvable (above).
- `slope2` with ten stones (100 seeds, opener's best 97 %, share of P37 with the character built for Zbocze): 5 °C and a wolf 0.006 / 200 → 98 % (not harder); 3 °C → 96 %; stone density 0.2 → 95 %; **0 °C with a wolf 0.008 / 180 → 93 %** (margin 20); -4 °C → 84 %; 5 °C with a wolf 0.012 / 120 → 92 %. Chosen: 0 °C with the wolf 0.008 / 180.
- `slope3` (opener `slope2`, its character): the cold alone does not move P37, since the character built for the rung before holds the practice that keeps it warm: -4, -2, -6 °C → 98 %, -8 °C → 98 %, -12 °C → 96 %; the wolf does: 0 °C with 0.014 / 100 → 94 % (margin 25). Chosen: -2 °C with the wolf 0.014 / 100 (not measured as a 100-seed variant; the full run gave 94.4 %, margin 22).
- Grań rungs: -22/-24 → 96 / 91 %; -25/-28 → 91 / 85 %; -24/-27 → 91 / 88 %; -26/-30 → 90 / 84 % (100 seeds). Chosen: -25 and -28; the full run gave 95.6 % and 90.8 % (margins 18, 24 on 500 seeds), thinner than the 100-seed run showed (the 100-seed margins were 35 and 30): small samples are noisy at this size.

## Margins of every map in runs of 500 (the opener's best share less the map's best share with the opener's character, times 500)

From the full run on the committed data (`executor-7-progression.md`); the base is Slice 6's `executor-6-report.md`.

| Map | Opener | Opener's best share | Best share with the opener's character | Margin | Margin at the base |
|---|---|---|---|---|---|
| Las | Skraj lasu | 97 % | 71.8 % | 126 | 126 |
| Las — głębiej | Las | 94 % | 92.8 % | 6 | 6 |
| Las — wataha | Las — głębiej | 92.8 % | 46.6 % | 231 | 231 |
| Las — głębiej II | Las — głębiej | 92.8 % | 90 % | 14 | 14 |
| Las — głębiej III | Las — głębiej II | 90 % | 81.8 % | 41 | 41 |
| Las — głębiej IV | Las — głębiej III | 81.8 % | 68.2 % | 68 | 68 |
| Las — wyręb | Las — głębiej IV | 68.2 % | 53.2 % | 75 | 75 |
| Las — wyręb II | Las — wyręb | 84 % | 75.4 % | 43 | 43 |
| Pustkowie | Las | 94 % | 86.4 % | 38 | 38 |
| Pustkowie — legowisko | Pustkowie | 100 % | 98 % | 10 | 10 |
| Pustkowie — legowisko II | Pustkowie — legowisko | 98 % | 94.8 % | 16 | 16 |
| Pustkowie II | Pustkowie | 100 % | 96.2 % | 19 | 19 |
| Pustkowie III | Pustkowie II | 96.2 % | 91.8 % | 22 | 22 |
| Zbocze | Las — głębiej | 92.8 % | 81.8 % | 55 | 55 |
| Zbocze — grań | Zbocze | 97.4 % | 63.8 % | 168 | 168 |
| **Zbocze — grań II** (new) | Zbocze — grań | 99.2 % | 95.6 % | **18** | — |
| **Zbocze — grań III** (new) | Zbocze — grań II | 95.6 % | 90.8 % | **24** | — |
| **Zbocze II** (new) | Zbocze | 97.4 % | 91.8 % | **28** | — |
| **Zbocze III** (new) | Zbocze II | 98.8 % | 94.4 % | **22** | — |
| Las — matecznik | Las — wataha | 46.6 % | 0 % | 233 | 233 |
| Las — jar | Las — wataha | 46.6 % | 23 % | 118 | 118 |
| Martwa strefa | Las — jar | 99.8 % | 45.4 % | 272 | 272 |

Every map of the run, new rungs included, reads `yes` in „Can be solved” and in „Harder than the opener”; 23 maps stand in the data (19 + 4). The new rungs' margins (18, 24, 28, 22) lie between those of earlier rungs (6, 14, 16, 19, 22, 41, 43). The thinnest margins stay Las — głębiej (6) and the legowisko (10).

Check that the old maps are untouched: a diff of the first table's rows for every map that is no new rung against `executor-6-progression.md` — identical; the second table's rows of old maps are identical too (Zbocze 97.4 %, Zbocze — grań 99.2 % / 63.8 %, Las — matecznik 54.8 %, Las — jar 99.8 %, Martwa strefa 45.4 %).

## Time of the full run

`npm run --silent balance -- progression --out .runs/executor-7/progression.md` equivalent (the file is `f1.md`), on the committed data: started 16:58:31, ended 17:12:04, **13 min 33 s**, exit 0, 19 threads (the default). Beside it nothing ran. Below 15 minutes; no run over 15 minutes in this slice. Runs of 100 seeds with `--maps`: 5.7 min on 18 threads (four maps), about 13 min with three side by side on 6 threads each.

## Programs added

None. The best program of each rung is one that already counts on it: `slopeRidgeTunic` (P39) on both grań rungs and `slopeStoneCarrier` (P37) on both Zbocze rungs; `REFERENCE_PROGRAM_MAPS` and `REFERENCE_PROGRAM_NEEDS` are unchanged. The tests of the simulation that write out the maps (`data.test.mjs`, `catalog-maps.test.mjs`, the two invariant tests) are extended.

## Checks

Commands and exit codes (cwd the worktree root); logs in `.runs/executor-7/`.

Failing first:
- `npm test -- tests/sim/data.test.mjs` with the new test file and the data of the base `maps.ts` — exit 1 (`red-data_test_mjs.log`).
- `npm test -- tests/sim/catalog-maps.test.mjs` the same — exit 1.
- `npm test -- tests/invariants/test_map_run_tiles.py` the same — exit 1 (`send: no map slopeRidge2`); and the old test file of `HEAD` with the new data — exit 1, the tripwire „the data gives the game map 'slopeRidge2', which MAP_RESOURCES … does not hold” (`red2-test_map_run_tiles_py.log`).
- `npm test -- tests/invariants/test_content_identifiers.py` with the old test file and the new data — exit 1, the tripwire „the data gives the map 'slopeRidge2' … ENTRIES … does not hold” (`red2-test_content_identifiers_py.log`); with the new test file and the base data it passes (exit 0), by design, since the tripwire reads the data.

Passing, on the committed files:
- `npm test -- tests/sim/data.test.mjs` — exit 0
- `npm test -- tests/sim/catalog-maps.test.mjs` — exit 0
- `npm test -- tests/sim/discovery.test.mjs` — exit 0 (`first-exploration-discovery` holds on the new maps)
- `npm test -- tests/sim/rules.test.mjs` — exit 0
- `npm test -- tests/invariants/test_map_run_tiles.py` — exit 0
- `npm test -- tests/invariants/test_content_identifiers.py` — exit 0
- `npm test -- tests/balance/progression.test.mjs` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors"
- `npm run --silent balance -- progression …` — exit 0 (above)
- Also: `npm test -- tests/sim/saved-game-suppression.test.mjs` exit 0 (5 pass); `npm test -- tests/balance/check-map.test.mjs` exit 0 (8 pass); `npx prettier --check` of `maps.ts`, `data.test.mjs`, `catalog-maps.test.mjs`, `npx eslint` of the same, and `ruff format --check --config ruff.toml` of the two Python tests — exit 0.

Not run: the product's full gate (`npm test` with no file), held back by the handoff; `.the-way/instruction-files/check_instructions.py` (not in the slice's *Checks*, and not run by `npm test -- <file>`).

**Tests the slice leaves failing, as its Goal announces**, with their result on the base `e49f995e` (the base results are Slice 6's report, which measured them on that very commit):
- `tests/view/map-lines.test.mjs` — base exit 1 (17 pass, 1 fail), after exit 1 (17 pass, 1 fail)
- `tests/view/catalog-lines.test.mjs` — base exit 1 (12 pass, 5 fail), after exit 1 (**11 pass, 6 fail**): the sixth case is „the pieces to hold in the backpack stand as „{n} × {Przedmiot}” …”, which expects the header „Zbocze · 0 z 2” and gets „Zbocze · 0 z 6” — it counts the maps of the region from the data, the same cause as the other failures of this file (Slices 12–15 repair it). This is a new case failing in a file the Goal announces as left failing; I did not touch the file.
- `tests/view/map-catalog.test.mjs` — base exit 1 (11 pass, 4 fail), after exit 1 (11 pass, 4 fail)
- `tests/view/end-window-lines.test.mjs` — base exit 1 (11 pass, 1 fail), after exit 1 (11 pass, 1 fail)
- Not named by the Goal, fails on the base too: `tests/view/maps-screen.test.mjs` — base and after exit 1 (53 pass, 1 fail; Slice 18).

## Own-work check

- Requirement most likely not met: „a rung that overturns the check of a map after it — Las — matecznik, Las — jar and Martwa strefa among them — is retuned or its line shortened” and „every map of the full `progression` run reads `yes` in Can be solved and in Harder than the opener”. New rungs of Zbocze pay practice and stock into the characters of the three maps after them (D-438), and Slice 6 showed Zbocze — grań standing a few points from a flip.
- Check: the full 500-seed run on the committed data, all maps, every reference program, no overlay; rows read in both tables, margins computed as the baseline file does (`f1-margins.md`), the old maps' rows diffed against Slice 6's table.
- Showed: every row `yes`; every old map's margin and share equal to the base's; the four new rungs at 18, 24, 28 and 22; Las — matecznik's stock still 17 manual runs.
- A second requirement, „no rung gives a resource the density 0, and the rungs keep the stones”: the shared-parts case of `data.test.mjs` covers the four new rungs (`resource.density > 0`, the same kinds of solving condition as the opener, which includes `backpackItem`), and the composer refuses a rung that asks for another item. The card of Zbocze II and III shows „10 × kamień w plecaku” in the running game. The break it catches is a later retune that sets a density to 0 or drops the stone kind. I did not run it red (the data hold no such row).
- A third, „the rungs of Zbocze hold the mushrooms and herbs of Zbocze”: `catalog-maps.test.mjs` now holds the five maps (Las — wataha, Zbocze, its two rungs and Las — jar) and their lists in order, and that no other map has them — seen red with the base data.
- Mutation in my head: a wrong completion text of a rung — caught by the literals of the names test; a rung opened by the wrong map — caught by the `openedBy` assertions and the order; a missing `MAP_RESOURCES`/`ENTRIES` row — caught by the two tripwires (seen red); a rung whose numbers make it easier than its opener, or a stone count no program carries — **not caught by any test of the repository, by design** (D-449): the check is the instrument's full run, reported here.

## Walk of the running product (`walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22 at the default window, `https://127.0.0.1:62216` (`npm run local`, since stopped), a made-up account `walk7@example.test` of that start. State composed with `.runs/executor-7/compose.mjs` (the copy of Slice 6's) and sent by the skill's PUT: three states — (C) Skraj lasu, Las and Las — głębiej solved; (A) plus Zbocze; (B) plus Zbocze — grań and Zbocze II.

What the change alters, in the player's words: four new maps stand in the catalog of Mapy, in the region Zbocze, after the maps already there: „Zbocze — grań II” and „III” (colder, a longer streak, no stones) and „Zbocze II” and „III” (colder, longer, the wolf comes oftener, 10 stones in the backpack); each has a card with its sentences and numbers, and the player can enter it. Shared code touched: the maps' data read by the catalog (`Dokąd`, `Co daje`, `Postęp`), the card, the opening rule, the map run.

| Case | By what | Verdict |
|---|---|---|
| With Las — głębiej solved only, Zbocze stands open and none of its rungs does; the region reads „Zbocze · 0 z 6” | screen Mapy, text of the page, state C | passed |
| With Zbocze solved, Zbocze — grań and Zbocze II open in `Dokąd`; the region reads „Zbocze · 1 z 6”; the row of Zbocze II reads „9 h · 10 × Kamień · bez ognia 27 min · krok 8 min” | same, state A | passed |
| Card of Zbocze II: „otwarta · odsłania ją Zbocze”, its one sentence, `Żąda` 9 h and „10 × kamień w plecaku”, `Teren` 5 × 5, „bez ognia 27 min — otoczenie 0 °C”, the wolf „0,8 % szansy na minutę, 180 min spokoju …”, and the resources stone, stick, berry, mushroom, herb | same, state A | passed |
| With Zbocze — grań and Zbocze II solved, Zbocze — grań II and Zbocze III open; card of grań II: „odsłania ją Zbocze — grań”, 570 min, „otoczenie -25 °C”, wolf 0,6 %, stick and berry only; card of Zbocze III: „odsłania ją Zbocze II”, 570 min, „10 × kamień w plecaku”, „otoczenie -2 °C”, wolf „1,4 % szansy na minutę, 100 min spokoju” | same, state B | passed |
| In `Postęp` the Zbocze group stands as Zbocze, grań, grań II, Zbocze II, Zbocze III (grań III not yet open, so not listed; D-466) | tab „Postęp”, state B | passed |
| In `Co daje` the stone lists Zbocze, Zbocze II and Zbocze III, and mushrooms and herbs list the rungs of Zbocze besides Zbocze and Las — wataha; every resource of the rungs listed | tab „Co daje”, state B | passed |
| Entering Zbocze III with an empty program: the map run opens at `#/postac/1/przejscie`, „Zbocze III”, „Passa 6/570”, „Kamień w plecaku 0/10”, minute 5 → 13 growing, the sentence „Czeka — żadna reguła nie pasuje”; no entry refused | same, click on „Wejdź: Agent, mapa Zbocze III” | passed |
| No console error during the walk | `playwright-cli console error` — 0 errors | passed |
| Side observation | — | the rows of the rungs with a streak of 570 minutes read „570 min” where the others read whole hours (the existing rule of the card: a streak that is no whole number of hours reads in minutes, tested in `catalog-lines.test.mjs`); nothing wrong, but it makes two rungs read differently from their neighbours |

What I did not check: the phone layout (360 px) of the new rows and cards — the names are no longer than the existing „Zbocze — grań” plus a numeral and no code of the view changed; the completion of a map (played through) — not played, the instrument measures it; the end-of-run window after a completion of Zbocze (Slice 15's: it should show „Otwarte: Zbocze — grań →” and „Otwarte: Zbocze II →”), whose test fails by plan; the card of Zbocze — grań III (opened only after grań II is solved; its data are those of the same row layout as grań II); `ui_check.md` not read (no screen or style changed). The requirements left to later slices: the four view tests above (Slices 12–15) and `maps-screen.test.mjs` (Slice 18). Errors outside the task's scope: none observed.

## Choices

- **Both lines of two rungs.** Rejected: a line of three (the tune of the margins of the grań rungs, 18 and 24 on 500 seeds, is thin enough that a third would be set by noise; the Goal aims at two). Cost if wrong: one rung fewer than a line of three would give.
- **The stone count stays 10** (above). Rejected: 12 and 14 stones (nothing solves them), or a program written for each rung (more code in `reference-programs.mjs` for a lever the cold and the wolf already give).
- **The wolf as the lever of Zbocze's rungs, the cold as the lever of the grań's.** The cold alone does not move the program of Zbocze with the character built for the rung before it, and the program that wears the tunic on the grań is moved by the cold alone. Rejected: the stone density (0.2 gave 95 %, margin 10, but moves the stones the rest of the ladder is made from) and the step minutes (not tried).
- **Completion texts as literals** (the neuter ending), as Slice 6 did.
- **Comments in the data** on the two lines (how they are ordered, why the stone count stays); numbers of the moment are not named in them beyond the degrees.

## Reaches beyond the dispatch

- Read for the choice of the method: `.the-way/task-cycle/change/slice.md` and `.the-way/task-cycle/change/walkthrough.md` (both named by `SKILL.md`).
- Read `reports/executor-6-report.md` and `reports/executor-6-progression.md` (named in the handoff's notes) and the tools Slice 6 left: `.runs/executor-6/tune.mjs`, `compose.mjs`, `margins.py`, copied to `.runs/executor-7/`.
- Read `src/browser/sim/data/maps.ts` lines 1–300 (the composer of rungs, `composeRung`, `solvingOf`) for what a row may give; `tests/sim/reference-programs.mjs` lines 700–780, 1215–1340 and 1400–1516 for the programs of Zbocze and of the grań and the lists of their maps; `balance/overlay.mjs` is not read this time (the merge rule — arrays replace, objects merge — as Slice 6 reported it).
- `foundations/decisions.md`: D-438, D-448, D-449, D-464, D-465, D-466 read whole; D-485 and D-427 not opened (see Unread material).

## Other places that state what changed

Searched for: `slopeRidge`, `Zbocze — grań`, `wasteland3`/`wastelandDen2` (the places Slice 6 changed, to find the same kinds of place for Zbocze), counts of maps („nineteen”, „19 maps”, „sixteen”), across the repository outside `.runs`, `.the-way`, `node_modules`, `dist`.

Changed in the files of my *Change*: the five files above.

Found outside my *Change*, named, not changed:
- `foundations/decisions.md`, D-466 (*Verification*): the order of the game's data lists „… Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — matecznik …” and lacks the rungs of Las — wyręb, Pustkowie and Zbocze. Written by Slice 17.
- `.claude/skills/loop2-balance/SKILL.md:42-50` and `.agents/skills/loop2-balance/SKILL.md:42-50`: the list of the game's maps for `--map` names `slope`, `slopeRidge` and lacks `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3` (and the earlier rungs). Slice 17.
- `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs` (lines 463, 478, 522 and the case counting „Zbocze · 0 z 2”), `tests/view/map-catalog.test.mjs` (661–707), `tests/view/end-window-lines.test.mjs` (470–477): write out the order of the data, the counts of a region or the buttons after a completion and fail now (Slices 12–15, as announced); `tests/view/maps-screen.test.mjs` (Slice 18).
- No count of the maps in a sentence outside the data.

## Unread material

- `guidelines/testing.md`: read whole (509 lines; lines 1–260 in the second read after the first was refused for size, 261–509 first), the table of trust boundaries (lines 173–249) only by scanning.
- `guidelines/coding.md` and `guidelines/coding-content-data.md`: read whole.
- `.claude/skills/loop2-balance/SKILL.md`: read whole. `.claude/skills/loop2-play/SKILL.md`: read whole.
- `foundations/decisions.md`: D-438, D-448, D-449, D-464, D-465, D-466 read whole (one read of lines 6279–6380); D-427 and D-485 not read (see above).
- `foundations/invariants.md` content-identifiers (236–246), map-run-tiles (297–307), first-exploration-discovery (1388–1396), function-and-file-size (1428–1436): not read; I read the docstring of `tests/invariants/test_map_run_tiles.py` (lines 1–60) and the test files, and ran the invariants' tests.
- `tests/sim/data.test.mjs`: read lines 96–200 and 395–480 and the blocks I edited, not the whole file (about 2000 lines).
- `tests/sim/reference-programs.mjs`: read the ranges named above; no program was written.
- `.runs/task-cycles/stopnie-drabiny/task.md`: lines 20–104 read; the first 19 lines and lines after 104 not.
- `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`: read whole; `baseline-progression.md`: not read.
- `.claude/skills/loop2-scene-art/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`: not read (no picture, effect or screen was changed).

## Searches not found or unclear

- The handoff's estimate of the full run (20–25 minutes) did not hold: 13.5 minutes.
- The handoff names D-485 "by its heading" and the range of D-427 at `13341-13357` while Read gives `13326-13341`; I did not open either (nothing in my change needed the entries beyond what the plan's Goal quotes).
- The Goal's „their count a number it may change” leaves open whether a rung must change it: I kept the count and say why above.
- Noise of the tuning runs: margins of the grań rungs read 35 and 30 on 100 seeds and 18 and 24 on 500 (same numbers), so a 100-seed read of margin under about 20 is not a pass.
- `rg` is not installed on this computer; the searches were made with `git grep` and the Grep tool.

## Working copies

- `.runs/executor-7/` (my directory for working copies, ignored by git) stands: the measurement files (`t1.out`, `s?.out`, `t?.out`, `f1.md`, `f1-margins.md`), the overlays `ov/`, the scripts `tune.mjs`, `probe.mjs`, `compose.mjs`, `margins.py`, `s2.sh`, `run2.sh`, `w2.sh`, the logs of the checks and of the start, the copy `maps.new.ts` of the data used for the red runs, `new-*.py` (copies of the new test files used for the red runs). They are the evidence of the numbers above and are left for the cycle to remove.
- `.playwright-cli/` was deleted; the Playwright session was closed and `npm run local:stop` ended the start (1 start stopped); its database directory under `.runs/local-start/` stays until the next start removes it.

## Defects left uncorrected

- none observed in the slice's scope.
