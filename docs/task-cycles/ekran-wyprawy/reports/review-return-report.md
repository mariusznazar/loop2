PASS 30fce920b86a7783a7846f3aa93a14dc4bd8713f

# Review of the return step's commits — task `ekran-wyprawy`

- Range `fedf2d12aab33b54884f17cc44e4528d36f470a0..30fce920b86a7783a7846f3aa93a14dc4bd8713f` (commits `d10db3ce`, `efbcdf77`, `30fce920`), worktree `the task's worktree`, branch `task/ekran-wyprawy`. `git rev-parse HEAD` = `30fce920…`, the head given. `.the-way` at `389d57f1`, equal to the gitlink (`git ls-files --stage -- .the-way`).
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole; the review of the return step's commits, section 2, against the frozen task and the entries the return step writes or corrects.
- Counts: blocking 0, Minor 3, out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

1. **D-515: the word changes to „sign”, but the definition still says „icon”, and task 5 will copy the entry from it** — `foundations/decisions.md:12947` and `:12954`.
   - The change is faithful to the task and to the code (see "The three wording changes" below).
   - The source is the projected entry in the project definition, which lies outside the repository. The frozen task quotes it at `.runs/task-cycles/ekran-wyprawy/frozen-task.md:359`: „„Pauza” or „Wznów” as the main button drawn by its icon alone”.
   - The same task says the whole phone-layout entry is written by task 5 (`frozen-task.md:354`: „zapisuje zadanie 5 … cały wpis”). If the definition is not corrected too, task 5 writes the entry whole from it and brings „icon alone” back. The six quotations in `tests/view/run-header-phone.test.mjs` would then fail the foundation check, or be changed back to match.
   - Question 1 of the return-step report (`reports/return-step-report.md:112-115`) asks the human to accept „sign”. It does not say that the definition's projected entry needs the same correction.
   - Recommendation: the request names it next to that question. I could not check whether the projected English of D-274 says „icon” for the same button, because the definition is outside my reach. Under „Searches not found or unclear” below.
   - Evidence: `frozen-task.md:31`, `:36`, `:354`, `:359`; `src/browser/view/run-header.tsx:39-45`.

2. **Three *Rationale* passages still state what the change made false** — `foundations/decisions.md:13926` (D-365), `:12938` (D-512), `:14419` (D-457).
   - D-365 *Rationale*: „the icon takes `text-strong` there, as the icon in that badge does, since no text stands beside it to give its colour (D-43)”. This keeps the reading that the return step removed from the binding sentence of D-365, three lines above at `:13916`. Since D-320, the icon over the head has words beside it, and it takes `text-strong` from them.
   - The author's own search pattern `no\s+text\s+(stands\s+)?beside` matches this line. The report (`return-step-report.md:135-137`) names only D-512's *Rationale* as left.
   - D-512 *Rationale* (`:12938`): „… the icon has in the badge over the mage's head (D-320), so every icon with no text beside it looks alike”. The author named it and left it without a reason.
   - D-457 *Rationale* (`:14419`): „Accepted with it: … the line of the gear on the screen of a map run says „nic””. Today it is „nic” under the heading „Wyposażenie”, not a line. The author named it at `:14427` and left it.
   - Grade: Minor, because a *Rationale* gives reasons rather than binding sentences, and none of these sentences misleads a test or a check. A reader of D-365 still meets the claim the binding sentence was corrected to remove.

3. **D-346 *Verification*: „through results” reads as a word of the test, not of the log** — `foundations/decisions.md:12611-12614`.
   - The clause says „each holding through results and „Restart””. „Results” is the name `tests/view/chronicle-picks.test.mjs:75` uses for what the simulation returns, and the log gives the word no such meaning.
   - The test does hold the part: picks kept through entries, an attack and `restart`, and neither pick moves the other. The trouble is only the wording.
   - Suggested wording: „through the game's progress and „Restart””, or the test's cases („through new entries, an attack and „Restart””).

