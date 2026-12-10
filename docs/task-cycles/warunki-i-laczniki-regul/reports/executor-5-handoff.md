# Handoff: executor-5, slice 5

You are the executor of slice 5 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `7b748c7d3f2b8fefb3f1f1b61a78608934efcf77`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-5/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-5-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.

## Your slice, copied word for word from the plan

### Slice 5 — a program holds a joined condition

- **Goal:** The condition of a program rule and of a rule group is the joined condition Slice 4 gave the simulation (Choice „one stored form”, copied: "The condition of a program rule and of a rule group is a condition of the closed list, stored as today, or a list `{ connective, parts }` whose `connective` is `all` („wszystkie”) or `any` („którykolwiek”) and whose `parts` are conditions of the closed list or such lists, its keys always in that order. At the top a condition of one row is that condition itself, never a list of it; a list at the top holds two parts or more, or one part that is itself a list. A list within a list is a bracket and holds one part or more. The check refuses an empty list, a top list of one condition of the closed list, a connective outside the data and a list deeper than the bound, and it rewrites nothing, so the editor stores only what the check gives back unchanged."). Slice 4 brought the type of a joined condition, its check, whether it holds, whether it lies in the repertoire and its first part outside it. This slice puts them to use: `ProgramRule` and `RuleGroup` hold a joined condition, the creatures' rules keep one condition of the closed list; `checkProgram` checks it; the pick, the combat pick and what the program shows beside its rules (`judgeProgram`) judge the whole condition (To do 4); a rule or group of which any part of the condition or its target lies outside the repertoire is passed over whole (Foundation entries, rows 6 and 7), the rule showing amber with „jeszcze nieodkryte: {nazwa}”, the name of its first part outside the repertoire in the order the row reads, into brackets, and the group dark with its rules dark and no reason, D-308 and D-310 keeping their words; the hint that looks for the rule „Zawsze → Eksploruj” reads a bare „Zawsze”. The browser view is changed only as far as it has to be to build and to keep every test it has green: `conditionSentence` of `src/browser/view/rule-sentence.ts` takes a joined condition and words a list as one string — the sentence of each part, the word of the connective („i”, „lub”) between two parts, a bracket in parentheses — so that the chronicle's entry of a changed rule and the list of rules that did not fire in the end window read it from that one function (To do 3; Slice 8 tests them); the edits of `src/browser/view/condition-edits.ts` change nothing where the condition they address is a list, the window of a rule shows no field of a condition that is a list, and `ruleFields` and `conditionFields` give none for it (Slices 8, 9 and 10 replace this). The tests come first, in the new file `tests/sim/joined-program.test.mjs`: `setProgram` taking a rule and a group with a joined condition, a bracket of one part included, as offered, and refusing an empty list, a top list of one condition of the closed list, a connective outside the data, a list over the bound and a kind the data do not list standing in a list; the pick taking a rule only where its whole condition holds, for „all”, „any” and a bracket, in a free minute and in a combat turn; a part outside the repertoire passing over the whole rule and the whole group; the signs of a rule and a group with such a part. No player can build a joined condition before Slice 9, so the walk of To do 1 and To do 4 is left to Slice 9.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/program.ts` ·
  `src/browser/sim/understanding.ts` · `src/browser/sim/combat.ts` · `src/browser/view/condition-edits.ts` · `src/browser/view/program-editor.ts` ·
  `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-sentence.ts` · `tests/sim/joined-program.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-30` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:40-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:108-112` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:159-163` Context ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  Foundation entries, rows 1, 6 and 7 · `foundations/decisions.md:8898-8936` D-126; D-127 ·
  `foundations/decisions.md:10854-10937` D-308 · `foundations/decisions.md:10980-11023` D-310 ·
  `foundations/invariants.md:248-262` program-rule-pick · `foundations/invariants.md:1228-1236` rule-state-from-pick ·
  `foundations/invariants.md:226-234` simulation-inputs · `foundations/glossary.md:53-63` program rule; rule group ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1463-1547` Program editor ·
  `tests/sim/rule-signs.test.mjs:1-97` · `src/browser/sim/combat.ts:30-80`
