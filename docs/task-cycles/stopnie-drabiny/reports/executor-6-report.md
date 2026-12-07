# Executor report — Slice 6 (the rungs of Pustkowie — legowisko and of Pustkowie)

**Status:** done with concerns

The concern: the two lines hold **three** rungs together, not four. The line of Pustkowie — legowisko has **one** rung
(`wastelandDen2`), the line of Pustkowie has **two** (`wasteland2`, `wasteland3`). A fourth rung (`wastelandDen3`) leaves the
check of Zbocze — grań at a margin of **1 run of 500** (168 before). The numbers of the line of four are kept so the orchestrator can
overrule the choice (see "Length of the lines").

## Commits and files

- Commit `e49f995e` on `task/stopnie-drabiny` (base `bd2925de`): `feat: :sparkles: add the rungs Pustkowie — legowisko II and Pustkowie II and III, the legowisko's line of one rung`
- `src/browser/sim/data/maps.ts`: +38 / -0 (three rows and two comments, between `wastelandDen` and `slope`)
- `tests/sim/data.test.mjs`: +29 / -5 (regions, order, openers, the names and completion texts of the rungs, the shared parts of the rungs)
- `tests/invariants/test_map_run_tiles.py`: +6 / -3 (`MAP_RESOURCES` rows of the three rungs; the driver's solved maps get `wastelandDen`, `wastelandDen2`, `wasteland2`, the openers of the new rows; the docstring)
- `tests/invariants/test_content_identifiers.py`: +3 / -0 (`ENTRIES` rows)
- `tests/sim/reference-programs.mjs`: not changed — no program was written (see "Programs added").
- Copy of the two tables of the full run: `.runs/task-cycles/stopnie-drabiny/reports/executor-6-progression.md` (copy of `.runs/executor-6/progression.md`, the run on the committed data).

## The numbers of the rungs

Each row gives only what differs from its opener; every resource (berry, density 0.3, stock 6, renewal 60, so none has density 0),
every attacker's creature, the grid, the entrance, the step, the cap 10 carried in and the kinds of solving condition are the opener's.
Data order: `wasteland`, `wastelandDen`, `wastelandDen2`, `wasteland2`, `wasteland3`, `slope` (D-466; the plan's order with `wastelandDen3` minus that rung).

| Rung (identifier, name) | Opener | Numbers that differ | Opener's value |
|---|---|---|---|
| `wastelandDen2`, Pustkowie — legowisko II | `wastelandDen` | bear chance per minute 0.026, cooldown 42 minutes, streak 250 | 0.02, 50, 240 |
| `wasteland2`, Pustkowie II | `wasteland` | ambient temperature -8 °C, streak 210 | -5 °C, 196 |
| `wasteland3`, Pustkowie III | `wasteland2` | ambient temperature -9 °C, streak 225 | -8 °C, 210 |

Sentences written by hand (the three of each row are in the data): `completionText` „Pustkowie — legowisko II rozwiązane”, „Pustkowie II rozwiązane”,
„Pustkowie III rozwiązane” (the neuter ending of the openers' own texts, so the test of the rungs holds each completion text as a literal, not as the composed
name plus „rozwiązany”).

No creature changed; no resource has density 0; no map already in the game changed a number.

## Length of the lines, and why the legowisko's line is one rung

The Goal gives two rungs for a line where the measurement allows them. Pustkowie's line has two. The legowisko's line is **one** rung, because of Zbocze — grań:

- Four rungs (`wastelandDen2` 0.026 / 42 min / 250, `wastelandDen3` 0.03 / 36 min / 270, `wasteland2` -8 °C / 210, `wasteland3` -9 °C / 225): full run
  `.runs/executor-6/f1.md`: every map `yes`, but **Zbocze — grań: 99.2 % with the character of Zbocze against 99.4 % for Zbocze, margin 1 run of 500** (168 before; Slice 4 treated 1 run as
  overturned for the same map and I follow it: a seed set of 501 would flip it). Zbocze's own best share rose from 97.4 % to 99.4 %.
- Measured cause (probe of `measureProgression`, seeds 1–100, `.runs/executor-6/probe.mjs`, outputs `probe-f1.txt` and `probe-head.txt`): the character built for Zbocze holds 37 practice of „Otulina”
  (`wrapSpell`) with the four rungs and 33 with the three; the third threshold of the tree is 35 (`src/browser/sim/data/skills.ts`, `wrapSpell.thresholds: [5, 15, 35]`). At 35 the
  character buys the branch the best program of Zbocze — grań needs; this is the mechanism Slice 4 found, and the practice numbers are measured, the purchase itself I did not trace (my reading, a guess for that last step).
  The first solving of each rung pays practice into that count: `wastelandDen2` 3, `wastelandDen3` 3, `wasteland2` 3–4, `wasteland3` 0–1 (its best program with the opener's character is the one that carries wood in, which casts no „Otul”).
  Zbocze holds 26 without any rung (Pustkowie and the legowisko pay into it), so the budget below 35 is 8 points: the three rungs of the head give 33 (`probe-head.txt`), the four give 37 (`probe-f1.txt`), and two rungs of the legowisko with one of Pustkowie give 36 (3 + 3 + 4 on 26, by the payments above; not measured as a variant) — also over.
- I chose the legowisko to be the shorter line (one rung), Pustkowie two: its margins at the legowisko are the thinnest of the two lines (10 today, 16 for the rung) and its numbers move less. Cost if wrong: the legowisko has one rung fewer than a line of two would give (19 maps in the data); the numbers of the fourth rung are kept in `.runs/executor-6/den3-row.txt`
  and take a minute to put back — it needs a decision on Zbocze — grań (a margin of 1) or a rung of Pustkowie less.
- The line is near the edge: wrap practice 33 of 35 at the head, so two more points would turn Zbocze — grań. Any later rung that stands before Zbocze in the data and pays „Otul” practice, or a change of the spell's thresholds or of the payments of the maps before Zbocze, moves it.

## Each rung retuned or line shortened for an old map

| Rung | Map it overturned | What was done |
|---|---|---|
| Pustkowie — legowisko III (second rung of the legowisko's line) | Zbocze — grań (margin 168 → 1 run of 500; formally still `yes`) | the line shortened: the rung is not in the data |

No old map's number was changed; Pustkowie and the legowisko keep the numbers Slice 5 settled.

## Tuning (how the numbers were found)

Tools: the instrument itself (`--maps … --seeds 1-100`, `.runs/executor-6/t1.md`) and a copy of Slice 5's tuning script `tune.mjs` with overlays of the rung rows (`.runs/executor-6/ov/*.json`, outputs `w2-a.out`, `b2.out`), all seeds 1–100, 18 threads, ~2 min each; the numbers were then confirmed by full 500-seed runs.

- Pustkowie, best share of the program with „Otul” (P33) with the character of Pustkowie, by the rung's cold: -6 → 100 % (not harder), -7 → 99 %, **-8 → 96 %**, -9 → 52 %, where the best program is the one that carries wood in and lights a fire (P22, 91 % at -7, -8 and -9, not moved by 9 or 8 pieces carried in, nor by a streak of 230 or 260 minutes). Hence the rungs: -8 (margin 19) and -9 (the program with wood, 91.8 % against 96.2 %, margin 22). The streak is a free number; it grows 196 → 210 → 225.
- The legowisko, the best program (P35, with „Podmuch”) with 97–98 % on the opener: bear 0.022 / 46 min / 260 → 98 % (not harder); 0.024 / 44 / 250 → 99 %; **0.026 / 42 / 250 → 94.8 %** (margin 16); the fourth rung 0.03 / 36 / 270 → 91.8 % (margin 15).

## Margins of every map in runs of 500 (the opener's best share less the map's best share with the opener's character, times 500)

From the full run on the committed data (`executor-6-progression.md`); the base is Slice 5's `executor-5-report.md`.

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
| **Pustkowie — legowisko II** (new) | Pustkowie — legowisko | 98 % | 94.8 % | **16** | — |
| **Pustkowie II** (new) | Pustkowie | 100 % | 96.2 % | **19** | — |
| **Pustkowie III** (new) | Pustkowie II | 96.2 % | 91.8 % | **22** | — |
| Zbocze | Las — głębiej | 92.8 % | 81.8 % | 55 | 55 |
| Zbocze — grań | Zbocze | 97.4 % | 63.8 % | 168 | 168 |
| Las — matecznik | Las — wataha | 46.6 % | 0 % | 233 | 233 |
| Las — jar | Las — wataha | 46.6 % | 23 % | 118 | 118 |
| Martwa strefa | Las — jar | 99.8 % | 45.4 % | 272 | 272 |

Every map of the run, Pustkowie included, reads `yes` in „Can be solved” and in „Harder than the opener”; 19 maps stand in the data. Every old map's shares are those of Slice 5's table (the second tables differ in the new rows only; Zbocze 97.4 %, Zbocze — grań 63.8 %).
The new rungs' margins (16, 19, 22) lie between those of earlier rungs (6, 14, 41, 43); the legowisko's (10) and Las — głębiej's (6) remain the thinnest.

## Time of the full run

`npm run --silent balance -- progression --out .runs/executor-6/progression.md`, on the committed data: started 15:34:55, ended 15:44:48, **9 min 53 s**, exit 0, 19 threads (the default). Tests of the view and of the simulation ran beside it for part of that time. The earlier full run on the same data (`f2.md`, byte-identical to the final file; started 15:22:14, ended 15:31:48, 9 min 34 s) ran alone. Both are below the handoff's estimate of 20–25 minutes and below 15 minutes. Runs of 100 seeds with `--maps` took 2–3 min.

## Programs added

None. The best program on each rung is one that already counts on it: `wastelandDenGust` (P35) on Pustkowie — legowisko II, `wastelandWrap` (P33) on Pustkowie II, `wastelandCleanFlame` (P22) with the opener's character on Pustkowie III (its own best, with its own character, is `forestClearcutMaker`; it counts for „Can be solved” only). `REFERENCE_PROGRAM_MAPS` and `REFERENCE_PROGRAM_NEEDS` are unchanged.

## Checks

Commands and exit codes (cwd the worktree root); logs in `.runs/executor-6/`.

Failing first (the test files of `HEAD` put back with the new `maps.ts`, then the new files restored):
- `npm test -- tests/sim/data.test.mjs` with the old file and the new data — exit 1, 63 pass, 3 fail (`red-data.log`).
- `npm test -- tests/invariants/test_map_run_tiles.py` with the old file — exit 1, the tripwire „the data gives the game map 'wastelandDen2', which MAP_RESOURCES … does not hold” (`red-tiles.log`).
- `npm test -- tests/invariants/test_content_identifiers.py` with the old file — exit 1, the tripwire „the data gives the map 'wastelandDen2' … ENTRIES … does not hold” (`red-ident.log`).

Passing, on the committed files:
- `npm test -- tests/sim/data.test.mjs` — exit 0
- `npm test -- tests/sim/discovery.test.mjs` — exit 0 (`first-exploration-discovery` holds on the new maps)
- `npm test -- tests/sim/rules.test.mjs` — exit 0
- `npm test -- tests/invariants/test_map_run_tiles.py` — exit 0
- `npm test -- tests/invariants/test_content_identifiers.py` — exit 0
- `npm test -- tests/balance/progression.test.mjs` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, „0 errors” (run before and after the commit)
- `npm run --silent balance -- progression --out .runs/executor-6/progression.md` — exit 0 (above)
- Also: `npm test -- tests/sim/saved-game-suppression.test.mjs` exit 0 (5 pass); `npm test -- tests/balance/check-map.test.mjs` exit 0 (8 pass); `npx prettier --check` of `maps.ts` and `data.test.mjs`, `npx eslint` of both, and `ruff format --check` of the two Python tests — exit 0.

Not run: the product's full gate (`npm test` with no file), held back by the handoff; `.the-way/instruction-files/check_instructions.py` (not in the slice's *Checks*; not run by `npm test -- <file>`).

Time of runs over 15 minutes: none.

**Tests the slice leaves failing, as its Goal announces**, with their result on the base `bd2925de`. I did not run the base for the first three: Slice 4's report measured them failing with the same counts after its rung, and Slice 5 changed one number of the data; the fourth's base result is Slice 5's report (exit 0, 12 pass):
- `tests/view/map-lines.test.mjs` — base exit 1 (17 pass, 1 fail, by Slice 4's report), after exit 1 (17 pass, 1 fail)
- `tests/view/catalog-lines.test.mjs` — base exit 1 (12 pass, 5 fail, by Slice 4's report), after exit 1 (12 pass, 5 fail)
- `tests/view/map-catalog.test.mjs` — base exit 1 (11 pass, 4 fail, by Slice 4's report), after exit 1 (11 pass, 4 fail)
- `tests/view/end-window-lines.test.mjs` — base exit 0 (12 pass, Slice 5's report), after **exit 1 (11 pass, 1 fail)**: the case „the way-on buttons after a completion of Las …” gets a second button, „Otwarte: Pustkowie II →” (mapId `wasteland2`), in the list that expects only „Otwarte: Pustkowie — legowisko →”. This is the test the Goal names; Slice 15 repairs it.
- Not named by the Goal, fails on the base too: `tests/view/maps-screen.test.mjs` — exit 1 (53 pass, 1 fail, „expected ["Las · 0 z 10"], got ["Las · 0 z 11"]”), the same as at the base (Slice 5 reported it; Slice 18 owns it).

## Own-work check

- Requirement most likely not met: „a rung that overturns the check of a map after it — Zbocze — grań and Martwa strefa among them — is retuned or its line shortened”, and „every map, Pustkowie included, reads `yes` in Can be solved and in Harder than the opener”. A line can pass its own checks and still thin a later map's margin, which the four-rung variant did to Zbocze — grań.
- Check: the full 500-seed run on the committed data, all maps, every reference program, no overlay; the second table read for every row and every margin computed as the baseline file does (`final-margins.md`). The variant of four rungs was run the same way (`f1.md`): Zbocze — grań margin 1.
- Showed: every row `yes`; every old map's margin equal to the base's (Zbocze — grań 168, Martwa strefa 272, Las — jar 118, Las — matecznik 233); the new rungs 16, 19, 22.
- A second requirement, „no rung gives a resource the density 0”: the shared-parts case of `data.test.mjs` (added by Slice 4) now covers the three new rungs too (`resource.density > 0`); it passes. The break it catches is a later retune that sets a density to 0 and leaves the card showing „≈ 0 z … kafelków” (D-464, second paragraph). I did not run it red (the data hold no such row).
- A third, „the rung never refuses entry for the lack of „Otul””: Pustkowie III entered with an empty program in the running game (below).
- Mutation in my head: a wrong completion text of a rung — caught by the new literals; a rung opened by the wrong map — caught by the `openedBy` assertions and the order; a missing `MAP_RESOURCES`/`ENTRIES` row — caught by the two tripwires (seen red above); a rung whose numbers make it easier than its opener — **not caught by any test of the repository, by design** (D-449: numbers are data of the moment, the check is the instrument's full run, reported here).

## Walk of the running product (`walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22 at 1280×720, `https://127.0.0.1:61821` (`npm run local`, since stopped), a made-up account `walk6@example.test` of that start. State composed with `.runs/executor-6/compose.mjs` (the copy of Slice 5's, with the list of solved maps taken from the environment) and sent by the skill's PUT: three states — (C) Skraj lasu and Las solved; (A) plus Pustkowie; (B) plus Pustkowie — legowisko and Pustkowie II.

What the change alters, in the player's words: three new maps stand in the catalog of Mapy, in the region Pustkowie, after the legowisko: „Pustkowie — legowisko II” (opened by the legowisko), „Pustkowie II” (opened by Pustkowie) and „Pustkowie III” (opened by Pustkowie II); each has a card with its sentences, its numbers (colder, longer, bears more often) and the player can enter it. Shared code touched: the maps' data read by the catalog (`Dokąd`, `Co daje`, `Postęp`), the card, the opening rule, the map run.

| Case | By what | Verdict |
|---|---|---|
| With Las solved only, Pustkowie stands open and none of the new rungs is among the known maps („4 poznane · 2 rozwiązane”, region „Pustkowie · 0 z 6”) | screen Mapy, text of the page, state C | passed |
| With Pustkowie solved the legowisko and Pustkowie II stand open in `Dokąd`, in the region Pustkowie; the list row reads „210 min · ⊘ wnosisz 10 · bez ognia 22 min” for Pustkowie II (23 min for Pustkowie), region „Pustkowie · 1 z 6” | same, state A | passed |
| Card of Pustkowie II: „otwarta · odsłania ją Pustkowie”, its one sentence („Trzy godziny i trzydzieści minut …”), `Żąda` 210 min with the sentence of the condition, `Teren` 5 × 5, „bez ognia 22 min — otoczenie -8 °C”, the berry as the opener's, „wnosisz najwyżej 10” | same, state A | passed |
| Card of the legowisko unchanged (4 h, bear „2 % szansy na minutę, 50 min spokoju”, 5 °C) | same, state A | passed |
| With the legowisko and Pustkowie II solved: the legowisko II and Pustkowie III open („Pustkowie · 3 z 6”); card of the legowisko II: „odsłania ją Pustkowie — legowisko”, 250 min, bear „2,6 % szansy na minutę, 42 min spokoju … średnio co ≈ 80 min”; card of Pustkowie III: „odsłania ją Pustkowie II”, 225 min, „bez ognia 21 min — otoczenie -9 °C” | same, state B | passed |
| In `Postęp` the Pustkowie group stands as Pustkowie, legowisko, legowisko II, Pustkowie II, Pustkowie III (D-466); in `Co daje` the berry lists all of them (8 maps) and no resource is left out | same, tabs „Postęp” and „Co daje” | passed |
| Entering Pustkowie III with an empty program: the map run opens at `#/postac/1/przejscie`, „Pustkowie III”, „Minuta 5” → „Minuta 15”, 35,6 °C at minute 15 (37 − 15 × 0.002 × 46 = 35.6), the sentence „Czeka — żadna reguła nie pasuje”; no entry refused | same, after a click on „Wejdź: Agent, mapa Pustkowie III” | passed |
| Entering the legowisko II (a second composed state, the first map run being unfinished refuses a second entry, as the card says) | same, click on „Wejdź: Agent, mapa Pustkowie — legowisko II” | passed: „Minuta 9”, 36,4 °C (37 − 9 × 0.064 = 36.4) |
| No console error during the walk | `playwright-cli console error` — 0 errors | passed |
| Side observation | — | with Agent on an unfinished map run, the card of the legowisko II shows „Przejście na mapie Pustkowie III jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.” instead of a free „Wejdź”; the rule of the game, nothing noticed beyond it |

What I did not check: the phone layout (360 px) of the new rows and cards — the names are as long as „Pustkowie — legowisko”, which the layout already holds, and no code of the view changed; the completion of a map (played through) — not played, the instrument measures it; the end-of-run window after a completion of Las or Pustkowie (Slice 15's: it should show „Otwarte: Pustkowie II →” after Pustkowie), whose test fails by plan; `ui_check.md` not read (no screen or style changed). The requirements left to later slices: the four view tests above (Slices 12–15) and `maps-screen.test.mjs` (Slice 18). Errors outside the task's scope: none observed.

## Choices

- **A line of one rung for the legowisko, two for Pustkowie** (three rungs, not four). Rejected: four rungs with a margin of 1 run for Zbocze — grań (it still reads `yes`); two for the legowisko and one for Pustkowie (36 practice, over the threshold too). Reason: To do 3 and D-449 name the remedy as „retune or shorten”, and a margin of 1 of 500 is no check (Slice 4 reasoned alike). Cost if wrong: see "Length of the lines".
- **The cold as the lever of Pustkowie's rungs**, one degree each, not the carry-in cap or the berry: the carry-in cap (10 → 9 and 8) and the streak did not move the best program with wood (91 %), and the cold moves the best program with „Otul” smoothly between -7 and -9 (99, 96, 52). A third rung colder than -9 would have no harder-than-II room: the program with wood is flat at 91 %, so the line could not go further by cold (the second reason why Pustkowie's line stops at two).
- **The legowisko's lever**: the bear's chance and cooldown and the streak together; the streak alone does not change the best program's share (98 % at 250).
- **Completion texts as literals in the test**, since Pustkowie's rungs end „rozwiązane” and the legowisko's „rozwiązane”, and the earlier assertion `${name} rozwiązany` holds only for the masculine names; the test now holds each text and that it starts with the composed name.
- **Comments in the data** on the legowisko's rung (why the line stops, D-449/D-485) and on Pustkowie's rungs (how the cold orders them); numbers of the moment are not named in them beyond the degrees.

## Reaches beyond the dispatch

- Read for the choice of the method: `.the-way/task-cycle/change/slice.md` and `.the-way/task-cycle/change/walkthrough.md` (both named by `SKILL.md`).
- Read `reports/executor-4-report.md` and `reports/executor-5-report.md` (named in the handoff's notes) and the tools they left: `.runs/executor-4/probe.mjs`, `.runs/executor-5/tune.mjs`, `.runs/executor-5/compose.mjs`, copied to `.runs/executor-6/`.
- Read `balance/overlay.mjs` (the merge: arrays replace, objects merge) for the overlay files of the tuning; `src/browser/sim/data/skills.ts` (the thresholds of `wrapSpell`, line 123) for the cause of the Zbocze — grań margin; labels of the reference programs from `tests/sim/reference-programs.mjs` through a script (to name P22, P33, P35).
- Read `foundations/decisions.md` D-485 (named by the handoff by heading; read whole).

## Other places that state what changed

Searched for: `wastelandDen`, `Pustkowie — legowisko`, `forestClearcut2`, `Pustkowie`/`wasteland` in `src`, and `wastelandDen`/`Pustkowie — legowisko` across the repository outside `.runs`, `.the-way`, `node_modules`, `dist` (and `foundations/`, `guidelines/`, `docs/`, `.claude/`, `.agents/`), also „15…19 maps” / „fifteen … nineteen maps”.

Changed in the files of my *Change*: the four files above.

Found outside my *Change*, named, not changed:
- `foundations/decisions.md`, D-466 (*Verification*, line 6373): the order of the game's data lists „… Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze …” and lacks Las — wyręb II and the three new rungs; its second sentence lists the maps of Las only. Written by Slice 17 through `the-way-record-decision`.
- `.claude/skills/loop2-balance/SKILL.md:42-50` and `.agents/skills/loop2-balance/SKILL.md:42-50`: the list of the game's maps for `--map` names `wasteland` and `wastelandDen` and lacks `wastelandDen2`, `wasteland2` and `wasteland3` (and `forestClearcut2`). Slice 17.
- `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/end-window-lines.test.mjs`: write out the order of the data or the buttons after a completion and fail now (Slices 12–15, as announced); `tests/view/maps-screen.test.mjs` (Slice 18).
- `src/browser/sim/data/creatures.ts:56`: a comment says the bear „is the attacker of Pustkowie — legowisko”; the bear is now the attacker of Pustkowie — legowisko II too. It states a fact that stays true as a sentence about the legowisko and is not changed.
- No count of the maps („16 maps”, etc.) is stated outside the data.

## Unread material

- `guidelines/testing.md`: read whole (lines 1–509), the table of trust boundaries (lines 173–249) only by scanning, since it concerns the account server and no test of this slice.
- `foundations/decisions.md` D-438, D-448, D-449, D-464, D-465, D-466, D-485 and D-427: read whole.
- `foundations/invariants.md` content-identifiers (236–246), map-run-tiles (297–307), first-exploration-discovery (1388–1396), function-and-file-size (1428–1436): read.
- `tests/sim/data.test.mjs`: read lines 60–190 and 395–470 and the blocks I edited, not the whole file (about 2000 lines).
- `tests/sim/reference-programs.mjs`: not read; I listed the identifiers, labels and the maps programs are written for through a script, and read the grep of the lines naming Pustkowie and the legowisko. No program was written.
- `.runs/task-cycles/stopnie-drabiny/task.md`: lines 20–99 read (To do, Acceptance, Questions to settle, Context, Questions carried), not the first 19 lines nor lines 100 onward except by the handoff's range.
- `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`: read whole; `baseline-progression.md`: not read (the margins file and Slice 5's tables carry the numbers).
- `.claude/skills/loop2-scene-art/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`: not read (no picture, effect or screen was changed).

## Searches not found or unclear

- The handoff's estimate of the full run (20–25 minutes) did not hold: 9.5–10 minutes.
- The plan's sentence on the order of the rows („wasteland, wastelandDen, wastelandDen2, wastelandDen3, wasteland2, wasteland3, slope”) assumes four rungs; with the line of the legowisko at one rung `wastelandDen3` is not in the data. The plan does not say which of the two lines gives way when the practice budget before Zbocze fits three rungs; I chose the legowisko.
- The Goal's wording „reads `yes` … for every map” and the task's „overturns” leave open how thin a margin may be; nothing in D-438, D-448, D-449 or D-485 names a minimum. I took 1 run of 500 as overturning, as Slice 4 did.
- Whether the third threshold of `wrapSpell` at 35 is the only thing that turns Zbocze — grań: I verified the practice numbers (33 with three rungs, 37 with four) and the margin (168 and 1), not the purchase of the branch (a guess for that step).
- `rg` is not installed on this computer; the searches were made with the Grep tool.

## Working copies

- `.runs/executor-6/` (my directory for working copies, ignored by git) stands: the measurement files (`t1.md`, `f1.md` — the line of four —, `f2.md`, `progression.md`, the margin tables), the overlays `ov/`, the scripts `tune.mjs`, `probe.mjs`, `compose.mjs`, `margins.py`, `run2.sh`, `w2.sh`, the row of the dropped rung `den3-row.txt`, the logs of the checks and of the walk, `new-tests/` (a copy of the new test files used for the red runs). They are the evidence of the numbers above and are left for the cycle to remove.
- `.playwright-cli/` was deleted; the Playwright session was closed and `npm run local:stop` ended the start (1 start stopped); its database directory under `.runs/local-start/` stays until the next start removes it.

## Defects left uncorrected

- none observed in the slice's scope.
