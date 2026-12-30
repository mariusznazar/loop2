# Plan — loop2: naprawy po mapie kucharza — porządek w kodzie i trzy usterki, zanim ruszy walka

- Task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`
- Spec: none
- Base: 98dace9c4eb63b05678d52c2955354638a5b26b8

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-302 gains the sentence „Zmiana zeruje passę i czas najedzonych wędrowców.” for a map whose condition asks that those fed stay fed | decision (change of D-302) | task: point 8, Decisions in play, question 2 | Slice 5 |

Row 1 is written after `main` with the functions in programs is merged into the task branch and before Slice 5, not before Slice 1: that branch changes `foundations/decisions.md` heavily, and tests quote D-302 until Slice 5 changes them.

Slices 1 and 2 are made before that merge. Slices 3, 4 and 5 start only after it: the human gives the sign, the orchestrator merges `main`, then dispatches Slice 3. Line ranges under *Read* are those of the plan's base; after the merge the identifier or heading is the address.

## Slices

### Slice 1 — zasady karmienia w pliku karmienia

- **Goal:** Points 1 and 2 of the task hold, with no change of behaviour. The `feed` branch of `landUse` in `src/browser/sim/landing.ts` only calls a function of `src/browser/sim/fed.ts`, which checks whether the portion can go, takes it from the backpack and records the feeding, on the pattern of `cookingLanded` in `src/browser/sim/cooking.ts`. Whether a portion was given, and so whether the chronicle event arises, is decided by a function of `fed.ts`; `usedHere` in `src/browser/sim/run.ts` only calls it. Neither `landing.ts` nor `run.ts` holds a condition or a cost of feeding. `fed.ts` imports neither `landing.ts` nor `run.ts` as running code. The same seed gives the same run and the same events.
- **Change:** `src/browser/sim/landing.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/run.ts`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:31-36` To do, points 1 and 2 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-58` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:77-77` Context, points 1 and 2 · `foundations/decisions.md:7850-7866` D-1091 · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1608-1617` simulation-import-cycles · `foundations/part_map.md:37-56` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/cooking.ts:150-185` cookingLanded · `.claude/skills/loop2-balance/SKILL.md:838-893` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/feed.test.mjs` · `npm test -- tests/sim/feed-skill.test.mjs` · `npm test -- tests/sim/fed.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/sim/map-run-repeatability.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · the proof of „A rebuild of the simulation”: `sweep` of every reference program on seeds 1-500 on the slice's base and on the change, the files identical by `cmp`, run in the background through the shared queue. No new test: behaviour does not change.
- **Depends on:** none

### Slice 2 — miejsce postaci na scenie i panel a podpowiedź na telefonie

- **Goal:** Points 3 and 4 of the task hold. Point 3, with no change of behaviour: in `src/browser/view/scene-actions.ts` one function answers where the character stands when the activity has no place of its own, the threefold `besideFed ?? …` is gone and the character stands where it stands today. Point 4: first reproduce in the running game, in the phone layout, whether a hint of the tutorial (a step or a window) that appears while a panel stands at the bottom of the screen scrolls the page and so closes the panel; the panels are the chest (`chest-grid.tsx`), the credits (`credits-section.tsx`) and Wiedza (`knowledge-kind-tab.tsx`). Where it does: the panel stays open when the hint scrolled the page, a scroll by the player still closes it, a test written first guards both, and the sentence of the styleguide's rule „A block over the screen closes where the click lands” that begins „Przewinięcie strony zamyka arkusz” says the exception too, within the limit of D-931. Where it does not: no change of code or styleguide for point 4. Either way the slice's report names the panels and hints checked and what came out, for the description of the merge request. The look and words of the hints do not change.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/over-screen.tsx` · `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/view/controls/react-tutorial-window.tsx` · `src/browser/view/controls/tutorial-reach.ts` · `tests/view/over-screen.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:37-40` To do, points 3 and 4 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-61` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:78-79` Context, points 3 and 4 · `foundations/decisions.md:15229-15241` D-1097 · `foundations/decisions.md:5990-6010` D-396 · `foundations/decisions.md:16617-16629` D-1130 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `tests/view/over-screen.test.mjs:1-80` setup · `tests/view/over-screen.test.mjs:483-570` scroll and change of layout
- **Model:** same — the reproduction in a browser and a fix, whose shape depends on what it shows, take judgment.
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-fed.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-props.test.mjs` · `npm test -- tests/view/over-screen.test.mjs` · `npm test -- tests/view/tutorial-step.test.mjs` · `npm test -- tests/view/tutorial-window.test.mjs` · `npm test -- tests/quality/test_styleguide_length.py` · the walk of point 4 in one headless browser in the phone layout. Where point 4 is reproduced, the failing test first.
- **Depends on:** none

