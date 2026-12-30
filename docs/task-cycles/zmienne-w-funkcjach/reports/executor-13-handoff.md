# Handoff — slice 13, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-13-report.md
- Your directory for working copies: .runs/executor-13/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:158-166)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 13 — variables of a finished function: „+ zmienna”, the list, the uses that will not work

- **Goal:** Beside „+ reguła” under the rules of a function, on its page on Programy, in an unfolded use there and in a map run, stands „+ zmienna”, which opens the choice of Slice 11 (`src/browser/view/variable-choice.tsx`) in the place of those rules: what is already a variable stands under its name and cannot be clicked, new ones are added, and each present use gets the initial value, so its program acts as before. The button stands off, with a sentence why, at ten variables and where nothing is to choose. The change goes to the function as a change of its content (`editFunction` with the variables beside the rules, which Slices 2 and 6 brought; `contentOf` in `function-editing.tsx` keeps the variables at every other edit of the rules too). On the page of a function stands the list „Zmienne”, as `m3a-w-funkcji.png` draws it: each with its name on `variable-field` and „rzecz” or „liczba”; there the name is changed, under the rules of To do 4, and the variable deleted; „Usuń” stands off with a sentence why while a rule uses it. In a map run a variable is only added and named at the adding. The sentence „Używają jej: …” goes on with the uses in which a rule will not work, for example „Nie zadziała: reguła 4 w programie Podstawowy mag (reguła 2.2) — patyk tu nie pasuje.”, and the same stands at „Zapisz w programie” for the other programs a save changes (the facts are those of `variable-edits.ts`, Slice 6). Each new sentence and row breaks a long name in itself. The walk covers To do 7, 8, 10 and 12, a function without variables included. Slice 6 left: `function-save-lines.tsx` (near line 45) neither shows `unfit` of `saveOutcome` nor passes it the discovered things; `contentOf` in `function-editing.tsx` drops the variables.
- **Change:** `src/browser/view/function-editing.tsx` · `src/browser/view/function-list.tsx` · `src/browser/view/variable-list.tsx` · `src/browser/view/variable-choice.tsx` · `src/browser/view/function-save-lines.tsx` · `src/browser/program-functions.css` · `tests/view/variable-list.test.mjs` · `tests/view/function-save-lines.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · src/browser/sim/variable-edits.ts (made by an earlier slice) · src/browser/view/variable-words.ts (made by an earlier slice) · `src/browser/view/program-head.tsx:425-479` FunctionHead · `tests/view/function-panel.mjs` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-175` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.runs/task-cycles/zmienne-w-funkcjach/task.md:37-37` To do, item 4 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:44-45` To do, items 7 and 8 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:49-51` To do, items 10-12 · .runs/refine/puste-miejsca/m3a-w-funkcji.png (to be looked at; outside the repository) · `foundations/decisions.md:10665-10679` D-1148 · Foundation entries, rows 5, 9, 15 and 21
- **Model:** same — several places of one screen with the shared choice
- **Risk:** none
- **Checks:** first the failing case that „+ zmienna” leaves every use acting as before; then `npm run build`, `node --test --test-concurrency=2 tests/view/variable-list.test.mjs tests/view/function-save-lines.test.mjs tests/view/function-list.test.mjs tests/view/function-editing.test.mjs tests/view/variable-choice.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`; the walk in a headless browser at 1280 × 720 and 360 × 740
- **Depends on:** Slice 6 · Slice 7 · Slice 8 · Slice 11 · Slice 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Gdy wpisana rzecz nie pasuje do reguły funkcji, w tym użyciu pomijana jest tylko ta reguła, z powodem „{rzecz} tu nie pasuje”, a zdanie przy użyciach funkcji je wskazuje. — D-1202, D-126
- Settlements to record, row 9 — Zmienną można dodać do gotowej funkcji, a jej dotychczasowe użycia działają bez zmian; usunąć można tylko taką, której nie używa żadna reguła funkcji. — D-1204, D-164
- Settlements to record, row 15 — Zmienne wybiera się, klikając rzeczy i liczby w samych regułach, przy tworzeniu funkcji i w gotowej funkcji. — D-1207, D-1142

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — a thing that does not fit passes over only that rule, with its reason, and the sentence of the uses names it — D-1202, D-126
- Foundation entries, row 9 — adding a variable to a finished function and deleting one — D-1204, D-164
- Foundation entries, row 15 — variables are chosen by clicking in the rules — D-1207, D-1142
- Foundation entries, row 21 — the page of a function: the list of its variables, the sentence of the uses that will not work — D-1148

## Foundation entries it names, at their current ranges (read each whole)

- D-126 — foundations/decisions.md:10017-10044
- D-164 — foundations/decisions.md:10261-10280
- D-1142 — foundations/decisions.md:10598-10615
- D-1148 — foundations/decisions.md:10697-10714
- D-1202 — foundations/decisions.md:10780-10794
- D-1204 — foundations/decisions.md:10814-10830
- D-1207 — foundations/decisions.md:10867-10883

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:37-37

4. Nazwę zmiennej podpowiada gra: „rzecz” albo „liczba”, a gdy jest zajęta, z pierwszym wolnym „(n)”. Gracz może ją zmienić. Nazwa nie może być pusta ani powtórzyć się w tej samej funkcji; wielkość liter się nie liczy. Długości nazwy nic nie ogranicza, jak przy funkcjach.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:44-45

7. Zmienną można dodać do gotowej funkcji przyciskiem „+ zmienna”, obok „+ reguła” pod regułami funkcji, na ekranie Programy i w przejściu. Wybór jest ten sam co w punkcie 3, na regułach funkcji; to, co już jest zmienną, stoi tam pod swoją nazwą i nie da się go kliknąć. Rzecz albo liczba, która stoi w regułach zwyczajnie, jest do wyboru także wtedy, gdy jest wartością innej zmiennej, i tworzy osobną. Każde dotychczasowe użycie dostaje wartość początkową, więc program działa bez zmian. Przy dziesięciu zmiennych albo bez niczego do wyboru przycisk jest nieaktywny, ze zdaniem dlaczego.
8. Na stronie funkcji na ekranie Programy stoi lista jej zmiennych. Tam zmienia się nazwę i usuwa zmienną. Usunąć można tylko taką, której nie używa żadna reguła funkcji; przy innej „Usuń” jest nieaktywne, ze zdaniem dlaczego. Do usunięcia nieużywana zmienna stoi w użyciach ze swoją wartością i bierze każdą odkrytą rzecz. W przejściu zmienną można tylko dodać i nazwać przy dodawaniu; pomyłkę cofa „Porzuć zmiany”.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:49-51

10. Zdanie „Używają jej: …” od razu wskazuje użycia, w których jakaś reguła funkcji nie zadziała, na przykład: „Nie zadziała: reguła 4 w programie Podstawowy mag (reguła 2.2) — patyk tu nie pasuje.” Mówi tylko o rzeczach, które nie pasują, a nie o mapie ani o postaci. W przejściu tak samo mówi zdanie przy „Zapisz w programie”, które wymienia inne programy; w bieżącym programie powód stoi przy regule.
11. Zmiana wartości w użyciu jest zmianą reguły: w przejściu działa tylko w nim, aż do „Zapisz w programie”, zeruje postęp przejścia i liczniki „Wykonano” tego użycia, a zapisana kasuje zapamiętane oceny tego programu. Dodanie, nazwanie i usunięcie zmiennej nie zeruje postępu, liczników ani ocen. Tak samo każda inna zmiana funkcji, po której reguły z wpisanymi wartościami zostają te same: liczy się to osobno dla każdego programu, a liczniki osobno dla każdego użycia. Zmienna dodana w przejściu jest jednak niezapisaną zmianą, którą cofa „Porzuć zmiany”.
12. Użycie ma zawsze dokładnie te zmienne, które ma jego funkcja. Gdy zapis z przejścia doda funkcji zmienną, użycia w innych programach dostają jej wartość początkową, a wartość zmiennej, której funkcja już nie ma, znika.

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

- `VariableChoice({ before, back, title, make, onMake, onGiveUp })` (`variable-choice.tsx`, Slice 11); `back` "Funkcja" for a finished function. Slice 11 counts in „Wybrane zmienne: n z 10” also the variables that were there before the choice. Slice 12's `useFunctionMaking` in `rule-panel.tsx` shows how the choice stands open and gives the focus back.
- `variable-edits.ts`: `choiceRefusal` (`tooMany`, `nothing`), `withVariableRenamed`, `variableDeleteRefusal`, `withoutVariable`; `function-uses.ts`: `unfitUses`; `function-copy.ts`: `saveOutcome(copy, programs, listed, discovered?)` gives `unfit`.
- A walk in the browser: `npm run local`, one browser on this computer at a time (check), headless, at least 6 GB free.
