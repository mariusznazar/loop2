done with concerns

# Return step — task `ekran-wyprawy`

- **Status:** `done with concerns` — the foundation and the other places now match the code; the concerns are three changes of wording the human sees at the merge (D-515 „icon” → „sign”, D-365 reworded, D-178 *Rejected*), listed under **Questions and concerns**.
- Worktree `the task's worktree`, branch `task/ekran-wyprawy`, from `fedf2d12` to `30fce920`. `.the-way` at `389d57f1`, equal to the gitlink.
- Method read whole: `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/skill/return_step.md`, `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/decisions/template.md`. Guidelines read whole: `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`.

## Commits

| Commit | Files (+/−) |
|---|---|
| `d10db3ce` docs: the log matches the screen of a map run (D-515, D-365, D-321, D-450, D-178, and the `tests:` clauses of D-311, D-346, D-370, D-368, D-40, D-276, D-308) | `foundations/decisions.md` (+50/−58), `tests/view/run-header-phone.test.mjs` (+6/−6), `tests/view/scene.test.mjs` (+1/−1), `tests/view/run-header-look.test.mjs` (+1/−1) |
| `efbcdf77` docs: comments and test names say what the screen holds today | `src/browser/run-screen.css` (+6/−6), `src/browser/styles.css` (+2/−2), `src/browser/view/body-row-cells.tsx` (+1/−1), `src/browser/view/gear-lines.ts` (+3/−3), `src/browser/view/status-row.ts` (+1/−1), `src/browser/view/tabs-area.tsx` (+1/−1), `tests/view/item-badges.test.mjs` (+2/−2), `tests/view/tabs-area.test.mjs` (+3/−3), `tests/view/world-goods.test.mjs` (+1/−1) |
| `30fce920` docs: loop2-play finds the table under „Plecak” on the phone and presses „Kronika” by its name | `.claude/skills/loop2-play/SKILL.md` (+6/−5), `.agents/skills/loop2-play/SKILL.md` (+6/−5) |

The tree is clean. Nothing was pushed and no history was rewritten.

## Checks

| Check | Command | Exit |
|---|---|---|
| foundation, before any edit | `python -B .the-way/elements/common/foundation_check.py` | 0 — „0 errors” |
| foundation, positive control | the same, with the old quotation „drawn by its icon alone” put back for a moment at `tests/view/run-header-phone.test.mjs:143` | 1 — „the quotation stands in no binding sentence of `D-515`”. The line was restored at once, so the check reads the working tree. |
| foundation, at `30fce920` | `python -B .the-way/elements/common/foundation_check.py` (without `--skip-test-citations`) | 0 — „0 errors” |
| instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 error, 0 warn, 126 info |
| skill copies | `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 — 8 tests OK |
| focused view tests | `npm test -- <file>` for `tests/view/scene.test.mjs`, `run-header-phone.test.mjs`, `run-header-look.test.mjs`, `tabs-area.test.mjs`, `item-badges.test.mjs`, `world-goods.test.mjs` | 0 each (from 05:13:41 to 05:14:13) |
| token values in the changed stylesheets | `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 — 4 tests OK |
| format | `npx prettier --check` on the 12 changed code and test files | 0 |
| lint | `npx eslint` on the 4 changed TypeScript files | 0 |
| size | `node tests/quality/eslint-size-rules.mjs` | 0 — 0 functions and files over a threshold in 551 files |
| size of the five guideline files | characters ÷ 2.5 of `styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md` and `coding-browser-api-client.md` | 313 980 characters, 125 592.0, unchanged. I changed no guideline file. |
| selector of the chronicle script of `loop2-play` | a one-off probe on jsdom (`.runs/return-step/probe-press.mjs`) drawing a tab „Kronika” with the counter „+3 nowe”, a tab „Teren” with its description and the pill „Wszystko” | 0. The old `textContent === "Kronika"` found nothing. The new `firstChild?.textContent === "Kronika"` found the tab, and it also found „Wszystko” and „Teren”. |

The full `npm test` was not run; that is the cycle's run. No command ran longer than 15 minutes.

## Foundation compared with the code

