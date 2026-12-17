# Plan — Przewodnik stylu loop2 trzyma reguły ogólne, a zbudowany ekran ma krótką sekcję; D-39, D-40 i D-44 bez zastosowań na pojedynczych ekranach

- Task: .runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md
- Spec: none
- Base: 27e72a9ea4331e85530c3e609c7380b2562de215

The plan runs in three stages, in this order: the decisions (*Foundation entries*, Slices 1–5), the
styleguide (Slices 6–11), the files of the part `browser-view` whose lines `decision:` and comments
follow the decisions and the styleguide (Slices 12–25). From *Foundation entries* until Slice 25 the
foundation check reports lines `decision:` of `tests/view/` whose quotation the log no longer holds;
each slice says which of them it leaves and which it repairs, and Slice 25 ends with the check passing
whole. A slice of the part `browser-view` reads the styleguide whole, so none of Slices 12–25 fits
the limit of reading before Slices 6–11 bring the five guideline files to at most 120 000 tokens;
`plan-size.md` gives both measures (see *Choices*).

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| The decision of its own question „Which buttons of the browser view are destructive?”, holding the whole list of destructive buttons D-44 holds today — „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”, „Zacznij od zera”, „Odrzuć” of the question „Zapisać, odrzucić, wrócić?”, „Usuń z regułami”, „Usuń warunek” and „Usuń nawias” — with the part of D-44's *Rationale* and *Rejected* on destructive buttons and the examples of its *Verification* on them; D-44 keeps the destructive kind and its look; the references to the list in D-173 (binding sentence and *Rationale*) and D-311 (binding sentence, the number alone: D-311 has 599 of 600 words) name the new decision | decision (new) | Settlements to record, row 1 | Slices 1–5 (each rewrites D-44 after it); Slices 12, 14, 16, 20, 21, 22 and 24 (the lines `decision:` that quote the list or D-311's reference) |
| The criterion for a sentence about a shared control of `src/browser/view/controls/`: it stays in the general decision whatever number of places uses the control, only the name of the place leaves; what one place draws itself, and the assignment of values to the roles of a control that one place makes, stand in the decision of that place — written as a decision of its own question, since D-44 (597 of 600 words) cannot hold it, unless the writer's search of the foundation (WAY-33) finds an entry that already states it | decision (new, or tied to an entry that states it) | Settlements to record, row 2 | Slices 1–5 (each applies it) |

The agent of these entries leaves the foundation check reporting the lines `decision:` that quote the
first sentence of D-44 up to „are destructive buttons”, the sentences „„Usuń z regułami”, …” and „So
are „Usuń warunek” …” and the sentence of D-311 with its reference — at the plan's base
`tests/view/account-screen.test.mjs:2915`, `tests/view/character-screen.test.mjs:1408`,
`tests/view/end-question.test.mjs:259`, `tests/view/end-window.test.mjs:611`,
`tests/view/headquarters-screen.test.mjs:1584` and `:2209`, `tests/view/program-list.test.mjs:112` and
`:580`, `tests/view/program-panel.test.mjs:1431`, `tests/view/rule-editor.test.mjs:483`,
`tests/view/run-header.test.mjs:208` and `:209`, `tests/view/trip-plan.test.mjs:505`,
`tests/view/condition-window.test.mjs:757` and `tests/view/rule-window.test.mjs:540` — which
Slices 12–25 repair.

## Slices

### Slice 1 — the body row's sentences leave D-39, D-40 and D-44

- **Goal:** A new decision of the body row, marked `the cycle's` (D-337 has 593 of 600 words and cannot
  hold them), answers how the body row of a map run applies the roles, and names D-39 and D-40
  `narrows` and derives from D-337. It takes, with their reasons and rejected ways from the *Rationale*
  and *Rejected* of D-39, D-40 and D-44 and their tests and examples from *Verification*: the frame of
  the button of the temperature cell in `warming-frame` and `chill-zone` with its threshold (D-39,
  „The frame of the button of the temperature cell takes the role `warming-frame`…”); the number of a
  value of the body row below its threshold and the zone of overheating in `danger` with its threshold
  (D-39, „`danger` also stands as the number of a value of the body row below its threshold…”); the
  scale of temperature with its zones and marker in `chill-zone`, `safe-zone` and `scale-marker`
  (D-40, „On the scale of temperature the chill zone stands in the role `chill-zone`…”); the
  assignment of the values to the roles of the fill of the bar of a cell — health in `positive`,
  satiety in `satiety-fill`, nature energy in `text-strong` — which the screen makes
  (`src/browser/view/body-row-cells.tsx`, `FILL_ROLES`); and the names of places that leave D-44's
  paragraph on the button of a cell of the body row, „of which the cells of temperature, satiety and
  nature energy are built (D-337)” and „The health cell is of that kind too (D-337)”. D-39 and D-40
  keep what belongs to the shared button, worded about the bar of the button of a cell of the body
  row and its roles of fill, not about values; the task gives their wording as an example, D-39:
  „`positive` also stands as a fill of the bar of the button of a cell of the body row (D-44), on a
  track in `highlight`, with a contrast ratio of at least 3:1 against it at full opacity, and
  `warning` stands in no such bar: its orange fill takes the role `satiety-fill`, which means how
  much satiety the character has, on the same track and with the same ratio.”; D-40: „The bar of the
  button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong`
  stands white, though it is no text.” D-40 keeps „The button of a cell of the body row (D-44) takes
  no background `highlight` under the pointer…” and D-44 keeps the kind of the button of a cell of
  the body row with its look. The invariant `design-token-contrast` adds the new decision to
  *Derives from* (the thresholds of `warming-frame` and of the zones and the marker of the scale
  now stand in it), through the skill `the-way-record-invariant` read as a file, and the new
  decision's *Verification* names it after `invariants:`. Every entry is written through the skill
  `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives;
  where a test of a later slice will hold a sentence, its *Verification* carries a pair of examples
  for now, as that skill gives. The decision of the body row is placed at the end of the log's
  section „Screen of a map run and the end-of-run window”. This slice leaves the foundation check
  reporting the lines `decision:` that quote the sentences it changes or moves — at the plan's base
  `tests/view/body-row-cells.test.mjs:174`, `:276`, `:277`, `:319`, `:320`, `:381`, `:382`, `:410`,
  `:468`, which Slice 15 repairs, and `tests/view/shared-controls.test.mjs:507`, `:561`, `:599`,
  `:852`, `:913`, `:1000`, which Slice 13 repairs; it changes no file outside `foundations/`.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:56-56` To do, item 11 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:86-112` Questions to settle ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:214-221` Settlements to record ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:223-228` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/invariants/template.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5194-5214` D-42 · `foundations/decisions.md:5230-5252` D-44 ·
  `foundations/decisions.md:12384-12512` D-337 · `foundations/decisions.md:12734-12810` D-450 ·
  `foundations/decisions.md:7778-7806` D-178 · `foundations/invariants.md:498-507` design-token-contrast ·
  Foundation entries, rows 1 and 2
- **Model:** same — it rewrites three general decisions and writes a new one under the template's
  limits and its rules for moving a sentence, more than carrying a settled pattern.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` this *Goal* names as left, and none on the limits of a decision ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'On\s+the\s+scale\s+of\s+temperature\s+the\s+chill\s+zone'`
  and the same with `The\s+frame\s+of\s+the\s+button\s+of\s+the\s+temperature\s+cell` and
  `cells\s+of\s+temperature,\s+satiety\s+and\s+nature\s+energy\s+are\s+built` — reading the matches: in
  `foundations/decisions.md` only inside the new decision of the body row
- **Depends on:** Foundation entries, rows 1 and 2

### Slice 2 — the program editor's sentences leave D-39 and D-40

- **Goal:** Two new decisions, each marked `the cycle's` (D-288 has 598 of 600 words): one takes from
  D-39 the state bar of a program rule and of a rule group („`positive` and `warning` also stand as
  the state bar of a program rule and of a rule group…”) and names D-39 `narrows`; one takes from
  D-40's definition of `text-label` the lines of a bracket of a condition („and the lines of a
  bracket of a condition”) and names D-40 `narrows`, while the meaning of `text-label` („the name of
  a field, a date, or a word joining conditions, or a condition to an action, „i”, „lub” or „→””)
  stays in D-40. Each takes from the old entry the reasons, rejected ways, tests and examples that
  speak of its place; neither names D-279 `narrows` (D-279 is only quoted to say the bar is no frame
  at a text). Both stand at the end of the log's section „Program editor”, written through the
  skill `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md`
  gives, with a pair of examples where a later slice's test will hold the sentence. This slice
  leaves the foundation check reporting the lines `decision:` that quote the first paragraph of D-40
  with the lines of a bracket — at the plan's base `tests/view/item-details.test.mjs:102` and
  `tests/view/resurrection-plaque.test.mjs:27`, which Slice 13 repairs.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:214-221` Settlements to record ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:223-228` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5674-5689` D-279 · `foundations/decisions.md:10506-10696` D-288 ·
  `foundations/decisions.md:11243-11327` D-308 · `foundations/decisions.md:10978-10995` D-423 ·
  Foundation entries, row 2
- **Model:** same — it writes two decisions that narrow general ones, with their reasons moved, under
  the template's limits.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'also\s+stand\s+as\s+the\s+state\s+bar\s+of\s+a\s+program\s+rule'`
  and the same with `and\s+the\s+lines\s+of\s+a\s+bracket\s+of\s+a\s+condition` — reading the matches:
  none inside D-39 or D-40 of `foundations/decisions.md`
