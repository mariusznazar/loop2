# Report — executor of slice 21 of the task katalog-przedmiotow

- **Status:** done with concerns

## Concern for the orchestrator

With the rows of this slice the running game lets a player hold clothing and a shield, and the screens that word a piece still word every piece as a weapon. Observed in a browser: the chest list of Siedziba shows „Czapka z włókna — NaN z undefined ciosów, undefined obrażeń” and „Tarcza ze skóry — 17 z 17 ciosów, undefined obrażeń”, and the pick of a slot on the screen Postać shows the same. The words come from `pieceWords` in `src/browser/view/gear-lines.ts:29`, used at `src/browser/view/team-lines.ts:44` and `src/browser/view/character-gear.tsx:173`. No view file is in this slice's *Change*, and the words of task point 7 are the cycle's to choose, so I did not correct it. My section names no later slice for it: please confirm one owns these words (task point 7, D-475). Probe: `reports/executor-21-probe-piece-words.mjs`, command in its head, run exit 0, output the two lines `Czapka z włókna — NaN z undefined ciosów, undefined obrażeń` and `Tarcza ze skóry — 20 z 20 ciosów, undefined obrażeń`.

## Commits and files

Commit `1af80bd7c0e6c954c16fe4117909c1e06dac1541` on `task/katalog-przedmiotow` (base `4b55db60`), 18 files, +793 -207.

| File | Added | Removed | In my *Change* |
|---|---|---|---|
| `src/browser/sim/data/items.ts` | 98 | 0 | yes |
| `src/browser/sim/data/skills.ts` | 7 | 0 | yes |
| `stryker.config.json` | 1 | 0 | yes |
| `tests/invariants/test_content_identifiers.py` | 6 | 0 | yes |
| `tests/sim/catalog-wearables.test.mjs` (new) | 179 | 0 | yes |
| `tests/sim/data.test.mjs` | 147 | 10 | yes |
| `tests/sim/discovery.test.mjs` | 4 | 3 | yes |
| `tests/sim/saved-game-pieces.test.mjs` | 88 | 97 | yes |
| `tests/sim/saved-game.test.mjs` | 57 | 5 | yes |
| `tests/sim/gear-condition.test.mjs` | 35 | 21 | named by the *Goal*, missing from the *Change* list |
| `tests/sim/unfitted-fixture.mjs` (new) | 21 | 0 | no |
| `tests/view/icons.test.mjs` | 8 | 2 | no (named by the *Goal*) |
| `tests/view/gear-editor.test.mjs` | 19 | 6 | no |
| `tests/view/gear-rule-panel.test.mjs` | 48 | 41 | no |
| `tests/sim/catalog-loot-weapons.test.mjs` | 21 | 5 | no |
| `tests/sim/actions.test.mjs` | 14 | 4 | no |
| `tests/sim/tree-entry.test.mjs` | 25 | 6 | no |
| `tests/sim/pieces.test.mjs` | 15 | 7 | no |

## Plurals and numbers (first choices, task point 2 and 3)

| Key | Forms (1 / 2-4 / 5+) | Recipe | Numbers of the kind | Draw (width, bonus) | Drawn range seen, levels 1 to 4 |
|---|---|---|---|---|---|
| `fiberCap` | czapka z włókna / czapki z włókna / czapek z włókna | 4 włókna, 10 min | insulation 8, minutes 480 | 4, 1 / 120, 40 | 6-13 / 420-660 |
| `fiberTunic` | kaftan z włókna / kaftany z włókna / kaftanów z włókna | 8 włókien, 20 min | 16, 600 | 4, 1 / 120, 40 | 14-21 / 540-780 |
| `fiberLeggings` | nogawice z włókna / nogawice z włókna / nogawic z włókna | 6 włókien, 15 min | 12, 600 | 4, 1 / 120, 40 | 10-17 / 540-780 |
| `leatherTunic` | kaftan ze skóry / kaftany ze skóry / kaftanów ze skóry | 2 skóry wilka, 20 min | 26, 900 | 4, 1 / 120, 40 | 24-31 / 840-1080 |
| `furTunic` | kaftan z futra / kaftany z futra / kaftanów z futra | 1 futro niedźwiedzia, 25 min | 40, 1200 | 4, 1 / 120, 40 | 38-45 / 1140-1380 |
| `hideShield` | tarcza ze skóry / tarcze ze skóry / tarcz ze skóry | 3 patyki, 1 skóra wilka, 15 min | reduction 2, blows 20 | 2, 1 / 6, 2 | 1-6 / 17-29 |

## Checks

