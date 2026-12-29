# Plan — Rzeczy z pieca: żelazny kilof, napierśnik i dwie kolejne mapy z piecem

- Task: .runs/task-cycles/rzeczy-z-pieca/task.md
- Spec: none
- Base: 4a8e461b

Order around the other session (branch task/praca-w-obozie): the slices are made on the base 4a8e461b, without waiting for it (the day's adviser, amended). Its changes are merged in once, at the first boundary between slices after its request is merged into main; the saved game version and the new decisions of this task are then renumbered in one step.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| row 1 | sentence of D-995 (the task's D-993 before task 13 merged) | Settlements to record, row 1 | Slices 7, 9 |
| row 2 | sentence of D-959 | Settlements to record, row 2 | Slices 13, 17, 18 |
| row 3 | sentence of D-24 | Settlements to record, row 3 | Slices 2, 13 |
| row 4 | sentence of D-953 | Settlements to record, row 4 | Slices 3, 7 |
| row 5 | sentence of D-481 | Settlements to record, row 5 | Slice 8 |
| row 6 | decision | Settlements to record, row 6 | Slices 3, 8, 9 |

## Slices

### Slice 1 — move the worn things out of items.ts

- **Goal:** The data of the clothing and of the shield (fiberCap, fiberTunic, fiberLeggings, leatherTunic, furTunic, hideShield) stand in a new file `src/browser/sim/data/items-worn.ts` as plain written literals `as const`, without any import from `items.ts`; `items.ts` spreads them at the same place, so the order of the items and every value are unchanged, and its `satisfies` still covers them. Nothing is re-exported. The content-data guideline's table of files names the new file. No behaviour changes. The reason: `items.ts` holds 742 counted lines of the 800 of D-425 and two new items would pass it.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/items-worn.ts` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `foundations/decisions.md:898-916` D-425 · `foundations/decisions.md:299-329` D-18 · `foundations/part_map.md:37-54` simulation · `src/browser/sim/data/branches-of-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 2 — a furnace map can keep a resource away from its furnace

- **Goal:** The data of a resource of a map can give the least distance in tiles from the map's furnace at which it lies; the draw of the layout puts none of it on a nearer tile. The draw order of D-22 is unchanged: each tile and resource still takes its one draw, and the fallback that places a resource no tile got picks among the allowed tiles only. Every map of today, which gives no such distance, draws the same tiles as before. A test of the new behaviour is written first, on a made-up map in the test.
- **Change:** `src/browser/sim/data/map-defs.ts` · `src/browser/sim/layout.ts` · `tests/sim/furnace-distance.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:32-32` To do, item 4 · `.runs/task-cycles/rzeczy-z-pieca/task.md:199-199` Settlements to record, the third · Foundation entries, row 3 · `foundations/decisions.md:6223-6262` D-24 · `foundations/decisions.md:6176-6222` D-22 · `foundations/decisions.md:6816-6830` D-993 · `foundations/invariants.md:397-407` map-run-layout · `foundations/invariants.md:296-307` map-run-tiles · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/hex.ts` · `tests/sim/layout.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-distance.test.mjs` (written first, failing) · `npm test -- tests/sim/layout.test.mjs` · `npm test -- tests/sim/map-run-layout.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 3

### Slice 3 — the iron pickaxe and the breastplate exist and are made at a burning furnace

