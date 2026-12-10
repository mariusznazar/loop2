# Report of the fix of the review of the whole change — warunki-i-laczniki-regul

**Status:** done with concerns

The concern: Minor 7 is contested, not fixed (below), and the fix changed the wording of two
approved decisions, D-288 and D-40, as the cycle's words that the human accepts or rejects at the
merge.

Worktree `the task's worktree`, branch
`task/warunki-i-laczniki-regul`, base of the fix de129b92.

## Commits

- ff15a786 fix: D-288 (stop of the indent), D-40 (`text-label` for the words that join a rule), the
  table Roles and the window rule of the styleguide, the phone width of the open row's pick, the
  measured widths in the comment of `rule-list.tsx` (Important 1, Minors 3, 8, 9)
- 3641b91e test: Minors 1, 10, 11, 12, 13, 14, 15
- 88165456 fix: `balance/describe.mjs` words a condition of several (Minor 2)
- 8362b317 docs: comments and docstring (Minors 4, 5, 6)

## Files changed (added / removed lines, de129b92..8362b317)

| File | + | − |
|---|---|---|
| balance/describe.mjs | 21 | 2 |
| foundations/decisions.md | 14 | 6 |
| guidelines/styleguide-browser-view.md | 5 | 2 |
| guidelines/testing.md | 2 | 2 |
| src/browser/program-panel.css | 46 | 2 |
| src/browser/view/chronicle-entries.ts | 1 | 1 |
| src/browser/view/rule-list.tsx | 2 | 2 |
| tests/balance/cli.test.mjs | 50 | 0 |
| tests/invariants/test_program_closed_lists.py | 1 | 1 |
| tests/sim/condition-tree.test.mjs | 42 | 0 |
| tests/sim/previous-programs.test.mjs | 43 | 19 |
| tests/sim/program.test.mjs | 1 | 1 |
| tests/sim/saved-game.test.mjs | 31 | 11 |
| tests/view/chronicle-entries.test.mjs | 1 | 1 |
| tests/view/condition-lines.test.mjs | 7 | 1 |
| tests/view/condition-window.test.mjs | 1 | 0 |

## Each finding

### Important 1 — D-288 and the stop of the indent: fixed

D-288 written by following `.the-way/elements/decisions/skill/SKILL.md` as a file (with
`way_of_working.md`, `read.md`, `decide_entry.md`, `template.md`, `rules.md`, `examples.md` and
WAY-03). Changes:

- Third paragraph gains a third sentence (the cycle's words): „From the fifth list on, the whole
  condition counting as the first, the indent grows no more: such a list stands at the indent of
  the list it is in, in the window with „poziom {n}” at its top.” The sentence is an exception to
  „a list within a list standing indented” (paragraph 2) and „a bracket indented” (paragraph 3), whose
  words stay, so every test that quotes them still quotes the binding text.
- *Verification*, clause `tests:` gains „the indent of a list in a list growing to the fourth list and
  no further, in the window, with „poziom {n}” at the top of a deeper list, and in the row of a rule”.
- *Verification*, `violates:` narrowed, word for word: „a bracket of the field „Warunek” of the second,
  third or fourth list drawn with no indent” (was „a bracket of the field „Warunek” drawn with no
  indent”). The handoff says to leave the pairs „until a test holds …” to the return step; I did not
  remove the pair, only narrowed the one example that stated the wrong rule, as the finding asks.
- *Rationale* gains (the cycle's words): „The indent stops growing at the fourth list, since at a page
  area 360 px wide a fifth list set in once more left the switch of the window wider than its frame
  and the text of a row too narrow for „Temperatura poniżej” on one line (D-396); this was measured in
  the game by the product's own agents, and the record of the measurement is not open to a reader of
  the repository. Accepted with it: past the fourth list the depth shows only by „poziom {n}” in the
  window and by „(” in the row.”
- Binding words of D-288: 545 → 584 (limit 600); paragraph 3 has three sentences.
- Tests: `tests/view/condition-window.test.mjs` (test of the stop in the window) gains the line
  `decision: D-288 "From the fifth list on, … at its top."`; `tests/view/condition-lines.test.mjs`
  (test „in the row the indent stops growing …”) gains the line quoting the new sentence and a
  stronger assertion: the columns of the lines of a condition eight lists deep are
  `[1, 2, 3, 4, 4, 4, 4, 4, 4]`. Seen failing: with `INDENTED_LISTS = 5` in `rule-list.tsx`,
  `npm test -- tests/view/condition-lines.test.mjs` exit 1 („expected [1,2,3,4,4,4,4,4,4], got
  [1,2,3,4,5,5,5,5,5]”); before that edit the old assertions passed under the same mutation, so the
  stop at the fourth list was not held in the row. Restored, exit 0.

### Minor 1 — undiscovered kind with a target: fixed

New test in `tests/sim/condition-tree.test.mjs`, „a kind with a target that is not held is named by
its kind, whether its target is held or not”: a repertoire holding only „Zawsze” and the stick names
„Zapas poniżej” of the stick and of the berry, „Mam co najmniej” of the stick and of the berry, and
„Tu leży mniej niż” of the berry by the kind's label. Seen failing under the review's mutant
(`if (true)` at `src/browser/sim/understanding.ts:226`): exit 1, „„Zapas poniżej” of an item held”;
restored, exit 0.

### Minor 2 — `balance/describe.mjs`: fixed

`conditionText` words a list as its parts joined by the word of the list's connective from the data
(`CONNECTIVES`, „i” / „lub”), a bracket in parentheses; a connective the data lack throws a sentence
that names it. New test in `tests/balance/cli.test.mjs`, „a condition of several is described in one
string, …” (a rule and a group of several conditions with a bracket, and a connective `xor` refused).
Seen failing on the old module: exit 1, „describe: the data holds no condition undefined”; with the
fix exit 0. Read `guidelines/coding-balance-instrument.md` whole before the change.

### Minor 3 — stale measurement: fixed

`src/browser/view/rule-list.tsx` comment now says 140 px for the fourth list and 112 px for a fifth.
Measured in the running game at 360 px (walk below): the text of the lines of 1–4 columns keeps 224,
196, 168, 140 px; „Temperatura poniżej” is 120 px wide, „Przeciwnik ma poniżej” 133 px, „Zostało
mniej niż — ognisko” 164 px, so the rest of the comment still holds.

### Minor 4 — docstring count: fixed

`tests/invariants/test_program_closed_lists.py:35` „ten” → „eleven”.

### Minor 5 — `decision:` line: fixed

`tests/sim/program.test.mjs:306` now quotes D-23 „Rule groups stand one level deep” only. The test
holds that clause: one of its corruptions (`p.groups[0].groups = []`) is a group holding groups,
which it sees refused. It holds nothing of „the player has no way to carry out a character's action by
hand”, so that part is gone.

### Minor 6 — comments: fixed

`src/browser/view/chronicle-entries.ts:77` „A rule in one string, as the chronicle gives it (D-288):
„{condition} → {action}”.”; `tests/view/chronicle-entries.test.mjs:5` „a sentence is the rule in one
string, …”.

### Minor 7 — a bracket holding the whole condition cannot be taken off: contested

What the player sees: after „W nawias” of a lone row or of the whole condition, the condition is one
bracket; its „Usuń nawias” stands off, since deleting it would leave the condition empty, and no
control takes the parentheses off. Fixing it needs an edit the task, the plan and D-288 do not give:
To do 2 and question 14 settle the edits (take into a bracket, move a row, delete a row or a bracket)
and weigh „only add and delete” and „move between brackets”; a way to take the parentheses off and
keep the rows was never weighed. Either way of making it changes what a control does or adds one:

- a) „Usuń nawias” of a bracket that holds the whole condition takes off only the parentheses and
  keeps its rows (the only case where deleting is impossible today) — one button with two effects,
  destructive in style where it destroys nothing; D-288 („deletes a row or a bracket”), the styleguide
  rule of the window („„Usuń nawias” nawiasu, który trzyma cały warunek” off) and the tests change.
- b) a new control „Zdejmij nawias” on such a bracket — a new name and target of 48 px in the window,
  D-288, D-44 (list of buttons) and the styleguide change.
- c) leave it: the rule acts the same; the player who pressed „W nawias” by mistake deletes the rows
  and picks them again.