## The three wording changes for the human at the merge (handoff check)

- **D-515, „drawn by its icon alone” → „drawn by its sign alone”, and *Verification* „as its icon” → „as its sign” — faithful.**
  - To do 1 of the task says the „Pauza” sign is „❚❚” and the „Wznów” sign is „▶” „jako znaki tekstu … a nie plik ikony z `assets/icons/`”, and To do 3 says „narysowany samym znakiem” (`frozen-task.md:31`, `:36`).
  - The code draws text characters (`src/browser/view/run-header.tsx:44-45`).
  - In this log an icon is the content of an `assets/icons/` file drawn as a mask (D-43, binding sentence quoted at `frozen-task.md:321`).
  - So „icon” was false for this button, and „sign” states what the task asked for. No other meaning moved.
  - The cost is the follow-on in Minor finding 1.
- **D-365, „…, as the icon in the badge over the mage's head does (D-320)” → „…, the role the icon in the badge over the mage's head takes too (D-320)” — faithful, same meaning.**
  - The old clause could attach to „no text stands beside it”, which is false since D-320 gave the badge words.
  - The new clause attaches only to `text-strong`, which is true: the badge sets `text-strong` (`src/browser/run-screen.css:1452-1482`).
  - The relation `narrows D-40` and the rest of the entry are unchanged.
- **D-178 *Rejected*, „the body row as it stood, with no nature energy” → „…; what was weighed for the role of its number is unknown.” — faithful as a reading.**
  - It keeps the way the human weighed for the part that did not change, and says `unknown` for the part this cycle changed (the number in `text-strong`).
  - The template gives `<…> | none considered | unknown` (`.the-way/elements/decisions/template.md:49`) and `unknown` for a decision marked `the cycle's` (`:106-108`). It does not say how to treat an existing entry that a cycle changes in part, so whether the strict form binds is the human's choice. Question 3 of the author's report puts it to the human.

No other binding sentence changed. Every other hunk of `foundations/decisions.md` lies in a *Verification* field (D-40, D-276, D-308, D-311, D-346, D-368, D-370, D-450, D-321). The D-40 *Rationale* line in the first hunk is context only.

## Parts moved from a pair of examples into `tests:` — each opened and judged

| Entry | Part moved | Test that asserts it (opened) | Held |
|---|---|---|---|
| D-40 | button in force of the switch filled `selected`, text `on-accent`, others `text`; kept under the pointer | `tests/view/run-controls-look.test.mjs:116-132`, `:136-154` (`lookOf` colour, fill and frame, `is-hovered`; `decision: D-40` lines) | yes |
| D-40 | badge of an item on `highlight` framed in `divider`, unchanged under the pointer | `run-controls-look.test.mjs:248-288` (fill and frame), `:291-305` (rest equals hover, no hover rule) | yes |
| D-40 | tile of a character on `highlight` framed in `control-border`, kept under the pointer and on touch | `tests/view/shared-controls.test.mjs:2689-2721` (pick tile; `--pick-cell-fill`, frame, `is-hovered`, `[PHONE, TOUCH]`) | yes |
| D-276 | description under the name in `text-secondary`, chosen and not, read apart; „tabela odkrytych kafelków” under „Teren” | `shared-controls.test.mjs:4638-4679`, `:4683-4700`; `tests/view/tabs-area.test.mjs:308-334` | yes |
| D-308 | bar of the running row in `running` whatever its condition; other rows and the group header by condition | `tests/view/rule-plaques-look.test.mjs:46-72` (all three condition classes, rows, `winning`, header, header `running`) | yes |
| D-311 | scene and „Teraz / Potem” in one card; body row as four cards; backpack and gear as badges at the left of the drawing, one column on a phone | `tests/view/world-area.test.mjs:231-266` (`card now-frame` first, the card parts); `tests/view/body-row-cells.test.mjs:255-268`; `tests/view/world-goods-look.test.mjs:109-128` (grid `minmax(0, 1fr) 220px`, phone one column) | yes |
| D-346 | two picks, a change of width changes neither, „Program” where none, counter in the layout in force | `tests/view/chronicle-picks.test.mjs:75-92`, `:110-126`, `:163-193`; `tests/view/run-screen-phone.test.mjs:551-588` (real resize 1280 ↔ 1000) | yes |
| D-368 | track of „Na co poszedł czas” in `highlight`, each piece in `text` | `tests/view/end-window.test.mjs:417-488` (declared `background-color` through the real stylesheet) | yes |
| D-370 | menu „⋯” open as the window opens stands closed after „✕”, focus on „Koniec przejścia” | `tests/view/run-header-phone.test.mjs:337-360`; `tests/view/run-screen-phone-acts.test.mjs:445` (has the `decision: D-370` line) | yes |
| D-321 (*Verification* reworded) | no text but the badge's words | `tests/view/scene.test.mjs:400-416` (`scene.textContent` equals the badge words) | yes |
| D-450 (*Verification* reworded) | explanation in the flow, moves down what stands under the row | `tests/view/body-row-explanation.test.mjs:150-173` | yes |

