# Findings to fix: review of correction 1 (581a45c1)

### C1. The outline of the pair set apart breaks D-47, fails its invariant test and takes the focus ring off the row

- **Place:** `src/browser/program-panel.css:547-550`, `.rule-list-row.rule-apart { outline: …; outline-offset: … }`. Commit 3c2e14f0 (executor 10's work), not the correction.
- **What is wrong:** D-47: "no other style or code of the part browser-view sets `outline` or an `outline-*` property". The invariant `browser-view-focus-outline` says the same. D-811, which the change wrote, asks for an outline and neither relates to D-47 nor narrows it.
- **Why it matters:** the gate fails, so the request cannot be merged. The rule also has a higher specificity than `:focus-visible`, so a player on the keyboard who stands on either of the two rows sees no focus ring.
- **Evidence:**
  - `python -B -m unittest discover -s tests/invariants -p test_browser_view_focus_outline.py`: exit 1, "program-panel.css: line 547: the rule '.rule-list-row.rule-apart' declares outline, outline-offset". At 6f6a61a5 the stylesheets declare it only in the two permitted rules.
  - `reports/review-correction-1-focus.test.mjs`, Chromium 1280 x 720: the focused row of rule 2 (`:focus-visible` true) has `2px solid rgb(251, 244, 234)`, offset 2px, before „Pokaż obie reguły”, and `1px solid rgb(254, 154, 0)`, offset -1px, after it.
- **Fix:** draw the line inside the edge by another property, for example `box-shadow: inset 0 0 0 var(--frame-width) var(--warning)`, after checking what the row's bar and states already draw with it. D-811 and the styleguide keep their meaning if "outline" there is read as the look; a relation to D-47 or the word "line" would remove the doubt. Leave the invariant and its test alone.

Contradiction: yes — D-47.

### C2. Seven new simulation tests are not listed for the mutation tool, so the gate fails

- **Place:** `stryker.config.json`, `tap.testFiles`. Missing: `tests/sim/` `item-sources`, `shared-condition`, `fault-marks`, `fault-marks-kept`, `rule-faults`, `rule-faults-reference` and `rule-conditions` `.test.mjs`. All were added by the slices, none by the correction.
- **What is wrong:** the invariant `mutation-test-selection` (D-94) wants every test of `tests/sim/` but `rules.test.mjs` listed.
- **Why it matters:** CI on the request fails, and a mutation run on the new simulation files would leave out the very tests that protect them.
- **Evidence:** `python -B -m unittest discover -s tests/quality -p 'test_*.py'`: exit 1, 103 tests, one failure, `test_every_simulation_test_except_source_rules_is_listed`, naming these seven.
- **Fix:** add the seven files to the list.

Contradiction: yes — D-94.

### C3. Words of the advice stand in the code of the view, not in the data (D-482)

- **Place:** `src/browser/view/shared-condition-words.ts:14-38` — `NUMBER_WORDS`, `ORDINALS`, `RULE_NOUN`, `HAVE`, „tej grupy” in `rulesPhrase`, and `WHOLE_RULES = "Wszystkie reguły tej grupy mają"`. `src/browser/sim/data/hints.ts` holds only the rest of each sentence, after `{reguły}`. Commit 4db9c265; the plan's Slice 12 mandates it.
- **What is wrong:** D-482: hints "whose texts, places and moments stand in the game's data", and among what violates it "the words of a step written in the code of a screen". The subject and the verb of all three sentences, one of them a fixed text with no inflection at all, are such words. The function that picks a form may stand in code; the forms are text.
- **Why it matters:** D-482 has a later change correct a sentence of the tutorial in the data, and gives the exchange of the game's setting as the reason. Here half of each sentence is not there, so a reader of the data does not see the text the player gets. Item names already keep their plural forms in the data, so the pattern exists. The change itself writes to the entry (its Relations and Verification), so the method grades a departure from it Important (WAY-263).
- **Evidence:** the lines above. No test catches it.
- **Fix:** move the forms and the phrase of the whole group into `HINTS.sharedCondition`, write the text of `whole` out in full, and let the view only choose the form by the count. The texts on the screen do not change.

Contradiction: yes — D-482.

