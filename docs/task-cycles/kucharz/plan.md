# Plan — Kucharz: spotkanie w „Las — głębiej”, własna postać na scenie i ogień z latarenki od maga

- Task: docs/task-cycles/kucharz/task.md
- Spec: none
- Base: e3bcef95

**How checks run, in every slice.** Before each test run at least 5 GB of memory is free. A larger batch of tests, every `sweep` and every measurement goes in the background through `python .runs/heavy/heavy.py -- <command>` with its default threshold of 5 GB, tests in 2 processes; `--free 10` is not used. The full gate runs in CI alone. A browser is started only with at least 6 GB free, one at a time, headless.

**Another branch may merge first** (task/rzeczy-z-pieca: a breastplate, an iron pickaxe, maps, a save version). The plan fixes no version of the saved game and no number of a new decision. The part of the cook's drawings that needs that branch, the breastplate and the iron pickaxe, stands in a commit of its own on `task/kucharz-drawings`; no slice takes it.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| row 1 | sentence of D-560: who lights with the lantern and who with the flint, the action, and the camp's lighting with it | Settlements to record, row 1 · Decisions in play, D-560 | Slices 1, 8, 10, 12 |
| row 2 | sentence of D-479: what making the lantern grows | Settlements to record, row 2 | Slice 9 |
| row 3 | sentence of D-121: what meeting the cook and lighting with the lantern reveal | Settlements to record, row 3 | Slices 9, 10 |
| row 4 | new decision: What does the mage's lantern give, and what uses it up? | Decisions in play, projected entry | Slices 9, 11, 12, 13, 20 |
| row 5 | sentence of D-1004: a lighting with the lantern at the camp and the stop for lack of nature energy at the making | Decisions in play, projected entry on the work at the camp | Slices 12, 13 |
| row 6 | sentence of D-992: the closed list of a camp program | Decisions in play, D-992 | Slices 1, 12 |
| row 7 | sentence of D-290: the place of the action in „Ogień” | Decisions in play, D-290 | Slice 10 |
| row 8 | sentence of D-451: a further action that takes a piece from the backpack | Decisions in play, D-451 | Slices 1, 10 |
| row 9 | sentence of D-467: the words of a lantern | Decisions in play, D-467 | Slice 20 |
| row 10 | sentence of D-469: the lantern is kept piece by piece, with minutes of its own | Decisions in play, D-469 | Slices 1, 1b, 9 |
| row 11 | sentence of D-471: its minutes are fixed and not drawn | Decisions in play, D-471 | Slices 1, 1b, 9 |
| row 12 | sentence of D-120: an action whose data keep it for archetypes without nature energy | To do, item 6; found by the plan | Slices 8, 10 |
| row 13 | sentence of D-380: the place of the lack of a lantern among the reasons | To do, item 6; found by the plan | Slice 10 |
| row 14 | sentence of D-344: „Latarenka zgasła” in the kind „Świat” | To do, item 5; found by the plan | Slice 20 |
| row 15 | sentence of D-539: the script that joins the parts of the cook | To do, item 3; found by the plan | Slices 1b, 3, 6 |
| row 16 | environment facts: the titles of the icons `chef-toque` and `lantern-flame` on their pages of game-icons.net | To do, item 4; D-27 | Slices 4, 9 |
| row 17 | invariant icon-credits: the two facts among what it rests on; its test stands and stays as it is | To do, item 4 | Slices 4, 9 |
| row 18 | part map, build-tools: the script and the test of the cook's sprites, written in Slice 3 with those files | To do, item 3 | Slice 3 |

## Slices

### Slice 1 — the tests quote the new words of the changed decisions

- **Goal:** Every line `decision:` in the tests quotes a sentence that stands in the foundation after the
  entries of this task were written, which changed sentences of D-560, D-992, D-451, D-469 and D-471. Only
  the quoted words in those comments change, and no assertion does. Start from what the foundation check
  prints; a file of the Change it does not name stays unchanged. The check may still name the files
  of Slice 1b, which mends them.
- **Change:** `tests/sim/camp-programs.test.mjs` · `tests/view/camp-programs.test.mjs` · `tests/sim/camp-pick.test.mjs` · `tests/sim/camp-landing.test.mjs` · `tests/sim/saved-game-camp.test.mjs` · `tests/sim/flint.test.mjs` · `tests/sim/hatchet.test.mjs` · `tests/sim/catalog-wearables.test.mjs` · `tests/sim/pieces.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `tests/sim/data.test.mjs:960-1110` the tests of the groups and of the kept items · Foundation entries, row 1 · Foundation entries, row 6 · Foundation entries, row 8 · Foundation entries, rows 10-11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 1-17

### Slice 1b — the tests of the joined sprites and of the saved pieces quote the new words

- **Goal:** The same for the sentences of D-539, D-469 and D-471 quoted in these three files: after this slice every
  line `decision:` of the tests quotes a sentence that stands. Only the quoted words in the comments change;
  a file the foundation check does not name stays unchanged.
- **Change:** `tests/craftsman-sprites.test.mjs` · `tests/mage-sprites.test.mjs` · `tests/sim/saved-game-pieces.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, rows 10-11 · Foundation entries, row 15
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

### Slice 2 — the equipping leaves program.ts

- **Goal:** `equipSlot`, `equipRefusal` and `equipped`, with their comments, stand in a new file
  `src/browser/sim/equipping.ts`, and `program.ts`, `combat.ts` and `landing.ts` import from it what they
  use. Nothing else changes and the game plays as before. `program.ts` has 796 code lines of the 800
  allowed (D-425), and Slices 9 and 10 add about 15 to it. `program.ts` re-exports nothing, and the new
  file uses nothing of `program.ts`. The new file joins the table of files in
  `guidelines/coding-simulation-module.md`. Proof: `sweep` of every reference program on the seeds 1-500, on
  a checkout of the base and on the change, gives identical files, as the section „A rebuild of the
  simulation” of the skill says.
- **Change:** `src/browser/sim/program.ts` · `src/browser/sim/equipping.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/landing.ts` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:898-915` D-425 · `foundations/invariants.md:214-224` simulation-isolation · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/gear-acts.test.mjs` · `npm test -- tests/sim/gear-combat.test.mjs` · `npm test -- tests/sim/encounter-gear.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/quality/test_guideline_tables.py` · the two sides of `npm run --silent balance -- sweep` compared with `cmp`
- **Depends on:** none