- **Goal:** Two items kept piece by piece exist, made only at a burning furnace and revealed by the lighting of a furnace (also the next lighting of a character who lit one before). `ironPickaxe`, „żelazny kilof” (genitive „żelaznego kilofa”, plural „żelazne kilofy”, „żelaznych kilofów”, instrumental „żelaznym kilofem”): 4 ore, 1 stick, 1 rope, 40 minutes; main hand; a tool of extraction with 50 uses drawn with width 6 and bonus 2; sharpened as the pickaxe is (1 stone or a use of the whetstone, gives back 20); reforged into 2 ore; its data stand in `items.ts`. `breastplate`, „napierśnik” (genitive „napierśnika”, instrumental „napierśnikiem”, plural „napierśniki”, „napierśników”): 6 ore and 2 wolfHide, 40 minutes; place torso, both archetypes; a new mark of armour of its own (neither clothing nor shield) with reduction 2, insulation 10 percent and 40 blows; reduction and insulation fixed, blows drawn with width 6 and bonus 2; reforged into 3 ore; description „Żelazny napierśnik, który chroni przed ciosami i słabo grzeje.”; its data stand in `items-worn.ts`. The armour mark is a kind of piece in `pieces.ts` whose wear limit is its blows. The icons are copied from `.runs\project-refinement\piec\ic\lorc_breastplate.svg of the main checkout` to `assets/icons/breastplate.svg` and from `...\delapouite_war-pick.svg` to `assets/icons/war-pick.svg` and credited. `SAVED_GAME_VERSION` goes up by one from the value at the slice's base (36 at the base, so 37, provisional: it is renumbered when the camp work is merged in), with its comment saying why. The two identifiers are entered in the register of `former-names.test.mjs`. Left out here: the effects in combat and warmth of the armour (slice 8), the extraction price and the tree (slice 7). Tests left failing on purpose: `tests/sim/saved-game.test.mjs` and `tests/sim/carried-versions.test.mjs` (slice 4), `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` (slice 5), the tests under `tests/sim/` that list the items (slices 6 and 6b) and under `tests/view/` (slice 7 for the tree, slice 11 for the others). Name in the report every other failing test. Walk the change in the running product: making each of the two at a burning furnace.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/items-worn.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/data/icon-credits.ts` · `src/browser/view/credit-lines.ts` · `assets/icons/breastplate.svg` · `assets/icons/war-pick.svg` · `tests/sim/former-names.test.mjs` · `tests/sim/furnace-things.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · `.runs/task-cycles/rzeczy-z-pieca/task.md:39-41` To do, items 9-11 · Foundation entries, rows 4, 6 · `foundations/decisions.md:299-329` D-18 · `foundations/decisions.md:7576-7598` D-953 · `foundations/decisions.md:7599-7619` D-994 · `foundations/decisions.md:9432-9444` D-998 · `foundations/decisions.md:15116-15138` D-456 · `foundations/decisions.md:15351-15369` D-469 · `foundations/decisions.md:15393-15434` D-471 · `foundations/decisions.md:15435-15449` D-472 · `foundations/decisions.md:4088-4136` D-206 · `foundations/invariants.md:236-246` content-identifiers · `foundations/invariants.md:1078-1087` save-version · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/furnace.ts` · `src/browser/sim/saved-game.ts:100-145` SAVED_GAME_VERSION · `tests/sim/sword.test.mjs` · `tests/sim/forge.test.mjs`
- **Model:** same — the items reach pieces, saved game and Understanding at once
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `assets/icons/**`
- **Checks:** `npm test -- tests/sim/furnace-things.test.mjs` (written first, failing) · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 4, 6

### Slice 4 — the saved game tests hold the new version and the one before it

- **Goal:** The full document of the current version in `saved-game.test.mjs` has the new version and both new items (slice 3 added `ironPickaxe` and `breastplate` to the backpack keys and raised `SAVED_GAME_VERSION`); the version that stopped being current is kept whole in a new document file and tested in `carried-versions.test.mjs` with its own `carried-fields-<version>.test.mjs`, following the steps of the saved-game guideline. The numbers in the two new file names are the version before slice 3 (36). Older saves load through the carrying reader. A piece of each new item and its wear survive saving and loading. The tests `saved-game.test.mjs` and `carried-versions.test.mjs`, left failing by slice 3, pass, and so do `carried-fields.test.mjs` and `carried-fields-versions.test.mjs`.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-document-36.mjs` · `tests/sim/carried-fields-36.test.mjs` · `tests/sim/carried-fields-fixture.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:41-41` To do, item 11 · `foundations/decisions.md:4088-4136` D-206 · `foundations/decisions.md:707-776` D-213 · `foundations/invariants.md:1078-1087` save-version · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `tests/sim/saved-game.test.mjs:1-200` the head and the helpers of the test of the document
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-fields-36.test.mjs` · `npm test -- tests/sim/carried-fields-versions.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

### Slice 5 — the other saved game tests hold the new items

- **Goal:** `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs`, left failing by slice 3 (it added `ironPickaxe` and `breastplate` and raised the saved game version), and `camp-programs`, `carried-save`, `enchanted-piece`, `furnace-walk`, `saved-game-extracted-here`, `saved-game-made-here`, `saved-game-meal` under `tests/sim/`, which slice 3 also left failing on their documents of the former version, pass with the new items and version, and the pieces test covers a breastplate with its reduction, insulation and blows and a worn iron pickaxe.
- **Change:** `tests/sim/camp-programs.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/enchanted-piece.test.mjs` · `tests/sim/furnace-walk.test.mjs` · `tests/sim/saved-game-extracted-here.test.mjs` · `tests/sim/saved-game-made-here.test.mjs` · `tests/sim/saved-game-meal.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `foundations/invariants.md:1078-1087` save-version · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/camp-programs.test.mjs` · `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/sim/enchanted-piece.test.mjs` · `npm test -- tests/sim/furnace-walk.test.mjs` · `npm test -- tests/sim/saved-game-extracted-here.test.mjs` · `npm test -- tests/sim/saved-game-made-here.test.mjs` · `npm test -- tests/sim/saved-game-meal.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

### Slice 6 — the simulation tests that list the items hold the two new ones: data, identifiers, catalogue

