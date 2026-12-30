# Executor report — slice 6: the screens name, count and explain the new dish

**Status:** done

**Commit:** `139491076` on `task/pierwsza-mapa-kucharza` (base `c0e4905ceb4461d9e62a257c12f7abc24bf0c02a`). Author e-mail on the commit is the private one from the global git configuration, as the rule for the `mariusznazar` remote gives; not changed.

## Files changed (from `git show --numstat`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/counted-name.ts` | 16 | 0 |
| `src/browser/view/item-target-pick.ts` | 2 | 3 |
| `src/browser/view/knowledge-card-facts.ts` | 2 | 2 |
| `src/browser/view/knowledge-facts.ts` | 22 | 13 |
| `src/browser/view/body-row.ts` | 25 | 7 |
| `tests/view/counted-name.test.mjs` | 34 | 0 |
| `tests/view/mushrooms-dish.test.mjs` (new) | 105 | 0 |
| `tests/view/thing-pick.test.mjs` | 1 | 0 |

## What changed

- `counted-name.ts`: new `itemForms(row)` gives the three words of an item for a count: `one` from the row's `plural.one` where it has one, else its name; `few` and `many` from the plural. The three places that counted an item by its name now ask it: the price of a pick (`item-target-pick.ts`, `priceText`), the loot line of a card of Wiedza (`knowledge-card-facts.ts`) and the ingredient-count line of an item's facts (`knowledge-facts.ts`, `fireParts`). No present text changes; the existing tests of those files pass unchanged.
- `body-row.ts`: `dishLine` gives the line „grzyby {n} min” under nature energy while a dish that hastens its return works (`dishHaste > 0`). The explanation of nature energy gets one sentence after its existing text: „Grzyby z jagodami działają jeszcze przez {n} min i przyspieszają ten powrót o 100 %.” The verbs follow the row's gender (plural for the mushrooms). A character without nature energy has no such cell, so it sees no line.
- `knowledge-facts.ts`: `dishParts` now also gives the hastening dish: „działa {n} min” and „przyspiesza powrót energii natury o 100 %”. Slowing dishes are unchanged.
- `thing-pick.test.mjs`: the hand-written list of the „Jedzenie” kind now holds „Grzyby z jagodami”, as the task asked.

## Test-first evidence

- `tests/view/counted-name.test.mjs`, new case (failing first, with a stub `itemForms` returning empty words): `node --test --test-concurrency=2 tests/view/counted-name.test.mjs` failed with `actual: ''`, `expected: 'porcja zupy'`. Passing after the implementation: 8 of 8 in the two-file run.
- `tests/view/mushrooms-dish.test.mjs` (new), before the body row and Wiedza changes: 3 assertions failed (the line was null, the explanation did not match, the Wiedza line did not match). After: 4 of 4 pass.
- `tests/view/thing-pick.test.mjs` failed before the hand-written list was updated (`Jedzenie: expected [...5 names], got [...6 names]`), and passes at 12 of 12 after.

## Checks run (command → exit code)

- `npm run build` → 0 (run twice: before the first focused run and after the implementation).
- `node --test --test-concurrency=2 tests/view/counted-name.test.mjs tests/view/mushrooms-dish.test.mjs` → 0 (8 pass, 0 fail).
- `node --test --test-concurrency=2 tests/view/knowledge-facts.test.mjs tests/view/knowledge-card-facts.test.mjs tests/view/thing-pick.test.mjs tests/view/flint-price.test.mjs tests/view/body-row-dish.test.mjs tests/view/body-row-cells.test.mjs tests/view/camp-lines.test.mjs` → 0 (62 pass, 0 fail) — the slice's second Checks line, after the thing-pick list was fixed. The first run failed only on that list.
- `npx prettier --check` on the five changed source files and the three changed test files → 0.
- `npx eslint` on the same eight files → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1, with 2 errors, both in files this slice does not touch: `tests/sim/data.test.mjs:186` (quotation of `D-466` in no binding sentence) and `tests/view/map-lines.test.mjs:83` (same decision). Both files are unchanged in this commit; I did not run the check on the base commit, so I attribute them to the base by file, not by a base run. The two errors my own quotations produced (`counted-name.test.mjs`, `mushrooms-dish.test.mjs`) I fixed before the commit: one invented quotation was removed, and the other now quotes the recorded sentence of `D-1027` from its beginning.
- Not run: `npm test` (the full gate, which the human forbids on this computer); `tests/quality`; the rest of `tests/view`. The slice's checks did not include them.
- Memory: about 15 GB free at the start; I ran tests in two processes.

## Own-work check (section 3)

- Requirement that my work most likely misses: the „grzyby {n} min” line must stand only for a character with nature energy, and must not appear under any other value.
- Check: the mage's cells and the craftsman-shaped run (`hasNatureEnergy: false`) in `mushrooms-dish.test.mjs`; the line stands under nature energy only (`cellOf(mage, "satiety").dish === null` and the other two values null).
- Showed: passes.

## Walk (walkthrough.md)

