# Executor report — Slice 15

**Status:** done

## Commits (base 46ca65f58)

- d9348872c `feat: :sparkles: tell of a carcass left for want of room and of carcasses and meat on the cards of things`
- 4d79a390f `docs(foundations): :memo: say what a test now holds of the chronicle and the cards of carcasses and meat`

## Files (added / removed)

- `src/browser/view/chronicle-entries.ts` 15/3
- `src/browser/view/knowledge-facts.ts` 14/4
- `src/browser/view/rule-fault-words.ts` 5/1
- `tests/view/chronicle-loot.test.mjs` 29/0
- `tests/view/knowledge-facts.test.mjs` 16/0
- `tests/view/scene-picture.test.mjs` 2/1
- `tests/view/rule-fault-words.test.mjs` 12/0 (outside *Change*, see Choices)
- `foundations/decisions.md` 4/7: D-487 *Verification* no longer lists the lines of where meat comes from as unchecked (and drops the two examples about them); D-1314 *Verification* is now `none`.

## Checks

Written first, run before the code (each failed on an assertion):

- `npm test -- tests/view/chronicle-loot.test.mjs`: exit 1 (2 new cases), later exit 0 (11/11)
- `npm test -- tests/view/knowledge-facts.test.mjs`: exit 1 (2 new cases), later exit 0 (11/11)
- `npm test -- tests/view/scene-picture.test.mjs`: exit 1 (badge case, before `dress` was added to the list), later exit 0 (88/88)
- `npm test -- tests/view/rule-fault-words.test.mjs`: exit 1 (the new refusal case), later exit 0 (39/39)

Other:

- `npm test -- tests/view/chronicle-entries.test.mjs`: exit 0 (19/19)
- `npm test -- tests/view/knowledge-card-facts.test.mjs`: exit 0 (14/14)
- `npx eslint` on the changed `.ts` and `.mjs` files: exit 1 once (`no-unnecessary-type-assertion` in `chronicle-entries.ts`, a cast of mine), fixed; exit 0 on that file after. `chronicle-loot` and `chronicle-entries` were run again after the fix, exit 0.
- `npx prettier --check` on the changed code files: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors, after the commits
- Free memory before the test runs: 17 GB.
- Not run: `tests/quality` (the size test among them). `chronicle-entries.ts` has 745 lines, under the 800 of D-425; an attempt to run the size rules' config directly through `npx eslint -c` did not work and counts as no check.

## Own-work check

Requirement judged most at risk: the details of a carcass say „zajmuje 5 miejsc” and the details of meat and dried meat name their origins, as both the Wiedza card and the chest's details read them (`itemFacts`). A probe calling `itemFacts` on the built game gave:

- wolfCarcass and bearCarcass: „Skąd: łup po pokonanym ataku — wilk / niedźwiedź”, „Bazowo, bez wprawy i umiejętności: zajmuje 5 miejsc”
- meat: „Skąd: Opraw (1 tusza wilka)”, „Skąd: Opraw (1 tusza niedźwiedzia)”
- driedMeat: „Skąd: Wytwórz (1 mięso)” and its base values

## Walk and screenshot

The change alters what a user sees. The plan leaves the walk to Slice 18: To do, 2 and 9, and the third sentence of To do, 1 (all of this slice's behaviour). No walk and no screenshot here; the screenshot and the rendered look of the carcass card and chest details, in both layouts, are unchecked.

## Choices

- „zajmuje 5 miejsc” stands in the line of base values („Bazowo, bez wprawy i umiejętności: …”), since it is a number of the thing's row (D-416). Rejected: a line of its own, which needs a lead with a colon that no text settles. Cost if wrong: one line moves and one test changes.
- The chronicle tells a carcass by the property `dressing` of a lost item; it does not ask the list again, since the simulation gives a carcass as lost only where the list asked for it.
- Added one case to `tests/view/rule-fault-words.test.mjs`, outside *Change*, so that the new refusal of a reason with no words is held by a test. It uses a made-up kind, so Slice 16's reason does not collide with it. Cost if unwanted: delete the case.

## Reaches beyond the dispatch

- D-340, D-487, D-1314 whole and the *Verification* of D-416 (the sentence the carcass test holds).
- `.the-way/elements/decisions/template.md`, section "Verification", to edit the two fields.
- `src/browser/sim/{loot,places,dressing,action-price,rule-faults}.ts`, `data/item-rows-meat.ts`, `view/knowledge-card-facts.ts`, `view/item-target-pick.ts` (`priceText`): to find where the carcass, its places and the price of the dressing are read.

## Working copies

`.runs/executor-15/` held edit scripts, a probe and test logs; removed.

## Other places that state what changed

Searched over tracked files outside `.the-way`, with `\s+` between words: „za mało miejsca w plecaku”, „zajmuje 5”, „Skąd: Opraw”, `ruleFaultWords`; also „plecak pełny” in `src` and `tests`.

- Changed: the header of `knowledge-facts.ts` (the ways a thing comes), the doc comments of `itemOrigins`, `useParts` and `lootEntry`, the comment of the list in `scene-picture.test.mjs`.
- Left as true: D-340's sentences with „plecak pełny” (narrowed by D-1314); the refusals „plecak pełny” and „za mało miejsca w plecaku” of actions in `src/browser/sim/`, another matter.
- Repeat, named and not merged: „a carcass is an item with `dressing`” now reads in `chronicle-entries.ts` (`lossReason`) and in `src/browser/sim/loot.ts` (private `isCarcass`, which asks `"dressing" in ITEMS[item]`). `loot.ts` is outside *Change*. A merge would export `isCarcass` there and import it in the chronicle.

## Unread material

- `src/browser/view/chronicle-entries.ts`, a file I changed: read in part (head and imports, the doc comment of `eventEntry`, the loot functions and their neighbours, and search hits), not whole.
- `tests/view/knowledge-facts.test.mjs`, `rule-fault-words.test.mjs`, `scene-picture.test.mjs`: read in the parts touched and by search, not whole.
- The guideline files the slice names were read whole.

## Searches not found or unclear

none