All runs from the root of the worktree. The full `npm test` was not run (handoff: it waits for a signal from outside the cycle), so nothing but a later full run covers the files I did not run.

### Written first

- `npm test -- tests/sim/catalog-wearables.test.mjs`, rows laid as stubs (insulation and reduction 0, every width and bonus 0): exit 1, 4 failing assertions („fiberCap insulates 0”, „the shield takes 0 off a blow”, „fiberCap insulation has a bonus”, „fiberCap 10 !== 8” for „Sprawne ręce”, whose pairs were not yet in the data). The six per-item draw cases passed on the stubs, since they read the interval from the row.
- The same command with the numbers and the pairs: exit 0, 10 of 10.

### Invariant tests seen failing once

- save-version, the new slot case: with the two lines `if (!fitsSlot(...)) refuse();` of `src/browser/sim/saved-game.ts` removed for a moment, `npm test -- tests/sim/saved-game-pieces.test.mjs` exit 1 (1 fail, the case „a piece of clothing or the shield in a slot it does not fit …”, 18 pass). File restored with `git checkout HEAD --`; same command exit 0.
- content-identifiers: with the base's `ENTRIES` put back for a moment, `npm test -- tests/invariants/test_content_identifiers.py` exit 1 (`test_tripwire_every_data_entry_is_written_out`). Restored; exit 0.

### The slice's *Checks*, final run on the committed content (`reports/executor-21-final-checks.txt`)