### Slice 3 — jedna funkcja zerowania i martwy warunek

- **Goal:** Points 5 and 6 of the task hold, on the task branch with `main` and its functions in programs merged, with no change of behaviour. Point 5: the set of counts that a change or a switch of the program zeroes (streak, beaten attacks, pieces made and extracted on the map, the time of those fed) stands in one function in `src/browser/sim/programs.ts`, called by both places there (the replacing of the copy and `switchProgram`); the time of those fed is zeroed by a function of `src/browser/sim/fed.ts`, and `src/browser/sim/made-here.ts` no longer knows it. Before the move, make sure a test holds that „Porzuć zmiany” zeroes the time of those fed, adding the case where none does. Point 6: from `src/browser/sim/waited-things.ts` go the condition `!cooksDish(action) || cooksAt(character, action)`, the comment over it and the imports nothing uses any more; `cooksAt` itself stays.
- **Change:** `src/browser/sim/programs.ts` · `src/browser/sim/made-here.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/waited-things.ts` · `tests/sim/fed.test.mjs`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:42-45` To do, points 5 and 6 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-58` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:80-81` Context, points 5 and 6 · `foundations/decisions.md:6457-6488` D-131 · `foundations/decisions.md:10015-10042` D-126 · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:878-907` streak-program-change, saved-program-edit, copy-save · `foundations/invariants.md:1608-1617` simulation-import-cycles · `foundations/part_map.md:37-56` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md:838-893` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/fed.test.mjs` · `npm test -- tests/sim/streak-program-change.test.mjs` · `npm test -- tests/sim/copy-save.test.mjs` · `npm test -- tests/sim/copy-actions.test.mjs` · `npm test -- tests/sim/made-here-reset.test.mjs` · `npm test -- tests/sim/waited-things.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · the proof of „A rebuild of the simulation”: `sweep` of every reference program on seeds 1-500 on the slice's base and on the change, the files identical by `cmp`, in the background through the shared queue
- **Depends on:** Slice 1

### Slice 4 — długa nazwa programu na telefonie

- **Goal:** Point 7 of the task holds, on the task branch with `main` and its functions in programs merged: the screen of a map run fits a window 360 px wide also with a long program name, the clock and „⋯” staying on screen; the screen Programy, with the same column, is checked too. A test in the browser, written first, measures the screen of a map run in the phone layout with a long program name and fails on today's column. The suspected cause is `grid-template-columns: 1fr` of `.screen` in `src/browser/styles.css`; `minmax(0, 1fr)` was tried only on a sample page, not in the game.
- **Change:** `src/browser/styles.css` · `tests/browser/screen-layout.test.mjs`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:46-46` To do, point 7 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-59` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:82-82` Context, point 7 · `foundations/decisions.md:5990-6010` D-396 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/styles.css:250-300` .screen
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/browser/screen-layout.test.mjs`, in the background through the shared queue with at least 6 GB free, the new case seen failing before the style changes · `npm test -- tests/invariants/test_browser_view_token_values.py` · the walk of the two screens in one headless browser in the phone layout
- **Depends on:** none

### Slice 5 — zdanie o zerowaniu na mapie z wędrowcami

