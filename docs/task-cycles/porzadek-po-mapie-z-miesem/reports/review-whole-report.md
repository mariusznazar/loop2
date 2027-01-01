FAIL 13f3d5f404190ff2b7703785e08b33d9dfe9cbdb

Range reviewed: `3e171456c435c094cba5bc196829e1e0f435fd61..13f3d5f404190ff2b7703785e08b33d9dfe9cbdb`, three commits. There is no plan and no slice, so no blocking finding comes from a slice. One finding blocks. It lies in the foundation, not in the code: the code does what the task asks.

## Findings

### Critical

None.

### Important

1. **D-443 says the opposite of what the code now does, and nothing corrects it.** In scope, blocking; from commit `58beeb8ac`.
   - Place: `foundations/decisions.md`, D-443, against `src/browser/sim/action-targets.ts:36-58` and `src/browser/sim/data/actions.ts` (the row `feed`, `itemTargets: { property: "food", fedLists: true }`).
   - What is wrong: two binding sentences of D-443 stop being true. They are "the targets a verb takes follow from the properties of the items in the game's data" and "„Nakarm” takes its targets from the properties of the items". Before the change raw meat was a target because its item row held the property `animalFood`. Now the row of `meat` holds no such property, and it is a target only because `FED_GROUPS.lynxes.eats` lists it. The data of those fed are not items, as the same paragraph of D-443 says.
   - Why it matters: an agent that adds the next food of those fed and follows D-443 will put a mark back on the item row, which is the double record this task removes. A reviewer comparing a later change with D-443 would have to call the present code a violation. `tests/sim/saved-game-fed.test.mjs:304` still cites the false sentence on its `decision:` line, and the header of `tests/sim/action-targets.test.mjs` names the same rule as the source of its expectations.
   - Evidence: the sentences and the code quoted above. Both new tests of „Nakarm” in `tests/sim/action-targets.test.mjs` cite D-1091 alone, and the second proves that a thing with no food property becomes a target. The task asks for this behaviour (*To do*, point 2) and says under *Decisions in play* "Żadna się nie zmienia", without listing D-443, so the defect is one the task mandates. The author's report does not name it.
   - Way out: correct D-443 through the cycle's foundation step so that it says „Nakarm” takes the items that hold the property of a food and the things the lists of those fed name, and make the quotation in `saved-game-fed.test.mjs:304` follow. The code need not change.

### Minor

2. **The part of the feeding rule that lets other food feed them has no test, and a test's comment claims it has.** In scope.
   - Place: `tests/sim/fed.test.mjs`, the last test; `src/browser/sim/fed.ts:152`.
   - The comment says the test catches a rule "that warns where other food feeds them". Its cases return earlier, at `"asTheCharacter"` and at a map with no one fed. No case has a list that holds a carcass thing and another thing.
   - Evidence: in the mutation run `every` turned into `some`, and the whole line turned into `if (false)`, both survive; `return true` of that line has no coverage. It is the condition "eat only things that come from a carcass" of D-1331. No game data reach it today, so the game is right. A case that lays `berry` on the list of the lynxes, as the neighbouring test lays `stick`, would close it.
3. **Two comments were left unwrapped after the edit.** In scope.
   - Place: `src/browser/sim/action-targets.ts:50` (one line of about 160 characters in a block wrapped at 100) and `src/browser/sim/data/items.ts`, the comment over `TargetProperty` ("carcass, gives the dressing its targets. `food`, `fuel`" breaks in mid-line).
   - Prettier does not touch comments, so no check reports it.
4. **The comment over `itemTargets` in the type `ActionDef` still says the targets are only the items whose row holds the property.** In scope.
   - Place: `src/browser/sim/data/actions.ts:80-84`, "so the targets are the items whose row holds it".
   - The comment of the field `fedLists` just under it says otherwise, so a reader is corrected at once.

## Declined to judge

