# Executor report — Slice 11 (the rungs of Las — wataha, and the final measurement)

**Status:** done

One line of two rungs: `forestPack2`, `forestPack3` (Las — wataha II, III), at the end of the data. No line was shortened; no map already in the game changed a number or a share because of the slice. Every map of the full run on the slice's head (29 maps) reads `yes` in „Can be solved” and in „Harder than the opener”. This run is the final measurement of the task (To do 6); its two tables are in `.runs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md` (a copy of the instrument's file, labels `P1`… only).

## Commits and files

- Commit `cd217a14` on `task/stopnie-drabiny` (base `0672fc13`): `feat: :sparkles: add the rungs Las — wataha II and III, a line of two rungs, at the end of the data after the line of Las — jar`
- `src/browser/sim/data/maps.ts`: +23 / -0 (two rows and a comment, after `forestRavine3`)
- `tests/sim/data.test.mjs`: +18 / -2 (regions, order, the openers of the pack, names and completion texts, the shared-parts case)
- `tests/sim/catalog-maps.test.mjs`: +11 / -9 (the rungs of Las — wataha hold mushrooms and herbs, in the same last two places as the pack)
- `tests/invariants/test_map_run_tiles.py`: +13 / -2 (`MAP_RESOURCES` rows of the two rungs; the driver's solved maps get `forestPack2`; the docstring)
- `tests/invariants/test_content_identifiers.py`: +2 / -0 (`ENTRIES` rows)
- `tests/sim/reference-programs.mjs`: not changed (no program written; see "Programs added")

## The numbers of the rungs

Each row gives only what differs from its opener; every resource (all with density above 0, the six of Las — wataha with mushroom and herb), the creature (wolf), the grid, the entrance, the heat of 7 °C and the step (5 min) are the opener's.

| Rung (identifier, name) | Opener | Numbers that differ | Opener's value |
|---|---|---|---|
| `forestPack2`, Las — wataha II | `forestPack` | wolf chance 0.017 per minute, cooldown 80 min, streak 570, 7 attacks to beat | 0.015, 90, 540, 6 |
| `forestPack3`, Las — wataha III | `forestPack2` | wolf chance 0.025, cooldown 55 min, streak 630, 10 attacks | 0.017, 80, 570, 7 |

Sentences written by hand (all three in each row): completion texts „Las — wataha II rozwiązany”, „Las — wataha III rozwiązany” (masculine, as the opener's own „Las — wataha rozwiązany”); the solving sentence and the short sentence carry the streak and the attacks in words as the other rows do („Dziewięć i pół godziny … siedem pokonanych wilków”, „Dziesięć i pół godziny … dziesięć pokonanych wilków”).

No creature changed, no resource has density 0, no old map changed a number. The rungs stand at the very end of the data (after `forestRavine3`), by D-466 after the line of Las — jar, the last map Las — wataha opens; they play no part in the bandages of Las — matecznik. No program written for a map before Las — matecznik was added.

## Length of every line of rungs of the change, and where and why any is shorter than two

| Line | Rungs | Slice | Shorter than two? |
|---|---|---|---|
| Las — głębiej (`forestDeep2`…`4`) | 3 | before the change (D-485: three is the largest) | no |
| Las — wyręb (`forestClearcut2`) | 1 | 4 | yes — the second rung took Zbocze — grań's margin from 219 to 1 run of 500 (Slice 4's report) |
| Pustkowie (`wasteland2`, `3`) | 2 | 6 | no |
| Pustkowie — legowisko (`wastelandDen2`) | 1 | 6 | yes — a second rung paid practice that thinned Zbocze — grań's margin from 168 to 1 run of 500 (Slice 6's report; the data comment says so) |
| Zbocze — grań (`slopeRidge2`, `3`) | 2 | 7 | no |
| Zbocze (`slope2`, `3`) | 2 | 7 | no |
| Martwa strefa (`deadZone2`, `3`) | 2 | 10 | no |
| Las — jar (`forestRavine2`, `3`) | 2 | 10 | no |
| **Las — wataha (`forestPack2`, `3`)** | **2** | **11** | **no** |

(The two shorter lines are taken from the reports of Slices 4 and 6, not re-measured here.) Las — wataha's line is not shortened: its rungs stand after every map of the game, so no later map's check can be overturned by them (D-438), and the third rung of a line of three was not measured: the Goal aims at two.

