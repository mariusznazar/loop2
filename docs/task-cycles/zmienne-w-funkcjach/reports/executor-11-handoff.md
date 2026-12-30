# Handoff — slice 11, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-11-report.md
- Your directory for working copies: .runs/executor-11/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:138-146)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 11 — the choice of variables as a part of the view, and the acts that carry it

- **Goal:** The view has one component, `src/browser/view/variable-choice.tsx`, that shows the rules of a function and lets the player choose what becomes a variable, drawn as `m2b-poprawiona.png` and `m2b-poprawiona-telefon.png` with the limit of ten and the word „zmienna”. Slice 12 opens it after „Zrób z tego funkcję” and Slice 13 at „+ zmienna”; until then nothing shows it. (Slice 6 gave `src/browser/sim/variable-edits.ts`: the places to choose, the choice and its taking back, names, the limit, and a making of a function that takes the content with the variables; Slice 7 the roles `variable-field` and `variable-place`; Slice 8 the pieces of sentences with names.) It is given the content of a function, or the rules of a group, the words of its bar and of its two buttons, and what to do with the content made and with a giving up. It shows: the bar, for a new function „← Grupa” and „Nowa funkcja „{nazwa}””; the sentence that says to click in the rules what is to change at each use, that there are at most ten and that without a choice the function always does the same; the rules with the things and numbers to choose underlined, a click making the variable, whose name stands at once in the rules on `variable-field`, and a second click taking it back; „Wybrane zmienne: 2 z 10”; for each variable a field „Nazwa dla: Jagoda” or „Nazwa dla: Zapas · Jagoda, 3 szt.” and „Cofnij wybór”; „Anuluj” and the main button, „Utwórz funkcję” for a new function. What was a variable before the choice opened stands under its name and cannot be clicked. An empty or repeated name keeps the main button off, with a sentence why. At ten the other places cannot be chosen, and a sentence says why. The focus never falls to the page, also when a click exchanges the place under it for a name, and the places are reached and chosen from the keyboard. At 360 × 740 every underlined place, name field and „Cofnij wybór” takes a touch of at least 48 × 48 px, also two places side by side in one rule, with no overlap; the stylesheet gives them their sizes. A long name breaks in its row. The acts of the panel that make a function (`program-panel-parts.ts`, `program-panel-acts.ts`, `program-panel.tsx`) carry the chosen content to the simulation, in the saved program and in the copy, and make a function without variables where none is given, as today. No player sees this slice: Slice 12 walks through To do 3 and 4 and the criterion of the touch, lines 29-37 and 62 of the task.
- **Change:** `src/browser/view/variable-choice.tsx` · `src/browser/view/program-panel.tsx` · `src/browser/view/program-panel-acts.ts` · `src/browser/view/program-panel-parts.ts` · `src/browser/program-functions.css` · `tests/view/variable-choice.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · src/browser/sim/variable-edits.ts (made by an earlier slice) · src/browser/view/variable-words.ts (made by an earlier slice) · `src/browser/view/program-panel.tsx:85-110` the acts of the panel · `src/browser/view/program-panel.tsx:670-692` makeFunction · `src/browser/view/rule-editing.tsx:232-276` RuleEditingBar, RuleEditingSection · `src/browser/view/program-head.tsx:75-135` NameField · `tests/sim/function-fixture.mjs` · `.runs/task-cycles/zmienne-w-funkcjach/task.md:29-37` To do, items 3 and 4 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:62-62` Acceptance criteria · .runs/refine/puste-miejsca/m2b-poprawiona.png and .runs/refine/puste-miejsca/m2b-poprawiona-telefon.png (to be looked at; outside the repository) · Foundation entries, rows 15 and 16
- **Model:** strongest — a new part of a screen that needs the design of its focus, its keyboard and its touch
- **Risk:** none
- **Checks:** first the failing case of a click that makes a thing a variable everywhere in the rules; then `npm run build`, `node --test --test-concurrency=2 tests/view/variable-choice.test.mjs tests/view/function-make.test.mjs tests/view/program-panel.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Slice 7 · Slice 8 · Slice 10

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 15 — Zmienne wybiera się, klikając rzeczy i liczby w samych regułach, przy tworzeniu funkcji i w gotowej funkcji. — D-1207, D-1142
- Settlements to record, row 16 — Nazwa zmiennej stoi w regułach funkcji i na ekranie jej wyboru na turkusowym polu. — D-1208, D-40, D-42

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — variables are chosen by clicking in the rules — D-1207, D-1142
- Foundation entries, row 16 — the name of a variable on the turquoise field, with the meanings of the two roles it needs, `variable-field` and `variable-place`, in D-40 and their pairs in D-42, as the seventh of the Choices gives them — D-1208, D-40, D-42

## Foundation entries it names, at their current ranges (read each whole)

- D-40 — foundations/decisions.md:5458-5487
- D-42 — foundations/decisions.md:5504-5525
- D-1142 — foundations/decisions.md:10598-10615
- D-1207 — foundations/decisions.md:10867-10883
- D-1208 — foundations/decisions.md:10886-10900

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:29-37

3. Po „Zrób z tego funkcję” gracz wybiera, które rzeczy i liczby z reguł grupy stają się zmiennymi, nazywa je i tworzy funkcję albo rezygnuje, a wtedy grupa zostaje bez zmian. Wybór stoi w miejscu edycji grupy, jak na `m2b-poprawiona.png` i `m2b-poprawiona-telefon.png`:
   - Widać reguły grupy, a rzeczy i liczby, które można wybrać, są podkreślone. Kliknięcie robi z nich zmienną, a w regułach od razu stoi tam jej nazwa, wyraźnie zaznaczona.
   - Pod regułami każda wybrana zmienna ma pole nazwy z podpisem, czego dotyczy, na przykład „Nazwa dla: Jagoda”, a przy liczbie „Nazwa dla: Zapas · Jagoda, 3 szt.”. Obok stoi „Cofnij wybór”; ponowne kliknięcie w regule robi to samo.
   - Na telefonie każdy cel dotyku ma co najmniej 48 × 48 px, więc reguły stoją tu luźniej niż na liście.
   - Wybrana rzecz staje się zmienną wszędzie w regułach grupy. Liczba staje się nią wszędzie tam, gdzie stoi w warunku tego samego rodzaju, o tej samej rzeczy i z tą samą wartością.
   - Rzeczy i liczb z warunku samej grupy tu nie ma, bo ten warunek przechodzi do reguły w programie.
   - Jedenastej zmiennej nie da się wybrać, a zdanie mówi dlaczego.
   - Bez żadnego wyboru powstaje funkcja taka jak dziś. Grupa, której reguły nie mają rzeczy ani liczb, pomija ten krok.
4. Nazwę zmiennej podpowiada gra: „rzecz” albo „liczba”, a gdy jest zajęta, z pierwszym wolnym „(n)”. Gracz może ją zmienić. Nazwa nie może być pusta ani powtórzyć się w tej samej funkcji; wielkość liter się nie liczy. Długości nazwy nic nie ogranicza, jak przy funkcjach.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:62-62

- W oknie 360 × 740 każde podkreślone miejsce, pole nazwy i „Cofnij wybór” bierze dotyk na polu co najmniej 48 × 48 px, także gdy w jednej regule stoją dwa takie miejsca obok siebie.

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

- `variable-edits.ts`: `groupContent`, `placesToChoose`, `choiceRefusal` (`tooMany`, `nothing`), `withVariableChosen`, `withChoiceTakenBack`, `variableName`, `withVariableRenamed`, `variableDeleteRefusal`, `withoutVariable`, `variablesAt`, `withVariableAt`, `withPlainAt`. A name with white space around it is refused by the check, so trim what the player types. Taking back the last choice gives the content the choosing began on, whole.
- `function-acts.ts`: `makeFunction(state, programId, groupId, chosen?)`, `makeFunctionInCopy(state, groupId, chosen?)`.
- `variable-words.ts`, `rule-sentence.ts` (`SentencePiece.variable`, `ShowVariable`), `function-editing.tsx` (`ShownVariablesContext`): names on `--variable-field`; the values of a use in `variable-values.tsx`.
- Slice 9: the edits of the panel are in `rule-panel-edits.ts`; `RulePanelView` has at most 200 lines.
- Mockups: .runs/refine/puste-miejsca/m2b-poprawiona.png and m2b-poprawiona-telefon.png.
- Run tests by naming their files; never a pattern that takes a whole directory.
