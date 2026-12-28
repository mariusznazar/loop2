# Report: executor of slice 25

**Status:** done with concerns

## Commit and files

`1998051e803f9ae5ec715437062b0a855cc11425` feat: :sparkles: offer the furnace's actions and conditions in the program editor (base 82aa13fc)

| File | + | - | In *Change* |
|---|---|---|---|
| `src/browser/view/rule-picks.ts` | 1 | 0 | yes |
| `tests/view/furnace-pick.test.mjs` (new) | 140 | 0 | yes |
| `tests/view/rule-picks.test.mjs` | 9 | 0 | yes |
| `tests/view/program-editor.test.mjs` | 25 | 4 | yes |
| `tests/view/rule-pick-view.test.mjs` | 16 | 2 | **no** |
| `src/browser/sim/program.ts` | 2 | 1 | **no** |

`src/browser/view/item-target-pick.ts`, named in *Change*, needed no edit.

Already true on the base, from the data slice 9 declared: the groups and order of the cells, what the two conditions suggest, „robi to rzemieślnik” for the mage, „gałąź niewykupiona” for the craftsman, and the prices of „Rozpal — piec” and „Rozdmuchaj — piec”.

## Concerns (for the orchestrator)

1. **Price of „Przekuj” was missing from the simulation.** `actionPrice` gave no piece for `reforge`, so the target read „Miecz”; D-999 requires „Przekuj — Miecz (1 miecz)”. I added `case "reforge":` to the one-piece cases in `src/browser/sim/program.ts` and „Przekuj” to the list in its doc comment. That is outside my *Change*; it reads as an omission of slice 16. `landing.ts` pays by its own code, not by `actionPrice`, so nothing is paid twice. Side effect: `src/browser/sim/rule-faults.ts` (the lack judged from `price.pieces`) now counts the sword a „Przekuj” rule takes, as it does for „Zasil” and „Zjedz”. No test of mine covers that side effect.
2. **D-306 now disagrees with the product.** The Goal asks for backpack notes under „Dołóż do pieca” as under „Zasil”; I added `feedFurnace` to `TAKE_FROM_BACKPACK`. D-306 (`foundations/decisions.md`, around line 11841) lists the actions that take theirs from the backpack without „Dołóż do pieca” and says a target of any other action stands with no note. The plan's section names no *Foundation entries* row for D-306. It needs recording; I did not write the foundation.
3. **`src/browser/sim/furnace.ts:3-4`** says „Przekuj” „pays no price”. With item 1 the price shows one piece. Named only, outside my *Change*.
4. **Two *Verification* texts are now stale.** D-290 (`foundations/decisions.md:11747`) says no test checks the places of the furnace's actions and conditions; D-999 (`:12135`) says no test checks any part of it. Tests now quote a sentence of each. The foundation check passes (0 errors). Named only.

## Checks

| Command | Exit |
|---|---|
| base: `npm test -- tests/view/rule-picks.test.mjs` | 1 (2 fail) |
| base: `npm test -- tests/view/rule-pick-view.test.mjs` | 1 (4 fail) |
| base: `npm test -- tests/view/program-editor.test.mjs` | 1 (3 fail) |
| base: `action-suggestion`, `rule-fault-words`, `condition-lines` | 0 |
| red: `npm test -- tests/view/furnace-pick.test.mjs`, before the code | 1 (2 fail: reforge label, fuel note) |
| red by mutation, same command, `furnaceLeftBelow` suggesting `combat` in `data/conditions.ts`, then restored | 1 (the suggestion test) |
| after: `npm test --` each of `furnace-pick`, `rule-picks`, `rule-pick-view`, `program-editor`, `action-suggestion`, `rule-fault-words`, `condition-lines` | 0 each |
| `node --test --test-concurrency=6` (through `heavy.py --free 10`) on every `tests/sim` and `tests/view` file that mentions `actionPrice`, `reforge`, `ruleFault`, `rule-faults` or `priceText`, after `npm run build` | 0 (1049 pass, 0 fail) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 |
| `npx prettier --check` and `npx eslint` on the changed files | 0 |

The plan's first failing test (the two conditions suggest „Ogień”) passed on the base, since slice 9 declared the data; it was seen failing only by the mutation above. The three base failures are the ones slice 9's *Goal* announced as left until slice 25.

The full suite was not run, as the method says.

## Own-work check

Requirement most likely missed: the price of a chosen „Przekuj” target outside the pick (the field of the chosen action). Probe on the built code: `actionFieldValue(knowing game, {kind:"reforge", item:"sword"})` gave „Przekuj — Miecz (1 miecz)”. Exit 0.

## Walk

None: the section leaves the walk to slice 27, since no map holds a furnace yet.

## Choices

- The price of reforging fixed in `actionPrice`, not in the view. Rejected: adding the piece in `itemTargetPick`, which would leave the chosen-action field and the rule faults without it. Cost if wrong: one line to revert, plus one row of the new test.
- `tests/view/rule-pick-view.test.mjs` updated though outside *Change*, because it is in my *Checks* and slice 9 left it for this slice.
- „Przekuj” takes no backpack note: neither the Goal nor D-306 gives it one.
- Changed expectations of existing tests: the furnace's cells and conditions added to the lists, and the count of cells in the „Ruch” step raised from 4 to 5. Cause: the requirement (task, To do, item 11).

## Other places that state what changed

Searched: the lists of backpack-note actions („Skrzesaj”, „Zasil”, „Zjedz”), „by one piece of it”, the D-290 and D-999 *Verification* sentences, „Przekuj” in `src/browser`. Found and named above: D-306, D-290, D-999, `furnace.ts:3-4`. Test titles and quotations of D-306 that list the actions (`rule-picks.test.mjs`, `rule-pick-view.test.mjs:898-899`, `spells-pick.test.mjs:130`) follow D-306's text and stay until it changes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-290, D-306, D-363, D-988, D-989, D-999, to know what the picks must show.
- `plan.md`: the sentence of slice 9's *Goal* about tests left failing, the section of slice 16, and the slice headings and goal openings found by search, to decide whose the base failures and the missing price were.
- `src/browser/sim/program.ts`, `furnace.ts`, `landing.ts`, `rule-faults.ts`: where the price of reforging comes from and is paid.

## Unread material

- `guidelines/styleguide-browser-view.md`: headings and the section „Program editor and the editing of a rule” only, read after the change.
- `tests/view/program-editor.test.mjs`, `rule-pick-view.test.mjs`, `rule-picks.test.mjs`: read in ranges around the places changed (`rule-picks.test.mjs` whole, by `cat`).

## Working copies

`.runs/executor-25/` (probe script, edit script, logs) stood under the worktree and was removed. No worktree or clone was made.

## Searches not found or unclear

none
