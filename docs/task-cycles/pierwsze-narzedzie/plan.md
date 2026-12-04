# Plan — Pierwsze narzędzie: toporek do zbierania patyków

- Task: docs/task-cycles/pierwsze-narzedzie/task.md
- Spec: none
- Base: f56b65ba595d01ba4d472c4479e0fe13dbf6bb3f

## Foundation entries

Every entry below that changes the foundation is written before Slice 1, by the agent of the
entries; no slice writes or rewords one. A slice makes its entries true in code and tests, and
changes a file of the foundation, or a test that quotes a sentence of an entry, only where its
*Change* names it. A sentence the agent of the entries rewrites, rather than adds, leaves the tests
that quote it failing the foundation check until they quote it as it stands. Those tests are, at
the plan's base:
- of D-471's sentence on wear: the tests the foundation check names among `tests/sim/clothing.test.mjs`, `tests/sim/shield.test.mjs`, `tests/sim/weapon-wear.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs`, `tests/view/gear-lines.test.mjs` and `tests/view/wearable-words.test.mjs`;
- of D-374: those among `tests/sim/craft-and-tend.test.mjs`, `tests/sim/eating-time.test.mjs` and `tests/sim/tending.test.mjs`;
- of D-469's first paragraph: those among `tests/sim/catalog-loot-weapons.test.mjs`, `tests/sim/catalog-wearables.test.mjs` and `tests/sim/pieces-run.test.mjs`.

Their report goes to the orchestrator as places outside the files of the entries (WAY-420). The
tests quoting a sentence that a slice's own rows change stand in that slice's *Change*.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-469 (change: the numbers of a tool among the kinds of numbers a kind kept piece by piece gives, its verification "one of the three" becoming one of four; the toporek, a tool, named among the kinds kept piece by piece) | decision | projected entry "(new) — Which items are single pieces with numbers of their own?", the part *To do* 2 makes true | Slice 2 · Slice 4 |
| D-471 (change: the wear of a piece counted in uses as well as in blows and minutes) | decision | *To do* 2 (the wear of a toporek is a number of the piece); consequence of the D-469 change | Slice 2 |
| D-470 (no change of wording; made true for the toporek) | decision | projected entry "(new) — Where do the numbers of an item's piece come from?" | Slice 3 · Slice 4 |
| D-451 (no change of wording; its second sentence made true for an action outside combat) | decision | projected entry "(new) — Where does an action take the piece it uses from?"; *To do* 16 | Slice 8 |
| D-456 (change) | decision | *Settlements to record*, row 5 | Slice 4 |
| D-121 (change) | decision | *Settlements to record*, row 9 | Slice 4 |
| row 10 — no mark of binding on the toporek | no foundation entry: data, a comment and a test; the agent of the entries writes nothing for it | *Settlements to record*, row 10 | Slice 3 (data and comment) · Slice 4 (test) |
| row 11 — no mark of repair on the toporek | no foundation entry: data, a comment and a test; the agent of the entries writes nothing for it | *Settlements to record*, row 11 | Slice 3 (data and comment) · Slice 4 (test) |
| environment fact `game-icons-<icon>-title` for the toporek's icon, and the invariant `icon-credits` resting on it (check: `tests/invariants/test_icon_credits.py`) | environment fact · invariant change | *To do* 10; D-27 | Slice 3 |
| D-458 (change) | decision | *Settlements to record*, row 18 | Slice 7 |
| D-380 (change: the „Ucisk” sentence and the third paragraph rewritten together, with its *Verification*) | decision | *Settlements to record*, rows 17 and 18 | Slice 7 |
| D-387 (change: two sentences) | decision | *Settlements to record*, rows 1 and 16 | Slice 8 · Slice 9 |
| D-374 (change) | decision | *Settlements to record*, row 2 | Slice 8 · Slice 9 |
| `action-duration-minimum` (change of its sentence with D-374; check: the case marked `invariant: action-duration-minimum` in `tests/sim/skills.test.mjs`, written by Slice 8) | invariant | *Settlements to record*, row 2 | Slice 8 |
| D-23 (change) | decision | *Settlements to record*, row 6 | Slice 8 |
| D-145 (change, its question widened to the tool) | decision | *Settlements to record*, row 3 | Slice 8 |
| D-457 (change) | decision | *Settlements to record*, row 7 | Slice 8 |
| D-467 (change) | decision | *Settlements to record*, row 8 | Slice 10 |
| D-340 (change) | decision | *Settlements to record*, row 4 | Slice 10 |

The icon of the toporek is chosen by the agent of the entries, since the environment fact of its
title is written before Slice 1. That agent chooses an icon of game-icons.net that shows a hatchet
or a small axe, reads its page, and records:
- the fact `game-icons-<icon>-title`, with the title as the page gives it, the page and the author;
- the fact among what `icon-credits` rests on.

Slice 3 takes the icon file of that page and no other.

## Slices

### Slice 1 — the end of a gathering in a file of its own