I recommend a), which costs least and leaves the meaning of „Usuń nawias” intact wherever deleting is
possible; its weak point is that one button then does two things. This goes to the request's list as a
question for the human; nothing of it is in the code.

### Minor 8 — `text-label` for the connectives and „→”: fixed

D-40 written through `.the-way/elements/decisions/skill/SKILL.md` as a file. Its first paragraph
gives `text-label` „the name of a field or section, a date, or a word joining conditions, or a
condition to an action, „i”, „lub” or „→””. D-40 stood at 599 of 600 binding words, so the same
paragraph is shortened without a change of meaning (old → new, word for word):

- „In the browser view the background `page` means” → „The background `page` means” (the question of
  the heading names the browser view)
- „`panel` a block set apart, and `highlight` that this row or track is marked or that this control is
  under the pointer” → „`panel` a block set apart, `highlight` that this row or track is marked or this
  control under the pointer”
- „`rule-running` that this program rule's action is being carried out” → „`rule-running` that this
  program rule's action runs now”
- „`selected` that this is the one chosen in its group” → „`selected` that this is chosen in its group”
- „Of the roles of the kind text,” → „Of the text roles,”

Binding words stay at 599. No test quotes the first paragraph of D-40 (searched every `decision:
D-40` line). *Rationale* gains (the cycle's words): „The words that join conditions, and a condition
to its action, take the grey of labels, so that in the row of a program rule the word, the condition in
`text` and the action in `text-strong` stand in three steps of lightness and the conditions and the
action are read first; accepted with it: `text-label` stands at words that are no name of a field and
no date.” The table Roles of `guidelines/styleguide-browser-view.md` follows: „Nazwa pola albo sekcji,
data albo słowo, które łączy warunki albo warunek z czynnością: „i”, „lub” i „→”.”

The line of a bracket I did not name in D-40: it stands at the column of the connectives' words and
takes their colour, which D-279 and the styleguide rule "A line at a text takes the colour of that
text" already give; the stylesheet's comment says so. The number of a rule, its time and its count in
`text-label` were there before this change and are not part of the finding; left as they are (see
Defects left uncorrected).

### Minor 9 — the pick deep in brackets on a phone: fixed

In the phone layout `.condition-open` of a row in brackets goes back by the column of the words and by
each bracket it stands in (one, two or three — a list past the fourth stands at the indent of the one
it is in), to the left edge of the field, and takes the window's background `panel` with text in
`text`, which covers the brackets' lines where it lies (`src/browser/program-panel.css`, the phone
block). The styleguide's window rule and the comment of the phone block say so. Walked in the running
game (below): at every depth the open part spans the field (22–338 px) and the cells of the pick are
151 px, as at the top; nothing crosses a frame and no control is under 48 px. No automated test: the
window's phone rules are the browser check's (styleguide, rule of the window, last paragraph; D-88),
and the stylesheet test helper reads no `@media` rule.

### Minors 10–15 (kept from the slice-7 review): fixed

- 10: `joinedProgram` of `tests/sim/saved-game.test.mjs` takes the group to bracket (2 unless named);
  the copy and its base, which hold group 1 alone, get the bracket in group 1, so they hold a joined
  group and a bracket; the load test asserts that as a precondition.
- 11: `tests/sim/previous-programs.test.mjs` appends the programs read from the version-20 document
  with `appendPrograms` and asserts they keep exactly `EXPLORE` and `LAS`; the comment about version 20
  stands over that, and the one about version 21 over the version-21 assertion.
- 12: the comment now names `CONDITION_DEPTH_BOUND` of `src/browser/sim/programs.ts` instead of „the
  change's task”.
- 13: the reader's sweep runs over the version-21 document too, with a precondition that it reaches
  `…groups.1.condition.connective` and `…condition.parts.1.parts.1.item`; the load's sweep asserts it
  reaches four places inside lists of the programs, the copy and its base.
- 14: rows of `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` in
  `guidelines/testing.md` name the `CRAFTED` entries of the lists, the depth case and the sweeps.
- 15: the version-21 document's Understanding holds `itemAtLeast`, last, as the event of D-121
  brings it; precondition asserted; the document loads.

