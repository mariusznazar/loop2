FAIL 4c471ea404a4cc66789462acfaadadd06858de93

# Review of the return step — wyglad-wspolny

Range `7d58498ad6b3a1b0b81fc2f5a9914897f8717e83..4c471ea4` (one commit, `4c471ea4`), branch
`task/wyglad-wspolny`; `git rev-parse HEAD` = `4c471ea404a4cc66789462acfaadadd06858de93`, the head
given. `.the-way` at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`, the commit the gitlink records.
Files: `foundations/decisions.md` (+62 −46 with the next), `src/browser/styles.css` (two comments).

Blocking: 1. Minor: 3. Out of scope: 1 (the one line of *Declined to judge*).

## Important

### 1. D-343 says every filter of the chronicle is a rounded pill, while in the phone layout the code draws each as a 48 px button with the corners of a button

**Anchor:** `foundations/decisions.md:12896` (binding sentence) and `foundations/decisions.md:12910` (*Verification*); code `src/browser/styles.css:1205`, `src/browser/styles.css:1244-1247`; test `tests/view/shared-controls.test.mjs:1722-1737`.

**Do wklejenia:** The new sentence of D-343 makes every filter of the chronicle „a rounded pill of the shared button with its text at 12 px”, with no layout named, but in the phone layout the stylesheet turns the pills into buttons of the touch target's height with the corners of `--radius-control`, and a test asserts it. The sentence needs the qualification of the computer layout, or a clause for the phone layout.

**Dlaczego to zgłaszam:** The return step rewrote D-343's binding sentence from „a row of filter buttons in the look of the pace buttons” (true in both layouts: the pace buttons also grow to 48 px on a phone) to „each a rounded pill of the shared button with its text at 12 px, the picked one in the look of the picked pace button (D-130)”. The code holds that only in the computer layout:

- `src/browser/styles.css:984-989` — `.button.filter-pill` with `border-radius: 1lh`, `font-size: var(--font-size-pill)` (12 px, `src/browser/tokens.css:78`): the pill, computer layout.
- `src/browser/styles.css:1205` — in `@media (width < 1280px)` `.button.filter-pill` takes `min-height: var(--touch-target-min)` (48 px).
- `src/browser/styles.css:1244-1247` — in the same block `.button.combiner-pill, .button.filter-pill { border-radius: var(--radius-control); }`; the comment above the variants (`src/browser/styles.css:945-946`) says „In the phone layout … the pills become buttons”.
- `tests/view/shared-controls.test.mjs:1722-1737`, test „the close variant has no frame, and a pill takes the corners of a button in the phone layout” — asserts `radius` = `var(--radius-control)` for `filter-pill` at the phone media; its comment names the break it catches as „the pill kept small on a phone with its round shape instead of becoming a button”.
- The task settles this look: *To do* 4, third bullet, „przełącznik „wszystkie / którykolwiek” i filtry kroniki, które z małych pigułek stają się na telefonie przyciskami 48 px”, under Q7, question 3, way a; the styleguide says the same (`guidelines/styleguide-browser-view.md:1002-1006`, „filtry kroniki, które z pigułek stają się przyciskami”).

So the decision states the look more broadly than the code makes it, without the qualification of a layout — the case WAY-263 grades Important for an entry the change itself writes. A reader of D-343 who works on the phone layout of the chronicle (a later task of the plan rebuilds the screen of a map run) reads that the filters stay pills on a phone and would „fix” the code back to a pill of about 20 px, under the touch target of D-396 and against the settled Q7 answer. The *Verification* clause („the seven filter buttons as rounded pills”) carries the same unqualified claim. The words „with its text at 12 px” stay true in both layouts (the phone block does not change `--font-size-pill`).

A fix within this entry: „… stands a row of filter buttons, each in the computer layout a rounded pill of the shared button with its text at 12 px, the picked one in the look of the picked pace button (D-130), …”, and in *Verification* „as rounded pills in the computer layout”; or one clause that in the phone layout each stands as a button of the touch target's height (D-396).

Contradiction: yes — D-343 as this step writes it, against what the code does under the task's Q7, question 3, way a (*To do* 4).

## Minor

### 2. Four `tests:` clauses name parts that only tests carrying another decision's `decision:` line hold

**Anchor:** `foundations/decisions.md:5634` (D-500), `foundations/decisions.md:5598` (D-396, its `tests:` clause in the line that starts `- **Verification:** tests: the name of a cell of a pick`), `foundations/decisions.md:5647` (D-501), `foundations/decisions.md:12910` (D-343).

**Do wklejenia:** Some parts named under `tests:` are held by tests that carry no `decision:` line of that decision, so a search by the decision's lines does not find them: the credits row starting with the collapser (D-500), the collapser 40 px on a phone with its row's touch (D-396), the switch in the roles of D-40 (D-501), and the pill shape and 12 px of the filters (D-343).

**Dlaczego to zgłaszam:** The decisions template (`.the-way/elements/decisions/template.md:281-287`) says each test that holds a part of the sentences carries a `decision:` line of its own, and that „the lines `decision:` find the tests, so the clause is no second copy of the link”. The return report states a wider rule it used: tests that carry the entry's line „or the ones the quotation of a sentence names”. What I found:

- D-500, „the row of the credits … starting with the collapser”: held by `tests/view/headquarters-screen.test.mjs:237`, `tests/view/account-screen.test.mjs:6205`, `tests/view/icons.test.mjs:591` and `tests/invariants/test_icon_credits.py:414`, all with a `decision: D-27` line only („under the row of its collapser (D-500)”). The one credits test with a D-500 line (`tests/view/headquarters-screen.test.mjs:295`) checks the row's `highlight`, not the collapser at its start.
- D-396, „the collapser drawn 40 px wide in the phone layout, its row taking the touch over at least 48 px”: held by `tests/view/shared-controls.test.mjs:3059`, `:3115`, `:3137`, each with `decision: D-500` lines only. The switch part of the same clause is held under D-396 (`:3322`), as it should be.
- D-501, „drawn in the roles of D-40 off, on and disabled” (and with it the binding words „whose track fills with `accent` while it is on”): held by `tests/view/shared-controls.test.mjs:3293`, which carries a `decision: D-40` line only.
- D-343, „as rounded pills” and „its text at 12 px”: the tests with D-343 lines (`tests/view/tabs-area.test.mjs:280`) check the class `filter-pill` and `selected`, not the shape or the size; shape and size are asserted at `tests/view/shared-controls.test.mjs:1662-1672` and `:1724`, which carry a D-396 line or none. The 12 px of the binding sentence therefore has neither a D-343 test nor a pair.

Each part is really held by a test, so no break would pass unseen (WAY-419 is met), and the entries' content agrees with the code; the gap is the form the template asks of the link, so Minor. Two cheap ways: add a `decision:` line of the named decision to those tests, quoting its sentence; or narrow each clause to what the decision's own lines hold and leave the rest to the decision whose lines hold it.

### 3. D-311's new clause reads as if „Zakończ” were drawn as the main button

**Anchor:** `foundations/decisions.md:11932-11933`.

**Do wklejenia:** „… the warning of a cut trip plan after it and „Zakończ”, „Pauza” or „Wznów” drawn as the main button, …” can be read as a list of three buttons drawn as the main button; a semicolon after „Zakończ” would keep the order of the header apart from the levels.

**Dlaczego to zgłaszam:** The step appended the levels to the end of the list of the header's contents, after „„Zakończ””, with a comma only. A reader who stops at „drawn as the main button” takes „Zakończ” among the main buttons; the end of the clause („„Zakończ” as a destructive one”) corrects it, so the misreading is short-lived and the code (`tests/view/run-header.test.mjs:207-225`) is unambiguous. Wording only: „… and „Zakończ”; „Pauza” or „Wznów” drawn as the main button, „Restart” as a plain one and „Zakończ” as a destructive one; …”.

### 4. D-44's list of the kinds of the button still lacks the collapser, which D-500 calls one of them

**Anchor:** `foundations/decisions.md:5189` (D-44, „the button in its kinds (…)”), `foundations/decisions.md:5627` (D-500, „one kind of the shared button (D-44), the collapser”).

**Do wklejenia:** D-500 names the collapser a kind of the shared button of D-44, but D-44's list of kinds does not name it, nor do its later paragraphs („Besides the kinds above …”), so a reader of D-44 alone does not learn the kind exists.

**Dlaczego to zgłaszam:** The return report lists this as a defect left uncorrected, „the foundation step's choice, kept”. The return-step method (`.the-way/task-cycle/skill/return_step.md:7-10`) asks the step to correct whatever no longer matches among the entries the change writes, and D-44 is one. It is not a false sentence — D-44 adds kinds in later paragraphs too, and D-500 cites D-44 — so the effect is a reader of D-44 missing one kind; the whole review passed it. D-44 stands at 595 words of binding sentences by the foundation report's count, so the fix is one word in the list only if a word elsewhere goes, or a paragraph „Besides the kinds above, the button has the kind of the collapser (D-500).” with words taken from elsewhere.

## What I checked and found to hold

- D-272 *Verification* („the band over the title and the cards of Siedziba”): `src/browser/view/headquarters.tsx:151-154` draws `<Camp>` before the `card-stack` that holds `<h2>Siedziba</h2>` and the cards; the test `tests/view/headquarters-screen.test.mjs:1252` („the picture band stands over the title and the cards of the screen and adds no text”) carries D-272 and D-389 lines.
- D-389 *Verification*: same code and test; the binding sentence („over the heading „Siedziba””) still holds; its *Rationale* („over the screen's panel”, `foundations/decisions.md:11691`) is left, as a *Rationale* is.
- D-421: `src/browser/styles.css` holds `.card`, `.card-stack`, `.dense-place` (`:314-350`), `.section-heading`, `.group-heading`, `.group-heading-count` (`:358-377`), the kinds and size variants of the button, the collapser (`:1013`), the switch (`:1067`) and the bar of tabs (`:577`); the classes are used on several screens (headquarters, character, knowledge, maps, accounts, run screen, programs, end window, trip plan). The split of the 314-word paragraph is the only other change to the binding sentences; `foundation_check.py` passes the 300- and 600-word limits.
- D-343, the picked filter in the look of the picked pace button: both are shared buttons with `selected` (`tests/view/tabs-area.test.mjs:299` asserts `button filter-pill selected`; `tests/view/run-header.test.mjs:215` asserts `button pace selected`). Only the layout of the pill is wrong (finding 1).
- D-331: binding sentence and *Verification* agree with `src/browser/maps-screen.css:132-136` (`highlight`, `text-strong`, bar in `positive`); *Rejected* untouched.
- The new `tests:` clauses of D-40, D-44, D-274, D-276, D-279, D-311, D-199, D-180, D-499, D-500, D-501 and D-396: each names a test that exists and holds the part named (tests read: `tests/view/shared-controls.test.mjs` at 132-160, 1424-1537, 1539-1600, 1693-1742, 2910, 2984-3138, 3180, 3293, 3322, 3401-3626; `tests/view/end-window.test.mjs:184`, `:610`; `tests/view/run-header.test.mjs:207`; `tests/view/character-screen.test.mjs:680`, `:933`, `:1126`; `tests/view/headquarters-screen.test.mjs:186`, `:237`, `:295`, `:1090`; `tests/view/maps-screen.test.mjs:970`, `:1346`, `:1644`; `tests/view/map-catalog.test.mjs:252`, `:289`; `tests/view/knowledge-screen.test.mjs:93`, `:297`; `tests/view/program-list.test.mjs:436`; `tests/view/program-panel.test.mjs:1345`; `tests/view/rule-editor.test.mjs:349-404`, `:792-837`, `:911`; `tests/view/trip-plan.test.mjs:167`), save the form of the link in finding 2.
- Each part removed from a pair is held by a test: D-40 (hint on `panel` in `accent`: `shared-controls.test.mjs:2910`; „Opisy” off and on: `:3293`), D-276 (line in `accent`: `:1539`; four tabs scrolling and not wrapping: `:3577`), D-274 („Wybierz mapę →”: `:1741`; „Kup” not filled: `character-screen.test.mjs:680`; disabled looks: `shared-controls.test.mjs:1497`), D-279 („Zakończ” frame: `:1524`), D-44 and D-311 (header and end window: `run-header.test.mjs:207`, `end-window.test.mjs:610`), D-396 (collapser: `shared-controls.test.mjs:3059`, `:3115`, `:3137`), D-180 (`trip-plan.test.mjs:167`), D-199 (`character-screen.test.mjs:680`, `:1126`), D-500 (old violations „a plain button „▸”” and „details”: `knowledge-screen.test.mjs:297`, `headquarters-screen.test.mjs:237`; „a row whose free part takes no click”: `headquarters-screen.test.mjs:267`, `trip-plan.test.mjs:192`). The parts left in pairs (D-501 „Opisy” as the shared switch, D-274 „Zaloguj się” and „Restart”, D-276 login switch and arrow keys) have no test I found (`setting-switch` appears in `tests/view/shared-controls.test.mjs` alone).
- No *Rationale* or *Rejected* line is changed (`git diff … -- foundations/decisions.md | grep -nE '^[-+].*\*(Rationale|Rejected):'` found none; the multi-line *Rationale* of D-389 lies outside the hunk).
- The two comments of `src/browser/styles.css`: „eleven looks” counts the eleven listed in `:388-391`, each a rule below; „the area, a card of a dense place, and its frame” matches `.dense-place` padding `--space-m` in the phone layout (`:346-349`).

## Declined to judge

- The dead rules `.trip-editor`, `.trip-editor h3, h4` and `.trip-editor section` in `src/browser/program-panel.css` (about lines 114–130) that the return report names: product code outside the range of the return step and not caused by the change; left to the orchestrator.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 126 info`.
- `npm test -- tests/view/tabs-area.test.mjs` — exit 0, 15 pass, 0 fail.
- Manual: `git diff 7d58498a..4c471ea4 -- foundations/decisions.md`, lines changed checked for *Rationale* or *Rejected* — none.
- Manual: the code and tests named above read against each changed sentence and clause.
- Not run: `npm test` with no file — the handoff forbids it (shared memory); CI on the request is the gate. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, section „Verification” (lines 36–46, 195–204, 275–310): the rule of the `tests:` clause and the `decision:` line, for finding 2.
- `src/browser/styles.css`, `src/browser/tokens.css` (text sizes and pill tokens), `src/browser/run-screen.css` (the chronicle), `src/browser/maps-screen.css` (D-331), `src/browser/view/headquarters.tsx`, `src/browser/view/tabs-area.tsx`, `src/browser/view/run-header.tsx` (by search): to compare D-272, D-389, D-421, D-343, D-331 with the code.
- `guidelines/styleguide-browser-view.md:980-1009`: the phone sizes of the pills, for finding 1.
- The test files listed under *What I checked*: to see what each named test holds and which `decision:` lines it carries.
- `foundations/decisions.md`, entries D-40, D-44, D-274, D-275, D-276, D-311 (its *Verification* only), D-331, D-343, D-389, D-421, D-500, D-501 (whole or the changed paragraphs, as listed in *Unread material*): the entries the step changed or the handoff named.
- `a note in the author's private notes`: the author's instruction file requires it for every review; used for the anchor and the two halves of each finding.