## Comments in the nine code files — true, no code changed

Every changed line in `efbcdf77` is a comment, a test title or an assert message. I checked each claim against the code:

- `src/browser/run-screen.css:159-164`: the pill look comes from `styles.css:1290-1321`.
- `src/browser/run-screen.css:1231-1237`: the drawing is in a card of its own (`src/browser/view/world-area.tsx:167-178`), and the badge words are the scene's only text.
- `src/browser/styles.css:1447-1450`: the icons of the scene plaques set `text-strong` (`run-screen.css:1509-1529`).
- `src/browser/view/body-row-cells.tsx:6`: the pairs go one under the other only in the phone layout (`run-screen.css:975-982`).
- `src/browser/view/gear-lines.ts:45-46, 99`: `usesWords` is used by the badge of a tool in a pocket (`gear-lines.ts:121-124`).
- `src/browser/view/status-row.ts:122`, `src/browser/view/tabs-area.tsx:5-6`: true.
- `tests/view/item-badges.test.mjs:87-88`, `tests/view/tabs-area.test.mjs:384-407`, `tests/view/world-goods.test.mjs:246`: test texts only.

## Skill copies of `loop2-play`

- The two copies are equal: `cmp` exit 0.
- Line 145, „in the phone layout under „Plecak””: true by D-515's binding sentence (`decisions.md:12943`).
- Lines 342 and 354, a button found by `firstChild?.textContent`:
  - A tab's name is the first text node of its button (`src/browser/view/controls/react-button.tsx:386-407`, `:464-467`).
  - With a counter, the tab's `textContent` is „Kronika +3 nowe”, so the old exact match failed.
  - In the phone layout the computer bar is not drawn (`tabs-area.tsx:18-22`; `run-screen-phone.test.mjs:560-563`), so one „Kronika” button exists.
- Not walked in a real browser. The author did not walk it either.

## Declined to judge

none

## Checks

