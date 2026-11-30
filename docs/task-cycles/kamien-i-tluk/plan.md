# Plan — Kamień i tłuk — Zbocze z kamieniem w plecaku, sznur, tłuk, zużycie broni, naprawa sznurem i jar jako ściana

- Task: `.runs/task-cycles/kamien-i-tluk/task-frozen.md`
- Spec: none
- Base: 71cb1f1c

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-136 — How is a map solved, and what opens the next one? (its text, *Rationale* and *Rejected* as the definition gives them) | decision, projected entry written whole | Decisions in play, „Zadanie zapisuje”; To do 1 and 18 | Slices 17, 20 |
| D-145 — the wear of the stick and the club, the counter the character holds for each kind of weapon, its break, what zeroes it, and the repair „Napraw — {rzecz}” of the branch „Naprawa” | decision, change | rows 1 and 2 | Slices 12, 13, 14, 15 |
| D-144 — „Uderz — {rzecz}” with the weapons of the data as targets, the named weapon from the main hand, refused with another weapon in it, damage from the weapon's data (stick 6, club 12) | decision, change | row 6; Decisions in play, D-144 | Slice 4 |
| D-150 — „Uderz — {rzecz}” with every target grows „Walka bronią jednoręczną” | decision, change | row 7 | Slice 4 |
| D-379 — the tenth skill with its thresholds and three branches, the branches' targets from the data, and „Mocniejszy cios” for every weapon | decision, change | rows 3, 4 and 8 | Slices 4, 11, 15 |
| D-380 — the strike's reason „w ręku: {rzecz}” and the reasons of „Napraw — {rzecz}” in their order | decision, change | row 23; row 6 (the strike's reason) | Slices 4, 15 |
| D-290 — „Uderz” in „Żywność i walka”, „Napraw” after „Wytwórz” in „Wytwarzanie” | decision, change | row 14 | Slices 4, 15, 26 |
| D-363 — the price of „Napraw”, one rope, read at the target | decision, change | Decisions in play, D-363 (Q2) | Slices 15, 26 |
| D-121 — the first gathered fibre reveals the rope, the first gathered stone the club, the first attack of the fox the fox, and „Napraw” comes with its tree | decision, change | row 13 | Slices 3, 15, 18 |
| D-133 — the third requirement of the bar, „{Przedmiot} w plecaku {n}/{wymagane}” | decision, change | row 11 | Slice 17 |
| D-327 — the row „{n} × {przedmiot} w plecaku” of „Żąda” with its sentence under it | decision, change | row 12 | Slice 21 |
| D-456 — the club fits the main hand, the stone and the rope fit no slot; „Uderz — {rzecz}” takes its weapon from the main hand alone | decision, change | row 15 | Slices 3, 4 |
| D-340 — „{Przedmiot} pękł” at the strike's minute, and the refill „Bierze {przedmiot} z plecaka do ręki” | decision, change | row 16 | Slices 23, 24 |
| D-466 — the example of the maps of Las ends with Las — jar; Zbocze, of the region „Zbocze”, stands between Las — głębiej IV and Las — matecznik | decision, change | Decisions in play, D-466 (S3, Q8) | Slice 20 |
| D-401 — the reader translates a kind of action a change rewrote before the editor's check | decision, change | row 22 | Slices 5, 16 |
| D-443 — its *Verification* only: a program with the former „Uderz — patyk” read as „Uderz — Patyk” | decision, change | Decisions in play, D-443 (Q4, Q11) | Slice 5 |
| D-271 — written only where the fox's pictures come from a pack D-271 does not name; the foundation step reads the page of the pack that holds the fox first, and where it is „[LPC] bears, deer, lions and more” it instead extends the fact `lpc-bears-deer-lions-licence` with the fox, where the page shows it | decision, change, conditional | Decisions in play, D-271; To do 11 | Slices 18, 19 |
| For a fox from a pack D-271 does not name: the fact of that pack's licence, the invariant `sprite-credits` resting on it, and a row of „External context” in the part map | environment fact, invariant, part map — conditional, the cycle's | To do 11; `.claude/skills/loop2-scene-art/SKILL.md`, step 5 | Slices 18, 19 |
| Where the player reads the wear of the weapon in the main hand (place and words: see Slice 25 and *Choices*) | decision | row 9 | Slice 25 |
| The comparison of a wall by the balance instrument: both rows with the stock of `stockFor` over the candidates of the check widened by the maps a map of the wall's chain opens, the measured map and an unsolvable map left out | decision | row 10 | Slices 27, 28 |
| The tree's pairs, its place among the mage's predispositions and at the end of the list of trees | data or code, written by code | row 5 | Slice 11 writes it |
| The region „Zbocze” of Zbocze | data or code, written by code | row 17 | Slice 20 writes it |
| `game-icons-rock-title`, `game-icons-rope-coil-title`, `game-icons-wood-club-title`, `game-icons-fox-head-title`, `game-icons-auto-repair-title` | environment facts, the cycle's | D-27 and the invariant `icon-credits`, which rests on one such fact per icon; To do 4, 8, 11 | Slice 2 |
| `icon-credits` — its *Rests on* gains the five facts above | invariant, the cycle's | the invariant `icon-credits` | Slice 2 |

D-448, D-449, D-438 and the glossary entry `wall` are realized, not changed: their sentences already hold the map with a new rule in its solving condition and the wall that refuses nothing (task 3 wrote them). D-439 is not changed; see *Choices* on the judging and the counters.

The foundation step brings every `decision:` line of a test that quotes a sentence it changes in line with the entry as it writes it; a slice that later changes such a test keeps that line as it stands, or fits it to the entry where the slice changes what the test holds.

## Slices

### Slice 1 — The scene stops naming the strike's kind

- **Goal:** `src/browser/view/scene-picture.ts` no longer names the action kind `strikeWithStick`: in its switch over the kind of the current action, the case that names it, and any other case whose result is the very result of the `default` branch, goes, so the strike falls to `default` with the same result as now. Behaviour does not change. Purpose: Slice 4 renames the strike's kind in the simulation, and the build type-checks the browser's files before any test runs, so a later rename must change no file of `browser-view`.
- **Change:** `src/browser/view/scene-picture.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view/scene-picture.ts` · `npx prettier --check src/browser/view/scene-picture.ts`
- **Depends on:** none

### Slice 2 — Five icons from game-icons.net with their credits

- **Goal:** `assets/icons/rock.svg`, `rope-coil.svg`, `wood-club.svg`, `fox-head.svg` and `auto-repair.svg` are copied from github.com/game-icons/icons at the commit `ICON_SOURCE_COMMIT` of `src/browser/view/credits.ts` and changed as the files copied before were (no background, the shape in the one light colour the test of the icon files gives), each with its row in `ICON_CREDITS` (author as the source's licence file names the folder's contributor, page on game-icons.net); the tables of titles in `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs` hold each new title as the environment facts the foundation step wrote give it. Each file passes the untrusted-input rule of `icon-file-content`. No data names the icons yet, so the case of `tests/invariants/test_icon_credits.py` that the section credits each icon file stays failing for the five files until the data name them: Slices 3, 15 and 18 name them, and Slice 18 holds the test in its *Checks*. This needs network access to the source repository.
- **Change:** `assets/icons/rock.svg` · `assets/icons/rope-coil.svg` · `assets/icons/wood-club.svg` · `assets/icons/fox-head.svg` · `assets/icons/auto-repair.svg` · `src/browser/view/credits.ts` · `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:4978-5031` D-27 · `foundations/invariants.md:319-341` icon-file-content, icon-credits ·
  Foundation entries: the five game-icons title facts, icon-credits ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:32-32` To do 4 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` To do 8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:39-39` To do 11 ·
  `tests/view/icons.test.mjs:120-186` the changes and the titles
- **Model:** same — icons from outside with credit tables at a trust boundary (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm run typecheck` · `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` · `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries: the five icon facts and `icon-credits`

### Slice 3 — Stone, rope and club in the game's data

- **Goal:** the resource stone (`kamień`, its plural forms, icon `rock`) stands in `src/browser/sim/data/resources.ts` after fibre; the items stone (its words from the resource row, revealed as every resource is, by a revealed tile that holds it), rope (made by „Wytwórz” from 3 fibre in 10 game minutes, revealed by the first gathered fibre, fitting no slot) and club (made from 1 stone, 1 stick and 1 rope in 15 game minutes, revealed by the first gathered stone, fitting the main hand) stand in `src/browser/sim/data/items.ts`, and the comment that fibre has no use goes. No map lays stone yet (Slice 20). The failing tests are written first: the rows of D-121 (row 13: fibre → rope, stone → club, stone by its tile), the two recipes made by „Wytwórz” with their pieces used and minutes, and the places of D-456 (row 15). Left failing: `tests/sim/saved-game.test.mjs` (the backpack of its document of the current version lacks the new items) until Slice 16, and `tests/view/icons.test.mjs` (the list of the items' icons) until Slice 19.
- **Change:** `src/browser/sim/data/resources.ts` · `src/browser/sim/data/items.ts` · `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/craft-and-tend.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7789-7843` D-121 · `foundations/decisions.md:12935-12948` D-456 · `foundations/decisions.md:319-343` D-18 · `foundations/decisions.md:8484-8503` D-443 · `foundations/decisions.md:5714-5758` D-24 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:32-32` To do 4 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:124-129` Q8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:130-131` Q9 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:266-268` Settlements to record, rows 13–15
- **Model:** same — recipes, reveals and places of items that every later slice stands on (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm run typecheck` · `npx eslint src/browser/sim/data/resources.ts src/browser/sim/data/items.ts tests/sim/data.test.mjs tests/sim/discovery.test.mjs tests/sim/craft-and-tend.test.mjs` · `npx prettier --check` on the same files
- **Depends on:** Slice 2 · Foundation entries D-121, D-456

