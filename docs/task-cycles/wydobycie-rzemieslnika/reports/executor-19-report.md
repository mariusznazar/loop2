# Report of slice 19

## Status

done with concerns

## Concerns

1. `tests/view/rule-pick-view.test.mjs`, one of the slice's Checks, has 2 failing cases (lines 411 and 481). Both expect `["Zbierz","Obchód","Wyrzuć"]` and get the list with „Odłup” and „Rozłup”. They fail the same way on the base (measured with my `src` changes reverted), since the actions were declared by an earlier slice, which no Goal of the plan announced. The file is not in this slice's Change, so I did not edit it. The fix is to add „Odłup” and „Rozłup” to the two expected lists.
2. My change makes a comment in `src/browser/view/scene-picture.ts:173-180` false: it says the rule sentence names no ore for „Odłup” and „Rozłup” (D-720), and it now does. The condition `action.kind === "chip" || action.kind === "split" || namesResource(action)` is also redundant now. The file is not in the Change.
3. `tests/view/program-editor.test.mjs` had four failing cases on the base, not the three the plan names. The fourth (line 1701, `actionFieldValue` of gather: expected „Zbierz”, shown „Zbierz — Patyk”) comes from slice 16 adding the price to the action's field (D-363). The file is in my Change, so I updated the expectation to what the row shows.

## Done

Commit `a355544d` (`feat: :sparkles: offer the ore as the target of Odłup and Rozłup in the pick of a rule`), 341 insertions, 10 deletions:

- `src/browser/view/rule-sentence.ts` (8 lines): the kinds that name a resource take `chip` and `split`; the comment says why (D-953).
- `src/browser/view/rule-picks.ts` (5 lines): the comment of `actionTargetPick` only.
- `tests/view/extraction-pick.test.mjs` (new, 193): ore as the one target of „Odłup” and „Rozłup”, not of „Zbierz” and „Obchód”, a target of „Idź” and „Tu leży mniej niż”; the written rule and its sentence; the mage greyed with „robi to rzemieślnik”; „Rozłup” with „gałąź niewykupiona” until „Rozłupanie” is bought; the chosen action with material and price.
- `tests/view/extraction-tree.test.mjs` (new, 129): the tree „Wydobycie” with five branches, the next-rank words, the splitting price, „Kilof — 24/30 użyć” and „Osełka — {n}/4 użyć” in the chest, the count of whetstones in the backpack, „Sprawne ręce” shortening the making of pickaxe and whetstone.
- `tests/view/rule-picks.test.mjs` (8 lines) and `tests/view/program-editor.test.mjs` (8 lines): expectations updated. Cause on the requirement side: the declared actions `chip` and `split` with extraction targets (D-953, D-290), and the price in the action's field (D-363). „Ruda” is removed from the two target lists of „Zbierz”.