- The comparison of `sweep` before and after the change: out of scope for this review, the orchestrator runs it, as the handoff gives. The criterion "the same seed gives the same result and the same events" rests on it.
- The decision to leave out the picture behind those fed (trunk, hut, cart): out of scope, the task sets it aside.

## Against the task

- *To do* 1 — met. `DishEffect` holds `kind` and `minutes` in one shape. `dishParts`, `standsUnder` and `dishSentence` answer by a table with every kind. Two kinds may stand under one value, since the table is keyed by kind. A dish may strengthen only `strike`, `throwWeapon` or `kick`, which are the actions that reach `fought` in `src/browser/sim/combat.ts`.
- *To do* 2 — met. `animalFood` and `secondProperty` are gone; the list of a group is the one place.
- *To do* 3 — met. `fromCarcass` stands in `dressing.ts` and `couldEverFeed` in `fed.ts`, with the logic of the old `cannotFeed` negated; `send-lines.ts` only calls it. No import circle.
- Numbers of the game, the shape of the save and its version: no file of them is in the range; the numbers in the four dish rows are the same.
- Same words, same targets in the same order: held by my run of the comparison below.
- Settlements to record: none. No foundation entry is written by the range; finding 1 says one is due.
- No reserved choice, no trust boundary file, no irreversible operation, no screenshot among the commits.
- No code made to pass a test was found.
- Changed invariant test: `tests/invariants/test_new_mechanic_entries.py` (`new-mechanic-entries`). Its compiler helpers moved to `loop2_invariant_support.py`; the assertions and the places it asks for are the same.
- The author's judgment that no walk through the product is due agrees with the change: no word, target or look a user sees is altered.
- The author's own-work check names the weakest requirement and its check would catch it unmet.

## Structure of the code

From `change_file_sizes.py`: product files `action-targets.ts` 71 to 79, `cooking.ts` 214 to 228, `dressing.ts` 110 to 120, `fed.ts` 230 to 251, `item-rows-dishes.ts` 97 to 107, `items.ts` 1017 to 1011, `body-row.ts` 583 to 565, `knowledge-facts.ts` 279 to 261, `send-lines.ts` 227 to 197. All lines together 7265 to 7398, most of the growth in tests. The test of the rule of size passes on the head, so nothing went over a threshold and the base was not run. No code was moved because of a threshold. No code without a user was left: `dishMinutes` and `dishStrengthening` are removed with their callers.

**Parts neither checked nor named:** none. The range alters no binding sentence and takes no invariant from one.

**Checks the product gives this review:**

- Mutation testing by the reviewer of the whole change (`guidelines/testing.md`, "Mutation testing", D-94): run, 30 seconds, 108 mutants, 96 killed, 11 survived and 1 not covered.
  - Real gap: `fed.ts:152`, three mutants (finding 2).
  - Equivalent: `eats !== "asTheCharacter"` in `action-targets.ts:38`, two mutants, since indexing that text by an item gives `undefined`; `dressing !== undefined` in `fed.ts:156`, two mutants, since whether the verb „Opraw” is open to an archetype does not hang on the item; `effect?.kind === "strengthens"` turned to `true` in `cooking.ts:121`, since no other kind has an `action`; `effect?.kind === "slows"` turned to `true` in `cooking.ts:92`, since a need of `undefined` matches no need.
  - Not worth fixing in a test: the optional chaining at `cooking.ts:92`, `:112` and `:121`, three mutants; only a dish is ever passed as the working dish.
- Checking each test against "where does this value come from": done; the values of the new tests come from D-1091, D-1331, D-1023 and the task.
- Comparing the comments the change brings with `### Comments` of `guidelines/coding.md`: done; findings 2, 3 and 4.
- Trust-boundary reviews (workflow files, Dockerfiles, fonts, preview server): not run, the range touches none of those files.

## Checks run

In a worktree of the head with its own `npm ci`, build and pinned `.the-way`, unless said otherwise.