| Command | Exit |
|---|---|
| `npm test -- tests/sim/catalog-wearables.test.mjs` | 0 (10 pass) |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 (19) |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 (61) |
| `npm test -- tests/sim/data.test.mjs` | 0 (63) |
| `npm test -- tests/sim/discovery.test.mjs` | 0 (53) |
| `npm test -- tests/sim/gear-condition.test.mjs` | 0 (5) |
| `npm test -- tests/sim/gear-acts.test.mjs` | 0 (27) |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 |
| `npm test -- tests/invariants/test_icon_credits.py` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 (47) |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npm test -- tests/quality/test_node_test_selection.py` (added) | 0 |

No source or test file changed after these runs.

Earlier runs that failed and passed after a correction of my own work:

- `saved-game.test.mjs` exit 1 (case „a document at the edges of what the gear admits loads”: the edge replaced Ala's `gearPieces` and so dropped the pieces the document now gives her), then exit 0.
- `icons.test.mjs` exit 1 (56 lines against 50, my rows), then exit 0.
- foundation check exit 1 (6 quotations of my `decision:` lines did not begin a sentence), then exit 0.
- `tree-entry.test.mjs` and `pieces.test.mjs` exit 1 after my first edit of them (a second list in each), then exit 0.

### Formatting, lint, size

- `npx prettier --check` on the changed TypeScript and JavaScript files: exit 0.
- `npx eslint` on them: exit 1 (`saved-game-pieces.test.mjs`, unused import `ITEMS`); import removed.
- `npm test -- tests/quality/test_quality_invariants.py`, run after that removal: exit 1, 7 of 8 pass (ESLint and Ruff among them); `test_prettier_source_format` fails on four files I did not change: `tests/sim/catalog-food-fire.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/view/chronicle.test.mjs`, `tests/view/program-editor.test.mjs`. On the base: `npx prettier --check` of the four exit 1, the same four.
- A direct `ruff` call exited 127 (no environment yet in the worktree); the quality test above then made it and ran Ruff.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.

### Other test files I ran (code I touched)

Passing on the head, exit 0: `tests/sim/` catalog-loot-weapons, catalog-food-fire, catalog-maps, tree-entry, pieces, action-targets, repertoire, skills, pieces-run, pieces-transfer, piece-wear, weapon-wear, weapon-wear-runs, team, conditions, craft-and-tend, eating-time, gear-combat, gear-transfer, encounters, sense-renew, tending, traits, trip, world, rule-signs, loot, previous-programs, saved-game-spells, saved-game-spells-cast, saved-game-suppression; `tests/view/` character-gear, character-gear-pick, character-gear-pieces, character-skills, gear-lines, hand-piece-words, chronicle, item-verb-panel, maps-screen, menu-bar, scene, scene-picture, scene-otulina, chest-pieces, catalog-lines, headquarters-screen, knowledge-screen, knowledge-lines, pressure-pick, spells-pick, suppressed-pick, judging-cache, map-lines, rule-editor; `tests/balance/` pieces, gear, overlay, trace, progression, agreement, cli, loop; `tests/invariants/` test_program_closed_lists.py, test_simulation_inputs.py.

### Failing on the head and on the base alike (not this slice's; not made to pass)

Base `4b55db60`, each file run with `node scripts/test-node-file.mjs <file>` after the base's own build; same failing test names on both (`reports/executor-21-base-compare.txt`, taken before my corrections of the new failures: its „both” lines are these).

| File | Fails on head / base | Failing case |
|---|---|---|
| `tests/sim/actions.test.mjs` | 1 / 1 | the targets of „Napraw” … |
| `tests/sim/gear-state.test.mjs` | 1 / 1 | the stick and the club fit the main hand … nothing fits the other slots |
| `tests/sim/gear-wear.test.mjs` | 1 / 1 | the targets of „Załóż” … |
| `tests/sim/combat.test.mjs` | 2 / 2 | a weapon laid on the data …; the program check accepts the strike … |
| `tests/sim/pressure.test.mjs` | 1 / 1 | the targets of „Ucisk” … |
| `tests/sim/gear-combat-wear.test.mjs` | 1 / 1 | the map run takes the gear and the backpack the turns of „Załóż” left … |
| `tests/view/gear-editor.test.mjs` | 1 / 1 | the action „Załóż” takes the items whose row names a place … |
| `tests/view/gear-rule-panel.test.mjs` | 1 / 1 | „Załóż” takes its item from a pick of the items that fit a place … |
| `tests/view/program-editor.test.mjs` | 3 / 3 | a known resource the map lacks …; a second item with a recipe and a healing …; the pick of the target of „Wytwórz” and „Opatrz” … |
| `tests/view/repair-pick.test.mjs` | 1 / 1 | „Uderz” has no price at its cell … |

### Passing on the base and failing after my rows (this slice's; corrected)

| File | Base | Head before the correction | Correction, cause in the requirement |
|---|---|---|---|
| `tests/sim/catalog-loot-weapons.test.mjs` | exit 0 | 2 fail | the tree's pairs gain the six; a beaten wolf reveals the leather tunic and the shield, a beaten bear the fur tunic (D-121, D-479) |
| `tests/sim/actions.test.mjs`, case „Napraw” enters … | passing (the file fails on another case) | fail | the first fibre reveals the three garments (D-121) |
| `tests/sim/tree-entry.test.mjs` | exit 0 | 1 fail | the same; the case „neither new” now knows the garments too, since their making grows the tools' tree |
| `tests/sim/pieces.test.mjs` | exit 0 | 1 fail | the six are kept piece by piece (D-469) |
| `tests/view/gear-editor.test.mjs`, „Puste” targets | passing (the file fails on „Załóż”) | fail | every place now has an item that fits it (D-456, D-459) |
| `tests/view/gear-rule-panel.test.mjs`, two „Puste” cases | passing (the file fails on „Załóż”) | fail | the same; both cases now run on data made for the case |
| `tests/view/icons.test.mjs` | exit 0 (47 pass) | exit 1 | the section of credits gains the six items' lines |
| `tests/invariants/test_icon_credits.py` | exit 1 (six icons with no credit shown) | exit 0 at my first run | announced by Slice 20; the rows make it pass |

## Own-work check

- **Requirement:** every piece of the six that the game can make loads back (the *Goal*: the draw has no upper bound while the load refuses insulation above 100; D-386).
- **Check:** a script in my working directory drew each of the six with a maker at 0, 5, 15 and 35 practice of „Wytwarzanie prostych narzędzi”, 500 generator states each, put each piece into the chest of a new game with a save time, saved and loaded it. First run exit 1 (`shape`): my script saved a state with no save time, which the load refuses whatever the chest holds; with the save time and a precondition that the base state loads: exit 0, 12000 loads, ranges in the table above.
- **Second requirement likely unmet,** a game holding these pieces being readable: the walk below found it unmet on the screens (the concern at the top).

## Walk

Where: this computer, Windows 11, `npm run local` (`https://127.0.0.1:52614`), Playwright CLI 0.1.22 (Chromium), 1280 x 720, an account `agent@example.test`. State composed with the simulation's functions (full Understanding, a chest with fibre, sticks, wolf hides, a drawn fibre cap and a drawn shield, a program „Puste — Głowa → Załóż — Czapka”, „Zawsze → Wytwórz — Czapka”) and sent by the ordinary save request (200).

Altered for the user: six new items in the knowledge, the program editor, the chest, the screen Postać and the credits; they can be made and put on.

