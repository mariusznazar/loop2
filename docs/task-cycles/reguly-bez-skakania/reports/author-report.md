# Report of the author: reguly-bez-skakania

**Status:** `done`

Trust boundary: none crossed. Irreversible operation: none.

## Commit and files

Commit `b923f0676ef8bdc6eef82d7ba52d3a7af81a9080` on `task/reguly-bez-skakania`, base `fb2698582`. Not pushed.

- `foundations/decisions.md` +73 −8
- `guidelines/styleguide-browser-view.md` +9 −7
- `src/browser/program-functions.css` +22 −19
- `src/browser/program-panel.css` +224 −50
- `src/browser/view/function-rows.tsx` +48 −47
- `src/browser/view/program-panel.tsx` +4 −6
- `src/browser/view/rule-list.tsx` +1 −1
- `src/browser/view/rule-panel.tsx` +9 −0
- `src/browser/view/rule-reasons.ts` +125 −0
- `src/browser/view/rule-row.tsx` +61 −69
- `tests/browser/rule-row-heights.test.mjs` +223 −0
- `tests/browser/rule-row-states.mjs` +103 −0
- `tests/sim/attack-fixture.mjs` +10 −2
- `tests/view/announced-sign.test.mjs` +2 −34
- `tests/view/condition-frames.test.mjs` +3 −3
- `tests/view/condition-lines.test.mjs` +6 −6
- `tests/view/condition-window.test.mjs` +7 −7
- `tests/view/function-rows.test.mjs` +47 −15
- `tests/view/function-variable-rows.test.mjs` +18 −13
- `tests/view/open-rule-reason.test.mjs` +104 −0
- `tests/view/program-copy.test.mjs` +1 −1
- `tests/view/rule-editing.test.mjs` +4 −4
- `tests/view/rule-editor.test.mjs` +5 −6
- `tests/view/rule-plaques-look.test.mjs` +70 −37
- `tests/view/rule-plaques.test.mjs` +12 −44
- `tests/view/rule-turn-caption.test.mjs` +2 −2

## Checks

| Check | Exit code | Result |
|---|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | 0 | equal, `05c7b272` |
| new and changed tests against the unchanged base build (`node --test` on the new and changed files of `tests/view` and `tests/browser/rule-row-heights.test.mjs`); run after the code was written, with the build of the base in its place | 1 | 16 fail, 29 pass: row heights in both layouts, the place of the longest reason, names of actions, the mark, the open reason, the line and plaques of a function, the place of the plaques |
| `node --test --test-concurrency=2` on every `*.test.mjs` of `tests/view` and `tests/sim` that names `rule-`, `program-panel`, `createProgramPanel` or `attack-fixture`, through `heavy.py` | 0 | all pass |
| `node --test --test-concurrency=2` on the files of `tests/view` that name the two stylesheets, tokens, function rows or the announced sign, run after the last code change | 0 | 1624 pass, 0 fail |
| `node --test tests/browser/screen-layout.test.mjs tests/browser/rule-row-heights.test.mjs`, through `heavy.py` | 0 | 38 pass; before the last two edits of the stylesheets |
| `node --test tests/browser/rule-row-heights.test.mjs`, on the final code | 0 | 7 pass |
| `python -B -m unittest discover -s tests/quality -p` with `test_function_and_file_size.py`, `test_styleguide_length.py`, `test_quality_invariants.py`, through `heavy.py` | 0 | 2, 2 and 8 tests pass; before the last edits of two stylesheets, two comments and one added browser test |
| `npx eslint tests/browser src/browser/view tests/view/announced-sign.test.mjs`; the other changed tests in an earlier run | 0 | clean after 7 errors were corrected (six unused imports, one undefined name) |
| `npx prettier --check` on the changed files | 1 | only `foundations/decisions.md`, which Prettier does not format in this repository (D-932); every other file is clean |
| `python -B .the-way/elements/common/foundation_check.py`, after the commit | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| trial break: `white-space: nowrap` removed from `.rule-reason`, with the test of the heights | 1 | both layouts fail, as intended; restored, then green |
| trial break: the count of a function put on the line under its name, with its test | 1 | fails as intended; restored, then green |

