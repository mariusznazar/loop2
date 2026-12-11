# Handoff — review of the whole change

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `review-change`, the whole change as an agent that did not make it. Read `.the-way/task-cycle/review/SKILL.md` whole and follow it; read a file it names only when the step names it. You are read-only: you change no tracked file and make no commit.

**Worktree and range.** ``, branch `task/wyglad-wspolny`. Review the range `a2d43a64288b79db883d339a860719c4d3988796..f33d8fb1c5bf38f29609e2de9a0294c5034a4f15` (the base is the target branch's head, the head is the last commit of slice 25). Read the full diff of the range. The process is pinned at `.the-way` (c81d2fa3).

**Frozen task.** `docs/task-cycles/wyglad-wspolny/task.md` — read it whole. It holds *To do* 1–18, the answered questions, *Decisions in play* (the projected entries the change writes in whole or in part), *Settlements to record* (eight rows, written as styleguide text) and the acceptance criterion. The change has no spec. The plan is `docs/task-cycles/wyglad-wspolny/plan.md` (it was reviewed and changed by the orchestrator: slice 8 was split into 8, 20 and 21, slice 13 into 13 and 23, and slices 18, 22, 24 and 25 were added as the slices' reports gave reasons; each *Goal* holds the orchestrator's added lines). Read it whole.

**Answers of step 4 of the cycle.** Trust boundary: no (the change touches no file the part map names as a boundary of `browser-view`; check that). Irreversible operation: no. Open design choice: none. The route is planned slices. No slice had a review of its own: you judge every slice.

**What each slice made, in the order of the branch.** The commits of the range:

```
0127dd4f docs: :memo: record the common look in the foundation: the accent, the three levels, the tab, the collapser and the switch of a setting
55ff3ccc docs: :memo: describe the common look in the styleguide: the accent roles, the three levels of a button, the tab, the collapser, the switch of a setting and the sizes by place
900a6535 docs: :memo: describe the common look of the screens and the windows in the styleguide: section and group headings, cards, the collapser, the levels of buttons and the frames of the blocks over the screen
2a2a62da feat: :art: take the palette and the text sizes of the common look into the tokens, and draw the blocks over the screen on panel with an accent frame
ccb3a2fd feat: :art: give the shared button its three levels, the accented tab and the variants of size, and the fields their base size
609489ce feat: :art: add the collapser, a kind of the shared button, and the switch of a setting, and draw „Opisy” with the switch
a81d4fe8 feat: :art: add the bar of tabs, a shared control that stays at the top of the window and scrolls sideways, and use it for the switch of the login card and „Kronika” / „Teren”
1c89aaae feat: :art: draw the sections of Siedziba and Wiedza as cards with the shared section and group headings, and their titles in the title size
129e4c5b feat: :art: draw the sections of Postać as cards with the shared section and group headings, and the name of the character in the title size
6d5dc162 feat: :art: draw „Wybierz mapę →” of Postać as the larger main button, „Kup” of a branch as the action of its section and „← Siedziba” 36 px high in text-secondary
355da44b feat: :art: pad the cells of the gear pick of Postać 8 px and 12 px by a class of that place, the pick cells of a rule keeping 7 px and 10 px
e55fbca4 feat: :art: fold the trees of Postać and Wiedza by the collapser at the start of each tree row
73ecd2c2 feat: :art: draw the headings of Mapy as section headings in its two cards, fold the solved maps by the collapser, and draw the judging and loop buttons as actions of a section
21a1a0bc feat: :art: draw the screen of a map run with the main „Pauza”, a plain „Restart”, the pace buttons and the pill filters, and its end-of-run window as a block over the screen with an accent frame, a shadow and section headings
786fd99a refactor: :recycle: move the heading row of the rule list with „zwiń wszystkie” into a component of its own, with no change of behaviour
38e4d291 feat: :art: fold a rule group by the collapser at the start of its header, and draw the program editor with its section actions, the main „Zapisz w programie”, small buttons, the lower list and titles of 24 px
20d0b883 refactor: :recycle: move the folded line of the trip plan into a component of its own, with no change of behaviour
c722a6a0 feat: :art: fold „Plan wyprawy” by the collapser at the start of its row, with the section heading, the line of icons while folded, „Zabierz” and „Wynieś” as group headings and the lower select lists
a291bbde feat: :art: draw the areas of the screen of a map run and of the screen Programy as cards of a dense place, set apart by the gap of the cards, and move the quotations of D-44 in the program list test to the entry's words
ee07909b feat: :art: draw the buttons of a sign alone in the editor and the window of a rule as squares, the „✕” of a hint with no frame, „Usuń” and the buttons of the trip plan small, and the headings of the sections of a pick as group headings
364d9b8f feat: :art: draw the controls of the field „Warunek” with the sizes of the window of a rule: „↑” and „↓” as squares, the other buttons small, the switch as a pill, the rows of a condition padded 6 px and 8 px, and the word of a connective on the baseline of its row
9a287e69 feat: :art: draw the value buttons of the fields in the window of a rule as the small shared button
ddae9b06 feat: :art: draw the login card and the list of accounts as cards of a section, their titles at 24 px with no belt and their labels and sentence about the game in the new text sizes, and show a card of a section on the kitchen-sink page with the judging button as an action of a section
565b3de1 feat: :art: draw the section of credits as the row of the shared collapser with „Autorzy grafiki” beside it in text-secondary at 13 px, with no belt, no heading and no card, folded at the login card and at the bottom of Siedziba, its list kept in the document and hidden while folded, and read the section of credits in the invariant icon-credits as that row and its list
634b6a1a docs: :memo: name the kinds of the button and the shared controls in the browser-module guidelines: the action of a section and the collapser among the kinds, the switch of a setting and the bar of tabs among the controls, and the variants of size
1ff57966 feat: :art: draw the buttons that send a form of a game screen as the main button: „Załóż” of the open „+ postać” tile and „Zapisz” of each name field of a program, the one of the program panel small, and say in the comment of the camp band that it lies over the title and the cards
489f02de docs: :memo: name the forms of the game screens among the main buttons in the styleguide and bring four rules to what the code now draws: the stylesheet of the shared part, the screen Postać as a column of cards and a card, the pick cells of a piece without line counts, and the buttons of the window of a rule as small buttons, squares and pills
4ad112f3 docs: :memo: read „Załóż” of the open „+ postać” tile as the main button in the rule of the section „Drużyna” of Siedziba
027d4f5b test: :white_check_mark: move the quotation of D-44 in the test of the end question to the entry's words: the main button and the action of a section, with no „Restart” among the destructive buttons
f5f62359 fix: :bug: wrap the sentence of the row „Potem” in the phone layout as that of „Teraz” wraps, so that „żadna reguła nie pasuje — postać stanie …” is no longer cut with an ellipsis, and read the declared value in a case of the screen of a map run
f33d8fb1 fix: :art: let the sample of the two stacked hints of the kitchen-sink page take the height of its stack, so that the second hint no longer reaches over the caption under the sample
```

The slices and their reports (each report is in `docs/task-cycles/wyglad-wspolny/reports/`; slice 8 had an earlier attempt, `executor-8-attempt-1-report.md`, returned as too large with no code):

- Foundation entries: head 0127dd4f, report `reports/foundation-report.md`
- Slice 1: base a2d43a64 (executor starts at 0127dd4f), head 55ff3ccc, report `reports/executor-1-report.md`
- Slice 2: base 55ff3ccc, head 900a6535, report `reports/executor-2-report.md`
- Slice 3: base 900a6535, head 2a2a62da, report `reports/executor-3-report.md`
- Slice 4: base 2a2a62da, head ccb3a2fd, report `reports/executor-4-report.md`
- Slice 5: base ccb3a2fd, head 609489ce, report `reports/executor-5-report.md`
- Slice 6: base 609489ce, head a81d4fe8, report `reports/executor-6-report.md`
- Slice 7: base a81d4fe8, head 1c89aaae, report `reports/executor-7-report.md`
- Slice 8: base 1c89aaae, head 129e4c5b, report `reports/executor-8-report.md`
- Slice 20: base 129e4c5b, head 6d5dc162, report `reports/executor-20-report.md`
- Slice 21: base 6d5dc162, head 355da44b, report `reports/executor-21-report.md`
- Slice 19: base 355da44b, head e55fbca4, report `reports/executor-19-report.md`
- Slice 22: base c722a6a0, head a291bbde, report `reports/executor-22-report.md`
- Slice 23: base ee07909b, head 364d9b8f, report `reports/executor-23-report.md`
- Slice 24: base 364d9b8f, head 9a287e69, report `reports/executor-24-report.md`
- Slice 16: base 565b3de1, head 634b6a1a, report `reports/executor-16-report.md`
- Slice 18: base 634b6a1a, head 4ad112f3, report `reports/executor-18-report.md`
- Slice 17: base 4ad112f3, head 027d4f5b, report `reports/executor-17-report.md`
- Slice 25: base f33d8fb1, head f33d8fb1, report `reports/executor-25-report.md`

Every slice's mechanical check passed; the places where a slice changed a file outside its *Change* are named in its report, and the orchestrator passed them to you: judge them. Most slices walked the running game in a real browser; judge the evidence in the reports, and run the focused checks you need yourself.

**Gaps the orchestrator carries to you.** (1) Slices 3 and 24 left `guidelines/coding.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` unread before they changed code (slice 24 also D-44 and the part map): judge their code and tests against those guidelines yourself. (2) Slice 3's walk covered part of the screens; slice 17 walked every screen and state, and its report holds the verdicts. (3) Several slices read `guidelines/testing.md` only in part (the table of refusals): none touched a trust boundary. (4) The foundation step wrote D-40 in 592 words, compressing the projected wording, which was 711 words, so the words the human approved are not those written: judge whether the meaning is kept (`reports/foundation-report.md`, *Choices*). (5) The return step has not run: foundation entries that the change makes untrue (named in the reports under "Other places that state what changed" and "Left for the orchestrator", for example D-272, D-389 and D-421) are left for it; judge only what the change itself leaves false in the code, the tests and `guidelines/`.

**Choices the cycle made that you judge** (the orchestrator's autonomous choices; each stands in the questions table of the cycle's record, which you do not read):

- Q-3: Plan choice „styleguide by ranges” (planner concern 1): the styleguide whole with `testing.md` passes the limit of one agent — chosen: each slice reads the rules it needs by ranges of lines, found by headings where an earlier slice moved them — rejected: the whole styleguide in each slice
- Q-4: Plan choice „quoted passages” — chosen: the foundation writer keeps word for word each passage a test quotes whose meaning does not change and adds new meaning as new sentences — rejected: rewording entries freely
- Q-5: Plan choice: text-size tokens — chosen: the names stay with new values (label and detail 13, body 15, heading, map title and game title 17, map card title 24); new `--font-size-section` 18, `--font-size-title` 24 — rejected: five new tokens named after the mockups
- Q-6: Plan choice: sizes by place — chosen: variants and classes of the shared controls, rules in `src/browser/styles.css` — rejected: custom properties per screen
- Q-7: To do 6: look of the main button under the pointer and pressed — chosen: underlined text, the fill stays; pressed draws also a frame inside the fill in `on-accent`; named in the request — rejected: `text-strong` as a fill or frame, a role outside its meaning
- Q-8: Plan choice: colour of an unchosen tab's text — chosen: `text-secondary`, as the *Rationale* of the projected D-276 says — rejected: `text-label`
- Q-9: Plan choices: chevron as SVG in the shared control; switch and tab bar as controls in files of their own; credits list stays in the document, hidden while folded — chosen: as in plan, *Choices* — rejected: an icon file (a trust boundary); kinds of `ReactButton`; drawing the list only while open
- Q-10: Plan choices: which headings are screen titles, section headings or group headings outside the list of To do 5 — chosen: login card form heading and map card name are titles 24 px; „Zabierz”, „Wynieś”, tier headings on Postać and pick sections are group headings — rejected: section headings with a belt, a new use of `accent`
- Q-11: Foundation entries: the projected D-40 holds 711 words of binding sentences, over the limit of 600 — chosen: the writer compressed its wording, the meaning unchanged; the human accepts the words by merging, and the request says so — rejected: moving a paragraph into another entry; leaving the check red
- Q-12: Slice 1: points the task leaves open (kind of `accent` and `on-accent` in the table; unchosen menu item; disabled destructive button and switch; tab counter size; collapser without a disabled state; a sample card on the kitchen-sink page) — chosen: as its *Choices*: kind `other`; `text-secondary`; as every disabled button; `--font-size-label`; no disabled state; sample shown, made in slice 14 — rejected: as its *Choices*
- Q-13: Slice 2: which buttons are „formularze ekranów gry” of To do 7, since no game screen has a `form` element — chosen: the buttons that send a name field on a game screen: „Załóż” of „+ postać” and „Zapisz” of the program names (rename, „Zmień nazwę”, „Zapisz jako nowy program”) take the main look; „Zapisz” of the end question stays plain; made by slice 18; named in the request — rejected: keep them plain, which leaves the phrase of To do 7 with nothing to apply to
- Q-14: Slice 2: „od poziomu {n}” of Wiedza is a suffix of a branch line, not a heading — chosen: it takes the look of a group heading, as the task says (To do 5 and 16, Q8) — rejected: leave it as the suffix looks today
- Q-15: Slice 2: whether „Plan wyprawy” is a card — chosen: a heading alone, since it lies in the program's block on `panel`; slice 12's *Goal* changed — rejected: a card inside the program's block
- Q-16: Slice 2: uses of `text-label` outside D-40 that stood before the task („· {n} stopni”, „Wykonano {n}×”, counts of a group header, legend percent, rule number) — chosen: left as they are, outside the task's scope; listed in the request — rejected: change them in this task
- Q-17: Slice 3 left `coding.md`, `testing.md` and `src/browser/AGENTS.md` unread, and walked only part of the screens — chosen: no repeat: the whole-change review reads those guidelines against the whole range and slice 17 walks every screen in both layouts; later handoffs say to read every file named before changing code — rejected: resuming the executor to read them after its commit
- Q-18: Slice 4 *Choices*: the plain button's text 15 px; one prop `variant`; pill ends from `border-radius: 1lh`; the „✕” of a block over the screen has no width of its own (about 12 px wide on a computer) — chosen: as its *Choices*; the narrow „✕” is checked in slice 13's walk and named in the request — rejected: a least width of 40 px for „✕”
- Q-19: Slice 5 *Choices*: the switch carries the class `button`; no motion of its knob; the chevron in `text`; switch paddings 10 px and 6 px from the mockup; a disabled switch that is on keeps its knob at the on end — chosen: as its *Choices* — rejected: as there
- Q-20: Slice 6: the surface of the bar of tabs on the screen of a map run (task: „`page`, a na karcie logowania `panel`”) — chosen: `panel`, the surface of the area it stands in — rejected: `page`, a page-coloured strip inside the panel
- Q-21: Slice 7 named *Verification* of D-272 and D-389 (the band over „the screen's panel”) and D-421's list of what `styles.css` holds, which the cards made untrue — chosen: the return step corrects them — rejected: a slice writing foundation entries
- Q-22: Slice 8 returned by the `cheaper` executor as too large after 43 s; slice 3 on the same class left the guidelines unread — chosen: the slice goes back to the planner to be split, as the cycle's rule gives; every slice still to be made that reads over 100 000 estimated tokens takes `same` — rejected: keep `cheaper` and retry or split slice by slice
- Q-23: Slice 10: the areas of the screen of a map run are not cards, and no slice held them — chosen: a new slice 22 draws the areas of that screen and of Programy as cards in the dense spacing; the list of programs takes the spacing of the editor beside it — rejected: leave them square-cornered, against To do 5
- Q-24: Slice 4 and 10: the „✕” of a block over the screen is about 12 px wide on a computer — chosen: left as it is: To do 4 gives it no frame and no side padding and no width, and the mockup's `.btn.ghost` draws none; named in the request — rejected: a least width of 40 px
- Q-25: Slice 13: „Usuń” and „Dodaj przedmiot” of the trip plan made small, and the value buttons of the fields in the window of a rule left at 40 px — chosen: the first kept (To do 4 gives the editor the small button); the value buttons go to a new slice 24 — rejected: leaving the section with two button heights
- Q-26: Slice 24 left the guidelines, D-44 and the part map unread before a one-line change — chosen: carried to the whole-change review, which reads them against the whole range; the change is one prop on an existing control with a test in the neighbouring form — rejected: resuming the executor to read them
- Q-27: Slice 14: whether the waiting screens and the title of the list of accounts are cards — chosen: the waiting screens are no cards (D-262 keeps them outside the card; a card would flash at each reload); the list of accounts is one card with its title (24 px, no belt) above it; the sentence about the game and the row labels are 13 px — rejected: a card round „Sprawdzanie logowania…”; the title as a section heading
- Q-28: Slice 17 findings A-D outside its *Change* — chosen: A (the sentence of the row „Potem” cut at 360 px) and D (a kitchen-sink sample overlapping its caption) are mended by a new slice 25; B (the light focus ring of a screen after a move by address, there before the task) and C (the glyph „○” 0.67 px wider than its column) are named in the request as outside the task — rejected: mending B by a rule outside the one `:focus-visible` rule, which D-47 and an invariant forbid

**The limit on checks.** Do not run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. You may run focused checks (`npm test -- <file>`, the invariants, a mutation run on the changed lines, `foundation_check.py`) and look at the running game as `task-cycle/change/walkthrough.md` gives. State each check you ran with its command and exit code.

**Selecting your own foundation and guidelines.** Select by the parts of the change (`browser-view`, `agent-workflow`, `product-foundation`) as `task-cycle/review/SKILL.md` and `elements/common/way_of_working.md` ("Reading the foundation") give; write and read the index of your selection and state in the report how many decisions you read whole. Read whole the guidelines you judge code against.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/review-whole-report.md`; its first line is `PASS <sha>` or `FAIL <sha>`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). For each blocking finding name the slice it comes from, or that it comes from none, and the mark of a contradiction with the settlements. `cycle.md` and the other files of the record directory (handoffs, other reports) are yours to read only where this handoff names them: the plan, the frozen task and the executors' and the foundation agent's reports.

**Working copies.** Your directory is `.runs/review-whole/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