| Case | By what | Verdict |
|---|---|---|
| The chest list names a clothing piece and the shield with their numbers | Siedziba | **wrong**: `NaN`, `undefined`; left to a later slice (view) |
| The pick of „Głowa” and „Druga ręka” offers the piece and puts it on | screen Postać | putting on works, icons stand on the tiles; **words of the cell wrong**, as above |
| A slot nothing in the chest fits says so | pick of „Tułów” | right: „W skrzynce nie ma nic, co tu pasuje.” |
| „Puste” offers every place of the gear | rule window, field „Cel warunku” | right: the six places |
| „Załóż” targets hold the six | rule window | right |
| „Wytwórz” targets hold the six with their prices and plural forms | rule window | right, e.g. „Kaftan z włókna (8 włókien)”, „Kaftan ze skóry (2 skóry wilka)”, „Kaftan z futra (1 futro niedźwiedzia)”, „Tarcza ze skóry (3 patyki, 1 skóra wilka)” |
| A map run makes a fibre cap | map run on Skraj lasu | right as far as read: the end window shows „Wytwórz — Czapka z włókna” at minute 0 and from minute 10 no rule fitting, the 4 fibre taken in being the recipe; the piece in the backpack was not read |
| Knowledge lists the six | screen Wiedza | right |
| Credits hold the six with title, author, licence and change | Siedziba, „Autorzy grafiki” | right |
| side observation | console | 0 errors, 0 warnings during the cases after sign-in; the login card shows 2 console errors before sign-in, which the play skill names as ordinary for the account request and favicon (their text I did not read) |

**What I did not check:** the phone layout; the rule „Puste — Głowa → Załóż” firing in a map run (the character already wore the cap, so it did not act); the discovery of the garments by playing (the composed state knew everything; held by `discovery.test.mjs`); the discoveries by a beaten wolf and bear in a browser; the number and wear above a filled slot's pick.

**Left to a later slice** (not walked as met): insulation slowing the cooling and the cell of the temperature, the shield lowering a blow, the wear and the break of clothing and shield, and the words of the screens about them (task points 2 and 7, D-58, D-144, D-475).

**Screenshots:** I looked at two (the pick of „Druga ręka” showing the broken words; the figure with cap and shield on). None is shown to the human: the place the foundation settles needs a push, which the handoff forbids. They were removed with my copies.

## Choices (way rejected; cost if wrong)

- Numbers, recipes and plural forms as in the table. Rejected: a draw of its own for each garment's width and bonus; cost: data tuning. The shield at level 4 can reach a reduction of 6 against the wolf's bite of 7, which a later slice's effect will make felt; lowering the bonus or the centre is a change of data.
- „nogawice z włókna” is the name my section gives, so the form after 1 reads as a plural („1 nogawice z włókna”). Rejected: „para nogawic”; cost: one row and its tests.
- `data.test.mjs`, the draw case: every drawn number of every kind stays at 1 or above, though the load admits an insulation or a reduction of 0. Rejected: a bound of 0 for those two; cost: a later row drawing from 0 changes the case.
- `saved-game-pieces.test.mjs` (**changed invariant tests**, save-version): the cases of clothing and shield now stand on the rows `fiberTunic` and `hideShield`; `withClothingAndShield`, which laid them on the skin and the fur, is gone, as the rows now exist. One case added for a misplaced piece.
- `saved-game.test.mjs`: Ala's gear for her next map run in the document of version 16 wears a leather tunic and a shield, the chest holds a fibre cap and a shield (Choice C4); the edge case that gave her a club now keeps her other pieces.
- A shared helper `tests/sim/unfitted-fixture.mjs` makes the data on which no item fits the second hand, head, torso or legs. Rejected: three copies. In `gear-condition.test.mjs` and `gear-editor.test.mjs` the clause „a place no item fits” stays on that data, and a case on the real data takes all six places.

## Adaptations (plan and code)

- The *Goal* says Slice 20 left `tests/view/icons.test.mjs` failing; on the base it passes (47 of 47). It failed after my rows, so I added the six lines to its list.
- Test files outside my *Change* that passed on the base and failed after my rows: edited as in the table above. In `actions.test.mjs`, which the handoff gives to a later slice for its stale lists, I edited only the case my rows broke.

## Reaches beyond the dispatch

- D-58 (what clothing does and its whole percent), D-379 verification, D-454, D-455: searches for other places and for the bound of insulation.
- `src/browser/sim/pieces.ts`, `skills.ts`, `character.ts`/`saved-game.ts` (gear checks), `program.ts` and `programs.ts` (`fittedPlaces`), `data/revelations.ts`, `data/gear.ts`; `view/gear-lines.ts`, `credits-section.tsx`, `program-editor.ts`: to write the tests and to judge what the screens do.
- The test files listed above and their fixtures; `scripts/test-node-file.mjs`, `scripts/build.mjs`.
- `walkthrough.md`, `ui_check.md`, `slice.md`, `.claude/skills/loop2-play/SKILL.md` and its `compose-state.mjs`.