An earlier first batch of the related `tests/view` files gave 10 failures, all from tests that stated the old layout or exact class lists; they were corrected and the batch is green.

**Not run:** the full gate `npm test` (the handoff leaves it to CI); the rest of `tests/quality`, `tests/browser` and `tests/sim`, for the same reason. No check ran longer than 15 minutes.

## Heights of the rows, in px

The same program at the same three moments. Raw data: `reports/author-heights-before.json`, `reports/author-heights-after.json`. No row carries „!”. „x / y / z” is before / in / after the fight; one number means all three are equal.

| Row | Phone, base | Phone, now | Computer, base | Computer, now |
|---|---|---|---|---|
| 1.1 strike | 71 / 89 / 71 | 68.2 | 69.6 / 91 / 69.6 | 69.6 |
| 1.2, 1.3 dodge, kick | 76 / 68.6 / 76 | 69.2 | — | 70.6 |
| 2.1 walk, longest reason | 138 / 96 / 138 | 89.2 | 98 / 77 / 98 | 62 |
| 2.2 folded function that acts | 207.3 / 137.4 / 225.5 | 92.2 | 93.4 / 53 / 93.4 | 73.2 |
| 2.2 unfolded | — | 72 | — | 62 |
| 2.2.1 | 160 / 118 / 160 | 90.2 | 99 / 78 / 99 | 62 |
| 2.2.2 | 97 / 97 / 72 | 69.2 | 71.8 / 53 / 71.8 | 62 |
| 2.2.3 | 69.8 / 76 / 97 | 69.2 | 71.8 / 53 / 53 | 62 |
| 2.3 folded function, idle | 112.4 | 92.2 | — | 73.2 |
| 2.4 wander | 51 / 76 / 51 | 69.2 | 53 | 62 |

The height of the whole list on the phone was 1328 / 1243 / 1346 px and is 1145 px at all three moments; on the computer 910 / 870 / 910 px, now 883 px. Rows with „!”: phone 115.6 → 111.2 and 185.3 → 92.6, computer 101.6 → 101.6 and 92.4 → 77.7.

## Own-work check, by point of the task

1. Row height: the browser test compares every row, folded and unfolded, at three moments in both layouts. Holds.
2. Phone row: time or caption at the end of the action, the constant line under it. Style test, browser test, screenshots. Holds.
3. Computer: column kept, reason after the action on one line. Holds.
4. „…” on the reason, count, time and caption never cut: checked per row in the browser test. Holds.
5. Plaques under the number, over nothing, at least 62 px on the computer: browser test. Holds.
6. Folded function: one line, „teraz” alone where two rules act, count at the end of the condition, no line when unfolded. Holds.
7. Reason in the editing, constant place, function's rule too: `open-rule-reason.test.mjs` and the browser test. Holds.
8. Programs on the phone: same layout, line only with a count or a reason, 50–72 px. Holds.
9. „!” at the right, 48 × 48, middle of the height, folded function too: browser test. Holds.
10. Styleguide: described. Holds.

Every name of an action is read whole in the line of a folded function at 360 px: browser test over all actions.

## Walk

The change alters what a user sees. Walked in headless Chromium against the local game server that `tests/browser/local-game.mjs` starts, with made-up accounts, at 360 × 740 and 1280 × 720.

| Case | By what | Verdict |
|---|---|---|
| The run plays 18 s through the start of a fight: no row changes height | screen of the run, heights read every 200 ms, both layouts | right: one set of heights while reasons went from „nie znasz miejsca…” and „tylko w walce” to „trwa walka” |
| Editing stays open while the run goes from a reason to none: no field moves | open rule 1.2, both layouts | right: every field in one place |
| Nothing scrolls to the side, no text over its frame, touch fields at least 48 × 48 | `.claude/skills/loop2-play/phone-measure.js` at 360 px, five states of a run or Programs with the function folded and unfolded, and the pick | right: all four lists empty |
| A long function name with no spaces at 360 px, in a run and on Programs | screen, phone | right: the name breaks within the row |
| Programs: a folded function with „opatrunek tu nie pasuje” | screen, phone | right: the reason alone under the action |
| Animation „Jak Ala wybiera” | screen of the run, both layouts | fell wrong on the phone: rows grew by 4 px, a folded function by 22 px. Corrected in the two stylesheets and measured again: no row moves. No test holds it, the walk alone. On the computer the row with a long action still grows, 62 → 79.4 px, while the animation the player started plays |
| A row dragged | screen, computer | right: the plaques and the line go with the row |
| Side observation | all of the above | nothing further |

