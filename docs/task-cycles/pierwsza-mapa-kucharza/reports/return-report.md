# Report of the return step

**Status:** done.

## Commit and files

`6f7fdcdd9` (+14 / -6) and a second commit that corrects the *Rejected* line of D-1006 (1/1), `0ffdf5bf5`: `foundations/decisions.md` (4/4), `foundations/glossary.md` (7/0), `tests/sim/map-recipe.test.mjs` (1/0), `tests/sim/data.test.mjs` (1/1), `tests/sim/saved-game-fixture.mjs` (1/1).

## Settlements written, and where

- D-1006 (decision log, the cycle's edit of the projected entry). The recipe after a reset of „Odkrycia": the behaviour is right and the text was short. D-402 brings the Understanding back to a new game's and leaves the maps solved, so "first completion" alone would lose the dish for good; the plan's *Choices* carries the behaviour. Added a second sentence ("A later completion by hand brings it too where the Understanding lacks it, ...") and left the approved first sentence word for word; relation `derives from D-402`, *Rationale* to match, and *Rejected* says that what was weighed is unknown, the sentence being the cycle's own; a `decision:` line on the reset test. **For the request:** the approved projected entry got one sentence more.
- Glossary: new entry `those fed` (a reader could take it for "those who have been fed"). No entry for „wędrowcy": a Polish word of the interface, and the glossary's rules bind English text; "wanderers" in code and comments has its ordinary meaning.
- D-306: already lists „Nakarm" („„Nakarm" counts as „Zjedz" does"); nothing to write.
- D-302: left as it is. Its sentence stays true ("a change zeroes the streak"). The panel does not say that a change also restarts the count of those fed on Las — rozstaje, while it names the order's and the extraction's counts on their maps. The task and plan are silent. **For the human, in the request.**
- Environment facts: none, the change rests on no new source outside the product. Invariants: none written; the entries that derive from changed decisions (streak-program-change, trip-plan-progress, minute-span-split, nature-energy-range, player-map-run-pace, scene-picture-coverage and the neighbours read) still hold as worded, read by their statements. Part map: `browser-view` and `simulation` still describe the parts.

## Parts and their checks:

Checked by me:
- D-1006, "A later completion by hand brings it too where the Understanding lacks it" — `tests/sim/map-recipe.test.mjs`, the reset case (a second completion with the dish held is its neighbour case); "by hand" — the earning-loop case of the same file.
- D-1006, "The first completion ... brings the recipe" — `tests/sim/fed-map.test.mjs`, `map-recipe.test.mjs`; "Work at the camp discovers nothing" — unchecked.

The other changed decisions stand as the fix of the whole-change review corrected them; I did not redo them or re-read the test bodies. Read from their *Verification* fields and the `decision:` lines:

- D-24 — Verification: invariants: map-run-tiles. unchecked: that how often a creature attacks stands in the map's data, or that a map's data may hold one furnace with its tile. Tests with its line: sim/data, sim/fed-map, sim/furnace-distance and 3 more.
- D-71 — Verification: invariants: minute-span-split · nature-energy-range. unchecked: the place of the warmth of enchanted clothing before the ending action, the wear of clothing in a minute of death, the place of the warmth of a furnace in the step of the body, or that a furnace lit in a game minute warms from the next. Tests with its line: sim/body, sim/breastplate, sim/campfire and 19 more.
- D-131 — Verification: invariants: streak-program-change · saved-program-edit · copy-save · trip-plan-progress. unchecked: the beaten attacks at a switch and at a discard, what cold and hunger leave of the beaten attacks and of the count of pieces, the count of those fed at a discard, or that the hunger of one of them leaves the streak as it stands. Tests with its line: sim/completion, sim/copy-actions, sim/encounter-turns and 7 more.
- D-133 — Verification: invariants: design-token-contrast. Tests with its line: sim/completion, sim/data, sim/extracted-here-data and 14 more.
- D-135 — Verification: none Tests with its line: sim/run-record, sim/saved-game, view/end-window and 3 more.
- D-136 — Verification: invariants: streak-program-change · trip-plan-progress. unchecked: that a solving condition names neither the action, the tool nor the archetype that brings its result about. Tests with its line: sim/completion, sim/data, sim/encounters and 12 more.
- D-448 — Verification: unchecked: what a map may differ in from the map that opens it, that a map of the game measures harder than the map that opens it, that a wall never refuses to be entered or solved for the lack of its thing, or that any difference is enough. Tests with its line: balance/progression, balance/progression-archetype, balance/progression-character.
- D-466 — Verification: unchecked: the place of a map or a rung that a later change adds. Tests with its line: sim/data, sim/fed-map, sim/furnace-map and 4 more.
- D-1090 — Verification: unchecked: that the tile of those fed is revealed as any other and may hold resources, or that cold does not act on them. Tests with its line: sim/data, sim/fed, sim/fed-condition and 3 more.
- D-1023 — Verification: unchecked: that no dish is the best for everything, each being better than the others in a context of its own. Tests with its line: sim/camp-cooking, sim/dish-effect, sim/dishes-data and 3 more.
- D-1091 — Verification: unchecked: that no branch of the character adds to the portion. Tests with its line: sim/fed, sim/feed, view/rule-picks.
- D-377 — Verification: invariants: nature-energy-range. Tests with its line: sim/body, sim/campfire, sim/encounters and 2 more.
- D-479 — Verification: unchecked: which skill the use of the sword in a fight grows. Tests with its line: balance/craftwork, sim/archetypes, sim/catalog-loot-weapons and 12 more.
- D-118 — Verification: invariants: player-map-run-pace · minute-span-split. unchecked: that a load of a saved game state of the current version adds no discovery. Tests with its line: sim/carried-save, sim/completed-understanding, sim/data and 6 more.
- D-121 — Verification: invariants: first-exploration-discovery · new-account-first-pass. unchecked: „Sytość” and the dried berry that a summoned berry brings, what reveals the mushroom and the herb, a bear beaten in a map run, „Wyrzuć” where the loot of a beaten attack fills the backpack or a character enters a map with it full, the hide carrier brought in a map run, or that the first sword crafted brings „Zaklnij płomykiem”. Tests with its line: sim/actions, sim/carried-save, sim/catalog-food-fire and 18 more.
- D-1093 — Verification: none Tests with its line: sim/feed.
- D-376 — Verification: unchecked: the number field of the rule panel taking the range and step of „Wolne miejsca w plecaku” and of „Czas do możliwej napaści”, or the number either of the two starts with in the program editor. Tests with its line: sim/attack-possible, sim/condition-direction-check, sim/condition-directions and 14 more.
- D-380 — Verification: none Tests with its line: sim/actions, sim/combat, sim/cooking-start and 19 more.
- D-443 — Verification: unchecked: that no former kind of action is translated, the kinds and the targets of the actions of a furnace, or that an item laid with the property of a food becomes a target of „Nakarm”. Tests with its line: balance/overlay, sim/action-targets, sim/combat and 13 more.
- D-1095 — Verification: none Tests with its line: sim/fed-condition, view/rule-picks.
- D-1092 — Verification: unchecked: a map other than Las — rozstaje that asks for feeding. Tests with its line: sim/data, sim/fed-map.
- D-1007 — Verification: none Tests with its line: sim/camp-data, sim/camp-landing, sim/camp-minutes and 2 more.
- D-290 — Verification: unchecked: the columns of the cells of a pick. Tests with its line: sim/actions, sim/data, sim/discovery and 15 more.
- D-306 — Verification: unchecked: the number confirmed by leaving its field or the tap of a real phone. Tests with its line: sim/data, view/action-suggestion, view/branch-picks and 19 more.
- D-308 — Verification: invariants: rule-state-from-pick. unchecked: the colours the marks take, or the signs after a completion on the screen. Tests with its line: sim/joined-program, sim/pick-reading, sim/rule-signs and 7 more.
- D-363 — Verification: unchecked: the field of the action chosen as the panel draws it with „Zjedz”, „Zasil” or „Zapal”, or the row of a rule with „Zjedz”, „Zasil”, „Zapal”, „Ucisk” or „Wyrzuć”. Tests with its line: sim/action-targets, sim/actions, sim/campfire and 21 more.
- D-988 — Verification: none Tests with its line: view/action-suggestion.
- D-1094 — Verification: none Tests with its line: view/fed-map-lines, view/map-lines.
- D-19 — Verification: invariants: terrain-drawing-numbers. unchecked: hovering and a tap as a real browser delivers them, or what the player does on the drawing other than a click. Tests with its line: view/fed-terrain, view/furnace-terrain, view/run-screen and 2 more.
- D-311 — Verification: unchecked: the two columns, the clock while the editing of a rule stands, that the editing stands again as it was once the end-of-run window closes, the place of that window under the menu bar or the width of the badges. Tests with its line: view/body-row-cells, view/body-row-explanation, view/chronicle-game and 17 more.
- D-368 — Verification: unchecked: the menu bar and the row of warnings staying above the window, the place of the sections, or the middle part scrolling while the buttons stay fixed. Tests with its line: browser/end-window, view/archetype-death, view/chronicle and 8 more.
- D-369 — Verification: none Tests with its line: sim/fed, sim/gear-wear, sim/run-record and 3 more.
- D-512 — Verification: unchecked: how well an icon stands out from `tile-revealed` or `tile-hidden`. Tests with its line: view/fed-terrain, view/terrain-picture, view/world-area.
- D-1027 — Verification: none Tests with its line: view/body-row-dish, view/mushrooms-dish.
- D-1096 — Verification: unchecked: that the numbers of the game's rules stay exact. Tests with its line: view/body-row-explanation.
- D-344 — Verification: unchecked: that a dish a portion replaces writes no entry. Tests with its line: sim/campfire, sim/dish-effect, view/archetype-death and 5 more.
- D-318 — Verification: unchecked: „Zasil” with a fuel other than the stick, „Zapal” with a thing to light other than the stick, or „Zjedz” with a food other than the berry, or where „Idź — wędrowcy” takes the character. Tests with its line: view/cooking-scene, view/furnace-work, view/lantern-scene and 5 more.
- D-622 — Verification: unchecked: how a layout comes about and what its things look like, or that a far strip may reach into the furnace's place. Tests with its line: view/scene-landscape, view/scene-props, view/scene-stage-landscape.
- D-720 — Verification: invariants: scene-picture-coverage. unchecked: what the movements, the props, the things in the hands and the worn things look like, whether a player tells at 1× the actions this decision sets apart, or the beat at a faster pace of an action outside a fight other than a gathering. Tests with its line: view/cooking-scene, view/doing-movements, view/fight-coverage and 11 more.
- D-1097 — Verification: none Tests with its line: view/fed-pictures, view/scene-fed.
- D-477 — Verification: unchecked: that the runs of a supplier are never fed themselves. Tests with its line: balance/progression, balance/progression-archetype, balance/progression-character and 1 more.
- D-982 — Verification: none Tests with its line: balance/craftwork, balance/extraction-stock, balance/ore-mark and 2 more.
- D-1098 — Verification: none Tests with its line: balance/craftwork.
- D-455 — Verification: unchecked: „Wyrzuć — {rzecz}” with its thing in a pocket, „Skrzesaj — Patyk” with a stick in the main hand alone, the actions of a furnace with their piece in the gear alone, or „Rozpal latarenką — ognisko” with its stick in the main hand alone, or that „Nakarm” takes no portion from the gear. Tests with its line: sim/data, sim/drop, sim/feed and 6 more.
- D-527 — Verification: tests: the moment of a program rule that cannot start begun only at an amber bar, a rule whose action goes on while another wins starting it only once its action ends, and an amber bar below it starting it; the step standing at the highest amber bar on the screen, staying at it while it is amber, moving to the highest other amber bar when it stops, and the moment lasting while any bar is amber. Tests with its line: view/tutorial-copy-amber, view/tutorial-moments, view/tutorial-tracker.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` (heavy queue) | 0 | |
| `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/map-recipe.test.mjs tests/sim/saved-game.test.mjs` (heavy queue) | 0 | 194 pass, 0 fail |
| `npx prettier --check` on the three test files | 0 | |
| `foundation_check.py`, after the commit | 0 | 0 errors |
| `check_instructions.py` | 0 | 0 errors, 0 warnings |

Not run: `npm test` (the full gate, CI on the request).

**Own-work check.** Requirement: the new sentence of D-1006 is true of the code and no quotation of D-1006 broke. The reset case passes and the foundation check reports 0 errors.

**Walk:** the step alters no behaviour of the running product (texts and comments only).

## Other places that state what changed

Searched: the names and words of the change (those fed, wanderers, the two dishes, "no map holds", lantern and stone, „Idź — piec", first completion with recipe, counts of actions and trees).
- Changed: the comment over `SEEN` in `tests/sim/saved-game-fixture.mjs` (19 trees, 23 actions -> 20, 25); "the two dishes are no resource" in `tests/sim/data.test.mjs`.
- Already right: the places the slices' reports named (guidelines, skills `loop2-balance` and `loop2-scene-art`, test headers, `rule-picks.ts`, `body-row.ts`, `end-window-lines.ts`).
- Named only, not made stale by this change: `tests/sim/furnace-walk.test.mjs:2` says no map of the game holds a furnace yet (`main` already has furnace maps).

## Choices

- D-1006: a sentence added rather than "first" removed; if wrong, one sentence to delete and the behaviour to change in `game.ts`.
- The definition of `those fed` says "people", as D-136 does; the task of animals (18) will have to widen it.

## Reaches beyond the dispatch

The reports of the slices searched for their sections on other places and the foundation; D-302, D-402, D-1006, D-1017 and the neighbouring invariants by range; the plan's *Choices*.

## Working copies

`.runs/return/` under the worktree (two scripts and logs), removed. No worktree or clone made.

**Unread material:** `cycle.md` (not to be read). Of the plan, *Choices* and search hits only.

**Searches not found or unclear:** none.