- **Goal:** The tests under `tests/sim/` that write out the items, their targets, gear and pieces pass with `ironPickaxe` and `breastplate` (added by slice 3). Run each file of the Change before editing; change only what the new items make false; a file of the list that already passes stays unchanged. In `data.test.mjs`, the invariant's list of identifiers in `content-identifiers.test.mjs` gets the two new names; `sword.test.mjs` (no recipe but the sword's names a place of work) is corrected; the test of the numbers of „Czas palenia pieca” (about line 920) gets the line `decision:` naming D-376 and D-994, a finding left from the review of the furnace change. A failing test of `tests/sim/` outside this list is fixed only where the new items cause it, and named in the report.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/catalog-wearables.test.mjs` · `tests/sim/item-sources.test.mjs` · `tests/sim/sword.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · `foundations/decisions.md:15351-15369` D-469 · `foundations/decisions.md:7599-7619` D-994 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/items.ts:600-650` the data of the sword
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

### Slice 6b — the simulation tests of gear, pieces and fights hold the two new items

- **Goal:** The tests of `tests/sim/` of the Change, of action targets, gear, pieces, throws, combat and mending, pass with `ironPickaxe` and `breastplate` (added by slice 3). Run each file before editing; change only what the new items make false; a passing file stays unchanged; a failing test of `tests/sim/` outside this list and that of slice 6 is fixed only where the new items cause it, and named in the report.
- **Change:** `tests/sim/action-targets.test.mjs` · `tests/sim/gear-state.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/pieces.test.mjs` · `tests/sim/throw.test.mjs` · `tests/sim/combat.test.mjs` · `tests/sim/mending.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · `foundations/decisions.md:15351-15369` D-469 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/items.ts:600-650` the data of the sword
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

### Slice 7 — the iron pickaxe extracts, and the tree of the furnace acts on all three things

- **Goal:** With the iron pickaxe in hand „Odłup” and „Rozłup” work as with the pickaxe (same time, chance and uses taken, only more uses in all), the price names the tool in the main hand, and „Rozłup” breaks that tool; with no tool of extraction in hand the price is as today. Making either thing, and reforging either, practises „Praca przy piecu” alone, and its level moves their drawn numbers; sharpening the iron pickaxe practises what sharpening the pickaxe practises, and needs the branch „Ostrzenie” as it does. „Wprawne kucie” shortens all three makings and reforgings; „Hartowanie” gives +5 per rank to the blows of the sword and of the breastplate and to the uses of the iron pickaxe; „Przekuj” turns a piece of the backpack worn at least to half into half its ore (sword 3, iron pickaxe 2, breastplate 3), and its refusal counts „użyć” for a tool and „ciosów” otherwise. The descriptions of the three branches speak of all three things. The branches of „Wytwarzanie narzędzi” and „Wytwarzania ubrań” that change a piece at its making do not act on the two. `program.ts` holds 796 counted lines of 800: the change adds at most 3; if it needs more, stop and return. Test `tests/view/furnace-tree.test.mjs`, left failing by slice 3 if at all, passes. Slice 3 left failing, until the two makings grow „Praca przy piecu”, `tests/sim/action-targets.test.mjs`, `tests/sim/repertoire.test.mjs`, `tests/view/archetype-picks.test.mjs`, `tests/view/furnace-pick.test.mjs`, `tests/view/rule-picks.test.mjs`: they pass after this slice; where one still fails for another reason, report it. In `data/skills.ts` the `grownBy` of `furnaceWork` gets the pairs `craft` and `reforge` of both items: today it lists the sword alone, so a character with no predisposition can make them (executors 6 and 6b). Walk the change in the running product.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/furnace.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/branches-of-furnace.ts` · `tests/sim/iron-pickaxe.test.mjs` · `tests/sim/reforge.test.mjs` · `tests/sim/furnace-tree.test.mjs` · `tests/view/furnace-tree.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:27-31` To do, items 1-3 · Foundation entries, rows 1, 4 · `foundations/decisions.md:8897-8913` D-995 · `foundations/decisions.md:7576-7598` D-953 · `foundations/decisions.md:8521-8545` D-479 · `foundations/decisions.md:15435-15449` D-472 · `foundations/decisions.md:15450-15462` D-473 · `foundations/decisions.md:8726-8750` D-562 · `foundations/decisions.md:15510-15528` D-561 · `foundations/decisions.md:898-916` D-425 · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/extraction.ts` · `src/browser/sim/mending.ts:1-140` sharpening · `src/browser/view/item-target-pick.ts`
- **Model:** same — price, practice and the branch effects change across several modules
- **Risk:** none
- **Checks:** `npm test -- tests/sim/iron-pickaxe.test.mjs` (written first, failing) · `npm test -- tests/sim/reforge.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/view/furnace-pick.test.mjs` · `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/sim/furnace-tree.test.mjs` · `npm test -- tests/view/furnace-tree.test.mjs` · `npm test -- tests/sim/extraction-tools.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 1, 4

### Slice 8 — the breastplate protects, wears, breaks and warms

