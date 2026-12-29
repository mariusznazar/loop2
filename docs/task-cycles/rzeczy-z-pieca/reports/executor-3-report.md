# Executor report — slice 3 (iron pickaxe and breastplate)

- **Status:** done with concerns
- **Commit:** 3cb4b4bc (base 264e2a9c), not pushed.

## Files (12 changed, about +370/-10)

- `src/browser/sim/data/items.ts` (`ironPickaxe` row, `armour` mark in `ItemDef`, comments), `data/items-worn.ts` (`breastplate` row)
- `src/browser/sim/pieces.ts` (`armour` in `NUMBERED`: reduction, insulation, blows; limit blows)
- `src/browser/sim/saved-game.ts` (version 36 to 37, comment)
- `src/browser/sim/data/icon-credits.ts`, `assets/icons/breastplate.svg`, `assets/icons/war-pick.svg` (background path removed, fill `#f4f4f5`)
- `tests/sim/furnace-things.test.mjs` (new, 9 tests), `tests/sim/former-names.test.mjs` (register)
- Outside *Change*: `tests/view/icon-credits.test.mjs` (titles and authors of the two icons), `foundations/environment_facts.md` (`game-icons-breastplate-title`, `game-icons-war-pick-title`), `foundations/invariants.md` (icon-credits *Rests on*). Without them the slice's own check `icon-credits` cannot pass.
- `src/browser/view/credit-lines.ts` is in *Change* but needed no edit: it walks `ITEMS`.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/furnace-things.test.mjs` before the code | 1 (rows and behaviour missing) |
| same, after | 0 (9 pass; the chip test was added after the code) |
| `npm test -- tests/sim/former-names.test.mjs` | 0 |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 |
| `npm run typecheck` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npx eslint` and `prettier --check` on changed files | 0 |
| `node --test` on `tests/*.test.mjs`, `tests/sim`, `tests/view`, `tests/balance` (queue, 2 processes, 876 s) | 1: 8286 pass, 109 fail |

The first save-and-load test run failed because my test built a state with no save time; the test was wrong, not the code.

Not run: the whole gate, the Python tests other than the size test, the browser tests (CI).

A first full Node run with `heavy.py --free 10` never started (less than 10 GB free); I stopped it while it waited and started the 2-process run.

## Failing tests

**Announced by the slice's Goal** (not measured on the base):
- `tests/sim/saved-game.test.mjs` (44), `saved-game-pieces` (1), `saved-game-spells` (2). `carried-versions.test.mjs` was announced as failing and does **not** fail.
- tests that list the items: `data` (8), `sword` (1, "no recipe but the sword's names a place of work"), `gear-state` (2), `gear-wear` (1), `mending` (1), `pieces` (1).
- `tests/view/`: `gear-editor` (1), `gear-rule-panel` (1), `action-suggestion` (1), `program-editor` (3), `icons` (14, the credits are now 81 and not 79).

**Every other failing test.** All the files of this list passed on the base 264e2a9c (208 of 208):
- Version 37 in documents written for 36, which the Goal does not name: `camp-programs` (1), `carried-fields-versions` (1, no `carried-fields-36.test.mjs`), `carried-fields` (1), `carried-save` (1), `enchanted-piece` (3), `furnace-walk` (1), `saved-game-extracted-here` (2), `saved-game-made-here` (6), `saved-game-meal` (4). These belong with slices 4 and 5.
- No skill grows the making of the two items yet (the pairs of „Praca przy piecu” are slice 7). Until then „Wytwórz” is open to a character with no predisposition, and „Naostrz” and „Przekuj” of these two greet the mage with „gałąź niewykupiona” instead of „robi to rzemieślnik”: `action-targets` (1), `repertoire` (1), `view/archetype-picks` (1), `view/furnace-pick` (1), `view/rule-picks` (1). Slice 7 has to turn these green; if it does not, they are a real gap.
- `content-identifiers` (1, tripwire): `ENTRIES` in that test lacks `ironPickaxe` and `breastplate`. Whoever has the lists (slice 6/6b) adds them; until then the invariant does not scan for the two names.
- `view/worn-coverage` (2): the breastplate has no layer on either archetype (the drawings).

## Own-work check