| Entry | What no longer matched | Correction |
|---|---|---|
| D-515 (binding sentence, *Verification*) | It said „Pauza” or „Wznów” is „drawn by its icon alone”. The header draws a text sign, „❚❚” or „▶︎” (`src/browser/view/run-header.tsx:44-45, 198`). In this log an icon is a file of `assets/icons/` drawn as a mask (D-43), and this button draws no such file. The accepted To do 3 says „narysowany samym znakiem”, and the tests and the code comments already say „sign alone”. | The wording is now „drawn by its sign alone”, and *Verification* says „as its sign”. The six `decision: D-515` quotations in `tests/view/run-header-phone.test.mjs` follow the new wording. The comment at `tests/view/run-header-look.test.mjs:257` says „sign alone”. |
| D-365 (binding sentence) | „… though it is no text and no text stands beside it, as the icon in the badge over the mage's head does (D-320)” reads as if the icon over the head had no text beside it. Since D-320 it has words beside it. | The sentence now reads „…, though it is no text and no text stands beside it, the role the icon in the badge over the mage's head takes too (D-320).” The meaning does not change. `tests/view/scene.test.mjs:993` quotes the new sentence. |
| D-321 (*Verification*) | It said the scene holds „no text”. The badge over the head now has words, and `tests/view/scene.test.mjs:400-416` allows them. | Now: „no text but the words of the badge over the mage's head (D-320)”. |
| D-450 (*Verification*) | „between the four cells and the backpack … moves the backpack down”. The backpack left the body row, and the test checks that the explanation is followed by what stands under the row (`tests/view/body-row-explanation.test.mjs:150-173`). | Now: „under the four cells, in the flow of the row so that it moves down what stands under the row”. The binding sentence „right under the four cells and above the backpack” is still true in both layouts, so it stays. |
| D-178 (*Rejected*) | It kept the old line. The template gives `unknown` for an entry marked `the cycle's`. | Now: „the body row as it stood, with no nature energy; what was weighed for the role of its number is unknown.” See question 3. |
| D-311 (*Verification*) | The pair of examples still covered parts that tests now hold with `decision: D-311` lines: the frame „Teraz / Potem” in one block with the scene (`tests/view/world-area.test.mjs:230-242`), the body row as four cards (`tests/view/body-row-cells.test.mjs:255-261`), the badges (`tests/view/item-badges.test.mjs`, `tests/view/world-goods.test.mjs`), and the backpack and gear beside the drawing (`tests/view/world-goods-look.test.mjs:109-110`). | `tests:` now names these parts. The pair keeps only the two columns, the place of the window and the width of the badges. |
| D-346 (*Verification*) | The pair „for the two picks across a change of the width”. `tests/view/chronicle-picks.test.mjs:75, 110, 163` and `tests/view/run-screen-phone.test.mjs:551` now hold it with `decision: D-346` lines. | Moved into `tests:`. The pair is gone. |
| D-370 (*Verification*) | The pair part on the menu „⋯” closing as the window opens. `tests/view/run-header-phone.test.mjs:337` and `tests/view/run-screen-phone-acts.test.mjs:445` now hold it. | Moved into `tests:`. |
| D-368 (*Verification*) | The pair part on the roles of the bar „Na co poszedł czas”. `tests/view/end-window.test.mjs:417-490` now holds it through the real stylesheet. | Moved into `tests:`. |
| D-40 (*Verification*) | Pair parts that tests now hold with `decision: D-40` lines: the badge of an item (`tests/view/run-controls-look.test.mjs:248, 291`), the button in force of the switch (`tests/view/run-controls-look.test.mjs:116, 136`), and the tile of a character of the send card (`tests/view/shared-controls.test.mjs:2689`). | Moved into `tests:`. The clock of the header stays in the pair, because `tests/view/run-header-look.test.mjs:108` has no `decision: D-40` line. |
| D-276 (*Verification*) | The pair part on the description under the name of a tab. `tests/view/shared-controls.test.mjs:4638, 4683` and `tests/view/tabs-area.test.mjs:308` now hold it with `decision: D-276` lines. | Moved into `tests:`. |
| D-308 (*Verification*) | The pair part on the bars: the bar of the running row in `running` whatever its condition, and the condition bars in `positive`, `warning` and `condition-unmet`. `tests/view/rule-plaques-look.test.mjs:46-71` now holds it through the real stylesheet. | Moved into `tests:`. The pair keeps the row backgrounds and the signs after a completion. |

Compared and left as they are:

- D-130, D-320, D-334, D-335, D-501 and D-515 were moved by the second fixer. I checked them, and no other pair part is held by a test.
- D-509, D-42, D-43, D-62, D-64, D-343, D-467, D-21, D-132, D-282, D-322, D-324, D-455, D-456, D-471 and D-474 keep their pairs. No test carries a `decision:` line for those parts. Examples: the 40 % of the pulse, which the tests read only as the token; the gap between the zones; the width of the badges in `tests/view/world-goods-look.test.mjs:181`, which has no decision line; the icon colour over the head in D-43; the menu bar in D-62 and D-132.
- `design-token-contrast`: its test `tests/invariants/test_design_token_contrast.py` changed in this change (+23/−…). `foundation_check.py` lists no sentence that changed while its test stayed the same; its whole output is „0 errors”.
- Part map: `foundation_check.py` reports no file claimed by no part. `src/browser/view/controls/react-joined-switch.tsx`, `react-item-badge.tsx`, `react-more-menu.tsx`, `src/browser/view/page-layout.ts`, `backpack-badges.ts`, `tests/view/stylesheet-rules.mjs` and the new tests are covered, so I added nothing.
- Glossary „badge of an item” (`foundations/glossary.md:381`) matches the code (`src/browser/view/controls/react-item-badge.tsx`), including its „Not:” for the badge over the head. No term is used against its entry.
- `guidelines/coding-browser-module.md`: the table „Files of this kind” has no rows for the new control files. That is correct by its own rule (line 223: a file added after the last audit has no row). Its list of shared controls (line 359) names `ReactJoinedSwitch`, `ReactMoreMenu` and `ReactItemBadge`. Nothing to change.
- `guidelines/styleguide-browser-view.md`: lines 134-138 and 151-152 already say that the icon over the head takes the colour of its words, and they name only the two scene plaques as layout dimensions in `run-screen.css`. Both are true. Nothing to change.