### Slice 3 — the cook's drawings come into the branch

- **Goal:** The finished drawings of the cook, their materials, the script that joins them, its test and the
  lantern held in the hand stand in the branch, taken with `git cherry-pick` from the local branch
  `task/kucharz-drawings`: every commit of `git log e3bcef95..task/kucharz-drawings` but the one of the
  breastplate and the iron pickaxe, which stays there. Nothing is drawn anew and no finished file is edited
  by hand. After the cherry-pick run `node scripts/cook-sprites.mjs`, handle any obsolete output it reports
  for removal and commit all its output; a run changes nothing where the materials and the files agree. No
  file of the breastplate or the iron pickaxe is in the branch afterwards, and neither `parts.json` nor the
  test names one. What the commits do not hold is added here: the part build-tools of
  the part map names the script's work and `tests/cook-sprites.test.mjs`; `README.md` names the new files
  in point 2 of its list on the graphics and the script in its steps; the table of
  `guidelines/coding-node-script.md` holds `scripts/cook-sprites.mjs`; the list of integration tests in
  `guidelines/testing.md` holds the test; `PACK_OF_SPRITE` in `tests/view/icons.test.mjs` holds the new
  sprites as the game's own drawings. Where the branch has no commits yet, stop and return. The game shows
  nothing of it yet; Slice 7 walks the figure and Slice 23 the lantern in the hand.