- **Depends on:** Slice 1

### Slice 3 — the scene's and the header's sentences leave D-39 and D-40

- **Goal:** The sentences of D-39 and D-40 on single places of the screen of a map run move to the
  decisions of those places, each with its reasons, rejected ways, tests and examples, each receiving
  decision naming the general decision whose use it departs from `narrows`, written through the skill
  `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives:
  the fill of the progress bar over the mage's head in `positive` with its threshold (D-39) and the
  badge on `panel`, the track of its bar in `highlight` and its icon in `text-strong` (D-40) go to
  D-320; „`warning` stands in no progress bar” stays in D-39, since it speaks of every progress bar;
  the icon flying to the mage on its plaque in `panel` (D-40) goes to D-365; the icons of the drawing
  of the map on `tile-revealed` (D-40) go to the decision that answers the look of the drawing of the
  map, which the writer's search (WAY-33) finds, and where none does, to a new decision marked `the
  cycle's` that names D-40 `narrows`; the bar of a requirement of the solving condition in the header
  — its track in `highlight`, its fill in `positive` with its threshold once met (D-39) and in `text`
  while not met (D-40) — goes to D-133; the frame of the plaque of a discovery in the scene in
  `discovery` with its threshold (D-39) goes to D-322. D-271's reference „the threshold the badge's
  bar keeps (D-39)” names D-320, the number alone changing. No decision of D-42, D-43, D-46, D-274,
  D-499 or D-500 changes, a sentence of D-43 on icons in `text-strong` included. This slice leaves the
  foundation check reporting the lines `decision:` that quote the moved sentences — at the plan's base
  `tests/view/run-header.test.mjs:626`, `:627`, `:679`, which Slice 24 repairs, and
  `tests/view/scene.test.mjs:987` and `tests/view/world-area.test.mjs:750`, which Slice 23 repairs.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:223-228` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5215-5229` D-43 · `foundations/decisions.md:13613-13659` D-320 ·
  `foundations/decisions.md:13767-13781` D-365 · `foundations/decisions.md:11859-11914` D-19 ·
  `foundations/decisions.md:6112-6151` D-133 · `foundations/decisions.md:13681-13751` D-322 ·
  `foundations/decisions.md:5313-5453` D-271 · Foundation entries, row 2
- **Model:** same — it moves sentences into five decisions of places and judges by the foundation's
  search where the icons of the drawing of the map belong.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'progress\s+bar\s+over\s+the\s+mage'`
  and the same with `requirement\s+of\s+the\s+solving\s+condition\s+in\s+the\s+header` and
  `plaque\s+of\s+a\s+discovery\s+in\s+the\s+scene` — reading the matches: none in the binding
  sentences of D-39 or D-40
- **Depends on:** Slice 2

### Slice 4 — the sentences of Siedziba, Mapy, Postać and „Odbierz” leave D-39, D-40 and D-44

- **Goal:** Each sentence moves with its reasons, rejected ways, tests and examples, written through
  the skill `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md`
  gives, each decision that takes a departure naming the general decision `narrows`: the frame of the
  circle of a solved map and the fill of the bar of the solved maps of a region in `positive` (D-39)
  go to D-331; the frame of a character's card on Siedziba and the dot „●” before the line of what it
  does in `positive` (D-39) go to D-447, and D-329's reference „so no dot „●” stands before it (D-39)”
  and its counterpart in *Rationale* name D-447, the number alone changing (D-329 has 599 of 600
  words); the bar of the practice of a tree on the screen Postać (D-40) goes to a new decision marked
  `the cycle's`, since D-199 (529 words) cannot hold it, and the invariant `design-token-contrast`
  adds that decision to *Derives from* (its 2:1 track) through the skill `the-way-record-invariant`
  read as a file, the new decision's *Verification* naming it after `invariants:`. The sentence of
  D-39 „`positive` also stands as the text of the button „Odbierz”…” drops whole as a use that keeps
  the answer; D-39's *Verification* loses the test „„Odbierz” drawn as the button of the kind
  `positive`” and the example „the text of „Odbierz” in `positive` under the pointer too”, the test
  going to D-246's *Verification* (`tests:`), whose sentence „with „Odbierz” in `positive` where
  practice waits” holds it. In D-44 „Odbierz” leaves and the look of the kind stays as a sentence of
  the kind, as the task's example gives: „the button in `positive` has its text in `positive` at rest
  and under the pointer (D-39)”. From D-44's paragraph on the tile of a slot and the buttons of kinds
  of their own only the names of places leave: „the closed „+ nowa postać” after the cards of the
  team on Siedziba” to D-502, which takes the kind too, as the task's example gives: „with the closed
  „+ nowa postać”, the dashed button (D-44), after them”; „the tile of an item in the chest of
  Siedziba (D-503)” to D-503 and „the plaque of the resurrection (D-217)” to D-217, each only where
  that decision does not say it yet; the tile of a slot of the gear keeps its name, which is the
  name of a kind. This slice leaves the foundation check reporting the lines `decision:` that quote the
  sentences it changes — at the plan's base `tests/view/character-screen.test.mjs:1362` and `:1564`
  (Slice 16), `tests/view/headquarters-screen.test.mjs:726`, `:1747`, `:2209`, `:2210`, `:2364`,
  `:2366` (Slice 14), `tests/view/shared-controls.test.mjs:148`, `:1254`, `:4051`, `:4107`, `:4203`,
  `:4252`, `:4328` (Slice 13) and `tests/view/send-card.test.mjs:301` and `:424` (Slice 17).
- **Change:** `foundations/decisions.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:56-56` To do, item 11 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:86-99` Questions to settle ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` ·
  `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/invariants/template.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5194-5214` D-42 · `foundations/decisions.md:5230-5252` D-44 ·
  `foundations/decisions.md:11631-11647` D-331 · `foundations/decisions.md:5005-5031` D-447 ·
  `foundations/decisions.md:11587-11611` D-329 · `foundations/decisions.md:7965-8030` D-199 ·
  `foundations/decisions.md:8357-8371` D-498 · `foundations/decisions.md:10215-10338` D-246 ·
  `foundations/decisions.md:11765-11785` D-502 · `foundations/decisions.md:11786-11813` D-503 ·
  `foundations/decisions.md:6802-6832` D-217 · `foundations/decisions.md:14320-14340` D-461 ·
  `foundations/invariants.md:498-507` design-token-contrast · Foundation entries, row 2