### Slice 4 — „Uderz — {rzecz}”: the strike as a verb with the weapons as targets

- **Goal:** the action kind `strikeWithStick` is rewritten as `strike`, labelled „Uderz”, a verb whose targets are the items whose data row carries a new target property, the weapon (`TargetProperty` gains it), with its damage: the stick 6, the club 12. The strike takes the named weapon from the main hand; an empty hand takes a piece of the named weapon from the backpack in the same turn (D-457); with another weapon in the main hand it is not carried out and its reason is „w ręku: {rzecz}”; with the named weapon neither in the hand nor in the backpack, „brakuje 1 × {rzecz}” (D-380). Its damage is the target's damage with the bought ranks of „Mocniejszy cios”, which now raise every weapon; „Walka bronią jednoręczną” grows by the strike with every target; the program check accepts the strike only with a weapon of the data as its target; `actionPrice` gives the strike no price. In `src/browser/sim/saved-game.ts` only the key of the closed list of combat verbs changes (the version stays: Slice 16). The constant `strike` of `tests/sim/reference-programs.mjs` names the stick as its target, so every reference program fights as before. The failing cases come first in `tests/sim/combat.test.mjs`: the club's 12 and the stick's 6, each with „Mocniejszy cios”; the refused strike with another weapon in the hand and its reason; the refill of the named weapon into an empty hand. Left failing, each until the slice named: `tests/sim/previous-programs.test.mjs`, `tests/invariants/test_program_closed_lists.py`, `tests/sim/actions.test.mjs` — Slice 5; `tests/sim/data.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/rule-signs.test.mjs` — Slice 6; `tests/sim/pressure.test.mjs`, `tests/sim/run-record.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/gear-condition.test.mjs`, `tests/sim/campfire.test.mjs` — Slice 7; `tests/view/program-editor.test.mjs`, `tests/view/body-blow.test.mjs`, `tests/view/gear-editor.test.mjs` — Slice 8; `tests/view/rule-editor.test.mjs`, `tests/view/tabs-area.test.mjs` — Slice 9; `tests/view/scene-picture.test.mjs` — Slice 10; `tests/sim/gear-combat-wear.test.mjs` — Slice 13; `tests/view/combat-line.test.mjs`, `tests/view/gear-words.test.mjs` — Slice 23; `tests/view/chronicle.test.mjs` — Slice 24; `tests/sim/saved-game.test.mjs` — Slice 16 (already failing); `tests/view/icons.test.mjs` — Slice 19 (already failing). Added in the plan review: the `decision:` line at `tests/sim/combat.test.mjs:46` quotes D-145's former sentence („A stick stays in the main hand after a strike, with its condition unchanged.”), which the foundation step rewrote (foundation step report: `foundation_check.py` lists it); this slice's change of that file drops that line or fits it to D-145 as written now, the strike already being cited by D-144 there.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/combat.test.mjs` · `tests/sim/reference-programs.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7087-7121` D-144 · `foundations/decisions.md:7213-7228` D-150 · `foundations/decisions.md:7648-7678` D-379 · `foundations/decisions.md:8465-8482` D-380 · `foundations/decisions.md:8484-8503` D-443 · `foundations/decisions.md:12935-12948` D-456 · `foundations/decisions.md:12950-12961` D-457 · `foundations/decisions.md:10110-10137` D-290 ·
  `foundations/invariants.md:364-373` program-closed-lists ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:90-95` Q4 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:259-261` Settlements to record, rows 6–8 ·
  `src/browser/sim/action-targets.ts` · `src/browser/sim/saved-game.ts:328-346` the closed list of combat verbs
- **Model:** same — a rule of the simulation that reaches its data, its program check, combat and the saved game's closed list.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/combat.test.mjs` (its new cases written first) · `npm test -- tests/balance/agreement.test.mjs` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 1 · Slice 3 · Foundation entries D-144, D-150, D-379, D-380, D-290, D-456

### Slice 5 — The previous save's „Uderz — patyk” read as „Uderz — Patyk”

- **Goal:** `src/browser/sim/previous-programs.ts` holds a table of the kinds of action that a change of the game rewrote, with one row today: in a document of a version up to 12, the last that wrote it, an action of the kind `strikeWithStick` reads as the strike with the stick as its target. The reader applies the table to its own copy of an item's program, at each rule's action, before the program editor's check, which still alone accepts the program; the rest of the program is left as it is; reading the program for the table throws for no value a document can hold, changes nothing of the document and shares nothing with it, as the rest of the reader does. Cases first, marked `invariant: previous-save-programs-reader` where they hold a refusal: a program of version 9 to 12 with the former strike appended with the strike with target stick and otherwise its exact content (the case that expects `{ kind: "strikeWithStick" }` changes to that, To do 17); a hostile value at the place of a rule or an action of such a program throws nothing; a program of a version up to 12 holding an action the table does not name is still skipped. The test of `program-closed-lists` and `tests/sim/actions.test.mjs` name the new kind, and `.claude/skills/loop2-play/SKILL.md` writes the strike as the game writes it now. The case of a document of the version after 12 is added by Slice 16, which raises the version.
- **Change:** `src/browser/sim/previous-programs.ts` · `tests/sim/previous-programs.test.mjs` · `tests/invariants/test_program_closed_lists.py` · `tests/sim/actions.test.mjs` · `.claude/skills/loop2-play/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:140-158` agent-workflow ·
  `foundations/decisions.md:4320-4335` D-401 · `foundations/decisions.md:8484-8503` D-443 · `foundations/decisions.md:3918-3969` D-206 · `foundations/decisions.md:688-731` D-213 ·
  `foundations/invariants.md:1378-1386` previous-save-programs-reader · `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:364-373` program-closed-lists ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:45-45` To do 17 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:147-151` Q11 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:223-224` Decisions in play, D-401 and D-443 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:271-271` Settlements to record, row 22 ·
  `src/browser/sim/programs.ts:181-330` checkAction and checkProgram
- **Model:** same — a reader at a trust boundary that must throw for no value a document can hold.
- **Risk:** trust boundary — `src/browser/sim/previous-programs.ts`
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` (its new cases written first) · `npm test -- tests/invariants/test_program_closed_lists.py` · `npm test -- tests/sim/actions.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` files · `npm test -- tests/quality/test_quality_invariants.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries D-401, D-443

### Slice 6 — The simulation's tests name the strike by its kind and target (part 1)