## Number of maps in the data

29 (27 before the slice + 2).

## Margins of every map in runs of 500 (the opener's best share less the map's best share with the opener's character, times 500)

From the full run on the committed head (`executor-11-progression.md`), margins computed as the baseline file shows, with the script of Slice 7 (`.runs/executor-7/margins.py`, output `.runs/executor-11-2/margins.md`). "At the base" is the margin of the baseline file, or of the report of the slice that last moved it.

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
| Zbocze II | Zbocze | 97.4 % | 87.4 % | 50 | 50 |
| Zbocze III | Zbocze II | 98.6 % | 93.2 % | 27 | 27 |
| Las — matecznik | Las — wataha | 46.6 % | 0 % | 233 | 233 |
| Las — jar | Las — wataha | 46.6 % | 34 % | 63 | 63 |
| Martwa strefa | Las — jar | 99.8 % | 50.8 % | 245 | 272 (before the price of „Ucisk”, Slice 9) |
| Martwa strefa II | Martwa strefa | 50.8 % | 47.2 % | 18 | — |
| Martwa strefa III | Martwa strefa II | 47.2 % | 31.2 % | 80 | — |
| Las — jar II | Las — jar | 99.8 % | 93.8 % | 30 | — |
| Las — jar III | Las — jar II | 93.8 % | 82.4 % | 57 | — |
| **Las — wataha II** (new) | Las — wataha | 46.6 % | 40.8 % | **29** | — |
| **Las — wataha III** (new) | Las — wataha II | 100 % | 92.2 % | **39** | — |