## Foundation entries written (marked for the request)

- **D-288 — the cycle's.** EN: from the fifth list on, the whole condition counting as the first, a
  list in a list is set in no further than the list it is in, and in the window it shows its depth as
  „poziom {n}”. PL: od piątej listy, licząc cały warunek jako pierwszą, lista w liście nie jest już
  wcięta dalej niż lista, w której stoi, a w oknie pokazuje głębokość napisem „poziom {n}”. Words the
  request shows: the new binding sentence, the added part of `tests:`, the narrowed `violates:` and the
  added *Rationale*, all quoted under Important 1 above.
- **D-40 — the cycle's.** EN: `text-label` also means the words that join conditions, or a condition
  to an action — „i”, „lub” and „→”; the rest of the first paragraph is shortened with its meaning
  kept. PL: `text-label` znaczy też słowa, które łączą warunki albo warunek z czynnością — „i”, „lub” i
  „→”; reszta pierwszego akapitu jest skrócona bez zmiany znaczenia. Words the request shows: the new
  clause, the five shortenings and the added *Rationale*, quoted under Minor 8.
- No pair of examples was added to either entry; *Rejected* of both left as it stood.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/condition-lines.test.mjs` (after the new assertion) | 0 |
| same, with `INDENTED_LISTS = 5` in `rule-list.tsx` (restored after) | 1 |
| `npm test -- tests/sim/condition-tree.test.mjs` | 0 |
| same, with `if (true)` at `understanding.ts:226` (restored after) | 1 |
| `npm test -- tests/balance/cli.test.mjs` | 0 |
| same, with the old `balance/describe.mjs` (restored after) | 1 |
| `npm test -- tests/sim/previous-programs.test.mjs`, `tests/sim/saved-game.test.mjs` (before commit) | 0, 0 |
| `npx prettier --write` on the changed TS/JS/CSS files | 0, all unchanged |
| `python -B .the-way/elements/common/foundation_check.py` (after the commits) | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (after the commits) | 0, 0 error, 0 warn |
| after the commits, each with `npm test -- <file>`: `tests/view/condition-window.test.mjs`, `tests/view/condition-lines.test.mjs`, `tests/view/chronicle-entries.test.mjs`, `tests/sim/program.test.mjs`, `tests/sim/condition-tree.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/previous-programs.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/overlay.test.mjs`, `tests/view/rule-window.test.mjs`, `tests/view/program-panel.test.mjs`, `tests/invariants/test_program_closed_lists.py`, `tests/quality/test_function_and_file_size.py` (16:38–16:40) | 0 each |
| `npm test -- tests/quality/test_quality_invariants.py` (16:40, 22 s) | 0 |
| `ruff check` and `ruff format --check` on `tests/invariants/test_program_closed_lists.py` | 0, 0 |

Not run: the full `npm test` and the full `progression` measurement — the handoff forbids both, and
the full suite is the cycle's run; `tests/sim/reference-programs.mjs` is unchanged, so no
measurement is due. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: To do 7 with D-396 — the editor fits 360 px with no text over a
frame and every control at 48 × 48 px, now that the open part of a deep row is wider and lies over the
brackets' lines. Check: the walk below, the skill's phone measure on the open window of a rule six
lists deep, and for each depth whether a bracket's line under the open part shows through. Result:
`scrollsToTheSide` false, no content wider than its box, nothing outside the window, no control under
48 px; at each of the six depths the point of each bracket's line inside the open part hits the open
part, not the line.

## Walk in the running game

The handoff asks a finding about what a screen draws to be walked (it overrides `walkthrough.md`'s
"the fix does not repeat it"). `npm run local`, https://127.0.0.1:62307, Chromium of Playwright CLI
0.1.22 with `.playwright/cli.phone.config.json` (360 × 740, touch), Windows 11. Account
`agent-fix@example.test`; state composed by `reports/author-fix-compose-deep.mjs` (a rule whose
condition is six lists deep, plus one of a single condition), sent by `PUT /api/saved-game` (200), the
page reloaded, Programy, the deep rule's row tapped.

| Case | By what | Verdict |
|---|---|---|
| The open part of a row at the top and in lists 2–6 spans the whole field, its pick cells as wide as at the top (Minor 9) | tap on the row at each path, then the bounding boxes (`reports/author-fix-open-measure.js`, result `reports/author-fix-walk-open.json`) | pass: field 22–338, open part 22–338, cells 151 px at every depth |
| The brackets' lines do not show through the open part | `elementFromPoint` at each bracket's line inside the open part, same script | pass: „covered” at each depth |
| D-396 with a deep row open | the skill's phone measure (`reports/author-fix-walk-phone-measure.json`) | pass: no side scroll, no text over a frame, nothing outside, no control under 48 px |
| The row's text widths per column count at 360 px, against the comment of Minor 3 | text box widths of the deep rule's lines and the widths of every condition name in the row's font (`reports/author-fix-row-measure.js`, `reports/author-fix-walk-row-widths.json`) | pass: 224, 196, 168, 140 px; fifth would keep 112 < 120 of „Temperatura poniżej” |
| The window's depth sign and the row's columns stop at the fourth list (Important 1, behaviour unchanged) | the same window and row: rows of lists 4–6 start at one x (176 px), the row's lines of lists 4–6 have 4 columns | pass |
| side observation | console of the page saved to `.runs/checks/author-fix-console.txt` | no line `uncaught` or `saved-game-load`; nothing else noticed |

What I did not check: the computer layout (the CSS change stands in the phone block only, and the
window's phone rules are not drawn there); Firefox, Edge and a real phone (D-396 leaves them to a
person); the screen of a map run (the same editor and stylesheet as Programy).

Screenshot for the request (the open pick of a row four lists deep at 360 px, bracket lines covered):
`![Telefon 360 px: wybór warunku pod wierszem w czwartej liście zajmuje całą szerokość pola](https://github.com/mariusznazar/screenshots/blob/3fdb2b01ecd289b0b64c0bf34007f83c4eda54b4/loop2/warunki-i-laczniki-regul/fix-telefon-wybor-w-czwartej-liscie.png?raw=true)`
— branch `loop2/warunki-i-laczniki-regul`, commit 3fdb2b01. It shows no address or account.

## Choices, with the way rejected

- D-288: the stop written as a new exception sentence rather than a rewording of „a list within a list
  standing indented” and „a bracket indented” — rejected because the rewording would break the quotes
  of about fifteen `decision:` lines in five test files; cost if wrong: the two older phrases read
  unqualified on their own, which the new sentence qualifies.
- Minor 8: D-40 widened rather than a new role or a new decision narrowing D-40 — a new decision is a
  whole entry for one clause, and D-288 has 16 words left; cost: five wordings of D-40's first
  paragraph shortened to fit 600 words, for the human to accept.
- Minor 9: the open part covers the brackets' lines with the window's background rather than leaving
  the pick at the width of its list with one column of cells (D-290 and D-288 require two columns);
  cost: the lines of the brackets break where the open part lies.
- Minor 10: `joinedProgram` given a parameter rather than joining group 1 everywhere, so the
  programs and loops of the document stay as they were.
- Minor 13: the reader's sweep takes the existing version-21 document of the test rather than a list
  added to `DOCUMENT`, which other tests read with exactly two programs.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md` whole, and
  `guidelines/coding-balance-instrument.md` whole — the repository's instructions for the files changed.
- `.claude/skills/loop2-play/SKILL.md` whole, `.the-way/task-cycle/change/walkthrough.md`,
  `ui_check.md` — the handoff's walk.
- D-40 whole, D-23 (its binding sentences and *Verification*), D-288 whole but the end of its
  *Rejected* — for Minors 8, 5 and Important 1.
- The task document whole — for To do 2, 6, 7 and question 14 (Minors 7, 9).
- The mockup's `notatka.md` (by search) and `po/telefon-przejscie-okno.png` — what the mockup gives
  the pick on a phone (Minor 9).
- `src/browser/view/condition-field.tsx`, `src/browser/view/condition-edits.ts`,
  `src/browser/view/rule-sentence.ts` whole; parts of `rule-list.tsx`, `program-panel.css`,
  `understanding.ts`, `saved-game.ts`, the tests changed.
- The user's rule files for scripts and for git, before the scripts and the commits.

## Working copies

- `.runs/author-fix/` in the worktree held my scripts of edits, the word count, the logs of the tests
  and the composer of the state: removed. What the report needs is kept in
  `.runs/task-cycles/warunki-i-laczniki-regul/reports/` as `author-fix-compose-deep.mjs`,
  `author-fix-open-measure.js`, `author-fix-row-measure.js`, `author-fix-walk-open.json`,
  `author-fix-walk-row-widths.json`, `author-fix-walk-phone-measure.json`.
- `.playwright-cli/` (state, scripts, the screenshot, the tool's own files) and `.runs/screenshots/`
  (the clone of the screenshots repository): removed.
- Kept by the skill's rule until the end of the cycle: `.runs/checks/author-fix-console.txt`; the
  database of the start under `.runs/local-start/` stays until the next start, as the skill gives.
- `dist/` rebuilt by `npm run build` and the tests — the product's own output. The local start was
  stopped (`npm run local:stop`: 1 stopped) and the browser closed.

## Other places that state what changed

- „148 px” / „120 px” (Minor 3): searched with `rg -U` over the files git lists; only the comment of
  `rule-list.tsx`, changed.
- The meaning of `text-label` (Minor 8): searched „Nazwa pola albo sekcji” and „name of a field or
  section”; found the table Roles (changed) and D-40 (changed). The styleguide's rule "Program
  editor" already says „słowa łączników, „→” i numer w `text-label`” — consistent now for the words.
- The shortened wordings of D-40 (`is being carried out`, `the one chosen in its group`): other places
  (D-308, D-44's neighbours, `game.ts`, `program-panel.css`, `tokens.css`) state the same meanings in
  their own words; none states the old D-40 wording as D-40's, none changed.
- The width of the open part on a phone (Minor 9): searched „width of its list” and „szerokość …
  listy”; found the comment of the phone block of `program-panel.css` (changed) and the styleguide's
  window rule, which said only „stoi wcięte” (gained the phone sentence).
- The stop of the indent (Important 1): searched „indent”/„wcię” in `foundations/`; only D-288; the
  styleguide's two rules already carry the stop.
- „one sentence” for the row (Minor 6): searched „as one sentence” / „jednym zdaniem”; the remaining
  hits are about forms and lists of accounts, not the rule's row.
- Count of condition kinds (Minor 4): the docstring of `group_programs` already said „eleven”.
- The trust-boundary cases (Minor 14): the two rows of `guidelines/testing.md`, changed; no other
  place lists them.

## Defects left uncorrected

- `guidelines/styleguide-browser-view.md`, rule "Program editor": the number of a rule, its time and
  its count stand in `text-label`, which D-40 gives „the name of a field or section, a date, or a word
  joining …” — a number and a count are none of these. This was so at the base of the change; not
  part of Minor 8.
- `foundations/decisions.md` D-288 still carries its pairs „until a test holds …”, now partly held by
  tests — the return step's, as the handoff gives.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–250 (Roles, the general rules up to "States of
  shared controls") and 1463–1742 (Program editor, the window) whole; not read: 251–1462 and
  1743–2584 (other screens, hints, scene, body row, Siedziba, chronicle, end window, accounts,
  examples) — no file of those screens changed.
- `guidelines/testing.md`: read whole; the long table rows 176–193 read in full only for 176 and 177.
- The plan (`plan.md`) not read; the task read whole.
- The examples of decisions: WAY-03 read; `.the-way/elements/decisions/examples.md` names only it.
- Decisions of the index selection by `decision_index.py` (way_of_working step 2) not run: I read
  whole the entries I changed and searched the foundation for the indent and for `text-label`.

## Searches not found or unclear

- The handoff says to leave the pairs „until a test holds …” to the return step, while Important 1
  asks the `violates:` example of D-288 narrowed; I narrowed that one example and removed no pair.
- `.the-way/task-cycle/change/fix.md` and `walkthrough.md` say the fix walks nothing, while the
  handoff asks a walk for findings about what a screen draws; I followed the handoff.
- No test exercises the phone layout's stylesheet: the helper `declared` of
  `tests/view/condition-window.test.mjs` reads no `@media` rule, so Minor 9 is held by the walk alone.
