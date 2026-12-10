# Handoff: executor-4, slice 4

You are the executor of slice 4 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `46753d1c38716e43f14530c21873ef44e2174ce8`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-4/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-4-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.

## Your slice, copied word for word from the plan

### Slice 4 — the functions of a joined condition in the simulation, not yet used by the program

- **Goal:** The simulation has the shape of a joined condition and its functions, tested alone, while the program still holds one condition per rule and group (Slice 5 puts them to use). The shape is Choice „one stored form”, copied: "The condition of a program rule and of a rule group is a condition of the closed list, stored as today, or a list `{ connective, parts }` whose `connective` is `all` („wszystkie”) or `any` („którykolwiek”) and whose `parts` are conditions of the closed list or such lists, its keys always in that order. At the top a condition of one row is that condition itself, never a list of it; a list at the top holds two parts or more, or one part that is itself a list. A list within a list is a bracket and holds one part or more. The check refuses an empty list, a top list of one condition of the closed list, a connective outside the data and a list deeper than the bound, and it rewrites nothing, so the editor stores only what the check gives back unchanged." The connectives follow Choice „connectives in the data”, copied: "The two connectives stand in `src/browser/sim/data/conditions.ts` as a list of their own beside `CONDITIONS`, not in it, each with the label of its half of the switch („wszystkie”, „którykolwiek”) and its word at the start of a line of a row („i”, „lub”); `program-closed-lists` keeps its words, and its test gains a kind the data do not list nested in a list." The bound follows Choice „depth bound”, copied: "The check refuses a condition whose lists stand more than 100 deep, the top list counting as the first, with the error of the check and never another; the bound is one exported constant of `src/browser/sim/programs.ts`, and an edit of the editor that would cross it changes nothing." So: `src/browser/sim/types.ts` gains the type of a list and of a joined condition (the existing `Condition`, a condition of the closed list, being one); `src/browser/sim/programs.ts` gains the exported check of a joined condition, which checks each condition of the closed list as the check does today and throws `ProgramCheckError` and nothing else for any value at any depth, a value far deeper than the bound included; `src/browser/sim/program.ts` gains whether a joined condition holds — a list „all” where every part holds, „any” where some part does, a condition of the closed list as `conditionHolds` gives; `src/browser/sim/understanding.ts` gains whether a joined condition lies in the repertoire — every condition of the closed list in it, with its target — and the first part outside it in the order the row reads, into brackets, named as `undiscoveredPart` names a condition and its target today (To do 4; Foundation entries, rows 6 and 7). None of them changes a value passed to it. `tests/invariants/test_simulation_inputs.py` lists the kinds of conditions its programs hold and lacks `itemAtLeast`, which Slice 2 added: where that list stands for every kind, as its comment says, it takes the new kind, with a condition of it among its values and its programs. The tests come first, in the new file `tests/sim/condition-tree.test.mjs`, each with its `decision:` line where it holds a sentence of the new entry (Foundation entries, row 1) or of the changed D-126 and D-127. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/programs.ts` ·
  `src/browser/sim/program.ts` · `src/browser/sim/understanding.ts` · `tests/sim/condition-tree.test.mjs` · `tests/invariants/test_simulation_inputs.py`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:30-30` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:41-41` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:108-112` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:166-172` Questions carried to cycle ·
  Foundation entries, rows 1, 6 and 7 · `foundations/decisions.md:8653-8709` D-23 ·
  `foundations/decisions.md:8898-8936` D-126; D-127 · `foundations/invariants.md:364-373` program-closed-lists ·
  `foundations/invariants.md:248-262` program-rule-pick · `foundations/invariants.md:226-234` simulation-inputs ·
  `foundations/glossary.md:53-63` program rule; rule group · `foundations/glossary.md:123-134` Understanding; repertoire ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` · `tests/sim/conditions.test.mjs:1-76`
