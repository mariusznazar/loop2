# Report: executor-11, slice 11 — wrap, move and delete the rows of a condition

## Status

done

## Commits and files

Commit `54ca360d` on `task/warunki-i-laczniki-regul` (base `1db9e7a5`), not pushed:
„feat: :sparkles: take a row or a list of the field „Warunek” into a bracket, move a row and delete a row or a bracket, in every layout”.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` (D-288) | 27 | 8 |
| `guidelines/styleguide-browser-view.md` | 62 | 7 |
| `src/browser/program-panel.css` | 32 | 2 |
| `src/browser/view/condition-field.tsx` | 421 | 52 |
| `src/browser/view/rule-panel.tsx` (outside the *Change*, see Adaptations) | 14 | 27 |
| `tests/view/condition-window.test.mjs` | 497 | 0 |
| `tests/view/rule-window.test.mjs` | 22 | 3 |

## What the slice does

- `condition-field.tsx`:
  - At the end of what the open row unfolds, `RowControls`: „↑” (label „Warunek w górę”), „↓” („Warunek w dół”), „W nawias” („Warunek w nawias”) and the destructive „Usuń warunek”. The arrows are off at the ends of the row's list (positional); „W nawias” is never off, like „+ nawias”; „Usuń warunek” is off where `withoutConditionRow` refuses, i.e. where the condition would be left empty.
  - Under the switch of each list, `ListControls`: „W nawias” („Lista w nawias”) of a list of two parts or more, and the destructive „Usuń nawias” of a bracket, off where `withoutConditionBracket` refuses.
  - The edits of the list moved from `RulePanelView` into the field (`fieldActs`): the switch, „+ warunek”/„+ nawias”, and the new ones over the pure edits of Slice 8 (`withConditionWrapped`, `withConditionRowMoved`, `withoutConditionRow`, `withoutConditionBracket`).
  - Where the open row stands after an edit: after a row's „W nawias” at `[...path, 0]` (`[0, 0]` for a condition of one row); after a list's „W nawias” the open row inside it gets `0` inserted after the list's path; after an arrow one place up or down. All three keep the field and the cell (`onPlaceRow(path, true)`). After a deletion the open row, where it survives, shifts with the parts after the deleted one (`pathAfterRemoval`, which also handles a bracket left empty going with it and a top list left with one row giving way to it); a deleted open row gives way to the row that takes the focus, else to the first row, on its pick of a condition with no focus move.
  - The focus: `WantedFocus` waits in a ref until the field draws the condition the edit made (`sameData`) with the expected row open, then focuses the target; it is dropped when the field draws a third condition. Targets: the pressed arrow, or the other where the pressed one is off now; the row's or the moved list's „W nawias” in its new place; after a deletion the row now in the place of the deleted part, else the row before it, else „+ warunek” of its list (a bracket standing there is no row). Lists and parts carry `data-path` for this.
- `rule-panel.tsx`: `switchList` and `add` went into the field; the window passes `program`, `groupId`, `index`, `onCommit`, `onOpenRow` and `placeRow` (`show(keep ? active : "condition", keep ? cursor : null, path)`). The header comment says the field tells the window where the open row stands.
- `program-panel.css`: `.condition-row-controls`, `.condition-row-moves`, `.condition-list-controls` as wrapping flex lines; in the phone block the destructive button of each line goes to its right end (`margin-left: auto`), apart from the arrows, as „Usuń” of the window's bar stands apart.
- D-288 (row 12 of the plan, row 19 of the task's *Settlements to record*), styleguide and tests: below.

## Foundation entry (row 12 of the plan)

D-288, changed in place, marked **`row 19`** (no pair of examples added; the clause `tests:` and the line `decision:` hold the new sentences).

- Meaning (EN): in the window of a rule and of a rule group the player takes a row, or a list of two parts or more, into a new bracket, moves a row one place within its list and deletes a row or a bracket, never picking a condition again; these controls stand in the window in every layout under names of their own, and the sentence on the computer layout speaks of the arrows and the deletion of the rule and of the group alone.
- Znaczenie (PL): w oknie reguły i w oknie grupy gracz bierze w nawias wiersz albo listę z co najmniej dwiema częściami, przestawia wiersz o jedno miejsce w jego liście i usuwa wiersz albo nawias, nie wybierając warunku od nowa; te kontrolki stoją w oknie w każdym układzie, pod własnymi nazwami, a zdanie o układzie komputera dotyczy samych strzałek i usuwania reguły i grupy.
- Changes: a second sentence of the paragraph of the field „Warunek” („There the player takes a row, or a list of two parts or more, into a new bracket, moves a row one place within its list and deletes a row or a bracket, without picking a condition again.”); the sentence on the computer layout now ends „…and the window holds none of them, while the controls of the rows of a condition stand in the window in every layout, under names other than those of the rule.”; *Verification* `tests:` names the controls; *Rationale* adds why the controls stand in the window in every layout and under names of their own, with the cost the answer of question 14 accepted; *Rejected* adds the two ways question 14 keeps under *Not chosen* (only adding and deleting rows; moving a row between brackets by a drag or „Przenieś do…”), each with its cost from the source.
- `foundation_check.py --skip-test-citations` right after the entry: exit 0, 0 errors; the full check after the commit: exit 0, 0 errors.
- The test that quotes the sentence on the computer layout (`tests/view/rule-window.test.mjs`, „the window is a dialog named by its heading, not modal, … and the computer layout draws no bar but draws the controls of the rows of a condition”) follows the new words and still asserts `.rule-panel-bar` is `display: none` in the computer layout, while the open row's controls and every element between them and the window are not.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/condition-window.test.mjs` on the base code with the new tests (failing run first) | 1 — 7 new cases failed (before the code: at the missing controls, `rowControls(...)` null and `press` of a missing element; 13 old passed) |
| same, with the code and `handOver` broken for a moment (no edit handed over) | 1 — 6 cases fail at `assert.ok(shown.commits.length > 0, "the window handed the page a program")`, the late-page case at `expected 2, got 1`; restored |
| same, with the code and `up: true` for a moment | 1 — the controls case fails at its `deepEqual` („↑” on at the first row); restored |
| `npm test -- tests/view/rule-window.test.mjs` with `.condition-row-controls { display: none; }` appended for a moment | 1 — „nothing between the window and the controls is hidden: expected anything but "none"”; restored |
| `npm test -- tests/view/condition-window.test.mjs` (final, after the commit's last edit) | 0 — 20 pass |
| `npm test -- tests/view/rule-window.test.mjs` | 0 — 11 pass |
| `npm test -- tests/view/rule-editor.test.mjs` | 0 — 87 pass |
| `npm test -- tests/view/program-panel.test.mjs` | 0 — 62 pass |
| `npm test -- tests/view/condition-edits.test.mjs` (touched module's neighbour) | 0 — 21 pass |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 — 81 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx tsc --noEmit -p tsconfig.browser.json` | 0 (after fixing two null-narrowing errors of my own) |
| `npx eslint` on the four changed TS/JS files | 0 |
| `npx prettier --check` on the five changed code files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`, and after the commit) | 0 — 0 errors |
| measurement of "Check the phone layout" at 360 × 740 with touch, a row open three brackets deep (rule 1.2, row `1.1.1.0`) | `scrollsToTheSide` false, `contentWiderThanItsBox` [], `outsideTheWindow` [], `controlsSmallerThan48` [] — also after its „W nawias” (a fifth list, „poziom 5”) and on its number field, and after the walk of question 14 |

Not run: the full `npm test` (the cycle's run, per the handoff and the method); the full `progression` measurement (forbidden, and nothing of it changed); `check_instructions.py` (no instruction file changed). No check ran longer than 15 minutes.

## Own-work check

- Requirement most likely unmet: "a bracket whose last part goes goes with it … the only row of a condition of one row cannot be deleted" together with "no list left empty" (task point 1) in the shape the unit tests did not reach — a condition „wszystkie” holding one bracket of one row, as a single row's „W nawias” makes it, where deleting that row would empty the bracket and then the whole condition.
- Check: in the walk (computer layout, map-run screen, rule 1.3 „Zawsze”) „W nawias” of the only row read back `Usuń warunek (off)` and `Usuń nawias (off)`; then an assertion of exactly that went into the case „„W nawias” at a row puts it alone …” of `tests/view/condition-window.test.mjs`. `npm test -- tests/view/condition-window.test.mjs` → exit 0, 20 pass.
- What it showed: both deletions stand off there; no list is left empty.

## Walk (walkthrough.md)

Way to the running product: `npm run local` (`https://127.0.0.1:59305`), Playwright CLI 0.1.22 in Chromium, a made-up account at `example.test`, a state composed with the simulation's own functions (`reports/executor-11-compose-walk-state.mjs`, run `node .runs/executor-11/compose-walk-state.mjs` after `npm run build`; checked with `loadSavedGame`) and sent by the save request: program 1 with rule 1.1 „Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda → Wytwórz — Nóż z kła”, rule 1.2 with a row three brackets deep, rule 1.3 „Zawsze → Eksploruj”. Every verdict rests on a reading of the page (`eval` of the field: rows with addresses, open row, controls and their off state, focus, the rule's row in the list), not on a screenshot.

What the user sees differently: the open row of the field „Warunek” has „↑”, „↓”, „W nawias” and „Usuń warunek”; each list of two parts or more has „W nawias”, each bracket „Usuń nawias”, in both layouts. Shared code touched: `RulePanelView` (both program panels, Programy and the screen of a map run).

| Case | By what | Verdict |
|---|---|---|
| Controls stand at the open row, at the lists and brackets, in the computer layout, under their own names | Programy, 1280 × 720, no touch: field read after opening rule 1.1 | passed: row `↑ (off), ↓, W nawias, Usuń warunek`, top list `Lista w nawias`, all visible |
| Question 14, computer: whole condition into a bracket, then „Mam co najmniej 1 szt. · Szczapa” added into the list „którykolwiek” at once | clicks: top list „W nawias”, top „+ warunek”, cell „Mam co najmniej”, 1, Enter, „Szczapa” | passed: rule row reads „(Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda) lub Mam co najmniej 1 szt. · Szczapa → Wytwórz — Nóż z kła”; after „W nawias” the focus on the bracket's „W nawias”, the open row Patyk moved with it (`0.0`), the bracket's „Usuń nawias” off |
| Arrows by mouse and by keyboard keep the open row and the focus | Programy, computer: „↓” clicked, then Enter on the focused control | passed: Patyk moved down, focus to „↑” as „↓” went off; Enter moved it back, focus to „↓” |
| Row three brackets deep: „W nawias” and „Usuń warunek” | Programy, computer, rule 1.2 row `1.1.1.0` | passed: wrap to `1.1.1.0.0`, focus on „W nawias”; deletion took the emptied bracket, focus on the row now in its place, which opened |
| Phone layout at 360 px with touch: a row open three brackets deep, measured | phone session (`cli.phone.config.json`), taps, measurement of the skill | passed: all three lists empty, no side scroll; also after „W nawias” to a fifth list and on the number field |
| Question 14 on the phone, by taps | same steps by `tap` | passed: same sentence in the rule's row; measurement clean |
| The screen of a map run (the page draws a moment later): arrow, „W nawias”, „Usuń warunek” | phone, „Wejdź: Agent” on Skraj lasu, rule 1.2 of the copy | passed: row moved past a bracket, focus to „↑” (↓ off); wrap kept row and focus; deleting the only row of a bracket took the bracket, focus to „+ warunek” of its list (a bracket in its place, nothing before), first row opened |
| Map run, computer layout: controls visible; an edit is a change of the rule | 1280 × 720, rule 1.3 „Zawsze”, „W nawias” | passed: controls visible, `Usuń warunek (off)`, `Usuń nawias (off)`; the row's „Wykonano 1×” went to „Wykonano 0×” (counter reset, D-93); Tab from „W nawias” went to „+ warunek” |
| Console | `playwright-cli console error` | passed: only the ordinary 401 of `/api/account` before sign-in |
| side observation | reading while walking | see "What I did not check" |

What I did not check, and what I noticed:
- The window of a group in the running game (covered by unit cases only); Firefox and Edge (D-396 gives them to a person); a real phone.
- The chronicle entry of each edit (D-342) — not read in the walk; the counter reset was seen once.
- On the map-run screen the measurement listed `div.world-area "Czeka — żadna reguła nie pasujePotemżadn" content 330 > box 318` and `div.scene-sheet content 256 > box 64`. Both are outside the window and outside this slice; the second is the clipped sprite sheet of the scene. I did not compare them with the base, so whether the first is a fault is "do not know".
- In the phone screenshot the switch „Opisy”, tapped off, kept a lighter background (the touch's kept `:hover`); outside this slice, not investigated.
- At the fifth list on the phone, cells of the pick are narrow and „Futro niedźwiedzia” breaks inside the word, which the styleguide allows for a word wider than its cell.

Fell wrong: nothing. Requirements left to a later slice: none named by my section.

Screenshots (looked at; they show only the window, no account data), branch `loop2/warunki-i-laczniki-regul` of `github.com/mariusznazar/screenshots`, commit `cdc7b0b9076a02c4d74c5210523bf8e12611ac84`:
- `![Okno reguły 1.1 w układzie komputera po „W nawias” całego warunku i dodaniu Szczapy](https://github.com/mariusznazar/screenshots/blob/cdc7b0b9076a02c4d74c5210523bf8e12611ac84/loop2/warunki-i-laczniki-regul/slice11-komputer-okno-q14.png?raw=true)`
- `![To samo okno w układzie telefonu przy 360 px](https://github.com/mariusznazar/screenshots/blob/cdc7b0b9076a02c4d74c5210523bf8e12611ac84/loop2/warunki-i-laczniki-regul/slice11-telefon-okno-q14.png?raw=true)`
- `![Okno reguły 1.2 przy 360 px z wierszem otwartym w piątej liście](https://github.com/mariusznazar/screenshots/blob/cdc7b0b9076a02c4d74c5210523bf8e12611ac84/loop2/warunki-i-laczniki-regul/slice11-telefon-nawias-gleboki.png?raw=true)`

## Choices and departures

Departures from the accepted mockup (threshold of question 4), for the request:

1. **Arrows and „W nawias” of a row, which the mockup does not have**, stand with „Usuń warunek” at the end of what the open row unfolds, where the mockup puts „Usuń warunek”: „↑”, „↓” and „W nawias” together, then the deletion. Why: the window's bar of the phone layout puts the rule's arrows and deletion at the bottom too, and controls right under the row would put a destructive button one gap under a 48 px row. Cost: with the pick of a condition open the controls stand below the long grid; after the pick they stand close.
2. **„W nawias” of a list and „Usuń nawias”, which the mockup does not have**, stand on a line of their own under the list's switch, at the head of the list, not beside „+ warunek” and „+ nawias”. Why: they act on the list as a whole, as the switch does; and Slice 10's test keeps the pair the last child of its list.
3. **In the phone layout the deletion stands at the right end of its line**, apart from the arrows; the mockup draws „Usuń warunek” at the left. In the computer layout all stand at the left.
4. **Accessible names are mine:** „Warunek w górę”, „Warunek w dół”, „Warunek w nawias”, „Lista w nawias”; the visible text „↑”, „↓”, „W nawias” stays, contained in each name.

Other choices, with the way rejected and the cost if wrong:

- Arrows off by position (ends of the list), not by the edit's result. Rejected: off wherever `withConditionRowMoved` refuses — an arrow would go off in the middle of a list beside an identical row. Cost: such an arrow is on and changes nothing.
- „W nawias” never off, as „+ nawias” (D-491): past the depth bound it changes nothing. Rejected: off past the bound. Cost: none to behaviour.
- Focus after a deletion read literally: a bracket standing in the place, or before, is no row, so the focus goes to „+ warunek” of the list. Rejected: the first row of such a bracket. Cost if wrong: one function (`focusAfterRemoval`) and two assertions.
- A deleted open row gives way to the row that took the focus, opened on its pick of a condition with the focus left on the row; where the focus went to „+ warunek”, to the first row. Rejected: keeping the old address, which after a collapse names another row. Cost: the pick grid of a row the player did not tap stands open.
- The edits moved from `RulePanelView` into `condition-field.tsx`. Rejected: three more handlers in `RulePanelView`, which stood at 188 of D-425's 200 lines. Cost: none to behaviour; the size test passes.

Adaptations (`slice.md`, "When the plan and the code disagree"), each small:
- `src/browser/view/rule-panel.tsx` is not in the *Change*, but the field needed the program, the rule's place and a way to place the open row; the file changed by the wiring and lost two functions.
- The sentence „(`drawnColumns` w `src/browser/view/rule-panel.tsx`)” stood in the rule "Program editor", not in "The window of a rule and of a rule group" as the plan says; I changed it where it stood, to `rule-pick.tsx`.

Invariant tests changed: none. Tests holding a decision's sentence: `tests/view/rule-window.test.mjs` (line `decision:` of D-288 changed to the new words), and seven new cases in `tests/view/condition-window.test.mjs` with lines `decision:` of D-288 (the new sentence), D-44 and D-491.

## Reaches beyond the dispatch

- `src/browser/view/rule-panel.tsx` whole and `src/browser/view/controls/react-button.tsx` whole — the wiring and the button's props.
- D-44's binding sentences and D-491's entry (`foundations/decisions.md`), to see whether a new destructive button or a new sentence touches them.
- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, `examples.md` (WAY-03 in `.the-way/foundations/decisions.md`), `.the-way/elements/common/way_of_working.md`, `rules.md` — named by `foundation_step.md` for writing the entry.
- `src/browser/styles.css` lines 745–770 (touch target of the shared button); `src/browser/sim/data/items.ts` (ids of Szczapa, Jagoda, Nóż z kła); `tests/sim/understanding-fixture.mjs`; `.claude/skills/loop2-play/compose-state.mjs` — for tests and the walk.
- `.the-way/task-cycle/remarks_check.py` docstring — the form of this report.
- `reports/executor-9-report.md` and `reports/executor-10-report.md`, sections the handoff allows.

## Working copies

- `.runs/executor-11/` (the compose script, kept copies of two files for the temporary breaks, the test outputs, `state.json`) — removed; the compose script kept as `reports/executor-11-compose-walk-state.mjs`.
- `.playwright-cli/` (scripts of the walk, screenshots) — removed.
- `.runs/screenshots/` (clone of the screenshots repository) — removed after the push.
- The local start was stopped (`npm run local:stop`: 1 start stopped) and the browser closed; its database under `.runs/local-start/` stays until the next start, as the skill says.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n -i` for: `holds\s+none\s+of\s+them`, `window\s+holds\s+none`, `w\s+oknie\s+w\s+układzie\s+komputera`, `paska\s+nie\s+ma`, `not\s+in\s+the\s+window`, `Usuń\s+warunek`, `Usuń\s+nawias`, `W\s+nawias`, `destructive\s+button`, `przyciski?\s+niszcząc`, `drawnColumns\s+w`.

Changed (in the *Change*):
- `foundations/decisions.md`, D-288: binding sentences, *Verification*, *Rationale*, *Rejected*.
- `guidelines/styleguide-browser-view.md`: rule "States of shared controls", the list of destructive buttons (line 313) now names „Usuń warunek” and „Usuń nawias”; rule "Program editor", `drawnColumns` now in `rule-pick.tsx` (line 1541); rule "The window of a rule and of a rule group": *Decision* adds D-491 and D-279, *Good* adds question 14 and the controls in the computer layout, *Bad* narrows „strzałki albo „Usuń”” to those of the rule and the group and adds the faults of the controls, the file list names `condition-field.tsx`, the computer-layout sentence of the bar says the controls of the rows stand in the window in both layouts, and a new block „Pole „Warunek”” says how the field looks and works (To do 10).
- `tests/view/rule-window.test.mjs:225` — the quotation of D-288.

Named only, outside the *Change*:
- `src/browser/styles.css:346` — the comment listing the destructive buttons does not name „Usuń warunek” and „Usuń nawias”.
- `foundations/decisions.md`, D-44 (binding sentence listing destructive buttons, and its *Verification*, around lines 5177 and 5192) — the list does not name the two new destructive buttons; no row of the plan gives this slice a change of D-44.
- `foundations/decisions.md`, D-288 *Verification*, the clause „until a test holds them, for the field „Warunek” as a list and for a condition of several in lines” and its pair of examples — tests of Slices 9 to 11 now hold the field as a list; my row did not cover removing that part, so it stays.

No other hit states the old rule today.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–929 and 1463–1690 (the sections the handoff names and those around them); not read: lines 930–1462 and 1691–2489 (Menu bar, Mapy, Wiedza, Postać, Hints of the tutorial, the scene, the body row, Siedziba, the chronicle, the end-of-run window, the list of accounts, Examples, Where in code), which the change does not touch.
- `guidelines/testing.md`: read whole except lines 230–250 (the rest of the table of trust boundaries in *Trust boundaries*, rows for the server routes).
- `foundations/invariants.md`: the two entries named, read whole; nothing else.
- The method of `way_of_working.md` "Reading the foundation": I did not run `decision_index.py` for a selection; I read the entries the handoff names and searched the foundation by words for the entry's step 2.
- The mockup: `notatka.md` and the three pictures named; `makieta.html` and the other pictures not opened.
- `.claude/skills/loop2-play/SKILL.md` read from the main checkout's path; the worktree's copy was used for the measurement script.

## Changed outside the *Change*, on the orchestrator's message

Commit `f201341a` („docs: :memo: name „Usuń warunek” and „Usuń nawias” among the destructive buttons of D-44 and of the stylesheet”), on top of `54ca360d`:

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` (D-44) | 4 | 4 |
| `src/browser/styles.css` (comment of `.button.destructive`, line 346) | 1 | 1 |
| `tests/view/condition-window.test.mjs` (one line `decision:`) | 1 | 0 |

- **D-44, marked `the cycle's`.** Written through `.the-way/elements/decisions/skill/SKILL.md` as `foundation_step.md` gives. The request shows the sentence added after „„Usuń z regułami” … is a destructive button as well.”:
  > So are „Usuń warunek” and „Usuń nawias” (D-288).
  - Meaning (EN): the buttons that delete a row and a bracket of the field „Warunek” are destructive buttons, as the other deleting buttons are.
  - Znaczenie (PL): przyciski, które usuwają wiersz i nawias pola „Warunek”, są przyciskami niszczącymi, jak inne przyciski usuwania.
  - Also changed, with no change of meaning:
    - The clause `tests:` of *Verification* names „Usuń warunek” and „Usuń nawias” of the field „Warunek” among the buttons drawn as the shared destructive button.
    - In *Rationale*, „deletes a program rule” reads „deletes a program rule or a part of its condition”.
  - **A cut the human should see.** D-44's binding sentences stood at 599 words, against a limit of 600. A fuller sentence of 30 words gave 629, and `foundation_check.py` refused it. To keep the entry within the limit, I took out of the last sentence of the second paragraph the words „„Nie pamiętam hasła” and „Ustaw nowe hasło” included,”. That sentence now reads „…the kitchen-sink page shows the waiting and refusal states of every form, and the form „Nie pamiętam hasła” with that answer.” The two forms are among „every form”, so the meaning stays; no line `decision:` quotes the words taken out.
  - *Rejected* unchanged: the cycle's entry adds no way weighed.
- `src/browser/styles.css`: the comment of `.button.destructive` now names „Usuń warunek” and „Usuń nawias” beside „Zatrzymaj”.
- `tests/view/condition-window.test.mjs`: the controls case carries `// decision: D-44 "So are „Usuń warunek” and „Usuń nawias” (D-288)."`, since it asserts both are `button destructive`.

Checks:
- `python -B .the-way/elements/common/foundation_check.py`, first try: exit 1, „`D-44` … its binding sentences have 629 words in all (at most 600)”.
- After the cut: exit 0, 0 errors.
- Every line `decision:` that reads D-44 still matches; the check compares them.
- Focused tests that quote the paragraphs changed, each exit 0:
  - `npm test -- tests/view/condition-window.test.mjs` (20 pass)
  - `npm test -- tests/view/rule-window.test.mjs` (11 pass)
  - `npm test -- tests/view/shared-controls.test.mjs` (81 pass)
- Prettier check of the two code files: exit 0.
- Not run: the other 14 test files with a line `decision: D-44` (`tests/view/account-screen.test.mjs` and others). Their quotations stand unchanged in the entry, and the foundation check verified them, but their behaviour was not rerun; that is left to the cycle's full run.

Nothing was left running.

## Searches not found or unclear

- The plan's slice 11 *Change* does not list `src/browser/view/rule-panel.tsx`, though the controls cannot reach the program and the open row without a change of the window's wiring; I changed it as a small mismatch.
- The handoff places the sentence „(`drawnColumns` w `src/browser/view/rule-panel.tsx`)” in the styleguide rule "The window of a rule and of a rule group"; it stands in the rule "Program editor" (`guidelines/styleguide-browser-view.md:1541`).
- Task To do 2 gives the focus after a deletion as "the row now standing in its place, else the row before it, else „+ warunek” of its list"; unclear whether a bracket standing in the place counts as that row (its first row) — I read it literally, so a bracket in the place, and none before, sends the focus to „+ warunek”.
- D-44 lists the destructive buttons by name; unclear whether „Usuń warunek” and „Usuń nawias”, destructive by the plan, need a sentence of D-44 that no row of the plan carries.
