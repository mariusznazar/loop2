FAIL 014494ea65f5ee6ff3b209e36ae464a3bca6ba93

# Review of the reading left undone — the decisions the change moved sentences out of and into

Range `27e72a9e..014494ea` (34 commits), head confirmed by `git rev-parse HEAD`; `.the-way` at
`389d57f135b5a412c9eb4088675ea51271316711`, the commit the gitlink records. Method: `review-change`
(`.the-way/task-cycle/review/SKILL.md`) with `fix.md` for a correction made for the human's remarks.
Old text: `git show 27e72a9e:foundations/decisions.md`; new text: `foundations/decisions.md` at head.

## Remarks of `correction-1-remarks.md`

- Remark 2 (a fresh reviewer reads in full, side by side, the decisions the change moved sentences
  out of and into): **made** by this review; its result is below. One shifted meaning blocks.
- Remarks 1, 3, 5 and the accepted items: not the scope of this handoff; not judged here.

## Findings

### Important

**1. D-511 narrows the bracket lines from every bracket line to those of the field „Warunek”; the
bracket lines of the row of a rule and of the header of a group are left with no decision.**
Place: `foundations/decisions.md`, D-511, binding sentence.

- Old (D-40, base, meaning of `text-label`): „`text-label` the name of a field, a date, or a word
  joining conditions, or a condition to an action, „i”, „lub” or „→”, and the lines of a bracket of a
  condition” — every bracket line, with no place named.
- New (D-511): „In the field „Warunek” of the program editor (D-288) the lines of a bracket of a
  condition take the role `text-label` (D-40), a role of the kind text, though they are no text.”
- What changed: the scope. The game draws bracket lines in `text-label` in two places of the program
  editor: the field „Warunek” of the window of a rule (`src/browser/program-panel.css:809-811`,
  `.condition-bracket`, comment `:752-753`), and the rule list, in the row of a rule and in the header
  of a group (`src/browser/program-panel.css:445-447`, `.rule-line-cell + .rule-line-cell { border-left:
  var(--bar-width) solid var(--text-label); }`, comment `:403-408`). D-288 confirms the row of a rule
  shows brackets („a bracket indented and in parentheses, and in the row of a rule the action „→ …”
  under the conditions”). After the change D-40's meaning of `text-label` no longer holds lines, and
  D-511 binds only the field „Warunek”: the line of the rule list in `text-label` is a role of the
  kind text on something that is no text, a departure from D-40 that no decision narrows.
- Evidence that the change itself reads D-511 more broadly than it says:
  `guidelines/styleguide-browser-view.md:1209-1212` („Nie są nią linie nawiasu warunku w wierszu
  reguły, w nagłówku grupy i w oknie: … stoją w `text-label` … (D-511)”) and the comment
  `src/browser/program-panel.css:406-407` („a bracket's column draws at its left a line in
  `text-label`, as a bracket of the window does (D-511)”), which cites D-511 for the row of a rule.
- Why it matters: a later change (task 5 rebuilds the program editor) may draw the rule list's bracket
  lines in `text` or `selected` and comply with every decision, which the old D-40 forbade; the
  styleguide restates D-511 more broadly than the decision (WAY-263). D-510, for the state bar, keeps
  the whole program editor as its place ("In the program editor (D-288)"), so the two sibling
  decisions now differ in scope with no reason given.
- Note: the task itself (*To do* 6, the bullet on the lines of a bracket: „ich miejsce to pole warunku
  w edytorze programu”) names only the field of the condition, so the change followed a defective
  task wording; the same item requires „Żaden sens zdań wiążących nie ginie”. A fix: D-511 names the
  program editor as its place, e.g. „In the program editor (D-288) the lines of a bracket of a
  condition — in the field „Warunek”, in the row of a rule and in the header of a group — take …”.

Contradiction: no

### Minor

**2. D-44 no longer says that the button in `positive` is the plain button.** Place: D-44, first
paragraph. Old: „„Odbierz” is the plain button with its text in `positive` at rest and under the
pointer (D-39)”. New: „the button in `positive` has its text in `positive` at rest and under the
pointer (D-39)”. Lost: that this kind is the plain button with another text colour. The code
(`src/browser/view/controls/react-button.tsx:13-14`: „„positive” — the plain button with its text in
`positive`”) and the styleguide (`guidelines/styleguide-browser-view.md:420`: „przycisk w `positive`
(D-44, D-39), czyli zwykły przycisk z tekstem w `positive`”) still cite D-44 for the plain look.
Minor because D-40's general meanings (a control has no background of its own, `control-border` for a
frame that can be clicked, `highlight` under the pointer) give the same look, so no behaviour opens.
The new wording is the task's own example (*To do* 6, „np. „the button in `positive` has its text in
`positive` …””), so the task mandated it. Related: D-246 still names no kind in its binding sentence
(„„Odbierz” in `positive` …, a button”), unlike D-217, D-502 and D-503, which now say which kind they
use, as D-508 asks („the decision of that place says that the place uses the control”); the task
accepted that D-246 already says it.

