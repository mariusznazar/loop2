# Handoff — slice 8, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-8-report.md
- Your directory for working copies: .runs/executor-8/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:108-116)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 8 — values and names in the rows of the program

- **Goal:** The rows read as Settlement 14 and the mockups draw them. (Slice 1 gave a function variables, a rule marks and a use values, and `src/browser/sim/function-variables.ts` the filled rule and the rules a value does not fit; Slice 7 gave the roles `variable-field` and `variable-place`.) The row of a use shows the values right after the name in the order of the variables, a number with its unit: „Przerób — Patyk · Szczapa · 3 szt.”; with more than three, folded, the first three and „+ {n} więcej”, and unfolded all of them with the names of the variables. A gone value stands there as „nie działa w tej wersji: {nazwa}” in the warning role. The rules of an unfolded function in a program stand with the values written in, the values of this use underlined; choice 9, word for word: "The underline of a value in an unfolded rule is a solid line in the colour of its text, so it is not taken for a place to click, which is dashed and turquoise." On the page of a function the names of the variables stand in place of the things and numbers, on `variable-field`, the unit after a number staying outside the field. Pieces of a sentence (`rule-sentence.ts`) say which of them is a value and which a name, so each later screen draws them alike; what the rows show — the values of a use or the names — comes to them through one context given where the rules of a function are drawn, so other screens' sentences do not change. The reason „{rzecz} tu nie pasuje” stands at its rule when unfolded and on the folded row, on Programy and in a map run; on the folded row always, also while another rule of the function acts, the first from the top, and it stands in place of the mark „!” of that rule; at a use without a value that does not fit nothing changes. The lines „teraz: …” and „potem: …” give the filled rule. A long name breaks in its row, and nothing scrolls to the side at 360 px. No screen can make a variable before Slice 12, so this slice makes no walk: Slice 12 walks through To do 9, the first point, and To do 13, lines 47 and 52 of the task. The reason „{rzecz} tu nie pasuje” stands on the folded row also where the condition of the rule group does not hold. Slice 1 made a misfit place a gone part with a `misfit` key, and `passedOverPart(part).reason` of `gone-parts.ts` words both; `conditionParts` and `actionSentence` of `rule-sentence.ts` take that, so no filled rule reads „nie działa w tej wersji: patyk” for a thing that only does not fit.
- **Change:** `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-row.tsx` · `src/browser/view/function-rows.tsx` · `src/browser/view/function-editing.tsx` · `src/browser/view/variable-words.ts` · `src/browser/program-functions.css` · `tests/view/function-variable-rows.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · src/browser/sim/function-variables.ts (made by an earlier slice) · `src/browser/view/rule-row.tsx:160-185` SentenceParts · `src/browser/view/rule-row.tsx:450-588` FrameProps, RuleFrame · `src/browser/view/rule-row.tsx:589-710` faultedRule, RuleRow · `tests/view/function-rows.test.mjs:1-130` the setting of the rows · `tests/sim/function-fixture.mjs` · `.runs/task-cycles/zmienne-w-funkcjach/task.md:47-47` To do, item 9 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:52-54` To do, items 13-15 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:101-105` question 8 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:116-120` question M1 · `foundations/decisions.md:10643-10664` D-1147 · `foundations/decisions.md:12450-12490` D-310 · Foundation entries, rows 5, 6, 14 and 16
- **Model:** same — one form of the pieces of a sentence for every later screen
- **Risk:** none
- **Checks:** first the failing case of „Przerób — Patyk · Szczapa · 3 szt.” in the new test file; then `npm run build`, `node --test --test-concurrency=2 tests/view/function-variable-rows.test.mjs tests/view/function-rows.test.mjs tests/view/function-editing.test.mjs tests/view/function-list.test.mjs tests/view/function-words.test.mjs tests/view/rule-signs.test.mjs tests/view/rule-running-reason.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Gdy wpisana rzecz nie pasuje do reguły funkcji, w tym użyciu pomijana jest tylko ta reguła, z powodem „{rzecz} tu nie pasuje”, a zdanie przy użyciach funkcji je wskazuje. — D-1202, D-126
- Settlements to record, row 6 — Powód „{rzecz} tu nie pasuje” stoi na zwiniętym wierszu funkcji zawsze, także gdy inna jej reguła działa. — D-310
- Settlements to record, row 14 — Wiersz reguły z funkcją pokazuje wartości zaraz za nazwą, jak cel innych czynności: „Przerób — Patyk · Szczapa · 3 szt.”. — D-1147
- Settlements to record, row 16 — Nazwa zmiennej stoi w regułach funkcji i na ekranie jej wyboru na turkusowym polu. — D-1208, D-40, D-42

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — a thing that does not fit passes over only that rule, with its reason, and the sentence of the uses names it — D-1202, D-126
- Foundation entries, row 6 — the reason „{rzecz} tu nie pasuje” stands on the folded row always — D-310
- Foundation entries, row 14 — the values after the name in the row, and in the unfolded rules — D-1147
- Foundation entries, row 16 — the name of a variable on the turquoise field, with the meanings of the two roles it needs, `variable-field` and `variable-place`, in D-40 and their pairs in D-42, as the seventh of the Choices gives them — D-1208, D-40, D-42

## Foundation entries it names, at their current ranges (read each whole)

- D-40 — foundations/decisions.md:5458-5487
- D-42 — foundations/decisions.md:5504-5525
- D-126 — foundations/decisions.md:10017-10044
- D-310 — foundations/decisions.md:12663-12702
- D-1147 — foundations/decisions.md:10673-10695
- D-1202 — foundations/decisions.md:10780-10794
- D-1208 — foundations/decisions.md:10886-10900

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:47-47

   - Gdy po zmianie funkcji rzecz wpisana w którymś użyciu nie pasuje do reguły, gra pomija w tym użyciu tylko tę regułę i podaje powód „{rzecz} tu nie pasuje”, na przykład „patyk tu nie pasuje”. Powód stoi przy tej regule po rozwinięciu i na zwiniętym wierszu użycia, na ekranie Programy i w przejściu. Na zwiniętym wierszu stoi zawsze, także gdy inna reguła funkcji działa; gdy takich reguł jest kilka, stoi powód pierwszej od góry. Wartość zostaje, aż gracz ją zmieni.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:52-54

13. Wiersz reguły z funkcją pokazuje jej wartości zaraz za nazwą, w kolejności zmiennych, a liczbę z jednostką: „Przerób — Patyk · Szczapa · 3 szt.”, jak na `m1a-wiersz.png` i `m1a-telefon.png`. Przy więcej niż trzech zmiennych zwinięty wiersz podaje trzy pierwsze wartości i „+ {n} więcej”, a wszystkie, z nazwami zmiennych, widać po rozwinięciu i w edycji reguły. Tak samo czyta się zdanie w edycji reguły. Po rozwinięciu w programie reguły funkcji stoją z wpisanymi wartościami, a wartości z tego użycia są podkreślone. Na stronie funkcji zamiast wartości stoją nazwy zmiennych na turkusowym polu, jak na `m3a-w-funkcji.png`. Tak samo wygląda nazwa na ekranie wyboru z punktu 3.
14. „Teraz”, „Potem”, kronika, powody, ocena programu, karta wysłania i pętla czytają reguły z wpisanymi wartościami. „Rozwiń na reguły” wpisuje wartości tego użycia do nowych reguł; jest nieaktywne, ze zdaniem dlaczego, także wtedy, gdy któraś wartość nie działa w tej wersji gry albo nie pasuje do reguły.
15. Zapis gry przechowuje zmienne i wartości, a numer wersji zapisu rośnie. Funkcje i użycia ze starszego zapisu wchodzą bez zmian. Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”; pomijane są tylko reguły funkcji, w których ona stoi, a gracz wybiera inną.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:101-105

- 8. Kiedy zwinięty wiersz z funkcją pokazuje „patyk tu nie pasuje”?
  - Answer: Zawsze, także gdy inna reguła tej funkcji działa; przy kilku pierwszy powód od góry. Przyjęty koszt: pomarańczowe zdanie stoi też przy zielonym pasku. Powód zastępuje znak „!”.
  - Not chosen:
    - tylko gdy nic w funkcji nie może ruszyć — błąd widać dopiero po rozwinięciu albo w zdaniu „Używają jej: …”
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „8 a”

From .runs/task-cycles/zmienne-w-funkcjach/task.md:116-120

- M1. Do Mariusza: jak wiersz reguły pokazuje, czym wypełniono funkcję?
  - Answer: Zaraz za nazwą, jak przy innych czynnościach: „Przerób — Patyk · Szczapa · 3 szt.”. Przyjęty koszt: nie widać, co znaczy sama liczba, trzeba otworzyć regułę.
  - Not chosen:
    - osobna linia z nazwami, „surowiec: Patyk · wyrób: Szczapa · ile naraz: 3 szt.” — dłuższy tekst przy każdym użyciu, a na telefonie jeszcze więcej linii
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „M1 a, to wybór Mariusza z 30.12”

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

- `function-variables.ts`: `variablePlaces`, `thingsFitting`, `filledRule`, `unfitRules(function, use)`; `gone-parts.ts`: `passedOverPart(part)` words both a gone and a misfit part. Marks `thingVariable?`/`numberVariable?` in rules; `ProgramFunction.variables?`, `FunctionUse.values?`.
- Slice 7: the roles `--variable-field` and `--variable-place` in `tokens.css` (D-1208).
- Mockups (outside the worktree): .runs/refine/puste-miejsca/m1a-wiersz.png, m1a-telefon.png, m3a-w-funkcji.png.