- **Model:** same — it rewrites D-39, D-40 and D-44 and seven decisions of places, one of them new,
  under the template's limits.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left, and none on the limits of a
  decision · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'text\s+of\s+the\s+button\s+„Odbierz”'`
  and the same with `bar\s+of\s+the\s+practice\s+of\s+a\s+tree` and
  `the\s+closed\s+„\+\s+nowa\s+postać”\s+after\s+the\s+cards` — reading the matches: none in the
  binding sentences of D-39, D-40 or D-44
- **Depends on:** Slice 3

### Slice 5 — the forms' sentences leave D-44

- **Goal:** From D-44's paragraph on waiting and refusal: the texts the buttons read while they wait
  — „Logowanie…”, „Zakładanie konta…”, „Wysyłanie…” and „Ustawianie…” of the forms „Zaloguj się”,
  „Załóż konto”, „Nie pamiętam hasła” and „Ustaw nowe hasło”, „Wysyłanie…” of „Wyślij ponownie” and
  „Wciąganie…” of „Wciągnij programy z poprzedniego zapisu” (D-401) — go whole to a new decision of
  their own question, marked `the cycle's`, placed at the end of the log's section „Look of the
  browser view: styleguide, controls, pictures and fonts”; D-157's reference „the shared button
  reads „Wysyłanie…” while it waits (D-44)” names it, the number alone changing. The answer to a
  request for a password-reset link, in `text` with a bar on its left in its own colour and never in
  `positive`, goes to D-222, whose own references to D-44 („in the look D-44 gives that answer” and
  in *Verification* „as D-44 gives that answer”) take a new wording, not a number; D-279's reference
  „the bar of the answer to a request for a password-reset link (D-44)” names D-222. The sentence on
  the kitchen-sink page („the kitchen-sink page shows the waiting and refusal states of every form,
  and the form „Nie pamiętam hasła” with that answer”) goes to D-45. The example „„Zacznij od zera”
  while its reset waits for the server among them” drops as a use that keeps the answer. D-44 keeps
  „A control awaiting a server response is disabled with text in `text-disabled`”, „and that form's
  fields are disabled” and the sentence on a form's refusal under every form. Each sentence moves
  with its reasons, rejected ways, tests and examples, written through the skill
  `the-way-record-decision` read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives.
  This slice leaves the foundation check reporting the lines `decision:` that quote the sentences it
  changes — at the plan's base `tests/view/account-screen.test.mjs:655`, `:701`, `:890`, `:959`,
  `:961`, `:1309`, `:1660`, `:6525`, `:6594`, `:6723`, `:6755`, `:6757`, `:6843` (Slice 12),
  `tests/view/shared-controls.test.mjs:1525` (Slice 13), `tests/view/program-list.test.mjs:216`
  (Slice 20) and `tests/view/menu-bar.test.mjs:471` and `tests/view/previous-save.test.mjs:1041`
  (Slice 25).
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:35-51` To do, item 6 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` ·
  `foundations/decisions.md:5230-5252` D-44 · `foundations/decisions.md:3536-3598` D-222 ·
  `foundations/decisions.md:5674-5689` D-279 · `foundations/decisions.md:3449-3461` D-157 ·
  `foundations/decisions.md:4307-4325` D-401 · `foundations/decisions.md:5253-5267` D-45 ·
  `foundations/decisions.md:3315-3327` D-381 · `foundations/decisions.md:5745-5759` D-501 ·
  Foundation entries, row 2
- **Model:** same — it writes a new decision and moves sentences into three others under the
  template's limits.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  but the lines `decision:` named as left and those earlier slices left ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'reads\s+„Logowanie…”'` and the same with
  `kitchen-sink\s+page\s+shows\s+the\s+waiting\s+and\s+refusal` — reading the matches: in
  `foundations/decisions.md` none inside D-44
- **Depends on:** Slice 4

### Slice 6 — the required rules, „Sections of screens” and the table of roles

- **Goal:** In `guidelines/styleguide-browser-view.md` a new rule „Sections of screens” stands right
  after „The kitchen-sink page”, with *Decision* D-38 and *Invariant* `none`, *Good* and *Bad* each in
  one line, and its text, in Polish as the file's rules are, tells what the section of a screen holds
  and when it changes, as the item „Sections of screens” of
  `.the-way/product-guidelines/styleguide/template.md` gives. The rule „A stylesheet of its own for
  each screen and each shared part” moves from between „A fault of one screen is fixed in its
  component” and „Every value with its source” to right after „Sections of screens”. D-38's
  *Verification* example `complies` says „ten required rules” in place of „nine”; its binding
  sentence, *Rationale* and *Rejected* stay. The table `## Roles` follows the split of D-39, D-40 and
  D-44 that Slices 1–5 made: only a row of a role whose sentence moved changes; in it *Decision*
  names first the decision carrying the role's meaning and after it, joined by „ · ”, the decisions of
  places its sentences moved to, and *Meaning for the user* holds one sentence of what the player
  understands on seeing the role, with no place and no threshold; `warming-frame`, `chill-zone`,
  `safe-zone` and `scale-marker` name first the decision of the body row Slice 1 wrote, and
  `satiety-fill` names first D-39 and then that decision. The *Decision* of „Each role in its meaning”
  and of „Contrast of every pair” names every decision the table names. A row that no moved sentence
  touches stays as it is.
- **Change:** `guidelines/styleguide-browser-view.md` · `foundations/decisions.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-67` Roles, Each role in its meaning ·
  `guidelines/styleguide-browser-view.md:206-215` Contrast of every pair ·
  `guidelines/styleguide-browser-view.md:634-822` A fault of one screen … The kitchen-sink page ·
  `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:27-27` To do, item 1 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:53-53` To do, item 8 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:55-55` To do, item 10 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:124-125` Context ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `foundations/decisions.md:5112-5126` D-38 · `foundations/decisions.md:5127-5155` D-39 ·
  `foundations/decisions.md:5156-5178` D-40 · `foundations/decisions.md:5194-5214` D-42 ·
  `foundations/decisions.md:13613-13659` D-320 · `foundations/decisions.md:13767-13781` D-365 ·
  `foundations/decisions.md:6112-6151` D-133 · `foundations/decisions.md:13681-13751` D-322 ·
  `foundations/decisions.md:11631-11647` D-331 · `foundations/decisions.md:5005-5031` D-447
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` or at D-38, and no error but the lines `decision:`
  earlier slices left · `rg -n '^### ' guidelines/styleguide-browser-view.md` — reading the
  headings: „The kitchen-sink page”, „Sections of screens”, „A stylesheet of its own for each screen
  and each shared part” in this order ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'holding\s+the\s+nine\s+required\s+rules'`
  — no match
- **Depends on:** Slice 5

### Slice 7 — the screen Siedziba

- **Goal:** The three sections „The picture band of Siedziba”, „The section „Drużyna” of Siedziba”
  and „The section „Skrzynka” of Siedziba” become one section „The screen Siedziba”, the first of the
  screens' sections, right after the last of the product's further rules (today „Section headings,
  group headings and cards”). It has the form of a screen the code holds whole: *Decision* names
  every decision the screen carries out, the decisions of places Slices 1–5 moved sentences to among
  them (D-447, D-502, D-503, D-217 and others the three sections name), and the general ones it
  carries out (D-39, D-40, D-44); *Invariant* `none`; one line with the screen's files and what to
  look for in them; a short list of the rules of this screen that no decision and no general rule
  states — prohibitions „nie X, tylko Y” and commands — each with a short reason; *Good* and *Bad*,
  each in one line; in Polish, as the file's rules are. The description — what is seen, what it is
  built from, states with messages — leaves. A rule a decision or a general rule already states does
  not stay; a rule another screen's section holds as well moves to the general rules. Siedziba is a
  finished screen: no rule of its list is removed for length. To find what a decision states, run
  `python -B .the-way/elements/common/decision_index.py --output <your directory for working
  copies>/index.md --decision <ID> …` for the decisions the three sections name and read the index.
  The report names each rule dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:2610-2889` The picture band of Siedziba, The section
  „Drużyna” of Siedziba, The section „Skrzynka” of Siedziba · `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:120-125` Context ·
  `.the-way/product-guidelines/styleguide/template.md:17-73` Required form ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:11765-11785` D-502 · `foundations/decisions.md:11786-11813` D-503
- **Model:** same — it judges, against many decisions and the general rules, which rules of the
  screen no other place states.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „The screen Siedziba” after the further rules and before „The screen Mapy”, and no heading „The
  picture band of Siedziba” or „The section …” of Siedziba
- **Depends on:** Slice 6

### Slice 8 — the screen Postać

- **Goal:** „The screen Postać” takes the form of a screen the code holds whole and stands right
  after „The screen Siedziba”: *Decision* names every decision the screen carries out, the decisions
  of places Slices 1–5 moved sentences to among them (D-447 and the new decision of the bar of the
  practice of a tree, which Slice 4 wrote) and the general ones it carries out (D-39, D-40, D-44);
  *Invariant* `none`; one line with the screen's files and what to look for in them; a short list of
  the rules of this screen that no decision and no general rule states — prohibitions „nie X, tylko
  Y” and commands — each with a short reason; *Good* and *Bad*, each in one line; in Polish. The
  description leaves. A rule a decision or a general rule already states does not stay; a rule that
  „The screen Siedziba” (a few lines, written by Slice 7) also holds moves to the general rules and
  leaves both lists. Postać is a finished screen: no rule of its list is removed for length. To find
  what a decision states, run `python -B .the-way/elements/common/decision_index.py --output <your
  directory for working copies>/index.md --decision <ID> …` for the decisions the section names. The
  report names each rule dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:1561-1801` The screen Postać · `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:5005-5031` D-447