- **Goal:** the five tests name the strike as the action with the stick as its target wherever they named `strikeWithStick`, and „Uderz — Patyk” or „Uderz” wherever they named „Uderz — patyk”, as the rewritten D-144, D-150 and D-379 give them; nothing else they check changes, and each passes. Added in the plan review: the `decision:` lines at `tests/sim/encounters.test.mjs:373` and `tests/sim/gear-combat.test.mjs:63`, `:80`, `:219` quote D-145's former sentence („A stick stays in the main hand after a strike, with its condition unchanged.”), rewritten by the foundation step; this slice drops each line or fits it to D-145 as written now (most of these tests already cite D-144 for the strike). After Slices 4 and 6 the check `foundation_check.py` lists only the line of Slice 13. Added by the orchestrator after Slice 3: `foundation_check.py` also lists `tests/sim/data.test.mjs:469` and `:1160`, whose `decision:` lines quote a sentence of D-121 that the foundation step wrote differently (Slice 3's cases cite it); this slice fits them to D-121 as written now, so that with Slices 4 and 6 the only error left is the line of Slice 13.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/encounters.test.mjs` · `tests/sim/gear-combat.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/rule-signs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7087-7121` D-144 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5 ·
  `tests/sim/data.test.mjs:520-630` · `tests/sim/data.test.mjs:690-710` · `tests/sim/data.test.mjs:940-1000` · `tests/sim/data.test.mjs:1055-1100` · `tests/sim/data.test.mjs:1210-1220`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `npm test -- tests/sim/gear-combat.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npx eslint` and `npx prettier --check` on the five files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 5

### Slice 7 — The simulation's tests name the strike by its kind and target (part 2)

- **Goal:** as Slice 6, for the five other tests of the simulation that named the former strike; each passes.
- **Change:** `tests/sim/pressure.test.mjs` · `tests/sim/run-record.test.mjs` · `tests/sim/gear-wear.test.mjs` · `tests/sim/gear-condition.test.mjs` · `tests/sim/campfire.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7087-7121` D-144 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/run-record.test.mjs` · `npm test -- tests/sim/gear-wear.test.mjs` · `npm test -- tests/sim/gear-condition.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npx eslint` and `npx prettier --check` on the five files
- **Depends on:** Slice 6

### Slice 8 — The view's tests name the strike as the game names it now (part 1)