In the Change but not changed: `character-skills.ts` (every text comes from the data), `chest-lines.ts` (today's functions give the words), `archetype-picks.test.mjs` and `character-skills.test.mjs`.

## Checks

Base (HEAD `99ba2ef6`): `rule-picks` 1 failing case, `program-editor` 4 failing cases, `rule-pick-view` 2 failing cases.

Test first: I wrote the source before the new tests, so I showed them failing by reverting `src` with a patch and re-applying it: `npm test -- tests/view/extraction-pick.test.mjs` exit 1, 4 failed and 1 passed (the branch case passes on the base). The sixth case (the chosen action) was added later and was not seen failing. The cases of `extraction-tree` hold behaviour that already existed and were not seen failing; no break-it check was made.

Final, `npm test -- tests/view/<file>.test.mjs`, one file each:

| File | Exit | Cases |
| --- | --- | --- |
| rule-picks | 0 | 15 passed |
| archetype-picks | 0 | 12 passed |
| extraction-pick | 0 | 6 passed |
| rule-pick-view | 1 | 15 passed, 2 failed (concern 1) |
| program-editor | 0 | 61 passed |
| character-skills | 0 | 22 passed |
| extraction-tree | 0 | 5 passed |
| knowledge-trees | 0 | 10 passed |
| chest-pieces | 0 | 5 passed |

Also:

- `npm run build` exit 0; then 26 view test files that mention „Zbieranie”, `badgeWords`, „Odłup”, `namesResource`, `"chip"` or `"ore"`, through `heavy.py --free 10`, concurrency 6: 559 cases, 557 passed, 2 failed (concern 1). Run before the sixth case of `extraction-pick` was added. Free memory stayed above 15 GB.
- `npx eslint` on the changed files exit 0; `npx prettier --check` passed; `npm run typecheck` exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` exit 0, 2 tests.

Not run: the full `npm test` (the handoff forbids a full gate), the other tests of `tests/quality`, the mutation tool, a progression measurement (no curve or price changed), a browser walk and a screenshot.

## Walk

No behaviour a player can reach today changes: no map lays ore, so „Odłup”, „Rozłup” and the tree „Wydobycie” do not show. Left to slice 20: the walk of task To do items 2, 4 and 5, with the refusal reasons at the rule as the simulation gives them, the tree, the chest words and „Osełka”, the badge over the head („Odłup · ruda”) and the price in the action's row. No screenshot, for the same reason.

## Own-work check

The requirement most likely to be unmet: the chosen action in the panel reads material and price („Odłup — Ruda (6 użyć kilofa)” with „Lekka ręka”). Checked by the sixth case of `extraction-pick` through `actionFieldValue`, which builds the same text as `actionRowText` of `rule-pick.tsx`. Passed.

That the pickaxe and the whetstone are among what „Wytwarzanie narzędzi” grows: no screen lists what a tree grows, so I read it as the effect of „Sprawne ręce” on their making; `tests/sim/extraction-tools.test.mjs:80` holds the growth itself.

## Choices

- Updated the base-failing expectation of `program-editor` line 1701 instead of leaving it red. Rejected: leave it; cost, a Check of the slice stays failing.
- Put the ore cases in a new `extraction-pick` test with a laid map, not in `archetype-picks`.
- Did not edit `rule-pick-view.test.mjs` (outside the Change).

## Reached beyond the dispatch

Decisions D-953, D-954, D-955, D-957, D-293, D-306, D-363. Simulation: `action-targets.ts`, `data/actions.ts`, `data/items.ts`, `data/skills.ts`, `branches-of-extraction.ts`, `branches-of-making.ts`. View: `program-editor.ts`, `item-target-pick.ts`, `gear-lines.ts`, `backpack-badges.ts`, `chest-lines.ts`, `knowledge-lines.ts`, parts of `scene-picture.ts` and `rule-pick.tsx`. `walkthrough.md`, `ui_check.md`, `slice.md`. Parts of the tests `extraction-price`, `chest-pieces`, `knowledge-trees`, `item-badges`.

## Other places that state what changed

Searched the „Zbierz” and „Obchód” wordings, `namesResource`, `takesResource` and „rule sentence names none”. Changed: the comments in `rule-sentence.ts` and `rule-picks.ts`. Named only: `scene-picture.ts:173-180` (concern 2). `.claude/skills/loop2-scene-art/SKILL.md:283-293` mentions „Zbierz” and „Obchód” for gathering movements and stays true.

A repeat seen, not from this slice: `actionRowText` (`src/browser/view/rule-pick.tsx:386`) repeats the resource branch of `actionFieldValue` (`src/browser/view/program-editor.ts:398`).

## Read late

`guidelines/testing.md` and `guidelines/styleguide-browser-view.md` were read whole only after the commit; before it I had seen only previews of them. Reading them led to no change of the code: the slice alters no look, and the changed expectations carry their cause and source above.

## Working copies

No worktree or clone. A folder `.runs/executor-19/` of this worktree held a patch and logs; I made it and removed it. `node_modules` was not touched.

## Addendum: the three points the orchestrator sent back

This section replaces the status, the three concerns and the two sentences on `scene-picture.ts` above.

Status: done with concerns. Commit `5bd16598` (`fix: :bug: keep the cell label for a resource action without a price and drop the redundant kinds of the doing's target`).

1. `tests/view/rule-pick-view.test.mjs`: „Odłup” and „Rozłup” added to the two expected lists (cause: the two declared actions, D-290). Exit 0, 17 passed.
2. `src/browser/view/scene-picture.ts`, `doingOf`: the false comment and the two redundant kinds removed; `namesResource` covers „Odłup” and „Rozłup”.
3. `actionFieldValue` (`program-editor.ts`): a resource action shows the sentence and the price only where it has a price, else the cell label. The expectation „Zbierz” is restored. The case of `extraction-pick` still holds „Odłup — Ruda (10 użyć kilofa)”. A fact on concern 3 above: its word „shown” overstated it. The row of the panel builds the text of a resource action itself (`actionRowText` in `rule-pick.tsx`) and read „Zbierz — Patyk” before and after; only the value of the function had changed, so the player sees no difference from this point.

Checks after the fix, `npm test -- tests/view/<file>.test.mjs`: `rule-pick-view` 0 (17), `program-editor` 0 (61), `extraction-pick` 0 (6), `scene-extraction` 0 (6), `scene-picture` 0 (88), `scene-pictures` 0 (14). Prettier and eslint on the four files, `npm run typecheck` and `npm run build`: exit 0. `foundation_check.py`: 0 errors. `test_function_and_file_size.py`: 2 tests OK.

All of `tests/view/*.test.mjs` through `heavy.py --free 10`, concurrency 6: 4163 cases, 4150 passed, 13 failed, all the credits cases of `tests/view/icons.test.mjs`. The same file gives 39 passed and 13 failed with `src` set back to the base `99ba2ef6`, so they are not this slice's; the plan leaves the credits to the icon slices.

Working copies: `.runs/executor-19/` again, for the logs and the patch of the base measurement; removed.

One thing outside the handoff: to see whether the 13 failures were announced, I searched `plan*.md` of the record directory for „credit”, which printed lines of `plan-before-merge.md`, a file the handoff does not name (it names `plan.md`). Nothing in the change rests on it.