- **Model:** same — it judges, against many decisions and the general rules, which rules of the
  screen no other place states.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „The screen Siedziba”, „The screen Postać”, „The screen Mapy” in this order
- **Depends on:** Slice 7

### Slice 9 — the screen Mapy

- **Goal:** „The screen Mapy” keeps its heading (D-466 cites „the rule of the screen Mapy”), takes the
  form of a screen the code holds whole and stands right after „The screen Postać”: *Decision* names
  every decision the screen carries out, as its list does today, D-331 and D-447 among them;
  *Invariant* `none`; one line with the screen's files and what to look for in them, the file of the
  hint of the tutorial among them; a short list of the rules of this screen that no decision and no
  general rule states, each with a short reason, the rule of the order of „Co daje” that D-466 cites
  included; *Good* and *Bad*, each in one line; in Polish. The description leaves. A rule a decision or
  a general rule already states does not stay; a rule that „The screen Siedziba” or „The screen
  Postać” (a few lines each, written by Slices 7 and 8) also holds moves to the general rules and
  leaves both lists. Mapy is a finished screen: no rule of its list is removed for length. To find
  what a decision states, run `python -B .the-way/elements/common/decision_index.py --output <your
  directory for working copies>/index.md --decision <ID> …` for the decisions the section names. The
  report names each rule dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:1402-1479` The screen Mapy · `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:6458-6472` D-466 · `foundations/decisions.md:11631-11647` D-331
- **Model:** same — it judges, against some forty decisions and the general rules, which rules of the
  screen no other place states.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „The screen Siedziba”, „The screen Postać”, „The screen Mapy” in this order
- **Depends on:** Slice 8

### Slice 10 — the editor, the window of a rule, the hints, Programy, Wiedza and the list of accounts

- **Goal:** „Program editor”, „The window of a rule and of a rule group” and „Hints of the tutorial”
  describe parts on more than one screen: each becomes one general rule under its present heading,
  with the fields of a rule (*Good* and *Bad* each in one line), placed among the product's further
  rules right before „The screen Siedziba”; its description — what is seen, what it is built from —
  leaves, and a rule another general rule or a decision states does not move into it (the decisions
  of the state bar and of the lines of a bracket, which Slice 2 wrote, among them). A new section
  „The screen Programy” stands right after „The screen Mapy”, in the form of a screen the code holds
  whole, its line of files naming the files of the program editor and of the window of a rule with
  what to look for in them. „The screen Wiedza” takes that form and stands right after „The screen
  Programy”; „The list of accounts” takes it and stays the last section. Each *Decision* names the
  decisions the screen carries out, the general ones (D-39, D-40, D-44) included; *Invariant* `none`;
  in Polish. A rule that a section written by Slices 7–9 also holds moves to the general rules and
  leaves both. To find what a decision states, run
  `python -B .the-way/elements/common/decision_index.py --output <your directory for working
  copies>/index.md --decision <ID> …` for the decisions the sections name. The report names each rule
  dropped as stated elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:1480-1560` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:1802-2182` Program editor, The window of a rule and of a rule
  group, Hints of the tutorial · `guidelines/styleguide-browser-view.md:3038-3089` The list of accounts ·
  `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-34` To do, items 2–5 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:4527-4624` D-280
- **Model:** same — it judges which rules of three shared parts and three screens no other place
  states, and places them.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error
  at `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md`
  — „Program editor”, „The window of a rule and of a rule group”, „Hints of the tutorial” before „The
  screen Siedziba”, and „The screen Mapy”, „The screen Programy”, „The screen Wiedza” in this order,
  „The list of accounts” last under `## Rules`
- **Depends on:** Slice 9

### Slice 11 — the screen of a map run, the skill of the scene's pictures and the limit of 120 000 tokens

