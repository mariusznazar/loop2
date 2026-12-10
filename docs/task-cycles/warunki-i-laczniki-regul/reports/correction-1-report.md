# Report of correction 1 — warunki-i-laczniki-regul

**Status:** done with concerns; the fix of the review of the correction returned with nothing
changed (section "Fix of the review of the correction")

The concerns: remark 4a stays unfixed by the orchestrator's answer and goes to the human in the
request (D-482); the fix of the reading's finding takes the clause of D-40, not the colour D-279
points to, and changes D-40's words, the cycle's (section "Fix of the reading's finding").

Remark 3 is corrected. Remark 4 first came back as three questions (the section "Questions" at the
end, kept as asked); the orchestrator answered them: 1 — change nothing, the request puts it before
the human; 2 — one sentence in the skill `loop2-play`, done; 3 — keep the remark's scope. Then the
fix of the blocking finding of the reading of the neighbouring decisions, and the return step of
this correction.

Worktree `the task's worktree`, branch
`task/warunki-i-laczniki-regul`, base of the correction 1c39bdd2. Not pushed.

## Commits

- ce49f5fc fix: take off only the parentheses with „Usuń nawias” of a bracket that holds the whole
  condition, and say so in D-288 and the window rule of the styleguide (remark 3)
- 8c48b926 docs: say in the skill loop2-play why the phone measurement lists the world area of the
  screen of a map run (remark 4b, answer 2)
