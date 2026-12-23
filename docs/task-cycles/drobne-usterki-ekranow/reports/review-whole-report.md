FAIL 4e59e2ffc450afec831dc0ada19fc8cf14fc4608

Range reviewed: `c7bb6455..4e59e2ff`. There is no plan, so every finding has slice: none.

## Critical

None.

## Important

### I-1. The doc comment of `endLoopRun` still gives the old order of the gear and the loot

- **Place:** `src/browser/sim/loop.ts:443-445`
- **Slice:** none
- **What is wrong:** the comment says "At every end the gear of the map run is merged into the character's slot by slot (`teamAtRunEnd`, D-460), after the loot of a completion". The change reversed this order.
- **Why it matters:** the comment is the contract of the exported function. It contradicts the function's own body and the decision it cites. A later author who trusts it restores the loss of gear this task removes.
- **Evidence:** in the same file `takeEnd` says "The gear's merge first, then the loot into the room it left (D-460)" and calls `teamAtRunEnd` before `depositTrip`. The changed D-460 says "these pieces go into the chest first, and the loot takes only the room they leave".
- **Fix:** say that the merge comes before the loot of a completion.
- Contradiction: yes — D-460, row 7 of Settlements

### I-2. `guidelines/testing.md` still lets the browser tests return as soon as their condition is met

- **Place:** `guidelines/testing.md:460` and `:461` (section "Not tested on purpose"); `:66` points at the same condition
- **Slice:** none
- **What is wrong:** the two bullets give the return conditions of D-75 and D-88 with no word of the new limit: the return waits for the end of the craftsman's project, also where a condition is already met.
- **Why it matters:** the same section tells the author and the reviewer to check the return condition at every change (D-89). They read the guideline, find a condition met and raise the return again, which row 12 of Settlements was made to stop. The change edits this file and leaves it stating both decisions more broadly than they now read.
- **Evidence:** line 460 reads "powrót przy błędzie krytycznej ścieżki niewykrytym przez mniejsze testy albo istotnym koszcie powtarzanego sprawdzania ręcznego"; line 461 reads "powrót przy usterce niewykrytej przez ręczny model dokumentu …". The changed D-75 adds "The return waits for the end of the project that brings the craftsman … also where a condition of the return is already met", and D-88 adds the same for "either return".
- **Fix:** add the limit to both bullets. The author's report does not list this place among those searched.
- Contradiction: yes — D-75 and D-88, row 12 of Settlements

## Minor

### M-1. The new sentence of D-102 claims more than the server does

- **Place:** `foundations/decisions.md:2766`; quoted in `tests/http.test.mjs:1244`, `:1297`, `:1366`, `:1450`
- **What is wrong:** "Every refusal of an attempt reads „Za dużo prób…”, but for a registration that the account limit … refuses". Taken literally it covers a wrong password (401, D-100), a blocked account (403, D-139) and a taken address (409), which each have their own sentence. The old text spoke of "a limited player".
- **Why Minor:** the question of the entry is the attempt limits, so a reader in context is not misled, and the code is right.
- **Fix:** "Every refusal by a limit, or by the busy check of passwords, reads …", with the four quotations.

### M-2. No test holds the form „pękło”

- **Place:** `src/browser/view/combat-line.ts:36`
- **What is wrong:** with `neuter: "pękło"` changed to `"pękł"` and the code built again, all 3110 tests of `tests/view/*.test.mjs` pass. D-340 names the four forms; the tests hold the masculine, the feminine and the plural.
- **Why Minor:** the two neuter items of `items.ts`, the bear fur and the leather carrier, are no weapons, so no player can see this form today.
- **Fix:** one more assertion beside that of „Nogawice z włókna pękły” in `tests/view/gear-words.test.mjs`.

### M-3. Two doc comments stand over one helper of a test

- **Place:** `tests/sim/data.test.mjs:22-26`
- **What is wrong:** the old comment ("A row of the data without its description…") stayed above the new one over `withoutPinnedWords` and no longer describes it fully.
- **Fix:** delete the old comment.

### M-4. The menu „Konto” was raised a global layer instead of isolating the screens (outside the task)

- **Place:** `src/browser/styles.css`, the rule of the menu „Konto”, `z-index` 1 to 2
- **What is wrong:** the styles keep the layers inside a screen under this menu by `isolation: isolate` on `.screen`. The hosts of Postać and Wiedza do not have that class, which is the cause of the fault. The change raises the menu instead, so it now shares layer 2 with `.over-screen` and depends on the order in the page.
- **Why Minor:** I found no visible harm. The fix itself is outside the points of the task.
- **Also:** the author's report says the bars of Siedziba and Mapy covered the menu too. By the styles they could not, since those hosts are `.screen`. I read this from the code and did not check it in a browser.

## Declined to judge

- The look of the changed screens in a real browser: I read the author's walk and did not repeat it. The addresses of the linked screenshots were not opened.
- Whether the Polish forms and sentences read well: I compared them with the table and the wording of the task only.

## Checks run