- **Goal:** „The scene of a map run”, „The body row of a map run”, „The chronicle of a map run” and
  „The end-of-run window” become one section „The screen of a map run”, between „The screen Wiedza”
  and „The list of accounts”, in the form of a screen the code holds whole: *Decision* names every
  decision the screen carries out, the decisions of places Slices 1–5 moved sentences to among them
  (D-320, D-365, D-133, D-322, the new decision of the body row and the others they wrote for this
  screen) and the general ones (D-39, D-40, D-44); *Invariant* `none`; one line with the screen's
  files and what to look for in them, the files of the program editor, of the window of a rule and
  of the hint of the tutorial among them; a short list of the rules no decision and no general rule
  states, each with a short reason, the order of the layers of the scene among them, which the skill
  `loop2-scene-art` uses; *Good* and *Bad*, each in one line; in Polish. The description leaves; a
  rule stated elsewhere does not stay; a rule another section holds as well moves to the general
  rules. Both copies of the skill, `.claude/skills/loop2-scene-art/SKILL.md` and
  `.agents/skills/loop2-scene-art/SKILL.md`, point, byte for byte alike, to the place where the order
  of the layers now stands instead of „the section "The scene of a map run"”. Then the slice counts
  the five guideline files with the command of *Checks*. Where they hold more than 120 000 tokens it
  shortens, in this order: first the wording of the rules; then it removes the rules it judges least
  needed, only of the screen of a map run, of „The screen Programy” with „Program editor” and „The
  window of a rule and of a rule group”, of „Hints of the tutorial” and of „The screen Wiedza”, never of
  Siedziba, Postać, Mapy or the list of accounts; where that does not suffice, it stops and returns
  `blocked`. Its report names each rule removed for length; for each removed rule about a thing the
  rebuild does not change it gives the rule with its reason and the task N whose goal names that
  thing — the editing of a rule, the column of a program and the window of a rule, also on the screen
  of a map run: 5; the tutorial, its windows and moments and the pause of the first map run: 6;
  Wiedza: 7; the rest of the screen of a map run (layout, header, scene, body row, chronicle,
  backpack and gear, end-of-run window): 4 — for the orchestrator to write into the notes of the
  project, which the slice does not touch. The report also names each rule dropped as stated
  elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` ·
  `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:2183-2609` The scene of a map run, The body row of a map run ·
  `guidelines/styleguide-browser-view.md:2890-3037` The chronicle of a map run, The end-of-run window ·
  `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:100-106` Questions to settle ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:120-125` Context ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:13613-13659` D-320 · `foundations/decisions.md:12384-12512` D-337
- **Model:** same — it judges which rules of the largest screen no other place states and, where the
  limit asks, which rules of the screens in rebuild are least needed.
- **Risk:** none
- **Checks:** `python -B -c "from pathlib import Path; n = sum(len(Path(p).read_text(encoding='utf-8')) for p in ('guidelines/styleguide-browser-view.md', 'guidelines/testing.md', 'guidelines/coding.md', 'guidelines/coding-browser-module.md', 'guidelines/coding-browser-api-client.md')); print(-(-2 * n // 5))"`
  — prints at most 120000 · `python -B scripts/test.py tests/agent_workflow/test_loop2_scene_art_skill.py` ·
  `python -B .the-way/instruction-files/check_instructions.py` — no error ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at
  `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md` —
  under `## Rules` the screens' sections „The screen Siedziba”, „The screen Postać”, „The screen
  Mapy”, „The screen Programy”, „The screen Wiedza”, „The screen of a map run”, „The list of accounts”
  in this order, last ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'section\s+"The\s+scene\s+of\s+a\s+map\s+run"'`
  — no match
- **Depends on:** Slice 10

### Slice 12 — the lines of `tests/view/account-screen.test.mjs`

- **Goal:** Each line `decision:` of `tests/view/account-screen.test.mjs` that quotes a sentence Slice 5
  moved or changed quotes it where it now stands: the texts of the buttons while they wait quote the
  new decision of those texts Slice 5 wrote, „A control awaiting a server response is disabled …” and
  „and that form's fields are disabled” quote D-44 in its new wording, the answer to a request for a
  password-reset link quotes D-222, and the lines `decision: D-222` that quote its reference to D-44
  take its new wording; the line that quotes D-44's first sentence up to „are destructive buttons”
  quotes the decision of destructive buttons (Foundation entries, row 1) and, where the test holds the
  shared kinds too, D-44's sentence of the kinds. A test that holds sentences of two decisions carries
  one line for each. No test is removed or weakened: only the comments change. At the plan's base the
  lines are `:655`, `:701`, `:890`, `:959`, `:961`, `:1309`, `:1660`, `:2915`, `:6525`, `:6594`,
  `:6723`, `:6755`, `:6757`, `:6843`; the foundation check's report gives them as they stand.
- **Change:** `tests/view/account-screen.test.mjs`
- **Read:** `tests/view/account-screen.test.mjs:585-705` · `tests/view/account-screen.test.mjs:880-1000` ·
  `tests/view/account-screen.test.mjs:1300-1315` · `tests/view/account-screen.test.mjs:1650-1665` ·
  `tests/view/account-screen.test.mjs:2905-2920` · `tests/view/account-screen.test.mjs:6515-6850` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:5230-5252` D-44 · `foundations/decisions.md:3536-3598` D-222 ·
  Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/account-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/account-screen.test.mjs`
- **Depends on:** Slice 11

### Slice 13 — the lines of `tests/view/shared-controls.test.mjs`, `item-details` and `resurrection-plaque`

- **Goal:** Each line `decision:` of these three files that quotes a sentence Slices 1, 2, 4 or 5
  changed or moved quotes it where it now stands: the paragraph of D-44 on the button of a cell of the
  body row and the one on the tile of a slot and the buttons of kinds of their own in their new
  wording, with no names of places; „The health cell is of that kind too (D-337).” in the new decision
  of the body row Slice 1 wrote; D-40's sentence on the bars of the body row in its new wording, on
  the bar of the button of a cell; D-279's sentence with its reference, which now names D-222; and in
  `tests/view/item-details.test.mjs` and `tests/view/resurrection-plaque.test.mjs` D-40's first
  paragraph without the lines of a bracket. No test is removed or weakened: only the comments change.
  At the plan's base the lines are `tests/view/shared-controls.test.mjs:148`, `:507`, `:561`, `:599`,
  `:852`, `:913`, `:1000`, `:1254`, `:1525`, `:4051`, `:4107`, `:4203`, `:4252`, `:4328`,
  `tests/view/item-details.test.mjs:102` and `tests/view/resurrection-plaque.test.mjs:27`.
- **Change:** `tests/view/shared-controls.test.mjs` · `tests/view/item-details.test.mjs` ·
  `tests/view/resurrection-plaque.test.mjs`
- **Read:** `tests/view/shared-controls.test.mjs:140-190` · `tests/view/shared-controls.test.mjs:500-610` ·
  `tests/view/shared-controls.test.mjs:845-860` · `tests/view/shared-controls.test.mjs:905-920` ·
  `tests/view/shared-controls.test.mjs:990-1005` · `tests/view/shared-controls.test.mjs:1245-1260` ·
  `tests/view/shared-controls.test.mjs:1515-1535` · `tests/view/shared-controls.test.mjs:4040-4060` ·
  `tests/view/shared-controls.test.mjs:4095-4115` · `tests/view/shared-controls.test.mjs:4195-4210` ·
  `tests/view/shared-controls.test.mjs:4245-4260` · `tests/view/shared-controls.test.mjs:4320-4335` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `foundations/decisions.md:5156-5178` D-40 · `foundations/decisions.md:5230-5252` D-44 ·
  `foundations/decisions.md:5674-5689` D-279
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/shared-controls.test.mjs` · `node --check tests/view/item-details.test.mjs` ·
  `node --check tests/view/resurrection-plaque.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  these three files
- **Depends on:** Slice 12

### Slice 14 — Siedziba: `tests/view/headquarters-screen.test.mjs` and the comments of its stylesheets

- **Goal:** Each line `decision:` of `tests/view/headquarters-screen.test.mjs` that quotes a sentence
  *Foundation entries* or Slice 4 changed or moved quotes it where it now stands: D-44's first sentence
  up to „are destructive buttons” the decision of destructive buttons (Foundation entries, row 1), and
  D-44's sentence of the kinds where the test holds the kinds; D-44's paragraph on the tile of a slot
  and the buttons of kinds of their own in its new wording; the frame of the card and the dot „●” in
  D-447; D-502's sentence on „Drużyna” in its new wording. The test at `:2210` loses its line
  `decision: D-39` on „Odbierz” and gets a line `decision: D-246` that quotes, from the start of its
  sentence, D-246's words „with „Odbierz” in `positive` where practice waits”, and its line at `:2209`
  quotes D-44's sentence of the kind „the button in `positive` has its text in `positive` at rest and
  under the pointer (D-39)” in the wording Slice 4 gave it. The comments that cite the styleguide's
  sections „The section „Drużyna” of Siedziba” and „The section „Skrzynka” of Siedziba” — at the
  plan's base `tests/view/headquarters-screen.test.mjs:1744-1745` and `:1800-1801`,
  `src/browser/headquarters.css:239`, `src/browser/credits.css:58` and `src/browser/over-screen.css:2-4`
  — name the place where the cited rule now stands: „The screen Siedziba”, a general rule or a
  decision, as the styleguide now gives it. No test is removed or weakened: only comments change.
  At the plan's base the lines `decision:` are `:726`, `:1584`, `:1747`, `:2209`, `:2210`, `:2364`,
  `:2366`.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `src/browser/headquarters.css` ·
  `src/browser/credits.css` · `src/browser/over-screen.css`
- **Read:** `tests/view/headquarters-screen.test.mjs:715-735` ·
  `tests/view/headquarters-screen.test.mjs:1575-1590` ·
  `tests/view/headquarters-screen.test.mjs:1735-1810` ·
  `tests/view/headquarters-screen.test.mjs:2195-2220` ·
  `tests/view/headquarters-screen.test.mjs:2355-2375` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:49-49` To do, item 6, the button
  in positive · `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:5230-5252` D-44 · `foundations/decisions.md:5005-5031` D-447 ·
  `foundations/decisions.md:11765-11785` D-502 · `foundations/decisions.md:10215-10338` D-246 ·
  Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/headquarters-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/headquarters-screen.test.mjs` · `npm ci` (once; the worktree has no `node_modules`), then
  `npm test -- tests/view/headquarters-screen.test.mjs`, which builds and runs this one file through
  the real stylesheets
- **Depends on:** Slice 13

### Slice 15 — the body row: `body-row-cells` and the comments of `run-screen.css`

- **Goal:** Each line `decision:` of `tests/view/body-row-cells.test.mjs` that quotes a sentence Slice 1
  moved or changed quotes it where it now stands: the frame of the temperature cell, the numbers below
  their thresholds, the zone of overheating, the scale and „The health cell is of that kind too” in
  the new decision of the body row Slice 1 wrote; D-39's and D-40's sentences on the bar of the button
  of a cell in their new wording; D-44's paragraph on the button of a cell in its new wording. The
  test that holds the lines at `:319-320` („the bars of satiety, health and nature energy fill to the
  share of their value in the colour of the value…”) also checks the assignment of values to roles, so
  it gets a line `decision:` of the decision of the body row for that assignment. The comments of
  `src/browser/run-screen.css` that cite „The scene of a map run” or „Hints of the tutorial” (at the
  plan's base `:106` and `:1563`) name where the cited rule now stands, as the styleguide gives it,
  where the rule no longer says it. No test is removed or weakened: only comments change. At the plan's base
  the lines `decision:` are `:174`, `:276`, `:277`, `:319`, `:320`, `:381`, `:382`, `:410`, `:468`.
- **Change:** `tests/view/body-row-cells.test.mjs` · `src/browser/run-screen.css`
- **Read:** `src/browser/run-screen.css:100-112` · `src/browser/run-screen.css:1555-1570` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `foundations/decisions.md:5127-5155` D-39 · `foundations/decisions.md:5156-5178` D-40 ·
  `foundations/decisions.md:5230-5252` D-44
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/body-row-cells.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/body-row-cells.test.mjs` · `npm ci` where `node_modules` is missing, then
  `npm test -- tests/view/body-row-cells.test.mjs`
