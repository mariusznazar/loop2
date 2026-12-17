# Findings of the reading of the moved decisions (head 014494ea), in the reviewer's words

Source: `reports/review-reading-report.md`. Counts: 1 blocking (Important), 4 Minor, 0 out of scope. The blocking finding's mark: Contradiction: no. All five are to be fixed in the correction (the Minor ones are within the task).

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