The requirement most likely unmet: "a tool of extraction". Extraction and price code pick the tool by marks, and `extractionTool()` takes the first such item (the kilof). Check: a test runs „Odłup” with the iron pickaxe in the hand; it takes hold and wears it by 10. It passed. The price shown for it still names the stone kilof (slice 7, the extraction price).

## Walk in the running product

Windows 11, Playwright CLI (Chromium, headless), `scripts/local-start.mjs` at https://127.0.0.1:61612, on a composed state: a craftsman on „Zbocze — stary piec” standing at the cold furnace, the two items not yet discovered.

| Case | By what | Verdict |
| --- | --- | --- |
| A lighting reveals both | screen of the map run | pass: „Odkryto: Napierśnik, Żelazny kilof.”; before it the rules read „jeszcze nieodkryte” |
| Breastplate made at the burning furnace in 40 min, takes 6 ore and 2 hides | screen | pass: „1 × napierśnik”, 4 ore left |
| Iron pickaxe is not started when the furnace has too few minutes left | screen | pass: after the breastplate, 20 min left, not made until a second lighting |
| Iron pickaxe made after the second lighting, takes 4 ore, 1 stick, 1 rope | screen | pass: „1 × żelazny kilof” |
| Side observation | console | no console errors after the walk started; one console error on the login page before sign-in, not looked into |

Not checked: the icons and words of the two pieces on „Postać”, the chest and „Wiedza” (no screenshot inspected there); a phone layout. Left to later slices: armour in combat and warmth (8), extraction price and tree (7), pictures on the figure.

## Concerns and errors outside this slice

- `src/browser/view/gear-lines.ts` `kindNumbers`: an armour piece falls into the weapon branch and would read its missing `damage` wherever a breastplate piece is described. Read in code, not seen on a screen. `view/knowledge-facts.ts` `gearParts` gives an armour row nothing. The view slice must handle `armour`.
- `src/browser/sim/furnace.ts` `reforgePieceRefusal` says „za małe zużycie: N z M ciosów” also for the iron pickaxe, whose wear is in uses. The file is not in this slice's *Change*.
- `foundations/decisions.md:9440` (D-998) says the first lighting brings „Dołóż do pieca” and the sword; `:15383` (D-469) lists the numbers of a kind as weapon, clothing, shield or tool, without armour. Neither is changed here; the plan's *Foundation entries* or the orchestrator decides.

## Choices

- `ironPickaxe` stands after `pickaxe` in the items, so `extractionTool()` keeps the stone one until slice 7. Rejected: beside the sword. Cost if wrong: the price names the other tool.
- The description of the iron pickaxe (the task gives none): „Żelazny kilof, który odłupuje rudę i długo wytrzymuje.” Cost if wrong: one string.
- The mark is named `armour`, its numbers in the order reduction, insulation, blows (only blows is drawn, so the order moves no draw).
- Version 37 is provisional, to be renumbered at the merge with the camp work, as the plan says.

## Reach beyond the dispatch

`revealing-events.ts`, `understanding.ts`, `program.ts`, `gear-lines.ts`, `knowledge-facts.ts`, `worn.ts` (passages, to see who reads the marks); `the-way` skill files of environment facts and invariants, and the invariant icon-credits (for the two title facts); the two icon pages on game-icons.net and their web.archive.org captures.

## Other places that state what changed

Searched: "clothing and (of) the shield", "clothing, of (a) shield", "those of clothing". Changed: the comments in `items.ts`, `items-worn.ts`, `pieces.ts`. Only named: the D-469 sentence above and its quotes in `tests/sim/pieces.test.mjs:369`, `saved-game-pieces.test.mjs:785` and on, `hatchet.test.mjs:54`; test names listing the kinds in `data.test.mjs:1699` and `pieces.test.mjs:63`. No repeated code was taken over.

## Working copies

`.runs/executor-3/` (state composer, logs, screenshot) and in it the base worktree `.runs/executor-3/base` with a `node_modules` junction: junction removed, worktree removed and pruned, directory deleted. `.playwright-cli/send-state.js` removed. Browser closed, local start stopped.

## Unread material

`guidelines/testing.md`: read only from its start to the middle of the rule "Behaviour, not implementation". `tests/sim/forge.test.mjs`: the first 140 lines. Everything else named was read by the named ranges or whole.

## Searches not found or unclear

none
