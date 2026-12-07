# Plan — Stopnie drabiny — drabina do około trzydziestu map, każdy stopień sprawdzony przyrządem balansu, Pustkowie bez wyjątku w D-448 i drobiazgi po samouczku

- Task: `.runs/task-cycles/stopnie-drabiny/task.md`
- Spec: none
- Base: e322afab

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| Row 1 — from one to three rungs stand behind each wall and each map that brings a new rule into its solving condition | decision (new) | *Settlements to record*, row 1 | Slices 4, 6, 7, 10 and 11, which set the length of each line of rungs |
| Row 2 — a map already in the game keeps its numbers when a new map overturns its check; the new map is retuned or its line shortened | decision change: a sentence of D-449 | *Settlements to record*, row 2 | Slices 4, 6, 7, 8, 10 and 11; Slice 5 holds the two exceptions the task gives (To do 3 and 4) |
| Row 3 — the character measured on Las — matecznik holds „Ucisk” from practice the reference programs of the maps before it give, its program carries bandages, and the price of „Ucisk” falls only as far as needed | data or code (`tests/sim/reference-programs.mjs`, `src/browser/sim/data/maps.ts`, `src/browser/sim/data/skills.ts`), and a sentence of D-379 where the price changes | *Settlements to record*, row 3 | written by Slice 8 (the data and the programs) and by Slice 9 (the price, its tests and the sentence of D-379, made only where Slice 8 asks for a lower price) |
| Row 4 — the reason of the way rejected in D-482: a button that is seen has to work, and hiding it hides from the player the closing of a hint still seen | decision change: D-482 *Rejected* | *Settlements to record*, row 4 | none (Slice 2 aligns the styleguide with D-482's binding sentence, which row 4 leaves as it is) |
| D-448 — the paragraph of the exception of Pustkowie goes, and with it what *Verification* and the rationale say of the exception | decision change | To do 4; *Decisions in play*, D-448 | written by Slice 17, once Slice 5 has made Pustkowie measure harder than Las |
| D-438 — the sentence of its rationale on Pustkowie let through by name | decision change | To do 4; *Decisions in play*, D-438 | written by Slice 17 |
| D-466 — its example of the order of the maps of Las and its *Verification* list of the maps in the order of the data | decision change | *Decisions in play*, D-466 | written by Slice 17, once Slice 11 has fixed the order |
| D-448, D-449 and D-438 as the projected entries the plan item carries | projected, already written by task 3 and not written again | *Decisions in play* | made true by the measurements of Slices 4 to 11 |

The foundation step before Slice 1 writes rows 1, 2 and 4. The entries of rows 3, D-448, D-438 and D-466
depend on what the slices measure or on the final order of the data, so the slices named above write
them, each through the project skill `the-way-record-decision` as `.the-way/task-cycle/skill/foundation_step.md`
gives, one agent writing the sentence, the tests that quote it and the code they cover. Row 1 meets a
wall that keeps no rung at the merge, Las — matecznik (To do 2, answer 1 a), and a line that already
holds three rungs, Las — głębiej II to IV; the writer of row 1 words it so that neither stands against
it, or raises the question `foundation_step.md` gives (the planner's report, Concerns 1 and 2).

## Slices

### Slice 1 — the heading „Kto idzie” clears the frame of hint 1

- **Goal:** On the screen Mapy, with hint 1 standing over the first character of „Kto idzie” and the keyboard's focus on the heading „Kto idzie” (given to it by „Wejdź — wybierz postać”), the focus outline of the heading stands wholly above the frame of hint 1 in the phone layout at a page area 360 px wide, and still does at 1280 × 720 in the computer layout (task To do 7.1). It rests on Choice „heading space”, copied: "The space under the heading „Kto idzie” in the rule `.maps-who-heading` of `src/browser/maps-screen.css` takes the step of the spacing scale that clears the focus outline, `--space-l` where that clears it, as the review of the tutorial's fix named; one rule for both layouts, no new token and no `@media` block." The comment above the rule says why the space stands. Walk the change in the running game in both layouts, as the walk and the screenshot of your method give.
- **Change:** `src/browser/maps-screen.css`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:35-39` To do, item 7 ·
  `foundations/decisions.md:14061-14163` D-482 · `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-maps-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py`
- **Depends on:** none

### Slice 2 — the styleguide and the kitchen-sink page say what D-482 says of „✕”

- **Goal:** In the rule "States of shared controls" of `guidelines/styleguide-browser-view.md`, the entry of the frame of a hint of the tutorial (`src/browser/view/controls/react-hint.tsx`), which reads today "Disabled nie dotyczy, bo stojącą podpowiedź zawsze da się zamknąć", says what D-482 says: the frame's „✕” is out of the reach of the keyboard and the mouse where a window of a program rule or of a rule group covers it whole (task To do 7.2), and gives the state disabled with its look or the reason it has none, as the rule's list of states asks of every shared control. The sentence of the kitchen-sink page for the same state, in `src/browser/kitchen-sink/hint-samples.tsx` ("Wyłączony: nie dotyczy, stojącą podpowiedź zawsze da się zamknąć (D-482)."), says the same as the styleguide. No other rule of the styleguide changes.
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/kitchen-sink/hint-samples.tsx`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:35-39` To do, item 7 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:68-72` Questions to settle, question 4 ·
  `foundations/decisions.md:14061-14163` D-482 · `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z | xargs -0 rg -U -n "zawsze\s+da\s+się\s+zamknąć"` finds nothing · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py`
- **Depends on:** none

### Slice 3 — the comment of `mountHints` says what is true

- **Goal:** The comment above the function `mountHints` in `tests/view/hint-frame.test.mjs`, which reads "a case that needs it fails on its missing module alone", says what is true today: the module of the frame of a hint exists, so the comment no longer speaks of it as missing (task To do 7.4). No case of the file changes what it does.
- **Change:** `tests/view/hint-frame.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:35-39` To do, item 7 ·
  `tests/view/hint-frame.test.mjs:114-127` the function mountHints · `guidelines/styleguide-browser-view.md` ·
  `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hint-frame.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 4 — the rungs of Las — wyręb

- **Goal:** The game maps' data hold the line of rungs of Las — wyręb (`forestClearcut`): from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), each a row of its own that names its opener and gives only the numbers it changes (D-464), its name composed by the game, „Las — wyręb II” and „Las — wyręb III” (D-465), its three sentences written by hand, the completion text agreeing with the name. The identifiers follow Choice „rung identifiers”, copied: "A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does". The rows stand by D-466 right after `forestClearcut` and before `wasteland` (Choice „order of the rows”, the part of this slice: "`forestClearcut`, `forestClearcut2`, `forestClearcut3`, `wasteland`"). No rung gives a resource the density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)"), and no rung changes a creature. Each rung goes through the instrument before it stays (To do 2): in the full `progression` run on the slice's head — every map, seeds 1–500, every reference program, no overlay — it reads `yes` in Can be solved and in Harder than the opener, and so does every other map but Pustkowie, which reads `no` until Slice 5 and which D-448 lets through by name until then. Tune with runs narrowed by `--maps` and `--seeds 1-100`, `--programs` too where it helps, and the numbers of a rung tried through an overlay under your directory of `.runs/`; end with the full run. The maps already in the game keep their numbers (To do 3, row 2): where a rung overturns the check of a map after it — Pustkowie — legowisko against Pustkowie, or a map whose opener stands after the rung — retune the rung or shorten the line, never the old map. A reference program is written for a rung only where the programs that count on it do not solve it, with its line in `REFERENCE_PROGRAM_MAPS` naming the rung (D-427) and its needs where it has any; a program written for a rung counts on every map after it, so the full run shows whether it moved an old map. The tests of the simulation that write out the maps of the data take the new rows: the regions, the order, the openers, the names of the rungs and their shared parts in `tests/sim/data.test.mjs`, `MAP_RESOURCES` and the solved maps of the driver, which hold each new map's opener, in `tests/invariants/test_map_run_tiles.py`, and `ENTRIES` of `tests/invariants/test_content_identifiers.py`. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`, which write out the maps of the data; Slices 12, 13, 14 and 15 make them pass. Walk the new maps in the running game: in the catalog of Mapy in their region and order, their cards, their opening once their opener is solved. The report holds, for the request's description: the numbers of each rung; the length of the line and, where shorter than two, why; each rung retuned or line shortened for an old map, with the rung, the map and what was done; the margin of every map in runs of 500 — the opener's best share less the map's best share with the opener's character, times 500 — beside `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`; the time of the full run; the programs added with the map each is written for.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:47-58` Questions to settle, questions 1 and 2 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-99` Context; Questions carried to cycle ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:6334-6349` D-464 · `foundations/decisions.md:6351-6364` D-465 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:13326-13341` D-427 ·
  Foundation entries row 1 · Foundation entries row 2 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:297-307` map-run-tiles · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `foundations/invariants.md:1428-1436` function-and-file-size · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md` · `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `tests/sim/data.test.mjs:399-436` the tests of the rungs of the game
- **Model:** same — ordinary tuning by measurement of a line of rungs, with stops of its own and full runs of 20-25 minutes; a cheaper class has to pass the whole measurement-and-retune loop (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Foundation entries row 1 · Foundation entries row 2

### Slice 5 — Pustkowie harder than Las, and Pustkowie — legowisko after it

- **Goal:** Pustkowie's numbers change so that in the full `progression` run on the slice's head it reads `yes` in Harder than the opener: its best share, measured with the character built for Las, falls below the best share of Las, 94 % at the base, which is 469 runs of 500 or fewer (task To do 4). Pustkowie still asks for „Otul”, never refuses entry or solving without it (D-448), and can be passed without it with wood carried in: in the comparison of D-468 for Pustkowie — `--maps wasteland`, the program that casts „Otul” written for Pustkowie as `--thing-program`, the other programs that cast „Otul” as `--holder-programs` — the row without „Otul” solves one seed or more of 1–500. The numbers that may change follow Choice „levers of the two old maps”, copied: "Pustkowie and Pustkowie — legowisko change only their ambient temperature, game minutes to enter a tile, entrance, the density, stock and renewal of the berry, the streak, the cap carried in and, on the legowisko, the chance and cooldown of the bear; their grid, the kinds of their resources and attackers and their lack of sticks stay, so that a saved game state with a map run on either map still loads, and the version of the saved game state does not change (D-386, D-206)". Pustkowie — legowisko, measured against the changed Pustkowie, keeps `yes` in both checks; where it reads `no`, its numbers change only as far as its check needs (To do 3, the second exception). Every other map of the run keeps `yes` in both checks; where an old map other than these two would turn to `no`, choose other numbers of Pustkowie, and where none keep it, stop and return the case. The comment above Pustkowie's row in `src/browser/sim/data/maps.ts` loses "so it is the one map let through as not harder than its opener (D-448)" and says what is true of its numbers now; the comment of the legowisko says what is true of its numbers where they change. The tests that write out a changed number take it: the stock of the berry in `MAP_RESOURCES` of `tests/invariants/test_map_run_tiles.py`, and `tests/sim/saved-game-suppression.test.mjs` where its case rests on Pustkowie's streak of 196 minutes. Walk Pustkowie and the legowisko in the running game: their cards with the new numbers, and a map run of each that enters. The report holds each changed number of Pustkowie and of the legowisko as its own item, the number before and after; the shares and margins of both maps in runs of 500; the comparison's two rows; the time of the full run.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/invariants/test_map_run_tiles.py` · `tests/sim/saved-game-suppression.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:73-77` Questions to settle, question 5 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-91` Context ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:13375-13397` D-468 · `foundations/decisions.md:3929-3980` D-206 ·
  `foundations/decisions.md:4288-4305` D-386 · Foundation entries row 2 · `foundations/invariants.md:297-307` map-run-tiles ·
  `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` ·
  `src/browser/sim/saved-game.ts:663-694` the check of a saved map run's tiles against its map
- **Model:** same — it changes two maps already in the game within the exceptions the task allows, with stops of its own, and its levers are narrowed by the saved games
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/data.test.mjs` · `git ls-files -z | xargs -0 rg -U -n "one\s+map\s+let\s+through\s+as\s+not\s+harder"` finds nothing · `npm run --silent balance -- progression --maps wasteland --thing-program <the program with „Otul” written for Pustkowie> --holder-programs <the other programs with „Otul”> --out .runs/<your directory>/pustkowie-otul.md` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 4 · Foundation entries row 2

### Slice 6 — the rungs of Pustkowie — legowisko and of Pustkowie

- **Goal:** As Slice 4 gives for its line, for two lines of rungs: that of Pustkowie — legowisko (`wastelandDen`, its rungs „Pustkowie — legowisko II” and „III”) and that of Pustkowie (`wasteland`, „Pustkowie II” and „III”), each from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), with the identifiers of Choice „rung identifiers” ("A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does"), standing by D-466 after `wastelandDen` and before `slope` (Choice „order of the rows”, the part of this slice: "`wasteland`, `wastelandDen`, `wastelandDen2`, `wastelandDen3`, `wasteland2`, `wasteland3`, `slope`"), with no resource of density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)") and no creature changed. What Slice 4 brings: the rungs of Las — wyręb before Pustkowie, the tests of the simulation that write out the maps already extended by them; what Slice 5 brings: Pustkowie harder than Las, so from this slice on every map of the full run, Pustkowie included, reads `yes` in Can be solved and in Harder than the opener. The full `progression` run on the slice's head shows that for every map. Tune as Slice 4 gives; the maps already in the game keep their numbers, Pustkowie and the legowisko included, whose numbers Slice 5 settled: a rung that overturns the check of a map after it — Zbocze — grań and Martwa strefa, whose openers stand after these rungs, among them — is retuned or its line shortened (To do 3, row 2). Programs written for the rungs, the tests of the simulation that write out the maps, the walk and the report as Slice 4 gives. The slice leaves failing the four view tests Slice 4 names, `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`; Slices 12 to 15 make them pass.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:47-58` Questions to settle, questions 1 and 2 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-99` Context; Questions carried to cycle ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:6334-6349` D-464 · `foundations/decisions.md:6351-6364` D-465 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:13326-13341` D-427 ·
  Foundation entries row 1 · Foundation entries row 2 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:297-307` map-run-tiles · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `foundations/invariants.md:1428-1436` function-and-file-size · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md` · `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `tests/sim/data.test.mjs:399-436` the tests of the rungs of the game
- **Model:** same — as Slice 4: a line of rungs tuned by measurement with stops of its own (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 5 · Foundation entries row 1 · Foundation entries row 2

### Slice 7 — the rungs of Zbocze — grań and of Zbocze

- **Goal:** As Slice 4 gives for its line, for two lines of rungs: that of Zbocze — grań (`slopeRidge`, „Zbocze — grań II” and „III”) and that of Zbocze (`slope`, „Zbocze II” and „III”), each from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), with the identifiers of Choice „rung identifiers” ("A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does"), standing by D-466 after `slopeRidge` and before `forestLair` (Choice „order of the rows”, the part of this slice: "`slope`, `slopeRidge`, `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3`, `forestLair`"), with no resource of density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)") and no creature changed. A rung of Zbocze keeps the stones in the backpack of Zbocze's solving condition, their count a number it may change (D-464). What Slices 4 to 6 bring: the rungs of Las — wyręb, of Pustkowie — legowisko and of Pustkowie before Zbocze, Pustkowie harder than Las, and the tests of the simulation already extended by those rungs; every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener. Tune as Slice 4 gives; the maps already in the game keep their numbers: a rung that overturns the check of a map after it — Las — matecznik, Las — jar and Martwa strefa among them — is retuned or its line shortened (To do 3, row 2). The rungs of Zbocze lay mushrooms and herbs as Zbocze does, so `tests/sim/catalog-maps.test.mjs`, which holds that only three maps lay them, holds the rungs of those maps too, by D-464's sentence that a rung has the resources of the map that opens it. Programs written for the rungs, the other tests of the simulation that write out the maps, the walk and the report as Slice 4 gives; a rung of Zbocze — grań or Zbocze may later host a program that makes bandages (Slice 8), which this slice does not write. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`; Slices 12 to 15 make them pass.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py` · `tests/sim/catalog-maps.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:47-58` Questions to settle, questions 1 and 2 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-99` Context; Questions carried to cycle ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:6334-6349` D-464 · `foundations/decisions.md:6351-6364` D-465 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:13326-13341` D-427 ·
  Foundation entries row 1 · Foundation entries row 2 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:297-307` map-run-tiles · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `foundations/invariants.md:1428-1436` function-and-file-size · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md` · `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `tests/sim/data.test.mjs:399-436` the tests of the rungs of the game
- **Model:** same — as Slice 4: a line of rungs tuned by measurement with stops of its own (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 6 · Foundation entries row 1 · Foundation entries row 2

### Slice 8 — bandages before Las — matecznik

- **Goal:** The character the mode `progression` builds for Las — matecznik holds the branch „Ucisk”, bought from the practice of „Opatrywanie małych ran” that the first solvings of maps standing before Las — matecznik in the data pay through reference programs that make and use bandages (D-438), and `forestLairClub`, the program written for Las — matecznik, names bandages among the gear it wears, in its pockets, and keeps its rule of „Ucisk” with a bandage below 50 health, so that on Las — matecznik a bandage in a pocket heals the measured character in a fight (task To do 5, row 3, the acceptance criterion). A program pays practice on its map only where it is that map's best program, and the instrument buys „Ucisk” for a program whose rules use its action once the practice gives the points of its price: price 3 at the base, which the thresholds 10, 28 and 60 of „Opatrywanie małych ran” reach at 60 practice; price 2 at 28; price 1 at 10. The route follows Choice „route of the bandages”, copied: "The practice comes by measurement from one of these hosts or a combination of them: a reference program written for Las — wataha, whose numbers stay; programs written for the rungs of Las — wyręb; programs written for the rungs of Zbocze — grań and of Zbocze. Slice 8 adds no map, may retune only rungs this change adds, keeps every stock per tile, and measures the prices 2 and 1 with an overlay on the price of „Ucisk”, never changing `src/browser/sim/data/skills.ts`." Of the routes that reach the practice, keep the one that least moves the margins, in runs of 500, of Las — głębiej II, III and IV, Las — wyręb and Zbocze against `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md`; the margin of Las — głębiej, 6, is measured with what no route reaches. Find the practice the measured character of Las — matecznik holds with a one-off script under your directory of `.runs/` that calls `measureProgression` of `balance/progression.mjs` with a `runProgram` that records the practice it hands to the measurement of `forestLairClub` on `forestLair`; show the healing with a `trace` of `forestLairClub` on Las — matecznik given that practice, the ranks it buys and the stock's gear, in which a turn of „Ucisk” raises the character's health. The stops, each written in the report: where the practice reaches price 3, this slice ends and the orchestrator drops Slices 9 and 16; where it reaches only price 2 or 1, measured with the overlay, the report names the highest price p it reaches, Slice 9 lowers the price to p, and `forestLairClub` keeps its rule of „Ucisk”, which acts once Slice 9 is made; where no route reaches price 1, remove the rule of „Ucisk” from `forestLairClub`, so that no rule of it never acts for the measured character (the acceptance criterion holds then too), change no price and nothing else, write under "Needed from you" the practice of „Opatrywanie małych ran” the maps before Las — matecznik gave with the overlay of price 1, and the orchestrator drops Slices 9 and 16; the cycle does not stop. Every map of the full `progression` run on the slice's head keeps `yes` in both checks; a host rung retuned keeps its own checks, and an old map keeps its numbers (To do 3, row 2). Walk what a player sees change: the cards of any host rung retuned. The report holds the practice each route measured gave at each price, the margins it moved, the route kept and why, each changed number of a host rung before and after, the programs added with their maps, and the time of the full run.
- **Change:** `tests/sim/reference-programs.mjs` · `src/browser/sim/data/maps.ts`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:41-43` Acceptance criteria ·
  `.runs/task-cycles/stopnie-drabiny/task.md:59-67` Questions to settle, question 3 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-91` Context ·
  `.runs/task-cycles/stopnie-drabiny/task.md:122-131` Settlements to record ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:7968-8029` D-379 ·
  `foundations/decisions.md:6279-6296` D-438 · `foundations/decisions.md:6298-6317` D-448 ·
  `foundations/decisions.md:6319-6332` D-449 · `foundations/decisions.md:6334-6349` D-464 ·
  `foundations/decisions.md:13326-13341` D-427 · `foundations/decisions.md:8031-8060` D-479 ·
  `foundations/decisions.md:13599-13613` D-451 · `foundations/decisions.md:13700-13715` D-457 ·
  Foundation entries row 2 · Foundation entries row 3 · `foundations/invariants.md:1438-1446` instrument-game-agreement ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` ·
  `balance/progression.mjs:1-60` the header of the mode progression ·
  `balance/progression.mjs:346-408` measureProgram, programStock, seedRunsOf and programRow ·
  `balance/progression.mjs:797-870` measureProgression ·
  `balance/character.mjs` · `src/browser/sim/data/skills.ts:83-94` the tree „Opatrywanie małych ran” ·
  `src/browser/sim/data/skills.ts:345-377` its branches · `src/browser/sim/data/items.ts:267-277` the bandage ·
  `src/browser/sim/data/items.ts:325-335` the poultice
- **Model:** same — the route is a measured choice among three kinds of host with stops of its own, and its programs have to win their maps to pay practice
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `node .runs/<your directory>/<the one-off script>` · `npm run --silent balance -- trace --map forestLair --program forestLairClub --practice <the practice found> --gear <the gear of the stock>` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 7 · Foundation entries row 2

### Slice 9 — the price of „Ucisk”, only where Slice 8 asks for it

- **Goal:** **p = 1**: Slice 8's report names the price 1, the only one the practice of 11 reaches (the first threshold of „Opatrywanie małych ran” is 10; 28 and 60 are out of reach), so the orchestrator makes this slice with p = 1. The orchestrator makes this slice only where Slice 8's report names a price p below 3 that the practice reaches, and writes p into this Goal before it dispatches it; otherwise it drops this slice and Slice 16 and records that. The price of the branch „Ucisk” in `src/browser/sim/data/skills.ts` becomes p, and only it (row 3: the price falls only as far as needed). The sentences of D-379 that name the price — "„Ucisk”, price 3." among the binding sentences and "„Ucisk” costing 3" in its *Verification* — say p, written through the project skill `the-way-record-decision`; the tests that hold the price or quote that sentence, `tests/sim/pressure.test.mjs` and `tests/sim/tending.test.mjs`, hold p and quote the new sentence. The row of `forestLairClub` on Las — matecznik in a `progression` run narrowed to `--maps forestLair` equals the row Slice 8 measured with the overlay of price p. The slice leaves failing `tests/view/character-skills.test.mjs`, which writes out „· cena 3”; Slice 16 makes it pass. Walk the price where the player reads it: the branch on the screen Postać and on the screen Wiedza. The report holds the price before and after, as its own item.
- **Change:** `src/browser/sim/data/skills.ts` · `tests/sim/pressure.test.mjs` · `tests/sim/tending.test.mjs` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:59-67` Questions to settle, question 3 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:122-131` Settlements to record ·
  `foundations/decisions.md:7968-8029` D-379 · Foundation entries row 3 ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` · `.the-way/elements/common/reaching_another_skill.md` · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it writes a sentence of D-379 through the project skill of decisions and two tests that quote it (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --maps forestLair --out .runs/<your directory>/lair.md`
- **Depends on:** Slice 8

### Slice 10 — the rungs of Martwa strefa and of Las — jar

- **Goal:** As Slice 4 gives for its line, for two lines of rungs: that of Martwa strefa (`deadZone`, „Martwa strefa II” and „III”) and that of Las — jar (`forestRavine`, „Las — jar II” and „III”), each from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), with the identifiers of Choice „rung identifiers” ("A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does"), standing by D-466 at the end of the data, the rungs of Martwa strefa right after it and those of Las — jar after them (Choice „order of the rows”, the part of this slice: "`forestLair`, `forestRavine`, `deadZone`, `deadZone2`, `deadZone3`, `forestRavine2`, `forestRavine3`"), with no resource of density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)") and no creature changed. A rung of Martwa strefa takes the skills Martwa strefa suppresses from it, as the game composes every rung from its opener. What Slices 4 to 9 bring: every map before Las — matecznik final, the bandages of Las — matecznik and the price of „Ucisk” where Slice 9 was made; every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener. Tune as Slice 4 gives; the maps already in the game keep their numbers (To do 3, row 2). The rungs of Las — jar lay mushrooms and herbs as Las — jar does, so `tests/sim/catalog-maps.test.mjs` holds them too, by D-464's sentence that a rung has the resources of the map that opens it. Programs written for the rungs, the other tests of the simulation that write out the maps, the walk and the report as Slice 4 gives. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`; Slices 12 to 15 make them pass.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py` · `tests/sim/catalog-maps.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:47-58` Questions to settle, questions 1 and 2 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-99` Context; Questions carried to cycle ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:6334-6349` D-464 · `foundations/decisions.md:6351-6364` D-465 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:13326-13341` D-427 ·
  Foundation entries row 1 · Foundation entries row 2 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:297-307` map-run-tiles · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `foundations/invariants.md:1428-1436` function-and-file-size · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md` · `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `tests/sim/data.test.mjs:399-436` the tests of the rungs of the game
- **Model:** same — as Slice 4: a line of rungs tuned by measurement with stops of its own (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/sim/suppression.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 9, or Slice 8 where Slice 9 is dropped · Foundation entries row 1 · Foundation entries row 2

### Slice 11 — the rungs of Las — wataha, and the final measurement

- **Goal:** As Slice 4 gives for its line, for the line of rungs of Las — wataha (`forestPack`, „Las — wataha II” and „III”): from one to three rungs, two where the measurement allows (Choice „length of a line”: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter"), with the identifiers of Choice „rung identifiers” ("A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does"), standing by D-466 after the line of rungs of Las — jar, the last map that Las — wataha opens, so at the end of the data (Choice „order of the rows”, the part of this slice: "`forestRavine2`, `forestRavine3`, `forestPack2`, `forestPack3`"), with no resource of density 0 (Choice „no density 0”: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)") and no creature changed. These rungs play no part in the bandages of Las — matecznik, which they stand after (D-466). What Slices 4 to 10 bring: every other map of the change in place; every map of the full `progression` run on the slice's head reads `yes` in Can be solved and in Harder than the opener, with no exception. The rungs of Las — wataha lay mushrooms and herbs, so `tests/sim/catalog-maps.test.mjs` holds them too. Tune, programs, tests of the simulation and walk as Slice 4 gives; the maps already in the game keep their numbers (To do 3, row 2). This slice's full run is the final measurement of the task (To do 6), by Choice „final measurement”: "The full `progression` run of Slice 11 on its head is the final measurement of To do 6, as long as no later slice changes `src/browser/sim/`, `tests/sim/reference-programs.mjs` or `balance/`; the orchestrator checks that before it takes the run into the request". The report holds, besides what Slice 4 gives, the two tables of that run with their labels alone, the margin of every map in runs of 500 beside the base, the number of maps in the data, and the length of every line of rungs of the change with where and why any line is shorter than two. The slice leaves failing `tests/view/map-lines.test.mjs`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs` and `tests/view/end-window-lines.test.mjs`; Slices 12 to 15 make them pass.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/data.test.mjs` ·
  `tests/invariants/test_map_run_tiles.py` · `tests/invariants/test_content_identifiers.py` · `tests/sim/catalog-maps.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:47-58` Questions to settle, questions 1 and 2 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:79-99` Context; Questions carried to cycle ·
  `.runs/task-cycles/stopnie-drabiny/reports/baseline-margins.md` · `foundations/decisions.md:6279-6296` D-438 ·
  `foundations/decisions.md:6298-6317` D-448 · `foundations/decisions.md:6319-6332` D-449 ·
  `foundations/decisions.md:6334-6349` D-464 · `foundations/decisions.md:6351-6364` D-465 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:13326-13341` D-427 ·
  Foundation entries row 1 · Foundation entries row 2 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:297-307` map-run-tiles · `foundations/invariants.md:1388-1396` first-exploration-discovery ·
  `foundations/invariants.md:1428-1436` function-and-file-size · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md` · `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `tests/sim/data.test.mjs:399-436` the tests of the rungs of the game
- **Model:** same — as Slice 4: a line of rungs tuned by measurement with stops of its own (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/view/maps-record.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --out .runs/<your directory>/progression.md`
- **Depends on:** Slice 10 · Foundation entries row 1 · Foundation entries row 2

### Slice 12 — the list of maps of the screen Mapy takes the new maps

- **Goal:** `tests/view/map-lines.test.mjs`, which Slices 4, 6, 7, 10 and 11 left failing, passes: the case "the list of maps hides maps until their prerequisites are solved; the editor keeps its full map list" writes out the maps of the data in their order as Slice 11 leaves it (the order test of `tests/sim/data.test.mjs` holds it) and, for each set of solved maps it names, the open maps with the rungs those maps now open, so that it still guards D-466's order and D-149's opening; any other case of the file that names the maps of the data takes them the same way. No case loses an assertion; the cause of each changed expectation is the new rows of the data (D-464, D-466).
- **Change:** `tests/view/map-lines.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:30-30` To do, item 2 ·
  `tests/view/map-lines.test.mjs:81-203` the case of the list of maps ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `foundations/decisions.md:6366-6379` D-466 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-lines.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

### Slice 13 — the view „Postęp” of the catalog takes the new maps

- **Goal:** `tests/view/catalog-lines.test.mjs`, which Slices 4, 6, 7, 10 and 11 left failing, passes: its cases of the view „Postęp” — "„Postęp” shows the three rungs in the data's order…" and "„Postęp” shows the three walls in their regions…" — write out the maps of the data and their empty places in the order and the regions Slice 11 leaves (the tests of `tests/sim/data.test.mjs` hold them), so that they still guard D-466's order in the catalog; their names and comments say what they hold now; any other case of the file that names the maps of the data takes them the same way. No case loses an assertion; the cause of each changed expectation is the new rows of the data.
- **Change:** `tests/view/catalog-lines.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:30-30` To do, item 2 ·
  `tests/view/catalog-lines.test.mjs:414-530` the cases of the view „Postęp” ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `foundations/decisions.md:6366-6379` D-466 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/catalog-lines.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

### Slice 14 — the catalog's counters and regions take the new maps

- **Goal:** `tests/view/map-catalog.test.mjs`, which Slices 4, 6, 7, 10 and 11 left failing, passes: the counter of the view and the counts of each region in "the catalog opens on „Dokąd” among three buttons…", and the lists of the regions in "the three walls stand in their regions, and each region lists its maps in the data's order…", hold the maps of the data as Slice 11 leaves them, the rungs counted in the region of their opener; any other case of the file that names the maps of the data takes them the same way. No case loses an assertion; the cause of each changed expectation is the new rows of the data.
- **Change:** `tests/view/map-catalog.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:30-30` To do, item 2 ·
  `tests/view/map-catalog.test.mjs:51-126` the case of the catalog's opening ·
  `tests/view/map-catalog.test.mjs:659-713` the case of the walls in their regions ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `foundations/decisions.md:6366-6379` D-466 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-catalog.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

### Slice 15 — the buttons „Otwarte” of the end-of-run window take the new maps

- **Goal:** `tests/view/end-window-lines.test.mjs`, which Slices 4, 6, 7, 10 and 11 left failing, passes: the buttons „Otwarte: {mapa} →” after a completion of each opener the case "the way-on buttons after a completion of Las name the maps it opens…" names hold the maps that opener opens as Slice 11 leaves the data, its rungs included, in the order of the data (D-466); any other case of the file that names the maps of the data takes them the same way. No case loses an assertion; the cause of each changed expectation is the new rows of the data.
- **Change:** `tests/view/end-window-lines.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:30-30` To do, item 2 ·
  `tests/view/end-window-lines.test.mjs:430-489` the case of the way-on buttons ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `foundations/decisions.md:6366-6379` D-466 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/end-window-lines.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

### Slice 16 — the screen Postać reads the new price of „Ucisk”, only where Slice 9 was made

- **Goal:** **p = 1** (Slice 9 sets the price 1). The orchestrator makes this slice only where it made Slice 9, and writes into this Goal the price p Slice 9 set. `tests/view/character-skills.test.mjs`, which Slice 9 left failing, passes: the words of the branch „Ucisk” with no rank bought end in „· cena p” in place of „· cena 3”, since the price of the data changed (D-379); no other expectation changes.
- **Change:** `tests/view/character-skills.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:33-33` To do, item 5 ·
  `tests/view/character-skills.test.mjs:285-304` the words of the branches of „Opatrywanie małych ran” ·
  `foundations/decisions.md:7968-8029` D-379 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/character-skills.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

### Slice 17 — D-448, D-438, D-466 and the skill of the instrument say what the data now hold

- **Goal:** Written through the project skill `the-way-record-decision`: D-448 loses its paragraph "Pustkowie is let through as the one map that is not harder than the map that opens it, Las. …", and with it every place its *Verification* and its rationale speak of that exception, the rest of its sentences staying (task To do 4); D-438 loses the sentence of its rationale on "the one map let through by name, Pustkowie (D-448)"; D-466's example of the order of the maps of Las and its *Verification* list of the maps in the order of the data hold the order the data hold after Slice 11, as the order test of `tests/sim/data.test.mjs` writes it out, and the rest of D-466 stays. The entries describe the state the data hold, with no account of how it was reached. Both copies of the skill of the instrument, `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, byte for byte equal, lose the sentence "Pustkowie reads `no` there and is let through, the one map D-448 names, …", so that every `no` reads as a failure, the number of reference programs they state ("40 programs", "the 40 reference programs" in lines 121 and 442; Slice 8 made it 42 and later slices may change it) says the number the instrument prints for `programs`, and their list of the maps of the game under the flag `--map` names the rungs the change added, by identifier and by the name the game composes. The tests that quote a sentence of these decisions still quote it as it stands.
- **Change:** `foundations/decisions.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:32-32` To do, item 4 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:105-120` Decisions in play ·
  `foundations/decisions.md:6279-6296` D-438 · `foundations/decisions.md:6298-6317` D-448 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:6351-6364` D-465 ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` · `.the-way/elements/common/reaching_another_skill.md`
- **Model:** same — edits entries of the foundation through the project skill and two copies of a skill that tests hold equal (orchestrator, plan review)
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `git ls-files -z | xargs -0 rg -U -n "Pustkowie\s+is\s+let\s+through"` finds nothing · `git ls-files -z | xargs -0 rg -U -n "let\s+through,\s+the\s+one\s+map\s+D-448\s+names"` finds nothing · `git ls-files -z | xargs -0 rg -U -n "one\s+map\s+let\s+through\s+by\s+name"` finds nothing
- **Depends on:** Slice 5 · Slice 9, where made · Slice 11

### Slice 18 — the region counter of the screen Mapy takes the new maps (added by the orchestrator after the report of Slice 5)

- **Goal:** `tests/view/maps-screen.test.mjs`, which Slice 4 left failing (the line of the region Las reads "Las · 0 z 11" where the case expects "Las · 0 z 10", line 241), passes: its expectation of the count of the maps of each region takes the maps of the data as Slice 11 leaves them, the rungs counted in the region of their opener; any other case of the file that names the maps of the data takes them the same way. No case loses an assertion; the cause of each changed expectation is the new rows of the data (D-464, D-466). It also covers `tests/view/end-window-lines.test.mjs` and `tests/view/maps-record.test.mjs` only where either still fails once Slice 11 is made: the orchestrator writes it into this Goal then, and otherwise the slice leaves them as they are.
- **Change:** `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:30-30` To do, item 2 ·
  `tests/view/maps-screen.test.mjs:220-260` the case with the count of the maps of the regions ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `foundations/decisions.md:6366-6379` D-466 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/maps-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Outcome: a ladder of about thirty maps, rungs with growing numbers between the walls, each checked by the instrument | Slices 4, 6, 7, 10, 11 (31 maps with two rungs a line, Choice „length of a line”); Foundation entries row 1 |
| To do 1 — full measurement of the base with the margins in runs | measured before the plan (`.runs/task-cycles/stopnie-drabiny/reports/baseline-progression.md`, `baseline-margins.md`); the request's description by the orchestrator, Choice „records for the request” |
| To do 2 — from one to three rungs behind each listed map, about thirty maps, each rung checked (D-438, D-448) | Slices 4 (Las — wyręb), 6 (Pustkowie — legowisko, Pustkowie), 7 (Zbocze — grań, Zbocze), 10 (Martwa strefa, Las — jar), 11 (Las — wataha); Las — matecznik gets none; Las — głębiej is not grown, Choice „line of Las — głębiej” |
| To do 3 — old maps keep their numbers; a rung that overturns an old map is retuned or shortened and listed; the two exceptions | Slices 4, 6, 7, 8, 10, 11 (rule and report); Slice 5 (Pustkowie and the legowisko, each changed number before and after) |
| To do 4 — Pustkowie harder than Las, still asks for „Otul”, passable with wood; the exception gone from D-448, D-438, the skill copies and the comment of the data | Slice 5 (numbers, comment, comparison of D-468); Slice 17 (D-448, D-438, both copies of `loop2-balance`) |
| To do 5 — bandages on maps before Las — matecznik, „Ucisk” bought, `forestLairClub` with bandages and a working rule; the route least moving the margins; the price exit; "Needed from you" | Slice 8 (route, programs, stops, "Needed from you"); Slice 9 and Slice 16 (price, only where needed); Foundation entries row 3 |
| To do 6 — full measurement after the change, every map solvable and harder than its opener, margins, number of maps | Slice 11 (its full run, Choice „final measurement”); the request's description by the orchestrator |
| To do 7.1 — the focus outline of „Kto idzie” above hint 1 at 360 px | Slice 1 |
| To do 7.2 — the styleguide's states of the hint's frame say what D-482 says | Slice 2 (and the kitchen-sink page's sentence of the same state) |
| To do 7.3 — the reason in D-482 *Rejected* | Foundation entries row 4 |
| To do 7.4 — the comment of `mountHints` | Slice 3 |
| Acceptance criterion — no rule of the program of Las — matecznik that never acts for the measured character | Slice 8 (the rule acts, or it is removed where no price works); Slice 9 |
| *Settlements to record*, row 1 | Foundation entries row 1; made true by Slices 4, 6, 7, 10, 11 |
| *Settlements to record*, row 2 | Foundation entries row 2; kept by Slices 4 to 11 |
| *Settlements to record*, row 3 | Slices 8 and 9 (data, code and the sentence of D-379) |
| *Settlements to record*, row 4 | Foundation entries row 4 |
| Projected entries carried: D-448, D-449, D-438, none written again | measured by Slices 4 to 11; D-448's text changed by Slice 17 as To do 4 commands |
| Questions carried — the numbers of each rung | Slices 4, 6, 7, 10, 11 |
| Questions carried — which maps before Las — matecznik give the practice, and whether the price falls | Slice 8 (measured choice), Slice 9 |
| Questions carried — the numbers of Pustkowie and, where needed, of the legowisko | Slice 5 |
| Questions carried — reference programs of the rungs, each with its map (D-427) | Slices 4, 6, 7, 10, 11 (only where the programs that count on a rung do not solve it), Slice 8 |
| Questions carried — whether the comparison of D-468 goes into the request for the rungs of walls | Choice „comparison of D-468” (it does not) |
| Context — whether the new maps change the shape of the saved game state | Choice „levers of the two old maps” and Choice „no density 0” (it does not; no version raised) |
| Context — `first-exploration-discovery` on every map, the new rungs included | the checks of Slices 4 to 11 (`tests/sim/discovery.test.mjs`) |
| *Decisions in play* — D-464, D-465, D-466, D-427 bind the rows, names, order and programs | Slices 4 to 11; Slice 17 for D-466's example and *Verification* |
| *Out of scope* — no new walls, no rungs behind Las — matecznik | no slice adds either |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Order of the slices: the data from front to back in the order of the rows — the rungs of Las — wyręb (Slice 4), then Pustkowie's numbers (Slice 5), then the lines after it in the order they stand, the bandages once every map before Las — matecznik stands (Slice 8), the lines after Las — matecznik last (Slices 10, 11). A map is measured with every map before it, so a slice changes no measurement of a map before its first row, and an earlier slice is undone only through what a later slice puts before an opener: the character of an opener that stands after the later rows, or a program written for a later row that counts on a map after it. Each data slice's full run on its head shows every map, the earlier slices' rungs included, so it catches that. Slice 5 comes after Slice 4 so that the legowisko is tuned, if at all, against the final maps before Pustkowie. | Pustkowie's numbers first, against the base: the rungs of Las — wyręb added later stand before Pustkowie and could move the legowisko's check after Pustkowie was settled; the bandages first: their hosts, the rungs of Las — wyręb and of Zbocze, do not exist yet | a rung of a later slice overturns an earlier slice's map: that slice retunes its own rung, its run shows it; no undoing of committed work beyond one row |
| Order of the rows, final with two rungs a line: `forestEdge`, `forest`, `forestDeep`, `forestPack`, `forestDeep2`, `forestDeep3`, `forestDeep4`, `forestClearcut`, `forestClearcut2`, `forestClearcut3`, `wasteland`, `wastelandDen`, `wastelandDen2`, `wastelandDen3`, `wasteland2`, `wasteland3`, `slope`, `slopeRidge`, `slopeRidge2`, `slopeRidge3`, `slope2`, `slope3`, `forestLair`, `forestRavine`, `deadZone`, `deadZone2`, `deadZone3`, `forestRavine2`, `forestRavine3`, `forestPack2`, `forestPack3`; a line of one rung leaves out its third row, a line of three adds it right after its second. D-466 places a rung after the last map its opener already opens and after that map's line; the lines of Las — jar and Martwa strefa are added before that of Las — wataha, so the wataha's rungs stand after the line of Las — jar, at the end. | the line of Las — wataha added first, which D-466 would put right after Las — jar and before Martwa strefa | the order tests and the measurement of Martwa strefa's line differ; one move of rows and their tests |
| Rung identifiers: "A rung's identifier is the identifier of the first map of its line that is no rung followed by the Arabic numeral of the rung's place in the line, the first rung taking 2, as `forestDeep2` does" | identifiers of their own for each rung | identifiers stand in saved games and in addresses `#/mapy/{map}` (D-332), so a later rename discards what a saved game names; high |
| No density 0: "No rung gives a resource the density 0, so every resource of its opener stays on its tiles and the view of the card, of „Co daje” and of the search needs no change (D-464, second paragraph)" | a rung that drops a resource by the density 0, with the change of the view D-464 then asks for | a line loses one lever of its tuning; low |
| Levers of the two old maps: "Pustkowie and Pustkowie — legowisko change only their ambient temperature, game minutes to enter a tile, entrance, the density, stock and renewal of the berry, the streak, the cap carried in and, on the legowisko, the chance and cooldown of the bear; their grid, the kinds of their resources and attackers and their lack of sticks stay, so that a saved game state with a map run on either map still loads, and the version of the saved game state does not change (D-386, D-206)". The new maps change no shape either: no saved game holds a run of a map the change adds. | a larger grid for Pustkowie with the version of the saved game raised, which discards every saved game (D-206) | if those levers cannot make Pustkowie harder, Slice 5 stops and returns the case; the version question goes to the human |
| Line of Las — głębiej: not grown. Row 1 sets from one to three rungs behind a map that brings a new rule into its solving condition, and Las — głębiej, which brought combat, already has three, II to IV; To do 2 allows the line to grow ("może urosnąć") and To do 5 names it as one possible host, neither demands it | Las — głębiej V as a fourth rung and a host of the bandages | one candidate route of the bandages fewer; the ladder 31 maps rather than 32; a fourth rung would stand against row 1 |
| Length of a line: "Each line of rungs aims at two rungs; the measurement of its slice sets it at one, two or three; a line of one names in the slice's report where and why it is shorter" — eight lines of two give 16 rungs, 31 maps | three rungs a line, 39 maps; one a line, 23 | more or fewer maps than about thirty; the line's slice adds or drops rows |
| Comparison of D-468: not given in the request for the rungs of walls. A rung differs from its opener by its numbers alone and asks for nothing new (D-448), so it is no wall, and the comparison is no requirement and tunes nothing (D-449); Slice 5 runs it for Pustkowie, the one wall whose ask the task checks | a comparison for each rung of a wall | the human asks for it at the request: one run per line with `--thing-program` |
| Route of the bandages: "The practice comes by measurement from one of these hosts or a combination of them: a reference program written for Las — wataha, whose numbers stay; programs written for the rungs of Las — wyręb; programs written for the rungs of Zbocze — grań and of Zbocze. Slice 8 adds no map, may retune only rungs this change adds, keeps every stock per tile, and measures the prices 2 and 1 with an overlay on the price of „Ucisk”, never changing `src/browser/sim/data/skills.ts`." | Slice 8 adding a host map, or changing the price itself | a host that only a new map would give is not tried; the price exit comes sooner |
| Price of „Ucisk”: Slice 9 writes the lower price, the tests that hold it and the sentence of D-379 together, so the tests and the foundation check agree at its head; made only where Slice 8 asks for a price below 3 that the practice reaches, Slice 16 only after it | the sentence of D-379 left to Slice 17, with the quoting tests failing in between | none beyond two conditional slices the orchestrator drops when they are not needed |
| The view tests that write out the maps are updated after the last data slice, one slice per file (Slices 12 to 15); the data slices leave them failing and name them. Each file of the part `browser-view` brings the whole styleguide and the testing guidelines into its reading, about 138 000 tokens before the file, so no slice holds two of them | each data slice updating the four view tests | four extra slices; between Slice 4 and Slice 15 four test files fail by plan |
| Final measurement: "The full `progression` run of Slice 11 on its head is the final measurement of To do 6, as long as no later slice changes `src/browser/sim/`, `tests/sim/reference-programs.mjs` or `balance/`; the orchestrator checks that before it takes the run into the request" | a separate run by the orchestrator on the final head | none; a later change of the measured inputs makes the orchestrator run it again |
| Heading space: "The space under the heading „Kto idzie” in the rule `.maps-who-heading` of `src/browser/maps-screen.css` takes the step of the spacing scale that clears the focus outline, `--space-l` where that clears it, as the review of the tutorial's fix named; one rule for both layouts, no new token and no `@media` block." | a rule in the phone layout's block alone | the computer layout gets a larger space under the heading too; a later change narrows it to the phone |
| Records for the request: each data slice writes into its report the numbers, lengths, retunings, margins and times the request's description needs; the orchestrator composes the description from them | the slices writing the description | none |
| No move of code before the rows are added: `src/browser/sim/data/maps.ts` holds about 507 lines of code at the base and gains about 10 a rung, about 670 with 16 rungs, under the 800 of D-425 | a slice that first splits the file | the size test of the data slices fails near 800; a slice then splits the file before it adds |
