PASS 5d1fb167d864bb6b9b95219c76d8c2e7541e92ae

# Review of correction 1, task "edycja-reguly"

Range `14a949c7..5d1fb167` (commits `05a8d536`, `5d1fb167`), computed with `git diff` and `git log`; `git rev-parse HEAD` = `5d1fb167d864bb6b9b95219c76d8c2e7541e92ae`, the head given. Process pin checked: `git -C .the-way rev-parse HEAD` = `33adedc82603015eea7cce7fbf9cb005dfd78bf4` = the gitlink. Method: `.the-way/task-cycle/review/SKILL.md` and `fix.md`, the human's remarks in place of a findings file.

Diff: `src/browser/program-panel.css` (phone block only: `.condition-connective` width `--space-xl`, `.condition-bracket` padding `--space-2xs`, `.condition-deep` margins following, comment moved and rewritten), `tests/view/rule-signs.test.mjs` (two cases, helpers `pickProgram` and `marksOfEditing`), `foundations/decisions.md` (D-300 *Verification* only).

## Blocking findings

none

## Minor findings

### M-1. Rows of the fourth list and deeper are narrow on a phone during a map run, and a long word breaks inside itself

- **Where:** `src/browser/program-panel.css:1250-1262` (the phone block); `src/browser/program-panel.css:1030-1033` (`overflow-wrap: break-word` on the row button).
- **What:** at 360 × 740 px with touch, on the screen of a map run, the button of a row in the fourth list and deeper is 92–93 px wide. At 2 or 3 lists the same buttons are 122–182 px. Rows wrap to 3–4 lines (77–98 px high), and „Temperatura” breaks as „Temperatu / ra” in the rows of the fifth and sixth lists. My word check found no broken word at 4 lists in this program, because its fourth list holds no „Temperatura”. At the same width (92–93 px) the word would break there too. On Programy, where no mark stands, the rows are 108 px wide and no word breaks.
- **Why only Minor:** no text crosses its frame and the page does not scroll to the side, so D-396 holds. Remark 1 left the choice to the correction („narrower cells of the deepest lists or a limited depth”). Before the fix these rows were narrower still and the page scrolled. Breaking inside a word is the stylesheet's deliberate fallback, not a fault of this diff. The cost to the player: the deepest rows read in broken words. Only the rejected alternative removes that: the indent stops at the fourth list on a phone. It would change D-288's sentence „From the fifth list on, … the indent grows no more … with „poziom {n}” at its top”, so it is the human's call, not the correction's.
- **Evidence:** my walk (below), measures `p-4-closed.json` … `p-6-closed.json` and the word probe. They lay under `.runs/review-correction/`, outside the record; I looked at a screenshot of the five-list condition and did not keep it.

### M-2. The head comment of the phone block says the opposite of the rule under it

- **Where:** `src/browser/program-panel.css:1153-1156`.
- **What:** the comment says that what an open row unfolds „takes the whole width of the frame of the condition, the column of the words and every bracket the row stands in”. The rule at `:1264-1271` and the styleguide (`guidelines/styleguide-browser-view.md:1516`) say that it goes back over neither.
- **Scope:** the comment is from the whole change (fix M-6), not from this diff, and the correction reported it under "Defects left uncorrected". By `fix.md` it is a Minor note outside the fix diff. It misleads the next reader of the phone block, which the tutorial task touches again.

## Out-of-scope findings

