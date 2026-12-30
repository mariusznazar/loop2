# Handoff — slice 10, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-10-report.md
- Your directory for working copies: .runs/executor-10/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:128-136)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 10 — „Zmienne” in the editing of a rule that uses a function

- **Goal:** Under the action of a rule that uses a function with variables stands the part „Zmienne”, drawn as `m4-wypelnianie.png` with the word „Zmienne”: each variable with its name and its value, which the player changes there. (Slice 1 gave variables and values and says which things fit every place; Slice 6 gave `src/browser/sim/variable-edits.ts` with the values of a new use; Slice 9 moved the edits of the panel to `rule-panel-edits.ts`.) A thing opens the shared pick of things, with only the things the player has discovered that fit every place of the variable; an unused variable takes any discovered thing; a camp function only what the camp allows. In a map run a thing that has to lie on the map and does not is greyed with „nie ma go na tej mapie”, the only reason of greying: what this character cannot do is picked and the rule passed over with its reason. The value the use has stands in the pick and stays, also where it does not fit or the map lacks it. A number has the unit, the range and the step of its condition and is confirmed as the number of a condition is. A picked function comes with the values Slice 6 gives a new use, and a pick of the same function again keeps the values. The condition of the rule suggests no value. The sentence of the editing reads the values too: „…, postać robi: Przerób — Patyk · Szczapa · 2 szt.”, in the pieces Slice 8 brought, with all the values. „Rozwiń na reguły” stands off with a sentence why where a value does not work in this version, and with one where a value does not fit a rule. Each change is one edit of the program through the same way as every other edit of a rule. At 360 × 740 each field and cell takes a touch of 48 × 48 px. `src/browser/view/rule-editing.tsx` is changed by another task at the same time, so its change stays to the sentence and the two notes. No screen makes a variable before Slice 12, so this slice makes no walk: Slice 12 walks through To do 5 and 6, lines 38-43 of the task. The part „Zmienne” is decided in D-1206 (D-306 is unchanged). Slice 6 left: `withFunctionUse` in `function-picks.ts` (near line 91) makes `{use: id}` without values and takes `newUse` of `function-uses.ts`; `ruleHoldsGone` in `program-editor.ts` (near line 76) does not see a gone value of a use, so the copy of a single rule (D-987) stays on where the check refuses it.
- **Change:** `src/browser/view/variable-values.tsx` · `src/browser/view/function-picks.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-panel-edits.ts` · `src/browser/view/rule-editing.tsx` · `src/browser/program-functions.css` · `tests/view/variable-values.test.mjs` · `src/browser/view/program-editor.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · src/browser/sim/function-variables.ts (made by an earlier slice) · src/browser/sim/variable-edits.ts (made by an earlier slice) · src/browser/view/variable-words.ts (made by an earlier slice) · `src/browser/view/thing-pick.tsx` · `src/browser/view/rule-pick.tsx:161-200` NumberRow · `src/browser/view/rule-panel.tsx:323-367` RulePanelViewProps · `src/browser/view/rule-panel.tsx:435-590` RulePanelView · `src/browser/view/rule-editing.tsx:75-105` MAKE_NOTES, UNFOLD_NOTES · `src/browser/view/rule-editing.tsx:133-172` ruleAsSentence · `src/browser/view/rule-editing.tsx:340-442` RuleEditingBottom · `tests/view/function-panel.mjs` · `.runs/task-cycles/zmienne-w-funkcjach/task.md:38-43` To do, items 5 and 6 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:52-53` To do, items 13 and 14 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:55-55` To do, item 16 · .runs/refine/puste-miejsca/m4-wypelnianie.png (to be looked at; outside the repository) · `foundations/decisions.md:12136-12187` D-289 · `foundations/decisions.md:12312-12340` D-306 · Foundation entries, rows 4, 7, 12 and 20
- **Model:** same — a new part of the editing on the shared picks
- **Risk:** none
- **Checks:** first the failing case of the things offered for a variable in „Zbierz” and „Zapas”; then `npm run build`, `node --test --test-concurrency=2 tests/view/variable-values.test.mjs tests/view/rule-editing.test.mjs tests/view/rule-pick-view.test.mjs tests/view/function-make.test.mjs`, `node tests/quality/eslint-size-rules.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Slice 8 · Slice 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Nowe użycie funkcji ma od razu w zmiennych to, co stało w regułach, gdy zmienna powstała. — D-1201
- Settlements to record, row 7 — Przy wypełnianiu w przejściu wyszarzone jest tylko to, czego nie ma na mapie, a nie to, czego postać nie umie. — D-289
- Settlements to record, row 12 — Przy wypełnianiu gra pokazuje tylko odkryte rzeczy, które pasują do każdego miejsca, w którym zmienna stoi. — D-1206

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — a new use holds at once the initial values — D-1201
- Foundation entries, row 7 — what filling greys in a map run — D-289
- Foundation entries, row 12 — filling shows only the discovered things that fit every place — D-1206
- Foundation entries, row 20 — „Rozwiń na reguły” writes the values, and when it stands off — D-1143