- **Goal:** A worn breastplate takes 2 off each blow of a creature, added to the reduction of the shield; it wears one blow where a blow reaches it (damage above 0 after the pending dodge, as for the shield), takes no wear from minutes, and breaks at its blows, with the event of a broken piece so that the chronicle of the map run says so. Order in a blow: dodge, „płomyk”, shield, breastplate, then the cut of „Kopnij w łapę”; the breastplate alone never brings a blow to zero: a blow that without it would take at least 1 takes at least 1. It takes 10 percent of the cooling, added to clothing under the same cap. „Zaklnij ciepłem”, „Załataj”, „Napraw” and „Wielka odnowa” do not act on it, held by tests. In `enchanting.test.mjs` (about line 262) the test whose name counts four marked weapons is corrected to try the sword too, a finding left from the review of the furnace change. Walk the change in the running product.
- **Change:** `src/browser/sim/worn.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/run.ts` · `tests/sim/breastplate.test.mjs` · `tests/sim/enchanting.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:28-30` To do, item 2 · Foundation entries, rows 5, 6 · `foundations/decisions.md:7764-7793` D-144 · `foundations/decisions.md:15296-15346` D-481 · `foundations/decisions.md:6965-6989` D-58 · `foundations/decisions.md:6289-6313` D-71 · `foundations/decisions.md:15566-15592` D-792 · `foundations/decisions.md:13456-13528` D-340 · `foundations/invariants.md:226-235` simulation-inputs · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/combat-spells.ts:190-231` the cut of blows · `tests/sim/shield.test.mjs`
- **Model:** same — combat, body and run events change together
- **Risk:** none
- **Checks:** `npm test -- tests/sim/breastplate.test.mjs` (written first, failing) · `npm test -- tests/sim/shield.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/clothing.test.mjs` · `npm test -- tests/sim/enchanting.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 5, 6

### Slice 9 — the screens tell what the breastplate and the branches do

- **Goal:** The words of the gear, of Wiedza and of the explanation of temperature name the breastplate's numbers as the player sees them: its blows worn and its limit, the damage it takes off, its 10 percent of cooling; the explanation of temperature counts it where it says what worn things take off the cooling; a player reads that it protects against blows and warms weakly. The preview of „Hartowanie” reads right for blows and uses. Today `kindNumbers` in `gear-lines.ts` treats an armour piece as a weapon (a breastplate reads „undefined obrażeń”), and `gearParts` in `knowledge-facts.ts` gives an armour row nothing: both are corrected. Slice 8 already corrected the armour words in `gear-lines.ts` and the armour numbers in `knowledge-facts.ts`: check them, do not redo them. Walk the change in the running product.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/knowledge-facts.ts` · `src/browser/view/knowledge-card-facts.ts` · `src/browser/view/body-row.ts` · `tests/view/breastplate-words.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:28-31` To do, items 2-3 · Foundation entries, rows 1, 6 · `foundations/decisions.md:15296-15346` D-481 · `foundations/decisions.md:6965-6989` D-58 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/breastplate-words.test.mjs` (written first, failing) · `npm test -- tests/view/gear-lines.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm test -- tests/view/body-row-explanation.test.mjs` · `npm test -- tests/view/body-row-clothing.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Slice 8

### Slice 10 — the iron pickaxe is a drawn thing of the hand

- **Goal:** The iron pickaxe shows in the hand standing, walking and fighting, posed as the pickaxe is through its held thing, without copying those poses. Its picture is `assets/sprites/held-iron-pickaxe.png`, taken from `.runs\project-refinement\rzeczy-z-pieca\rysunki\kilof-1\ of the main checkout` (read its README.txt whole), so that another variant is a swap of that one file. The README says that with the poses of the pickaxe the iron one covers the face in a few frames (elementalMage columns 8 and 13, craftsman column 13 of `READY_HANDS`) and gives own poses for those: take them, so that `ready-hands` passes. README.md names the picture. Left to slice 10b: „Odłup”, „Rozłup” and „Naostrz”. Walk the change in the running product.
- **Change:** `assets/sprites/held-iron-pickaxe.png` · `src/browser/sim/data/held-things.ts` · `src/browser/sim/data/ready-hands.ts` · `README.md` · `tests/view/held-things.test.mjs` · `tests/view/icons.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:39-39` To do, item 9 · `foundations/decisions.md:14266-14286` D-540 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md:313-341` A thing in a hand and the weapon hand · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/held-things.test.mjs` (written first, failing) · `npm test -- tests/ready-hands.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7

### Slice 10b — extraction and sharpening draw the pickaxe actually in the hand

- **Goal:** In „Odłup”, „Rozłup” and „Naostrz” the tool of the main hand is drawn: the iron pickaxe where it is held (slice 10 made it a drawn thing of the hand), not always the pickaxe, whose name the movement data write today. A character with the pickaxe looks as before. Walk the change in the running product.
- **Change:** `src/browser/view/scene-movement.ts` · `src/browser/sim/data/movements-doings.ts` · `tests/view/held-iron-pickaxe-work.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:39-39` To do, item 9 · `foundations/decisions.md:14266-14286` D-540 · `foundations/decisions.md:14441-14459` D-711 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `src/browser/view/scene-actions.ts`
- **Model:** same — the view picks the drawing by several ways
- **Risk:** none
- **Checks:** `npm test -- tests/view/held-iron-pickaxe-work.test.mjs` (written first, failing) · `npm test -- tests/view/doing-movements.test.mjs` · `npm test -- tests/view/scene-movement.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10