- **Change:** `assets/sprites/cook-*.png` · `assets/sprites/held-lantern.png` · `assets/sprite-sources/cook/*` · `scripts/cook-sprites.mjs` · `tests/cook-sprites.test.mjs` · `foundations/part_map.md` · `README.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `tests/view/icons.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:42-42` To do, item 10 · `guidelines/coding.md` · `foundations/part_map.md:79-130` build-tools · Foundation entries, row 15 · `foundations/decisions.md:5556-5688` D-271 · `foundations/decisions.md:6096-6113` D-601 · `foundations/invariants.md:1248-1256` sprite-file-content · `foundations/invariants.md:1258-1266` loop2-container-sprites · `foundations/invariants.md:1348-1356` sprite-credits · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `.claude/skills/loop2-scene-art/SKILL.md:193-234` The frames of the characters and a new worn thing
- **Model:** cheaper
- **Risk:** trust boundary — new files under `assets/sprites/**`
- **Checks:** `npm test -- tests/cook-sprites.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/quality/test_guideline_tables.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1b · Foundation entries, row 15

### Slice 4 — the cook is an archetype with a figure

- **Goal:** The data hold the archetype `cook`, „Kucharz”, in sentences „kucharz”, standing before the
  craftsman: no nature energy, the icon `chef-toque` with its title, and as predispositions exactly
  exploration, gathering of small things, making a campfire, eating, tending small wounds, one-handed
  combat, kicking and dodging; no spell and no striking of a fire. The meeting of the cook reveals it, as
  the craftsman's reveals the craftsman. A new character of it starts with nothing, as any other. Its
  sheets, layers of every worn thing, figure (cells, points and boxes) and ready hands of the weapon stand in the
  same data as those of the craftsman, with the numbers of the materials `assets/sprite-sources/cook/`
  that Slice 3 brought. A cap put on takes the place of its head scarf. The icon is the file
  `delapouite/chef-toque` of game-icons.net (a copy lies in
  `.runs/project-refinement/kucharz/ic/`), prepared as `anvil.svg` is, with its
  author in the credits. No map places the figure yet, so the player sees nothing of it; Slice 7 walks it.
  Left failing: `icons.test.mjs`, `scene-pictures.test.mjs`, `standing-figure.test.mjs`,
  `drawings-list.test.mjs` and `drawings-page.test.mjs` of `tests/view/`, which Slice 5 makes pass, and
  `craftwork.test.mjs`, `extraction-stock.test.mjs` and `craftsman-start.test.mjs` of `tests/balance/`, which
  Slice 26 makes pass.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/scene.ts` · `src/browser/sim/data/figures.ts` · `src/browser/sim/data/worn-things.ts` · `src/browser/sim/data/ready-hands.ts` · `src/browser/sim/data/icon-credits.ts` · `assets/icons/chef-toque.svg` · `tests/sim/archetypes.test.mjs` · `tests/ready-hands.test.mjs` · `tests/view/icon-credits.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:27-27` To do, item 1 · `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:340-410` Every value with its source · `foundations/decisions.md:5291-5355` D-27 · `foundations/decisions.md:5210-5229` D-446 · `foundations/decisions.md:14402-14421` D-540 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-341` icon-credits · `foundations/invariants.md:343-352` loop2-container-icons · Foundation entries, rows 16-17 · `assets/icons/anvil.svg` · `.claude/skills/loop2-scene-art/SKILL.md:331-383` The weapon hand of a movement and What a new figure needs · `tests/view/scene-figure.test.mjs`
- **Model:** same — the numbers of the figure are read from the drawn materials and must agree in five data files
- **Risk:** trust boundary — a new file under `assets/icons/**`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/archetypes.test.mjs` (written first) · `npm test -- tests/ready-hands.test.mjs` · `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/view/worn-coverage.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 16-17

### Slice 5 — the view tests hold the third character

- **Goal:** The tests of the view that list the characters, their layers or the credits hold the cook that
  Slice 4 added (archetype `cook`, before the craftsman, layers `cook-*`): the order of the credits, the
  layers the game loads, the standing figures and the lists of the drawings page. Run each file of the
  Change before editing; a passing file stays unchanged. Another file of `tests/view/` that fails for this
  reason is mended here too and named in the report.
- **Change:** `tests/view/icons.test.mjs` · `tests/view/scene-pictures.test.mjs` · `tests/view/standing-figure.test.mjs` · `tests/view/drawings-list.test.mjs` · `tests/view/drawings-page.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/worn-things.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

### Slice 6 — the skill of the scene's drawings names the cook

- **Goal:** The skill `loop2-scene-art` tells an agent who adds a worn thing or changes a figure to do it for
  the cook as well: its materials `assets/sprite-sources/cook/`, its script `scripts/cook-sprites.mjs` and
  its finished files, wherever the skill names the mage and the craftsman as all the characters. The steps
  in the head comments of the three scripts agree with it. The two copies of the skill stay identical.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `scripts/mage-sprites.mjs` · `scripts/craftsman-sprites.mjs` · `scripts/cook-sprites.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · Foundation entries, row 15 · `README.md:38-60` the steps of a new worn thing
- **Model:** cheaper
- **Risk:** none
- **Checks:** `cmp .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md` · `python -B .the-way/instruction-files/check_instructions.py` · `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/craftsman-sprites.test.mjs`
- **Depends on:** Slice 3

### Slice 7 — the cook is met in „Las — głębiej”

- **Goal:** The map `forestDeep` places the figure of the cook on its entrance tile, as `slope` places the
  craftsman's, and its rungs do not. Revealing the tile in a manual map run stops the game with „Poznano:
  kucharz”, and a player who has solved the map without knowing the cook sees the existing sign „Ktoś tu
  jest”. Afterwards the archetype can be picked for a new character. Tests written first: the data place
  exactly the two figures and none on a rung; a loaded save of a player who solved `forestDeep` and does not
  know the cook meets it in the next manual run of the map, though the map is solved. Before the slice ends
  it makes the short check of `forestDeep`, whose entry in the maps' data changed, as the skill says; its
  two tables go into the report, and a `no` in „Can be solved” is returned, not mended. Walk in the
  browser, in both layouts: the sign, the meeting, the creation of a cook with its icon, its screen Postać
  and its figure on the scene and in the band of Siedziba, bare and in clothing, its cap in place of the
  scarf included.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/archetype-meeting.test.mjs` · `tests/view/region-strips.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:27-27` To do, item 1 · `docs/task-cycles/kucharz/task.md:28-28` To do, item 2 · `docs/task-cycles/kucharz/task.md:29-29` To do, item 3 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:9400-9415` D-541 · `foundations/decisions.md:9417-9430` D-542 · `foundations/decisions.md:9432-9447` D-543 · `foundations/decisions.md:9280-9331` D-128 · `foundations/invariants.md:236-245` content-identifiers · `.claude/skills/loop2-balance/SKILL.md:595-645` The short check of a new or changed map · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/archetype-meeting.test.mjs` · `npm test -- tests/view/region-strips.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm run --silent balance -- progression --maps forestDeep --tuning-seeds 1-100` with `--saved` and `--out` as the skill gives them · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

### Slice 8 — the data may keep an action for archetypes without nature energy

- **Goal:** An action's data may carry a mark that only an archetype without nature energy can do it, and the
  one computation of the repertoire judges it, so that a map run, a program at the camp, the closed lists of
  a rule's pick and the reason „robi to …” all follow it. A marked action is outside the repertoire of an archetype
  with nature energy, though it has the skill the action grows; it is open to an archetype without it that
  has that skill. In what the whole team knows, one known archetype without nature energy that has the skill
  opens it. A character that cannot do it gets as its teacher the first such archetype in the order of the
  data, today the cook. A rule with it is passed over (D-126), in the camp too, where the program is cut to
  the repertoire. The judgement reads the archetype's data and names no archetype. No action of the game
  carries the mark yet, so nothing of the play changes; the new test marks an action of its own copy of the
  data. Every caller of the repertoire, in `understanding.ts`, in `programOf` of `game.ts` and in
  `campProgramFor` of `camp-pick.ts`, gives what the judgement needs.
- **Change:** `src/browser/sim/understanding.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/game.ts` · `tests/sim/archetype-condition.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:9748-9774` D-126 · `foundations/decisions.md:11947-11996` D-310 · `foundations/invariants.md:247-261` program-rule-pick · Foundation entries, row 1 · Foundation entries, row 12 · `foundations/glossary.md:117-142` predisposition, archetype, Understanding and repertoire · `src/browser/sim/data/archetypes.ts` · `tests/sim/archetype-reason.test.mjs`
- **Model:** strongest — the condition crosses the one computation that every screen, map run and camp reads, and a caller left out lets the mage light with the lantern
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/archetype-condition.test.mjs` (written first) · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/sim/archetype-reason.test.mjs` · `npm test -- tests/sim/suppression-reasons.test.mjs` · `npm test -- tests/sim/camp-pick.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, row 12

### Slice 9 — the mage makes a lantern

- **Goal:** The item `lantern`, „Latarenka”, stands in the data after the flint, with the icon
  `lorc/lantern-flame` of game-icons.net (a copy lies in
  `.runs/project-refinement/kucharz/ic/`), prepared as the other icons are and with
  its author in the credits, and is revealed by the meeting of the cook. Its recipe is 6 sticks, 2 fibres,
  10 minutes and 40 nature energy: a recipe may name nature energy. „Wytwórz” with it starts only with the
  whole price, the energy included; the pieces and the energy leave together at the end, and where any of
  them is lacking then, nothing is made and nothing is taken. The lack of energy reads as at a spell. No
  branch changes the time or the price. Making it grows the skill of the spell „Płomyk”, so only the mage
  makes it, and the craftsman and the cook read „robi to mag”. It is kept piece by piece through a property
  of its own, not as a tool: one number, its minutes, fixed at 360, with no random step, no bonus of a level
  and no mending; it wears towards that limit. The price of an action that the views read holds the 40.
  No random step is taken for it, so a map run keeps its random sequence. The new
  identifier joins the register of `tests/sim/former-names.test.mjs`. The words of its minutes
  come with Slice 20, and the walk of To do, item 5, is left to Slice 23. Left failing where they list the
  items, each to be made pass by the slice named: in `tests/sim/`: `content-identifiers.test.mjs`, `program-closed-lists.test.mjs` and `rule-pick-data.test.mjs` (Slice 14); `carried-versions.test.mjs`
  and `carried-fields.test.mjs` (Slice 15); `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game-camp.test.mjs` (Slice 16); `carried-save.test.mjs`, `camp-programs.test.mjs`, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-extracted-here.test.mjs`, `saved-game-made-here.test.mjs`, `saved-game-meal.test.mjs`, `saved-game-archetypes.test.mjs` and `completed-understanding.test.mjs` (Slice 17); `data.test.mjs`, `discovery.test.mjs` and `understanding-order.test.mjs` (Slice 18); `action-targets.test.mjs`, `actions.test.mjs`, `skills.test.mjs`, `pieces.test.mjs`, `gear-state.test.mjs`, `gear-wear.test.mjs`, `spells-data.test.mjs` and `repertoire.test.mjs` (Slice 19); in `tests/view/`: `icons.test.mjs`, `judging-cache.test.mjs`, `action-suggestion.test.mjs`, `gear-editor.test.mjs`, `gear-rule-panel.test.mjs`, `repair-pick.test.mjs` and `rule-picks.test.mjs` (Slice 24); `program-editor.test.mjs`, `scene-picture.test.mjs`, `scene-pictures.test.mjs` and `drawings-list.test.mjs` (Slice 25); `craftwork.test.mjs` and `extraction-stock.test.mjs` of `tests/balance/` (Slice 26).
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/data/icon-credits.ts` · `assets/icons/lantern-flame.svg` · `tests/sim/former-names.test.mjs` · `tests/view/icon-credits.test.mjs` · `tests/sim/lantern.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:5291-5355` D-27 · `foundations/decisions.md:15599-15614` D-474 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-341` icon-credits · `foundations/invariants.md:176-185` simulation-randomness · Foundation entries, rows 2-4 · Foundation entries, rows 10-11 · Foundation entries, rows 16-17 · `src/browser/sim/landing.ts:320-380` the end of „Wytwórz” · `src/browser/sim/landing.ts:455-489` finishUse · `src/browser/sim/tools.ts`
- **Model:** same — a recipe that costs energy and a new kind of piece reach the price, the refusal and the drawing at once
- **Risk:** trust boundary — a new file under `assets/icons/**`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/lantern.test.mjs` (written first) · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1, 2, 4 · Foundation entries, rows 2-4, Foundation entries, rows 10-11 and Foundation entries, rows 16-17

### Slice 10 — „Rozpal latarenką — ognisko” on a map

- **Goal:** The action `lanternCampfire`, „Rozpal latarenką — ognisko”, stands in the group „Ogień” right
  after both „Skrzesaj”, with the icon of the lantern, the status of the other lightings of a campfire and
  the mark of Slice 8, by which only an archetype without nature energy does it. It is revealed by the
  meeting of the cook. It is done outside combat, only on a campfire on the character's tile, in 5 minutes;
  its 2 sticks leave at the end. It needs a lantern (item `lantern`, Slice 9) in the backpack only when it
  starts: a lantern gone meanwhile does not break it off, and it takes no minute of the lantern. An attack
  breaks it off with no loss of sticks. It grows making a campfire, and no branch changes its time or its
  sticks. Its refusals stand in the order of „Skrzesaj — ognisko”: no campfire here, already burning, the
  sticks, then the lantern, in the words of a lacking tool. Its end lights the campfire as „Skrzesaj” does,
  and reveals „Zasil” and not the condition „Energia natury”. It does not go through the code that takes a use of a
  tool. The program check knows it as an action that names nothing. The noun of the action in the words of a
  rule's fault is „Zapalenie ogniska”. The walk of To do, item 6, is left to Slice 23. Left
  failing where they list the actions, each to be made pass by the slice named: in `tests/sim/`: `content-identifiers.test.mjs`, `program-closed-lists.test.mjs` and `rule-pick-data.test.mjs` (Slice 14); `carried-versions.test.mjs`
  and `carried-fields.test.mjs` (Slice 15); `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game-camp.test.mjs` (Slice 16); `carried-save.test.mjs`, `camp-programs.test.mjs`, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-extracted-here.test.mjs`, `saved-game-made-here.test.mjs`, `saved-game-meal.test.mjs`, `saved-game-archetypes.test.mjs` and `completed-understanding.test.mjs` (Slice 17); `data.test.mjs`, `discovery.test.mjs` and `understanding-order.test.mjs` (Slice 18); `action-targets.test.mjs`, `actions.test.mjs`, `skills.test.mjs`, `pieces.test.mjs`, `gear-state.test.mjs`, `gear-wear.test.mjs`, `spells-data.test.mjs` and `repertoire.test.mjs` (Slice 19); `doing-movements.test.mjs` of `tests/view/` (Slice 23); in `tests/view/`: `icons.test.mjs`, `judging-cache.test.mjs`, `action-suggestion.test.mjs`, `gear-editor.test.mjs`, `gear-rule-panel.test.mjs`, `repair-pick.test.mjs` and `rule-picks.test.mjs` (Slice 24); `program-editor.test.mjs`, `scene-picture.test.mjs`, `scene-pictures.test.mjs` and `drawings-list.test.mjs` (Slice 25).
  Slice 9 made a recipe name nature energy; two comments still tell the energy as a price of a spell alone, one in
  `data/actions.ts` near line 150 and the doc of `finishUse` in `landing.ts`: this slice makes both true.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/program.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `src/browser/sim/revealing-events.ts` · `src/browser/view/rule-fault-words.ts` · `tests/sim/lantern-fire.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:39-40` To do, item 8 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/invariants.md:364-373` program-closed-lists · Foundation entries, row 1 · Foundation entries, row 3 · Foundation entries, rows 7-8 · Foundation entries, rows 12-13
- **Model:** same — one action crosses ten files, one of them a trust boundary
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/lantern-fire.test.mjs` (written first) · `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/archetype-condition.test.mjs` · `npm test -- tests/sim/craftsman-first-maps.test.mjs` · `npm test -- tests/view/rule-fault-words.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 2, 8, 9 · Foundation entries, row 1, Foundation entries, row 3, Foundation entries, rows 7-8 and Foundation entries, rows 12-13

### Slice 11 — a lantern burns down minute by minute on a map

- **Goal:** In a map run, manual or of an earning loop, each lantern in the character's backpack loses 1 of
  its minutes for each game minute, whoever carries it, the minutes of a fight included. One made in the run
  loses from the minute after. At 0 it leaves the backpack and the run gives an event of its own, apart from
  the break of a piece, which the chronicle will tell (Slice 20). It gives no warmth. „Zabierz”, „Wynieś” and
  „Wyrzuć” take the lantern that came first, whatever its minutes (D-474), as they do for the flint. The
  computation stands in a new file `src/browser/sim/lantern.ts`, in the table of files of
  `guidelines/coding-simulation-module.md`, and gives back the very backpack it got where no lantern lies in
  it. Proof that a run without a lantern is unchanged: `sweep` of every reference program on the seeds
  1-500, on a checkout of the base and on this change, gives identical files.
- **Change:** `src/browser/sim/lantern.ts` · `src/browser/sim/run.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/lantern-burning.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:15599-15614` D-474 · `foundations/invariants.md:558-566` minute-span-split · `foundations/invariants.md:226-234` simulation-inputs · `foundations/invariants.md:176-185` simulation-randomness · Foundation entries, row 4 · `src/browser/sim/worn.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/pieces.ts` · `tests/sim/gear-combat-wear.test.mjs:1-120` a piece worn in a fight · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** same — the minute must fall once in each of the branches of a game minute
- **Risk:** none
- **Checks:** `npm test -- tests/sim/lantern-burning.test.mjs` (written first) · `npm test -- tests/sim/minute-span-split.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm test -- tests/quality/test_guideline_tables.py` · `npm test -- tests/quality/test_function_and_file_size.py` · the two sides of `npm run --silent balance -- sweep` compared with `cmp`
- **Depends on:** Slice 10 · Foundation entries, row 4

### Slice 12 — lighting with the lantern at the camp

- **Goal:** A camp program may hold `lanternCampfire`, „Rozpal latarenką — ognisko”, which stands in the
  closed list right after „Skrzesaj — ognisko” with the description „Zapala ognisko w obozie latarenką.”. Its rule
  is carried out by a character without nature energy, and the camp passes it over for the mage and tries
  the next one. It takes the lantern that came to the chest first (D-474).
  Slice 11 added `src/browser/sim/lantern.ts`, which takes a minute from a lantern; read it before adding a
  second way to wear one. At its end 2 sticks leave the
  chest and that lantern loses 60 minutes, or all it has left where that is less, and is then gone with no message;
  the 60 stands with the numbers of the camp. The fire burns as after the camp's other lightings. Where the
  chest has no lantern left at the end, the lighting ends in nothing and takes nothing. In the chest a
  lantern loses nothing otherwise. „zostaw co najmniej N” of a lantern or of the sticks holds as for the
  flint. A lack of the sticks or of the lantern stops the work as a lack of the flint does today, with the stop of the fire. „Wytwórz — Latarenka” and „Zapas w skrzynce” with the lantern can be
  written into a camp program with no change of a list. Catch-up after an absence gives the same chest and fire
  as a running game. Its walk, To do, item 7, is left to Slice 23. `camp-programs.test.mjs` of
  `tests/sim/` stays failing until Slice 17, that of `tests/view/` passes here.
- **Change:** `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/data/camp.ts` · `src/browser/sim/data/camp-programs.ts` · `tests/view/camp-programs.test.mjs` · `tests/sim/camp-lantern.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:9748-9774` D-126 · `foundations/decisions.md:15599-15614` D-474 · `foundations/decisions.md:11146-11159` D-1007 · `foundations/invariants.md:1178-1186` catch-up-state · Foundation entries, row 1 · Foundation entries, rows 4-6 · `src/browser/sim/camp-minutes.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/landing.ts:195-260` campfireUse · `tests/sim/camp-fixture.mjs` · `tests/sim/camp-landing.test.mjs`
- **Model:** same — the start, the end and the lack at the camp each have a rule of their own
- **Risk:** none
- **Checks:** `npm test -- tests/sim/camp-lantern.test.mjs` (written first) · `npm test -- tests/sim/camp-pick.test.mjs` · `npm test -- tests/sim/camp-landing.test.mjs` · `npm test -- tests/sim/camp-together.test.mjs` · `npm test -- tests/sim/catch-up.test.mjs` · `npm test -- tests/view/camp-programs.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 10, 11 · Foundation entries, row 1 and Foundation entries, rows 4-6

### Slice 13 — a making that lacks nature energy stops the work at the camp

- **Goal:** At the camp „Wytwórz” of a thing whose recipe names nature energy, today the lantern with 40,
  starts only with that energy. The pieces and the energy leave together at the end; where any is lacking
  then, nothing is made, nothing is taken and no practice comes. The lack at the start stops the work with a
  new kind of stop, `energy`, told on the card of the character and in the report of an absence as „brak
  energii natury”; it is told apart from „ognisko zgasło, brak energii natury”, which stays the stop of the
  fire. Among the kinds of stop it comes after the fire and before what the player leaves in the chest. The
  work goes on by itself once the energy has come back, so what the camp watches to pick again holds the
  energy for such a making. The reading of the new kind from a saved game comes with Slice 15. Walk in the
  browser: the card of a mage at the camp whose program makes lanterns, with too little energy. The report
  of an absence, To do, item 5, needs that reading, so its walk is left to Slice 23.
  The review of Slice 9 found that a making of a lantern at the camp that ends without the energy still
  reports the lantern made and gives practice of „Płomyk” though nothing is made; the check of the energy
  belongs in `materialsRefusal`, which the end of an action reads, and not in `makingRefusal` alone.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/camp-minutes.ts` · `src/browser/view/camp-lines.ts` · `src/browser/view/camp-report.ts` · `tests/sim/camp-energy.test.mjs` · `tests/view/camp-lines.test.mjs` · `tests/view/camp-report.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:11146-11159` D-1007 · `foundations/decisions.md:11174-11187` D-1009 · Foundation entries, rows 4-5 · `src/browser/sim/types.ts:88-130` Action · `src/browser/sim/types.ts:915-982` CampStop · `tests/sim/camp-fixture.mjs` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** same — a new kind of stop crosses the pick, the minutes and two views
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/camp-energy.test.mjs` (written first) · `npm test -- tests/sim/camp-minutes.test.mjs` · `npm test -- tests/sim/camp-pick.test.mjs` · `npm test -- tests/sim/camp-return.test.mjs` · `npm test -- tests/view/camp-lines.test.mjs` · `npm test -- tests/view/camp-report.test.mjs`
- **Depends on:** Slice 12

### Slice 14 — the closed lists of the program hold the action

- **Goal:** The test of the closed lists of conditions and actions, and the tests of the groups and of the
  identifiers, hold the action `lanternCampfire` (Slice 10) and the item `lantern` (Slice 9): an unknown kind is
  refused at every place as before, and the new action is accepted. Run each file before editing; a passing
  file stays unchanged.
- **Change:** `tests/sim/program-closed-lists.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/content-identifiers.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `guidelines/coding.md` · `guidelines/testing.md` · `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:236-245` content-identifiers · Foundation entries, rows 6-7 · `src/browser/sim/data/camp-programs.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

### Slice 15 — the saved game holds the lantern in a new version

- **Goal:** `SAVED_GAME_VERSION` is one higher than on `main`. The strict load reads the lanterns with their
  minutes and wear wherever pieces lie, the counts with the new item and action, the action in a program, and the stop `energy` of a character at the camp (Slice 13). A
  save of the outgoing version is carried by the reader (D-206) and loses nothing: its counts get the new
  keys at 0. The full document of the current version holds a lantern in the chest and in a backpack, the
  action in both kinds of program and the new stop; the outgoing version keeps its full document in a new
  file `tests/sim/carried-document-<outgoing version>.mjs` and its test of fields, as the steps „Co robi autor zmiany kształtu
  zapisu” say. The reader needs no new branch where its defaults give the 0; `carried-save.ts` stands at 795
  of 800 code lines and stays as it is. Left failing, in `tests/sim/`: `saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs` and `saved-game-camp.test.mjs` (Slice 16); `carried-save.test.mjs`, `camp-programs.test.mjs`, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-extracted-here.test.mjs`, `saved-game-made-here.test.mjs`, `saved-game-meal.test.mjs`, `saved-game-archetypes.test.mjs` and `completed-understanding.test.mjs` (Slice 17).
  Slice 13 added a two-line entry in `saved-game.ts` that refuses the new stop `energy` on load, so that the
  types hold: this slice replaces it with the real reading.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-document-*.mjs` · `tests/sim/carried-fields-*.test.mjs` · `tests/sim/carried-fields-fixture.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:43-43` To do, item 11 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs:1-160` the head of the document · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:707-775` D-213 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `src/browser/sim/carried-save.ts:415-460` the goods an outing gives back · `src/browser/sim/carried-save.ts:880-948` the version and the outcome · `src/browser/sim/types.ts:915-982` CampStop · `tests/sim/carried-fields-36.test.mjs`
- **Model:** same — the save is a trust boundary and a player's game rests on it
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/carried-versions.test.mjs` (the outgoing version's case written first) · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-fields-versions.test.mjs` · the new `npm test -- tests/sim/carried-fields-<outgoing version>.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 13, 14

### Slice 16 — the tests of the strict load hold the new version

- **Goal:** The tests of the load of the current version pass with the version Slice 15 raised and the
  document that holds the lantern, the action `lanternCampfire` and the stop `energy`. They also show that a
  lantern whose wear reaches its minutes, one without its number and an unknown kind of stop are refused as
  shape, and that the outgoing version is refused as version by the strict load.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-camp.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:43-43` To do, item 11 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game.test.mjs:300-420` the version and the others · `tests/sim/saved-game.test.mjs:780-930` a document of another version · `tests/sim/saved-game.test.mjs:1850-1900` the minutes by action · `foundations/decisions.md:4088-4135` D-206 · `tests/sim/saved-game-documents.mjs`
- **Model:** same — a test of the trust boundary must refuse what it is there to refuse
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15

### Slice 17 — the other tests of the saved game

- **Goal:** The remaining tests that name the version of the save or write a document by hand pass with the
  version Slice 15 raised, the item `lantern` and the action `lanternCampfire`. Run each file before editing;
  a passing file stays unchanged; another test of `tests/sim/` that fails for this reason is mended here and
  named in the report.
- **Change:** `tests/sim/carried-save.test.mjs` · `tests/sim/camp-programs.test.mjs` · `tests/sim/enchanted-piece.test.mjs` · `tests/sim/furnace-walk.test.mjs` · `tests/sim/saved-game-extracted-here.test.mjs` · `tests/sim/saved-game-made-here.test.mjs` · `tests/sim/saved-game-meal.test.mjs` · `tests/sim/saved-game-archetypes.test.mjs` · `tests/sim/completed-understanding.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `docs/task-cycles/kucharz/task.md:43-43` To do, item 11 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-documents.mjs` · Foundation entries, row 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 16

### Slice 18 — the tests of the data list the lantern and the lighting

- **Goal:** The tests of the game's data, of discovery and of the order of the Understanding hold the item
  `lantern` and the action `lanternCampfire` (Slices 9 and 10): the group and the place right after both
  „Skrzesaj”, the skills they grow, and that the meeting of the cook brings the lantern and the lighting,
  while the first lighting with it brings „Zasil” and not „Energia natury”. Run each file before editing; a
  passing file stays unchanged.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/understanding-order.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:39-40` To do, item 8 · `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, rows 2-3 · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

### Slice 19 — the tests of the actions and the pieces list the lantern

- **Goal:** The tests of the simulation that list the actions, the skills or the items kept piece by piece
  hold the lantern (one number, its minutes, fixed at 360) and `lanternCampfire` (Slices 9 and 10). Run each
  file before editing; a passing file stays unchanged; another test of `tests/sim/` outside the save that
  fails for this reason is mended here and named in the report.
- **Change:** `tests/sim/action-targets.test.mjs` · `tests/sim/actions.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/pieces.test.mjs` · `tests/sim/gear-state.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/repertoire.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, rows 10-12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/throw.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 18

### Slice 20 — the player reads the lantern's minutes and its going out

- **Goal:** Wherever the view gives the words of a lantern's piece, it reads „Latarenka — {n}/360 min”, the
  360 being the piece's own number: in the name and the details of its tile in the chest, where each lantern
  has a tile of its own. The backpack shows a count alone. The page of the lantern in Wiedza says its minutes
  among its facts and its price holds „40 energii natury”. When a lantern goes out in a map run (the event
  Slice 11 gives), the chronicle says „Latarenka zgasła”, in the kind „Świat” and the role `text`, as
  „Ognisko wygasło”. Walk in the browser: the tile, its details and the page of Wiedza; the going out is walked by Slice 23.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/knowledge-facts.ts` · `src/browser/view/chronicle-entries.ts` · `tests/view/lantern-words.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-34` To do, item 5 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · Foundation entries, row 4 · Foundation entries, row 9 · Foundation entries, row 14 · `src/browser/view/chest-lines.ts` · `src/browser/sim/pieces.ts:1-120` the numbers of a piece · `tests/view/gear-words.test.mjs:1-80` the words of a piece · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/view/lantern-words.test.mjs` (written first) · `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 19 · Foundation entries, row 9 and Foundation entries, row 14

### Slice 21 — the pick of an action says who lights and who makes

- **Goal:** In a map run the pick of a rule's action shows „Rozpal latarenką — ognisko” to the mage greyed
  with „robi to kucharz” and lets the craftsman and the cook pick it; „Wytwórz — Latarenka” shows them „robi
  to mag” and lets the mage pick it. The pick of a camp program, which names no character, shows neither
  reason. The tutorial's hint on the actions of the campfire lists the new action beside the other
  lightings. The reasons come from the computation Slice 8 made; the pick changes only where a list of kinds
  written by hand leaves the action out. Walk in the browser: both picks, by a mage and by a craftsman.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/sim/data/hints.ts` · `tests/sim/hints.test.mjs` · `tests/view/lantern-pick.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:36-38` To do, item 7 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:11947-11996` D-310 · Foundation entries, rows 6-7 · Foundation entries, row 12 · `tests/view/archetype-picks.test.mjs` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/lantern-pick.test.mjs` (written first) · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/view/camp-programs.test.mjs` · `npm test -- tests/sim/hints.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 20

### Slice 22 — the game says the cook does not cook yet

- **Goal:** „Kucharz jeszcze nie gotuje. Potrawy dojdą w jednej z następnych zmian gry.” stands under the pick
  of the archetype in the creation of a character while the cook is picked, and on the cook's screen Postać
  above the trees of its skills; at another archetype it stands nowhere. The sentence is held in the
  archetype's data as an optional field, so the views name no archetype, and a later change takes it out in
  one place. Walk in the browser, in both layouts: both places, with the cook and with another archetype.
- **Change:** `src/browser/sim/data/archetypes.ts` · `src/browser/view/team-cards.tsx` · `src/browser/view/character-screen.tsx` · `src/browser/headquarters.css` · `src/browser/character-screen.css` · `tests/view/archetype-note.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:41-41` To do, item 9 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/character-screen.css:1-80` the head of the screen · `foundations/invariants.md:236-245` content-identifiers · `tests/view/archetype-choice.test.mjs` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/view/archetype-note.test.mjs` (written first) · `npm test -- tests/view/archetype-choice.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py`
- **Depends on:** Slice 21

### Slice 23 — the lighting is seen on the scene with the lantern in the hand

- **Goal:** During „Rozpal latarenką — ognisko” the figure of any archetype makes the existing movement of
  striking over a hearth, with the lantern in the near hand in place of the steel; the lantern's drawing is
  the file Slice 3 brought, its thing stands with the other things of the doings and its label is
  „latarenka”. The campfire is the goal of the action and it reads from the backpack, as „Skrzesaj — ognisko” does. The
  movement of „Skrzesaj” stays as it is. This slice also walks in the browser what the earlier slices left
  to it: the mage makes a lantern on a map and at the camp, with enough energy and with too little; the
  cook and the craftsman light a campfire with it on a map; an attack breaks the lighting off; a lantern goes
  out and the chronicle says so; the cook lights at the camp and the lantern's tile has 60 minutes less; the
  report of an absence says „brak energii natury” for a mage that lacked it; a page loaded again keeps the lanterns; the
  mage's camp program passes the rule over. The requirements of that walk are To do, items 5 to 8 and 10,
  named in Read.
  The walk of Slice 7 left these unchecked, and this walk takes them: the cook in clothing with its cap in place
  of the scarf, the cook's figure on the scene of a map run, and in the phone layout the sign „Ktoś tu jest”
  before the meeting and the band of the meeting.
  Slice 10 left `tests/view/action-coverage.test.mjs` failing, since the new action has no movement in the scene
  until this slice; it passes after it.
  The review of Slice 10 found `lanternCampfire` missing from `USES_BACKPACK` of `view/scene-gathering.ts`, so
  the scene can show a false miss of gathering: this slice adds it, with a test.
  Slice 22 moved the sentence of the cook on the screen Postać after its browser walk: this walk sees it once more.
- **Change:** `src/browser/sim/data/movements-doings.ts` · `src/browser/sim/data/things-doings.ts` · `src/browser/sim/data/held-things.ts` · `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/doing-movements.test.mjs` · `tests/view/lantern-scene.test.mjs` · `tests/view/action-coverage.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:31-40` To do, items 5 to 8 · `docs/task-cycles/kucharz/task.md:42-42` To do, item 10 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md:242-356` A movement and its play, A thing in a hand and The weapon hand of a movement · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game and Operate the game · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `foundations/decisions.md:14577-14594` D-711 · `tests/view/held-things.test.mjs`
- **Model:** same — the walk covers the whole path of the lantern on the map and at the camp
- **Risk:** none
- **Checks:** `npm test -- tests/view/lantern-scene.test.mjs` (written first) · `npm test -- tests/view/held-things.test.mjs` · `npm test -- tests/view/doing-movements.test.mjs` · `npm test -- tests/view/weapon-hand.test.mjs` · `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 3, 22

### Slice 24 — the view tests that list items and icons hold the lantern

- **Goal:** The tests of the view that list the icons, the gear or the judged programs hold the item
  `lantern`, its icon `lantern-flame` and the action `lanternCampfire` (Slices 9 and 10). Run each file
  before editing; a passing file stays unchanged.
- **Change:** `tests/view/icons.test.mjs` · `tests/view/judging-cache.test.mjs` · `tests/view/action-suggestion.test.mjs` · `tests/view/gear-editor.test.mjs` · `tests/view/gear-rule-panel.test.mjs` · `tests/view/repair-pick.test.mjs` · `tests/view/rule-picks.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:30-30` To do, item 4 · `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/data/icon-credits.ts` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 23

### Slice 25 — the view tests of the editor and the scene hold the lighting

- **Goal:** The tests of the program editor, of the scene's pictures and of the drawings page hold
  `lanternCampfire`, the thing in the hand and its drawing (Slices 10 and 23). Run each file before editing; a
  passing file stays unchanged; another test of `tests/view/` that fails for a cause of this task is mended
  here and named in the report.
  Slice 5 excluded `held-lantern.png` by name from the list of held pictures of `scene-pictures.test.mjs`, since
  no thing held it then; once Slice 23 made the thing, this slice takes that exclusion and its comment out.
  Slice 10 left `tests/view/rule-pick-view.test.mjs` failing: its list of the cells of „Ogień” lacks the new action.
- **Change:** `tests/view/program-editor.test.mjs` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-pictures.test.mjs` · `tests/view/drawings-list.test.mjs` · `tests/view/rule-pick-view.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:35-35` To do, item 6 · `docs/task-cycles/kucharz/task.md:42-42` To do, item 10 · `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- <file>` for each file of the Change · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 24

### Slice 26 — the balance instrument gives its old results

- **Goal:** The third archetype and the lantern change no result the instrument gave before. The tests that
  list the archetypes or the things only one archetype makes hold the cook and the lantern: the lantern is no thing a
  program of the craftsman asks the stock for, a map without a program of the cook is not measured with one,
  and the measured archetypes stay the mage and the craftsman. The code of the instrument changes only where a
  comparison shows a difference, and then in `craftwork.mjs` or `extraction-stock.mjs` alone. Proof, on a
  checkout of the base and on the finished change: `sweep` of every reference program on the seeds 1-500
  gives identical files; `progression` for `forestDeep,slope` with `--tuning-seeds 1-100` gives the same
  figures for each archetype it measured before. A difference is returned with its cause, not tuned away. The instrument learns to measure with the cook in another task.
- **Change:** `balance/craftwork.mjs` · `balance/extraction-stock.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/extraction-stock.test.mjs` · `tests/balance/craftsman-start.test.mjs`
- **Read:** `docs/task-cycles/kucharz/task.md:44-44` To do, item 12 · `docs/task-cycles/kucharz/task.md:46-50` Acceptance criteria · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/decisions.md:6693-6714` D-438 · `foundations/decisions.md:14826-14847` D-477 · `foundations/decisions.md:14924-14939` D-982 · `balance/engine.mjs` · `.claude/skills/loop2-balance/SKILL.md:595-645` The short check of a new or changed map · `.claude/skills/loop2-balance/SKILL.md:722-773` A rebuild of the simulation
- **Model:** same — a difference must be traced to its cause and not covered
- **Risk:** none
- **Checks:** `npm test -- tests/balance/craftwork.test.mjs` · `npm test -- tests/balance/extraction-stock.test.mjs` · `npm test -- tests/balance/craftsman-start.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/balance/measured-archetype.test.mjs` · `npm test -- tests/balance/progression-archetype.test.mjs` · the two sides of `sweep` compared with `cmp` and of `progression` by their figures
- **Depends on:** Slice 25

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1, the archetype | Slice 4 |
| To do 2, the meeting and its sign | Slice 7 |
| To do 3, the drawings of the figure | Slices 3, 4, 5, 6; Foundation entries, row 15 and Foundation entries, row 18 |
| To do 4, icons, authors and the name | Slices 4, 9, 24; Foundation entries, rows 16-17 |
| To do 5, making the lantern on a map and at the camp | Slices 9, 13, 21; Foundation entries, rows 2 and 4 |
| To do 5, the piece, its words and its going out | Slices 9, 11, 20; Foundation entries, rows 4, 9-11 and 14 |
| To do 6, lighting on a map | Slices 8, 10; Foundation entries, rows 1, 7, 8, 12 and 13 |
| To do 7, lighting at the camp, the closed list and the rule passed over | Slices 8, 12, 21; Foundation entries, rows 1, 4, 5 and 6 |
| To do 8, what is revealed | Slices 9, 10, 18; Foundation entries, row 3 |
| To do 9, the sentence for the player | Slice 22 |
| To do 10, the movement and the thing in the hand | Slices 3, 23 |
| To do 11, the saved game | Slices 15, 16, 17 |
| To do 11, the kind „Narzędzia” | met by nothing to do: „wybór rzeczy w regule” is not in the game at the base (*Choices*) |
| To do 12, the balance instrument | Slice 26 |
| Acceptance 1, the same result from the same seed without a lantern | Slices 11, 26 |
| Acceptance 2, „robi to kucharz” for the mage, open to the craftsman | Slices 8, 10, 21 |
| Acceptance 3, an old save meets the cook | Slices 7, 15 |
| Settlements to record, row 1 | Foundation entries, row 1; Slices 8, 10 |
| Settlements to record, row 2 | Foundation entries, row 2; Slice 9 |
| Settlements to record, row 3 | Foundation entries, row 3; Slices 9, 10 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The equipping part leaves `program.ts` before anything is added (796 of 800 code lines, about 15 to add) | Moving the prices of actions, which more than ten files and tests import | A second move later |
| The quotations in the tests follow the entries in two slices of their own before any code | Each slice mending the quotations of its own tests, which leaves the foundation check failing in between | None beyond two small slices |
| Taking the cook's drawings and wiring them are two slices | One slice, which passes the limit of ten files | None beyond a commit more |
| The condition on the archetype is a mark in the action's data, judged in the one computation of the repertoire | A skill of its own for the lighting, refused by the task; a check in each view and in the camp apart | A caller left out lets the mage light with the lantern |
| Nature energy is an optional number of a recipe, read by the one price of an action | A price at the action „Wytwórz” for one target | A change of the data's shape |
| The lantern has a property of its own with minutes, and is no tool | A tool with uses, whose code takes a use at the end of a lighting | Rework of the kinds of piece |
| Its going out is an event of its own | The event of a broken piece, whose words are „pękło” | One event more in the run |
| „Latarenka zgasła” stands in the kind „Świat”, as „Ognisko wygasło” | The kind of actions, where a break stands | One word in the view and one sentence of the decision |
| A lack of nature energy at a making is a stop of the camp of its own kind, `energy`, told as „brak energii natury”, after the fire and before what is left in the chest | The kind of the fire with its mark of lacking energy, whose words say „ognisko zgasło” beside a burning fire | A new kind in the saved game; the version rises in this change anyway |
| A lack of the lantern at the camp is the stop of the fire, as that of the flint | A stop that names the missing lantern | The words of one stop |
| The sentence „Kucharz jeszcze nie gotuje…” is an optional field of the archetype's data, and no decision records it, since it leaves with the next task | The sentence in two views, which would name the archetype | One field to take out |
| The item and its use come before the raise of the save version, and tests that list items stay failing until their slices | A raise of the version in each slice that changes the shape | Slices 9 to 14 are checked by their own tests alone |
| The identifiers `cook`, `lantern`, `lanternCampfire` | Other names | Costly only after a release, then an entry of former names |
| Slices that change tests of the view alone, an icon file or one word of a view read `coding.md` and `testing.md`, and the whole styleguide only where a screen changes | The styleguide of 144 000 characters in each of them, which passes the limit of reading | An icon or a word that breaks a rule of look is found only by the review of the whole change |
| The lantern gets no kind „Narzędzia” | Building the kinds of items here | One field of its data in the task that brings the choice of things in a rule |
| Slice 26 compares `progression` on two maps with an archetype measured | The full measurement, which the rules leave to the end of the project | A change on another map shows only there |