- **Goal:** The function that ends a gathering (`finishGathering`) and the type of what it changes (`Gathering`) move into a new simulation module, `src/browser/sim/gathering.ts`, and `src/browser/sim/run.ts` imports them from there. Nothing else changes, and the behaviour of the game does not change.
  - `src/browser/sim/run.ts` stands today at about 784 lines of code against the threshold of 800 of D-425, and Slice 8 adds the tool's work to the end of a gathering, so that work goes into the new module (Choices, row 1).
  - The new file gets a row `copy` in the table *Files of this kind* of `guidelines/coding-simulation-module.md`.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/gathering.ts` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `foundations/decisions.md:854-872` D-425 · `foundations/decisions.md:6875-6888` D-66 ·
  `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/invariants.md:226-235` simulation-inputs ·
  `foundations/part_map.md:34-65` simulation · `tests/sim/gather.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/gather.test.mjs` · `npm test -- tests/sim/flow.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/invariants/test_simulation_isolation.py`
- **Depends on:** none

### Slice 2 — a tool's numbers among the numbers of a piece

- **Goal:** The data can give a kind kept piece by piece the numbers of a tool, a fourth group beside those of a weapon, a piece of clothing and a shield.
  - **The two numbers:** the minutes the tool shortens the action it serves, and the uses it withstands before it breaks. The uses are the number its wear reaches when it breaks (`wearLimit`).
  - **The use it serves:** the row of a tool names, apart from those two numbers, the action and the target of that use (Choices, row 2: „the tool row gives its two numbers as a fourth group of piece numbers, and names apart from them the verb and the target it serves”).
  - **Drawing:** `src/browser/sim/pieces.ts` draws and reads the two numbers as it does the others.
  - **Load:** the load of a saved game state (`src/browser/sim/saved-game.ts`) admits the shortening as a whole number from 1 and the uses as a whole number from 1, the wear below the uses (Choices, row 4). No item of the data is a tool yet, so the shape of the saved game state and its version do not change.
  - **Tests:** a test lays a tool kind in the data, as the present tests lay a kind kept piece by piece, and shows its two numbers drawn by its row, with the uses as its wear limit. This makes true D-469's sentence on the kinds of numbers with its *Verification*, and D-471's sentence on the wear, both standing as written before Slice 1. `tests/sim/pieces.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` quote any sentence of D-469 or D-471 that they quote as it stands.
  - **Guideline:** `guidelines/coding-saved-game.md` names the tool's numbers and their bounds where it lists the numbers of a piece by kind.
  - **Places the foundation step left:** the entries written before Slice 1 give a tool numbers of its own (D-469) and count wear in uses too (D-471). These places still state otherwise: the comment of `src/browser/sim/data/items.ts` (about line 18) that names the groups of numbers of a kind kept piece by piece; the comments of `src/browser/sim/pieces.ts` (about lines 28, 37 and 71) on the wear of a piece as blows or minutes and on its numbers; `guidelines/coding-saved-game.md` (about line 127 and its sentence on wear), where it names the numbers of a piece by kind and the wear in blows or minutes.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/pieces.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:28-28` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:31-32` To do ·
  `foundations/decisions.md:13687-13701` D-469 · `foundations/decisions.md:13702-13714` D-470 · `foundations/decisions.md:13715-13733` D-471 · `foundations/decisions.md:13734-13746` D-472 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:3918-3970` D-206 ·
  `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:226-235` simulation-inputs ·
  `foundations/part_map.md:34-65` simulation · `.the-way/product-guidelines/coding/SKILL.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** the failing case first in `tests/sim/pieces.test.mjs`, then `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · D-469 · D-471

### Slice 3 — the toporek in the data, with its icon