| Check | Result |
| --- | --- |
| `git -C .the-way rev-parse HEAD` against the gitlink | the same commit, `49639a42` |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 132 infos |
| `python -B .the-way/task-cycle/change_file_sizes.py c7bb6455 4e59e2ff` | ran; 44 files, 42782 to 43515 lines |
| `python -B -m unittest tests/quality/test_function_and_file_size.py`, base and head | exit 0 on both |
| `python -B -m unittest tests/agent_workflow/test_loop2_play_skill.py`, head | OK, 8 tests |
| `cmp` of the `.claude` and `.agents` copies of the play skill's changed files | identical |
| `npm run build`, head | exit 0 |
| `node --test` on http, gear, over-limit, pieces-transfer, data, spells-data and closed-outings of the simulation, and character, combat-line, gear-words, knowledge, spell-trees, tutorial and chronicle of the view | exit 0, 785 passed, 0 failed |
| Probe of M-2: `sed -i 's/neuter: "pękło"/neuter: "pękł"/' src/browser/view/combat-line.ts`, `npm run build`, `node --test 'tests/view/*.test.mjs'` | exit 0, 3110 passed, so the changed form is not caught |
| StrykerJS on the changed functions of the simulation | 132 mutants: 118 killed, 13 survived, 1 with no coverage |
| StrykerJS on the data statements | 4 mutants, 4 killed |

**How StrykerJS ran.** The first run, with the repository's configuration, ended with "Initial test run timed out!" after about 5 minutes and tested no mutant. The two runs above used copies of the configuration, made in the working copy, with `dryRunTimeoutMinutes` 25 and a chosen list of test files of `tests/sim`:

- Code: `gear.ts:33-43,98-107,246-250,257-264,272-308,337-350`, `loop.ts:329-431`, `data/items.ts:190-211`. Tests: gear-acts, gear-pieces, gear-state, gear-transfer, pieces-transfer, over-limit, loop, loop-record, death, streak, take-back, trip, catch-up, closed-outings, data, weapon-wear-runs.
- Data: `data/items.ts:234-676`, `data/resources.ts:35-106`, `data/skills.ts:251-255,267-699`. Tests: data, spells-data, descriptions, deeper-branches, tiers, skills, pieces, shield, clothing, catalog-food-fire, catalog-loot-weapons, catalog-wearables. All 4 mutants are in `skills.ts`, so this run says nothing about the item forms, which `data.test.mjs` compares.

A survivor may therefore be caught by a test outside the list.

**The mutants that were not killed.** None is a gap this task has to close:

| Mutant | Class |
| --- | --- |
| `gear.ts:248`, `if (!gear) return 0` never taken | equivalent as I read it: with no loop the list of changed slots is empty, so the count is 0 either way |
| `gear.ts:294`, guard never taken, and `:295`, its message, no coverage | not worth fixing: a guard against a state the game does not reach |
| `gear.ts:34, 35, 38, 39, 40`, texts of refusals emptied | not worth fixing here: old sentences the change did not touch, and no test names them |
| `gear.ts:37`, text of the unfinished map run emptied | not worth fixing here: an old sentence; view tests hold the same words, which the view also has as its own text |
| `gear.ts:41`, „skrzynka pełna” emptied | not a gap by the text search: `tests/view/character-gear-pick.test.mjs` names it; not run against the mutant |
| `loop.ts:336, 341, 365`, words of the kind of an end emptied | not worth fixing: internal labels, old code |
| `loop.ts:337`, name passed to `requireSafeMoment` emptied | not worth fixing: the text of a programmer's error, old code |

**Invariant tests the change edits:** `tests/sim/over-limit.test.mjs` (`over-limit-game-state`) and `tests/http.test.mjs` (`account-attempt-limits`). In the first, taking off the stick with no room now expects the refusal D-460 asks for. In the second, the account limit expects its own sentence, while the code and the status 429 stay. I found neither weakened.

## Checks not run

- `npm test`, the full gate: the handoff forbids it. Tests outside the lists above were not run by me.
- A `progression` measurement: the handoff forbids it. The curves, tiers, prices and healing are not changed.
- A walk in a real browser: not done, see "Declined to judge".

## Long commands

None ran over 15 minutes and none was stopped. The longest was the failed StrykerJS run, about 5 minutes with 4 runners. Two other cycles worked on the computer at the time.

## Reaches beyond the dispatch

- By the author: the layer of the menu „Konto” and the test that expects it (M-4).
- By me: none. No tracked file of the worktree was changed.

## Working copies

- `.runs/review-whole/head`: removed with `git worktree remove --force`.
- `.runs/review-whole/base`: removed the same way.
- `git worktree prune` ran, and the directory `review-whole` with its logs is removed. Nothing remains.

## Unread material

I read the text of about 62 of the 125 decisions my index lists in full, as the index prints them: the decision and its scope, mostly without the rationale and the verification. The other 398 decisions I read by heading only.

- Bearing on the change and read only in part, cut by length: D-199, D-276, D-379, D-416, D-463, D-482, D-496. For D-199 I read all the changed lines in the diff.
- The rest of the 125, about 55 decisions, are unread.
- `guidelines/styleguide-browser-view.md`: not read whole. I read its headings, the sections on the bars, the menu bar, the block over the screen, the hints of the tutorial, Postać and Wiedza, and the changed rows.
- `guidelines/coding-browser-api-client.md`: not read; its file is unchanged.
- Read whole: `testing.md`, `coding.md`, `coding-account-policy.md`, `coding-http-application.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`, the glossary and the part map.

## Searches not found or unclear

none