## Working copies

None made: no worktree, clone, script or screenshot; the directory `.runs/review-return/` was not created. Nothing to remove.

## Unread material

- `docs/task-cycles/wyglad-wspolny/reports/review-whole-fix-report.md`: not read whole; searched for D-343, D-331, D-272, D-389, D-421 and „return step” (no match).
- `foundations/decisions.md`: D-311, D-199, D-180 and D-396 read only in their changed *Verification* lines; D-44 read in its three first binding paragraphs and its changed *Verification*; D-40 read in its binding sentences and *Verification* (its *Rationale* only as diff context); D-272, D-389, D-331, D-343, D-274, D-276, D-500, D-501 read whole.
- The task (`task.md`), the foundation report, the return report and `return_step.md`: read whole.

## Searches not found or unclear

- Not found: D-343 and D-331 named as places for this step in `reports/review-whole-fix-report.md` (the handoff says the review of the whole change named them; probably `review-whole-report.md`, which the handoff does not name, so I did not open it).
- Not found: any test outside `tests/view/shared-controls.test.mjs` that draws „Opisy” as the shared switch (search `setting-switch`, `settingSwitch`, „Opisy” with switch).
- Unclear: whether a `tests:` clause may name a part held by a test whose `decision:` line quotes another decision that cites this one (the return report's reading); I read the template's lines 281–287 as no, which is why finding 2 is graded and not dropped.