- **Model:** same — a change of a type that every part reading a program follows, the simulation and the view together
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/joined-program.test.mjs` first · `npm test -- tests/sim/joined-program.test.mjs` ·
  `npm test -- tests/sim/condition-tree.test.mjs` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` ·
  `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/copy.test.mjs` ·
  `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` ·
  `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/chronicle-entries.test.mjs` ·
  `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/invariants/test_program_rule_pick.py` ·
  `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 1 · Slice 3 · Slice 4

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Warunek reguły i grupy z kilku warunków to lista z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. (entry D-491, foundations/decisions.md:9043-9073)
- row 10 — Symulacja pomija regułę programu, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, w całości, jak regułę z takim warunkiem. (entry D-126, foundations/decisions.md:8901-8929)
- row 11 — Symulacja pomija grupę reguł, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, razem ze wszystkimi jej regułami. (entry D-127, foundations/decisions.md:8930-8957)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:8898-8936` of the plan is now `foundations/decisions.md:8901-8957`
- `foundations/decisions.md:10854-10937` of the plan is now `foundations/decisions.md:10955-11039`
- `foundations/decisions.md:10980-11023` of the plan is now `foundations/decisions.md:11081-11125`
- `foundations/invariants.md:248-262` of the plan is now `foundations/invariants.md:248-263`
- `foundations/invariants.md:1228-1236` of the plan is now `foundations/invariants.md:1228-1237`
- `foundations/invariants.md:226-234` of the plan is now `foundations/invariants.md:226-235`
- `foundations/glossary.md:53-63` of the plan is now `foundations/glossary.md:53-64`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 1 (D-491, foundations/decisions.md:9043-9073): | (new) — How does a program rule join several conditions? — the projected entry whole, with the settlement of the lists with one connective and the bracket as a list in a list, the part of D-23's sentence „Conditions are chosen from a closed list, never written as expressions” with its *Verification*, *Rationale* and *Rejected*, its *Rejected* saying how a tree built from the closed list differs from an expression written as text (To do 9); *Relations* derives from D-23; its *Verification* names the invariants `program-rule-pick` and `program-closed-lists` | decision (new) | projected entry „How does a program rule join several conditions?”; *Settlements to record*, row 1 | Slices 4, 5, 6, 8 and 9; Slice 6 cites it in tests |
- row 6 (D-126, foundations/decisions.md:8901-8929): | D-126 — the simulation passes over a program rule of which any part of the condition, or the target of that part, lies outside the repertoire | decision change | *Settlements to record*, row 10 | Slices 4 and 5 |
- row 7 (D-127, foundations/decisions.md:8930-8957): | D-127 — the same for a rule group, with every program rule it holds | decision change | *Settlements to record*, row 11 | Slices 4 and 5 |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 30-30:

1. Warunek reguły programu i warunek grupy reguł to jeden warunek z zamkniętej listy albo lista warunków z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której każda pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. Gracz składa go w edytorze programu z listy i nigdy nie wpisuje go jako tekstu (projektowany wpis „How does a program rule join several conditions?”; pytanie 1). Sprawdzenie programu odrzuca listę pustą — warunek nigdy nie zostaje pusty — a przyjmuje nawias o tym samym łączniku co lista, w której stoi, oraz „Zawsze”, powtórzony warunek i warunki sprzeczne w jednej liście: sprawdza tylko, czy każda pozycja należy do zamkniętej listy (D-23). Edytor nie ogranicza głębokości nawiasów; program tak głęboki, że kod go nie przeczyta, sprawdzenie odrzuca jak każdy program wadliwy, zamiast się wywrócić. Reguły stworzeń (`src/browser/sim/data/creatures.ts`) zostają przy jednym warunku — projektowany wpis mówi tylko o regule programu i grupie reguł.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 40-41:

3. Wiersz reguły i nagłówek grupy w liście reguł, na ekranie Programy i na ekranie przejścia, pokazują warunek z kilku warunków tak: każdy warunek w osobnej linii, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami — np. „Mam co najmniej 5 szt. · Patyk / i Mam co najmniej 2 szt. · Jagoda / i Mam co najmniej 1 szt. · Kieł wilka / → Wytwórz — Nóż z kła” (ukośnik = nowa linia). Wpis kroniki o zmianie reguły (D-342) podaje to samo zdanie jednym ciągiem (pytanie 2), ze słowami łączników i z nawiasami; tak samo jednym ciągiem stoi reguła na liście reguł, które w przejściu nie ruszyły (`unfiredRules` w `src/browser/view/end-window-lines.ts`), a oba zdania daje jedna funkcja.
4. Postać wybiera regułę i grupę według całego warunku: reguła albo grupa jest spełniona, gdy spełnione jest całe wyrażenie, a znaki stanu (D-308) i powód reguły, która nie może ruszyć (D-310), liczą cały warunek. Regułę albo grupę, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, symulacja pomija w całości, jak dziś regułę i grupę z takim warunkiem (D-126, D-127) (pytanie 8). Znaki stanu idą za D-308 bez zmiany jego słów: taka reguła świeci na bursztynowo z powodem „jeszcze nieodkryte: {nazwa}”, gdzie {nazwa} to pierwsza część poza repertuarem w kolejności, w jakiej czyta się wiersz, w głąb nawiasów (jak dziś `undiscoveredPart` w `src/browser/sim/understanding.ts`); taka grupa liczy się jak grupa, której warunek nie jest spełniony — jej pasek i paski wszystkich jej reguł są ciemne, bez powodu.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 108-112:

- Pytanie 8: co robi reguła albo grupa, której warunek złożony ma część poza repertuarem postaci?
  - Answer: cała reguła albo grupa jest pominięta, gdy którakolwiek część warunku leży poza repertuarem; cykl wpisuje to czytanie w zdania D-126 i D-127, żeby słowo „condition” nie czytało się na dwa sposoby; D-308 i D-310 zostają przy swoich słowach, bo reguła z taką częścią warunku jest regułą poza repertuarem. Przykład z pytania: reguła „Energia natury poniżej 30 lub Temperatura poniżej 36,5 °C → Otul”, gdy gracz nie odkrył „Energia natury poniżej” — postać pomija całą regułę, a reguła świeci na bursztynowo z powodem „jeszcze nieodkryte: Energia natury poniżej”, choć jest zimno. Słaby punkt, który pytanie podało: reguła z „lub” przestaje działać w całości przez jedną część warunku poza repertuarem, także gdy reszta by wystarczyła; dopóki warunki nie zależą od archetypu, trafia to tylko przy programach wciągniętych z poprzedniego zapisu, a przy drodze c pytania Q7 zadania 4 (filtr warunków po archetypie) już w jednej grze.
  - Not chosen:
    - część poza repertuarem liczy się jako niespełniona, reszta działa — „Koszt: zmiana zdań D-126 i D-127, znaków stanu (kiedy bursztyn i z jakim powodem, D-308, D-310) i niezmiennika program-rule-pick; reguła z „i” i tak nie ruszy, a z „lub” ruszy. Cofnięcie później: tanie.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q8) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 159-163:

- Podpowiedź samouczka o wyborze reguły („Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.”, `src/browser/sim/data/hints.ts`) zostaje prawdziwa przy warunku złożonym.
- Miejsca kodu, które czytają warunek reguły, a których nie wymieniają punkty *To do* (`origin/main` 432adf8d): lista reguł, które nie ruszyły, `src/browser/view/end-window-lines.ts:173` (`ruleSentence`); reguły stworzeń z tym samym typem `Condition` — `src/browser/sim/data/creatures.ts:6` i `conditionText` w `src/browser/view/combat-line.ts:60`, `:80`; podpowiedź, która szuka reguły „Zawsze → Eksploruj”, `src/browser/sim/understanding.ts:700` (`rule.condition.kind === "always"`); `reconcileCounts` w `src/browser/sim/programs.ts:352-353`, które porównuje warunki przez `JSON.stringify`, więc lista warunków budowana z inną kolejnością kluczy zeruje „Wykonano n×”; test niezmiennika `tests/invariants/test_program_closed_lists.py:18-23`, który zawodzi, gdy klucze `CONDITIONS` różnią się od listy w nim wypisanej — nowy warunek „Mam co najmniej” to krok fundamentu dla tego testu.
- Okno reguły zna dziś pola bez adresu wiersza: `RuleField` i `fieldAfter` (`src/browser/view/program-editor.ts:627-629`, `:859-865`) i `RulePanelOpen.field` (`src/browser/view/rule-panel.tsx:86-89`). Pasek grupy nie niesie powodu: `ConditionBar` (`src/browser/sim/program.ts:795`), grupa poza repertuarem dostaje `"unmet"` razem ze swoimi regułami (`:867-872`). Wyszarzenie „nie znasz jeszcze celu” daje `conditionPick` tylko „Tu leży mniej niż” i „Zapas poniżej” (`program-editor.ts:672-700`).
- Zapis gry przyjmuje program tylko wtedy, gdy jest dokładnie tym, co sprawdzenie programu z niego odbuduje (`checkProgram`, potem `matches`, `src/browser/sim/saved-game.ts:306-315`); błąd inny niż `ProgramCheckError` sprawdzenie rzuca dalej (`saved-game.ts:312-313`, `src/browser/sim/previous-programs.ts:215-217`).
- Test „the window is a dialog named by its heading, not modal, …” w `tests/view/rule-window.test.mjs` (około linii 221–262, `origin/main` 432adf8d) cytuje zdanie D-288 o układzie komputera i sprawdza, że pasek `.rule-panel-bar` — strzałki „W górę”, „W dół” i „Usuń” reguły (`src/browser/view/rule-window.tsx`, około linii 414–436) — nie jest rysowany w układzie komputera. Serię zeruje `withCopyProgram` (`src/browser/sim/programs.ts`, około linii 720), a wpis kroniki daje `src/browser/view/chronicle-entries.ts` (około linii 264); oba porównują zapisane dane (`sameData`, „arrays in order”), nie zdanie reguły, więc przestawienie wierszy warunku jest dla nich zmianą.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 166-172:

## Questions carried to cycle

- Kształt warunku złożonego w programie, w zapisie gry i w programach wzorcowych oraz nowy numer wersji zapisu (D-206) — wybór cyklu, w granicach:
  - edytor, sprawdzenie programu, zdanie reguły i porównanie „ta sama reguła” (`sameData`, `reconcileCounts`) zgadzają się co do jednej postaci każdego warunku; edytor zapisuje tylko to, co sprawdzenie odbuduje bez zmiany, bo inaczej zapis gry zostaje odrzucony i gra zaczyna się od nowa (D-206);
  - czynność edytora, po której warunek czyta się i działa tak samo, nie jest zmianą reguły — nie zeruje serii (D-131) ani licznika „Wykonano n×” (D-93) i nie daje wpisu kroniki; dlatego lista z jednym warunkiem albo nie zostaje w programie, albo nie ma przełącznika „wszystkie / którykolwiek” (makieta stawia przełącznik tylko nad listą z co najmniej dwiema pozycjami);
  - lista warunków ma zawsze tę samą kolejność kluczy;
  - jedna postać obowiązuje też na najwyższym poziomie: warunek z jednego wiersza i lista z jednym wierszem na najwyższym poziomie czytają się tak samo, więc w programie stoi tylko jedna z tych postaci (którą — wybór cyklu); nawias z jednym wierszem zostaje nawiasem i czyta się „(…)”, więc jest inną postacią niż sam wiersz, a jego dodanie albo zdjęcie jest zmianą reguły.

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