- `npm ci`, `npm run build` — exit 0.
- `node --test --test-concurrency=2` on 15 named files (`action-targets`, `fed`, `feed`, `dish-effect`, `dishes-data`, `mushrooms-with-berries`, `data`, `import-cycles`, `content-identifiers` of `tests/sim`; `body-row-dish`, `body-row-explanation`, `mushrooms-dish`, `stew-dish`, `send-lines`, `order-maker-warning` of `tests/view`) — 278 of 278 pass.
- `python -B tests/quality/test_dish_effect_types.py` — 2 tests, OK.
- `python -B tests/invariants/test_new_mechanic_entries.py` — 1 test, OK.
- `python -B tests/quality/test_function_and_file_size.py` — 2 tests, OK.
- `python -B tests/invariants/test_cross_part_imports.py` — 11 tests, OK.
- The code broken on purpose: `"spark"` added to `StrengthenedAction`; the spell test fails (`AssertionError: 0 == 0`), as it must. The author had not run this break. The author's break for the other type test (keys made optional) was not repeated.
- `node review-whole-same-words.mjs` (kept beside this report; base build in `.runs/base` at `3e171456c` against my build of the head) — the author's 296 entries equal, and 250 further explanations of the body row, over five temperatures, with and without a warm meal, equal. The import paths in the file are relative to the removed `.runs/review-whole/probe/`.
- The mutation run: `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "src/browser/sim/action-targets.ts:36-40,src/browser/sim/action-targets.ts:48-59,src/browser/sim/cooking.ts:59-61,src/browser/sim/cooking.ts:88-95,src/browser/sim/cooking.ts:101-104,src/browser/sim/cooking.ts:110-124,src/browser/sim/dressing.ts:30-37,src/browser/sim/fed.ts:149-160" --testFiles "tests/sim/action-targets.test.mjs,tests/sim/fed.test.mjs,tests/sim/feed.test.mjs,tests/sim/dish-effect.test.mjs,tests/sim/mushrooms-with-berries.test.mjs"` — completed.
- In the reviewed worktree: `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn, 154 info; `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- Search for the old names (`animalFood`, `secondProperty`, `cannotFeed`, `dishStrengthening`, `dishMinutes`, `dish.slows|hastens|strengthens`) — no left-over use; `dishMinutes` in the camp files is another thing. Search for the rule itself by "D-443" and "properties of the items" — finding 1.

Not run: `npm test` as a whole, and the whole directories `tests/sim` and `tests/view` (limits of the session; CI runs them); `sweep` (the orchestrator).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None beyond my own selection; `src/browser/sim/understanding.ts`, `src/browser/sim/combat.ts`, `src/browser/sim/data/fed-people.ts` and `src/browser/sim/data/map-food.ts` were read in part, to check the callers and the contracts.

## Working copies

- `.runs/review-whole/head`, a git worktree of the head: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/` with the decision index, the probe and the log: removed.
- `.runs/base` is not mine; it was only read.

## Unread material

9 decisions of the index read whole: D-1023, D-1027, D-1091, D-1092, D-1310, D-1331, D-1040, D-443, D-425. The index of the selection (66 decisions in full, the others by question) was read.

- Decisions that bear on the change and were read only in the index: D-144, D-377, D-450 and D-1070. Their binding sentences are in the index; their rationale was not read.
- Of the invariants of the touched parts, read whole: `simulation-import-cycles`, `new-mechanic-entries`, `content-identifiers`, `function-and-file-size`, `simulation-isolation`, `simulation-inputs`, `save-version`, `cross-part-imports`. The others were read by name alone.
- Glossary: searched by heading for dish, target and those fed; the entries "those fed" and "well fed" were not opened, since the change alters neither meaning.
- Guideline files not read whole: none of the selected ones. Selected: `coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md`.

## Searches not found or unclear

None.
