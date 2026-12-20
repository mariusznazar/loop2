# Report of the fix of the whole-change review — Wiedza (`make-change`, "the fix of a review's findings")

**Status:** done with concerns (Minor 10, 15 and 22 contested; the two Prettier failures of the reviewed head were fixed at the coordinator's request in `ff5ecc5d`).

Worktree `the task's worktree`, branch `task/wiedza`, from `189f0ce6`. `.the-way` at the pinned commit.

## Commits (`189f0ce6..HEAD`)

| Commit | Findings |
|---|---|
| `9fb90b67` | B1 |
| `57dd23e1` | B3 |
| `d08655b8` | B2, Minor 17 |
| `033e54ac` | B4, Minor 12 (stylesheet comments and the test title), 13, 14, 16 |
| `5d7d02b2` | Minor 1, 2, 3, 4, 5, 6, 9, 18 |
| `9e62d207` | Minor 11 |
| `8251c439` | B5, B6, Minor 7, 8, 19, 20 |
| `479f426d` | Prettier layout of `knowledge-screen.css`, which my edit of 013 had left unformatted |
| `ff5ecc5d` | Prettier layout of `src/browser/styles.css:1005` and `tests/view/knowledge-controls-look.test.mjs:88` (formatting only, diff read: 6 lines added, 2 removed, no token changed) |

## Each finding

- **B1 fixed.** `stryker.config.json` lists `tests/sim/understanding-order.test.mjs` after `tutorial.test.mjs`. Check: `npm test -- tests/quality/test_mutation_test_selection.py` exit 0 (it failed at the head).
- **B2 fixed.** `creatureFacts(id, solvedMaps)` now takes the solved maps as a required argument. `KnowledgeCard`, `KnowledgeKindTab` and `createKnowledgeKindTab` take a required `solvedMaps`, and `KnowledgeScreenView` passes `props.state.solvedMaps`, so the card draws only the maps `canSendMap` opens. I read the data first (`src/browser/sim/data/maps.ts`): every map that names the wolf has an `opensAfter`; with `forestEdge` and `forest` solved only „Las — głębiej” opens; the fox's „Las — jar” opens after `forestPack`. The wrong tests were rewritten: `tests/view/knowledge-card.test.mjs` (wolf with `["forestEdge","forest"]` gives „Las — głębiej”; fox with none gives no „Skąd”), `tests/view/knowledge-card-facts.test.mjs` (wolf, fox with their open maps, fox with `[]`), `tests/view/knowledge-kind-tab.test.mjs` (the new argument). A new case in `tests/view/knowledge-view.test.mjs` goes through the state: the card of the wolf in the view names „Las — głębiej” for those solved maps and no „Skąd” for a new game. Walk: in the running game with that state the card of „Wilk” read Skąd „Las — głębiej”, Łup „1 skóra wilka, 1 kieł wilka”.
- **B3 fixed.** The copy `itemFacts` of `chest-lines.ts` and its type `ItemFact` are gone. `ItemDetails` (`item-details.tsx`) draws `itemFacts(item).facts` of `knowledge-card-facts.ts`, the function the card takes. The one changed sentence of the chest, which `tests/view/item-details.test.mjs` (the club) quoted: the origin line of the club reads „Wytwórz (1 kamień, 1 patyk, 1 sznur)” with a no-break space between each number and its noun, as the card reads it. That test was re-pointed to the new words. The two tests of `chest-lines.test.mjs` that tested the removed function went: the stick case is already in `knowledge-card-facts.test.mjs` („an item shows where it comes from…”), the all-items case moved there (`for each item the pairs are the lines the screen Wiedza writes…`, comparing with `itemOrigins`/`itemBaseValues`, the no-break space normalized on both sides). New in `item-details.test.mjs`: for every item the facts of the chest's details and of the card are equal word for word (line `decision: D-503`). Checks: the three files named by the handoff and `headquarters-screen.test.mjs`, `chest-pieces.test.mjs` pass.
- **B4 fixed.** `.button.thing-tile` takes `gap: var(--space-s)` and `padding: var(--space-m) var(--space-s)` (8 px, 12 px 8 px). Walk, measured in the running game at 1280 px: padding `12px 8px`, gap `8px`, tile 135 × 88 px, grid gap `8px`.
- **B5 fixed.** D-421: „the columns of Programy and Wiedza with their `@media`” is now „the columns of Programy with their `@media`”, and „besides those columns” is „besides that column”. No other file states it (search below).
- **B6 fixed.** D-499, *Verification*: the clause `tests:` now holds „the step of the tutorial on `panel` framed in `accent`, through the real stylesheet”; the comparison by an agent keeps the window of the tutorial, its small heading and the chip. The pair's example „a hint of the tutorial framed in `accent`” (held now) became „the window of the tutorial framed in `accent`”. The test `tests/view/tutorial-step.test.mjs` („the frame holds the small heading in `text-label` …, on `panel` framed in `accent`”) carries a line `decision: D-499` quoting the sentence „As a line or a frame that is no text, `accent` stands under the chosen tab …”. `foundation_check.py`, 0 errors.
- **Minor 1, 6 fixed** (`src/browser/sim/types.ts`: the comment of `knowledgeSeen` says a new game starts it at what its Understanding holds and only `enterKnowledge` changes it afterwards; the doc of `pausedForTutorial` names bringing the hints back).
- **Minor 2 fixed** (`guidelines/testing.md`: „pięciu kluczy”). The four view guideline files: 126 840 estimated tokens (characters / 2.5), at most 127 000.
- **Minor 3 fixed** (`tests/sim/knowledge-seen.test.mjs`: „longer than the count of a new game”). **Minor 4 fixed** (`tests/sim/saved-game-pieces.test.mjs`: the chain of versions is gone). **Minor 5 fixed** (`tests/sim/tutorial.test.mjs` header).
- **Minor 7, 8 fixed** (D-519: the path and the test name left the clause `tests:`; „takes the mark off a map run that carries it”; the line `decision: D-519` at `tests/sim/hints.test.mjs:585` re-pointed to the new sentence).
- **Minor 9 fixed** (`knowledge-trees.tsx` writes `{NEW_PLAQUE_WORD}`, imported from `controls/react-button.js`).
- **Minor 10 contested.** The finding: „`src/browser/view/knowledge-kind-tab.tsx:162-186`, `createKnowledgeKindTab`, a React root boundary of its own, has no user in the product (only `tests/view/knowledge-kind-tab.test.mjs` calls it; the view renders `KnowledgeKindTab` directly), and `src/browser/view/knowledge-screen.tsx:45-62` is a pass-through of `createKnowledgeView` with no behaviour of its own. Code kept for tests and a duplicated boundary (WAY-420); structure, under the size threshold.” My evidence, word for word: `createKnowledgeKindTab` and `createKnowledgeScreen` are the boundary every screen of the view is built behind (`guidelines/coding-browser-module.md`); the page reaches Wiedza through `createKnowledgeScreen`, so it is no pass-through without a user. Removing the kind-tab boundary means rewriting the 16 cases of `knowledge-kind-tab.test.mjs` onto the component; the finding itself says structure, under the threshold. Goes to the request's list.
- **Minor 11 fixed.** `description`, `origins` and `values` left `KnownThing`; the module comment of `knowledge-lines.ts` names what a tile carries now; the test that read them („an action and a creature give no line of where they come from …”) went, the helper `tile` of `knowledge-kind-tab.test.mjs` lost the three fields. No other file read them (search below).
- **Minor 12 fixed.** The comment over `.button, .select-list, .input-field input` counts fourteen looks and names the tile of a thing; the comment over `.knowledge-tree-row` says `text-label`; the title of the case of `tests/view/tutorial-step.test.mjs` reads „…only where most of its element stands out of the window…”.
- **Minor 13 fixed.** `--knowledge-tile-min` is out of `tokens.css`; the grid takes `minmax(118px, 1fr)` in `knowledge-screen.css` (the styleguide already says „wymiar poza D-43”).
- **Minor 14 fixed.** `.knowledge-kind-body.with-card` takes `380px`; the comment says it is a dimension of this layout no token holds; the styleguide rule of the screen Wiedza (`guidelines/styleguide-browser-view.md`, the rule on the card beside the grid) now says „szeroka na 380 px, jak na makiecie, wymiar układu bez tokena” instead of naming `--map-side-column-width`. I edited that one sentence in the file directly (the skill `maintain-styleguide` leads a refinement with the human and not a one-sentence fix); say so if you want it through the skill.
- **Minor 15 contested.** The finding: „`.knowledge-view { --knowledge-bar-height: calc(var(--tab-height) + var(--space-xs)); }` repeats the sum `styles.css` gives as `--tab-bar-height` in the phone layout; the two drift if the bar's makeup changes.” My evidence, word for word: The two sums differ: `--tab-bar-height` exists only inside `@media (width < 1280px)` and is built from `--touch-target-min`; the sum of `.knowledge-view` is the computer layout's, built from `--tab-height`, which no shared variable holds, and the card beside the grid stands only in that layout. Reusing the phone variable would give 48 px + 4 where the bar is 52 px + 4, and a shared one for the computer layout means a change of `styles.css`, outside the findings. I corrected the comment that called it the same sum.
- **Minor 16 fixed.** `.knowledge-step` has `min-width: 80px` and `text-align: center`; the gap beside the card is `--space-l` (16 px). Walk: step tiles 102 px wide, `text-align: center`; the gap between grid and card `16px`, card `380px`.
- **Minor 17 fixed.** `tests/view/knowledge-view.test.mjs` names its data by id (`explore`, `stick`, `berry`, `wolf`, `exploration`, `smallItemGathering`); the imports of `ACTIONS`, `CREATURES`, `SKILLS` left.
- **Minor 18 fixed by naming.** The case is now „each of the listed functions that carry a game state through a game leaves the five lists as it found them” and the header of the file says the same; making it reach every export was beyond a Minor fix (the model is `tests/invariants/test_simulation_inputs.py`).
- **Minor 19 fixed.** D-535: the kitchen-sink page left the clause `tests:` (no test holds it) and stands in the comparison by an agent as „the tile and its states drawn on the kitchen-sink page”.
- **Minor 20 fixed.** In `tests/view/shared-controls.test.mjs` the line `decision: D-499` left the case that checks the DOM of the chosen pick cell and stands on the case „… is framed in selected, and its dot is in accent”, beside its `decision: D-329`.
- **Minor 21, covered by the walk, no new case.** In the running game (Chromium by Playwright CLI, `https://127.0.0.1`, 1280 and 360 px page areas): no name cut and the page not scrolling to the side (19 tiles, `overflow-wrap: break-word`, the longest „Wytwórz — ognisko” in two lines); the tile under a real pointer (`hover`) has the same background, frame colour, frame width and text colour as at rest; the dot of a tab is 7 px wide at `font-size: 0` and the accessibility snapshot reads „Czynności Coś nowego 19”, so the words reach a reader. None of these is a case in the suite; a jsdom case cannot read them, so the evidence stays in this report.
- **Minor 22 contested.** The finding: „the tab infers the kind of a thing from its key across `ACTIONS`, `ITEMS` and `CREATURES` and resets the pick by the kind of the first tile; it works because the lists share no key, but a `kind` passed from the view (or a `key` on the tab) would not rest on that.” My evidence, word for word: The tab infers the kind from the key, which works because the lists share no key: the 28 items' keys, the actions', the creatures' and the campfire's are 58 distinct keys (counted from the built data). A `key` on the tab in the view or a passed `kind` would change the boundary `createKnowledgeKindTab(tiles)` and the case that holds the reset by `update`. Not a defect of today; goes to the request's list.

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/quality/test_mutation_test_selection.py` | exit 0 |
| `npm test -- tests/view/{chest-lines,item-details,knowledge-card-facts,knowledge-card,knowledge-kind-tab,knowledge-view,knowledge-lines,knowledge-facts,knowledge-trees,knowledge-entering,knowledge-controls-look,shared-controls,tutorial-step,headquarters-screen,chest-pieces}.test.mjs` | each exit 0, 0 failed |
| `npm test -- tests/sim/{understanding-order,tutorial,knowledge-seen,saved-game-pieces,hints}.test.mjs` | each exit 0 |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (with test citations) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK (after `ff5ecc5d`; before it, 1 failure of `test_prettier_source_format`) |
| `npm test -- tests/view/knowledge-controls-look.test.mjs` | exit 0, 6 passed |
| the full gate | not run (held back) |

## Own-work check

Requirement most likely not met: D-416 „the open maps it attacks on” for a creature, after the wiring through three files. The check: the view case „the card of a creature names the open maps its attackers stand on, as the solved maps of the state open them” (state with `solvedMaps: ["forestEdge","forest"]` reads exactly „Las — głębiej”; a new game reads no „Skąd”); the same read in the running game with that state. Both showed it. Mutation in the head: a card that ignores `solvedMaps` would show 18 maps and fail the view case; a facts function that filters by the wrong prerequisite fails the fox case („Las — jar” only after `forestPack`). B3's break: a second copy of the facts differing in the no-break space fails the new case over all 28 items.

## Walk (the fix repeats none; what I measured because findings 4, 16, 21 and 2 change what the player sees)

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:<port>`, a made-up account at `example.test`, a composed state (the script of `.claude/skills/loop2-play/compose-state.mjs` with `solvedMaps` and zeroed `knowledgeSeen`, which `loadSavedGame` accepted). Measured by reading the page, no screenshot kept or shown (none requested). At 1280 px: tile padding `12px 8px`, gap `8px`, 135 × 88 px, grid gap 8 px, card column 380 px with 16 px between; step tiles `min-width: 80px`, centered; the creature card as above. At 360 px (resize only, no touch): three columns, no name cut, no scrolling to the side. Not checked: touch, the sheet of the card in the phone layout (no finding changes it), a screenshot.

## Unread material

None of the dispatch's. Of the files I changed I read whole those I edited with a tool except `tests/view/knowledge-view.test.mjs` (read to line 140 and the cases I changed, and `tests/view/shared-controls.test.mjs` (read only the two cases at 2758–2820)); `foundations/decisions.md` I read as the entries D-421, D-499, D-519, D-535 whole.

## Searches not found or unclear

- The mockup `wiedza.html` is not in the worktree; I read it at `the mockup of the screen Wiedza in the ignored working directory of the main checkout` (main checkout). The findings name it as `makiety_interfejsu/wiedza.html`.
- `.the-way/product-guidelines/styleguide/SKILL.md` is a method for a refinement with the human; no method for a one-sentence change of the styleguide in a fix (named under Minor 14).

## Reaches beyond the dispatch

`.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `template.md`, `elements/common/way_of_working.md`, `rules.md` (read whole, for the decisions); `.the-way/task-cycle/change/{fix,walkthrough,ui_check}.md`; `.claude/skills/loop2-play/SKILL.md`; `guidelines/coding.md`; `.runs/ui-makiety/wiedza.html` lines 8–14, 58–76, 116–122; `foundations/invariants.md` `understanding-order` entry; `.runs/task-cycles/wiedza/plan.md` (the *Choices* about spacing and layout dimensions).

## Working copies

`.runs/executor-fix/` (compose script, state, measuring scripts, the log of the local start) and `.playwright-cli/` stood in the worktree; both removed, the browser closed and `npm run local:stop` ended the start ("Local starts stopped: 1").

## Other places that state what changed

- `itemFacts` of the chest (B3): searched `itemFacts`, `ItemFact` over the tracked files outside `.the-way`; users were `item-details.tsx`, `item-details.test.mjs`, `chest-lines.test.mjs`; all changed.
- Solved maps for the card (B2): searched `creatureFacts`, `KnowledgeCard`, `KnowledgeKindTab`, `createKnowledgeKindTab`; callers were the view, the tab and four tests; all changed. `sendMaps` keeps its optional argument for `catalog-lines.ts` and `maps-screen.tsx`, which this fix does not touch.
- The columns of Wiedza in the shared stylesheet (B5): searched the words „columns of Programy and Wiedza”, „kolumny … Programy i Wiedza” and `knowledge-areas` over the tracked files; the only place stating it was D-421; `tests/view/knowledge-view.test.mjs:229` asserts the absence of `.knowledge-areas`, as it should.
- The width of the card and `--knowledge-tile-min` (Minor 13, 14): searched both names and `map-side-column-width`; `guidelines/styleguide-browser-view.md` (changed), `knowledge-screen.css`, `tokens.css`; `maps-screen.css` keeps the token for the page of a map.
- The fields of the tile (Minor 11): searched `origins`, `description`, `.values` in the tests and the view; changed.
- The plaque's word (Minor 9): `NEW_PLAQUE_WORD` stands in `react-button.tsx` and is imported by `item-details.tsx` and `knowledge-trees.tsx`; the word „nowe” stands elsewhere only in tests and in the quotations of decisions.
- „thirteen looks” (Minor 12): searched the phrase; only the comment of `styles.css`.

## Defects left uncorrected

none. (The two Prettier failures at `src/browser/styles.css:1005` and `tests/view/knowledge-controls-look.test.mjs:88` are fixed in `ff5ecc5d`. In the first draft I also noted a remark about the plan's *Choices* and the styleguide rule on 118 px and 380 px; on reading both again they agree — the rule gives 380 px as a layout dimension, no token — so there is no defect.)

## Choices

- `solvedMaps` is a required argument all the way down, not an optional one: the default „every map” was the defect (the cost if wrong: one more argument in the callers, which are four tests).
- The gap beside the card is `--space-l`, the step of the scale that is 16 px, not a literal.
- For B3 I kept the card's function and removed the chest's, not the other way round: the card's already carries the no-break space the mockup's narrow column needs, and D-503 says the details give the facts as Wiedza gives them.
- The question of a migration or an irreversible operation: none; the saved game load was not touched.