### Slice 11 — the view tests that list the items hold both things

- **Goal:** The tests of `tests/view/` left failing by slice 3 (it added the items `ironPickaxe` and `breastplate` with their icons; they list items, icons and gear) pass, except those of the maps. Run each file of the Change before editing; a passing file stays unchanged; a failing view test outside the list caused by the items is fixed and named in the report.
- **Change:** `tests/view/icons.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/program-editor.test.mjs` · `tests/view/judging-cache.test.mjs` · `tests/view/action-suggestion.test.mjs` · `tests/view/gear-rule-panel.test.mjs` · `tests/view/repair-pick.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/items.ts:600-650` the data of the sword
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10b

### Slice 12 — the breastplate is drawn on both characters

- **Goal:** A worn breastplate shows on the mage and on the craftsman in every frame and part drawing. Follow the steps of README.md „A new thing worn on the body”: the material `breastplate.png` of each character from the variant the drawing agent recommends in `.runs\project-refinement\rzeczy-z-pieca\rysunki\ of the main checkout` (its README.txt), `breastplate` in `gear.worn` of both `parts.json`, run `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`, handle any obsolete output they report for removal and commit all their output, never edited by hand; then the entry in `worn-things.ts` and README.md. Another variant is then a swap of the two material files and a rerun. If the folder holds no drawing, stop and return. Walk the change in the running product.
- **Change:** `assets/sprite-sources/mage/breastplate.png` · `assets/sprite-sources/craftsman/breastplate.png` · `assets/sprite-sources/mage/parts.json` · `assets/sprite-sources/craftsman/parts.json` · `assets/sprites/*-breastplate*.png` · `src/browser/sim/data/worn-things.ts` · `README.md` · `tests/view/worn-layers.test.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:39-39` To do, item 9 · `foundations/decisions.md:14266-14286` D-540 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md:193-234` the frames of the characters and a new worn thing · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `scripts/mage-sprites.mjs:1-40` the steps of a new worn thing
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/worn-coverage.test.mjs` · `npm test -- tests/view/worn-layers.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/craftsman-sprites.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11

### Slice 13 — the two maps exist and the older ore maps keep the iron pickaxe out

- **Goal:** Two maps of the region Zbocze, kind slope, opened by „Zbocze — stary piec” (`slopeFurnace`), measured by the craftsman, standing in the data right after it in this order: `slopeLong` „Zbocze — długi stok” and `slopeForge` „Zbocze — kuźnia pod granią”. Each has a fixed furnace, its own landscape layout (`slope9`, `slope10`), a time of day and weather pair no other slope map has, a solving text and a goal sentence, and a streak of 240 minutes. `slopeLong`: larger than 5 × 5; ore never nearer than 3 tiles to the furnace (the datum slice 2 added), its goal sentence saying the ore lies far; 2 swords made on the map; keeps out sword, ore, pickaxe and ironPickaxe. `slopeForge`: cold, no ore among its resources, its goal sentence saying the player brings 12 ore from home; 1 sword and 1 breastplate made on the map; keeps out sword, breastplate and wolfHide, so ore may be brought; wolves attack as often as on „Las — wilczy trop”; warming at the furnace works as everywhere. A sword or a breastplate worn on entry enters and does not count. `slopeGully` (its rung inherits) and `slopeFurnace` keep ironPickaxe out too; a pickaxe in hand still enters. The other numbers are starting values for the tuning of slices 17-19. The identifiers are entered in the register of `former-names.test.mjs`. Tests left failing on purpose: those under `tests/sim/` (slice 14) and `tests/view/` (slices 15 and 16) that write out every map. Walk the two map pages in the running product.
- **Change:** `src/browser/sim/data/map-rows-furnace.ts` · `src/browser/sim/data/map-rows-ore.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-words.ts` · `tests/sim/former-names.test.mjs` · `tests/sim/furnace-maps-two.test.mjs` · `balance/engine.mjs` · `tests/sim/understanding-fixture.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:32-38` To do, items 4-8 · Foundation entries, rows 2, 3 · `foundations/decisions.md:6223-6262` D-24 · `foundations/decisions.md:6514-6545` D-136 · `foundations/decisions.md:10395-10416` D-187 · `foundations/decisions.md:6712-6732` D-448 · `foundations/decisions.md:6782-6800` D-466 · `foundations/decisions.md:6831-6845` D-997 · `foundations/decisions.md:14368-14380` D-621 · `foundations/decisions.md:14381-14401` D-622 · `foundations/decisions.md:14860-14874` D-1001 · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:37-54` simulation · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:1-115` start and operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-scene-art/SKILL.md:539-628` Landscapes, light and weather · `tests/sim/furnace-map.test.mjs` · `src/browser/sim/data/maps.ts:540-710` the slope maps and the spread of the furnace maps
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-maps-two.test.mjs` (written first, failing) · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `npm test -- tests/sim/furnace-map.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 3 · Foundation entries, rows 2, 3