- This change alters behaviour a user sees in the running product, but the dish cannot be reached in the running product before its recipe is given (the plan: slice 26 walks it). So the walk with cases is left to slice 26, as the plan says. Requirements left to slice 26: the line, the explanation and the Wiedza facts seen in a running game, and the portion counts in the running game's texts.
- For this slice, the walk is the tests above, which render the body row through React on jsdom and read the explanations and facts from the built game.
- Not checked: no browser run and no screenshot (ui_check.md). The new line reuses the existing `.value-cell-dish` element of the „zupa {n} min” line, so its look is the one the existing body-row test checks; the phone layout is not checked. Reason: the dish is not reachable in the running game until slice 26, and the plan's checks name no browser run for this slice.

## Reaches beyond the dispatch

- `foundations/part_map.md:3-36` (browser-view) read in part: lines 3–36. Its trust-boundary list names no file changed here.
- `guidelines/styleguide-browser-view.md` read to line 835 of 1402 (the rest about other screens and the kitchen-sink page not read; the rules on states of controls and on the body row's look were in the read part).
- `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/coding.md`, `src/browser/AGENTS.md` and `.the-way/task-cycle/change/*.md` read whole.
- `task.md` and the plan were not opened beyond the passages the handoff gives. The foundation rows D-1023 (`foundations/decisions.md:7801-7823`) and D-1027 (`:13914-13930`) were read.

## Other places that state what changed

- Search: `git grep -n "zupa {n}\|wywar {n}"` over the repository (excluding `.the-way`). Found: `foundations/decisions.md:13916` (D-1027, which already states the mushroom line; no change needed, it is a recorded decision); `body-row.ts` comment (changed to name the mushroom line too); `body-row-dish.test.mjs` (its comment and decision line about soup and brew; unchanged, still true). No place states the mushroom line as a list of lines that was missing.
- Search for `plural` in `src/browser/view/` (the grep the slice names): `camp-lines.ts:80` and `camp-report.ts:42` use the plural without a count, by design (unchanged); `rule-fault-words.ts:66` counts by `accusative` as the one-piece form, which is not the item's name, so it does not use `itemForms` (changing it would change present text; not changed, named here); `send-lines.ts:185` and `rule-fault-words.ts:78` use the `many` plural without a count (unchanged).
- Repeated code merged: the three place that counted by the name and the plural (`item-target-pick.ts`, `knowledge-card-facts.ts`, `knowledge-facts.ts`) now share `itemForms`; no other copy was found.

## Working copies

- No worktree or clone made. The build and test output logs are in `.runs/executor-6/` (ignored by git), not removed; they are results, not working copies.

## Defects left uncorrected

- None found in the touched code.

## Searches not found or unclear

- The base-commit foundation check was not run (see the foundation check line above); the attribution of its two errors to the base is by file, not by a run.
- The handoff's `trust boundary yes` answer: none of the changed files is in the part's trust-boundary list, so no boundary test was run.

## Addendum: accusative count of the dish's one portion (coordinator's remark)

**Commit:** `cc1bc32ee` (after `139491076`).

- Failing first: `tests/view/rule-fault-words.test.mjs`, new case "a threshold of a dish counts its portions in the accusative" (1, 2 and 5 portions, one rule and one group). Run before the fix: 37 pass, 1 fail, `actual: '... Czeka na 1 grzyby z jagodami ...'`, `expected: '... Czeka na 1 porcję grzybów z jagodami ...'`.
- Fix: the item row's `plural` takes an optional `oneAccusative` (type in `src/browser/sim/data/items.ts`, value `porcję grzybów z jagodami` in `src/browser/sim/data/item-rows-dishes.ts`). `countOf` in `src/browser/view/rule-fault-words.ts` takes `oneAccusative`, else `plural.one`, else the accusative of the name, so every present item keeps its text.
- After the fix: `rule-fault-words`, `counted-name`, `mushrooms-dish`, `knowledge-facts`, `knowledge-card-facts`, `thing-pick` run together, 81 pass, 0 fail. `node scripts/build.mjs --check` (typecheck) exit 0. Prettier check on the four changed files exit 0.
- Other counts checked: every `countedName(` site in `src/browser/` was read. The dish is counted in the nominative by `itemForms` (`item-target-pick.ts`, `knowledge-card-facts.ts`, `knowledge-facts.ts`), which gives „porcja”, correct. In `rule-fault-words.ts` line 78 (`wymaga {n} {plural.many}`) the count of the dish reads the genitive „porcji”, which is correct for 1, 2 and 5 portions, so unchanged. `camp-lines.ts:80` and `camp-report.ts:42` print the plural without a count (activity and „×n” forms), unchanged. The other count sites (catalog, away report, headquarters, judging, run screen, shared condition words, knowledge lines) count no item of the dish.
- Observed, not changed: the fault sentence says „przestaje je zbierać” (it stops gathering them) for the dish's count, because the template is shared with the gathering items. The text is the existing template; a dish is not gathered, so it may need its own verb later.