Not checked by the walk: a drag by touch on the phone; the screen after the end of a map run (D-1370 names it as unchecked); a real telephone. A mistake of the walk's own script, more accounts than the local server allows in an hour, stopped three cases once; they passed split into two runs.

Errors outside the task's scope: none met.

## Foundation entries

- **D-1370**, new, `row 1`
  - EN: In a map run the row of a rule keeps its height whatever reason, plaque or fight comes or goes.
  - PL: W przejściu mapy wiersz reguły ma stałą wysokość, bez względu na powód, plakietkę i walkę.
- **D-1371**, new, `row 2`
  - EN: The reason stands on a line the row always has, is cut with „…” where too long, and is whole under the sentence of the open rule; on a phone „!” stands beside the whole sentence.
  - PL: Powód stoi w linii, którą wiersz ma zawsze, za długi kończy się na „…”, a cały jest pod zdaniem otwartej reguły; na telefonie „!” stoi obok całego zdania.
- **D-1372**, new, `row 3`
  - EN: The plaques „teraz” and „potem” stand under the number of the rule, one under the other.
  - PL: Plakietki „teraz” i „potem” stoją pod numerem reguły, jedna pod drugą.
- **D-1373**, new, `row 4`
  - EN: A folded function keeps one line: its reason, or else the number and action of its rule that acts now or comes next.
  - PL: Zwinięta funkcja ma jedną stałą linię: powód, a bez niego numer i czynność reguły, która działa teraz albo będzie następna.
- **D-1147**, changed, `row 4`
  - EN: Under the name of a folded function stands one line in place of two.
  - PL: Pod nazwą zwiniętej funkcji stoi jedna linia zamiast dwóch.
- **D-293**, changed, `projected`
  - EN: On a phone the caption of the turn takes the place of the time „tura” in the row of a rule of a fight.
  - PL: Na telefonie w wierszu reguły walki podpis tury stoi w miejscu czasu „tura”.
- **D-288**, changed, `projected`
  - EN: The editing of a rule shows under its sentence what stops it.
  - PL: Edycja reguły pokazuje pod jej zdaniem, dlaczego reguła nie może ruszyć.

## Screenshots

Repository `mariusznazar/screenshots`, branch `loop2/reguly-bez-skakania`, commit `527dcf457baf95184b00e16ee8eae6a080b73474`. Each was looked at before the push; made-up data only. Each shows the list of rules or the editing, cut out of the screen, not the whole window. The fight shows short reasons, and the moment after it the long reason and both plaques, of the same program. The Programs screen on the computer did not change.

- Telefon 360 × 740, program w walce
  - przed: `![Telefon 360 × 740, program w walce, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-w-walce-przed.png?raw=true)`
  - po: `![Telefon 360 × 740, program w walce, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-w-walce-po.png?raw=true)`
- Telefon 360 × 740, ten sam program po walce: długi powód, obie plakietki, zwinięta funkcja
  - przed: `![Telefon 360 × 740, ten sam program po walce: długi powód, obie plakietki, zwinięta funkcja, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-po-walce-przed.png?raw=true)`
  - po: `![Telefon 360 × 740, ten sam program po walce: długi powód, obie plakietki, zwinięta funkcja, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-po-walce-po.png?raw=true)`
- Komputer 1280 × 720, program w walce
  - przed: `![Komputer 1280 × 720, program w walce, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-w-walce-przed.png?raw=true)`
  - po: `![Komputer 1280 × 720, program w walce, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-w-walce-po.png?raw=true)`
- Komputer 1280 × 720, ten sam program po walce
  - przed: `![Komputer 1280 × 720, ten sam program po walce, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-po-walce-przed.png?raw=true)`
  - po: `![Komputer 1280 × 720, ten sam program po walce, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-po-walce-po.png?raw=true)`