- **Goal:** Point 8 of the task holds: on a map whose solving condition asks that those fed stay fed (`solving.fedStreak`), the rule panel of the copy, at a rule and at a group, says „Zmiana zeruje passę i czas najedzonych wędrowców.”; on the other maps the sentences stay as they are. A test of the rule panel, written first, checks the new sentence on a map with those fed. Every test line `decision: D-302` quotes the entry's words as Foundation entries, row 1 wrote them. The styleguide's section „Program editor and the editing of a rule” lists the sentences of D-302 that stand in `text-secondary`; its bullet names the new sentence too, within the limit of D-931.
- **Change:** `src/browser/view/rule-editing.tsx` · `tests/view/rule-editing.test.mjs` · `tests/view/program-panel.test.mjs` · `tests/view/extraction-words.test.mjs` · `tests/view/rule-editor.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:47-51` To do, point 8 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:55-60` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:70-72` Questions to settle, 2 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:83-83` Context, point 8 · Foundation entries, row 1 · `foundations/decisions.md:12106-12119` D-302 · `foundations/decisions.md:6457-6488` D-131 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `tests/view/program-panel.test.mjs:1-80` header and setup · `tests/view/program-panel.test.mjs:505-545` the sentence of the copy
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/extraction-words.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/quality/test_styleguide_length.py` · the walk of the sentence on the map „Las — rozstaje”. The failing test first.
- **Depends on:** Foundation entries, row 1

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Need: zasady karmienia w pliku karmienia | Slices 1, 3 |
| Need: cały ekran przejścia przy długiej nazwie; gracz wie, co straci | Slices 4, 5 |
| To do 1, Nakarm przez `fed.ts` | Slice 1 |
| To do 2, zdarzenie porcji w `fed.ts` | Slice 1 |
| To do 3, jedna funkcja miejsca postaci | Slice 2 |
| To do 4, podpowiedź a panel | Slice 2 |
| To do 5, jedna funkcja zerowania | Slice 3 |
| To do 6, martwy warunek | Slice 3 |
| To do 7, długa nazwa programu, także ekran Programy | Slice 4 |
| To do 8, zdanie o zerowaniu | Foundation entries, row 1; Slice 5 |
| Kolejność: 1-4 przed scaleniem funkcji, 5-8 po | Slices 1, 2 before the merge; Slices 3, 4, 5 after |
| Poza 4, 7, 8 zachowanie bez zmian | checks of Slices 1, 2, 3, 5 |
| Zapis gry bez nowej wersji | no slice touches the saved game |
| Brak warunku i kosztu karmienia w `landing.ts`, `run.ts`; `made-here.ts` nie zna czasu | Slices 1, 3 |
| Zmiana reguły, „Porzuć zmiany”, zamiana programu zerują te same liczniki | Slice 3 |
| Test w przeglądarce z długą nazwą | Slice 4 |
| Test panelu reguły z nowym zdaniem | Slice 5 |
| Opis prośby mówi, co wyszło z punktu 4 | Slice 2 (report), used by the orchestrator |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Five slices: points 1-2, 3-4, 5-6, 7, 8. The size limit leaves no fewer: the guidelines of the view alone take about three quarters of it, so points 5-8 do not fit two slices | one slice for points 1-4 and one for 5-8 | none beyond more dispatches |
| Slices 2 and 5 name ranges of one large test file under *Read* and change it by search | counting it whole, which leaves the slice over the limit | the agent reads more of the file than planned |
| The one function of point 5 stands in `programs.ts`, where both callers are | in `made-here.ts` or `fed.ts`, each of which would learn the other's counts | a later move of one function |
| The sentence for the map with those fed is chosen after the ones for extraction and for an order; no map asks for both | a combined sentence | a later map that asks for both reads only the count of pieces |
| The styleguide's sentence on the sheet closing at a scroll is amended in Slice 2 where point 4 is reproduced, with no new decision: the task settles the behaviour | a new decision among D-1180 to D-1189 | the exception stands in the styleguide only; a decision can be added later |
| Row 1 is written after the merge of `main`, before Slice 5 | written before Slice 1 | none |
