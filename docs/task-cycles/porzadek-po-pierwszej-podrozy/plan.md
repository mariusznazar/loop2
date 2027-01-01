# Plan — loop2: porządek po pierwszej podróży

- Task: .runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md
- Spec: none
- Base: 62b15e56e

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-310, one more sentence: in a journey an action or a condition that needs a resource reads „nie ma go w odkrytym świecie” where the player knows one and none lies on a revealed tile; who knows none reads „nie znasz jeszcze celu” | decision, changed | Settlements to record, row 1 | Slice 3 |
| 2. D-21: the relation „derives from D-130” goes; in *Rejected* the sentence on the time of a journey gives way to the ways of To do 7, fourth bullet | decision, changed | task, To do 7, third and fourth bullets | none |
| 3. D-164: in *Rejected* the sentence on a change of the program during a journey gives way to the way of To do 7, fourth bullet | decision, changed | task, To do 7, fourth bullet | none |

## Slices

The three slices are written in parallel, each in a worktree of its own. No file stands in two of them; `src/browser/view/scene-view.tsx`, which both the scene and the comment remarks change, belongs to Slice 1 whole.

### Slice 1 — the scene shows a fight of a journey

- **Goal:** The scene shows the fight of the outing on screen, a journey too, as on a map: the turns, the closer view and the places of both sides (the fight code of `scene-memory.ts` takes the run shown, not a map run alone). A journey's start is recognised as a map run's start is: `creatureEffect` and `sceneEffect` use the one answer `startsRun` gives, which moves from `scene-memory.ts` to `scene-fight.ts` so that no import circle arises; its importers are repointed, with no re-export. A test with a journey holding a fight composed in the test shows that the scene shows its turns. Besides, the comment line at the head of `scene-view.tsx` that begins „journey is that of the land of the character's tile” is wrapped as its neighbours are. A map run behaves as before; no text of the game changes. The files `scene-picture.ts`, `scene-pictures.ts` and `stage-light.ts` are not changed (another session changes them).
- **Change:** `src/browser/view/scene-memory.ts` · `src/browser/view/scene-fight.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-view.tsx` · `tests/view/journey-scene.test.mjs`
- **Read:** `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:31-31` To do · `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:50-55` Acceptance criteria · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-36` browser-view · `foundations/decisions.md:6264-6303` D-21 · `foundations/decisions.md:15866-15886` D-830 · `foundations/decisions.md:17766-17777` D-1473 · `tests/view/scene-memory-fight.test.mjs:1-80` the fixtures of a fight · `tests/view/journey-clock.test.mjs:100-122` the journey with a fight composed in the test
- **Model:** same — the three slices run in parallel and five tasks wait, so a retry would hold them all
- **Risk:** none
- **Checks:** write first the failing test in `tests/view/journey-scene.test.mjs`; then `npm run typecheck`, `npm run build` and `node --test tests/view/journey-scene.test.mjs tests/view/scene-memory-fight.test.mjs tests/view/scene-memory.test.mjs tests/view/scene-picture.test.mjs tests/view/scene-view.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/cooking-scene.test.mjs tests/view/furnace-work.test.mjs tests/view/journey-scene-host.test.mjs`
- **Depends on:** none

### Slice 2 — the rules and data of a journey in one place each

- **Goal:** Four things are true, with no change of how the game plays, of any text, of the shape of the saved game or of its version (52). (a) One place in the rules of the game says in which land the character of a journey stands and how many tiles it has to the camp; the header, the end window, the team lines, the menu bar's return entry, `surroundingsHere`, the count of the farthest distance in `game.ts` and the check of `journeyOf` in `saved-game.ts` only call it. (b) One list in `journey-opening.ts` says which actions and conditions the player learns with the journeys (today the action „Idź — obóz” alone); the solving of a map, the load of an older saved game, the reset of „Odkrycia” and the announcement of the discovery read it, so that adding an entry to the list is enough, which a test shows with a list of its own; the end window asks the same file whether a solved map opens the journeys. (c) The list of the lands of a journey in the player's order stands in `data/lands.ts`, and the views import it from there, with no re-export. (d) One list of the fields that belong to the outing and not to the whole game (the counts and marks of rules, the pause, the discovery, the carried time) serves every place in `outing.ts` and `journey-store.ts` that swaps the map run for the journey and back; a field that both the journey and the game state have and the list lacks is a type error.
- **Change:** `src/browser/sim/journey-tiles.ts` · `src/browser/sim/surroundings.ts` · `src/browser/sim/game.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/journey-opening.ts` · `src/browser/sim/map-recipe.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/reset-scope.ts` · `src/browser/sim/data/lands.ts` · `src/browser/sim/outing.ts` · `src/browser/view/journey-store.ts` · `src/browser/view/tile-list.ts` · `src/browser/view/journey-page.tsx` · `src/browser/view/journey-strip.tsx` · `src/browser/view/map-card.tsx` · `src/browser/view/run-header.tsx` · `src/browser/view/end-window-lines.ts` · `src/browser/view/team-lines.ts` · `src/browser/view/screen-address.ts` · `tests/sim/journey-tiles.test.mjs` · `tests/sim/journey-opening.test.mjs`
- **Read:** `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:32-35` To do · `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:50-55` Acceptance criteria · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-58` browser-view and simulation · `foundations/decisions.md:1029-1041` D-1040 · `foundations/decisions.md:9372-9408` D-118 · `foundations/decisions.md:17738-17764` D-1471 and D-1472 · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:227-235` simulation-inputs · `foundations/invariants.md:1438-1446` saved-game-reader · `src/browser/sim/game.ts:850-890` passMinutes · `src/browser/sim/saved-game.ts:2300-2345` journeyOf · `src/browser/sim/carried-save.ts:320-360` understood · `src/browser/sim/types.ts:940-968` GameJourney · `src/browser/sim/types.ts:1140-1200` GameState
- **Model:** same — it changes many files across the simulation and the view, and two of its answers have to hold by type and by saved-game reading
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, `src/browser/sim/carried-save.ts`, `src/browser/view/screen-address.ts`
- **Checks:** write first the failing tests of (a) in `tests/sim/journey-tiles.test.mjs` and of (b) in `tests/sim/journey-opening.test.mjs`; then `npm run typecheck`, `npm run build`, `node --test tests/sim/journey-tiles.test.mjs tests/sim/journey-opening.test.mjs tests/sim/map-recipe.test.mjs tests/sim/reset-scope.test.mjs tests/sim/carried-save.test.mjs tests/sim/saved-game-journey.test.mjs tests/sim/surroundings.test.mjs tests/sim/outing.test.mjs tests/sim/journey-beside.test.mjs tests/sim/journey-run.test.mjs tests/sim/import-cycles.test.mjs tests/sim/saved-game.test.mjs`, `node --test tests/view/journey-page.test.mjs tests/view/journey-strip.test.mjs tests/view/journey-terrain.test.mjs tests/view/journey-end-window.test.mjs tests/view/end-window-lines.test.mjs tests/view/team-lines.test.mjs tests/view/journey-address.test.mjs tests/view/journey-links.test.mjs tests/view/journey-screen.test.mjs tests/view/run-header.test.mjs tests/view/screen-address.test.mjs` and `python -B tests/invariants/test_simulation_isolation.py`
- **Depends on:** none

### Slice 3 — the reason of a greyed cell in a journey, and the comment remarks

- **Goal:** In a journey, an action or a condition that takes a resource („Zbierz”, „Idź”, „Obchód”, „Tu leży” and every other such) reads „nie ma go w odkrytym świecie” where the player knows at least one resource it may take and none of those lies on a revealed tile (Foundation entries, row 1); who knows none reads „nie znasz jeszcze celu” as today. „Knows” is what the Understanding holds, not what the character's archetype teaches. When a cell is greyed does not change, the new reason stands at the same place in the order of reasons as „nie znasz jeszcze celu”, „Zapas” is unchanged (it takes from the backpack), „Wyczuj” stays open, and on a map nothing changes. The existing test of „Wyczuj” in `journey-picks.test.mjs` that holds the old reason of „Zbierz” changes with it. Besides, five comment remarks, comments only: in `journey-body.test.mjs` the comment „Catches a row of those fed that reads the data of a map a journey does not have.” goes back above the test „a journey has no row of those fed”; the comment line of `styles.css` that begins „map run or a journey, whose picture is 336 px wide” is wrapped as its neighbours are; the comment at `--tile-forest` in `tokens.css` says that the value is the colour of the task pierwsza-podroz, lightened by one step for the 3:1 threshold and accepted by the merge of PR 335, and no longer a provisional choice of an agent (the rest of its source stays); the comment above the screen's header in `run-screen.css` („The header of the screen of a map run”) and the comment above `archetypeCellReason` in `rule-picks.ts` („in a map run”) name the journey too.
- **Change:** `src/browser/view/rule-picks.ts` · `tests/view/journey-picks.test.mjs` · `tests/view/journey-body.test.mjs` · `src/browser/styles.css` · `src/browser/tokens.css` · `src/browser/run-screen.css`
- **Read:** `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:36-49` To do · `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:50-55` Acceptance criteria · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-36` browser-view · `foundations/decisions.md:12646-12699` D-289 · `foundations/decisions.md:12969-13015` D-310, with Foundation entries, row 1 · `src/browser/sim/understanding.ts:460-520` editorRepertoire and understoodRepertoire · `src/browser/tokens.css:51-51` --tile-forest · `src/browser/styles.css:300-318` the shell of the page in the phone layout · `src/browser/run-screen.css:228-245` the header of the screen
- **Model:** same — the three slices run in parallel and five tasks wait, so a retry would hold them all
- **Risk:** none
- **Checks:** write first the failing test in `tests/view/journey-picks.test.mjs`; then `npm run typecheck`, `npm run build`, `node --test tests/view/journey-picks.test.mjs tests/view/rule-picks.test.mjs tests/view/branch-picks.test.mjs tests/view/suppressed-pick.test.mjs tests/view/program-editor.test.mjs tests/view/rule-editor.test.mjs tests/view/item-at-least-editor.test.mjs tests/view/journey-body.test.mjs`, `python -B tests/invariants/test_browser_view_token_values.py`, `python -B tests/invariants/test_design_token_sources.py` and `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 1

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1; test of a journey with a fight | Slice 1 |
| To do 2, 3, 4, 5 | Slice 2 |
| To do 6 | Slice 3; Foundation entries, row 1 |
| To do 7, first, fifth and sixth bullets, and the `styles.css` line of the second | Slice 3 |
| To do 7, the `scene-view.tsx` line of the second bullet | Slice 1 |
| To do 7, third and fourth bullets | Foundation entries, rows 2-3 |
| Settlements to record, row 1 | Foundation entries, row 1 |
| Same seed, same result and events; identical `sweep` | Slice 2, and the orchestrator's `sweep` comparison |
| Saved game shape and version 52; an earlier save loads the same | Slice 2 |
| No other text of the game changes | Slices 1-3 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `scene-view.tsx` belongs to Slice 1, comment remark included | `startsRun` stays and Slice 3 keeps the file: `scene-fight.ts` would import from `scene-memory.ts`, which imports it | one comment line made by another slice |
| `startsRun` moves to `scene-fight.ts` | a new module for one function | a later move |
| The new reason is computed from the resources of the Understanding, apart from the cells' archetype-limited list | widen that list: it would change which cells are greyed | a reason differs in a corner case of another archetype |
| Slice 2 keeps items 2-5 whole, over the limit of changed files | split it: the human fixed three slices, and items 2 and 3 share `end-window-lines.ts` | the slice runs long |