- **Goal:** The items' data hold the toporek under the identifier `stoneHatchet` (Choices, row 5), and its icon enters the game.
  - **The row of the toporek:**
    - the name „toporek”, with the forms „toporki” and „toporków”;
    - kept piece by piece;
    - the recipe of 1 stone, 1 stick and 1 rope in 15 game minutes, as the club's;
    - fitting a pocket of the belt (place „Kieszeń”), and no weapon;
    - revealed by the first gathered stone;
    - the numbers of a tool from Slice 2, centred on 4 minutes of shortening and 30 uses, with the draws of the club: a width of 4 and a bonus of 1 for the minutes, a width of 6 and a bonus of 2 for the uses (Choices, row 3);
    - serving „Zbierz — Patyk”, the verb `gather` with the stick as its target;
    - no mark of binding and no mark of repair, each absence with a comment that gives its reason (rows 10 and 11).
  - **Skills:** the data of the character skills make the making of the toporek grow „Wytwarzanie prostych narzędzi”, by the row of the tree that gives „Sprawne ręce” (D-479).
  - **The icon:**
    - the icon file of the page that the environment fact `game-icons-<icon>-title` names, written before Slice 1, stands in `assets/icons/`; this slice chooses no icon of its own;
    - its credit stands in `src/browser/view/credits.ts`, so that the section „Autorzy grafiki” credits it with the title the fact gives;
    - the maps of authors and titles in `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs` hold it.
  - **Tests that fail after this slice:**
    - Until Slice 6 raises the version, because the row changes the shape of the backpack: `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and any other test of the load of a document of version 16.
    - Until Slice 4, where they list the items of the data, the places they fit and what reveals them: `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs` and `tests/sim/gear-state.test.mjs`.
    - Until Slice 5, where they list the items or the targets of „Załóż”: `tests/view/program-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/gear-editor.test.mjs`.
  - **Walk:** the running product shows the toporek after this slice in the screen Wiedza after the first gathered stone, in the pick of the target of „Wytwórz” and of „Załóż”, and in the credits; this slice walks through those. The words of a piece of the toporek on the screen Postać, in Siedziba and in the line of the gear of a map run come with Slice 10, which walks them.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `assets/icons/*.svg` · `src/browser/view/credits.ts` · `tests/view/icons.test.mjs` · `tests/invariants/test_icon_credits.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:27-31` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:34-34` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:36-36` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-204` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:213-215` Settlements to record ·
  `foundations/decisions.md:4986-5040` D-27 · `foundations/decisions.md:7023-7037` D-444 · `foundations/decisions.md:8352-8407` D-128 · `foundations/decisions.md:7944-7974` D-479 · `foundations/decisions.md:7880-7943` D-379 · `foundations/decisions.md:13702-13714` D-470 · `foundations/decisions.md:13734-13746` D-472 · `foundations/decisions.md:319-344` D-18 ·
  `foundations/invariants.md:319-330` icon-file-content · `foundations/invariants.md:331-342` icon-credits · `foundations/invariants.md:343-353` loop2-container-icons · `foundations/invariants.md:236-247` content-identifiers ·
  the environment fact game-icons-&lt;icon&gt;-title, its row of *Foundation entries* ·
  `foundations/part_map.md:3-32` browser-view · `foundations/part_map.md:34-65` simulation ·
  `src/browser/view/credit-lines.ts:55-90` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm test -- tests/sim/pieces.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · environment fact of the icon · `icon-credits`

### Slice 4 — the toporek's tests in the simulation and the tests that list the items

- **Goal:** Tests hold the toporek of the data, making true the entries written before Slice 1.
  - **The entries:**
    - D-456: the toporek fits a pocket of the belt and is no weapon and no target of „Uderz — {rzecz}”; the strike, the weapon of the main hand and the shield of the second hand stay unchanged (row 5).
    - D-121: the first gathered stone reveals the toporek as well (row 9).
    - D-469: the toporek stands among the kinds kept piece by piece.
  - **A new test file, `tests/sim/hatchet.test.mjs`, holds:**
    - the row of the toporek with no mark of binding, so nothing from „Mocne wiązanie”;
    - the row with no mark of repair, so no target of „Napraw” or „Odnów” (rows 10 and 11);
    - its recipe and its place;
    - a toporek made by a maker at the first level drawing around 4 minutes and 30 uses, and each level above the first of „Wytwarzanie prostych narzędzi” moving the interval up by its bonus (D-470, D-472);
    - the making growing that tree.
  - **Tests failing since Slice 3:** `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs` and `tests/sim/gear-state.test.mjs`, the tests of the simulation that list the items, their places and what reveals them, hold the toporek. The cause of each change is the row of the data.
  - **Quotes:** these files quote any sentence of D-456, D-121 or D-469 that they quote as it stands.
  - **Left failing:** the tests of the view that list the items stay failing until Slice 5: `tests/view/program-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/gear-editor.test.mjs`, where they list them.
- **Change:** `tests/sim/hatchet.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/gear-state.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:27-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:34-36` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-203` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:208-208` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:212-214` Settlements to record ·
  `foundations/decisions.md:13501-13515` D-456 · `foundations/decisions.md:8096-8190` D-121 · `foundations/decisions.md:13687-13701` D-469 · `foundations/decisions.md:13702-13714` D-470 · `foundations/decisions.md:13734-13746` D-472 · `foundations/decisions.md:7880-7943` D-379 · `foundations/decisions.md:7236-7297` D-145 · `foundations/decisions.md:7177-7235` D-144 · `foundations/decisions.md:7944-7974` D-479 ·
  `foundations/glossary.md:338-342` gear · `src/browser/sim/data/items.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/sim/hatchet.test.mjs`, then `npm test -- tests/sim/hatchet.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/gear-state.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · D-456 · D-121 · D-469 · rows 10 and 11

### Slice 5 — the tests of the view that list the items

- **Goal:** Some tests of the view fail since Slice 3 only because the data hold the toporek: `tests/view/program-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/gear-editor.test.mjs`, where they list the items of the data, the targets of „Załóż”, „Wytwórz” or „Zapas poniżej”, or the cells of a pick.
  - They hold the toporek at its place in the order of the data. The cause of each change is the row of the data (`guidelines/testing.md`, „Changing an existing test”).
  - A test of the view that passes is left as it is, and no code of the view changes.
  - **Places a slice left:** slice 3 named `tests/view/wearable-words.test.mjs` as listing the items of the data and did not run it. Run it; where it fails because the data hold the toporek, it holds the toporek too, and where it passes it is left as it is.
  - **Places a slice left:** slice 4 named `tests/view/body-row-clothing.test.mjs` as listing items and did not run it; run it as `tests/view/wearable-words.test.mjs`.
- **Change:** `tests/view/program-editor.test.mjs` · `tests/view/gear-rule-panel.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/wearable-words.test.mjs` · `tests/view/body-row-clothing.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:30-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:36-36` To do ·
  `foundations/decisions.md:13501-13515` D-456 · `foundations/decisions.md:13529-13543` D-458 · `foundations/decisions.md:10457-10520` D-289 · `foundations/decisions.md:10884-10900` D-363 · `foundations/decisions.md:10175-10206` D-293 ·
  `foundations/invariants.md:236-247` content-identifiers · `src/browser/sim/data/items.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/gear-rule-panel.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/body-row-clothing.test.mjs`
- **Depends on:** Slice 4

### Slice 6 — the version of the saved game state rises to 17

- **Goal:** `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts` is 17 (Choices, row 6), since the row of the toporek changes the shape of the backpack (D-206; `guidelines/coding-saved-game.md`, rule „Wersja podnoszona razem z kształtem”).
  - **`tests/sim/saved-game.test.mjs`:**
    - the document of the current version becomes version 17, with the toporek in its backpack and, where a holder of pieces stands, a piece of the toporek with its two numbers and its wear;
    - the document of version 16 stays in the test;
    - a case „the document of version 16 is refused as version, whatever its game holds” is added beside the case of version 15.
  - **`tests/sim/previous-programs.test.mjs`:** its table reads a document of each version from 1 to 17, 17 being the current one.
  - **`tests/sim/saved-game-pieces.test.mjs`** holds the pieces of the toporek:
    - they load at the edges of their numbers: shortening 1, uses 1, wear below the uses;
    - a piece of the toporek with the numbers of another kind, a number outside its bounds or a wear at its uses is refused whole as shape, at each place.
  - **`guidelines/testing.md`:** the rows of `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` in the table of trust boundaries name the new cases and the new current version.
  - **Result:** the tests of the load that fail since Slice 3 pass.
  - **Places the foundation step left:** `guidelines/testing.md` (about line 176) names the numbers of a piece by kind in the table of trust boundaries, which do not yet hold the numbers of a tool (D-469).
  - **Places a slice left:** slice 2 added tests of refusal of a piece of a tool to `tests/sim/saved-game-pieces.test.mjs`; the row of `saved-game.ts` in the table of trust boundaries of `guidelines/testing.md` does not yet name them.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/previous-programs.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:37-37` To do ·
  `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:4320-4338` D-401 · `foundations/decisions.md:13715-13733` D-471 ·
  `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader ·
  `tests/sim/saved-game.test.mjs:1730-2010` · `tests/sim/saved-game.test.mjs:2505-2545` · `.the-way/product-guidelines/testing/SKILL.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

### Slice 7 — „Załóż — Toporek” and „Ucisk” at full pockets

- **Goal:** Makes true D-458 and the rewritten „Ucisk” sentence and third paragraph of D-380, with their *Verification*, written before Slice 1.
  - **„Załóż — {rzecz}”** of an item of a pocket that the data keep piece by piece (today the toporek alone) puts no piece on while some pocket holds a piece of that item (row 18):
    - it is refused „już założone: {rzecz}”, also with every pocket taken;
    - „kieszenie pełne” stands only where no pocket holds the item and none is empty;
    - „brakuje 1 × {rzecz}” stands where a pocket is empty and the backpack holds none;
    - the program goes on to the next rule (D-23);
    - a counted item of a pocket, the bandage and the poultice, still fills the pockets one by one.
  - **„Ucisk — {rzecz}” in combat** (row 17):
    - where no pocket is empty or holds its item and the item lies in the backpack, it is not carried out and is refused „kieszenie pełne”;
    - where the item is not in the backpack either, „brakuje 1 × {rzecz}”;
    - „zdrowie pełne” stands before both.
  - **The screen Postać** keeps putting a second toporek from the chest into another pocket (`putOnPiece` in `src/browser/sim/gear.ts` unchanged).
  - **Tests:**
    - the four tests that quote the third paragraph of D-380 (`tests/sim/gear-wear.test.mjs` and `tests/sim/gear-combat-wear.test.mjs`) quote it as it stands and hold the new cases, the table of reasons among them;
    - the case of `tests/sim/pressure.test.mjs` that read „a bandage in a pocket or in the backpack is enough” reads the bandage of the backpack as enough only with an empty pocket;
    - any test that quotes a sentence of D-458 or D-380 the entries rewrote quotes it as it stands.
  - **Walk:** the running product shows the reasons at the rules; this slice walks through them.
  - **Places the foundation step left:** the comment of `src/browser/sim/program.ts` (about lines 486-487) states the order of the refusals of „Załóż” as it was before D-458 and D-380 gained the refusal of a pocket item kept piece by piece.
  - **Places a slice left:** the case of `tests/sim/gear-wear.test.mjs` on the targets of „Załóż” (the items whose row names a place of the gear) fails since slice 3 gave the data the toporek; it holds the toporek, the cause being the row of the data.
- **Change:** `src/browser/sim/program.ts` · `tests/sim/gear-wear.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/pressure.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:30-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:95-123` Questions to settle · `docs/task-cycles/pierwsze-narzedzie/task.md:146-146` Context · `docs/task-cycles/pierwsze-narzedzie/task.md:202-203` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:216-217` Settlements to record ·
  `foundations/decisions.md:8847-8869` D-380 · `foundations/decisions.md:13529-13543` D-458 · `foundations/decisions.md:7177-7235` D-144 · `foundations/decisions.md:13516-13528` D-457 · `foundations/decisions.md:13544-13558` D-459 · `foundations/decisions.md:13488-13500` D-455 · `foundations/decisions.md:8532-8587` D-23 · `foundations/decisions.md:10812-10856` D-310 · `foundations/decisions.md:13760-13772` D-474 ·
  `foundations/invariants.md:1228-1237` rule-state-from-pick · `foundations/invariants.md:364-374` program-closed-lists ·
  `src/browser/sim/gear.ts:180-260` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/sim/gear-wear.test.mjs` and `tests/sim/pressure.test.mjs`, then `npm test -- tests/sim/gear-wear.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/gear-acts.test.mjs` · `npm test -- tests/sim/gear-combat.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · D-458 · D-380

### Slice 8 — gathering sticks with the toporek

- **Goal:** Makes true D-387's sentences of rows 1 and 16, D-374 and the invariant `action-duration-minimum` (row 2), D-23 (row 6), D-145 (row 3), D-457 (row 7) and D-451, all standing as written before Slice 1.
  - **Which tool a use takes:** a new simulation module, `src/browser/sim/tools.ts` (Choices, row 11), holds the tool a use takes: the first pocket, in the order of the pockets, that holds a piece of a tool whose data name that verb and target (row 6).
  - **One computation of an action's minutes:** the simulation's one computation of the minutes of one carrying out of an action (today `actionMinutes` in `src/browser/sim/skills.ts`) takes the character's gear and the action's target beside its skills. It takes the minutes of that tool off beside those of the bought branches, before the one floor of one game minute (Choices, row 9; rows 1, 2, 16).
    - The run (`startActivity` in `src/browser/sim/run.ts`) calls it with the character of the map run.
    - No other place of the simulation applies the tool's minutes, and the view reads the same computation (Slice 9).
    - The imports form no cycle.
  - **What stays unchanged:** the chance of „Zbierz — Patyk”, its pieces, „Wprawne oko”, „Pełna garść”, „Obchód — Patyk” and the gathering of other resources.
  - **Wear and break** (in the module of Slice 1):
    - each finished „Zbierz — Patyk” with such a piece, hit or miss, adds one use to its wear;
    - the piece whose wear reaches its uses breaks and leaves its pocket;
    - the simulation then returns one event of the break that names the item, in the game minute that gathering ends, after the end of the activity (Choices, row 10);
    - the wear lasts from map run to map run with the piece (row 3).
  - **Without such a piece**, the gathering is as today and takes nothing from the backpack (row 7).
  - **Tests:**
    - a new test file, `tests/sim/hatchet-gathering.test.mjs`, holds the cases;
    - `tests/sim/skills.test.mjs` holds, under `invariant: action-duration-minimum`, a gathering shortened by a toporek that lasts at least one minute, and quotes D-374 as it stands;
    - a case of `tests/sim/hatchet-gathering.test.mjs` holds that the lowest end of the toporek's interval at the first level is at least 1 minute (row 16).
  - **Guideline:** the new file gets a row `copy` in `guidelines/coding-simulation-module.md`.
  - **Walk:** the running product shows the shorter gathering and the toporek gone from its pocket after it breaks; this slice walks through those.
  - **Left to later slices:**
    - the time the program editor shows: Slice 9;
    - the words of the wear and the chronicle entry of the break: Slice 10, which walks the requirement of *To do* 6 that this slice leaves to it, the entry „Toporek pękł” at the game minute the gathering ends.
  - **Places the foundation step left:** the comment of `src/browser/sim/skills.ts` (about line 141) on the floor under the duration bonuses states it for bought branches alone, while D-374 now covers a tool too.
  - **A failing test given an owner:** `tests/sim/hatchet.test.mjs` of slice 4 enters `testFiles` of `stryker.config.json`, so that `tests/quality/test_mutation_test_selection.py` passes.
- **Change:** `src/browser/sim/tools.ts` · `src/browser/sim/gathering.ts` · `src/browser/sim/run.ts` · `src/browser/sim/skills.ts` · `tests/sim/hatchet-gathering.test.mjs` · `tests/sim/skills.test.mjs` · `guidelines/coding-simulation-module.md` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:27-33` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-210` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:215-215` Settlements to record ·
  `foundations/decisions.md:6768-6787` D-387 · `foundations/decisions.md:7836-7848` D-374 · `foundations/decisions.md:8532-8587` D-23 · `foundations/decisions.md:7236-7297` D-145 · `foundations/decisions.md:13516-13528` D-457 · `foundations/decisions.md:13425-13440` D-451 · `foundations/decisions.md:6875-6888` D-66 · `foundations/decisions.md:7630-7652` D-193 · `foundations/decisions.md:7717-7732` D-197 · `foundations/decisions.md:13715-13733` D-471 · `foundations/decisions.md:13760-13772` D-474 · `foundations/decisions.md:9297-9320` D-183 · `foundations/decisions.md:5670-5730` D-22 · `foundations/decisions.md:10175-10206` D-293 · `foundations/decisions.md:13559-13570` D-460 ·
  `foundations/invariants.md:968-977` action-duration-minimum · `foundations/invariants.md:187-197` action-in-progress · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:1428-1437` function-and-file-size ·
  `src/browser/sim/wear.ts:120-191` · `src/browser/sim/data/gear.ts` · `src/browser/sim/program.ts:340-360` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/sim/hatchet-gathering.test.mjs`, then `npm test -- tests/sim/hatchet-gathering.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/gather.test.mjs` · `npm test -- tests/sim/eating-time.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/invariants/test_action_in_progress.py` · `npm test -- tests/invariants/test_map_run_repeatability.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 4 · D-387 · D-374 · `action-duration-minimum` · D-23 · D-145 · D-457

### Slice 9 — the time the program editor shows with a toporek in a pocket

- **Goal:** During a map run, the program editor shows beside a rule's action the time one carrying out takes as the simulation computes it for the character of the map run, the toporek included (D-293, D-387, D-374).
  - **What the player reads:** with a toporek in a pocket, the row of the rule „Zbierz — Patyk” and the action chosen in its panel read the minutes of the gathering less the toporek's minutes, such as „6 min”. „Zbierz — Jagoda”, the bare cell „Zbierz” of the pick of actions, and every time outside a map run read as today.
  - **How the view gets it:**
    - `actionTime` in `src/browser/view/program-editor.ts` takes the action's target, the item or the resource, and calls the one computation of the simulation that Slice 8 gives, with the character of the map run, its gear included.
    - `itemTargetTime` in `src/browser/view/item-target-pick.ts` calls the same computation in the same way.
    - The callers in `src/browser/view/rule-list.tsx` and `src/browser/view/rule-panel.tsx` pass the target of a gathering too.
    - No code of the view names the tool, its minutes or its rule (Choices, row 13).
  - **Size:** `src/browser/view/program-editor.ts` stands at about 787 lines of code against the 800 of D-425, so the change replaces the call it holds and adds no more lines than that needs.
  - **Tests:** a new test file, `tests/view/hatchet-time.test.mjs`, holds the cases; the cases of time in the tests of the editor still pass.
  - **Walk:** this slice walks through the row and the panel of „Zbierz — Patyk” and „Zbierz — Jagoda” during a map run with a toporek in a pocket and with none.
- **Change:** `src/browser/view/program-editor.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/rule-list.tsx` · `src/browser/view/rule-panel.tsx` · `tests/view/hatchet-time.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1369-1528` Program editor · The window of a rule and of a rule group ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:31-31` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:204-205` Settlements to record ·
  `foundations/decisions.md:10175-10206` D-293 · `foundations/decisions.md:6768-6787` D-387 · `foundations/decisions.md:7836-7848` D-374 · `foundations/decisions.md:10884-10900` D-363 · `foundations/decisions.md:854-872` D-425 ·
  `foundations/invariants.md:236-247` content-identifiers · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:3-32` browser-view ·
  `src/browser/sim/skills.ts:135-190` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/view/hatchet-time.test.mjs`, then `npm test -- tests/view/hatchet-time.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/pressure-pick.test.mjs` · `npm test -- tests/view/suppressed-pick.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5 · Slice 8

### Slice 10 — the words of a toporek on the screens and the entry of its break

- **Goal:** Makes true D-467 (row 8) and D-340 (row 4), standing as written before Slice 1.
  - **The words of a tool piece** are „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”, such as „Toporek — 24/30 użyć, 4 min szybciej” (Choices, row 7). {n} is the uses left, {limit} the uses of the piece, and {m} its minutes of shortening.
    - `pieceWords` in `src/browser/view/gear-lines.ts` gives them, so they stand in the cells of the pick of a slot and above the pick of a held slot on the screen Postać, and in the chest list of Siedziba.
  - **On the screen Postać:**
    - the lines under the tiles hold, after „Nogi”, one line for each pocket that holds a piece, in the order of the pockets, in those words;
    - the tile of such a pocket carries them in the name a screen reader reads, and keeps its icon alone (Choices, row 8).
  - **In the line of the gear of a map run:**
    - each piece of a pocket stands on its own as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, with no minutes, in the order of the pockets;
    - the counted items of the pockets stay grouped as today, such as „Wyposażenie: patyk w ręku, toporek pod ręką (Toporek — 24/30 użyć), 2 × opatrunek pod ręką”.
  - **The chronicle:** the event of the break of Slice 8 gives the entry „{Przedmiot} pękł”, here „Toporek pękł”, with no actor, at its game minute.
  - **Tests:** the tests named in *Change* that quote a sentence of D-467 or D-340 quote it as it stands.
  - **Styleguide:** the rules „The screen Postać”, „The body row of a map run” and the section „Skrzynka” of Siedziba follow the change, by the method of the styleguide.
  - **Walk:** it covers *To do* 9 and 10, and the requirements Slice 3 and Slice 8 leave to it, among them the entry „Toporek pękł” at the game minute its gathering ends (*To do* 6).
  - **Places the foundation step left:** `src/browser/view/gear-lines.ts` (about line 37), `src/browser/view/character-gear.tsx` (about lines 9 and 104) and `src/browser/view/chronicle-entries.ts` (about line 476) state the words of a piece and the entry of a break as before D-467 and D-340 gained the toporek.
  - **Places a slice left:** the comment of `src/browser/view/gear-lines.ts` (about line 41) states the wear of a piece as blows or minutes (`wearLimit`), while slice 2 made it uses too, for a tool.
  - **Places a slice left:** slice 3 left unwalked the pick of the target of „Wytwórz” listing the toporek, which its state held no revealed craft verb for; the walk of this slice covers it.
  - **Places a slice left:** the walk of the pick of the target of „Wytwórz” is reachable with a gathered moss in the composed state, which reveals „Wytwórz”.
  - **Places a slice left:** slice 7 walked the reasons of „Załóż — Toporek” and of „Ucisk” at full pockets on the built simulation alone; the walk of this slice reads them at the rule rows in the browser: „już założone: toporek” and „kieszenie pełne”.
  - **Places a slice left:** slice 8 made no walk of the running product. The walk of this slice covers its requirements too: a gathering of sticks with a toporek in a pocket shorter than without it, the toporek gone from its pocket after it breaks, and the wear going on from one map run to the next.
  - **Places a slice left:** slice 9 made no walk of the running product; the walk of this slice covers the time of „Zbierz — Patyk” and „Zbierz — Jagoda” in the row and the panel during a map run, with a toporek in a pocket and with none.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/character-gear.tsx` · `src/browser/view/chronicle-entries.ts` · `tests/view/gear-lines.test.mjs` · `tests/view/character-gear-pieces.test.mjs` · `tests/view/chest-pieces.test.mjs` · `tests/view/chronicle-entries.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1203-1367` The screen Postać · `guidelines/styleguide-browser-view.md:1762-1946` The body row of a map run · `guidelines/styleguide-browser-view.md:2033-2097` The section „Skrzynka” of Siedziba · The chronicle of a map run · `guidelines/styleguide-browser-view.md:2272-2279` Plan of a user-interface change ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:32-32` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:35-36` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-203` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:207-207` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:211-211` Settlements to record ·
  `foundations/decisions.md:13617-13631` D-467 · `foundations/decisions.md:12210-12288` D-340 · `foundations/decisions.md:12134-12160` D-338 · `foundations/decisions.md:12455-12504` D-348 · `foundations/decisions.md:11408-11575` D-311 · `foundations/decisions.md:13572-13586` D-461 · `foundations/decisions.md:13773-13787` D-475 · `foundations/decisions.md:13760-13772` D-474 ·
  `foundations/invariants.md:236-247` content-identifiers · `foundations/glossary.md:266-270` chronicle · `foundations/part_map.md:3-32` browser-view ·
  `.the-way/product-guidelines/styleguide/SKILL.md` · `src/browser/sim/run.ts:88-125` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it carries the walks of the running product that slices 3, 7 and 8 left, beside its own
- **Risk:** none
- **Checks:** the failing cases first in `tests/view/gear-lines.test.mjs` and `tests/view/chronicle-entries.test.mjs`, then `npm test -- tests/view/gear-lines.test.mjs` · `npm test -- tests/view/character-gear-pieces.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/hand-piece-words.test.mjs` · `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · D-467 · D-340

### Slice 11 — a reference program with the toporek

- **Goal:** At the end of `REFERENCE_PROGRAMS` in `tests/sim/reference-programs.mjs` stands one program that makes a toporek and gathers sticks with it.
  - **The program:**
    - it puts the toporek on with the rule „Zawsze → Załóż — Toporek”, standing under the rules of combat. The rule puts it into a free pocket while no pocket holds one and is refused „już założone: toporek” otherwise, so the spare toporki wait in the backpack;
    - it is written once, from an existing reference program of the maps that hold the stone (such as `slopeStoneKeeper`), with reasonable thresholds and no tuning of them to a result (Choices, row 12).
  - **Agreement test:** `tests/balance/agreement.test.mjs` holds a case of one seed with that program, on which a toporek is made, put on and used. The map run ends in the same game minute, with the same outcome, cause and practice, through the game's functions and through the balance instrument (*To do* 12).
  - **Other tests:** the tests that list the reference programs by count or label still pass with it as the last.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/balance/agreement.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:30-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:38-39` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:90-94` Questions to settle ·
  `foundations/decisions.md:13177-13191` D-427 · `foundations/decisions.md:13192-13208` D-428 · `foundations/decisions.md:13248-13274` D-477 · `foundations/decisions.md:8532-8587` D-23 ·
  `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/invariants.md:1458-1467` balance-instrument-repeatability ·
  `foundations/part_map.md:128-138` balance-tools · `.claude/skills/loop2-balance/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/balance/pieces.test.mjs`
- **Depends on:** Slice 7 · Slice 8

### Slice 12 — measuring every map with the toporek

- **Goal:** The executor measures every map of the game with the mode `progression` of the balance instrument on the seeds 1 to 500, as `.claude/skills/loop2-balance/SKILL.md` gives.
  - **Report:** it puts the tables in its report for the description of the request, with no text of any program and the programs named by their labels (D-428). No result enters the repository (D-429).
  - **Where a map loses its order (D-448) or its solving (D-438):**
    1. it changes first the numbers of the toporek in `src/browser/sim/data/items.ts`, never so that the lowest end of its interval of minutes at the first level falls below 1 minute (row 16);
    2. then the free numbers of that map in `src/browser/sim/data/maps.ts`, by the smallest change, and measures again;
    3. where that does not bring the map back, it stops and reports, for the orchestrator to ask. A number of a map that a decision or an invariant names is no free number (D-449).
  - **Las — matecznik:** a seed of Las — matecznik that the best program solves is reported, and the exception of D-438 stays.
  - **No change:** where no number changes, the slice changes no file.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/maps.ts`
- **Read:** `.claude/skills/loop2-balance/SKILL.md` · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:40-40` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:84-89` Questions to settle · `docs/task-cycles/pierwsze-narzedzie/task.md:215-215` Settlements to record ·
  `foundations/decisions.md:6237-6255` D-438 · `foundations/decisions.md:6256-6272` D-448 · `foundations/decisions.md:6273-6287` D-449 · `foundations/decisions.md:13192-13208` D-428 · `foundations/decisions.md:13209-13223` D-429 · `foundations/decisions.md:13224-13247` D-468 · `foundations/decisions.md:13248-13274` D-477 · `foundations/decisions.md:6768-6787` D-387
- **Model:** same — it judges the measurement and, where a map moves, chooses the smallest change of numbers
- **Risk:** none
- **Checks:** the tables of the mode `progression` for every map in the report; where a number changed, `npm test -- tests/sim/hatchet.test.mjs` · `npm test -- tests/sim/hatchet-gathering.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs`
- **Depends on:** Slice 11

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Outcome: a first tool whose pieces differ by numbers from the maker's skill and chance | Slice 2 · Slice 3 · Slice 4 |
| Outcome: an action outside combat takes the piece from the gear | Slice 8 · D-451 |
| Outcome: the tool wears as the action uses it, a better piece giving more or faster | Slice 8 |
| *To do* 1 | Slice 3 · Slice 8 |
| *To do* 2 | Slice 2 · Slice 3 · Slice 4 · D-469 · D-470 · D-471 |
| *To do* 3 | Slice 3 · Slice 4 |
| *To do* 4 | Slice 4 (D-456) · Slice 7 (D-458, D-380) · Slice 8 (D-23) |
| *To do* 5 | Slice 3 · Slice 8 (D-387, D-374, `action-duration-minimum`) · Slice 9 (the time the editor shows, D-293) |
| *To do* 6 | Slice 8 (D-145) · Slice 10 (D-340) |
| *To do* 7 | Slice 8 (D-457) |
| *To do* 8 | Slice 3 · Slice 4 (row 11) |
| *To do* 9 | Slice 10 (D-467) |
| *To do* 10 | Slice 3 · Slice 4 (D-121) · Slice 5 |
| *To do* 11 | Slice 6 |
| *To do* 12 | Slice 11 |
| *To do* 13 | Slice 11 |
| *To do* 14 | Slice 12 |
| *To do* 15 | dropped: no hint of a tutorial stands in the product at the base (orchestrator's answer 3) |
| *To do* 16 | the table *Foundation entries*, written before Slice 1 |
| *Questions carried to cycle* | answered in the planner's report: the instrument gives a piece of the kind's numbers and no wear (`pieceOfKind`) where a flag or a campaign names the toporek, and in the mode `progression` the stock comes out of runs of the game (D-477) |
| Row 1 | D-387 · Slice 8 · Slice 9 |
| Row 2 | D-374 · `action-duration-minimum` · Slice 8 · Slice 9 |
| Row 3 | D-145 · Slice 8 |
| Row 4 | D-340 · Slice 10 |
| Row 5 | D-456 · Slice 4 |
| Row 6 | D-23 · Slice 8 |
| Row 7 | D-457 · Slice 8 |
| Row 8 | D-467 · Slice 10 |
| Row 9 | D-121 · Slice 4 |
| Row 10 | Slice 3 · Slice 4 |
| Row 11 | Slice 3 · Slice 4 |
| Row 16 | D-387 · Slice 3 · Slice 8 · Slice 12 |
| Row 17 | D-380 · Slice 7 |
| Row 18 | D-458 · D-380 · Slice 7 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 1. The end of a gathering (`finishGathering`, `Gathering`) moves from `src/browser/sim/run.ts` into `src/browser/sim/gathering.ts` before the tool's work is added (D-425, `guidelines/coding.md` „Size of a function and a file”) | adding to `run.ts`, which stands at about 784 lines of code against 800 | one more file; cheap to undo |
| 2. The tool row gives its two numbers as a fourth group of piece numbers, and names apart from them the verb and the target it serves | the code naming the gathering of sticks (against D-18); the clothing's number `minutes` reused for the shortening (it is the clothing's wear limit) | a later tool serving two actions needs a list there; cheap |
| 3. The draws of the toporek are those of the club: the minutes of shortening width 4, bonus 1 (2 to 6 at the first level), the uses width 6, bonus 2 (27 to 33) | other widths and bonuses | the balance shifts; Slice 12 tunes it within row 16 |
| 4. The load admits a tool's shortening and uses as whole numbers from 1, the wear below the uses | the shortening from 0 | a later data change that lets a piece shorten 0 minutes needs the bound lowered; row 16 forbids it today |
| 5. The identifier `stoneHatchet` (changed after the review of slice 3: `hatchet` equals the name of the icon, which the invariant content-identifiers forbids `credits.ts` to hold); the forms „toporek”, „toporki”, „toporków” | another identifier | a rename across data and tests |
| 6. The version of the saved game state rises to 17 | leaving it at 16 | saves of version 16 are refused as shape instead of version |
| 7. The words of a tool piece: „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”, in the gear line of a map run „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)” | „…, −{m} min zbierania” — a word of the action written in the view, wrong for a later tool; „{n} z {limit} użyć” — D-467 rejects „z” | a change of the words and their tests |
| 8. On the screen Postać the lines of pockets that hold a piece stand after „Nogi”, in the order of the pockets | the pockets before the clothing | a reorder of lines and tests |
| 9. One computation of the simulation gives the minutes of an action from its base, verb, target, skills and gear, the tool's minutes taken off beside the branches' before the one floor; the run and the view call it | the tool applied in `startActivity` alone, the view repeating it; the tool's minutes taken off after the floor | none known: the floor holds either way |
| 10. The break of a tool is one new event of the simulation in the game minute the gathering ends, after the end of the activity, naming the item | a wear record kept in the game state | the order of the chronicle's entries in that minute |
| 11. The pick of the tool, its minutes and its wear stand in a new module `src/browser/sim/tools.ts` | in `run.ts` or `skills.ts` | one more file; cheap |
| 12. The reference program with the toporek is built from an existing program of the maps that hold the stone | written from nothing | the program measures a variant, not a new idea; D-427 keeps it in one file |
| 13. The editor's time takes the action's target and the run's character and calls the simulation's computation; the bare cell of a verb keeps the time of the verb with no target | a time of the editor computed from the skills alone, as today — it shows 10 min where a gathering takes 6 | a change of the editor's calls and its tests |
