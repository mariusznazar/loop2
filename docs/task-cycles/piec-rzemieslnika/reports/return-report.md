# Return step: piec-rzemieslnika

- **Status:** done with concerns. The concerns: several sentences of the furnace decisions stay unchecked (listed below), and one known comment defect older than this change stays.
- **Range compared:** 3bbc8265..ff063972. `main` not merged and not judged. `.the-way` at the pinned commit.

## Commits and files

- d1740e34 `docs: :memo: bring the foundation and the other places into line with the furnace change`
- 98437be2 `docs: :memo: add the lines of decision of the furnace sentences no test line pointed at`

Added/removed lines, ff063972..98437be2: `foundations/decisions.md` 99/190; `foundations/environment_facts.md` 12/0; `foundations/invariants.md` 1/1; `guidelines/styleguide-browser-view.md` 1/1; `.claude/skills/loop2-scene-art/SKILL.md` 1/1; `.agents/skills/loop2-scene-art/SKILL.md` 1/1; tests (comments `decision:` only): forge 3/0, furnace-conditions 3/0, furnace-discovery 1/0, furnace-fire 3/0, furnace-tree 1/0, furnace 3/0, reforge 1/0, rule-conditions 1/1, rule-faults 1/1, sword 2/0, tiers 1/0, view/furnace-knowledge 2/0, view/furnace-status 1/0, view/furnace-terrain 2/0, view/furnace-work 1/0, view/world-area 1/1.

## Entries written and where the settlements went

- Settlements to record (written by the foundation step, confirmed against the code here): row 1 D-993; row 2 D-994; row 3 D-479; row 4 D-956; row 5 D-997. This step found no missed row, projected entry or binding choice, and no word needing a glossary entry. Part map unchanged (the new files fall under its globs).
- Environment facts, both marked **the cycle's**:
  - `game-icons-furnace-title` — EN: the page of Delapouite's icon `furnace` names it "Furnace icon". PL: strona ikony `furnace` autora Delapouite nazywa ją „Furnace icon”.
  - `game-icons-broadsword-title` — EN: the page of Lorc's icon `broadsword` names it "Broadsword icon". PL: strona ikony `broadsword` autora Lorc nazywa ją „Broadsword icon”.
  - Both live pages and archived captures were read and hold those headings. The invariant `icon-credits` got the two links in *Rests on*.
- Binding sentences altered by this step, each marked **the cycle's**:
  - **D-512** — EN: the furnace's icon takes `text-strong` also on a tile not revealed. PL: ikona pieca ma `text-strong` także na polu nieodkrytym.
  - **D-368** — EN: „Idź — piec” counts in „W drodze” of the end-of-run window. PL: „Idź — piec” liczy się w oknie końca do „W drodze”.
  - **D-416** — EN: the furnace stands among the items of Wiedza with base values alone. PL: piec stoi w Wiedzy wśród przedmiotów tylko z wartościami bazowymi.
  - **D-305** — EN: „Przekuj — miecz” is one of the other ways a missing piece may come, so no mark is shown. PL: „Przekuj — miecz” to jeden z innych sposobów zdobycia brakującej sztuki, więc znaku nie ma.