## Entries written or changed now

Decisions:

- D-515 (binding sentence and *Verification*): the word „icon” becomes „sign” — projected, row 1.
  - EN: in the phone layout „Pauza” or „Wznów” is the main button drawn by its sign alone.
  - PL: na telefonie „Pauza” albo „Wznów” to przycisk główny narysowany samym znakiem.
- D-365 (binding sentence): reworded, same meaning — the cycle's.
  - EN: the icon on the flying plaque stands in `text-strong`, the role the icon over the head takes too.
  - PL: ikona na lecącej plakietce stoi w `text-strong`, tak jak ikona nad głową maga.
- D-178 (*Rejected*) — the cycle's.
- *Verification* only: D-321, D-450, D-311, D-346, D-370, D-368, D-40, D-276, D-308. No binding sentence changed, and no pair of examples was added.

Invariants written or changed now: none. Environment facts: none. Glossary terms: none. Part-map changes: none. Projected entries written whole or in part now: none beyond the D-515 wording.

Of the identifiers in handoff item 9, I changed D-515, D-178, D-311, D-346, D-370, D-368, D-40, D-276 and D-308 now. D-365, D-321 and D-450 are outside that list. The rest stand as earlier steps wrote them.

## Settlements to record, each with its place

| Row | Place |
|---|---|
| 1 | D-515 (second paragraph) |
| 2 | styleguide `guidelines/styleguide-browser-view.md:457-458` |
| 3 | D-276 (first sentence) |
| 4 | styleguide `guidelines/styleguide-browser-view.md:1452-1454` |
| 5 | styleguide, rule „Bars of the game” (`:1272`, n = 4). The two „Otwarte dla człowieka” items are gone (0 hits). |
| 7 | invariant `design-token-contrast` (`foundations/invariants.md:500`) |
| 8 | D-40 (fourth paragraph) |
| 9 | D-42 (first paragraph) |
| 10 | styleguide `:1674` |
| 11 | D-335 |
| 12 | D-334 |
| 13 | D-40, already stated there; tied to it, no second entry |
| 14 | styleguide `:1272` (n = 3) |
| 15 | styleguide `:1272` (n = 1.5 and 3) |
| 16 | D-501 |
| 17 | D-334 |
| 18 | D-368 |
| 19 | D-346 |
| 20 | D-370 |

None of these was written now; I checked each one against its place.

## Questions and concerns

None blocks the merge. The request should show these three to the human:

1. **D-515: „icon” changed to „sign”.**
   - Why: the accepted projected wording says „drawn by its icon alone”. The code draws a text sign, and in this log an icon is a mask of an `assets/icons/` file, so the old wording is false.
   - Recommendation: accept „sign”. It matches To do 3 („samym znakiem”) and the tests.
   - If refused: return to „icon” and change the six test quotations back.
2. **D-365: binding sentence reworded.**
   - Why: the old sentence could be read as saying that the icon over the head has no text beside it.
   - Recommendation: accept.
   - If refused: return to the old sentence, which is loose but not false in its main clause.
3. **D-178 *Rejected*: kept the old line and added that what was weighed for the role of the number is unknown.**
   - The way not taken: replacing the whole field with `unknown`. That would drop a way the human weighed and approved earlier, for the part of the question that did not change.
   - The template's form for *Rejected* is `<…> | none considered | unknown`, so the mixed line is a reading of it (the review of fix 1 left the same point unclear).
   - If the human holds to the strict form, the field becomes `unknown` alone.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!.runs' | xargs -0 rg -U -n -i <pattern>`:

- `pace\s+buttons?|buttons?\s+of\s+the\s+pace|przycisk\w*\s+tempa`:
  - Changed: `src/browser/view/tabs-area.tsx:5-6` and `src/browser/run-screen.css:160-163` (the filters took „the look of the pace buttons”; `src/browser/styles.css:1305-1310` says they do not), the test name and the assert message in `tests/view/tabs-area.test.mjs:384-407`, and `src/browser/view/status-row.ts:122` („a button of the switch of the pace”).
  - Left as true: `tokens.css:89`, `styles.css:1189`, `react-button.tsx:40`, `run-header.tsx:9`, the styleguide at `:395`, and the tests that name the buttons of the switch.
