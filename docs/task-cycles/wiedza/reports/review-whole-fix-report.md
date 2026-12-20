PASS ff5ecc5dbf03cfec37147d2ca76cdfc346dca09d

# Review of the fix of the whole-change findings — Wiedza (`review-change`, the fix)

- Fix range: `189f0ce6..ff5ecc5d`, 9 commits (`9fb90b67`, `57dd23e1`, `d08655b8`, `033e54ac`, `5d7d02b2`, `9e62d207`, `8251c439`, `479f426d`, `ff5ecc5d`). `git rev-parse HEAD` = `ff5ecc5dbf03cfec37147d2ca76cdfc346dca09d`, the head given.
- Bounds: the findings file `reports/whole-fix-findings.md` (B1–B6 and Minor 1–22 of my review of the whole change), the fix report `reports/executor-fix-report.md`, and the fix diff (`.the-way/task-cycle/review/fix.md`).
- Counts: blocking findings fixed 6 of 6; none remains; no new Critical or Important finding. Minor: 18 fixed, 1 withdrawn (15), 2 kept and remaining (10, 22), 1 new (N1).
- One-line check result: all focused checks pass, among them `tests/quality/test_mutation_test_selection.py`, which failed before the fix; `foundation_check.py` (with test citations) 0 errors; `check_instructions.py` 0 errors, 0 warnings; the full gate (`npm test` with no file) was not run (held back), so nothing but these focused runs has checked this head.

## The blocking findings