- **Depends on:** Slice 14

### Slice 16 — Postać, Wiedza and the list of accounts: `character-screen` and the comments of three stylesheets

- **Goal:** Each line `decision:` of `tests/view/character-screen.test.mjs` that quotes a sentence
  *Foundation entries* or Slice 4 moved or changed quotes it where it now stands: the dot „●” in D-447;
  the bar of the practice of a tree in the new decision Slice 4 wrote for it; D-44's first sentence up
  to „are destructive buttons” the decision of destructive buttons (Foundation entries, row 1), and
  D-44's sentence of the kinds where the test holds the kinds. The comments of
  `src/browser/character-screen.css`, `src/browser/knowledge-screen.css` and
  `src/browser/accounts-screen.css` that cite „The screen Postać”, „The screen Wiedza” or „The list of
  accounts” for something that section no longer says name where it now stands, as the styleguide and
  the log give it; a comment whose cited rule still stands in the section stays. No test is removed or
  weakened: only comments change. At the plan's base the lines `decision:` are `:1362`, `:1408`,
  `:1564`.
- **Change:** `tests/view/character-screen.test.mjs` · `src/browser/character-screen.css` ·
  `src/browser/knowledge-screen.css` · `src/browser/accounts-screen.css`
- **Read:** `tests/view/character-screen.test.mjs:1355-1415` ·
  `tests/view/character-screen.test.mjs:1555-1570` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:5005-5031` D-447 · `foundations/decisions.md:5230-5252` D-44 ·
  Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/character-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/character-screen.test.mjs` · `npm ci` where `node_modules` is missing, then
  `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slice 15

### Slice 17 — Mapy: `send-card`, `catalog-lines` and `maps-record`

- **Goal:** The two lines `decision: D-329` of `tests/view/send-card.test.mjs` that quote D-329's
  sentence with its reference to the dot „●” quote it in its new wording, which names D-447 (Slice 4).
  The comments of `tests/view/send-card.test.mjs`, `tests/view/catalog-lines.test.mjs` and
  `tests/view/maps-record.test.mjs` that cite the styleguide's rule „The screen Mapy” for something it
  no longer says name where it now stands; the rule of the order of „Co daje”, which D-466 cites, stays
  in „The screen Mapy”, so a comment citing it there stays. No test is removed or weakened: only
  comments change. At the plan's base the lines `decision:` are `:301` and `:424`, and the comments
  `tests/view/send-card.test.mjs:2546`, `tests/view/catalog-lines.test.mjs:262` and `:565`,
  `tests/view/maps-record.test.mjs:176`.
- **Change:** `tests/view/send-card.test.mjs` · `tests/view/catalog-lines.test.mjs` ·
  `tests/view/maps-record.test.mjs`
- **Read:** `tests/view/send-card.test.mjs:295-305` · `tests/view/send-card.test.mjs:418-428` ·
  `tests/view/send-card.test.mjs:2540-2550` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:11587-11611` D-329 · `foundations/decisions.md:6458-6472` D-466
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/send-card.test.mjs` · `node --check tests/view/catalog-lines.test.mjs` ·
  `node --check tests/view/maps-record.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  these three files
- **Depends on:** Slice 16

### Slice 18 — Mapy and the hints: the comments of `maps-screen.css` and three modules

- **Goal:** The comments of `src/browser/maps-screen.css`, `src/browser/view/judging-result.tsx`,
  `src/browser/view/maps-screen.tsx` and `tests/view/hints-maps-screen.test.mjs` that cite the
  styleguide's rules „The screen Mapy” or „Hints of the tutorial” — a paragraph of one included, such
  as „Pasek telefonu” — for something the rule no longer says name where it now stands, as the
  styleguide and the log give it; a comment whose cited rule still says it stays. Only comments
  change. At the plan's base the comments stand at `src/browser/maps-screen.css:10`, `:272`, `:626`,
  `:719`, `:775`, `:898`, `src/browser/view/judging-result.tsx:16`, `src/browser/view/maps-screen.tsx:128`
  and `tests/view/hints-maps-screen.test.mjs:199`.
- **Change:** `src/browser/maps-screen.css` · `src/browser/view/judging-result.tsx` ·
  `src/browser/view/maps-screen.tsx` · `tests/view/hints-maps-screen.test.mjs`
