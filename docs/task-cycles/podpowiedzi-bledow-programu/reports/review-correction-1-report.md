FAIL 581a45c1194e5d8ef22f351ab44e917a25ee56c0

# Review of correction 1, range 7764ccdf..581a45c1, and of 6f6a61a5..581a45c1 against the decisions of remark 7

The correction makes what the remarks ask and breaks nothing itself. The three blocking findings lie in the earlier part of the whole change; two of them stop the gate. Counts: 3 blocking, 1 Minor, 0 out of scope.

## Critical

None.

## Important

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

## Minor

- **c1.** `src/browser/view/rule-fault-words.ts`, `joinedSentence`: a condition joined with „lub” is put in round brackets also when it stands alone in the quotation. The explanation reads „(Zapas poniżej 8 szt. · Patyk lub Temperatura poniżej 35 °C) → Wędruj”, while the row reads the same with no brackets; the task (To do 4) wants the quotation "tak, jak pisze je jej wiersz". Brackets belong only where the group's condition and the rule's are joined by „i”. Seen by calling both functions of the built game. Came with the fix of m3 (c28d04d9).

## The remarks

| Remark | Verdict | Evidence |
|---|---|---|
| 1 | **made** | `tutorial-shared.ts` is byte for byte the file before cc175d1a; the panel reports no `place` and no `groups`. Text and mark come from one `advisedGroup`. The new case compares the text with the marked row's condition, before and after a fold, and passes. The author's walk shows the same in the browser. The known smaller flaw is back, as the remark accepts |
| 2 | **made** | ESLint and Prettier exit 0 on the files of the range; the layout test, 27 of 27, passes |
| 3 | **made** | the sentence now gives the mark only "where D-305 is certain of the cause"; it agrees with D-305 and no longer contradicts its own beginning |
| 4 | not of this correction | the stages the orchestrator runs next; C1 and C2 should be fixed before them |
| 5 | **made, one case open** | the report gives a verdict for each case and the script's assertions match it. I read the script and did not run it again. Unchecked with its reason: the finger drag of case (b) on the phone |
| 6 | not of this request | nothing in the range touches it |
| 7 | **made here** | below |

f1 of the last review is fixed: the wrong citation of D-811 is gone. m9 and m10 (`tests/sim/saved-game.test.mjs:694-699`) remain Minor; no remark names them.

## Remark 7: the change against each decision, all seventeen read whole

| Decision | Verdict |
|---|---|
| D-39 | holds: `warning` says that something is not carried out; its outline of a row is D-811's narrowing; no bar in `warning` |
| D-93 | holds: counts now come minute by minute, with the same starts, resets and places; the mark changes no count |
| D-206 | holds: version 30, one above 29; the faults are named as passed over by the reader; older documents lose nothing that asks for a sentence |
| D-213 | holds: the load refuses only bad form or fields that disagree, reads no game data for it beyond identifiers, and repairs nothing |
| D-279 | holds: the outline speaks of two rules, as D-811 says. The mark's frame stays `control-border` beside its `warning` text, as D-44 lets the button in `positive` do |
| D-280 | holds: „Pokaż podpowiedzi od nowa” brings the advice back too |
| D-288 | holds: the mark is the row's only button and opens no editing; see c1 on the brackets of a quotation |
| D-296 | holds: in the header the mark stops its own click; on a phone it stands at the right end of its line, off the centre |
| D-306 | holds: the mark stops the press, the key and the click; the explanation is a row of its own |
| D-308 | holds: no background and no bar changes; the refactoring of the combat context keeps the judgement |
| D-310 | holds: a rule outside the repertoire or with a gone element gets no mark; no reason changes |
| D-396 | holds: 48 x 48 px in the phone layout; the layout test measures the open explanation and the folded group |
| D-482 | **broken**: C3. Otherwise holds: one step, the page in reach, counted once shown |
| D-499 | holds: neither the mark nor the outline takes `accent` |
| D-500 | holds: D-295 narrows it for the mark of a folded header; the explanation is no tree, group, section or list |
| D-525 | holds: with every fitting group folded, or under the editing, the step does not stand and does not count |
| D-528 | holds: brought back while the program still holds the group, the advice stands at once |

C1 and C2 came out while checking these and break D-47 and D-94, which the handoff does not name. I grade them blocking and not as notes outside the diff, because the gate cannot pass with them.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | 581a45c1, clean, before and after |
| `node scripts/build.mjs --check` | exit 0, `dist` is that of the head |
| `npx eslint --max-warnings 0`, `npx prettier --check` on the code files of the range | exit 0, exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node --test --test-concurrency=3` on program-panel-advice, tutorial-shared-condition, tutorial-tracker, shared-condition-words, sim/shared-condition, rule-fault* | exit 0, 81 pass |
| `node --test tests/browser/screen-layout.test.mjs` | exit 0, 27 pass, 53 s |
| `tests/quality`, all of it, through the heavy queue | **exit 1**, 103 tests, 1 failure: C2; 289 s |
| `tests/invariants`, files `test_browser*` | **exit 1**, 16 tests, 1 failure: C1 |
| the same, files `test_cross*`, `test_design*`, `test_simulation*`, `test_icon*`, `test_node*`, `test_python*` | exit 0 each |
| `reports/review-correction-1-focus.test.mjs`, headless Chromium | C1 |

Not run: `npm test` as a whole (limit of the cycle); `tests/invariants` of the account, application, balance, deployment, container and local start files; the author's walk again; the new case on the code before the revert, whose failure only the author's report shows; StrykerJS, which D-94 gives to the review of the whole change (see the last section). No check ran longer than 15 minutes.

Changed invariant tests in the correction's range: none.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-305, D-810, D-811, D-295 (entries the change writes and the remarks rest on), D-44, D-47, D-530, whole; D-29 and D-548 also printed whole and not needed. D-94: found by search, only its lines in the search output read.
- `foundations/invariants.md`: `browser-view-focus-outline`, for C1; `tests/quality/test_mutation_test_selection.py`, for C2.
- `plan.md`: lines about the words of the advice, by a search, to see where C3 comes from. The handoff does not name this file, so this reach went against its limit on the cycle's files; nothing but the origin of C3 rests on it.

## Working copies

`.runs/review-correction-1` (extracts, probes, logs): removed. The focus probe is kept beside this report; to run it, copy it to `.runs/review-correction-1/focus.test.mjs` and run `node --test` on it after a build. `.runs/measure/` untouched.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` were not read whole, only their changed lines and the section on the hints; the handoff names no guideline file.
- The code of the whole change was read for the simulation and view files that touch the seventeen decisions; its tests were not read beyond the correction's and the layout test.

## Searches not found or unclear

- StrykerJS: D-94 has the reviewer of the whole change run it on the changed functions of the simulation. `review-whole-report.md` and `review-whole-fix-report.md` name no such run; line 76 of the first says that its reviewer made no mutations of the new tests. I found no run elsewhere in `reports/`, where the executors leave it to the reviewer. The list of C2 has to be complete before such a run.