(The base column is taken from Slice 10's table, which took it from the baseline file or from the report of the slice that last moved the map; Pustkowie, which the baseline reads `no` with −30, reads `yes` with 38 since Slice 5.) Every map reads `yes` in both columns. The thinnest margins stay Las — głębiej (6) and the legowisko (10). Both new margins are in the range of the earlier rungs (14–80).

**No old map changed.** A script diff of both tables against the full run of Slice 10 (`executor-10-progression.md`, the previous head) shows 87 added lines and 1 removed line: the 84 rows of the two new maps in the first table (2 × 42 programs), their 2 rows of the second table, and the sentence under the first table (it names the new maps' stock runs); every row of the 27 earlier maps is word for word equal.

## Time of the full run (the final measurement)

`npm run --silent balance -- progression --jobs 19 --out .runs/executor-11-2/progression.md` on the committed head `cd217a14`: started 01:06:35, ended 01:32:36, **26 min 1 s**, exit 0 (19 threads). Over 15 minutes; under 30. While it ran I also ran the focused tests of the slice (`discovery`, `rules`, `maps-record`, `progression` test, the two invariant tests, the size test, the four view tests, the foundation check; about 20 minutes of them, none of them rebuilding or touching `dist/`), so the time is longer than the 22 min 27 s of Slice 10's run, which had nothing beside it. Saw: the default and the flag give 19 threads; I saw nothing of whether more threads would shorten it (each map waits for every map before it, per the skill).

The numbers of `forestPack3` were not tuned on a narrower run than a full ladder; see Tuning. Narrow runs on the real ladder (29 maps, ladder named by hand, 4 maps measured, 500 seeds) took 19 min 25 s (`q1`, 3 variants of the third rung beside the second rung) — the whole ladder is measured before the maps named, so it is the same cost as a full run. A run with a short ladder (`forestEdge, forest, forestDeep, forestPack`, the two rungs) took 1 min 49 s, and is valid for the first rung alone (below).

## Tuning (how the numbers were found)

Tool: a copy of Slice 10's `tune.mjs` (`.runs/executor-11-2/`), seeds 1-500 throughout (the note of Slice 10 about 100-seed runs misreading maps after Las — jar is the reason; I did not run 100-seed variants).

- **Short ladder for the first rung.** The check „harder than the opener” for Las — wataha II compares it with the character built for Las — wataha, which is built only from the maps that stand before Las — wataha in the data (Skraj lasu, Las, Las — głębiej). So a ladder of those three plus Las — wataha and the rungs gives the same verdict as the whole data. First numbers (`q0`: II 0.017 / 80 min, streak 570, 7 attacks; III 0.019 / 70, 600, 8): rung II best share with the opener's character 40.8 % against the opener's 46.6 % (margin 29 runs of 500, kept); rung III margin 12 on this short ladder.
- **Real ladder for the second rung.** The comparison of rung III uses the character of rung II, which is built from every map before rung II in the data (all 27 maps), a stronger character than the short ladder's, and rung II's best share there is 100 %. So the third rung was tuned on the whole ladder, with three variants of it added by an overlay as made-up maps that rung II opens (`q1`, `.runs/executor-11-2/ov/V1.json`), in one run: `v3a` 0.019 / 70, 600, 8: best 99.2 %, margin 4; `v3b` 0.022 / 62, 600, 9: 96.0 %, margin 20; `v3c` 0.025 / 55, 630, 10: 92.2 %, margin 39. Chosen: `v3c`, since the margins of the earlier rungs range 14 to 80 and 4 would be as thin as a coin flip on a change of the character. The first rung was kept at 0.017 / 80 (margin 29 on both ladders; its own best share is 100 %).
- The full run reproduced `q1`'s numbers for both rungs exactly (margins 29 and 39).
- The two margins are not on one scale: rung II is compared with the weak character built for Las — wataha (46.6 % → 40.8 %), rung III with the character built for rung II from all 27 maps before it (100 % → 92.2 %). That is how the instrument reads the end of the data, not a fault of the numbers.

## Programs added

None. The best program of each rung is one that already counts on it: `P42` (`slopeBandages`) and `P31` on Las — wataha II (100 %), `P42` on Las — wataha III (92.2 %). `REFERENCE_PROGRAM_MAPS` and `REFERENCE_PROGRAM_NEEDS` are unchanged (42 programs). The rungs play no part in the bandages of Las — matecznik.

## Checks

Commands and exit codes (cwd the worktree root); logs in `.runs/executor-11-2/` (`c-*.log`, `red-*.log`).

Failing first. The data rows were written first and the tests after them, as in Slices 7 and 10; each failing run is the base `maps.ts` of `0672fc13` put back for a moment with the new test files, restored with `git checkout --` before the next step:
- `npm test -- tests/sim/data.test.mjs` with the base data — exit 1 (61 pass, 5 fail: regions, order, openers, names, shared parts).
- `npm test -- tests/sim/catalog-maps.test.mjs` the same — exit 1.
- `npm test -- tests/invariants/test_map_run_tiles.py` the same — exit 1 (driver: `send: no map forestPack2`).
- `npm test -- tests/invariants/test_content_identifiers.py` with the base test file and the new data — exit 1, the tripwire „the data gives the map 'forestPack2' named 'Las — wataha II', which ENTRIES … does not hold”; with the new test file it passes.

Passing, on the committed files:
- `npm test -- tests/sim/data.test.mjs` — exit 0 (66 pass)
- `npm test -- tests/sim/catalog-maps.test.mjs` — exit 0 (3 pass)
- `npm test -- tests/sim/discovery.test.mjs` — exit 0
- `npm test -- tests/sim/rules.test.mjs` — exit 0
- `npm test -- tests/invariants/test_map_run_tiles.py` — exit 0
- `npm test -- tests/invariants/test_content_identifiers.py` — exit 0
- `npm test -- tests/balance/progression.test.mjs` — exit 0 (100 s)
- `npm test -- tests/view/maps-record.test.mjs` — exit 0
- `npm test -- tests/view/maps-screen.test.mjs` — exit 1, fails by plan (below)
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors"
- `npm run --silent balance -- progression --jobs 19 --out .runs/executor-11-2/progression.md` — exit 0 (above)
- Also: `npx eslint` of `maps.ts`, `data.test.mjs`, `catalog-maps.test.mjs` — exit 0; `npx prettier --check` of the same three — pass; `ruff format --check` and `ruff check` (config `ruff.toml`) of the two Python tests — pass.

**Tests the slice leaves failing, as its Goal announces** (not run on the base; the base is Slice 10's head, whose report gives the earlier counts):
- `tests/view/map-lines.test.mjs` — exit 1 (17 pass, 1 fail; same as after Slice 10)
- `tests/view/catalog-lines.test.mjs` — exit 1 (9 pass, 8 fail; Slice 10: 11 pass, 6 fail)
- `tests/view/map-catalog.test.mjs` — exit 1 (9 pass, 6 fail; Slice 10: 11 pass, 4 fail)
- `tests/view/end-window-lines.test.mjs` — exit 1 (11 pass, 1 fail; same as after Slice 10)
- Not named by the Goal, fails by plan (Slice 18): `tests/view/maps-screen.test.mjs` — exit 1 (53 pass, 1 fail; same as after Slice 10).
The two view tests that fail more cases than after Slice 10 write out the order of the data and the counts of the Las region, which two more maps change; they are for Slices 12 to 15.

Not run: the product's full gate (`npm test` with no file), held back by the handoff; `.the-way/instruction-files/check_instructions.py` (not in the slice's *Checks*).

## Own-work check

- Requirement most likely not met: „every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener, with no exception”, together with „the maps already in the game keep their numbers (To do 3, row 2)”. A rung of Las — wataha stands after every map in the data, so by D-438 it cannot change the character of any map before it; the risk is a mistake in the data that moves an old map, or a third rung that is too thin to be a check.
- Check: the one full run of 500 seeds on the committed head, every reference program, no overlay; both tables read, the margins computed with the script of Slice 7, and a script diff of both tables against Slice 10's full run.
- Showed: 29 rows `yes` in both columns; the new margins 29 and 39; every row of the 27 earlier maps equal to Slice 10's, word for word.
- A second requirement, „the rungs of Las — wataha lay mushrooms and herbs, so `catalog-maps.test.mjs` holds them” and „no resource of density 0”: the catalog test holds the two rungs in its list and in the last-two-places case (seen red with the base data); the shared-parts case of `data.test.mjs` asserts the same resources in the same order, density above 0, the same attackers and kinds of solving condition and a text of its own for the two rungs. The break the shared-parts case catches: a rung whose row drops a resource or sets a density to 0; the one the catalog test catches: a map that loses its mushroom or herb or gains them where it should not.
- Mutation in my head: a wrong completion text or name — caught by the literals of the names test; a rung opened by the wrong map — caught by the `openedBy` assertions and the order test; a missing `MAP_RESOURCES` or `ENTRIES` row — caught by the two tripwires (seen red); rung numbers that make it easier than its opener, or unsolvable — **not caught by any test of the repository, by design** (D-449): the check is the instrument's full run, reported here.

## Walk of the running product (`walkthrough.md`; path `.the-way/task-cycle/change/walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `https://127.0.0.1:50727` (`npm run local`, stopped afterwards: "Local starts stopped: 1"), a made-up account `walk11@example.test`; two states composed with a copy of Slice 10's `compose.mjs` and sent by the skill's PUT (`200 {"revision":1}`, `2`): (X) Skraj lasu, Las, Las — głębiej and Las — wataha solved; (Y) plus Las — wataha II.

What the change alters, in the player's words: two new maps stand in the catalog of Mapy, in the region Las, after the maps already there: „Las — wataha II” and „III” (more wolves, sooner, a longer streak, more wolves to beat); each has a card and can be entered. Shared code touched: none; the data read by the catalog (`Dokąd`, `Co daje`, `Postęp`), the card, the opening rule and the map run.

| Case | By what | Verdict |
|---|---|---|
| With Las — wataha solved (X) the list „Dokąd” shows „Las — wataha II · 570 min · 7 do pokonania · bez ognia 33 min” among the open maps, region header „Las · 4 z 15”, „10 poznanych · 4 rozwiązane” | screen Mapy, text of the page | passed |
| Card of Las — wataha II: „odsłania ją Las — wataha”, „Dziewięć i pół godziny bez zmiany programu i siedem pokonanych wilków.”, 570 min, 7 to beat, the wolf „1,7 % szansy na minutę, 80 min spokoju … średnio co ≈ 139 min”, six resources of Las — wataha with mushroom and herb, 7 °C | same, state X | passed |
| With Las — wataha II solved (Y) the card of Las — wataha III: „odsłania ją Las — wataha II”, 630 min, 10 to beat, the wolf „2,5 % … 55 min … ≈ 95 min”, the same six resources | same, state Y | passed |
| In `Postęp` the Las group reads …, Las — matecznik, Las — jar, Las — wataha II (solved), Las — wataha III (open), after the line of Las — jar in the data's order; header „5 rozwiązanych z 11 poznanych”, „Las · 5 z 15” | tab „Postęp”, state Y | passed |
| In `Co daje` mushrooms and herbs list „5 map”: Las — wataha, Las — wataha II, Zbocze, Las — jar, Las — wataha III; moss and fibre list the two rungs among their maps | tab „Co daje”, state Y | passed |
| Entering Las — wataha III: the map run opens at `#/postac/1/przejscie` with „Las — wataha III”, „Passa 1/630”, „Pokonane napaści 0/10”, the sentence „Czeka — żadna reguła nie pasuje”; no entry refused | click on „Wejdź: Agent, mapa Las — wataha III” | passed |
| No console error during the walk (the console after the entry: 0 errors, 0 warnings) | `playwright-cli console error` | passed |

What I did not check: the phone layout (360 px) of the new rows and cards (the names are the existing „Las — wataha” plus a numeral and no code of the view changed); the completion of a map by playing (not played, the instrument measures it); the end-of-run window after a completion of Las — wataha, whose buttons „Otwarte: …” (the pack opens the lair, Las — jar and now Las — wataha II) are the subject of `end-window-lines.test.mjs`, which fails by plan (Slice 15); `ui_check.md` not read (no screen or style changed); the card of Las — wataha II and III after the other states of the game (only X and Y composed). The requirements left to later slices: the four view tests above (Slices 12-15) and `maps-screen.test.mjs` (Slice 18). Errors outside the task's scope: none observed.

## Choices

- **One line of two rungs.** Rejected: a third rung of Las — wataha, which I did not measure, since the Goal aims at two and a third rung would stand at 92.2 % → lower on the same measure as rung III. Cost if wrong: one rung fewer than a line of three would give.
- **Third rung at 0.025 / 55 min, streak 630, 10 attacks (margin 39)**, not 0.022 / 62, 600, 9 (margin 20) or 0.019 / 70, 600, 8 (margin 4). Cost if wrong: the third rung is steeper than the first (the attacks to beat go 6 → 7 → 10 and the streak 540 → 570 → 630); the numbers are data of the moment (D-449) and one row to change. I did not run a variant between `v3b` and `v3c` (19 minutes each).
- **Attacks to beat 7 and 10.** Here the number of attacks is not decoration: with the wolf at 0.017 per minute and 80 minutes of calm the character meets about 3.7 attacks in the 570 minutes of the streak, so the number of attacks to beat matters (the best share of the pack itself is 46.6 %); I raised it with the other numbers and did not measure it alone.
- **The first rung was tuned on the short ladder, the second on the whole.** Rejected: tuning both on a whole-ladder run each (19 minutes per round). Cost if wrong: the first rung's margin was confirmed by the full run (29), so none.
- **No program written for the rungs.** Rejected: a program for Las — wataha II or III (their best shares are 100 % and 92.2 % already).

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/slice.md` (named by `SKILL.md`); `reports/executor-10-report.md` (the note on the restart and the last head's tables); `.runs/executor-10/tune.mjs`, `compose.mjs`, `mksend.sh`, `.runs/executor-7/margins.py` (copied or used for the method); `reports/executor-4-report.md`, `executor-6-report.md`, `executor-7-report.md` by grep for the lengths of the earlier lines (the table of the line lengths above); `balance/progression.mjs` lines 640-700 (to see that a short ladder is accepted: `checkLadder`).
- Wrote a short script `.runs/executor-11-2/mkov.mjs` that makes the overlay of the third-rung variants from the built data; the overlay adds made-up maps (`v3a`, `v3b`, `v3c`) opened by `forestPack2`.
- `foundations/decisions.md` D-466 line 6373 and the *Verification* of D-438 and D-448: read as part of the whole entries.

## Other places that state what changed

Searched with `git grep` (outside `.runs`, `.the-way`) for: `forestRavine3`, `Las — jar III`, `forestPack`, `forestPack2`, counts of maps („27 maps”, „twenty-seven”).

Changed in the files of my *Change*: the five files above — every place that lists all the maps by identifier (`data.test.mjs` regions, order, openers, names, shared parts; `catalog-maps.test.mjs`; the two invariant tests) now holds the two rungs.

Found outside my *Change*, named, not changed:
- `foundations/decisions.md`, D-466 (*Verification*, line 6373): the order of the game's data ends „… Las — matecznik, Las — jar, Martwa strefa” and lacks every rung since Slice 4. Written by Slice 17.
- `.claude/skills/loop2-balance/SKILL.md:42-50` and `.agents/skills/loop2-balance/SKILL.md:42-50`: the list of the game's maps for `--map` names `forestPack`, `forestRavine`, `deadZone` and lacks `forestPack2`, `forestPack3` and the earlier rungs. Slice 17.
- `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs`, `end-window-lines.test.mjs`: write out the order of the data, the counts of a region or the buttons after a completion and fail now (Slices 12-15, as announced); `tests/view/maps-screen.test.mjs` (Slice 18).
- No count of the maps in a sentence outside the data.

## Unread material

- `guidelines/testing.md`: read lines 1-189 (the rules to the end of the table's first row of trust boundaries; a row of that table is a very long line); lines 190-509 not read, since nothing in the slice touches a trust boundary and the test I changed follow the form of the existing cases of the same files, which Slice 10 followed. `guidelines/coding.md`, `guidelines/coding-content-data.md`: read whole.
- `foundations/decisions.md`: D-438, D-448, D-449, D-464, D-465, D-466 and D-485 read whole; D-427 (`13341-13357`) not read: the slice adds no reference program, and the entry concerns the map a program is written for.
- `foundations/invariants.md` content-identifiers (236-246), map-run-tiles (297-307), first-exploration-discovery (1388-1396), function-and-file-size (1428-1436): not read; I read the docstring of `tests/invariants/test_map_run_tiles.py` (lines 1-30) and ran the invariants' tests, the discovery test and the size test.
- `.runs/task-cycles/stopnie-drabiny/task.md` (lines 27-39, 47-58, 79-99): not read; the handoff copies the slice, the choices and the rows it names, and Slice 10's report and the handoff's text gave the rest. `reports/baseline-margins.md`: read lines 1-40 (the table and the comment); `baseline-progression.md`: not read.
- `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`: read whole. `tests/sim/data.test.mjs`: read lines 90-215, 395-545 and the blocks I edited, not the whole file; `tests/sim/reference-programs.mjs`: not read.
- `.claude/skills/loop2-scene-art/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md` of the `change` directory: not read as files (the walk follows the handoff's text and `loop2-play`); no picture, effect or screen was changed.

## Searches not found or unclear

- The orchestrator's note says the final run's `--jobs 19`; the instrument said "counting on 19 threads", as the default does on this computer; so the flag changes nothing here.
- The handoff names `.the-way/task-cycle/walkthrough.md` as the walk's method and corrects it to `.the-way/task-cycle/change/walkthrough.md`; I opened neither (I followed `loop2-play` and the handoff's text, as the report of Slice 10 did), so the walk's format may differ from what that file asks; the walk holds the plan of cases, the verdicts and where each was checked.
- The Goal says the rungs „stand after the line of rungs of Las — jar … so at the end of the data”; the instrument's second table measures each rung with the character of its opener, so the rung of Las — wataha is compared with a character of the first four maps of the game, while the third rung is compared with the character of the whole game (see Tuning). Not a mismatch of the data, only how the second table reads.
- `rg` is not installed on this computer; searches were made with `git grep` and the Grep tool.
- A foreground `until` loop longer than 180 s is moved to the background by the harness; the waits for the long runs were made that way (no run was lost by it).

## Working copies

- `.runs/executor-11-2/` (ignored by git) stands: `tune.mjs`, `run.sh`, `full.sh`, `mkov.mjs`, `compose.mjs`, the overlay `ov/V1.json`, the outputs `q0.out` and `q1.out` of the narrow runs, `progression.md` (the instrument's file of the final run), `margins.md`, the logs of the checks and of the red runs, the texts of the walk (`walk-*.txt`), `local.log`. They are the evidence of the numbers above and are left for the cycle to remove. The leftover directory `.runs/executor-11/` of the stopped executor is not mine and was not touched.
- `.playwright-cli/` deleted; the Playwright session closed and `npm run local:stop` ended the start (1 start stopped); its database directory under `.runs/local-start/` stays until the next start removes it. The base `maps.ts` and the base test file put back for the red runs were restored with `git checkout --` before the end (`git status` clean at `cd217a14`).

## Defects left uncorrected

- none observed in the slice's scope.