- **Read:** `src/browser/maps-screen.css:1-20` · `src/browser/maps-screen.css:268-280` ·
  `src/browser/maps-screen.css:620-650` · `src/browser/maps-screen.css:715-725` ·
  `src/browser/maps-screen.css:770-790` · `src/browser/maps-screen.css:892-905` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/hints-maps-screen.test.mjs` · `npm ci` where `node_modules` is
  missing, then `npm test -- tests/view/hints-maps-screen.test.mjs`, which builds the modules and reads
  the real stylesheets
- **Depends on:** Slice 17

### Slice 19 — the editor, the window of a rule and the hints: comments of `program-panel.css` and two modules

- **Goal:** The comments of `src/browser/program-panel.css`, `src/browser/view/controls/react-hint.tsx`
  and `src/browser/view/run-screen.tsx` that cite the styleguide's rules „Program editor”, „The window
  of a rule and of a rule group” or „Hints of the tutorial” for something the rule no longer says name
  where it now stands, as the styleguide and the log give it; a comment whose cited rule still says it
  stays. Only comments change. At the plan's base the comments stand at
  `src/browser/program-panel.css:94`, `:241`, `:579`, `:601`, `:740`, `:866`,
  `src/browser/view/controls/react-hint.tsx:120` and `src/browser/view/run-screen.tsx:134`.
- **Change:** `src/browser/program-panel.css` · `src/browser/view/controls/react-hint.tsx` ·
  `src/browser/view/run-screen.tsx`
- **Read:** `src/browser/program-panel.css:88-100` · `src/browser/program-panel.css:236-250` ·
  `src/browser/program-panel.css:575-610` · `src/browser/program-panel.css:735-745` ·
  `src/browser/program-panel.css:860-872` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is missing, then
  `npm test -- tests/view/hints-run-screen.test.mjs`, which builds the modules and reads the real
  stylesheets
- **Depends on:** Slice 18

### Slice 20 — `styles.css`, `trip-plan` and `program-list`

- **Goal:** The comment of `src/browser/styles.css` that cites „Hints of the tutorial” (at the plan's
  base `:1834`) names where the cited rule now stands, where the rule no longer says it. Each line
  `decision:` of `tests/view/trip-plan.test.mjs` and `tests/view/program-list.test.mjs` that quotes a
  sentence *Foundation entries* or Slice 5 moved or changed quotes it where it now stands: D-44's first
  sentence up to „are destructive buttons” the decision of destructive buttons (Foundation entries,
  row 1), and D-44's sentence of the kinds where the test holds the kinds; the texts of the buttons
  while they wait the new decision of those texts Slice 5 wrote, and „A control awaiting a server
  response is disabled …” D-44 in its new wording. No test is removed or weakened: only comments
  change. At the plan's base the lines are `tests/view/trip-plan.test.mjs:505` and
  `tests/view/program-list.test.mjs:112`, `:216`, `:580`.
- **Change:** `src/browser/styles.css` · `tests/view/trip-plan.test.mjs` · `tests/view/program-list.test.mjs`
- **Read:** `src/browser/styles.css:1828-1845` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:5230-5252` D-44 · Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/trip-plan.test.mjs` · `node --check tests/view/program-list.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  these two files · `npm ci` where `node_modules` is missing, then
  `npm test -- tests/view/program-list.test.mjs`
- **Depends on:** Slice 19

### Slice 21 — `rule-editor`, `rule-window` and `end-window`

- **Goal:** Each line `decision:` of these three files that quotes a sentence *Foundation entries*
  moved quotes it where it now stands: D-44's first sentence up to „are destructive buttons”, „„Usuń z
  regułami”, …” and the like the decision of destructive buttons (Foundation entries, row 1), and
  D-44's sentence of the kinds where the test holds the kinds. No test is removed or weakened: only
  comments change. At the plan's base the lines are `tests/view/rule-editor.test.mjs:483`,
  `tests/view/rule-window.test.mjs:540` and `tests/view/end-window.test.mjs:611`.
- **Change:** `tests/view/rule-editor.test.mjs` · `tests/view/rule-window.test.mjs` ·
  `tests/view/end-window.test.mjs`
- **Read:** `tests/view/rule-editor.test.mjs:475-490` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `foundations/decisions.md:5230-5252` D-44 · Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/rule-editor.test.mjs` · `node --check tests/view/rule-window.test.mjs` ·
  `node --check tests/view/end-window.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  these three files
- **Depends on:** Slice 20

### Slice 22 — `program-panel` and `end-question`

- **Goal:** Each line `decision:` of these two files that quotes D-44's first sentence up to „are
  destructive buttons” quotes the decision of destructive buttons (Foundation entries, row 1), and
  D-44's sentence of the kinds where the test holds the kinds. No test is removed or weakened: only
  comments change. At the plan's base the lines are `tests/view/program-panel.test.mjs:1431` and
  `tests/view/end-question.test.mjs:259`.
- **Change:** `tests/view/program-panel.test.mjs` · `tests/view/end-question.test.mjs`
- **Read:** `tests/view/program-panel.test.mjs:1425-1437` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `foundations/decisions.md:5230-5252` D-44 · Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/program-panel.test.mjs` · `node --check tests/view/end-question.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  these two files
- **Depends on:** Slice 21

### Slice 23 — the screen of a map run: `scene`, `world-area` and `body-row-motion`

- **Goal:** The lines `decision:` of `tests/view/scene.test.mjs` and `tests/view/world-area.test.mjs`
  that quote D-40's sentence on the badge over the mage's head, the icon flying to the mage and the
  icons of the drawing of the map quote, each for what its test holds, the decisions Slice 3 moved
  those sentences to: D-320 for the badge, D-365 for the flying icon, and the decision of the drawing
  of the map Slice 3 chose. The comment at `tests/view/body-row-motion.test.mjs:530` that cites the
  styleguide's rule „The body row of a map run”, a section that no longer stands, names where the
  cited rule now stands, as the styleguide and the log give it. No test is removed or weakened: only
  comments change. At the plan's base the lines `decision:` are `tests/view/scene.test.mjs:987` and
  `tests/view/world-area.test.mjs:750`.
- **Change:** `tests/view/scene.test.mjs` · `tests/view/world-area.test.mjs` ·
  `tests/view/body-row-motion.test.mjs`
- **Read:** `tests/view/scene.test.mjs:975-995` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `foundations/decisions.md:13613-13659` D-320 · `foundations/decisions.md:13767-13781` D-365
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/scene.test.mjs` · `node --check tests/view/world-area.test.mjs` ·
  `node --check tests/view/body-row-motion.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/scene.test.mjs` or `tests/view/world-area.test.mjs`
- **Depends on:** Slice 22

### Slice 24 — the header: `run-header` and `condition-window`

- **Goal:** Each line `decision:` of these two files that quotes a sentence *Foundation entries* or
  Slice 3 moved or changed quotes it where it now stands: the bar of a requirement of the solving
  condition in the header D-133; D-44's first sentence up to „are destructive buttons” and „So are
  „Usuń warunek” …” the decision of destructive buttons (Foundation entries, row 1), and D-44's
  sentence of the kinds where the test holds the kinds; D-311's sentence on the buttons of the header
  in its wording with the new number. No test is removed or weakened: only comments change. At the
  plan's base the lines are `tests/view/run-header.test.mjs:208`, `:209`, `:626`, `:627`, `:679` and
  `tests/view/condition-window.test.mjs:757`.
- **Change:** `tests/view/condition-window.test.mjs` · `tests/view/run-header.test.mjs`
- **Read:** `tests/view/condition-window.test.mjs:745-765` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:6112-6151` D-133 · `foundations/decisions.md:5230-5252` D-44 ·
  Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/run-header.test.mjs` · `node --check tests/view/condition-window.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  these two files
- **Depends on:** Slice 23

### Slice 25 — `previous-save` and `menu-bar`, and the foundation check whole

- **Goal:** Each line `decision:` of these two files that quotes D-44's sentence on a control awaiting
  a server response quotes it where it now stands: „A control awaiting a server response is disabled
  with text in `text-disabled`” and „and that form's fields are disabled” D-44 in its new wording, the
  texts of the buttons while they wait the new decision of those texts Slice 5 wrote. No test is
  removed or weakened: only comments change. At the plan's base the lines are
  `tests/view/previous-save.test.mjs:1041` and `tests/view/menu-bar.test.mjs:471`. This is the last
  slice: after it the foundation check passes whole; a line `decision:` it still reports in a file of
  another slice's *Change* goes into the report as a place outside this slice's *Change*.
- **Change:** `tests/view/previous-save.test.mjs` · `tests/view/menu-bar.test.mjs`
- **Read:** `tests/view/previous-save.test.mjs:1030-1050` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `foundations/decisions.md:5230-5252` D-44
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/previous-save.test.mjs` · `node --check tests/view/menu-bar.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — exit code 0 ·
  `python -B .the-way/instruction-files/check_instructions.py` — no error