- **Goal:** the three tests of the view name the strike as the action with the stick as its target and its row as „Uderz — Patyk” (the cell of the pick: „Uderz”), as the rewritten D-144 and D-290 give them; nothing else they check changes, and each passes. Added in the plan review (Slice 3's report): `tests/view/program-editor.test.mjs` and `tests/view/gear-editor.test.mjs` also fail since Slice 3 because the pick lists now hold the rope and the club (and the resource forms the stone); this slice makes them pass again with the strike's pick as Slices 3 and 4 left it. A test that fails for the repair's pick (Slice 15) goes into the report of that slice.
- **Change:** `tests/view/program-editor.test.mjs` · `tests/view/body-blow.test.mjs` · `tests/view/gear-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:10110-10137` D-290 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5 ·
  `tests/view/program-editor.test.mjs:815-835` · `tests/view/program-editor.test.mjs:1085-1115` · `tests/view/program-editor.test.mjs:1755-1815`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/body-blow.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npx eslint` and `npx prettier --check` on the three files · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs`
- **Depends on:** Slice 7

### Slice 9 — The view's tests name the strike as the game names it now (part 2)

- **Goal:** as Slice 8, for `tests/view/rule-editor.test.mjs` and `tests/view/tabs-area.test.mjs`; each passes. Added in the plan review (Slice 3's report): `tests/view/item-verb-panel.test.mjs` and `tests/view/gear-rule-panel.test.mjs` also fail since Slice 3 (the pick lists now hold the rope and the club); this slice makes them pass again.
- **Change:** `tests/view/rule-editor.test.mjs` · `tests/view/tabs-area.test.mjs` · `tests/view/item-verb-panel.test.mjs` · `tests/view/gear-rule-panel.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:10110-10137` D-290 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5 ·
  `tests/view/rule-editor.test.mjs:1720-1795`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` · `npx eslint` and `npx prettier --check` on the two files · `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/view/gear-rule-panel.test.mjs`
- **Depends on:** Slice 8

### Slice 10 — The scene's test names the strike by its kind

- **Goal:** `tests/view/scene-picture.test.mjs` names the strike's new kind among the combat kinds where it named `strikeWithStick`; nothing else it checks changes, and it passes. Added in the plan review (the report of Slice 1, answered as O-6): the test's assertions of the goals that stay (`STAYS`) also hold the strike, the kick and the dodge, which the default branch now answers and nothing pinned after Slice 1.
- **Change:** `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs` · `npx eslint tests/view/scene-picture.test.mjs` · `npx prettier --check tests/view/scene-picture.test.mjs`
- **Depends on:** Slice 9

### Slice 11 — The tree „Wytwarzanie prostych narzędzi” with its two numeric branches

- **Goal:** `src/browser/sim/data/skills.ts` holds the tenth skill, „Wytwarzanie prostych narzędzi”, last in the list, grown by „Wytwórz — Sznur” and „Wytwórz — Tłuk” (the pair of „Napraw — Tłuk” joins in Slice 15), with a level and a point at 5, 15 and 35 practice, and its branches „Mocne wiązanie” (5 more blows of the limit of each weapon whose item row carries the mark of binding, for each rank; prices 1 · 1 · 2) and „Sprawne ręce” (2 game minutes less of the making of each item whose pair of „Wytwórz” the tree grows, for each rank; prices 1 · 2), each with its words and its numeric preview in the data, as the other branches have; the club's row carries the mark of binding (`src/browser/sim/data/items.ts`); the tree stands last among the elemental mage's predispositions (`src/browser/sim/data/archetypes.ts`) — row 5, written here. In `src/browser/sim/skills.ts` the two new kinds of effect take their targets from the data, never from an item's name: the shortening of „Wytwórz” by the pairs the tree grows (with the floor of one minute of D-374, as the other shortenings), and the bonus of blows for an item with the mark of binding, given by a function that Slice 12 reads for a weapon's limit. Cases first: the thresholds and prices; „Sprawne ręce” shortening the rope and the club and not the bandage; the bonus of blows for the club and none for the stick; the tree entering the Understanding with its first pair, „Wytwórz” and the rope known (D-195). Left failing: none beyond those Slice 4 named. Added in the plan review (Slice 3's report): `tests/sim/action-targets.test.mjs` and `tests/sim/repertoire.test.mjs` fail since Slice 3 because „Wytwórz” is open to every character while no skill grows the rope and the club recipes; this slice, which makes the tree grow them, makes both pass again and holds them in its *Checks*. Added in the plan review (Slice 4's report, concern 2): the branch „Mocniejszy cios” still carries the words „Większe obrażenia patykiem” in `src/browser/sim/data/skills.ts`, although it now raises every weapon (D-379 as rewritten); its words in the data and in its preview say the weapon and not the stick (the preview's numbers stay as the data give them), and `tests/view/character-skills.test.mjs`, which expects the words, follows.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/skills.ts` · `tests/sim/skills.test.mjs` · `tests/sim/tree-entry.test.mjs` · `tests/sim/action-targets.test.mjs` · `tests/sim/repertoire.test.mjs` · `tests/view/character-skills.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7648-7678` D-379 · `foundations/decisions.md:7758-7787` D-120 · `foundations/decisions.md:7410-7431` D-193 · `foundations/decisions.md:7452-7471` D-195 · `foundations/decisions.md:7473-7495` D-196 ·
  `foundations/glossary.md:5-10` character skill ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:37-37` To do 9 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:83-89` Q3 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:256-258` Settlements to record, rows 3–5
- **Model:** same — two new kinds of a branch's effect whose targets come from the data.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/skills.test.mjs` (its new cases written first) · `npm test -- tests/sim/tree-entry.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed files · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/view/character-skills.test.mjs`
- **Depends on:** Slice 6 · Foundation entries D-379

### Slice 12 — The counters of blows in the game state, read and written by the saved game

- **Goal:** the state that rows 1 and 16 need stands, with no rule moving it yet: the character (`Character`) and the character of a map run (`RunCharacter`) each hold the blows lost by each kind of weapon — one count for every item with the weapon property, every such item present, 0 at a character's creation; a turn of the character in combat (`CombatCharacterAction`) holds whether its strike broke its weapon (false until Slice 13), and an encounter's result (`CombatResult`) the counts as its turns left them. The weapons' data give their limits: the stick 8 blows, the club 20 (`src/browser/sim/data/items.ts`). A new module `src/browser/sim/wear.ts` holds the counts of a new character and the limit of a weapon for a character, its blows with the bonus of Slice 11. A map run starts with the character's counts (`newMapRun` takes them, a new character's where none are given), `startRun` in `game.ts` gives them, and the run's character takes the result's counts when the turns resolve. `saved-game.ts` writes them and reads them strictly: exactly the weapon items, each a safe integer from 0 up to one less than that weapon's limit for the character's ranks, the turn's mark a boolean; a document that departs is `shape`; the version stays (Slice 16). The new test file joins the list of `stryker.config.json`. Cases first, in the new file: a new character's counts 0 for the stick and the club; a sent map run's character holding the character's counts; the limit of the club growing with „Mocne wiązanie” and that of the stick not. Tests read the limits from the items' data and never write 8 or 20, since Slice 28 may change them.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/game.ts` · `src/browser/sim/run.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/weapon-wear.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:91-126` build-tools ·
  `foundations/decisions.md:7123-7142` D-145 · `foundations/decisions.md:12881-12894` D-452 · `foundations/decisions.md:8899-8921` D-183 · `foundations/decisions.md:6501-6536` D-190 · `foundations/decisions.md:3918-3969` D-206 · `foundations/decisions.md:688-731` D-213 · `foundations/decisions.md:854-871` D-425 ·
  `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:226-234` simulation-inputs ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:34-34` To do 6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:70-75` Q1 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:152-156` Q12 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:254-254` Settlements to record, row 1
- **Model:** strongest — new state carried by the character, the map run and combat, and read strictly at a trust boundary.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/weapon-wear.test.mjs` (written first) · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries D-145

### Slice 13 — Each strike wears its weapon, and a weapon breaks at its limit

- **Goal:** in an encounter each strike adds one to the count of the struck weapon's kind; the strike that reaches the weapon's limit breaks the piece, which leaves the main hand empty, sets that kind's count to 0 and marks the turn; the next strike with an empty hand takes a piece of the named weapon from the backpack (D-457) and wears on from that kind's count, so a piece put on goes on from where the last piece of its kind ended. „Załóż” in a turn and taking a piece off leave the counts. In a turn the refill comes before the strike and the break after it. The stick no longer stays unchanged (D-145 as rewritten), so `tests/sim/gear-combat-wear.test.mjs` follows it and names the strike's new kind. The rule stands in `src/browser/sim/wear.ts` and `combat.ts` calls it. Cases first in `tests/sim/weapon-wear.test.mjs`: the count rising by one at each strike and not at a kick, a dodge or „Ucisk”; the break at the limit read from the data, the empty hand and the count at 0; the next strike's refill going on from the kind's count; „Załóż — Tłuk” over a worn stick keeping both counts. A test outside this slice's *Change* that fails because a weapon now breaks goes into the report, with the fight that breaks it, for the orchestrator to give it an owner. Added in the plan review: the `decision:` line at `tests/sim/gear-combat-wear.test.mjs:154` quotes D-145's former sentence („A stick stays in the main hand after a strike, with its condition unchanged.”), rewritten by the foundation step; this slice fits it to D-145 as written now (the wear of the stick is the rule of that file). With it `python -B .the-way/elements/common/foundation_check.py` exits 0. Added in the plan review (Slice 12's report): the load of `saved-game.ts` (Slice 12) refuses a turn marked as having broken its weapon unless that turn is a strike, so the mark is set on strike turns alone; the typed `blowLimit` of `wear.ts` takes a weapon (`WeaponId`) rather than any item (Slice 12's review, Minor 1, which this slice may take since it is the first caller).
- **Change:** `src/browser/sim/wear.ts` · `src/browser/sim/combat.ts` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/gear-combat-wear.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7123-7142` D-145 · `foundations/decisions.md:7087-7121` D-144 · `foundations/decisions.md:12950-12961` D-457 · `foundations/decisions.md:7144-7160` D-146 · `foundations/decisions.md:7162-7194` D-147 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:34-34` To do 6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:70-75` Q1 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:254-254` Settlements to record, row 1 ·
  `src/browser/sim/types.ts:140-200` the types of combat · `src/browser/sim/program.ts:506-581` the piece of a combat action
- **Model:** strongest — a rule of combat with an order inside a turn and counts per kind of weapon.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/weapon-wear.test.mjs` (its new cases written first) · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `npm test -- tests/sim/gear-combat.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 12

### Slice 14 — The counters across map runs: kept, merged, and set to 0 by a death that takes the gear

- **Goal:** `teamAtRunEnd` in `src/browser/sim/gear.ts` gives the character the counts its map run left — at a completion, at a death that leaves the gear, after „Restart” and „Zakończ” (`teamAtRunStop`), and at the merge of an earning loop's map run (D-460), whichever piece then stands in the slot — and sets every count to 0 where the death takes the gear (D-190), a character with no practice included; `game.ts` gives it the run's counts at each call. `loop.ts` starts each map run of an earning loop from the character's counts and takes them back at its end, in the open game and in a catch-up. `judging.ts` starts each of the twelve runs with the character's counts as they stand and changes none (see *Choices*). `startOf` of `balance/engine.mjs` gives the run the character's counts, so the instrument plays as the game does (`instrument-game-agreement`). The new test file joins `stryker.config.json`. Cases first, in the new file: the counts kept from one manual map run to the next and through „Restart” and „Zakończ”; carried through the map runs of an earning loop and its catch-up; set to 0 for every kind by a death that takes the gear and left by one that does not; a judging starting from the counts and leaving them. Keep `game.ts` under the threshold of D-425 (it stands at 760 of 800 lines): new code goes to `gear.ts` or `wear.ts`. A test outside this slice's *Change* that fails because the counts now carry over goes into the report, for the orchestrator to give it an owner.
- **Change:** `src/browser/sim/gear.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/judging.ts` · `balance/engine.mjs` · `tests/sim/weapon-wear-runs.test.mjs` · `tests/sim/judging.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:128-138` balance-tools ·
  `foundations/decisions.md:7123-7142` D-145 · `foundations/decisions.md:8899-8921` D-183 · `foundations/decisions.md:6501-6536` D-190 · `foundations/decisions.md:12881-12894` D-452 · `foundations/decisions.md:12993-13004` D-460 · `foundations/decisions.md:12722-12756` D-439 · `foundations/decisions.md:854-871` D-425 ·
  `foundations/invariants.md:1438-1446` instrument-game-agreement ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:34-34` To do 6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:70-75` Q1 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:152-156` Q12 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:231-233` Decisions in play, the gear · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:254-254` Settlements to record, row 1
- **Model:** strongest — counts carried through manual runs, earning loops, catch-ups, deaths and the judging.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/weapon-wear-runs.test.mjs` (written first) · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/catch-up.test.mjs` · `npm test -- tests/sim/death.test.mjs` · `npm test -- tests/sim/gear-state.test.mjs` · `npm test -- tests/sim/gear-transfer.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 13

### Slice 15 — „Napraw — {rzecz}”: the repair with rope that the branch „Naprawa” opens

- **Goal:** a new ordinary action, `repair`, labelled „Napraw”, with the icon `auto-repair`, in the group „Wytwarzanie” right after „Wytwórz” (its place in `ACTIONS`), lasting 10 game minutes, revealed together with the tree „Wytwarzanie prostych narzędzi” as „Ucisk” is with its tree, opened by the branch „Naprawa” of that tree (price 3, a branch that is no number); „Napraw — Tłuk” grows the tree. Its targets are the items whose row carries the mark of the repair with rope — the club alone: one rope used, 10 blows given back, carried out only once 10 blows are lost. It acts on the piece in the main hand and takes none from the backpack into an empty hand. Its refusals, in this order (D-380 as rewritten): another item in the main hand, „w ręku: {rzecz}”; an empty hand, „w ręku: nic”; a piece that lost fewer blows, „za małe zużycie: {n} z 10 ciosów”, {n} the blows lost; no rope, „brakuje 1 × sznur”; in the minutes of an attack, „trwa walka”, as every ordinary action. When it ends it uses one rope and lowers the count of the hand's kind by 10 (`wear.ts`). `actionPrice` gives it the price of its target, one rope (D-363). The program check accepts it only with such a target, and the test of `program-closed-lists` lists the kind. Cases first, appended to `tests/sim/actions.test.mjs`: each refusal and its order; the effect; no refill of an empty hand; the price; the branch opening the action to its buyer alone; the pair growing the tree; the action revealed with the tree.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/types.ts` · `src/browser/sim/program.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/run.ts` · `src/browser/sim/wear.ts` · `tests/sim/actions.test.mjs` · `tests/invariants/test_program_closed_lists.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7123-7142` D-145 · `foundations/decisions.md:8465-8482` D-380 · `foundations/decisions.md:10451-10466` D-363 · `foundations/decisions.md:10110-10137` D-290 · `foundations/decisions.md:7497-7511` D-197 · `foundations/decisions.md:10348-10386` D-309 · `foundations/decisions.md:12950-12961` D-457 · `foundations/decisions.md:7473-7495` D-196 ·
  `foundations/invariants.md:364-373` program-closed-lists ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` To do 8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:76-82` Q2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:141-146` Q10 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:157-163` Q13 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:255-255` Settlements to record, row 2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:267-267` row 14 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:272-272` row 23 ·
  `src/browser/sim/action-targets.ts` · `src/browser/sim/programs.ts:181-232` checkAction
- **Model:** same — a new action with an order of refusals and an effect on the counts.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/actions.test.mjs` (its new cases written first) · `npm test -- tests/invariants/test_program_closed_lists.py` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` files · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 14 · Slice 2 · Foundation entries D-145, D-380, D-290, D-363, D-379, D-121

### Slice 16 — The saved game's version 13

- **Goal:** `SAVED_GAME_VERSION` rises to 13: the shape changed by the new items of the backpack, the strike's kind, the counts of blows, the mark of a broken weapon, the action „Napraw” among the keys of `minutesByAction`, and the new tree, which a saved game with its actions already discovered would never get (D-195; `guidelines/coding-saved-game.md`). The document of the current version in `tests/sim/saved-game.test.mjs` is written anew in the new shape, filling each optional branch — counts above 0, a turn whose strike broke its weapon, the tree among the mage's skills and in the Understanding, the new items in the backpack, the chest and the Understanding — and the document of version 12 joins the earlier ones, refused as another version. Crafted cases refused whole as `shape`: counts with a key that is no weapon, a weapon missing, a count negative, fractional, not a safe integer or at its weapon's limit, a mark that is no boolean. `tests/sim/previous-programs.test.mjs` gains the case that a program of a document of version 13 holding the former strike is skipped and named. `tests/sim/saved-game.test.mjs` passes again (failing since Slice 3). Added in the plan review (Slice 4's report, concern 1): the closed list of combat verbs in `saved-game.ts` carries the key `strike` that Slice 4 renamed, guarded until now only by the type check; the saved-game test of this slice holds a program with the strike accepted with a weapon of the data as its target and refused with no target, with a rope as its target and with the former kind.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/previous-programs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:3918-3969` D-206 · `foundations/decisions.md:688-731` D-213 · `foundations/decisions.md:4320-4335` D-401 · `foundations/decisions.md:7452-7471` D-195 ·
  `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:1378-1386` previous-save-programs-reader ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:45-45` To do 17 ·
  `tests/sim/saved-game.test.mjs:1074-1300` the document of the current version · `tests/sim/saved-game.test.mjs:1514-1530` · `tests/sim/saved-game.test.mjs:1839-1860` · `tests/sim/saved-game.test.mjs:3130-3160` · `tests/sim/saved-game.test.mjs:3601-3620`
- **Model:** strongest — the version and the strict reading of a document at a trust boundary.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15 · Slice 5

### Slice 17 — The requirement of pieces in the backpack at the completion, and its bar

- **Goal:** the solving condition of a map's data (`SolvingDef`) may hold a number of pieces of an item in the backpack, alone or with the streak and the beaten attacks (D-136); a map run meets it only in the game minute in which its completion is checked with at least that many pieces of the item in the backpack, a piece in the gear not counting (D-455), and a change of the program does not reset it, since the pieces are no progress; `solvingRequirements` gives it third, after the streak and the beaten attacks, with its item; a rung keeps its opener's kinds of solving condition as today. The header's bar names it „{Przedmiot} w plecaku {n}/{wymagane}”, the item's name from its data with a capital first letter (`status-row.ts`), green when met as the others are. No map holds it yet (Slice 20); the tests lay it on a map with an overlay of the data or a made-up map. New test files, with cases first: in the simulation, met only with the pieces in the backpack at the completing minute, the gear not counting, together with a streak; in the view, the bar's third requirement, its words and its role when met. The new test file of the simulation joins `stryker.config.json`.
- **Change:** `src/browser/sim/data/maps.ts` · `src/browser/sim/run.ts` · `src/browser/view/status-row.ts` · `tests/sim/held-items.test.mjs` · `tests/view/held-items-bar.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:34-65` simulation ·
  Foundation entries: D-136 ·
  `foundations/decisions.md:5955-5989` D-133 · `foundations/decisions.md:5786-5797` D-71 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:29-29` To do 1 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:31-31` To do 3 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:264-264` Settlements to record, row 11 ·
  `src/browser/sim/run.ts:477-523` the solving requirements
- **Model:** same — a new kind of solving condition across the simulation and the view.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/held-items.test.mjs` (written first) · `npm test -- tests/view/held-items-bar.test.mjs` (written first) · `npm test -- tests/sim/completion.test.mjs` · `npm test -- tests/view/status-row.test.mjs` · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 16 · Foundation entries D-136, D-133

### Slice 18 — The fox, with its pictures in the scene

- **Goal:** the creature fox stands in `src/browser/sim/data/creatures.ts` after the bear: „lis”, „lisem” after „z”, icon `fox-head` with its title, revealed by its first attack, 36 health, a blow of 8, one rule „Zawsze → cios”, as the bear's. Its sheets — standing, running, biting and dying, frames of the fox of the pack the foundation step settled (the source of the frames on this computer is the copy of the pack's sheets the task's *Context* names; check that it is that pack's sheet) — are cut unchanged into `assets/sprites/fox-*.png` by steps 1 and 2 of `.claude/skills/loop2-scene-art/SKILL.md`, the frames facing as the wolf's and the bear's do; `SCENE_CREATURES` and `SCENE_FIGHT.sink` of `src/browser/sim/data/scene.ts` hold the fox's row; `README.md` names each new file with its pack, as the list of the sprite files does; the scene's rule of the style guide names the fox beside the wolf and the bear. The scene does not draw the stone (D-316). The first check of that skill, the fox's scale against the wolf's, goes with its numbers into the report, for the request (D-415). Cases first, in a new file that joins `stryker.config.json`: the fox's numbers and rule, its reveal at its first attack, „Walczy z lisem”. `tests/invariants/test_icon_credits.py` passes again (failing since Slice 2). `tests/view/icons.test.mjs` stays failing (the list of the pack of each sprite file) until Slice 19. Added in the plan review (the foundation step found it on the pack's page): the fox of „[LPC] bears, deer, lions and more” has walk rows only — no attack and no death rows as the bear has. D-271 stands unchanged and the fox is of that pack. The executor draws the fox's bite and death from the pack's own pixels without inventing any: the bite from the walk frames, the death from a frame of the fox derived by a plain transform of the pack's frames (the rotation of its standing frame, say) or, where that reads badly in a real browser, by the walk frames in the death's slot with the last frame held; the method is written into the report and into the line of `README.md` of each such file (a derived file is no unchanged cut, so the `compare` check of the skill is run only on the unchanged ones), and the request shows it to the human. Where the executor finds that none of these reads as a fox in the scene, it returns `questions` with the frames it tried.
- **Change:** `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/scene.ts` · `assets/sprites/fox-idle.png` · `assets/sprites/fox-run.png` · `assets/sprites/fox-bite.png` · `assets/sprites/fox-death.png` · `README.md` · `guidelines/styleguide-browser-view.md` · `tests/sim/fox.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view · `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:5228-5347` D-271 · `foundations/decisions.md:7196-7211` D-148 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:39-39` To do 11 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:131-131` Q9 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:178-178` Context, the scene ·
  `.claude/skills/loop2-scene-art/SKILL.md`
- **Model:** same — frames cut from a pack, checked for scale, with their data.
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/sim/fox.test.mjs` (written first) · `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/sim/encounters.test.mjs` · `node .claude/skills/loop2-scene-art/sheet-frames.mjs compare` on each new file against its sheet (differing pixels 0) · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` files · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17 · Slice 10 · Foundation entries D-121, and the fox's source (D-271 or the pack's fact)

### Slice 19 — The section of credits names the fox, and its test the new things

- **Goal:** the line of `PACK_CREDITS` in `src/browser/view/credits.ts` of the pack the fox comes from names the fox beside what the pack was already for (or a new line, where the foundation step gave a new pack); `tests/view/icons.test.mjs` follows the data: the items' icons with the stone, the rope and the club, the actions' icons with „Uderz” and „Napraw”, the creatures' with the fox, and each fox file assigned to its pack; it passes again (failing since Slice 3).
- **Change:** `src/browser/view/credits.ts` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:5228-5347` D-271 · `foundations/invariants.md:1308-1314` sprite-credits ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:39-39` To do 11 ·
  `tests/view/icons.test.mjs:186-280` the lines of the section · `tests/view/icons.test.mjs:515-670` the packs
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_icon_credits.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the two files
- **Depends on:** Slice 18

### Slice 20 — Zbocze and Las — jar in the game's maps

- **Goal:** `REGIONS` gains „Zbocze”, after „Las” (row 17, written here); the row of Zbocze stands right after Las — głębiej IV and before Las — matecznik, opened by Las — głębiej, and the row of Las — jar right after Las — matecznik, opened by Las — wataha, in the region Las (D-466); both rows carry the numbers of To do 2 and 10 and Q8 (Zbocze: 5 × 5, entrance drawn, 7 °C, a step of 8 minutes, a streak of 480 with 10 stones in the backpack, stone 0.3 · 15 with no renewal, sticks 0.5 · 8 · 40, berries 0.4 · 6 · 50, a wolf of 0.004 after 240; the jar: 5 × 5, entrance drawn, 7 °C, a step of 5, the resources of Las, a streak of 540 with five beaten attacks, a fox of 0.015 after 90) and the three sentences of Q9, point 1. Identifiers: `slope` and `forestRavine`. Tests: the order of the maps' data and the opener of each in `tests/sim/data.test.mjs` (the case of D-466), the region of Zbocze; no test expects the other numbers of the two maps, which D-449 does not hold and Slice 28 may change. `first-exploration-discovery` and `map-run-tiles` run on every map, the two new ones included. Left failing, where they fail: `tests/view/map-lines.test.mjs` until Slice 21, `tests/view/catalog-lines.test.mjs` and `tests/view/map-catalog.test.mjs` until Slice 22; any other test the new maps make fail goes into the report.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:6289-6302` D-466 · `foundations/decisions.md:5714-5758` D-24 · `foundations/decisions.md:6225-6240` D-448 · `foundations/decisions.md:6242-6255` D-449 · `foundations/decisions.md:6257-6272` D-464 · `foundations/decisions.md:10501-10531` D-325 · `foundations/decisions.md:6062-6077` D-149 · `foundations/decisions.md:7041-7063` D-142 ·
  Foundation entries: D-136 ·
  `foundations/invariants.md:1388-1396` first-exploration-discovery · `foundations/invariants.md:297-307` map-run-tiles · `foundations/glossary.md:302-306` wall ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:30-30` To do 2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:38-38` To do 10 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:44-44` To do 16 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:53-60` S2, S3 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:124-131` Q8, Q9 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:270-270` Settlements to record, row 17 ·
  `tests/sim/data.test.mjs:100-150` the order of the maps
- **Model:** same — the two maps carry the numbers the instrument later measures (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` (the order's case first) · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/held-items.test.mjs` · `npm test -- tests/sim/completion.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the two files
- **Depends on:** Slice 19 · Slice 6 · Foundation entries D-466, D-136

### Slice 21 — The card's „Żąda” row of pieces in the backpack

- **Goal:** the table „Żąda” of a map's card holds, after the streak and the attacks to beat, the row of the pieces in the backpack with the item's icon, „{n} × {przedmiot} w plecaku”, and under it the sentence „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” in the role and size of the other notes of the table; the item's words come from its data (`content-identifiers`). `map-lines.ts` composes it and `map-card.tsx` draws it; the rule of the screen Mapy in the style guide names the row and its sentence. `tests/view/map-lines.test.mjs` holds it (case first) and follows the new maps; it passes again.
- **Change:** `src/browser/view/map-lines.ts` · `src/browser/view/map-card.tsx` · `tests/view/map-lines.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:10552-10595` D-327 · `foundations/invariants.md:236-246` content-identifiers ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:31-31` To do 3 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:265-265` Settlements to record, row 12 ·
  `tests/view/map-lines.test.mjs:1-130`
- **Model:** same — a new row of the card with a rule of the style guide (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-lines.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed `.ts`, `.tsx` and `.mjs` files
- **Depends on:** Slice 20

### Slice 22 — The catalog row's fact of pieces in the backpack

- **Goal:** a row of the catalog of maps gives, after the streak and „{n} do pokonania”, the fact „{n} × {Przedmiot}” of the pieces in the backpack, the item's name from its data with a capital first letter, as the old game's row does; the list of a row's facts in the rule of the screen Mapy of the style guide names it in its place. `tests/view/catalog-lines.test.mjs` (case first) and `tests/view/map-catalog.test.mjs` follow it and the new maps — Zbocze in a region of its own, the jar after Las — matecznik — and pass again.
- **Change:** `tests/view/map-catalog.test.mjs` · `src/browser/view/catalog-lines.ts` · `tests/view/catalog-lines.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:10501-10531` D-325 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:31-31` To do 3 ·
  `tests/view/map-catalog.test.mjs:120-140` · `tests/view/map-catalog.test.mjs:315-375` · `tests/view/map-catalog.test.mjs:495-560` ·
  `src/browser/view/catalog-lines.ts:185-240` the facts of a row
- **Model:** same — a new fact of the catalog row with a rule of the style guide (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/view/catalog-lines.test.mjs` · `npm test -- tests/view/map-catalog.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` files
- **Depends on:** Slice 21

### Slice 23 — The refill takes the item in its words, and the paragraph tells the break

- **Goal:** the words of the refill of an empty slot (`refill` of `GEAR_PLACES` in `src/browser/sim/data/gear.ts`) take the item the action takes, for the main hand and the pocket alike, so the paragraph of an encounter reads „Mag bierze tłuk z plecaka do ręki” and the chronicle's entry „Bierze tłuk z plecaka do ręki” (D-340 as rewritten); `combat-line.ts` gives them with the item's name from its data. The paragraph of an encounter tells the break right after the strike that caused it, since it gives each action and its outcome in order (D-147), in the form of D-340's entry. `tests/view/combat-line.test.mjs` and `tests/view/gear-words.test.mjs` hold both (cases first) and name the strike's new kind; they pass again.
- **Change:** `src/browser/sim/data/gear.ts` · `src/browser/view/combat-line.ts` · `tests/view/combat-line.test.mjs` · `tests/view/gear-words.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view · `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:11756-11801` D-340 · `foundations/decisions.md:7162-7194` D-147 · `foundations/decisions.md:12950-12961` D-457 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:34-34` To do 6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:269-269` Settlements to record, row 16
- **Model:** same — the words of a turn in the order of its actions, a refill before the strike and the break after it.
- **Risk:** none
- **Checks:** `npm test -- tests/view/combat-line.test.mjs` · `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 22 · Slice 13 · Foundation entries D-340

### Slice 24 — The chronicle's entry of the break

- **Goal:** the break of a weapon gives the chronicle the entry „{Przedmiot} pękł” — „Patyk pękł”, „Tłuk pękł” — at the game minute the turns of its encounter resolve, after the paragraph of the encounter, as the refill's entry stands (D-340), the entries of one encounter in the order of its turns: in one turn the refill before the break, a break of one turn before the refill of the next. `chronicle-entries.ts` reads it from the turns of the encounter, never from a comparison of readings. `tests/view/chronicle.test.mjs` holds it (cases first) and names the strike's new kind; it passes again.
- **Change:** `src/browser/view/chronicle-entries.ts` · `tests/view/chronicle.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:11756-11801` D-340 · `foundations/decisions.md:7162-7194` D-147 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:34-34` To do 6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:269-269` Settlements to record, row 16 ·
  `tests/view/chronicle.test.mjs:300-400` the entries of the refill
- **Model:** same — entries of the chronicle in the order of the turns of an encounter.
- **Risk:** none
- **Checks:** `npm test -- tests/view/chronicle.test.mjs` · `npm test -- tests/view/tabs-area.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the two files
- **Depends on:** Slice 23

### Slice 25 — The blows left of the weapon in the main hand, on the screen Postać and the screen of a map run

- **Goal:** the player reads how many blows the weapon in the main hand has left out of its limit, in the form of the task's example „Tłuk — 14 z 20 ciosów”, the numbers from the simulation (the limit and the counts that `src/browser/sim/wear.ts` of Slices 12–15 gives): on the screen of a map run in the line of the gear, right after the piece of the main hand (`gear-lines.ts`); on the screen Postać in the gear section, in a line right under the tiles, in the header of the pick of the main hand and in the name a screen reader reads for the tile of the main hand, while the tile itself still shows its icon alone (`character-gear.tsx`; see *Choices*). The rules of the screen Postać and of the body row in the style guide say where the count stands and in which role; no new role, value of a token or meaning of a role comes in. Cases first in the two tests. The slice checks both layouts in a real browser by `.claude/skills/loop2-play/SKILL.md`, and its screenshots go where that skill says for the request.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/character-gear.tsx` · `tests/view/gear-lines.test.mjs` · `tests/view/character-gear.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  Foundation entries: row 9 ·
  `foundations/decisions.md:13006-13017` D-461 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:35-35` To do 7 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:96-100` Q5 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:186-186` Questions carried to cycle · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:262-262` Settlements to record, row 9 ·
  `tests/view/character-gear.test.mjs:1-120` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — a place on two screens that changes two rules of the style guide.
- **Risk:** none
- **Checks:** `npm test -- tests/view/gear-lines.test.mjs` · `npm test -- tests/view/character-gear.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed `.ts`, `.tsx` and `.mjs` files · the check of both layouts by `.claude/skills/loop2-play/SKILL.md`, section „Check the phone layout”
- **Depends on:** Slice 24 · Slice 14 · Foundation entries row 9

### Slice 26 — The editor's pick offers „Uderz” and „Napraw” with their targets

- **Goal:** a new test of the view holds what the pick of the rule panel shows of the two verbs: „Napraw” in „Wytwarzanie” right after „Wytwórz” with no price at its cell, its target „Tłuk” with the price „1 × sznur”; „Uderz” in „Żywność i walka” with its targets „Patyk” and „Tłuk” and no price (D-290, D-363). Where the view does not show it so, the slice reports it rather than changing a module (none is in its *Change*). Added in the plan review (Slice 21's report, concern 1): a case of `tests/view/maps-screen.test.mjs` holds that the card of Zbocze draws the row „10 × kamień w plecaku” with its icon and the sentence under it (`src/browser/view/map-card.tsx`, `holdRow` of `map-lines.ts`), and that the card of Las — głębiej draws neither; written first and seen failing by a mutation that drops the row from the card (restored after). The new test takes the item's words from the game's data.
- **Change:** `tests/view/repair-pick.test.mjs` · `tests/view/maps-screen.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:10110-10137` D-290 · `foundations/decisions.md:10451-10466` D-363 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` To do 8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:267-267` Settlements to record, row 14 ·
  `src/browser/view/item-target-pick.ts` · `tests/view/pressure-pick.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/repair-pick.test.mjs` · `npx eslint tests/view/repair-pick.test.mjs` · `npx prettier --check tests/view/repair-pick.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/maps-screen.test.mjs`
- **Depends on:** Slice 25 · Foundation entries D-290, D-363

### Slice 27 — The instrument compares a wall with and without its thing

- **Goal:** the mode `progression` of the balance instrument gains one parameter, the widened candidates of row 10: for a measured map, the maps that some map of its chain of openers opens, other than the map itself and the maps of the chain, each measured first with its own chain and taken with its best program, and a map whose summary is not solvable left out, since `stockFor` plays only solved maps; so asked about the jar alone it measures Zbocze before it. With a flag that names the program holding the thing the wall asks for, and the walls named by `--maps`, the command adds a table under its two: for each such map two rows measured with the character the check built for that map (its practice and ranks) on the check's seeds, both with the stock of `stockFor` over the widened candidates — the best program other than the one named, and the program named — showing the program's label alone (D-428). The main check of each map stays with its chain's candidates. Numbers of the game come from the built game. Cases first in `tests/balance/progression.test.mjs` on made-up maps of an overlay: the widened candidates of a map, the measured map and an unsolvable map left out, the comparison's two rows taking their stock from them while the main check does not; and in `tests/balance/cli.test.mjs` the flag's parsing and its refusals. `.claude/skills/loop2-balance/SKILL.md` names the new maps' identifiers among the maps and tells the flag and the table. Added in the plan review (the review of Slice 5 found it for `loop2-play`): the skill is kept in two byte-identical copies, `.claude/skills/loop2-balance/` and `.agents/skills/loop2-balance/` (the test `tests/agent_workflow/test_loop2_play_skill.py` for `loop2-play`, and the like for this skill); the change of `SKILL.md` is copied byte for byte to the second place in this slice. Added in the plan review (Slice 14's report, concern 1): `startOf` of `balance/engine.mjs` gives the run the character's counts of blows (Slice 14), and no balance test starts a character with counts above 0; a case in `tests/balance/agreement.test.mjs` starts the instrument's run from a character whose counts are above 0 and holds that the run in the game's own functions and the instrument's end in the same game minute with the same counts (the invariant `instrument-game-agreement`).
- **Change:** `balance/progression.mjs` · `balance/cli.mjs` · `tests/balance/progression.test.mjs` · `tests/balance/cli.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `tests/balance/agreement.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:128-138` balance-tools · `foundations/part_map.md:140-158` agent-workflow ·
  Foundation entries: row 10 ·
  `foundations/decisions.md:6225-6240` D-448 · `foundations/decisions.md:6242-6255` D-449 · `foundations/decisions.md:6206-6223` D-438 · `foundations/decisions.md:12671-12684` D-427 · `foundations/decisions.md:12686-12701` D-428 · `foundations/decisions.md:12703-12716` D-429 · `foundations/decisions.md:918-931` D-437 ·
  `foundations/invariants.md:1438-1446` instrument-game-agreement ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:40-42` To do 12–14 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:109-116` Q6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:263-263` Settlements to record, row 10 ·
  `balance/engine.mjs`
- **Model:** strongest — the instrument's measure of a wall, which later walls reuse.
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs` (its new cases written first) · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/invariants/test_balance_instrument_file_writes.py` · `npm test -- tests/invariants/test_balance_instrument_repeatability.py` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the four code files · the test of the byte-identical copies of the skill's two places under `tests/agent_workflow/` · `npm test -- tests/balance/agreement.test.mjs`
- **Depends on:** Slice 26 · Foundation entries row 10

### Slice 28 — Reference programs for Zbocze and the jar, and the measurement of every map

- **Goal:** two reference programs stand at the end of the list of `tests/sim/reference-programs.mjs` (D-427, D-428): for Zbocze, one that gathers stone and keeps the ten pieces in the backpack until the completion, its list „Wynieś” bringing stone out, since the stock from Zbocze is only what its best program brings out; for the jar, one that strikes with the club and makes the rope and the club on the map from the jar's fibre and sticks and the stone it carries in, with stone on its list „Zabierz” and the rule „Załóż — Tłuk” over its strike. Then the executor runs, on the branch's data with every reference program on seeds 1–500, `progression` over every map of the game, and the comparison of Slice 27 for the jar with the club program named, and keeps both outputs in its report, labels only (D-428, D-429). Zbocze and the jar must each read „Can be solved” and „Harder than the opener”; where one fails, the slice changes the numbers of that map that no decision holds (D-449) by the smallest change and says which and why (To do 14). Where a map already in the game loses its order or its solvability, the slice changes first the limits of blows of the stick and the club, then the free numbers of that map (rungs, the wolf pack, the jar), by the smallest change, and says so (To do 15). Where that does not suffice — a loss on Skraj lasu, Las or Las — głębiej, whose numbers D-388 and D-398 hold, or no change of free numbers helps — or where the best program solves a seed of Las — matecznik, the slice stops, changes nothing further and returns with the tables and the reason, since the cycle then asks the human. A test that expects a number the slice changes and that no decision holds is a fault of that test: the slice reports it.
- **Change:** `tests/sim/reference-programs.mjs` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/items.ts` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:128-138` balance-tools ·
  Foundation entries: row 10, D-136 ·
  `foundations/decisions.md:6225-6240` D-448 · `foundations/decisions.md:6242-6255` D-449 · `foundations/decisions.md:6206-6223` D-438 · `foundations/decisions.md:12671-12684` D-427 · `foundations/decisions.md:12686-12701` D-428 · `foundations/decisions.md:12703-12716` D-429 · `foundations/decisions.md:6125-6142` D-388 · `foundations/decisions.md:6158-6173` D-398 ·
  `foundations/invariants.md:1358-1366` first-map-balance ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:40-43` To do 12–15 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:101-123` the joint question, Q6, Q7 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:172-174` Context, the instrument and the measurement after task 4 ·
  `.claude/skills/loop2-balance/SKILL.md` · `tests/sim/data.test.mjs:100-150`
- **Model:** strongest — programs written against the instrument and numbers changed by the task's own rule, with the stops that hand the decision to the human.
- **Risk:** none
- **Checks:** `npm run --silent balance -- progression --out` a file in the executor's directory of working copies (about five minutes) · the comparison of Slice 27 for the jar · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 27

### Slice 29 — The view's tests that the new maps and the earlier slices made fail

- **Goal:** (Added in the plan review, after Slice 20's report.) The tests of the view (`tests/view/`) that fail after Slices 11–20 and that no slice of the plan owns pass again, each by the change its cause needs, with what each test checks kept: `tests/view/end-window-lines.test.mjs` and `tests/view/end-window.test.mjs` (after Las — głębiej the button „Otwarte: Zbocze →” now appears), `tests/view/maps-screen.test.mjs` (the Las counter reads „0 z 9”, the test expects „0 z 8”), `tests/view/program-editor.test.mjs` (the case „the resource lists offer the resources of every map”, whose list now ends with the stone, and two other cases that the report of Slice 20 says fail), `tests/view/rule-editor.test.mjs`. The executor first measures which tests of `tests/view/` fail on this slice's base (the Node tests of that directory only, after one build; no Python test and no full gate) and writes the list with each cause into the report; a failing test whose owner is another slice of the plan (the Goals of Slices 21, 22, 23 and 24: `map-lines`, `catalog-lines`, `map-catalog`, `combat-line`, `gear-words`, `chronicle`) is left to it and named. A test that fails because of a defect of the product's code and not of the test goes into the report with the cause and is not made to pass by a change of the test. Expected values come from the game's data or the decisions and not from what the code gives today.
- **Change:** `tests/view/end-window-lines.test.mjs` · `tests/view/end-window.test.mjs` · `tests/view/maps-screen.test.mjs` · `tests/view/program-editor.test.mjs` · `tests/view/rule-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:30-30` To do 2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:38-38` To do 10
- **Model:** same — tests whose cause the executor must find (the changes of eight slices and two maps) and whose expected values must come from the game's data.
- **Risk:** none
- **Checks:** `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 20

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Need: Zbocze solved with stone in the backpack, rope and club made, weapons wearing, the club repaired with rope, Zbocze and the jar checked by the instrument | Slices 3, 4, 11–15, 17, 18, 20, 27, 28 |
| To do 1 — pieces of an item in the backpack in the solving condition | Slice 17 · D-136 |
| To do 2 — Zbocze | Slice 20 (with Slices 3, 17) |
| To do 3 — the bar, the card's „Żąda” and the catalog's fact | Slices 17, 21, 22 · D-133, D-327 |
| To do 4 — stone, rope, club, their recipes, reveals, icons, slots | Slices 2, 3 · D-121, D-456, icon facts |
| To do 5 — „Uderz — {rzecz}” | Slices 1, 4–10 · D-144, D-150, D-379, D-380, D-290 |
| To do 6 — wear, break, counts across map runs, death, chronicle | Slices 12, 13, 14, 23, 24 · D-145, D-340 |
| To do 7 — the wear shown at the main hand | Slice 25 · row 9 |
| To do 8 — „Napraw — {rzecz}” | Slices 15, 26 · D-145, D-380, D-363, D-290 |
| To do 9 — the tree „Wytwarzanie prostych narzędzi” | Slices 11, 15 · D-379, row 5 |
| To do 10 — Las — jar | Slice 20 (with Slice 18) |
| To do 11 — the fox, its icon and pictures | Slices 2, 18, 19 · D-271 (conditional), D-121 |
| To do 12 — the check of Zbocze and the jar, new programs at the end of the list | Slices 27, 28 |
| To do 13 — the tables, the comparison with and without the club, the widened candidates | Slices 27, 28 · row 10 |
| To do 14 — the smallest change of free numbers of Zbocze or the jar, or a stop | Slice 28 |
| To do 15 — every map measured, numbers of weapons then of maps, or a stop | Slice 28 |
| To do 16 — the first discovery by minute 20 on Zbocze and the jar | Slice 20 |
| To do 17 — version 13, the reader's translation, D-401 and D-443 | Slices 5, 12, 16 · D-401, D-443 |
| To do 18 — the foundation's entries | Foundation entries |
| Question carried to the cycle — the place and words of the count of blows | Slice 25 · *Choices* |
| Row 1 | D-145 · Slices 12, 13, 14 |
| Row 2 | D-145 · Slice 15 |
| Row 3 | D-379 · Slice 11 |
| Row 4 | D-379 · Slice 11 |
| Row 5 | Slice 11 (data) |
| Row 6 | D-144 · Slice 4 |
| Row 7 | D-150 · Slice 4 |
| Row 8 | D-379 · Slice 4 |
| Row 9 | decision · Slice 25 |
| Row 10 | decision · Slices 27, 28 |
| Row 11 | D-133 · Slice 17 |
| Row 12 | D-327 · Slice 21 |
| Row 13 | D-121 · Slices 3, 15, 18 |
| Row 14 | D-290 · Slices 4, 15, 26 |
| Row 15 | D-456 · Slices 3, 4 |
| Row 16 | D-340 · Slices 23, 24 |
| Row 17 | Slice 20 (data) |
| Row 22 | D-401 · Slice 5 |
| Row 23 | D-380 · Slice 15 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Slice 1 takes the named strike out of the scene's switch before the rename, so no later sim slice touches a file of `browser-view` (the build type-checks the browser's files before any test runs) | the rename and the view's case in one slice — it would read the style guide whole beside the simulation's files and exceed the size of a slice | one more small slice |
| The new kind is `strike`, its targets the items with a new target property, the weapon, which holds the damage and, from Slice 12, the limit of blows | keeping the kind's identifier and adding a target to it — a name that says „stick” of a verb of every weapon | a rename later |
| The reader's table maps a kind only in documents up to the last version that wrote it (12), applied to a copy of the program before the editor's check | translating the kind at every version — a document of version 13 that holds the former kind was never written by the game, and D-401 reads items as their version wrote them | none known |
| The counts of blows: one per weapon item, every weapon present and 0 by default, on `Character` and on `RunCharacter`, with the mark of a broken weapon on the turn and the counts on the encounter's result | a partial record with absent keys at 0 — a second form of zero in the strict load | a change of the shape before version 13 is released, cheap until merge |
| All the new fields of the state come in one slice (12) with their strict reading in `saved-game.ts`, and the version rises once, in Slice 16, after the last change of the shape (the action „Napraw”) | raising the version in Slice 12 and writing the test's document of version 13 again in later slices under the exception for an unreleased version | `tests/sim/saved-game.test.mjs` fails from Slice 3 to Slice 16, which no slice between names in its checks |
| The rules of wear and of the repair stand in a new module, `src/browser/sim/wear.ts`, which `combat.ts`, `run.ts` and `gear.ts` call | the rules written into `game.ts` (760 of the 800 lines of D-425) and `run.ts` (709) | a move later, if `wear.ts` grows |
| The judging (D-439) starts its twelve runs with the character's counts as they stand and changes none, as it takes the gear the character holds; a remembered judging is not erased when the counts change | a judging with fresh weapons, which tells less of what the earning loop gets; erasing a remembered judging at each change of the counts, which changes D-463 and the stored form of a judging | the badge „szczelny” may stand after map runs that wore the weapons, as D-439 already accepts for poorer gear; the human may want a sentence in D-439 |
| The instrument's measured character starts with a new character's counts at 0, and the manual runs that bring its stock out wear its weapons as the game does | a character with worn weapons carried from the maps before — no rule of the instrument says which | the share of a map with wolves may come out higher than for a player whose weapons are worn |
| The icons come first, with their credits, and the test that each icon file has its line in the section fails until the data name them (Slice 18) | each icon in the slice that names it — each such slice would read the style guide whole for one file of the view | one test failing over 16 slices |
| The weapon's limit and the repair's numbers stand in the items' rows (`weapon` with damage and blows, the marks of binding and of the repair), the repair's minutes in its action's row, and the tests read the limits from the data | tests writing 8 and 20 — Q8 calls them provisional and To do 15 may change them | none known |
| On the screen Postać the count stands in a line right under the tiles, in the header of the pick and in the tile's accessible name, and the tile keeps its icon alone | the count written on the tile — the style guide forbids a number on a tile with an icon, and the tile is a shared control whose look, states and page of every state would change | the human asks for the count on the tile at the request; then the shared control changes |
| The refill's words take the item for every slot, the pocket as the main hand | the main hand alone — the two places would read in two forms | none known |
| The comparison of a wall is asked by a flag naming the program with the thing, for the maps of `--maps`, and its row without the thing is the best of the other programs | a fixed list of walls in the instrument; the best program of the main check as the row without the thing, which may be the program with the thing itself | another walls' task (13) may want a list of things rather than a program |
| The maps' identifiers are `slope` and `forestRavine`, as in the old game | other identifiers | none: identifiers do not show |
| Where the fox's frames come from is settled by the foundation step before Slice 18, from the pack's page | settling it in Slice 18 — the entries it may need (D-271, a licence fact, the part map) are written before code | Slice 18 stops if the step settled no source |