### Slice 14 — the simulation tests that write out every map hold the two maps

- **Goal:** The tests under `tests/sim/` that write out every map or the items kept out pass with `slopeLong`, `slopeForge` and the new kept-out items (added by slice 13). Change only what those make false; a passing file of the list stays unchanged; a failing test outside it caused by them is fixed and named in the report.
- **Change:** `tests/sim/content-identifiers.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/map-run-tiles.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/ore-maps.test.mjs` · `tests/invariants/program_fixture.py`
- **Added after slice 13:** `tests/sim/catalog-loot-weapons.test.mjs:196` fails since an earlier slice of this task (the expectation of the tree of tools lacks the `ironPickaxe` entries): correct it here.
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:32-38` To do, items 4-8 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/map-rows-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each `.mjs` test of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

### Slice 15 — the view tests of the catalogue and the lines of a map hold the two maps

- **Goal:** The tests of `tests/view/` of the Change, of the catalogue, the lines of a map and the drawings page, pass with the maps `slopeLong` and `slopeForge` (added by slice 13). Change only what the maps make false; a passing file stays unchanged; a failing test outside the list caused by them is fixed and named in the report.
- **Change:** `tests/view/catalog-lines.test.mjs` · `tests/view/map-catalog.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/drawings-list.test.mjs` · `tests/view/maps-screen.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/map-rows-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

### Slice 16 — the other view tests hold the two maps

- **Goal:** The tests of `tests/view/` of the Change, of the end window, the strips and the scene, the contrast of the frost on the new times and weathers included, pass with the maps `slopeLong` and `slopeForge` (added by slice 13). Change only what the maps make false; a passing file stays unchanged; a failing test outside the list caused by them is fixed and named in the report.
- **Change:** `tests/view/end-window-lines.test.mjs` · `tests/view/region-strips.test.mjs` · `tests/view/scene-frost-contrast.test.mjs` · `tests/view/scene-look.test.mjs` · `tests/view/strip-lines.test.mjs`
- **Added after slice 13:** the texts that list the maps and their times of day are stale after slice 13: `.claude/skills/loop2-scene-art/SKILL.md` around lines 594-600 and `.claude/skills/loop2-balance/SKILL.md` around lines 47-70 and 830, each with its `.agents/skills/` copy; correct them (they are outside *Change*; name them in the report).
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/map-rows-furnace.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

### Slice 17 — „Zbocze — długi stok” is tuned with its reference program

