# Handoff — slice 12, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-12-report.md
- Your directory for working copies: .runs/executor-12/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:148-156)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 12 — „Zrób z tego funkcję” opens the choice

- **Goal:** After „Zrób z tego funkcję”, on Programy and in a map run, the choice of variables (`src/browser/view/variable-choice.tsx`, which Slice 11 made, with the acts that carry the chosen content) stands in the place of the editing of the group, on the rules of the group. „Utwórz funkcję” makes the function with the variables chosen, or a plain one where none is, and leaves the player where „Zrób z tego funkcję” leaves them today; „Anuluj”, „← Grupa” and Escape leave the group as it was, back in its editing, with the focus on „Zrób z tego funkcję”. Nothing of the condition of the group stands in the choice. A group whose rules hold no thing and no number makes the function at once, as today. Choice 8, word for word: "Whether the choice stands open is a state of the rule panel, and for „+ zmienna” of the list of the function's rules; `open-rule.ts` does not change." The present cases of `tests/view/function-make.test.mjs` that click the button go through the choice. `src/browser/view/rule-editing.tsx` is changed by another task at the same time, so its change stays to the act of the one button. With this slice a player can make a variable, so its walk covers To do 3 and 4 and the criterion of the touch (lines 29-37 and 62 of the task) and also what Slices 8 and 10 left it: To do 5, 6 and 13 and the first point of To do 9 (lines 38-43, 47 and 52); in the walk at 360 × 740 the boxes of the touch targets are measured in the browser, two places side by side in one rule included.
- **Change:** `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-editing.tsx` · `tests/view/function-make.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/view/rule-panel.tsx:323-367` RulePanelViewProps · `src/browser/view/rule-panel.tsx:435-590` RulePanelView · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-175` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.runs/task-cycles/zmienne-w-funkcjach/task.md:29-43` To do, items 3-6 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:47-47` To do, item 9 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:52-52` To do, item 13 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:62-62` Acceptance criteria · `foundations/decisions.md:10576-10590` D-1142 · Foundation entries, row 15
- **Model:** same — the walk covers four slices
- **Risk:** none
- **Checks:** first the failing case that the button opens the choice and „Anuluj” changes nothing; then `npm run build`, `node --test --test-concurrency=2 tests/view/function-make.test.mjs tests/view/variable-choice.test.mjs tests/view/rule-editing.test.mjs tests/view/program-panel.test.mjs`, `node tests/quality/eslint-size-rules.mjs`, `python -B .the-way/elements/common/foundation_check.py`; the walk in a headless browser at 1280 × 720 and 360 × 740
- **Depends on:** Slice 9 · Slice 10 · Slice 11

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 15 — Zmienne wybiera się, klikając rzeczy i liczby w samych regułach, przy tworzeniu funkcji i w gotowej funkcji. — D-1207, D-1142

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — variables are chosen by clicking in the rules — D-1207, D-1142

## Foundation entries it names, at their current ranges (read each whole)

- D-1142 — foundations/decisions.md:10598-10615
- D-1207 — foundations/decisions.md:10867-10883

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:29-43

3. Po „Zrób z tego funkcję” gracz wybiera, które rzeczy i liczby z reguł grupy stają się zmiennymi, nazywa je i tworzy funkcję albo rezygnuje, a wtedy grupa zostaje bez zmian. Wybór stoi w miejscu edycji grupy, jak na `m2b-poprawiona.png` i `m2b-poprawiona-telefon.png`:
   - Widać reguły grupy, a rzeczy i liczby, które można wybrać, są podkreślone. Kliknięcie robi z nich zmienną, a w regułach od razu stoi tam jej nazwa, wyraźnie zaznaczona.
   - Pod regułami każda wybrana zmienna ma pole nazwy z podpisem, czego dotyczy, na przykład „Nazwa dla: Jagoda”, a przy liczbie „Nazwa dla: Zapas · Jagoda, 3 szt.”. Obok stoi „Cofnij wybór”; ponowne kliknięcie w regule robi to samo.
   - Na telefonie każdy cel dotyku ma co najmniej 48 × 48 px, więc reguły stoją tu luźniej niż na liście.
   - Wybrana rzecz staje się zmienną wszędzie w regułach grupy. Liczba staje się nią wszędzie tam, gdzie stoi w warunku tego samego rodzaju, o tej samej rzeczy i z tą samą wartością.
   - Rzeczy i liczb z warunku samej grupy tu nie ma, bo ten warunek przechodzi do reguły w programie.
   - Jedenastej zmiennej nie da się wybrać, a zdanie mówi dlaczego.
   - Bez żadnego wyboru powstaje funkcja taka jak dziś. Grupa, której reguły nie mają rzeczy ani liczb, pomija ten krok.
4. Nazwę zmiennej podpowiada gra: „rzecz” albo „liczba”, a gdy jest zajęta, z pierwszym wolnym „(n)”. Gracz może ją zmienić. Nazwa nie może być pusta ani powtórzyć się w tej samej funkcji; wielkość liter się nie liczy. Długości nazwy nic nie ogranicza, jak przy funkcjach.
5. W edycji reguły, która używa funkcji, pod czynnością stoi część „Zmienne”: każda z nazwą i wartością, którą można zmienić. Wygląd pokazuje `m4-wypelnianie.png` (zob. Context).
   - Przy rzeczy widać tylko te, które gracz odkrył i które pasują do każdego miejsca, w którym zmienna stoi w regułach funkcji. Za „Zbierz” nie da się wybrać opatrunku.
   - W trakcie przejścia rzecz, która musi leżeć na mapie, a jej tam nie ma, jest wyszarzona z powodem „nie ma go na tej mapie”. Wartość, którą użycie już ma, zostaje. To jedyny powód wyszarzenia: rzecz, której ta postać nie umie zrobić, da się wybrać, a regułę gra pomija jak dziś, z powodem.
   - Liczba ma jednostkę, zakres i krok warunku, do którego należy.
   - Warunek reguły nie podpowiada wartości.
6. Funkcja dopiero co wybrana w regule ma w zmiennych to, co stało w regułach, gdy zmienna powstała, czyli wartość początkową. Gdy ta rzecz nie pasuje już do reguł funkcji albo nie ma jej w grze, wchodzi pierwsza pasująca, którą gracz odkrył; gdy nie ma żadnej pasującej, wartość początkowa zostaje.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:47-47

   - Gdy po zmianie funkcji rzecz wpisana w którymś użyciu nie pasuje do reguły, gra pomija w tym użyciu tylko tę regułę i podaje powód „{rzecz} tu nie pasuje”, na przykład „patyk tu nie pasuje”. Powód stoi przy tej regule po rozwinięciu i na zwiniętym wierszu użycia, na ekranie Programy i w przejściu. Na zwiniętym wierszu stoi zawsze, także gdy inna reguła funkcji działa; gdy takich reguł jest kilka, stoi powód pierwszej od góry. Wartość zostaje, aż gracz ją zmieni.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:52-52

13. Wiersz reguły z funkcją pokazuje jej wartości zaraz za nazwą, w kolejności zmiennych, a liczbę z jednostką: „Przerób — Patyk · Szczapa · 3 szt.”, jak na `m1a-wiersz.png` i `m1a-telefon.png`. Przy więcej niż trzech zmiennych zwinięty wiersz podaje trzy pierwsze wartości i „+ {n} więcej”, a wszystkie, z nazwami zmiennych, widać po rozwinięciu i w edycji reguły. Tak samo czyta się zdanie w edycji reguły. Po rozwinięciu w programie reguły funkcji stoją z wpisanymi wartościami, a wartości z tego użycia są podkreślone. Na stronie funkcji zamiast wartości stoją nazwy zmiennych na turkusowym polu, jak na `m3a-w-funkcji.png`. Tak samo wygląda nazwa na ekranie wyboru z punktu 3.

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

- Slice 11: `variable-choice.tsx` exports `VariableChoice({ before, back, title, make, onMake, onGiveUp })`. `before` is `groupContent(group)` (`variable-edits.ts`), read once when the choice opens; `back` is "Grupa" or "Funkcja" (`RuleEditingBar` takes "Grupa"); `onMake(content)` gets the content with trimmed names, the content of `before` where nothing is chosen; `onGiveUp()` answers the bar button, „Anuluj” and Escape. It takes the focus to the bar button as it opens; giving focus somewhere when it closes is the caller's. `PanelActions.makeFunction(groupId, chosen?)` and the two controls take the content. A group with no thing and no number makes the function at once: `choiceRefusal(content) === "nothing"` tells it, the component does not do that itself.
- Slice 10: under the action of a using rule stands „Zmienne” (`variable-values.tsx`).
- Slice 9: the edits of the panel are in `rule-panel-edits.ts`; `RulePanelView` has at most 200 lines.

## Walk

Your walk covers To do 3, 4, 5, 6 and 13, the first point of 9, and the touch criterion at 360 x 740. Run the game as .claude/skills/loop2-play/SKILL.md gives, one browser on this computer at a time (another session may use one: check), headless, with at least 6 GB free.