- Telefon, otwarta reguła z powodem
  - przed: `![Telefon, otwarta reguła z powodem, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-edycja-przed.png?raw=true)`
  - po: `![Telefon, otwarta reguła z powodem, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-edycja-po.png?raw=true)`
- Komputer, otwarta reguła z powodem
  - przed: `![Komputer, otwarta reguła z powodem, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-edycja-przed.png?raw=true)`
  - po: `![Komputer, otwarta reguła z powodem, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/komputer-edycja-po.png?raw=true)`
- Telefon, ekran Programy
  - przed: `![Telefon, ekran Programy, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-programy-przed.png?raw=true)`
  - po: `![Telefon, ekran Programy, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-programy-po.png?raw=true)`
- Telefon, wiersze ze znakiem „!”
  - przed: `![Telefon, wiersze ze znakiem „!”, przed](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-wykrzyknik-przed.png?raw=true)`
  - po: `![Telefon, wiersze ze znakiem „!”, po](https://github.com/mariusznazar/screenshots/blob/527dcf457baf95184b00e16ee8eae6a080b73474/loop2/reguly-bez-skakania/telefon-wykrzyknik-po.png?raw=true)`

**Other places that state what changed:** searched for the words of the plaques, of the reason, of the count and the time, of the lines under a folded function and of the column at the right, in Polish and English, in `foundations/`, `guidelines/`, `src/`, `tests/` and `.claude/skills/`.
- Changed: `guidelines/styleguide-browser-view.md`, the rule „Program editor and the editing of a rule”, and two sentences elsewhere: the touch field of „!” in the rule on touch, and the place of the plaques in „The screen of a map run”, removed there. `src/browser/program-panel.css`, `src/browser/program-functions.css`, `src/browser/view/function-rows.tsx`, comments. The quotations of D-288 in `tests/view/condition-frames.test.mjs`, `condition-window.test.mjs`, `program-copy.test.mjs` and `rule-editing.test.mjs`.
- Named only: D-335 „the number at the right of the row” speaks of „Teraz / Potem” under the scene, not of a rule's row. The mockup `program.html` that a comment of `program-panel.css` cites draws the old computer column, which stays.

**Unread material:** `guidelines/styleguide-browser-view.md`, lines 1201–1375 (screens Postać, Mapy, Wiedza, Programy and the run): read in part, by the passages on the program and its rows. The rest of the handoff's list was read.

**Searches not found or unclear:** none

## Reaches beyond the dispatch

- `tests/sim/attack-fixture.mjs`: `attackedRun` takes `functions`, so that the attacked run can hold a use of a function.
- `src/browser/view/rule-reasons.ts`, a new file the task did not foresee: one place gives the reason to the row, the folded function and the open editing.
- `src/browser/view/rule-list.tsx`: one class, `in-run`, which the lowest height of 62 px hangs on.

## Choices

- The plaques take no room (`position: absolute`) and the row keeps the height they need. Rejected: a line kept for them, which makes every row higher. If wrong: a third plaque would not fit.
- The last line of the phone row is drawn by ordering items of one box with CSS, one markup for both layouts. Rejected: a second markup for the phone. If wrong: the order read by a screen reader differs from the order seen.
- In the editing a place of one line on the computer and two on the phone, measured on the longest reason of today's game. Rejected: a place that grows. If wrong: a longer new reason moves the fields; D-1371 names it as unchecked.
- The test of the announced sign in the lines of a folded function (`tests/view/announced-sign.test.mjs`) was removed, since point 6 takes the condition out of that line and no sign can stand there. No invariant test was changed.

## Problems

- On the phone „Sytość poniżej 100 %” in a folded function still breaks into two lines, since the count stands at its end as point 6 asks; its height is constant.
- On the computer a long action leaves the reason a few letters, such as „trwa w…” after „Idź — Jagoda, Włókno i Kamień”. It follows from points 3 and 4; the whole reason stands in the open rule.

## Working copies

`.runs/author/` held the build of the base, the scripts of the measurement and the walk, the screenshots and the clone of the repository for screenshots. Removed whole. No worktree was made.