- **Goal:** A reference program of `slopeLong` for a craftsman exists with a variant for the iron pickaxe, and the numbers of the map meet, measured with the balance instrument and its sweeps on seeds named in the report: (a) D-959 as extended by Foundation entries, row 2, with the pickaxe and with the iron pickaxe: the program that sharpens solves a larger share than the same without sharpening and than one making new pickaxes in as many backpack places, for a craftsman with no branch of „Wydobycie”, with „Rozłupanie” on both sides, with each branch of „Wydobycie” alone and in full, and with „Bogata żyła” and „Wytrzymałe narzędzia” in full together; (b) the program of the first furnace map (`slopeFurnaceSword`) with only the number of swords changed solves at most half the share of the program written for `slopeLong`. After three failed tuning attempts, return with the measurement and a question. A test holds that the program solves the map on named seeds. Numbers change only in the data of the game. Where the number of reference programs is written in the balance skill's two copies, update both.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/furnace-long-slope.test.mjs` · `src/browser/sim/data/map-rows-furnace.ts` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:43-47` Acceptance criteria · Foundation entries, row 2 · `foundations/decisions.md:14845-14859` D-959 · `foundations/decisions.md:6689-6711` D-438 · `foundations/decisions.md:14690-14712` D-477 · `foundations/decisions.md:14860-14874` D-1001 · `foundations/invariants.md:1408-1417` first-map-balance · `foundations/part_map.md:134-145` balance-tools · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `tests/sim/furnace-program.test.mjs` · `tests/sim/reference-programs.mjs:1830-2000` the programs of the ore maps and of the furnace · `tests/sim/reference-programs.mjs:2290-2336` what the programs need
- **Model:** strongest — the programs and the numbers are designed against the criteria
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-long-slope.test.mjs` · `npm test -- tests/sim/furnace-program.test.mjs` · `npm test -- tests/sim/rule-faults-reference.test.mjs` · `npm test -- tests/sim/program-world-reference.test.mjs` · the measurements of (a) and (b) with `npm run --silent balance -- sweep` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Slice 13 · Foundation entries, row 2

### Slice 18 — sharpening the iron pickaxe pays on the older ore maps

- **Goal:** On each map with ore that an iron pickaxe in hand enters (`slopeGully`, `slopeGully2`, `slopeFurnace`), a program that sharpens it solves a larger share than the same program without sharpening, also with „Hartowanie” in full and, separately, with „Bogata żyła” in full. The instrument makes no furnace thing on maps up to the first furnace map, so give the pickaxe in the gear of the measurement through a script of your directory for working copies or a test. Where this fails, lower the uses of the iron pickaxe (50 at the start), never below 45; where that is not enough, return with the measurement and a question. A test holds the comparison on named seeds; the numbers of the report name the seeds and the shares. After a change of the uses, rerun the measurements of `tests/sim/furnace-long-slope.test.mjs` (slice 17 tuned `slopeLong` with the iron pickaxe).
- **Change:** `src/browser/sim/data/items.ts` · `tests/sim/iron-pickaxe-ore.test.mjs` · `tests/sim/reference-programs.mjs`
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:43-47` Acceptance criteria · `.runs/task-cycles/rzeczy-z-pieca/task.md:106-115` Context, the trial of the pickaxe · Foundation entries, row 2 · `foundations/decisions.md:14845-14859` D-959 · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `tests/sim/furnace-program.test.mjs` · `tests/sim/reference-programs.mjs:1830-2000` the programs of the ore maps and of the furnace
- **Model:** same — a measurement and a number with a floor
- **Risk:** none
- **Checks:** `npm test -- tests/sim/iron-pickaxe-ore.test.mjs` · `npm test -- tests/sim/furnace-long-slope.test.mjs` · `npm test -- tests/sim/iron-pickaxe.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

### Slice 19 — „Zbocze — kuźnia pod granią” is tuned and the changed maps pass the short check

- **Goal:** A reference program of `slopeForge` for a craftsman exists (12 ore from home, sword and breastplate made on the map, warming at the furnace, hides hunted there) with a test that it solves the map on named seeds; then the short check of the balance skill runs for the added and changed maps `slopeLong`, `slopeForge`, `slopeGully`, `slopeGully2`, `slopeFurnace`, and only a `no` in `Can be solved` is corrected, by the smallest change of numbers. The report holds the two tables with their labels. Where a command would run longer than 30 minutes, return it for the session that leads the work to start. Where the number of reference programs is written in the balance skill's two copies, update both.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/furnace-forge.test.mjs` · `src/browser/sim/data/map-rows-furnace.ts` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Added after slice 17 (day's adviser):** `slopeLong` measured 63 % against 35 % of the first furnace map's own program on its map (seeds 1-100). Compare first: the same level of practice and a similar program on both maps. If the comparison is unequal (other practice or things), write that in the report and tune nothing. If it holds and the short check confirms it, make `slopeLong` harder with one number of the map's data (for example the swords or the ore distance) so that it is not easier than the first map and both conditions of slice 17 still pass (`tests/sim/furnace-long-slope.test.mjs`); the first map stays untouched; at most two attempts, else keep today's numbers and report both values.
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/task.md:33-36` To do, items 5-6 · `.runs/task-cycles/rzeczy-z-pieca/task.md:43-47` Acceptance criteria · `foundations/decisions.md:6689-6711` D-438 · `foundations/decisions.md:14690-14712` D-477 · `foundations/decisions.md:14860-14874` D-1001 · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `tests/sim/furnace-program.test.mjs` · `tests/sim/reference-programs.mjs:1830-2000` the programs of the ore maps and of the furnace
- **Model:** strongest — a program that hunts, forges and keeps warm is designed here
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-forge.test.mjs` · `npm test -- tests/sim/furnace-long-slope.test.mjs` · `npm run --silent balance -- progression --maps slopeLong,slopeForge,slopeGully,slopeGully2,slopeFurnace --tuning-seeds 1-100 --saved "$main/.runs/pomiary/saved" --out .runs/<name>.md` as the balance skill gives it · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8 · Slice 18

### Slice 20 — the instrument brings the craftsman what the map asks him to bring from home

- **Goal:** A measurement of a map that asks the craftsman for materials brought from home (the 12 ore of `slopeForge`) gives him them, within his backpack and only where they can be had from an earlier map, as D-956 does for the mage today. Measurements of maps that ask for nothing brought from home give the same results as before, held by a test or shown by a short check before and after. The entry D-956 in `foundations/decisions.md` is rewritten to say so, following `.claude/skills/the-way-record-decision/SKILL.md` (read it and the files it names; you have no skill tool). Then the short check of the balance skill runs again only for the maps this changes (at least `slopeForge`), through the shared queue; `slopeForge` is not tuned if it reads about 39 % against its opener's 35 %: both numbers go into the report. Where the check reads it as not solvable or far from that, return with the measurement and a question.
- **Change:** `balance/` · a test under `tests/` for the instrument · `foundations/decisions.md` (D-956)
- **Read:** `.runs/task-cycles/rzeczy-z-pieca/reports/executor-19-report.md` · `foundations/decisions.md` D-956, D-477, D-438 · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md`
- **Model:** same
- **Risk:** none
- **Checks:** `npm test -- <file>` for the tests of the instrument that read the changed code · the short check of the changed maps · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19

### Slice 21 — the cook wears the breastplate and holds the iron pickaxe, and the craftsman's maps still measure

- **Goal:** The cook (added to main by PR 287) has a drawing of the breastplate in variant 1, the human's choice, on every movement and fitted to the cook's wider figure, and holds the iron pickaxe (variant 1) correctly in every movement, with own poses in `ready-hands.ts` where the shared ones put it over the face. The six tests that fail for want of the drawing pass; `README.md` lists the breastplate in the cook's paragraph and file list. How to draw it: `.runs/project-refinement/rzeczy-z-pieca/rysunki/NOWA-POSTAC.txt of the main checkout` and the variant files beside it. Walk in the running game: the cook in the breastplate and with the iron pickaxe; one screenshot of it is pushed for the request as `.claude/skills/loop2-play/SKILL.md` and the earlier slices with screenshots do (the drawings may be public). Then run the short check of the balance skill for the maps of this task that a craftsman measures (at least `slopeLong`, `slopeForge`, `slopeFurnace`) on the merged tree: they read as before the merge (reports of slices 19 and 20); where one reads otherwise, return with the measurement and tune nothing.
- **Change:** `assets/sprite-sources/cook/` · `assets/sprites/` · `src/browser/sim/data/ready-hands.ts` · the cook's parts and sprite script · tests of the drawings · `README.md`
- **Read:** `.claude/skills/loop2-scene-art/SKILL.md` A new worn thing, A thing in a hand · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-balance/SKILL.md` The short check · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md`
- **Model:** same
- **Risk:** none
- **Checks:** `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/view/worn-coverage.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/ready-hands.test.mjs` · the short check · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** the merge of PRs 287 and 288

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1, iron pickaxe | Slices 3, 7; Foundation entries, row 4 |
| To do 2, breastplate, its limits and the chronicle | Slices 3, 8, 9; Foundation entries, rows 5, 6 |
| To do 3, the tree of the furnace | Slices 7, 9; Foundation entries, row 1 |
| To do 4, „Zbocze — długi stok” and the ore distance | Slices 2, 13, 17; Foundation entries, row 3 |
| To do 5, „Zbocze — kuźnia pod granią” | Slices 13, 19 |
| To do 6, opener, craftsman, layouts, time and weather, programs | Slices 13, 17, 19 |
| To do 7, worn sword or breastplate enters and does not count | Slice 13 |
| To do 8, iron pickaxe kept out of older maps, short check | Slices 13, 19 |
| To do 9, icons and drawings | Slices 3, 10, 12 |
| To do 10, Understanding | Slice 3 |
| To do 11, saved game | Slices 3, 4, 5 |
| Acceptance 1 (D-959 on the long slope) | Slice 17; Foundation entries, row 2 |
| Acceptance 2 (iron pickaxe on ore maps) | Slice 18 |
| Acceptance 3 (program of the first map) | Slice 17 |
| Settlements to record 1-6 | Foundation entries, rows 1-6 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The breastplate has a mark of armour of its own | Marking it as clothing with a reduction, or as a shield in the torso | Clothing would let it be patched and enchanted; reworking the mark later touches pieces and views |
| Its reduction 2 and insulation 10 are fixed numbers of the piece; its blows and the uses of the iron pickaxe are drawn (width 6, bonus 2) | All numbers fixed, so that „40 ciosów” and „50 użyć” are exact | A change of data; pieces already made keep their numbers |
| Order in a blow: dodge, flame, shield, breastplate, cut of blows | Breastplate before the shield or after the cut | A difference of a point of damage in rare turns |
| The distance from the furnace is a datum of a resource of a map | One datum of the map for ore only | A change of the datum's place |
| Identifiers `ironPickaxe`, `breastplate`, `slopeLong`, `slopeForge` | Other names | Costly only after a release, then an entry of former names |
| The clothing and shield data move to `items-worn.ts` | Moving the tools; an exception to D-425 | A second move later |
| The iron pickaxe is posed as the pickaxe through its held thing | Entries for it in every movement file | Four files to edit if it must pose differently |
| The recommended drawing variant goes in; another is a swap of files | Waiting for the human | A rerun of the two sprite scripts for the breastplate |