- Pairs of examples with words this step added or reworded (the entry is **the cycle's**), word for word:
  - D-58
      - complies: a fight on the tile of a burning furnace cooling the body as a fight away from it does
      - violates: a furnace warming the character in a game minute of combat
  - D-71
      - complies: a body in a tunic with „ciepło” cooled by the map and warmed by the tunic before the ending action takes effect; a tunic slowing the cooling of a minute and wearing by that minute in the same step; a furnace lit in minute 5 warming from minute 6 and losing a minute in each minute of a fight
      - violates: the warmth of enchanted clothing added after the ending action; a tunic that does not wear in the minute in which the step of the body ends the run in death; embers that stand still through a fight or lose a minute while the furnace burns
  - D-479
      - complies: a strike of the sword adding practice to „Walka bronią jednoręczną”
      - violates: a strike of the sword adding practice to „Praca przy piecu”
  - D-540
      - complies: a craftsman that goes to the bush for „Zbierz — Jagoda” at the walk of the mage, plucks there in a described movement put together from its own parts and has the badge of its action over its head; a craftsman in the picture band of Siedziba standing in its own frames of standing; the sheets of a new archetype named in the data, with no change of the code of the scene; a mage walking with the blade of the sword off its face and off the ground
      - violates: a craftsman drawn in a sheet of the mage at its death; a craftsman with no badge over its head because the decision on the badge speaks of the mage; the file of the craftsman's sheet named in the code of the browser view; starting clothes that give warmth; a sword drawn across the face of the figure while its hand stays on the hilt
  - D-994
      - complies: the sword's recipe naming ore and no iron; the description of „Dołóż do pieca” saying that „Oszczędne dorzucanie” does nothing at a furnace
      - violates: ore turned into iron before the sword
  - D-997
      - complies: a new map with a furnace whose solving condition asks for a streak beside the thing made at it
      - violates: such a map solved in the minute its thing is made, whatever the streak
  - D-1001
      - complies: a second thing with a furnace in its recipe made under the same rule with no change of the instrument's code
      - violates: the word for the sword in the code of the instrument
- Other entries: only *Verification* changed (unchecked parts narrowed or named, pairs trimmed, descriptions `tests:` removed), so no mark.
- Descriptions `tests:` removed because this change altered what a test of the entry checks: D-53, D-63, D-132, D-150, D-195, D-282, D-293, D-320, D-387, D-388, D-397, D-444, D-499, D-563, D-600 (besides those replaced with the other *Verification* edits).

## Parts and their checks:

Each sentence that the range 3bbc8265..98437be2 writes or alters, with the lines `decision:` whose quotation covers it (paths under `tests/`), the invariants and the unchecked part as the entry names it. "no line" means the sentence is held by no line; it is then in the unchecked part, or is one of the cases noted under the list. No part whose invariant the change took away was found.

- **D-19**: s3 „From the entry on the…” — view/furnace-terrain.test.mjs:67, view/furnace-terrain.test.mjs:104; s4 „Those stand in the row…” — view/furnace-terrain.test.mjs:125. Invariants: terrain-drawing-numbers. Unchecked: No invariant and no test checks hovering and a tap as a real browser delivers them, or what the player does on the drawing other than a click.
- **D-24**: s5 „A map's data may hold…” — no line. Invariants: map-run-tiles. Unchecked: No invariant and no test checks that how often a creature attacks stands in the map's data, or that a map's data may hold one furnace with its tile.
- **D-58**: s9 „A burning furnace warms the…” — sim/furnace.test.mjs:56, sim/furnace.test.mjs:83; s10 „„Ciepły posiłek” works at a…” — sim/furnace-fire.test.mjs:231. Unchecked: No invariant and no test checks that a furnace adds no warmth in a game minute of combat.
- **D-71**: s10 „A burning furnace (D-994) keeps…” — sim/furnace.test.mjs:93; s11 „Its embers, 60 minutes from…” — sim/furnace.test.mjs:92. Invariants: minute-span-split · nature-energy-range. Unchecked: No invariant and no test checks the place of the warmth of enchanted clothing before the ending action, the wear of clothing in a minute of death, the place of the warmth of a furnace in the step of the body, or that a furnace lit in a game minute warms from the next.
- **D-118**: s1 „The condition „Zawsze”, the action…” — sim/data.test.mjs:2802, sim/discovery.test.mjs:138 (+12 more). Invariants: player-map-run-pace · minute-span-split. Unchecked: No invariant and no test checks that a load of a saved game state of the current version adds no discovery.
- **D-121**: s19 „The sword is such a…” — no line; s20 „What a furnace brings, D-998…” — no line. Invariants: first-exploration-discovery · new-account-first-pass. Unchecked: No invariant and no test checks „Sytość” and the dried berry that a summoned berry brings, what reveals the mushroom and the herb, a bear beaten in a map run, „Wyrzuć” where the loot of a beaten attack fills the backpack or a character enters a map with it full, the hide carrier brought in a map run, the first flint crafted, or that the first sword crafted brings „Zaklnij płomykiem”.
- **D-144**: s15 „„Uderz” names the sword too…” — sim/sword.test.mjs:97. Unchecked: No invariant and no test checks the strike of the stone knife, the spear and the fang knife in a fight and their breaking, the breaking of the sword, a creature's dodge, the end of an encounter, or that the bought branch alone opens „Ucisk” while „Opatrz” stays out of combat.
- **D-290**: s5 „„Idź — piec” stands right…” — sim/data.test.mjs:1096, view/program-editor.test.mjs:1167 (+4 more). Unchecked: No invariant and no test checks the columns of the cells of a pick.
- **D-305**: s4 „Where the game is not…” — sim/reforge.test.mjs:199, sim/rule-conditions.test.mjs:322 (+1 more). Unchecked: No invariant and no test checks that no style draws an amber „0×”.
- **D-306**: s10 „Of the actions that take…” — view/extraction-pick.test.mjs:165, view/rule-pick-view.test.mjs:862 (+5 more). Unchecked: No invariant and no test checks the number confirmed by leaving its field or the tap of a real phone.
- **D-316**: s12 „The scene shows the furnace…” — view/scene-furnace.test.mjs:53, view/scene-furnace.test.mjs:63; s13 „A burning furnace casts a…” — view/scene-furnace.test.mjs:108. Invariants: loop2-container-sprites. Unchecked: No invariant and no test checks that the scene holds no state of the game, where its pictures come from, the value of the grey of an extinguished campfire, or the look of its motion.
- **D-318**: s4 „At „Rozpal — piec”, „Dołóż…” — view/furnace-work.test.mjs:44, view/furnace-work.test.mjs:64. Unchecked: No invariant and no test checks „Zasil” with a fuel other than the stick, „Zapal” with a thing to light other than the stick, or „Zjedz” with a food other than the berry.
- **D-344**: s3 „„Piec wygasł” stands there too,…” — view/furnace-status.test.mjs:42. Unchecked: none
- **D-348**: s3 „The running out of the…” — view/furnace-status.test.mjs:49. Unchecked: No invariant and no test checks that the events stay out of the game state and the hint of a move out of the simulation.
- **D-368**: s2 „Each section of why stands…” — view/chronicle.test.mjs:982, view/chronicle.test.mjs:1011 (+10 more). Unchecked: No invariant and no test checks the menu bar and the row of warnings staying above the window, the place of the sections, or the middle part scrolling while the buttons stay fixed.
- **D-376**: s10 „„Czas palenia pieca” takes the…” — sim/furnace-conditions.test.mjs:58. Unchecked: No invariant and no test checks the number field of the rule panel taking the range and step of „Wolne miejsca w plecaku” and of „Czas do możliwej napaści”, the number either of the two starts with in the program editor, or the range, the step and the first number of „Czas palenia pieca”.
- **D-380**: s13 „At a furnace the reasons…” — sim/forge.test.mjs:107, sim/furnace-embers.test.mjs:95 (+2 more); s14 „A lack in the backpack…” — sim/furnace-fire.test.mjs:168; s15 „„Przekuj — miecz” names after…” — sim/reforge.test.mjs:107. Unchecked: none
- **D-416**: s13 „The furnace stands among the…” — view/furnace-knowledge.test.mjs:24. Unchecked: No invariant and no test checks the keyboard in a real browser, the layout or the furnace among the items.
- **D-443**: s3 „The furnace is no item…” — no line. Unchecked: No invariant and no test checks that no former kind of action is translated, or the kinds and the targets of the actions of a furnace.
- **D-451**: s8 „Two actions at a furnace…” — no line. Unchecked: No invariant and no test checks „Odnów” and „Wielka odnowa” at a piece of the chest, or the pieces the two actions at a furnace take.
- **D-455**: s4 „The actions of a furnace…” — no line. Unchecked: No invariant and no test checks „Wyrzuć — {rzecz}” with its thing in a pocket, „Skrzesaj — Patyk” with a stick in the main hand alone, or the actions of a furnace with their piece in the gear alone.
- **D-466**: s5 „Zbocze — stary piec, which…” — sim/data.test.mjs:178, sim/furnace-map.test.mjs:113 (+1 more). Unchecked: No invariant and no test checks the place of a map or a rung that a later change adds.
- **D-469**: s10 „The sword is kept piece…” — sim/sword.test.mjs:55. Unchecked: none
- **D-479**: s6 „Everything done at a furnace…” — sim/furnace-tree.test.mjs:41, sim/furnace-tree.test.mjs:127; s7 „The use of the sword…” — no line. Unchecked: No invariant and no test checks which skill the use of the sword in a fight grows.
- **D-487**: s4 „The furnace holds such a…” — view/furnace-knowledge.test.mjs:22. Unchecked: No invariant and no test checks the words of a description, or that the furnace holds one.
- **D-495**: s3 „„Wytwarzanie broni”, „Wytwarzanie narzędzi” and…” — no line; s6 „A twenty-third character skill, „Praca…” — no line. Unchecked: No invariant and no test checks where the thresholds stand, the curve of „Praca przy piecu”, or that the sword is the one weapon whose making grows another skill than the three.
- **D-496**: s6 „„Praca przy piecu” holds „Wprawne…” — sim/tiers.test.mjs:128. Unchecked: none
- **D-512**: s1 „The icons of the drawing…” — view/world-area.test.mjs:730. Unchecked: No invariant and no test checks the colour of the furnace's icon.
- **D-540**: s8 „The sword is held in…” — view/held-things.test.mjs:34, view/weapon-hand.test.mjs:151 (+1 more). Unchecked: No invariant and no test checks that what the decisions give the mage as a figure holds for the figure of every archetype, that the starting clothes take no slot and give no warmth, or how the sword looks in the hand beyond that its hilt lies in a hand that shows.
- **D-560**: s8 „„Rozpal — piec” (D-994) is…” — sim/furnace-fire.test.mjs:143; s9 „No branch of „Krzesanie ognia”…” — sim/furnace-fire.test.mjs:116, sim/furnace-tree.test.mjs:128. Invariants: craftsman-first-maps. Unchecked: No invariant and no test checks which archetype lights with the flint and which with nature energy, or that making and feeding a campfire stay open to every archetype with its skill.
- **D-562**: s1 „Each rank of a branch…” — sim/actions.test.mjs:652, sim/actions.test.mjs:689 (+7 more); s2 „No branch of this tree…” — sim/forge.test.mjs:133. Unchecked: No invariant and no test checks „Mocne wiązanie” on the spear, „Sprawne ręce” on the knives, the spear, the hatchet, the flint and the hide carrier, or „Ostra krawędź” on the weapons it raises.
- **D-622**: s8 „The layout of a map…” — view/scene-props.test.mjs:114, view/scene-props.test.mjs:171; s9 „A far strip, drawn behind…” — no line. Unchecked: No invariant and no test checks how a layout comes about and what its things look like, or that a far strip may reach into the furnace's place.
- **D-720**: s16 „At „Rozpal — piec”, „Dołóż…” — view/furnace-work.test.mjs:38, view/furnace-work.test.mjs:77; s17 „„Idź — piec” is shown…” — view/doing-movements.test.mjs:72, view/furnace-work.test.mjs:63. Invariants: scene-picture-coverage. Unchecked: No invariant and no test checks what the movements, the props, the things in the hands and the worn things look like, whether a player tells at 1× the actions this decision sets apart, or the beat at a faster pace of an action outside a fight other than a gathering.
- **D-774**: s4 „The sword is a weapon…” — sim/sword.test.mjs:109. Unchecked: No invariant and no test checks the place of the multiplier.
- **D-956**: s8 „Each run of such a…” — balance/extraction-stock.test.mjs:279; s9 „The bound of stock runs…” — balance/extraction-stock.test.mjs:315; s10 „The report says how many…” — balance/extraction-stock.test.mjs:280. Unchecked: No invariant and no test checks that the runs of the supplier of a map with ore are never fed.
- **D-993**: s1 „A furnace stands on one…” — no line; s2 „The player sees it from…” — sim/furnace-walk.test.mjs:48; s3 „The furnace alone is seen…” — view/furnace-terrain.test.mjs:68. Unchecked: No invariant and no test checks that a furnace stands on one fixed tile, the same in every map run, or that its tile is revealed as any other.
- **D-994**: s1 „A furnace stands cold until…” — sim/forge.test.mjs:94; s2 „The ore goes straight into…” — no line; s3 „In any other case the…” — sim/forge.test.mjs:95; s4 „„Rozpal — piec” gives a…” — sim/furnace-fire.test.mjs:114; s5 „„Dołóż do pieca — {opał}”…” — sim/furnace-fire.test.mjs:133; s6 „A furnace whose minutes run…” — sim/furnace-fire.test.mjs:148; s7 „No branch of „Krzesanie ognia”…” — sim/furnace-fire.test.mjs:115; s8 „A campfire can be made,…” — sim/furnace-fire.test.mjs:230; s9 „These numbers stand in the…” — no line; s10 „The condition „Czas palenia pieca”…” — sim/furnace-conditions.test.mjs:40; s11 „„Piec tutaj” reads whether the…” — sim/furnace-conditions.test.mjs:78. Unchecked: No invariant and no test checks that no iron is made of the ore first, what the descriptions of „Rozpal — piec” and „Dołóż do pieca” tell, or that the numbers stand in the data.
- **D-995**: s1 „„Praca przy piecu”, a character…” — view/furnace-tree.test.mjs:26, view/furnace-tree.test.mjs:122; s2 „Each rank of a branch…” — view/furnace-tree.test.mjs:59; s3 „These numbers stand in the…” — no line; s4 „A furnace that goes out…” — sim/furnace.test.mjs:57; s5 „While they last, „Rozdmuchaj —…” — sim/furnace-embers.test.mjs:80; s6 „„Rozpal — piec” works at…” — sim/furnace-embers.test.mjs:110; s7 „„Przekuj — miecz” turns a…” — sim/reforge.test.mjs:88, sim/sword.test.mjs:54; s8 „It takes the first such…” — sim/reforge.test.mjs:77, sim/reforge.test.mjs:144; s9 „The ore counts as brought…” — sim/reforge.test.mjs:189. Unchecked: No invariant and no test checks that these numbers stand in the data of the character skills.
- **D-996**: s1 „The sword, „miecz”, is a…” — sim/sword.test.mjs:52; s2 „Its data give the damage…” — sim/sword.test.mjs:53; s3 „These numbers are starting values…” — no line; s4 „„Uderz”, „Załóż”, „Rzuć”, „Wielka odnowa”…” — sim/sword.test.mjs:108, sim/sword.test.mjs:123 (+1 more); s5 „„Napraw”, „Odnów” and the branches…” — sim/forge.test.mjs:134, sim/sword.test.mjs:157. Unchecked: No invariant and no test checks that these numbers are starting values in the data.
- **D-997**: s1 „A map with a furnace…” — sim/furnace-map.test.mjs:76, view/map-lines.test.mjs:696. Unchecked: No invariant and no test checks what a map with a furnace that a later change adds asks for.
- **D-998**: s1 „The first game minute passed…” — sim/furnace-discovery.test.mjs:44, sim/furnace-tree.test.mjs:140; s2 „The first finished lighting of…” — sim/data.test.mjs:842, sim/data.test.mjs:2760. Unchecked: none
- **D-999**: s1 „„Rozpal — piec (2 patyki,…” — sim/furnace-embers.test.mjs:145, view/furnace-pick.test.mjs:92; s2 „The target gives the price…” — view/furnace-pick.test.mjs:113. Unchecked: none
- **D-1000**: s1 „On the page of a…” — view/furnace-terrain.test.mjs:146, view/map-lines.test.mjs:721; s2 „The furnace is no figure…” — no line. Unchecked: No invariant and no test checks that neither the page of a map with a furnace nor the catalog gives it the sign „Ktoś tu jest”.
- **D-1001**: s1 „The instrument makes a thing…” — balance/craftwork.test.mjs:450; s2 „On that map and on…” — balance/craftwork.test.mjs:472; s3 „The instrument reads the place…” — no line. Unchecked: No invariant and no test checks that the instrument reads the place of work from the recipe and the order from the data, naming neither the thing nor the map.

Notes on "no line": D-121 s19 is covered by the unchecked "first sword crafted brings „Zaklnij płomykiem”"; D-121 s20 only points to D-998; D-443 s3 is covered by the kinds and targets of the furnace's actions; D-451 s8 and D-455 s4 by the pieces of the furnace's actions; D-495 s3 and s6 by "the one weapon whose making grows another skill" and by the thresholds and curve of „Praca przy piecu”.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (final state).
- `python -B .the-way/instruction-files/check_instructions.py` — 0 errors, 0 warnings, 141 info.
- `cmp` of the two `loop2-scene-art` copies — identical.
- `npm run build` — ran before the node tests.
- `heavy.py -- node --test --test-concurrency=2` on the test files changed in d1740e34 plus `view/icons`, `view/knowledge-card`, `view/end-window-lines` — exit 0, 295/295.
- the same on `view/icon-credits`, `sim/descriptions` — exit 0, 5/5.
- the same on the test files changed in 98437be2 — exit 0, 38/38.
- `python -B -m unittest tests.quality.test_function_and_file_size` — OK.
- `npx eslint` and `npx prettier --check` on the changed test files, prettier on the styleguide — clean.
- Not run: the full `npm test` (the handoff forbids it); prettier on `foundations/decisions.md`, which failed it before this step. The repository's merge check is left to the cycle.

## Own-work check

Requirement most likely unmet: a new line `decision:` standing at a test that does not hold its sentence (the script checks the quotation alone). Read the test bodies at the lines in `sim/furnace`, `sim/sword`, `sim/forge`, `sim/furnace-tree`, `sim/tiers` and the lighting-at-embers test of `sim/furnace-fire`; they hold a part of the quoted sentence. The other lines were matched by test name and diff context only. The D-496 line stands at the table `TIERS` the test reads, not above the `test(` call.

## Walk

The change alters no behaviour a user sees: it edits the foundation, guidelines, skill texts and test comments only.

## Reaches beyond dispatch

None.

## Working copies

`.runs/return/` held helper scripts and dumps; removed. A stray `page.html` a download left in the worktree root was removed.

## Other places that state what changed:

- Searched the guidelines, skills, comments and test names for the furnace's neighbours: the still picture of a landscape, lists of props, ways of the walk, lists of actions giving items, tile icons and their colour.
- Changed: `guidelines/styleguide-browser-view.md` (still picture: also no furnace); both `loop2-scene-art/SKILL.md` copies (same); quotations in `tests/view/world-area.test.mjs`, `tests/sim/rule-conditions.test.mjs`, `tests/sim/rule-faults.test.mjs`.
- Only named, left as they are: the description of D-147 and the test name in combat-line ("each of the four weapons": the test covers four); the list of previews of D-199 (not exhaustive); D-315, D-337, D-450, D-59, D-271, D-367, D-385 still hold; D-327, D-363 and D-477 hold no pointer to D-1000, D-999 or D-1001 for want of room.

## Unread material:

The decisions template: the sections on *Verification*, not whole. The skill of `record-invariant`: not read (the step added two links to *Rests on*). Of the executor reports only the sections "Other places that state what changed".

## Searches not found or unclear:

- No test of the thresholds of „Praca przy piecu”.
- No test that a furnace lit in a game minute warms from the next.

## Choices

- Treated a changed expected value (counts of maps, lists with the sword or the furnace's actions) as a change of what a test checks, so 15 descriptions went. Rejected: keeping them as mere data updates. Cost if wrong: a larger diff of *Verification* fields.
- D-441 and D-471 keep their descriptions: only a sample input changed ("sword" to "sabre"). Cost if wrong: two stale descriptions stay.
- Where a removed description left a part with no line, named it unchecked from the test names and lines rather than adding lines at old tests. Cost if wrong: a part reads unchecked though a test checks it.

## To show at the merge (from the foundation step)

Rows 3, 4 and 5 rest on adviser answers nobody confirmed (D-479, D-956, D-997); that D-318 sends the craftsman to the furnace comes from the plan, not from the accepted text.

## Problems observed

`tests/sim/saved-game-fixture.mjs`: the comment at `SEEN` says "11 conditions" while `DOCUMENT` holds 10; it was so at 3bbc8265 already, not of this change.