- **Depends on:** Slice 24

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1 — the rule „Sections of screens” after „The kitchen-sink page”; „A stylesheet of its own …” after the last required rule | Slice 6 |
| To do 2 — one section per screen of D-280 and the list of accounts, in D-280's order, under the headings the item gives | Slices 7–11 |
| To do 3 — every section in the form of a finished screen; shortening of lists in the item's order where the five files exceed 120 000 tokens; removed rules named; rules of unchanged things reported for the notes of the project | Slices 7–11 (the shortening and its report in Slice 11) |
| To do 4 — a rule stated elsewhere leaves the list; a rule of two screens goes to the general rules; the rule D-466 cites stays | Slices 7–11 (Slice 9 for the rule D-466 cites) |
| To do 5 — „Program editor”, „The window of a rule and of a rule group”, „Hints of the tutorial” become general rules; their files in the line of files of each screen that has them | Slice 10; Slices 9, 10, 11 (lines of files) |
| To do 6 — D-39, D-40, D-44 without uses in one place; departures to the decisions of places with `narrows`; the criterion of shared controls; nothing of their sense lost | Foundation entries, rows 1 and 2; Slices 1–5 |
| To do 7 — the lines `decision:` follow the sentences; the test at `body-row-cells.test.mjs:319-320` gets a line of the decision of the body row; `headquarters-screen.test.mjs:2210`; *Verification* names the tests | Slices 12–25; Slices 1–5 (*Verification*) |
| To do 8 — the table `## Roles` and the *Decision* of „Each role in its meaning” and „Contrast of every pair” | Slice 6 |
| To do 9 — references to sections and rules in comments, the skill `loop2-scene-art` in both copies and the foundation; the ten references in seven decisions; the seven lines `decision:` with references | Slice 11 (skill); Slices 14–20 and 23 (comments); Foundation entries, row 1 (D-173, D-311); Slices 3 (D-271), 4 (D-329, D-502), 5 (D-157, D-222, D-279); Slices 12, 13, 14, 17, 24 (the seven lines) |
| To do 10 — D-38's example „ten required rules” | Slice 6 |
| To do 11 — `design-token-contrast` derives from the decisions its conditions stand in | Slices 1 and 4 |
| Acceptance — five guideline files at most 120 000 tokens | Slice 11 (its count in *Checks*) |
| Acceptance — no screen changes look or behaviour | every slice: only the foundation, the styleguide, the skill's text, lines `decision:` and comments change; Slices 14–20 run the view tests of the stylesheets and modules whose comments they change |
| Settlements to record, row 1 | Foundation entries, row 1 |
| Settlements to record, row 2 | Foundation entries, row 2 |
| Questions carried to cycle, 1 | *Choices*, row „The test of „Odbierz””; Slices 4 and 14 |
| Questions carried to cycle, 2 | *Choices*, row „Receiving decisions”; Slices 1–5 |
| Out of scope — the projected entries, D-42, D-43, D-46, D-274, D-499, D-500, the general part beyond items 1, 4, 5, 8, the refinement of task 4 | no slice changes them; Slice 3 names D-43 as unchanged |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Receiving decisions (Questions carried to cycle, 2): the body row → a new decision marked `the cycle's` (D-337 has 593 words); the state bar of a rule → a new decision, and the lines of a bracket → another new decision (D-288 has 598); the bar of the practice of a tree → a new decision (D-199 has 529, the sentence about 85); the badge over the mage's head → D-320; the flying icon → D-365; the icons of the drawing of the map → the decision of the drawing's look the search finds, else a new one; the bar of a requirement in the header → D-133; the frame of the plaque of a discovery → D-322; the circle and the bar of a region → D-331; the frame of a card on Siedziba and the dot „●” → D-447; the waiting texts → one new decision of their own question; the answer to a request for a link → D-222; the sentence of the kitchen-sink page → D-45; „+ nowa postać” → D-502, the item tile's place → D-503, the plaque's place → D-217. No source names these receivers beyond D-320, D-337 and D-199, which the task names as examples; they follow from the questions of the decisions and their words left. | each sentence into the existing decision of its place whatever its size — D-337, D-288 and D-199 would exceed 600 words, which `foundation_check.py` reports as an error; the waiting texts to the decisions of each form (D-381, D-157, D-401 and others) — six decisions changed for one list of one pattern | a receiver whose question does not cover the place: a later change moves the sentence again; cheap before the merge |
| The test of „Odbierz” (Questions carried to cycle, 1): `tests/view/headquarters-screen.test.mjs:2210` gets a line `decision: D-246` quoting the sentence of D-246 that holds „Odbierz” in `positive`, and D-246's *Verification* takes the test „„Odbierz” drawn as the button of the kind `positive`”; its neighbour line at `:2209` quotes D-44's sentence of the kind. The task's item 6 sends the test „tam, gdzie linia `decision:` testu”, and D-246 is the one decision that names „Odbierz” in `positive`. | no line at all — the test would hold no sentence | a reviewer reading D-246 as the decision of the look: one line `decision:` to move |
| The sentences of D-39, D-40 and D-44 move in Slices 1–5, not in *Foundation entries*: the plan's *Foundation entries* holds only the two rows of *Settlements to record*. | all the splits in *Foundation entries* — one agent would read some thirty decisions with their reasons, over the limit of reading, with no measure of its size | none to the product; the agent of each slice reads the skill of decisions as the foundation step does |
| The order: decisions (Slices 1–5), styleguide (Slices 6–11), files of `browser-view` (Slices 12–25); the foundation check reports stale lines `decision:` from *Foundation entries* until Slice 25, and each slice names the lines it leaves and the slice that repairs them. | a slice changing a decision and its lines `decision:` together — it reads the styleguide whole (122 400 tokens at the base) with the testing and coding guidelines, over the limit; the styleguide first — its screens' *Decision* would name decisions that do not yet exist | a slice between sees the check red and takes a red it caused for one it inherited: each slice's *Checks* says which errors it may leave |
| Each new decision of a split is marked `the cycle's` and put before the human at the merge, as the template gives for a part that does not fit its decision | asking the human in a blocked request — the template asks only where no part can be split off | none |
| The styleguide is changed in six slices by region, each counted by ranges of the styleguide (`fits by ranges of guidelines/styleguide-browser-view.md`); sections are placed in D-280's order as each slice turns them; the parts' rules (editor, window, hints) stand at the end of the further rules | one slice for the whole styleguide — it reads the file whole with the testing and coding guidelines, over the limit | a rule two screens share found only by the later slice, which reads the earlier screens' short sections |
| The shortening for the limit of 120 000 tokens is made in Slice 11, the last styleguide slice, once the other sections are short | a budget per section — no source gives the size each section may keep | Slice 11 shortens the screens in rebuild more than an even share would; the human sees each removed rule named in the request |
| The skill `loop2-scene-art` changes in Slice 11, which knows where the order of the layers of the scene went | a separate slice — it would have to find the place again | none |
| The checks of comment-only changes: `node --check` for each changed `.mjs` file (needs no install), the foundation check for the lines `decision:`, and for a changed stylesheet or module `npm ci` once and `npm test -- <one view test file>`, which builds the modules and reads the real stylesheets; Slices 14, 15, 16, 18, 19 and 20 need `npm ci`, since the worktree has no `node_modules` | running every view test file a slice touches — a comment changes no behaviour, and the gate runs them all once | a broken comment that no check of the slice reads: the gate at the end finds it |
| The rule of size (D-425) asks for no move: the slices add no code, and the size rules skip comments (`tests/quality/eslint-size-rules.mjs`, `skipComments: true`) | a slice moving code out of a large test file before its comment changes | none |
| The size of Slices 12–25 is judged at the bound the acceptance criterion sets: `plan-size.md` gives the script's report at the base, where every slice of `browser-view` reads the styleguide at 122 400 tokens and so is too large, and its report on a copy where only the styleguide is cut to the bound (the five files at 120 000 tokens) | splitting further — at the base no slice of `browser-view` can fit, since the styleguide and the testing and coding guidelines alone are 171 000 tokens | a slice that fits at the bound but not at the real size after Slice 11: the orchestrator runs the size script again before Slice 12 and returns a slice too large to the planner |