- 5e46c0a2 fix: give the lines of a bracket of a condition their role text-label in D-40, and cite
  D-40 for them in the styleguide and the stylesheet (the reading's finding, Important 1)
- 3754a801 docs: say in D-40 whose observation the colour of the lines of a bracket rests on (return
  step)

## Files changed (1c39bdd2..3754a801)

| File | + | − |
|---|---|---|
| .agents/skills/loop2-play/SKILL.md | 4 | 1 |
| .claude/skills/loop2-play/SKILL.md | 4 | 1 |
| foundations/decisions.md | 15 | 7 |
| guidelines/styleguide-browser-view.md | 17 | 11 |
| src/browser/program-panel.css | 2 | 2 |
| src/browser/view/condition-edits.ts | 26 | 2 |
| src/browser/view/condition-field.tsx | 39 | 5 |
| tests/view/condition-edits.test.mjs | 47 | 4 |
| tests/view/condition-window.test.mjs | 59 | 6 |

## Each remark, as made, and how it was met

### Remark 3

As made: „A bracket that holds the whole condition cannot be taken off — fix it in this request as
(a): „Usuń nawias” takes off only the parentheses in this one case. A mis-click must be undoable
without deleting and picking the rows again.”

Met, as way (a):

- `src/browser/view/condition-edits.ts`: new `holdsWholeCondition(condition, path)` — the part at
  `path` is a bracket and every list above it holds it alone, so a deletion would leave nothing.
  `withoutConditionBracket` gives, for such a bracket, the condition with the list that holds it
  alone replaced by the bracket itself: the rows stay, under the bracket's own connective, one pair
  of parentheses goes, and a list at the top left with one row gives that row, as every edit does.
  Every other bracket is deleted with what it holds, as before.
- `src/browser/view/condition-field.tsx`: „Usuń nawias” is never off now (its enablement reads the
  same edit). Where only the parentheses go, the open row stays open on the field it stood on, at
  its new address (`pathAfterUnwrap`), and the focus goes to the first row the bracket held; a
  deletion keeps its old focus and open-row rules. The button stays destructive (D-44).
- Undoing a mis-click: „W nawias” of the one row (`all(any(row))`) followed by „Usuń nawias” gives
  the row back; „W nawias” of a whole list `all(S, B)` (giving `any(all(S, B))`) followed by
  „Usuń nawias” gives `all(S, B)` back — both checked by tests and in the browser.

The second sentence of the remark is met only as far as the way (a) reaches; see "Defects left
uncorrected", first item.

### Remark 4

As made: „Out of scope: the tutorial hint covering the header of the first group, and the text of
the world area wider than its box at 360 px — fix both in this request, not as a task. Both are
small and something on screen is broken; show each before and after on a screenshot.”

First returned as questions (below), with the "before" screenshots as material. Answered by the
orchestrator: 4a — nothing changes, the request puts the finding and its screenshot before the human,
since a hint that moves nothing and covers what lies under it is D-482's binding sentence; 4b — no
change of the product, one sentence in the skill `loop2-play`. Done for 4b: in "Check the phone
layout", after „A line of the lists is a sign, not a verdict …”, both copies
(`.claude/skills/loop2-play/SKILL.md`, `.agents/skills/loop2-play/SKILL.md`, which a test holds
byte-identical): „On the screen of a map run at a page area 360 px wide the list holds
`div.world-area "Czeka — …" content 330 > box 318`, named by the text of its first row: the 330 px
are the place of the scene's picture, 342 px wide, which reaches into the side padding of the world
area, while each text of the area ends inside it.” — only what the probe showed.

**4a, the hint over the header of the first group.** Seen in the running game at 1c39bdd2, computer
layout 1280 × 720: on the screen of a map run, hint 5 („Postać bierze pierwszą od góry regułę…”)
lies over „sprawdzane od góry” and the first lines of the header of group 1, and the last line of
the header, „lub Temperatura poniżej 36,5 °C”, shows under the frame's lower edge, cut off from the
group's name. That the frame lies there is what the foundation settles: D-482, „A hint lies in a
frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies
under it until its moment passes or the player closes it.”; the styleguide rule "Hints of the
tutorial" puts hints 4, 7, 8 and 5 in one stack „w kolumnie programu, tuż pod nagłówkiem kopii …
przed „sprawdzane od góry”, na liście reguł”, and its Verification holds „the place of the frames
taking no height”. Any way to keep the header uncovered moves the frame onto something else or lets
it push the list, and the second goes against a binding sentence of D-482. Which way the remark does
not say, so this is question 1. Whether the header was covered the same way before this task's
change (when a group's condition stood on one line) I did not measure: unknown.

**4b, the text of the world area at 360 px.** Measured in the running game at 1c39bdd2, phone
layout 360 × 740 with touch, a new character on Skraj lasu with the hints closed: the skill's
measurement lists `div.world-area "Czeka — żadna reguła nie pasuje…" content 330 > box 318`, as the
walks of Slices 9 to 14 did. The line names the area by its text, but no text crosses: the probe
`reports/correction-1-world-area-probe.js` gives the area 21..339 px (client 318, scroll 330) and
the elements that reach past its right edge — the place of the scene, 9..351 px (342 px wide), and
the rows „Teraz” and „Potem”, 17..343 px; the texts of those rows end at 217 and 307 px
(`reports/correction-1-world-area-rows.json`). 351 − 21 = 330, so the scroll width is the place of
the scene. Both reach into the side padding of the area on purpose: `src/browser/run-screen.css`,
the phone block of `.scene-place` („it takes the side padding of the world area … holds the whole
picture of 336 px”, D-349, D-396), and the rule of `.now-row, .next-row` („The padding gives the
background room round the text, and the equal negative margin keeps the text where the rows without
a rule have it”). The screenshot at 360 px shows every text of the area inside its frame. So the
premise of the remark does not hold on screen; what to do is question 2.

## Screenshots

Repository `mariusznazar/screenshots`, branch `loop2/warunki-i-laczniki-regul`, commit 8631a213.
Each shows the game alone: no address, no account, the made-up character „Agent”.

- Remark 3, after: `![Okno reguły 1.2 po „W nawias” jedynego wiersza: „Usuń nawias” nawiasu, który trzyma cały warunek, jest włączony](https://github.com/mariusznazar/screenshots/blob/8631a2138ebd471bc7f14d991bd9196ab9c3f3ac/loop2/warunki-i-laczniki-regul/k1-po-usun-nawias-wlaczony.png?raw=true)`
- Remark 3, after: `![Po „Usuń nawias” warunek to znów sam wiersz „Zawsze”, otwarty na wyborze warunku](https://github.com/mariusznazar/screenshots/blob/8631a2138ebd471bc7f14d991bd9196ab9c3f3ac/loop2/warunki-i-laczniki-regul/k1-po-nawiasy-zdjete.png?raw=true)`
- Remark 4a, before (material for question 1): `![Ekran przejścia 1280 px: podpowiedź 5 leży na nagłówku grupy 1, spod ramki wystaje „lub Temperatura poniżej 36,5 °C”](https://github.com/mariusznazar/screenshots/blob/8631a2138ebd471bc7f14d991bd9196ab9c3f3ac/loop2/warunki-i-laczniki-regul/k1-przed-podpowiedz-na-naglowku-grupy.png?raw=true)`
- Remark 4b, before (material for question 2): `![Ekran przejścia 360 px: każdy tekst obszaru świata mieści się w ramce](https://github.com/mariusznazar/screenshots/blob/8631a2138ebd471bc7f14d991bd9196ab9c3f3ac/loop2/warunki-i-laczniki-regul/k1-przed-obszar-swiata-360.png?raw=true)`

No "before" of remark 3 was taken: before, the button stood greyed, which the request's own words
already say. No "after" of remark 4: nothing of the product changed for it.

The reading's finding (commit a1139856 of the same branch), computer layout, Programy, the window of
a rule six lists deep with a row in a bracket open:

- The trial with the lines in `text` (why the clause was taken): `![Próba: linie nawiasów w kolorze warunków, `text`, wyglądają jak linia otwartego wiersza w `selected`](https://github.com/mariusznazar/screenshots/blob/a11398564ae7cf992577cdd58faa674399d0b9bb/loop2/warunki-i-laczniki-regul/k1-proba-linie-nawiasu-w-text.png?raw=true)`
- After: `![Po: linie nawiasów w `text-label`, jasna linia tylko przy otwartym wierszu](https://github.com/mariusznazar/screenshots/blob/a11398564ae7cf992577cdd58faa674399d0b9bb/loop2/warunki-i-laczniki-regul/k1-po-linie-nawiasu-w-text-label.png?raw=true)`

## Foundation entries written (marked for the request)

D-288 written by following `.the-way/elements/decisions/skill/SKILL.md` as a file, with `read.md`,
`decide_entry.md`, `template.md`, `elements/common/rules.md`, `elements/common/way_of_working.md`
and WAY-03, as `.the-way/task-cycle/skill/foundation_step.md` gives.

- **D-288 — the cycle's.** EN: „Usuń nawias” of a bracket that holds the whole condition takes off
  only its parentheses and keeps its rows; every other bracket it deletes with what it holds. PL:
  „Usuń nawias” nawiasu, który trzyma cały warunek, zdejmuje same nawiasy i zostawia jego wiersze;
  każdy inny nawias usuwa razem z tym, co trzyma.
  Words the request shows:
  - Binding, second paragraph, a third sentence: „„Usuń nawias” of a bracket holding the whole
    condition takes off only its parentheses.” Binding words 584 → 598 (limit 600, WAY-05); the
    paragraph has three sentences.
  - *Verification*, clause `tests:`, added after „the only row of a condition of one row kept;”:
    „„Usuń nawias” of a bracket holding the whole condition taking off its parentheses alone, its
    rows and their connective kept, the open row staying open;”
  - *Rationale*, added at the end: „A bracket that holds the whole condition cannot be deleted, since
    nothing would be left, so its „Usuń nawias” takes off its parentheses and keeps its rows: „W
    nawias” pressed by mistake is undone without deleting the rows and picking them again. Accepted
    with it: one destructive button does two things, and where it takes off parentheses it keeps the
    look of a deletion.”
  - *Rejected*, added at the end, the two ways the human weighed in the request's question 3 (the
    remark chose (a) among (a), (b) and (c)): „for a bracket that holds the whole condition, a button
    of its own, „Zdejmij nawias” — one control more in the window; „Usuń nawias” left off there — a
    bracket put in by mistake goes only with its rows, picked again after.”
  - No pair of examples added.
- The search of the foundation for „Usuń nawias”, „parentheses”/„nawias”, „whole condition”/„cały
  warunek” and the deletion that leaves a condition empty found D-44 (that „Usuń nawias” is a
  destructive button — still true, unchanged) and D-288 alone; D-303 (a deletion asks nothing) still
  holds. Nothing derives from or narrows D-288's changed sentence otherwise.

- **D-40 — the cycle's** (commits 5e46c0a2 and 3754a801), written through
  `.the-way/elements/decisions/skill/SKILL.md` as above. EN: `text-label` also stands as the lines of
  a bracket of a condition — at its left, and closing a list deeper than the indent grows — though
  they are no text. PL: `text-label` stoi też jako linie nawiasu warunku — po jego lewej i
  zamykające listę głębszą, niż rośnie wcięcie — choć nie są tekstem.
  Words the request shows:
  - Binding, first paragraph: „`text-label` the name of a field or section, a date, or a word
    joining conditions, or a condition to an action, „i”, „lub” or „→”, and the lines of a bracket of
    a condition”. To stay within 600 binding words (599 now), three wordings of the same paragraph
    are shortened with their meaning kept, old → new: „`rule-running` that this program rule's
    action runs now” → „`rule-running` that this rule's action runs now”; „`condition-unmet` that
    the condition of this program rule or rule group does not hold” → „`condition-unmet` that this
    program rule's or rule group's condition does not hold”; „Each of the five stands as text on
    `page`, `panel`, `highlight`, `rule-winning`, `rule-running` and `hint`, and `text` is the text
    each of these backgrounds is written with.” → „Each of the five stands as text on the backgrounds
    `page`, `panel`, `highlight`, `rule-winning`, `rule-running` and `hint`, each written with
    `text`.” No `decision: D-40` line quotes the first paragraph.
  - *Verification*, a pair added (no test holds the colour; the finding's Minor 1, not fixed, asks
    no more): complies „the line at the left of a bracket of a condition in `text-label`, beside the
    words of its connectives”; violates „the line of a bracket of a condition in `text` or
    `selected`, the colour of the line of the row open in it”.
  - *Rationale*, added after the sentence on the words that join conditions: „The lines of a bracket
    of a condition, at its left and closing a list deeper than the indent grows, draw the shape of
    the condition rather than set a text apart, so they take the grey of the words of its connectives
    beside them and not the colour of its conditions: `text` has the value of `selected`, and, as the
    product's own agents saw in the game, a bracket's line in `text` stood like the line in
    `selected` of the row open in the bracket, and the lines closing a deep list read as frames of a
    thing chosen. Accepted with it: a role of the kind text stands at lines, so a change of the value
    of `text-label` moves them.”
  - *Rejected* unchanged: the cycle's entry takes `unknown` for ways the human did not name, and the
    existing *Rejected* already holds the ways D-40 weighed.
  - D-279 is not changed: the *Rationale* above says why a bracket's line is no line drawn at a text
    to set it apart, so the two decisions do not collide.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/condition-edits.test.mjs` (new code) | 0 (22 pass) |
| `npm test -- tests/view/condition-window.test.mjs` (new code) | 0 (21 pass) |
| same two, with `condition-edits.ts` and `condition-field.tsx` of 1c39bdd2 put back (restored after) | 1 and 1 — the new test of the edits fails („the edit changes something”), and in the window the new test and the two changed expectations of „Usuń nawias” off fail |
| `npx prettier --write` on the four changed TS/JS files | 0 (the edits test reformatted, the others unchanged) |
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 0, 0 errors |
| `npm test -- tests/quality/test_function_and_file_size.py` (17:30) | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (17:30, under 30 s) | 0 |
| `npm run build` before the walk | 0 |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py`, with only `.claude/skills/loop2-play/SKILL.md` changed | 1 (the copies differ) |
| same, after the copy to `.agents/skills/loop2-play/SKILL.md` | 0 (8 tests) |
| `python -B .the-way/instruction-files/check_instructions.py` (after the skill's sentence) | 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` after 5e46c0a2, and after 3754a801 | 0, 0 errors each |
| after 5e46c0a2: `npm test -- tests/view/condition-window.test.mjs`, `tests/view/condition-lines.test.mjs`, `tests/invariants/test_browser_view_token_values.py` | 0 each |
| `npm run build` before each look at the lines (`text` trial, then `text-label`) | 0, 0 |

Not run: the full `npm test` and the full `progression` measurement — the handoff forbids both, and
the full suite is the cycle's run; no reference program, curve or healing changed, so no
measurement is due. The other agent-workflow tests: `tests/agent_workflow/test_loop2_play_skill.py`
is the one that reads the skill's text; `tests/quality/test_source_tool_scope.py` reads only the
skill's scripts, which did not change. `test_quality_invariants.py` was not run again after the
stylesheet commit, which changed two comments only. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: „A mis-click must be undoable without deleting and picking the
rows again.” Check: in the running game (below) „W nawias” of the one row of rule 1.2 and then
„Usuń nawias”, and in tests „W nawias” of a whole list of two rows and then „Usuń nawias”. Result:
both give back the condition as it was. Reading the edits for every other place of „W nawias”
showed what stays unmet: „W nawias” of a row among others, or of a bracket inside a list, makes a
bracket that does not hold the whole condition, and its „Usuń nawias” deletes its rows as before —
so that mis-click is still undone only by deleting and picking again (Defects left uncorrected, first
item). Mental mutations: the rows given the outer list's connective, more than one pair of
parentheses taken off, the open row moved to its old address or opened on its pick, the focus on the
first row of the whole condition rather than of the bracket — each fails a case of the new tests.

## Walk in the running game

`npm run local`, https://127.0.0.1:51144, Chromium of Playwright CLI 0.1.22, Windows 11; accounts
made up at `example.test`; the state of `reports/executor-9-evidence/compose-joined.mjs` (group
„Ogień”, rules 1.1 and 1.2) sent by `PUT /api/saved-game` (200) for the computer layout, and a new
character through the screens for the phone layout.

| Case | Where | Verdict |
|---|---|---|
| Remark 3: window of rule 1.2 „Zawsze”, „W nawias” of its row: one bracket, „Usuń nawias” on, destructive | Programy, 1280 × 720, after `npm run build` of ce49f5fc (`reports/correction-1-walk-unwrap.js`, `-1.json`) | pass |
| Remark 3: „Usuń nawias” of that bracket: no bracket, „Zawsze” alone, still open, the focus on its row, the row of the rule „Zawsze → Eksploruj” | same (`reports/correction-1-walk-unwrap-2.js`, `-2.json`) | pass |
| Remark 4a before: hint 5 over the header of group 1 | screen of a map run, 1280 × 720, 1c39bdd2 | seen, screenshot above |
| Remark 4b before: the measurement and the probe of the world area | screen of a map run, 360 × 740, touch, 1c39bdd2 | the line `div.world-area … 330 > 318` stands; no text crosses (above) |
| Console | both sessions, saved to `.runs/checks/correction-1-console.txt` and `-console-files.txt` | no line `uncaught` or `saved-game-load` |

Side observation: in the first composed session the map run went on while I read the screen and
the mage froze; the end-of-run window covered the screen, so the walk of remark 3 went on Programy,
which holds the same editor.

Not checked: the window of a rule in the phone layout after the change — the button stood there
before, greyed, with the same size and place, and the stylesheet did not change; Firefox, Edge and a
real phone (D-396 leaves them to a person).

## Fix of the reading's finding

Findings file `reports/review-reading-findings.md`, variant "the fix of a review's findings"
(`.the-way/task-cycle/change/fix.md`). Its Minor 1 and its out-of-scope finding are not fixed, as
the orchestrator gives.

**Important 1 — the lines of a bracket take `text-label`, which no entry gives: fixed, by the clause
of D-40.** I took first the way the orchestrator prefers: the three lines in the colour of the
conditions the bracket holds, `text` (`.condition-bracket`, `.rule-line-cell + .rule-line-cell`,
the top and bottom lines of `.condition-deep` in `src/browser/program-panel.css`), built and looked
at in the running game, Programy, 1280 × 720, a rule six lists deep (state of
`reports/author-fix-compose-deep.mjs`, opened by `reports/correction-1-open-deep.js`), with a row in
the first bracket open. It reads badly in the window: `text` and `selected` have one value,
`#d4d4d8` (`src/browser/tokens.css`; read in the page as rgb(212, 212, 216) for both the bracket's
line and the line of the open row's part), so the bracket's line beside the open part looked like a
second line of what is chosen and the open part no longer stood out from the brackets around it, and
the top and bottom lines of the lists past the fourth turned into bright rules across the window that
read as frames of a chosen thing. In the row of a rule the lines in `text` read acceptably, but the
row and the window keep one colour for a bracket's line, as the styleguide asks. So the stylesheet
went back to `text-label` and D-40 takes the clause (section "Foundation entries written"). With it:

- `guidelines/styleguide-browser-view.md`: the table Roles, row `text-label`, adds „stoi też jako
  linie nawiasu warunku, choć nie są tekstem”; the rule "A line at a text takes the colour of that
  text" says the lines of a bracket of a condition are no such line, stand in `text-label` like the
  words of the connectives, and why; "Program editor" and "The window of a rule and of a rule group"
  cite D-40 for the line instead of D-279.
- `src/browser/program-panel.css`: the two comments cite D-40 instead of D-279; no value changed.
- Check: the foundation check passes; the window test, the test of the lines of a row and the test of
  token values pass. No test reads the colour of these lines (the finding's evidence) and none was
  added — the finding's Minor 1, which asks for one, is not to be fixed.

Screenshots: under "Screenshots" above.

## Return step

`.the-way/task-cycle/skill/return_step.md`, for the four commits of this correction. Compared with
the code:

- D-288 (the new sentence, *Verification*, *Rationale*, *Rejected*) — `holdsWholeCondition` and
  `withoutConditionBracket` of `src/browser/view/condition-edits.ts`, the focus and open row of
  `condition-field.tsx`; the tests that hold the sentence carry its `decision:` line. Matches.
- D-40 (the clause, the pair, the *Rationale*) — the three rules of `program-panel.css` in
  `text-label`. Matches. One wording corrected: the *Rationale* said the lines were „seen in the
  game” without saying by whom; the template asks such an observation to say it is the product's
  own — now „as the product's own agents saw in the game” (3754a801).
- D-44 („Usuń nawias” a destructive button) — `kind="destructive"` kept. Matches.
- D-279, D-482 — not changed, still true of the code.
- The styleguide rules changed (Roles, "A line at a text…", "Program editor", the window rule) — the
  code. Matches. The skill `loop2-play`'s sentence — the probe's numbers and
  `src/browser/run-screen.css`, the phone block of `.scene-place`. Matches.
- A search by the names the code adds, `holdsWholeCondition` and `pathAfterUnwrap`: only in the
  code. The glossary holds no entry for a bracket, a connective or a condition's line; the part map
  needs nothing — no file was added or moved.
- No source outside the product, no new term, no binding choice left unwritten.

Settlements written and their places: D-288 and D-40 in the decision log; the styleguide's rules in
`guidelines/styleguide-browser-view.md`; the sentence of the measurement in the skill `loop2-play`.

## Fix of the review of the correction: returned, nothing changed

Findings file `reports/review-correction-1-findings.md`. Important 1 asks remark 4a made by way (b)
of question 1: the stack of the column's hints over the head of the column, its lower edge at the
start of the list, changing the styleguide's place and the code, not D-482. The orchestrator: make
it unless the running game shows it cannot meet the remark, and check both layouts with hint 5 and
the other hints of that stack standing. Its Minor (D-40's „each”) is not to be fixed.

**Status of this fix: returned — the look shows the way cannot meet the remark while the stack holds
three hints; no file of the product changed.**

What I saw, at 3754a801, `npm run local` (https://127.0.0.1:61942), Chromium of Playwright CLI
0.1.22, the state of `reports/executor-9-evidence/compose-joined.mjs` (two rules), the run paused,
the copy changed by an arrow so that hints 8 and 5 stand; measured by
`reports/correction-1-measure-stack.js`. Hint 4, which stands at a discovery's band, could not be
brought up in a composed run (the mage froze first), so its frame was measured by
`reports/correction-1-probe-three-hints.js`: a copy of the frame of hint 5 with the words of hint 4
put first in the stack, measured and removed at once.

| | 1280 × 720 | 360 × 740, touch |
|---|---|---|
| head of the column (top of the panel to the start of the list: „Program:”, „Nowy program”, the copy's heading, „Niezapisane zmiany.”, the three save buttons) | 140 px (13 px more of the area's padding above) | 266 px |
| from the top of the panel to the header of group 1 | 177 px | 302 px |
| frames: hint 4 / hint 8 / hint 5 | 85 / 66 / 85 px | 103 / 85 / 121 px |
| stack of 8 and 5, as it stands now | 151 px | 206 px |
| stack of 4, 8 and 5 | 236 px | 308 px |

- One hint (5) or two (8 and 5): way (b) uncovers the header in both layouts — the stack fits in the
  head, or, laid from the top of the column down, ends before the header (151 < 177; 206 < 266).
  What it then covers: the list „Program:”, „Nowy program”, the copy's heading, „Niezapisane
  zmiany.” and „Zapisz w programie”, „Zapisz jako nowy program”, „Porzuć zmiany” — „Zapisz w
  programie” the very button hint 8 names („Zapisany program zmieni się dopiero po „Zapisz w
  programie””), out of reach until „✕”; and the name field of „Zapisz jako nowy program”, which the
  styleguide keeps uncovered, unless the place stands after it.
- Three hints (4, 8 and 5 — a discovery after a change of the copy holding two rules; the walk of
  Slice 9 saw three such frames at once): the stack is taller than the head. At 1280 × 720, laid over
  the head with its lower edge at the list, it reaches 236 − 140 − 13 = 83 px above the column, to
  y ≈ 5, over the header of the screen of a map run (40–64) and the menu bar, which the styleguide
  rule "Hints of the tutorial" forbids („Nie zakrywa paska menu … nagłówka ekranu przejścia”); laid
  from the top of the column down, it ends at about 337, over the header of group 1 (278–345) again.
  At 360 px: over the head upwards it reaches 29 px above the program's area, onto the world area
  above it, which the rule lets no frame cover (a stack covers only what stands under its area);
  downwards it ends 6 px into the header of group 1. With the hint on the campfire (7) in the stack
  as well, more.
- So no placement of that stack over the head keeps the header of group 1 uncovered while all the
  hints of the stack stand, short of covering the header of the screen and the menu bar, which another
  rule forbids, or of the stack taking height in the column, which D-482 forbids.

Screenshots of the state as it is (branch `loop2/warunki-i-laczniki-regul`, commit 6c48673d):

- `![1280 px: podpowiedzi 8 i 5 na nagłówku grupy 1 i pierwszych liniach reguły 1.1](https://github.com/mariusznazar/screenshots/blob/6c48673d6b6999df213fe28a277d2dbceb94a52c/loop2/warunki-i-laczniki-regul/k1-przed-stos-8-i-5-komputer.png?raw=true)`
- `![360 px: podpowiedzi 8 i 5 tuż pod „Zapisz w programie”, na nagłówku grupy 1](https://github.com/mariusznazar/screenshots/blob/6c48673d6b6999df213fe28a277d2dbceb94a52c/loop2/warunki-i-laczniki-regul/k1-przed-stos-8-i-5-telefon.png?raw=true)`

No "after": nothing changed. Working copies: `.runs/correction/` (state, scripts, screenshots) and
`.playwright-cli/` removed, `.runs/screenshots/` removed after the push; the two scripts kept in
`reports/`; the console saved to `.runs/checks/correction-1c-console.txt` and `-console-files.txt`,
no line `uncaught` or `saved-game-load`; the browser closed and the start stopped (1 stopped).
`.runs/review-correction-1/` is the reviewer's, not touched. No test and no entry changed, so none
was run again.

What would meet the remark in every state, each beyond what the remarks and D-482 carry, for the
human: the stack taking height in the column (way (a) of question 1, a change of D-482); or the
stack over the head where it fits and over the list where it does not, which keeps the header
uncovered for one or two hints only (way (b) with that limit accepted, a change of the styleguide's
place and of what the hint rule promises); or the remark withdrawn by the human.

## Choices, with the way rejected

- The rows of the bracket take the place of the list that holds it alone, keeping the bracket's
  connective, rather than joining that list under its connective — the list holds only the bracket,
  so its connective shows nowhere and the bracket's is the one the player saw; cost if wrong: none
  visible, the stored condition would differ only in a connective no switch shows.
- Of two brackets one within the other, both holding the whole condition, only the one pressed loses
  its parentheses, rather than all of them — „only its parentheses”; cost: two presses to undo two
  „W nawias”.
- The focus after it goes to the first row the bracket held, rather than staying on „Usuń nawias” of
  the list now in its place — a deletion's rule gives the row now in the place of the part, and the
  pressed button is gone; cost if wrong: one Tab.
- The button keeps the destructive look in this case too, as D-44 gives, rather than changing its
  kind by case — accepted in D-288's *Rationale*.
- Remark 4 returned as questions rather than fixed by a placement or a stylesheet change of my own:
  each fix needs another answer than D-482 and the styleguide's hint rule give (4a), or the premise
  does not hold on screen (4b).
- The reading's finding: the clause of D-40 rather than the colour D-279 points to, for the reason
  and with the screenshots above; cost if wrong: D-40's three shortened wordings and its new clause,
  for the human at the merge. Rejected as well: `currentColor` of the conditions — the same `text`.
- D-40 made room by shortening three wordings of its first paragraph rather than by putting the
  clause into D-279 — D-279 answers the colour of a line set at a text to set it apart, which a
  bracket's line is not, and the finding names D-40 as the entry of the role's meanings.

## Reaches beyond the dispatch

- `guidelines/coding.md` whole, `guidelines/testing.md` (see Unread), `src/browser/AGENTS.md`,
  `.claude/skills/loop2-play/SKILL.md` whole, `.the-way/task-cycle/change/ui_check.md` — the
  repository's instructions for the files changed and for the walk.
- `guidelines/styleguide-browser-view.md`: Roles and the general rules (1–250), "The window of a
  rule and of a rule group" and "Hints of the tutorial" (1589–1822) — the rule changed and the rule
  remark 4a stands on.
- D-288 whole, D-44 whole, D-482 whole — the decision changed, the one naming „Usuń nawias”, and the
  one remark 4a stands on.
- `src/browser/run-screen.css` (the world area, `.scene-place`, `.now-row`/`.next-row`),
  `src/browser/styles.css` (`.hint-place`, `.hint`), `src/browser/view/world-area.tsx`,
  `src/browser/view/program-panel.tsx` (the head of the screen of a map run, the stack's place),
  `src/browser/sim/data/hints.ts` — for remark 4.
- `request.md` of the cycle, its question 3 — the ways the human weighed, for D-288's *Rejected*.
- The user's rule files for scripts and for git, before the scripts and the commit.

## Working copies

- `.runs/correction/` in the worktree held the composed state, the scripts of the walk and probe,
  the screenshots before pushing, the test logs and the copies of the new source files used for the
  failing run: removed. Kept in `reports/` as `correction-1-world-area-probe.js`,
  `correction-1-world-area-rows.json`, `correction-1-walk-unwrap.js`, `correction-1-walk-unwrap-2.js`,
  `correction-1-walk-unwrap-1.json`, `correction-1-walk-unwrap-2.json`.
- `.playwright-cli/` (the tool's files and `phone-measure.js`) and `.runs/screenshots/` (the clone of
  the screenshots repository): removed.
- Kept by the skill's rule until the end of the cycle: `.runs/checks/correction-1-console.txt` and
  `.runs/checks/correction-1-console-files.txt`; the database of the start under
  `.runs/local-start/` stays until the next start, as the skill gives.
- `dist/` rebuilt by the tests and `npm run build` — the product's own output; it holds the code of
  3754a801. The browser was closed and the start stopped (`npm run local:stop`: 1 stopped).
- For the fix of the finding and the return step: `.runs/correction/` again (the composed state, the
  script of the look, the trial screenshots, logs) — removed, the script kept as
  `reports/correction-1-open-deep.js`; a second start (https://127.0.0.1:52360), its browser closed
  and the start stopped (1 stopped); `.playwright-cli/` and `.runs/screenshots/` removed; the console
  saved to `.runs/checks/correction-1b-console.txt` and `-console-files.txt`, with no line
  `uncaught` or `saved-game-load`. The trial value `text` in `program-panel.css` was reverted with
  `git checkout` before the commit. Nothing runs.

## Other places that state what changed

What changed: what „Usuń nawias” does at a bracket holding the whole condition, and that it is no
longer off there. Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for „Usuń
nawias”, „parenthes”, „whole condition”/„holding the whole condition”/„cały warunek”, „trzyma cały
warunek”, „leave the condition empty”/„warunek zostałby pusty”/„zostawia warunek pusty”, and
„wyłączon…nawias”; read the hits.

- Changed: D-288 (binding, *Verification*, *Rationale*, *Rejected*);
  `guidelines/styleguide-browser-view.md` "The window of a rule and of a rule group", the bullet of
  the deletions (the button off only for the only row; the bracket holding the whole condition loses
  its parentheses) and the bullet of the focus (after the parentheses go);
  `src/browser/view/condition-field.tsx` header comment, `ListControls` and `FieldActs.removable`
  comments; `src/browser/view/condition-edits.ts` docstring; the comments „Breaks:” and the messages
  of the two changed window cases in `tests/view/condition-window.test.mjs`; the test of the edits
  that held „changes nothing … where nothing would be left” (renamed, its last assertion moved into
  the new test as the case it now is).
- Still true, unchanged: D-44 (`„Usuń nawias”` a destructive button); styleguide line 313 (the list
  of destructive buttons); styleguide "Bad" of the window rule („„Usuń warunek” jedynego wiersza,
  które zostawia warunek pusty”); the title of the window case „… a deletion that would leave the
  condition empty stand off” (true of „Usuń warunek”).
- `request.md` of the cycle says „„Usuń nawias” is greyed there” in its question 3 — a record of the
  cycle, not mine to change; the orchestrator's.

The meaning of `text-label` and the colour of a bracket's line (the reading's finding): searched for
„text-label”, „D-279” and „Nazwa pola albo sekcji” over the files git lists, and read the hits at
the bracket's lines. Changed: D-40; the styleguide's table Roles, rules "A line at a text…",
"Program editor" (line of the bracket's column) and the window rule (line of a bracket);
`program-panel.css`, the comments of the row's columns and of the window's bracket. Still true,
unchanged: the comment of `.condition-deep` („a line in `text-label`, the colour of its line”) and
the styleguide's „linie w `text-label` u jej góry i dołu”; the other hits of D-279 are bars and
frames at a text (accounts, the band of a discovery, the end window, Programy), not touched.

The skill's sentence (answer 2): no other place states why the measurement lists the world area;
`src/browser/run-screen.css` states the widening of the scene's place, unchanged.

D-40's shortened wordings: searched „program rule's action runs now”, „the condition of this program
rule or rule group”, „each of these backgrounds is written”; no other place states them.

## Defects left uncorrected

- The second sentence of remark 3 reaches further than way (a): „W nawias” pressed by mistake on a
  row among others, or on a list inside a bracket, makes a bracket that does not hold the whole
  condition, and its „Usuń nawias” deletes its rows, so that mis-click is still undone only by
  deleting and picking again (`src/browser/view/condition-edits.ts`, `withoutConditionBracket`, the
  branch of deletion). The remark limits the fix to „this one case”, and the orchestrator's answer 3
  keeps it so; it goes to the request.
- Remark 4a, the hint over the header of group 1 (screen of a map run, hint 5 over the first lines of
  the header and its last line cut off under the frame): unchanged by the orchestrator's answer 1,
  as D-482 binds; for the request, with the "before" screenshot.
- The reading's Minor 1: no test and, before this fix, no example held „i”, „lub” and „→” in
  `text-label`; the pair added to D-40 now names the line of a bracket only. Not fixed, as the
  orchestrator gives.
- The reading's out-of-scope finding: `src/browser/view/combat-line.ts:60-69` would write „Mam co
  najmniej” of a creature rule without its item. Not fixed, as the orchestrator gives.
- `text` and `selected` hold one value in `src/browser/tokens.css` (#d4d4d8), so any line drawn in
  the colour of content text beside a chosen thing is indistinguishable from the line of what is
  chosen; seen here only for a bracket's line, which now avoids it. No entry says the two must stay
  apart.
- D-44 *Rationale*: „A button that ends a map run, deletes a program rule or a part of its condition
  … is destructive” — in the one case „Usuń nawias” now deletes nothing; D-288's *Rationale* accepts
  the destructive look there, and D-44's sentence is prose, so I left it.

## Unread material

- `guidelines/testing.md`: read 1–167 and 251–511 whole; 168–250, the long rows of the table of
  "Trust boundaries", not read — no trust boundary is touched.
- `guidelines/styleguide-browser-view.md`: read 1–250 and 1589–1822; not read 251–1588 and 1823–2588
  (other screens, the scene, the body row, Siedziba, the chronicle, the end window, accounts,
  examples) — no file of those changed. The rule "The scene of a map run" was not read for remark 4b;
  what 4b says rests on the comments in `run-screen.css` quoted above.
- The decision index of `decision_index.py` (way_of_working step 2) not run: I read whole the
  entries changed or stood on (D-288, D-44, D-482) and searched the foundation for the words above.
- `cycle.md` not read, as the handoff gives.
- `reports/review-reading-report.md`, the full report of the reading, not read: the findings file
  `reports/review-reading-findings.md` was read whole and fix.md reads the findings file.
- For the fix: D-40 and D-279 read whole; `src/browser/tokens.css` read only at the values of
  `selected`, `text`, `text-label`, `text-strong`, `divider` and `control-border`; the styleguide
  further read at "A line at a text takes the colour of that text" (862–884) and "Program editor"
  (1463–1588) whole.

## Searches not found or unclear

- Remark 4b names „the text of the world area wider than its box”; no text of the world area is
  wider than its box at 360 px — the line of the measurement names the area by its text content
  while its scroll width comes from the place of the scene.
- Remark 4a: whether hint 5 covered the header of group 1 the same way before this task, when a
  group's condition stood on one line, is not measured.

## Questions

Answered by the orchestrator (above): 1 — c), leave it, for the human in the request; 2 — a), done
in 8c48b926; 3 — a), keep it. Kept as asked:

**1. Remark 4a — where the hints of the program column lie, so that the header of group 1 stays
uncovered.** Today the stack lies over the start of the rule list (D-482: „moves nothing; it covers
a part of what lies under it”; styleguide: „przed „sprawdzane od góry”, na liście reguł”).

- a) The stack takes height in the column, between the copy's section and the list: nothing of the
  list is covered, and the list moves down by the stack's height while a hint stands and back at
  „✕”. Changes the binding sentence of D-482 for the column of the program, its *Verification* („the
  place of the frames taking no height”) and the styleguide's hint rule; the tests of the column's
  stack change. Cost: a correction with review; the rows jump when a column hint comes — at a
  discovery's stop, at the first change of the copy and at the second rule, mostly right after the
  player's own act — and a tap aimed at a row as it jumps may land on another. Undo: another
  correction.
- b) The stack lies over the head of the column (the list „Program:”, „Nowy program”, the copy's
  heading and its buttons), its lower edge at the start of the list: the list stays in sight and
  D-482 stays as it is; the styleguide's place changes. Cost: „Zapisz w programie”, which hint 8
  names, lies under that very hint until „✕”. Undo: another correction.
- c) Leave it: D-482 and the styleguide accept the cover; „✕” uncovers the header. Cost: nothing; the
  cut-off last line of the header under the frame keeps looking broken. Undo: nil.

I recommend a): of the three it alone keeps both the list and the copy's buttons in sight. Its weak
point is D-482's own *Rejected*: „a hint in the flow of the page … moving down what stands under it
… makes the body row, the backpack and the drawing of the map jump in a map run, at a fast pace too”
— the argument is about the world area, but the rows of the program jump too, under the player's
finger.

**2. Remark 4b — the measurement's line for the world area at 360 px.** No text crosses; the place
of the scene and the rows „Teraz”/„Potem” reach into the side padding on purpose.

- a) Leave the stylesheet and add to `.claude/skills/loop2-play/SKILL.md`, beside „A line of the
  lists is a sign, not a verdict”, that `div.world-area` stands on the list in the phone layout
  because the place of the scene takes the area's side padding. Cost: one sentence of an instruction
  file and its check; future walks stop flagging it. Undo: nil.
- b) Give the world area its own side padding in the phone layout, so that its box holds the place of
  the scene and the line goes. Cost: a stylesheet change with a walk and review, nothing the player
  sees; the hint frames over the world take the width of the area and may grow 24 px wider. Undo:
  another correction.
- c) Leave everything. Cost: nothing; each walk keeps listing and explaining the line.

I recommend a). Its weak point: a real overflow inside the world area would hide behind a known
line — but each text of the area is measured as its own element too, and a crossing text shows there.

**3. Remark 3, second sentence — widen the undo to every bracket „W nawias” makes?** Today, after
this correction, only a bracket that holds the whole condition loses its parentheses alone.

- a) Keep it so (the remark's „in this one case”). Cost: nothing; a „W nawias” pressed by mistake on
  one row among others is undone by deleting the row and picking it again.
- b) Give every bracket a way to lose its parentheses alone — „Usuń nawias” always so, or a second
  control. Cost: a change of D-288's sentence about deleting a bracket, or one control more in the
  window; a correction with review.

I recommend a), as the remark gives; its weak point is the remark's own sentence „A mis-click must be
undoable without deleting and picking the rows again”, which a) meets only for the bracket that holds
the whole condition.