- **Four lists overflowed too, not only five.** The cycle's `request.md` item 1 says "up to four levels are fine". The correction measured 374 px at 4 lists before the fix. I measured 360 px at 2–6 lists after it. The description of the request should say that four, five and six were affected. That is the orchestrator's text.
- **The page stands at its top after the end-of-run window** (the correction's concern 3). This is no fault: D-370 accepts it word for word, „a player who had scrolled the screen is at its top when the window opens, and the scroll is not kept after the window closes”.

## Each remark: made or not

| Remark | Made | Evidence |
|---|---|---|
| 1. No sideways scroll at 360 px for a deeply nested condition, fixed inside the frames, walked with touch; screenshot in the description | **made** | My walk: `scrollWidth` 360 at 2, 3, 4, 5 and 6 lists on the screen of a map run, with no row open and with the deepest row's pick open. The same at 4, 5 and 6 lists on Programy. No element of the editing outside the window. No text leaf beyond its button, list or cell. Pick cells at least 150 px wide with no content wider than its box. The switch of the fourth list stands in a top line 184 px wide, its content 184 px (the 178 px switch with 6 px to spare, as the new comment at `:1242-1249` says). From the fifth list on, three boxes are 3 px wider than their own box: the deep list's frame set back by negative margins, which stood before as well (5 px then); it makes no scroll. The computer layout at 1280 × 720 for 5 and 6 lists: page 1280 px, nothing outside, cells at least 124 px; the diff changes no rule outside `@media (width < 1280px)`. Touch: all 89 controls of the six-list editing with its deepest pick open are at least 48 × 48 px. The screenshots exist: `gh api` shows commit `803945ea…` of `mariusznazar/screenshots` holding `loop2/edycja-reguly/correction1-five-lists-360-top.png` and `…-deep.png`. Putting them in the description is the orchestrator's step. |
| 2. Drag copy: let through | **not touched** (as remarked) | The diff touches neither `rule-drag.ts` nor `.rule-drag-lift`. |
| 3. Walk „Teraz”/„Potem” during an editing and the end-of-run window over an open editing; tests of where ✓/✗ must not stand; the menu bar let through | **made** | My walks repeat the correction's results (below). The two new cases test absence for real (below). D-300's *Verification* names them truthfully. The diff touches neither `menu-bar.tsx` nor the menu bar's stylesheet. |
| 4. The decisions read only in part by the review of the whole change, read whole by this reviewer | **made by this review** | Section "Remark 4" below: 18 decisions read whole. All 18 hold. |

### Remark 3 in detail

**Walk „Teraz” / „Potem”.** The state is the correction's `state-potem.mjs`: rule 1.2 runs now, rule 1.1 wins next. Then the editing of rule 1.1 is opened.

| Layout | Act | Editing open: page scroll before → after, editing | Control, editing closed: scroll before → after |
|---|---|---|---|
| computer 1280 × 720, mouse | click „Teraz” (reguła 1.2) | 120 → 120, open, same breadcrumb | 120 → 263 |
| computer | click „Potem” (reguła 1.1) | 120 → 120, open | 120 → 192 |
| phone 360 × 740, touch | tap „Teraz” | 60 → 60, open, tab „Program” picked | 60 → 934 |
| phone | tap „Potem” | 60 → 60, open | 60 → 934 |

No other element scrolled. On the computer the control after „Teraz” reached 263 px where the correction saw 303 px, and on the phone the same 934 px for both rows. Each still shows that the click landed. The rows sit next to each other at the end of a short program, so centring them clamps at the same place.

**Walk of the end-of-run window.** The state is the five-list game three game minutes before the character dies of cold. In the editing of rule 1.1, the row „Zapas poniżej 8 szt. · Patyk” (path `1.1.1.0`) is open and „5” is typed in its field. Then „Wznów”.

| Layout | While the window stands | After „✕” |
|---|---|---|
| computer | window „Mag zamarzł” 1248 × 576 at 16, 112; editing in the document, not seen; page at 0 | editing seen, same breadcrumb, same row open with its pick, field „5”, row reading „Zapas poniżej 5 szt. · Patyk”; focus on „Koniec przejścia” |
| phone | window 344 × 520 at 8, 140; editing not seen; page at 0 | the same |

This keeps D-311 („stands again as it was”, with its pick open and its typed text) and D-370 (focus on „Koniec przejścia”, page at the top).

**On Programy in the real browser.** While a map run stands, the visible editing holds 0 marks at 4, 5 and 6 lists. The editing of the screen of the map run stays in the document, hidden, with its 7 marks, which keeps D-311 and D-515.

**The new cases of `tests/view/rule-signs.test.mjs`.**
- „the editing of a saved program picked during a map run and the editing on Programy show no ✓ or ✗ beside a condition” (`:266`).
  - It first asserts the copy's marks as a precondition.
  - It counts both named marks (`[aria-label$='teraz']`) and every element whose text is ✓ or ✗ alone. A mark drawn with no name fails it as well.
  - **Mutation run by me:** `src/browser/view/rule-panel.tsx:422` changed to `const judged = ruleSigns(state)?.judgement.marks;` (no gate on the copy), alone. After a rebuild the case fails at `:285`: got `{"named":[["✓","spełniony teraz"],["✗","niespełniony teraz"]],"signs":["✓","✗"]}`.
  - With the assertion at `:285` disabled, the second block (Programy while a map run stands) fails on its own at `:290`. So each block catches the break alone.
  - The file was restored and rebuilt, and the run is green.
- „while a character runs an earning loop and no manual map run stands, the editing of its program on Programy shows no ✓ or ✗” (`:302`).
  - It asserts its setup (a loop of character 1, no manual run) and would fail on any ✓ or ✗ drawn in that editing.
  - In today's code the panel gives marks only where `copyShown = shown.kind === "copy" && run !== null` (`program-panel.tsx:389`), and `ruleSigns` reads `state.run` alone. So a single break of either does not reach this case: it fails only when both break, which the correction states and shows in `correction-1-probes/red-run.txt`.
  - It is no assertion-free test. It is the only case that holds the earning-loop clause of D-300.
- Testing guideline (`guidelines/testing.md`, read whole) compared:
  - preconditions stand before the act and are marked;
  - the map is chosen by identifier (`forestEdge`);
  - `assert` comes from `page-document.mjs`, which is imported first;
  - the refactor of the D-308 case into `pickProgram` keeps its assertion. Its precondition message changed from „a saved program is picked” to „the program is picked”, with the same check.
- **D-300 *Verification*** (D-300 read whole): the added clause names exactly the three situations the two cases build — a saved program picked on the list during a map run, Programy while a map run stands, Programy while a character runs an earning loop — through the real program panel. The binding text and the pair of examples are unchanged. The quoted `decision:` sentence in both cases is D-300's first binding sentence word for word, and the foundation check passes.

## Remark 4: the decisions read whole

The review of the whole change lists the decisions it read only in part in its *Unread material*, `reports/review-whole-report.md:302-305`. The list holds **18**, not 16: D-124, D-93, D-350, D-486, D-336, D-507; D-311, D-515, D-40, D-42, D-499, D-501, D-308, D-43; D-166, D-370, D-396, D-274. Its coverage table at `:179` lists 17 of them, without D-43. I read all 18 whole, each from its heading to the next (`foundations/decisions.md`), after finding them with `decision_index.py --decision`.

Method for each:
- every test file that cites it (69 files, each run alone, all green — see Checks);
- the code where the change reaches its binding sentences;
- my walk in the browser where the sentence is about what the screen does.

| Decision (lines) | Holds at the head? | What shows it |
|---|---|---|
| D-40 (5166-5191) | yes | Bracket on `bracket` with a dashed edge in `bracket-border`, and controls in a bracket reading the place's frame: `program-panel.css:977-981` (`--place-control-border: var(--bracket-border)`) and `condition-frames.test.mjs:186`; the other roles through their cited tests in 13 files; contrast invariant green. |
| D-42 (5208-5227) | yes | `tests/invariants/test_design_token_contrast.py` OK (5), which includes the pairs of the bracket; `body-row-motion`, `headquarters-screen` green. |
| D-43 (5229-5242) | yes | `tests/invariants/test_browser_view_token_values.py` OK (4); the correction's values are tokens (`--space-xl`, `--space-2xs`, `--frame-width`). |
| D-274 (5566-5596) | yes | „Gotowe” is the main button and „Usuń regułę” destructive: `rule-editing.test.mjs:402`. „+ reguła” and „+ grupa” are actions of a section: `rule-editor.test.mjs:746`. |
| D-396 (5706-5725) | yes | Walk: no sideways scroll at 2–6 lists on both screens; no text over its frame; all 89 controls of the six-list editing at least 48 × 48 px. The touch for each act was a tap. See M-1 for the narrow deep rows. |
| D-499 (5727-5742) | yes, through a recorded narrowing | The editing on `panel` is framed in `accent` (`program-panel.css:717`) and its section headings „Kiedy” and „Co robi” are in `accent` (`:794`). These are not among D-499's own uses, and its *violates* names „a heading … written in `accent`”. D-288 settles both („on `panel` framed in `accent`”, „each under a small heading in `accent`”) and records **„narrows D-499”** in its *Relations*. That is the way the template gives for a use that departs from a whole-product decision (`.the-way/elements/decisions/template.md:163-168`). The drag copy framed in `accent` (`:659`) is a block over the screen on `panel`, a use D-499 names. |
| D-501 (5759-5774) | yes | The menu „⋯” of a condition row is the shared one: the Escape case `rule-editing.test.mjs:588`, and the „⋯” cases of `shared-controls.test.mjs:4861-5158`. |
| D-507 (5776-5791) | yes | „Usuń warunek” and „Usuń nawias”: `condition-window.test.mjs:839,940`. „Usuń regułę” and „Usuń z regułami”: `rule-editing.test.mjs:402,443`. In the browser, „Usuń nawias” is drawn red. |
| D-124 (8800-8818) | yes | `program-panel.test.mjs:471`, `rule-editor.test.mjs:658,679`, `rule-pick-view.test.mjs:1045` (adds „Zawsze → Eksploruj” at the end, never disabled, the editing in place of the list with the condition's pick open). |
| D-93 (9168-9223) | yes | 38 citations in 13 files, all green, among them `program-panel`, `program-editor`, `rule-editing-place`, `rule-editor` and the simulation files. |
| D-166 (9442-9468) | yes | `program-panel`, `program-list`, `rule-editing-place`, `run-screen`, `account-screen` green. The copy is shown only when `shown.kind === "copy" && run !== null` (`program-panel.tsx:389`) and stands once on the list (`:206`). |
| D-308 (11140-11219) | yes | `rule-signs.test.mjs` (8 cases), its simulation pair, `rule-plaques`, `condition-lines`, `rule-editor` green. The signs stand at the copy alone (`program-panel.tsx:507`). |
| D-350 (11307-11322) | yes | `program-panel.test.mjs:411,449,1991,2023`, `rule-editing-place.test.mjs:397`. |
| D-486 (11343-11360) | yes | The legend is gone while the editing stands: `rule-legend.test.mjs:197`. Descriptions in cells and the one switch: `rule-panel-descriptions.test.mjs:174,220,315`, `descriptions-game`. In the browser at 360 px the pick cells stand 132–135 px high, which suggests descriptions under their names; I did not read their text. |
| D-311 (11930-12073) | yes | The editing is not seen under the window and stands again as it was, with its pick and its typed text: my walk on both layouts. It closes as the question appears: `rule-editing-place.test.mjs:461`, `rule-editing.test.mjs:699`. It stands in the program column in place of the list, with the tabs unchanged: `run-screen.test.mjs:465`. |
| D-336 (12208-12244) | yes | My walk on both layouts (table above), and `rule-editing-place.test.mjs:435`. |
| D-370 (12540-12567) | yes | Walk: the window in place of the screen, the page at 0, focus on „Koniec przejścia” after „✕”. Phone width 344 at 8 px is the content column of a 360 px page area. 18 citations in 9 files green. |
| D-515 (12718-12735) | yes | Walk: the editing in tab „Program”, which stays picked through the taps. `run-screen-phone-acts.test.mjs:339` (a tap on „Teraz” during an editing picks „Program” and keeps the edit open), `run-screen-phone.test.mjs:533`. |

No binding sentence of the 18 is left unkept, so remark 4 adds no finding. One caveat on D-499: a reader of D-499 alone does not see the narrowing, which is recorded on D-288 alone. That is the template's form, so I report no finding.

## Declined to judge

- The look of the lifted copy of a dragged rule: remark 2 lets it through.
- The two-line menu bar between 800 and 1279 px: remark 3 lets it through.
- Whether the deepest rows should get room by stopping the indent at the fourth list on a phone: it would change D-288, so it is the human's call (M-1).
- The clock running while an editing stands (D-311's *complies*): my walks ran with the map run paused after a reload; the diff does not touch it.

## Checks run

| Check | Result |
|---|---|
| `npm run build` in a worktree of the head | exit 0 |
| `node --test tests/view/rule-signs.test.mjs` | exit 0, 8 pass |
| Mutation of `rule-panel.tsx:422` (no gate on the copy), rebuild, the same file | exit 1: the first new case fails at `:285`. With that line disabled, the case fails at `:290`. Restored and rebuilt (exit 0). |
| `node --test <file>`, one at a time, for each of the 56 files under `tests/` that name `gameStylesheetText`, `program-panel.css`, `stylesheet`, the classes `condition-connective`/`-bracket`/`-deep`, `space-2xs`, `rule-signs` or D-300 | all exit 0 |
| `node --test <file>`, one at a time, for the 31 further files that cite one of the 18 decisions | all exit 0; 1,863 passing cases in the 87 files |
| `npm test -- <file>` for the Python tests that read the stylesheets: `test_browser_view_focus_outline.py` (3), `test_browser_view_framework.py` (9), `test_browser_view_token_values.py` (4), `test_design_token_contrast.py` (5), `test_design_token_sources.py` (2), `test_icon_file_content.py` (2) | all exit 0, OK |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, „0 error, 0 warn, 126 info” |
| `npx prettier --check src/browser/program-panel.css tests/view/rule-signs.test.mjs` | clean (exit 0). `foundations/decisions.md` warns, but the formatting invariant does not cover it (`PRETTIER_PATTERNS`, `tests/quality/test_quality_invariants.py:18`), and it warned before the range too. |
| `npx eslint tests/view/rule-signs.test.mjs` | exit 0 |
| Browser walk (manual), with the method below | as reported above |
| Console | No line of the game's own (`uncaught`, `saved-game-load`) in the computer session or in the second phone session. Only the 401 before sign-in. The first phone session was closed before I saved its console; the console files of the tool, which cover both sessions, hold no such line either. |

**How the walk was made:**
- `npm run local` from a worktree of the head; Playwright CLI 0.1.22.
- Phone: 360 × 740 with touch (`.playwright/cli.phone.config.json`), every act a tap. Computer: 1280 × 720 with no touch, every act a click.
- A made-up account `reviewer@example.test`.
- States from the correction's probe builders, sent by the save request.
- Measures by reading the page: `scrollWidth`, the boxes of the editing, text leaves against their button, list or cell, words broken across lines through `Range.getClientRects`, and controls under 48 px.

**Not run:**
- the full `npm test`: it is CI's;
- the mutation tool: no simulation file changed.

No command ran longer than 15 minutes; the longest, the 56 stylesheet-reading files one at a time, took about 9 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-288: three sentences found by search, on the depth of lists, the accent frame and the section headings, to judge M-1 and D-499. D-300 read whole, because the correction changes its *Verification*.
- `.the-way/elements/decisions/template.md:160-171`: what `narrows` means, for D-499.
- `guidelines/styleguide-browser-view.md:1500-1519`: the rules of the editing (column of the words, the open row), for M-2 and for the narrower column.
- `guidelines/testing.md`, read whole: AGENTS.md requires it before a review of tests.
- `src/browser/program-panel.css:970-1120, 1145-1284`; `src/browser/view/rule-panel.tsx:418-424`; `src/browser/view/program-panel.tsx` (the copy gate); `src/browser/sim/game.ts:225-250` (`ruleSigns`): to judge what the new tests can catch.
- `reports/review-whole-report.md:179, 298-340` and `request.md:48`: the list of decisions read in part, and where „16” came from.
- `gh api repos/mariusznazar/screenshots/commits/803945ea…`: that the correction's screenshots exist.

## Working copies

- A git worktree of `5d1fb167` at `.runs/review-correction/head`, its `node_modules` a junction to the reviewed worktree's. The junction was removed first, and the reviewed `node_modules` checked intact. Then `git worktree remove --force`, and `git worktree list` shows no entry.
- The worktree held:
  - my probe scripts (`.runs/correction-1/`), the account and two local-start databases (`.runs/local-start/`);
  - one screenshot I looked at and did not keep (`.playwright-cli/rv-five-deep.png`).
  All of these went with it. Both local starts were stopped (`npm run local:stop`) and the three browser sessions closed.
- Remaining, as evidence: `.runs/review-correction/`:
  - the test lists and results (`focused.txt`, `focused-dec.txt`, `css-tests.txt`, `dec-tests-extra.txt`, `citations.txt`);
  - the mutation runs (`mut1.txt`, `mut1b.txt`);
  - the walk measures (`p-*-closed.json`, `now-*.json`, `end-*.json`);
  - the check outputs (`fc.txt`, `ci.txt`, `build*.txt`, `local*.txt`);
  - the index of the 18 decisions (`decisions18.md`);
  - the console files (`checks/`), which may hold the made-up account's number, so they go into no commit.
- The reviewed worktree's `git status` is clean.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1500–1519 only, not whole.
- `guidelines/coding.md`, `src/browser/AGENTS.md`: not read. I changed no product code; the reviewed code change is six declarations of the phone block.
- `.the-way/task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`, `review/SKILL.md`, `review/fix.md`, `guidelines/testing.md`: read whole.
- The 18 decisions of remark 4 and D-300: read whole. D-288: three sentences by search, not whole.
- The correction's probe scripts: read whole, used in copies.
- The rest of the record (`task-frozen.md`, `plan.md`, the earlier reports): not read.

## Searches not found or unclear

- **„16 decisions” (remark 4 and `request.md:48`):** the whole-change review's *Unread material* lists 18 decisions read in part (6 + 8 + 4), and its coverage table 17. The request's sum of 25 + 16 = 41 does not match its own list. I read all 18.
- **A broken word in the fourth list of this program:** none found, because that list holds no „Temperatura”. The break is inferred there from the equal row width (M-1), not seen.
