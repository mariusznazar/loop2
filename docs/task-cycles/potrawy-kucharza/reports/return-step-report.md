# Report — the return step

## Status
done with concerns (see "Concerns").

## Commit and files
`54e9afc19` docs: leave unchecked in the dish decisions only what no test holds, and name the cooking where sources and places are listed

| File | + | - |
|---|---|---|
| foundations/decisions.md | 50 | 70 |
| src/browser/sim/types.ts (comment) | 1 | 1 |
| src/browser/view/rule-picks.ts (comment) | 2 | 2 |
| tests/sim/camp-cooking-pick.test.mjs | 3 | 0 |
| tests/sim/camp-programs.test.mjs | 2 | 0 |
| tests/sim/cooking-run.test.mjs | 6 | 0 |
| tests/sim/cooking-start.test.mjs | 4 | 0 |
| tests/sim/cooking-tree.test.mjs | 13 | 0 |
| tests/sim/dish-effect.test.mjs | 4 | 0 |
| tests/sim/saved-game-dish.test.mjs | 12 | 1 |
| tests/view/camp-cooking-pick.test.mjs | 1 | 0 |
| tests/view/cooking-scene.test.mjs | 1 | 0 |
| tests/view/knowledge-facts.test.mjs | 1 | 0 |

## What was corrected
- *Verification* now names only what no test holds, and the matching pairs of examples are gone: D-58, D-196, D-376, D-387, D-479, D-495, D-496, D-289, D-290 (back to what they said before the change, or less); D-344, D-450, D-988, D-1004, D-1005, D-1009, D-1017, D-1024, D-1025, D-1026, D-1027 (`none`).
- Missing `decision:` lines added where a test held a sentence without one (D-289, D-318, D-344, D-380, D-387, D-487, D-495, D-496, D-992, D-1004, D-1005, D-1024, D-1026).
- Two tests claimed or missed a part; fixed: the meeting-of-the-cook test (cooking-tree) quoted the condition „Działanie potrawy” but never asserted it; the new-map-run test (saved-game-dish) now sends a character with a working camp dish.
- Binding sentences added: D-487 (a dish comes from „Ugotuj”), D-318 (the two cookings lead to the campfire; the old "at every other action it stays" had become false).
- Comments: `cookPot` in types.ts cites D-1026 (the Minor left by the review of the fix); the list in rule-picks.ts of actions with no note names the cookings.

## Entries marked `the cycle's` by this step, with the added text word for word
- D-487, new paragraph: „A dish comes from „Ugotuj” on a burning campfire too, with the pieces of its dish (D-1023), and the game computes this from the game's data as well.” *Relations* gains D-1023; *Rejected* gains "for the cooking of a dish, what was weighed is unknown". Meaning (Polish): potrawa pochodzi też z „Ugotuj” na płonącym ognisku i gra liczy to z danych.
- D-318, new paragraph: „With „Ugotuj” and „Ugotuj garnek” it goes to the place of the campfire too.” *Rejected* gains "for the place of the two cookings, what was weighed is unknown". Meaning: przy gotowaniu postać idzie do ogniska.
- D-1023, pair rewritten for the one unchecked part: complies "a new dish that slows hunger for longer than the soup and gives less satiety, so that each of the two is the better one somewhere"; violates "a new dish with more satiety than the soup, a stronger and longer slowing of hunger and the same ingredients".
- D-992, unchecked part is now the load; pair: complies "a saved game state with a camp rule „Ugotuj — zupa jagodowa” loading"; violates "the load refusing that document".
- D-1028, pair rewritten for the screen part: complies "the card on Siedziba and the header card of the screen Postać showing the working soup at the end of the line of D-447"; violates "a screen that writes what a character with a working soup does at the camp and leaves the soup out".