**3. D-133 drops „in the header” from the sentence it receives.** Old (D-39, D-40): „the bar of a met
requirement of the solving condition in the header …”, „The bar of a requirement of the solving
condition in the header has its track in `highlight` …”. New (D-133, paragraph 2): „The bar of a
requirement has its track in `highlight`; the fill of a met requirement stands in `positive` …”.
D-133's first paragraph speaks also of „the bars of its requirements (D-327)” on the page of each
map, so the sentence now reads over the bars of „Cel” too. No disagreement follows: D-327 gives those
bars a track in `highlight` and „0 / {required}”, so they are never met and their fill is empty.
Minor, a wider scope with no effect today.

**4. D-512's new rationale misstates D-43 at head.** Place: D-512, *Rationale*: „An icon drawn as a
mask takes the colour of the text beside it (D-43) and none stands beside these, so no rule gave
their colour”. D-43's binding sentence (unchanged, out of the task's scope) gives these icons their
colour: „where no text stands beside it — in the badge over the mage's head, on the plaque of the
icon flying to the mage and in the drawing of the map — from `text-strong`”. The sentence is new, not
moved from D-40, whose rationale said only that the icon in the badge takes `text-strong`, „which …
the icons of the drawing of the map have”. Also: the colour of the icons of the drawing of the map
and of the flying icon now stands in two binding sentences each (D-43 and D-512; D-43 and D-365);
they agree today. Minor: a reason, not a binding sentence.

**5. Form of the new entries.** D-514 „*Rejected:* unknown” lacks its full stop, and the `complies`
and `violates` lines of D-509 lack their closing punctuation. No sentence reads wrongly through it
(WAY-364).

## What was checked and found to hold

Each sentence that left D-39, D-40 or D-44 was compared word by word with its new place:

- D-39 → D-510 (state bar; scope „in the program editor” covers every state bar the code draws, all
  in `src/browser/program-panel.css:331-341`), D-320 (fill of the badge's bar, with its 3:1), D-133
  (met requirement, 3:1), D-331 (circle and bar of solved maps, 3:1), D-322 (frame of the plaque of a
  discovery, 3:1 against `panel`), D-447 (frame of the card and the dot, word for word), D-509
  (numbers below threshold, zone of overheating, frame of the temperature cell, word for word but for
  the dropped „(D-40)”, now pointless since `chill-zone`'s meaning stands in D-509 itself), and the
  sentence on „Odbierz” dropped as a compliant application, its test and example carried by D-246
  and D-44. „`warning` stands in no progress bar” and the cell bar's fill roles with their 3:1 stay in
  D-39 as the task gives.
- D-40 → D-320 (badge and icon), D-365 (flying icon), D-512 (icons of the drawing of the map), D-133
  (unmet requirement), D-513 (bar of practice of a tree, word for word, 2:1 via D-42), D-509 (scale of
  temperature, word for word), D-511 (lines of a bracket — finding 1). The cell bar's track and white
  fill and the cell button stay in D-40.
- D-44 → D-507 (destructive list, word for word, with „(D-44)” for the look), D-514 (waiting texts,
  word for word), D-222 (answer to a password-reset request: `text`, bar in its own colour, never
  `positive`; „in that place” = under the form, which D-222 says), D-45 (kitchen-sink states of every
  form), D-509 (which cells are of the cell kind), D-502, D-503, D-217 (naming of the dashed button,
  item tile, explanation button).
- Reasons, rejected ways and examples moved with their sentences: D-39's and D-40's to D-320, D-322,
  D-331, D-133, D-447, D-509, D-510, D-511, D-512, D-513; D-44's to D-507, D-514, D-222, D-246, D-509.
  What stayed reads sense in its decision; D-39's two kept rejected ways on the body row's track now
  point at D-513 and D-133 for the bars they compare with.
- `narrows`: named by D-133, D-320, D-322, D-331, D-365, D-447, D-509, D-510, D-511, D-512, D-513, each
  of which holds a role of the kind text on something that is no text; not named by D-217, D-222,
  D-246, D-502, D-503, D-507, D-514, D-45, where nothing collides. D-509's narrows of D-39 and D-40 rest
  on `danger` as a zone and `text-strong` as the marker's core, not on the fill assignment.
- Settlements: D-507 holds row 1 (the whole list, D-44's reasons and examples, the criterion in
  *Rejected* with the cost the row gives); D-508 holds row 2 in its words.
- Invariant `design-token-contrast`: *Derives from* names D-509, D-331, D-320, D-133, D-322, D-513, each
  of which names the invariant in its *Verification*; D-39 and D-40 stay, since conditions of theirs
  stay.
- Changed references: D-157 → D-514, D-173 (twice) → D-507, D-271 → D-320, D-279 → D-222, D-311 →
  D-507, D-329 (twice) → D-447 each point at the sentence's new home; D-38's count „ten” only.
- Contradictions between decisions after the move: none found but finding 1 and the „Zablokuj” of
  D-411 against D-507, which the handoff excludes.

## Declined to judge

- D-411 and D-507 over „Zablokuj”: the human decided D-507 must hold it, and a correction does that
  in this request (handoff).
- The styleguide's table `## Roles` and the rules that cite these decisions, beyond the two lines
  cited as evidence in findings 1 and 2: outside this handoff's reading.
- Remarks 1, 3 and 5 of `correction-1-remarks.md`: not this review's.

## Checks

- `git rev-parse HEAD` → `014494ea…`, as given; `git -C .the-way rev-parse HEAD` and
  `git ls-files --stage -- .the-way` → both `389d57f1…`.
- Split of the log at base and head into entries and a word-level diff of every changed entry named
  by the handoff (Python scripts in the working copy below); exit 0.
- Every `decision:` line in `tests/` citing D-39, D-40, D-44, D-507–D-514 or a receiving decision
  checked as a substring of that decision's binding text at head: 569 lines, 0 missing (exit 0).
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, „0 errors” (16:16:30–16:16:34).
- Manual: `src/browser/program-panel.css` for the places that draw bracket lines and state bars
  (finding 1); `src/browser/view/controls/react-button.tsx:13-14` (finding 2);
  `tests/view/body-row-cells.test.mjs:464-498` and `tests/view/body-row-otulina.test.mjs` for the
  temperature frame (the Otulina cases are tested under D-337's frame states, so D-509's shorter
  *Verification* loses no test).
- Not run: the full gate (held back by the human's launch message).

## Reaches beyond the dispatch

- D-327 (whole binding text): finding 3, the bars of „Cel”.
- D-43 (whole): finding 4, and the icon colours D-512 and D-365 now restate.
- D-245, D-130, D-180, D-265, D-321, D-216, D-217 (grep for „destructive” and waiting texts): whether
  any other decision derives a moved sentence from D-44; D-245 says „Zatrzymaj” is destructive itself,
  in agreement with D-507.
- All references to D-39, D-40 and D-44 in other decisions at head (scripted list): whether any still
  points at a sentence that left; none does.
- `guidelines/styleguide-browser-view.md:420` and `:1200-1219`, `src/browser/program-panel.css`,
  `src/browser/view/controls/react-button.tsx`: evidence for findings 1 and 2.

## Working copies

`.runs\review-reading\` (the logs at
both revisions, the entries split from them, the diffs and the check scripts) — removed before
returning. The reviewed worktree, its index and branch were not changed.

## Unread material

Read whole, side by side at both revisions: D-39, D-40, D-44. Read whole at head: D-507, D-508,
D-509, D-510, D-511, D-512, D-513, D-514, D-133, D-320, D-322, D-331, D-365, D-447, D-45, D-222,
D-43, D-327 (binding text). Read as the full word-level diff against base, with the changed
passages in context, not whole: D-217, D-246 (and every line naming „Odbierz”), D-502, D-503, D-157,
D-173, D-271, D-279, D-311, D-329, D-38. Read only in part (unchanged by the range, searched for the
passages the moved sentences depend on): D-42 (binding text and its references to D-40), D-337
(the frame, the scale and the cells), D-199 (its reference to D-39), D-288 (brackets, „Usuń
warunek”, „Usuń nawias”), D-402 (searched), D-411 (not read; excluded by the handoff's „Zablokuj”
note).

## Searches not found or unclear

- A test that holds the colour of a bracket line, in the window or in the rule list: none found
  citing D-40 at base or D-511 at head; D-511 rests on its pair of examples.
- What „— one sentence of D-40” means as the cost in D-39's kept *Rejected* items (a source or a
  cost); unclear at base already, unchanged by the move.