## Foundation entries it names, at their current ranges (read each whole)

- D-289 — foundations/decisions.md:12347-12399
- D-306 — foundations/decisions.md:12525-12552
- D-987 — foundations/decisions.md:12330-12341
- D-1143 — foundations/decisions.md:10617-10632
- D-1201 — foundations/decisions.md:10763-10777
- D-1206 — foundations/decisions.md:10850-10864

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:38-43

5. W edycji reguły, która używa funkcji, pod czynnością stoi część „Zmienne”: każda z nazwą i wartością, którą można zmienić. Wygląd pokazuje `m4-wypelnianie.png` (zob. Context).
   - Przy rzeczy widać tylko te, które gracz odkrył i które pasują do każdego miejsca, w którym zmienna stoi w regułach funkcji. Za „Zbierz” nie da się wybrać opatrunku.
   - W trakcie przejścia rzecz, która musi leżeć na mapie, a jej tam nie ma, jest wyszarzona z powodem „nie ma go na tej mapie”. Wartość, którą użycie już ma, zostaje. To jedyny powód wyszarzenia: rzecz, której ta postać nie umie zrobić, da się wybrać, a regułę gra pomija jak dziś, z powodem.
   - Liczba ma jednostkę, zakres i krok warunku, do którego należy.
   - Warunek reguły nie podpowiada wartości.
6. Funkcja dopiero co wybrana w regule ma w zmiennych to, co stało w regułach, gdy zmienna powstała, czyli wartość początkową. Gdy ta rzecz nie pasuje już do reguł funkcji albo nie ma jej w grze, wchodzi pierwsza pasująca, którą gracz odkrył; gdy nie ma żadnej pasującej, wartość początkowa zostaje.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:52-53

13. Wiersz reguły z funkcją pokazuje jej wartości zaraz za nazwą, w kolejności zmiennych, a liczbę z jednostką: „Przerób — Patyk · Szczapa · 3 szt.”, jak na `m1a-wiersz.png` i `m1a-telefon.png`. Przy więcej niż trzech zmiennych zwinięty wiersz podaje trzy pierwsze wartości i „+ {n} więcej”, a wszystkie, z nazwami zmiennych, widać po rozwinięciu i w edycji reguły. Tak samo czyta się zdanie w edycji reguły. Po rozwinięciu w programie reguły funkcji stoją z wpisanymi wartościami, a wartości z tego użycia są podkreślone. Na stronie funkcji zamiast wartości stoją nazwy zmiennych na turkusowym polu, jak na `m3a-w-funkcji.png`. Tak samo wygląda nazwa na ekranie wyboru z punktu 3.
14. „Teraz”, „Potem”, kronika, powody, ocena programu, karta wysłania i pętla czytają reguły z wpisanymi wartościami. „Rozwiń na reguły” wpisuje wartości tego użycia do nowych reguł; jest nieaktywne, ze zdaniem dlaczego, także wtedy, gdy któraś wartość nie działa w tej wersji gry albo nie pasuje do reguły.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:55-55

16. Funkcja obozowa ma zmienne na tych samych zasadach, tylko z rzeczami i liczbami dozwolonymi w programie obozowym.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.


## What earlier slices left

- `function-variables.ts`: `thingsFitting`, `filledRule`, `unfitRules`; `function-uses.ts`: `newUse`, `unfitUses`; `variable-edits.ts`; `function-acts.ts`: `UnfoldRefusal` has `goneValue` and `unfitValue` (their sentences already stand in `rule-editing.tsx`, added by Slice 6).
- `variable-words.ts` (Slice 8): `showVariable` gives the pieces of sentences with values and names; `rule-sentence.ts` has `SentencePiece.variable` and `ShowVariable`. The editing of a using rule still shows the function's name alone (`ruleAsSentence`): your slice adds the values.
- Slice 9: the edits of the panel are in `rule-panel-edits.ts` (hook `usePickEdits`, `editingReadings`, `pickTargetOf`, `editingKeyDown`); `RulePanelView` has 150 of 200 lines and Slices 12 and 14 add to it too.
- Mockup: .runs/refine/puste-miejsca/m4-wypelnianie.png.