| Check | Command or method | Exit or result |
|---|---|---|
| head | `git rev-parse HEAD` | `30fce920…`, as given |
| pin | `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | both `389d57f1…` |
| foundation, without `--skip-test-citations` | `python -B .the-way/elements/common/foundation_check.py` | 0, „0 errors” |
| foundation, positive control | worktree of `30fce920` at `.runs/review-return/wt`; the old D-365 quotation put back at `tests/view/scene.test.mjs:993`; `python -B .the-way/elements/common/foundation_check.py .runs/review-return/wt` | clean copy 0; with the old quotation 1, „tests/view/scene.test.mjs:993: the quotation stands in no binding sentence of `D-365`” |
| instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0, „0 error, 0 warn, 126 info” |
| size of the five guideline files | characters ÷ 2.5 of `styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `coding-browser-api-client.md` | 313 980 characters, 125 592 tokens, ≤ 127 000, unchanged; `git diff --stat fedf2d12..HEAD -- guidelines` is empty |
| skill copies | `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | 0 |
| skill test | `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0, 8 tests OK |
| focused view tests | `npm test -- <file>` for `tests/view/tabs-area.test.mjs`, `run-header-phone.test.mjs`, `scene.test.mjs`, `item-badges.test.mjs`, `world-goods.test.mjs`, `run-header-look.test.mjs` (05:20:43, 30 s in all) | 0 each; pass 18, 9, 75, 20, 7, 13; fail 0 |
| no binding sentence changed beyond the three | manual: every hunk of `git diff fedf2d12..HEAD -- foundations/decisions.md` read | only D-515, D-365 and D-178 *Rejected* outside *Verification* |
| other places that state what changed | repeated the author's search: `pace buttons?\|buttons? of the pace\|line of the (backpack\|gear)\|no text (stands )?beside`, case-insensitive, outside `.runs`, `.the-way`, `node_modules` and `dist`; `(icon\|sign) alone\|as its (icon\|sign)` | the hits left over are Minor finding 2; no other „icon alone” for „Pauza” |

- Not run: the full `npm test`. It is the cycle's own run before the request.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/run-header.tsx:38-52`, `src/browser/view/controls/react-button.tsx:220-235, 383-470`, `src/browser/view/controls/react-tab-bar.tsx:120-149`, `src/browser/view/tabs-area.tsx:1-160`, `src/browser/view/world-area.tsx:130-183`, `src/browser/view/gear-lines.ts:42-134`, `src/browser/run-screen.css:950-999` and the `text-strong` lines, `src/browser/styles.css` pill rules: to judge the changed comments and the skill's selector.
- The tests named in the table above: to judge each part moved into `tests:`.
- `.the-way/elements/decisions/template.md:47-108`: D-178 *Rejected*.
- `.the-way/elements/common/foundation_check.py:1178-1194`: its ROOT argument, for the positive control.
- `foundations/decisions.md`: headings of D-380, D-457 and D-512 (for the hits of the search), and D-178, D-365 and D-515 whole.
- `guidelines/coding.md:312-326`, rule „Comments”: the changed comments.
- The user's rules `the user's rule file git.md` (shown by a hook) and `scripts.md`, before the worktree and the `sed` of the control.

## Working copies

- `.runs/review-return/` under the worktree held a detached worktree of `30fce920` (`.runs/review-return/wt`) and the outputs `clean.txt` and `control.txt`.
- I removed it with `git worktree remove --force` and `rm -rf` by full path. `git worktree list` shows no `review-return`, and `git status --short` of the reviewed worktree is empty.
- Not mine, left as found: `.runs/checks/`, `.runs/slice-1/`, `.runs/local-start/`, `.runs/probe1.txt`, `.runs/dec1.txt`, `.runs/npm-ci.log`, `.runs/quality-venv/`.

## Unread material

- `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`: not read. `guidelines/coding.md`: only the rule „Comments” (`:312-326`).
  - The range changes no guideline and no product behaviour, only comments, test titles and assert messages, so I judged the comments against the code and the rule „Comments”.
  - I measured the size of all five guideline files.
- Decisions D-40, D-276, D-308, D-311, D-346, D-368, D-370, D-450 and D-321: read through the diff hunks, which hold each changed *Verification* field whole with its binding context, not each entry whole. D-178, D-365 and D-515 were read whole.
- `.runs/task-cycles/ekran-wyprawy/frozen-task.md`: read whole (lines 1-453, in two reads).

## Searches not found or unclear

- Not found: the mark `the cycle's` on D-178. The entry's *Origin* is `none`, and the mark stands nowhere in the entry, so I could not tell which form of *Rejected* the template's rule at `template.md:106` meant for it.
- Unclear: whether the projected English of D-274 in the project definition says „icon” for „Pauza” in the phone header. The definition lies outside the repository and the dispatch. The frozen task gives only the Polish „także narysowany samym znakiem” (`frozen-task.md:380`).