- **Model:** same — the stored form, its one order of keys and the bound are what the saved game, the editor and every later slice rely on
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/condition-tree.test.mjs` first · `npm test -- tests/sim/condition-tree.test.mjs` ·
  `npm test -- tests/sim/conditions.test.mjs` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/invariants/test_simulation_inputs.py` ·
  `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 1, 6 and 7

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Warunek reguły i grupy z kilku warunków to lista z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. (entry D-491, foundations/decisions.md:9043-9073)
- row 10 — Symulacja pomija regułę programu, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, w całości, jak regułę z takim warunkiem. (entry D-126, foundations/decisions.md:8901-8929)
- row 11 — Symulacja pomija grupę reguł, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, razem ze wszystkimi jej regułami. (entry D-127, foundations/decisions.md:8930-8957)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:8653-8709` of the plan is now `foundations/decisions.md:8656-8713`
- `foundations/decisions.md:8898-8936` of the plan is now `foundations/decisions.md:8901-8957`
- `foundations/invariants.md:364-373` of the plan is now `foundations/invariants.md:364-374`
- `foundations/invariants.md:248-262` of the plan is now `foundations/invariants.md:248-263`
- `foundations/invariants.md:226-234` of the plan is now `foundations/invariants.md:226-235`
- `foundations/glossary.md:53-63` of the plan is now `foundations/glossary.md:53-64`
- `foundations/glossary.md:123-134` of the plan is now `foundations/glossary.md:123-135`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 1 (D-491, foundations/decisions.md:9043-9073): | (new) — How does a program rule join several conditions? — the projected entry whole, with the settlement of the lists with one connective and the bracket as a list in a list, the part of D-23's sentence „Conditions are chosen from a closed list, never written as expressions” with its *Verification*, *Rationale* and *Rejected*, its *Rejected* saying how a tree built from the closed list differs from an expression written as text (To do 9); *Relations* derives from D-23; its *Verification* names the invariants `program-rule-pick` and `program-closed-lists` | decision (new) | projected entry „How does a program rule join several conditions?”; *Settlements to record*, row 1 | Slices 4, 5, 6, 8 and 9; Slice 6 cites it in tests |
- row 6 (D-126, foundations/decisions.md:8901-8929): | D-126 — the simulation passes over a program rule of which any part of the condition, or the target of that part, lies outside the repertoire | decision change | *Settlements to record*, row 10 | Slices 4 and 5 |
- row 7 (D-127, foundations/decisions.md:8930-8957): | D-127 — the same for a rule group, with every program rule it holds | decision change | *Settlements to record*, row 11 | Slices 4 and 5 |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 30-30:

1. Warunek reguły programu i warunek grupy reguł to jeden warunek z zamkniętej listy albo lista warunków z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której każda pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. Gracz składa go w edytorze programu z listy i nigdy nie wpisuje go jako tekstu (projektowany wpis „How does a program rule join several conditions?”; pytanie 1). Sprawdzenie programu odrzuca listę pustą — warunek nigdy nie zostaje pusty — a przyjmuje nawias o tym samym łączniku co lista, w której stoi, oraz „Zawsze”, powtórzony warunek i warunki sprzeczne w jednej liście: sprawdza tylko, czy każda pozycja należy do zamkniętej listy (D-23). Edytor nie ogranicza głębokości nawiasów; program tak głęboki, że kod go nie przeczyta, sprawdzenie odrzuca jak każdy program wadliwy, zamiast się wywrócić. Reguły stworzeń (`src/browser/sim/data/creatures.ts`) zostają przy jednym warunku — projektowany wpis mówi tylko o regule programu i grupie reguł.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 41-41:

4. Postać wybiera regułę i grupę według całego warunku: reguła albo grupa jest spełniona, gdy spełnione jest całe wyrażenie, a znaki stanu (D-308) i powód reguły, która nie może ruszyć (D-310), liczą cały warunek. Regułę albo grupę, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, symulacja pomija w całości, jak dziś regułę i grupę z takim warunkiem (D-126, D-127) (pytanie 8). Znaki stanu idą za D-308 bez zmiany jego słów: taka reguła świeci na bursztynowo z powodem „jeszcze nieodkryte: {nazwa}”, gdzie {nazwa} to pierwsza część poza repertuarem w kolejności, w jakiej czyta się wiersz, w głąb nawiasów (jak dziś `undiscoveredPart` w `src/browser/sim/understanding.ts`); taka grupa liczy się jak grupa, której warunek nie jest spełniony — jej pasek i paski wszystkich jej reguł są ciemne, bez powodu.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 70-74:

- Pytanie 1 (pytanie planu: „Jak edytor programu pokazuje wyrażenie warunków z łącznikami i nawiasami i jak gracz je buduje, czytelnie i wygodnie, także na telefonie?” — rozstrzygają je razem pytania 1, 2 i 3): jak gracz składa warunek z kilku warunków w oknie reguły i w oknie grupy?
  - Answer: listy warunków z jednym łącznikiem. Warunek to lista warunków, nad którą gracz wybiera „wszystkie” (AND) albo „którykolwiek” (OR); każda pozycja listy to jeden warunek z dzisiejszego wyboru (warunek → liczba → cel) albo kolejna taka lista — to jest nawias. W oknie pole „Warunek” staje się listą: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, z których każdy otwiera dzisiejszy wybór, „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej. Na jednym poziomie nie da się zmieszać AND i OR, więc gracz nie uczy się kolejności działań — nawias stoi dokładnie tam, gdzie zmienia się łącznik. Koszt: nowy kształt warunku w programie, w zapisie gry i w programach wzorcowych, przebudowane pole warunku w oknie reguły i grupy, zmiana D-23, D-288 i D-306. Słaby punkt, który pytanie podało: „A i B lub C” trzeba od razu rozpisać na „(A i B) lub C” albo „A i (B lub C)”, jednym dotknięciem więcej; każdy poziom nawiasu zabiera wcięcie, więc przy 360 px głęboki nawias zwęża wiersze (ile poziomów mieści się czytelnie — niezmierzone).
  - Not chosen:
    - wyrażenie z klocków: warunki, między każdymi dwoma łącznik „i” albo „lub” (dotknięcie przełącza), nawiasy „(” „)” jako osobne klocki, które gracz wstawia, „i” wiąże mocniej niż „lub” — „Koszt: to, co w a, i reguła kolejności, której gracz nie widzi na ekranie („A lub B i C” znaczy „A lub (B i C)”); wstawianie i przesuwanie nawiasów palcem przy 360 px i sprawdzanie nawiasów bez pary. Cofnięcie później: drogie, jak w a.”
  - Source: doradca dnia w imieniu Mariusza, z jego ustalenia, 2026-12-10, odpowiedź na pakiet rundy 1 doprecyzowania Projektu 3: „WSZYSTKIE REKOMENDACJE I WSZYSTKIE ODPOWIEDZI Z CZĘŚCI C PRZYJĘTE, POZA: […]” — tego pytania (T6 Q1) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 108-112:

- Pytanie 8: co robi reguła albo grupa, której warunek złożony ma część poza repertuarem postaci?
  - Answer: cała reguła albo grupa jest pominięta, gdy którakolwiek część warunku leży poza repertuarem; cykl wpisuje to czytanie w zdania D-126 i D-127, żeby słowo „condition” nie czytało się na dwa sposoby; D-308 i D-310 zostają przy swoich słowach, bo reguła z taką częścią warunku jest regułą poza repertuarem. Przykład z pytania: reguła „Energia natury poniżej 30 lub Temperatura poniżej 36,5 °C → Otul”, gdy gracz nie odkrył „Energia natury poniżej” — postać pomija całą regułę, a reguła świeci na bursztynowo z powodem „jeszcze nieodkryte: Energia natury poniżej”, choć jest zimno. Słaby punkt, który pytanie podało: reguła z „lub” przestaje działać w całości przez jedną część warunku poza repertuarem, także gdy reszta by wystarczyła; dopóki warunki nie zależą od archetypu, trafia to tylko przy programach wciągniętych z poprzedniego zapisu, a przy drodze c pytania Q7 zadania 4 (filtr warunków po archetypie) już w jednej grze.
  - Not chosen:
    - część poza repertuarem liczy się jako niespełniona, reszta działa — „Koszt: zmiana zdań D-126 i D-127, znaków stanu (kiedy bursztyn i z jakim powodem, D-308, D-310) i niezmiennika program-rule-pick; reguła z „i” i tak nie ruszy, a z „lub” ruszy. Cofnięcie później: tanie.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q8) nie ma wśród wyjątków, więc przyjęta droga polecana a.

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