- **B1 — fixed.** `stryker.config.json` lists `tests/sim/understanding-order.test.mjs`. `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0 (exit 1 at `189f0ce6`).
- **B2 — fixed.** `creatureFacts(id, solvedMaps)` takes the solved maps as a required argument (`knowledge-card-facts.ts`), and `KnowledgeCard`, `KnowledgeKindTab` and `createKnowledgeKindTab` take them as a required prop; `KnowledgeScreenView` passes `props.state.solvedMaps` (`GameState.solvedMaps`, `src/browser/sim/types.ts:729`). The card now draws only the maps `canSendMap` opens. The tests that asserted the wrong behaviour were rewritten with values written out from the data (wolf with `forestEdge` and `forest` solved: „Las — głębiej”; fox with none: no „Skąd”; fox after `forestPack`: „Las — jar”), and a new case of `tests/view/knowledge-view.test.mjs` goes through the state into the card beside the grid, so a view that dropped the solved maps would fail it. The default „every map” stays only in `sendMaps` for its callers outside Wiedza, which no finding concerned.
- **B3 — fixed.** The copy `itemFacts` of `chest-lines.ts` and its type are gone; `ItemDetails` draws `itemFacts(item).facts` of `knowledge-card-facts.ts`, the function the card takes, so one function gives both. The test of the club now reads the origin with no-break spaces; a new case of `tests/view/item-details.test.mjs` compares, for every item, the facts the chest's details draw with those the card draws; the all-items comparison with the lines of `knowledge-facts.ts` moved to `knowledge-card-facts.test.mjs` with the no-break space normalized on both sides, which is the one difference the change makes. The removed cases of `chest-lines.test.mjs` tested only the removed function (rule „Changing an existing test”: the cause is the removal, named in the report).
- **B4 — fixed.** `.button.thing-tile` takes `gap: var(--space-s)` and `padding: var(--space-m) var(--space-s)` — 8 px and 12 px 8 px, as `wiedza.html:68` and the plan's *Choices* give. No test reads it (none read it before); the fixer measured 12 px 8 px and 8 px in the running game.
- **B5 — fixed.** D-421 now says „the columns of Programy with their `@media`” and „besides that column”; it agrees with `src/browser/styles.css`.
- **B6 — fixed.** D-499's clause `tests:` names „the step of the tutorial on `panel` framed in `accent`, through the real stylesheet”, the agent's comparison keeps the window, its small heading and the chip, and the pair's example became „the window of the tutorial framed in `accent`”. `tests/view/tutorial-step.test.mjs:388` carries a line `decision: D-499`; `foundation_check.py` accepts it.

## The Minor findings

| # | State | Evidence |
|---|---|---|
| 1 | fixed | `src/browser/sim/types.ts:708` names the new game and `enterKnowledge`. |
| 2 | fixed | `guidelines/testing.md:174` „pięciu kluczy”. |
| 3 | fixed | the comment over `GROWN` no longer says „by one thing”. |
| 4 | fixed | `tests/sim/saved-game-pieces.test.mjs` names the versions by range, no chain. |
| 5 | fixed | `tests/sim/tutorial.test.mjs` header names bringing the hints back. |
| 6 | fixed | the doc of `pausedForTutorial` names bringing the hints back. |
| 7 | fixed | D-519's clause `tests:` holds no path and no test name. |
| 8 | fixed | D-519 „takes the mark off a map run that carries it”; the line `decision:` at `tests/sim/hints.test.mjs:585` follows it. |
| 9 | fixed | `knowledge-trees.tsx` draws `NEW_PLAQUE_WORD`. |
| 10 | contested; **kept**, remains (Minor) | The fixer's evidence holds for `createKnowledgeScreen`: it is the boundary the page uses, and I withdraw that half. It does not answer the other: `createKnowledgeKindTab` (`src/browser/view/knowledge-kind-tab.tsx:174-196`) still has no user in the product — only `tests/view/knowledge-kind-tab.test.mjs` calls it, the view renders `KnowledgeKindTab` — and `createKnowledgeView` stays a second boundary of the same screen reached only through `createKnowledgeScreen` and the tests. The cost of moving 16 cases is a reason to leave it, not evidence that it is used. Structure, under the threshold; it blocks nothing. |
| 11 | fixed | `KnownThing` holds key, icon and name; the module comment says so; no reader of the removed fields was found. |
| 12 | fixed | the comment over `.button` counts fourteen looks with the tile of a thing; the tree-row comment says `text-label`; the test title of `tutorial-step.test.mjs:792` matches the behaviour. |
| 13 | fixed | `--knowledge-tile-min` is out of `tokens.css`; the grid takes `minmax(118px, 1fr)`; `test_browser_view_token_values.py` and `test_design_token_sources.py` pass. |
| 14 | fixed | the card takes `380px`; the styleguide's rule of the card says „szeroka na 380 px, jak na makiecie, wymiar układu bez tokena”. The sentence was edited directly, not through `the-way-maintain-styleguide`; it now says what the code does, and the four guideline files measure 126 840 tokens by the fixer's count, within Q6. I see no need to send one true sentence through the skill. |
| 15 | contested; **withdrawn** | The fixer's evidence holds: `--tab-bar-height` is `calc(var(--touch-target-min) + var(--space-xs))` and exists only in the phone layout (`src/browser/styles.css:1746`), while the card's sum is the computer layout's `--tab-height` + `--space-xs`; they are not the same sum, and the comment that called them so was corrected. |
| 16 | fixed | `.knowledge-step` has `min-width: 80px` and `text-align: center`; the gap beside the card is `--space-l` (16 px). |
| 17 | fixed | `tests/view/knowledge-view.test.mjs` names its data by identifier. |
| 18 | fixed | the case and the header now say „each of the listed functions”, which is what the test holds. |
| 19 | fixed | D-535's kitchen-sink part moved from the clause `tests:` to the agent's comparison. |
| 20 | fixed | `decision: D-499` stands on the case that holds the dot in `accent` through the stylesheet. |
| 21 | fixed | the fix report gives the cases and verdicts the walk of slice 18 lacked (names not cut and no sideways scroll at 1280 and 360 px, the tile unchanged under a real pointer, the dot read „Czynności Coś nowego 19” in the accessibility snapshot). I did not repeat the walk. |
| 22 | contested; **kept**, remains (Minor) | The fixer's evidence (58 distinct keys in the data) confirms what the finding already said: correct today, resting on the lists sharing no key. It stays a note of polish and blocks nothing. |

## New in the fix

- **N1 (Minor)** — `src/browser/view/knowledge-screen.tsx:15`: the prop comment „The game state the screen draws; only its Understanding is read.” The fix made the view read the solved maps too and corrected the same comment in `knowledge-view.tsx:35`, but left this one; it is a place stating what the fix altered (WAY-420), graded Minor: a comment with no effect on behaviour.

Nothing else in the fix diff broke what it touched: no code made to pass a test was found (the new equality case of `item-details.test.mjs` compares two drawn components that now share one function — it guards against a second copy coming back, which is its stated purpose); the removed test cases each have their cause; `src/browser/sim/saved-game.ts` and the load are untouched by the fix, so the trust boundary stands as my probe of the whole change found it (each crafted count, key, `__proto__` and earlier version refused, nothing thrown).

## Declined to judge

- `--map-side-column-width` stays a token while the styleguide now calls the card's equal 380 px „wymiar układu bez tokena”: two readings of the same rule for two places, outside the fix's findings; no consequence for the player.

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/quality/test_mutation_test_selection.py` | exit 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (Prettier among them) | exit 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (with test citations) | „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | „0 error, 0 warn, 126 info” |
| `npm test -- <file>` for `tests/view/chest-lines`, `item-details`, `knowledge-card-facts`, `knowledge-card`, `knowledge-kind-tab`, `knowledge-view`, `knowledge-lines`, `knowledge-controls-look`, `shared-controls`, `tutorial-step`, `headquarters-screen`, `chest-pieces`, `knowledge-trees`, `knowledge-entering`; `tests/sim/understanding-order`, `tutorial`, `knowledge-seen`, `saved-game-pieces`, `hints` (`.test.mjs` each) | exit 0 each, 02:38:07–02:42:09 |
| A search for `only its Understanding is read`, `knowledge-tile-min`, `map-side-column-width` over `src`, `guidelines`, `tests` | N1; the token name gone; the map token only in `tokens.css` and `maps-screen.css` |
| `npm test` with no file | not run — held back by the human's instruction |
| A walk in a real browser | not run — the fixer's measurements are read as its claims; none of the findings' verdicts rests on a walk of mine |

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md`, read whole, as the method gives.
- `src/browser/styles.css:1746` (`--tab-bar-height`), to judge Minor 15; `src/browser/sim/types.ts:729`, to confirm the field the view passes.

## Working copies

- None made. The focused runs rebuilt the ignored `dist/`; `git status --short` is empty.

## Unread material

- The findings file was not opened as a file: its content is my own review's B1–B6 and Minor 1–22, which the coordinator's message names and the fix report quotes finding by finding; I judged each against my report.
- The fix diff was read whole for `src/`, `stryker.config.json`, `foundations/`, `guidelines/` (word diff) and the changed tests `item-details`, `knowledge-card`, `knowledge-card-facts`, `chest-lines`, `shared-controls`, `tutorial-step`, `knowledge-controls-look`, `understanding-order`, `saved-game-pieces`, `tutorial`; of `tests/view/knowledge-view.test.mjs`, `knowledge-kind-tab.test.mjs`, `knowledge-lines.test.mjs`, `tests/sim/knowledge-seen.test.mjs` and `tests/sim/hints.test.mjs` only the added lines (they were run).

## Searches not found or unclear

- A product user of `createKnowledgeKindTab`: not found (Minor 10 kept).
- Another place that still states the facts of the chest come from `chest-lines.ts`: not found.