- `line of the backpack|line of the gear|wiersz plecaka|wiersz wyposażenia …`:
  - Changed: `src/browser/view/gear-lines.ts:45, 99`, `tests/view/item-badges.test.mjs:87`, and the test name at `tests/view/world-goods.test.mjs:246` („no longer holds” → „holds no”).
  - Left as they are: the *Rationale* and *Rejected* passages at `foundations/decisions.md:9340, 12301, 14427`.
- `no\s+text\s+(stands\s+)?beside`:
  - Changed: `src/browser/styles.css:1449-1450` (the badge over the head was listed among icons with no text beside them).
  - Left: the *Rationale* of D-512. True and left: `styles.css:808` and `run-screen.css:1510-1513` (the flying plaque).
- Text on the scene: `src/browser/run-screen.css:1233-1236` changed (no text „but the words of the badge over the mage's head”; „under the lines the drawing” became „in a card of its own the drawing”).
- The body row wrapping by width: `src/browser/view/body-row-cells.tsx:6` changed. The layout, not the width, sets the pairs one under the other (`run-screen.css:975-982`).
- `sam(ą|ym)\s+(ikon|znak)|(icon|sign)\s+alone|as\s+its\s+icon`: changed D-515 and `tests/view/run-header-look.test.mjs:257`. Every other hit says „sign alone” or concerns the tiles of Postać.
- Old phone layout (`world,\s+the\s+program\s+and|under\s+the\s+whole\s+program|card\s+of\s+the\s+world …`): only the *Rationale* and *Rejected* of D-515, left as they are.
- New names (`page-layout|pageLayout`, `backpack-badges|backpackBadges`, `stylesheet-rules`, `ReactJoinedSwitch|ReactMoreMenu|ReactItemBadge`): they appear only in their code and tests and in `guidelines/coding-browser-module.md:359`, which is true.
- `.claude/skills/loop2-play/SKILL.md` and its copy `.agents/skills/loop2-play/SKILL.md` — changed outside the task's *To do*, as handoff item 8 sends:
  - Line 145: the table of revealed tiles stands under „Plecak” in the phone layout.
  - Lines 340-355: the chronicle script presses a button by its first text node, so a tab „Kronika” with its counter („Kronika +3 nowe”) is found. The old exact `textContent` match found nothing then (jsdom probe above).
  - The expected measure line was already corrected by fix 1 (`55f03a4d`).
  - Not walked in a real browser.

No code was taken over from existing code, so there is no repeat to merge.

## Reaches beyond the dispatch

- `foundations/decisions.md` read whole for D-321, D-365, D-450, D-512 and D-274, and the binding paragraphs of D-44 and D-499, to compare item 1 and the projected parts 23, 24 and 26 of the plan.
- `src/browser/AGENTS.md` read whole (instruction for `src/browser/`).
- `reports/review-fix-1-report.md` read whole, `reports/planner-report.md` concern 7 and the `loop2-play` lines of `reports/fix-1-report.md`. Item 8 cites both; read for what the earlier fix changed in the skill.
- `the user's rule file scripts.md` and `git.md`, the user's own rules for scripts and commits.

## Working copies

`.runs/return-step/` held the diff of the log, the extract of the *Verification* fields, the check outputs and the probe `probe-press.mjs`. It was removed by full path before returning.

These were seen and are not mine; I left them as found: `.runs/checks/`, `.runs/slice-1/`, `.runs/probe1.txt`, `.runs/dec1.txt`.

## Unread material

- `.runs/task-cycles/ekran-wyprawy/frozen-task.md`: read lines 292-453 (*Context* to *Out of scope*, *Settlements to record* and *Decisions in play* included) and line 63 (To do 8) whole, plus targeted searches of To do 3 (`❚❚`, „samym znakiem”). The rest of *Description* (lines 1-291) was not read.
- `.runs/task-cycles/ekran-wyprawy/plan.md`: *Foundation entries* (lines 1-51) read whole. *Coverage* (lines 483-555) not read; I worked from the task's *Settlements to record* and the entries themselves.
- `guidelines/coding-browser-api-client.md`: measured, not read; I changed no file of its kind.
- The other slice and fix reports: not read, except what is named under the reaches above.

## Searches not found or unclear

- Unclear: whether the template's `unknown` for the *Rejected* of a decision marked `the cycle's` binds an existing entry that a cycle changes, or only a new one (D-178; question 3).
- Unclear: whether „icon” in an accepted projected entry may name a text sign. The log uses „icon” only for the masks of `assets/icons/` (D-43), so I read it as false here (D-515; question 1).