## Working copies

- `.runs/executor-21/` (logs, edit scripts, the walk's composing script and state, the own-work script): removed. Two logs of my first runs were written directly under `.runs/` and moved into it before removal.
- `.runs/executor-21/base`, a worktree of `4b55db60`, made twice with its own `npm ci`; the first time without `.the-way` populated (the node files of the comparison do not read it), the second time with it. Removed both times with `git worktree remove --force`, then `git worktree prune`.
- `.playwright-cli/` (walk scripts, screenshots, snapshots): removed; the browser closed and `npm run local:stop` ended the one start.
- Left, made by the product's own tools: `.runs/local-start/`, `.runs/quality-venv/`.
- Kept beside this report: `executor-21-probe-piece-words.mjs`, `executor-21-final-checks.txt`, `executor-21-base-compare.txt`.
- Once, before I read the git rules a hook showed me, I staged with `git add -A tests stryker.config.json src`; the index held my files alone, and the commit's files were added by path.

## Other places that state what changed

Searched: `git grep` for `fangKnife` and „nóż z kła” (written-out item lists), „rows laid”, „podstawionych w danych”, „no row of the data holds”, „no item of the data fits”, „fits yet”, „nothing fits”, `"torch"` and `"fiber"` in `tests/`; in `foundations/decisions.md` the words clothing, shield, „Głowa” and „Wytwarzanie prostych narzędzi”.

Changed: the places in the files of my *Change*, and, outside it, the cases of the table „Passing on the base and failing after my rows” with their names and comments.

Only named, all outside my *Change*:

- `foundations/decisions.md:7917-7922`, D-379 *Verification*: „Sprawne ręce” on the clothing and the shield „with no test yet”; `catalog-wearables.test.mjs` holds it now.
- `foundations/decisions.md:8143-8150`, D-121 *Verification*: „Unheld: the clothing and the shield” and their reveals „which no test holds yet”; `data.test.mjs`, `discovery.test.mjs` and `catalog-loot-weapons.test.mjs` hold them.
- `foundations/decisions.md:13466`, D-454 *Verification*: „a slot that no item of the data fits among them”; the data now give every slot an item. The rule itself still holds.
- `foundations/decisions.md:13494`, D-456 *Verification*: the „whole list of the places of the items the data hold now” (it also misses the weapons and the loot) and the clothing and the shield „which no test holds yet”.
- `foundations/decisions.md:13536`, D-459 *Verification*: the places the clothing and the shield fit as held by no test; `gear-condition.test.mjs` and `gear-editor.test.mjs` hold that they are offered, and „a place no item of the data fits” is held on data made for the case.
- `foundations/decisions.md:13667-13668`, D-469 *Verification*: the clothing and the shield with their numbers under „which no test holds”; `data.test.mjs` holds the names of their numbers.
- `foundations/decisions.md:7951` D-479 and `:13797` D-478, *Verification* by an agent alone: the pairs of the six and their gains now have tests.
- `guidelines/testing.md:176`, the row of `saved-game.ts` in „Trust boundaries”: „Ubranie i tarczę kładą te przypadki na wierszach dwóch rodzajów podstawionych w danych na czas przypadku.” is no longer so, and the new case „a piece of clothing or the shield in a slot it does not fit is refused whole as shape, in each gear” is not listed.
- `src/browser/sim/data/gear.ts:8-10`: the words of the line of gear are „absent where no item of the data fits the place yet”; four places now have an item and no such words.
- `src/browser/view/character-gear.tsx:9` and `tests/view/character-gear.test.mjs:163`: speak of slots nothing fits (the second hand, head, torso, legs).
- The failing cases of the table „Failing on the head and on the base alike” write out lists of items or places of an earlier state; `gear-state`, `gear-wear`, `gear-editor` and `gear-rule-panel` will need the garments and the shield too.

## Unread material

none

## Searches not found or unclear

- The *Goal* names `tests/view/icons.test.mjs` as left failing by Slice 20; it passes on the base.
- The *Change* list lacks `tests/sim/gear-condition.test.mjs`, which the *Goal* and the *Checks* name, and the view tests that hold the same clause of D-459.
- No slice named in my section owns the words of the screens for a piece of clothing and of the shield.

## Problems observed

- The broken words of pieces of clothing and of the shield (top of the report). Cause verified by reading `pieceWords`: it reads `blows` and `damage` of every piece.