## Where each settlement went
| Row | Place |
|---|---|
| 1, only the dish eaten last works | D-1023 |
| 2, the fire of a cooking and the try on embers | D-1024 |
| 3, dishes counted, no numbers of their own | D-1025 |
| 4, every character has „Działanie potrawy” | D-376 |
| 5, the meeting of the cook reveals the cooking | D-1017 (the column says D-121, whose last paragraph gives the cook's part to D-1017) |

Environment facts (three icon titles) and `icon-credits` were already written. No new glossary term, fact or part of the map: the change rests on no further outside source, and the foundation check reports no unclaimed file.

## Parts and their checks
| Part | Held by |
|---|---|
| D-1023 no dish is best for everything | unchecked |
| D-1023 last dish works, numbers, minutes on map and camp | tests/sim/dish-effect, dishes-data, camp-cooking |
| D-1024 all | tests/sim/cooking-start, cooking-run, camp-cooking, campfire-embers |
| D-1025 all | tests/sim/dishes-data |
| D-1026 all | tests/sim/cooking-tree, cooking-start, cooking-run, camp-cooking-pick |
| D-1027 all | tests/view/body-row-dish |
| D-1028 the words of the line | tests/view/camp-lines |
| D-1028 a screen showing it | unchecked |
| D-58 brew sentence | tests/sim/dish-effect |
| D-387 no-working-dish sentence | tests/sim/dish-effect |
| D-1005 new sentence | tests/sim/camp-cooking, saved-game-dish |
| D-196 the pot in a camp program, passed over after reset | tests/view/camp-cooking-pick |
| D-479 cooking sentences | tests/sim/cooking-tree, archetypes |
| D-495, D-496 „Gotowanie” | tests/sim/cooking-tree |
| D-1017 cooking paragraph | tests/sim/cooking-tree |
| D-376 „Działanie potrawy” | tests/sim/dish-condition |
| D-992 the two cookings, the condition, the descriptions, the program check | tests/sim/camp-programs, tests/view/camp-programs |
| D-992 the load counts them | unchecked |
| D-244 makers include cookings | tests/sim/waited-things |
| D-1004 cooking paragraph, dish eaten last | tests/sim/camp-cooking-pick, camp-cooking |
| D-1009 portions | tests/sim/camp-cooking, tests/view/camp-report |
| D-289 reason of the pot | tests/view/camp-cooking-pick |
| D-290 places | tests/view/rule-picks, program-editor |
| D-988 the two suggestions | tests/view/action-suggestion |
| D-450 working dish | tests/view/body-row-dish |
| D-344 replaced dish | tests/view/chronicle-dish, tests/sim/dish-effect |
| D-487 new sentence | tests/view/knowledge-facts |
| D-318 new sentence | tests/view/cooking-scene |

## Checks
| Check | Exit |
|---|---|
| `node --test --test-concurrency=2` on the 10 changed test files, through heavy.py | 0, 122 pass, 39 s |
| `npx prettier --check`, `npx eslint` on the changed `.ts`/`.mjs` files | 0, 0 |
| `foundation_check.py` after the commit | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |

Not run: `npm test` (CI is the gate), the other tests, a build (the two source edits are comments; the tests ran against the worktree's existing `dist/`). The added assertions were not seen failing; none is an invariant's test.

## Own-work check
Requirement most likely missed: a *Verification* saying `none` while some part has no test. Check: each cleared entry's added sentences were compared with the assertions of the test carrying the line, which found the two weak tests named above; both now pass with the stronger assertions.

## Walk
The change of this step alters no behaviour a user sees: foundation text, test lines and comments only.

## Concerns
- D-363 lists the actions whose price the target gives and does not name the cookings. Adding them puts it over the 600-word limit (the shortest sentence tried gave 604). Left as it was: its general rule (no price at the cell of such an action) still holds for them.
- D-306 is also left as it was: „at a target of any other action, a target stands with no note” already covers the cookings, and naming them put it over the limit too.
- D-455 lists actions that take pieces from the backpack without the cookings; left, since that list already omitted others before this change and no cooking ingredient can be in the gear.

## Other places that state what changed
Searched in the binding sentences of the foundation: „Wytwórz”, random generators, embers, making, recipe, food, the count of character skills, save versions. Changed: D-487, D-318, the two comments. Left, with the reason above: D-306, D-363, D-455. D-22, D-71, D-380, D-416, D-478, D-720, D-1006, D-1008 were read and still hold. No code taken over.

## Reaches beyond the dispatch
`.the-way/elements/decisions/template.md` and `skill/SKILL.md`, `task-cycle/skill/foundation_step.md`; decisions found by search (D-22, D-71, D-306, D-318, D-363, D-380, D-455, D-487, D-1006, D-1008); the changed test files, to see what they assert.

## Working copies
`.runs/return-step/` in the worktree held helper scripts and a log; removed.

## Unread material
The plan's slice 1 was not opened: the temporary pairs were found from the diff of the log. Of the test files cited for entries, those of `conditions`, `data`, `program-editor`, `rule-picks`, `camp-report`, `waited-things`, `campfire-embers` and `camp-lines` were read by their `decision:` lines or in part, not whole. `.runs/task-cycles/potrawy-kucharza/reports/common.md`, the task and both review reports were read whole.

## Searches not found or unclear
none
