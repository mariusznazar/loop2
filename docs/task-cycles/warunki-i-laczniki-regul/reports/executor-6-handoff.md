# Handoff: executor-6, slice 6

You are the executor of slice 6 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `f1072dd2c11581077c8eea50ff3ff6d5c266f873`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-6/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-6-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Since Slice 5, `tests/sim/joined-program.test.mjs` is listed in `stryker.config.json` already.
- What the agent of the plan's *Foundation entries* left to your slice, word for word from its report:

- **Slice 6 (D-23).** D-23 and D-491 both hold „Conditions are chosen from a closed list, never written as expressions” until it. What moved and is to leave D-23: that part of the sentence; in *Verification* the clause „For a condition written as an expression, since a sentence of this decision naming what a kind of condition may take would also bind which kinds the closed list holds, which this decision leaves open” and the examples of the condition picker, of the temperature 36.5, of the text field and of the formula; in *Rationale* „and the conditions are chosen from a list, never written as expressions”; in *Rejected* „conditions written as expressions — …”.

- The 5 errors of `foundation_check.py` at your base:
  - tests/view/item-at-least-editor.test.mjs:66: the quotation stands in no binding sentence of `D-423`
  - tests/view/item-at-least-editor.test.mjs:80: the quotation stands in no binding sentence of `D-423`
  - tests/view/item-at-least-editor.test.mjs:150: the quotation stands in no binding sentence of `D-423`
  - tests/view/item-at-least-editor.test.mjs:190: the quotation stands in no binding sentence of `D-290`
  - tests/view/item-at-least-editor.test.mjs:207: the quotation stands in no binding sentence of `D-376`

## Your slice, copied word for word from the plan

### Slice 6 — D-23 hands its part to the new entry, and the checks of the invariants reach a joined condition

- **Goal:** D-23 changes as Foundation entries, row 2 gives (To do 9): the part of its sentence that the new entry (Foundation entries, row 1) now holds leaves it, with what of its *Verification*, *Rationale* and *Rejected* went with it, and the sentence of its *Rationale* „A rule group gives what a flat list cannot — two conditions joined, since the condition of a rule is single” is rewritten; „rule groups stand one level deep” stays. It is written through the project skill `the-way-record-decision`, as `.the-way/task-cycle/skill/foundation_step.md` gives, in the same slice as the test that quotes the sentence: `tests/sim/program.test.mjs` quotes „Conditions are chosen from a closed list, never written as expressions, rule groups stand one level deep”, and its line `decision:` goes with the words (to D-23's new words, or to the new entry where the test holds what moved there), as does every other quotation the foundation check reports. The checks of the two invariants the new entry names reach a joined condition, their words kept (Choice „connectives in the data”, copied: "The two connectives stand in `src/browser/sim/data/conditions.ts` as a list of their own beside `CONDITIONS`, not in it, each with the label of its half of the switch („wszystkie”, „którykolwiek”) and its word at the start of a line of a row („i”, „lub”); `program-closed-lists` keeps its words, and its test gains a kind the data do not list nested in a list."): `tests/invariants/test_program_closed_lists.py` offers and loads a program whose unlisted kind stands in a list, at the top and in a bracket, of a rule and of a group, and a valid program holding a joined condition taken in as offered; `tests/invariants/test_program_rule_pick.py` gains cases of a rule and a group with a joined condition, one of whose parts lies outside the repertoire. Two failures stand on this slice's base, left by earlier slices, and this slice removes them: `tests/quality/test_mutation_test_selection.py` fails because `stryker.config.json` does not list `tests/sim/item-at-least.test.mjs` (every test file of `tests/sim/` but `rules.test.mjs` stands in its list), and `foundation_check.py` reports 5 quotations of `tests/view/item-at-least-editor.test.mjs` that stand in no binding sentence of D-423, D-290 and D-376 (a `decision:` line quotes a binding sentence of the entry word for word). Nothing a user sees changes, so the slice has no walk.
- **Change:** `foundations/decisions.md` · `tests/sim/program.test.mjs` · `tests/invariants/test_program_closed_lists.py` ·
  `tests/invariants/test_program_rule_pick.py` · `stryker.config.json` · `tests/view/item-at-least-editor.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:55-60` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:70-74` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:182-182` Decisions in play ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:209-209` Decisions in play ·
  Foundation entries, rows 1 and 2 · `foundations/decisions.md:8653-8709` D-23 ·
  `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:248-262` program-rule-pick ·
  `foundations/glossary.md:53-57` program rule · `.the-way/task-cycle/skill/foundation_step.md` ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `tests/invariants/program_fixture.py`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/invariants/test_program_closed_lists.py` · `npm test -- tests/invariants/test_program_rule_pick.py` ·
  `npm test -- tests/view/item-at-least-editor.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py`
- **Depends on:** Slice 5 · Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Warunek reguły i grupy z kilku warunków to lista z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. (entry D-491, foundations/decisions.md:9043-9073)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:8653-8709` of the plan is now `foundations/decisions.md:8656-8713`
- `foundations/invariants.md:364-373` of the plan is now `foundations/invariants.md:364-374`
- `foundations/invariants.md:248-262` of the plan is now `foundations/invariants.md:248-263`
- `foundations/glossary.md:53-57` of the plan is now `foundations/glossary.md:53-58`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 1 (D-491, foundations/decisions.md:9043-9073): | (new) — How does a program rule join several conditions? — the projected entry whole, with the settlement of the lists with one connective and the bracket as a list in a list, the part of D-23's sentence „Conditions are chosen from a closed list, never written as expressions” with its *Verification*, *Rationale* and *Rejected*, its *Rejected* saying how a tree built from the closed list differs from an expression written as text (To do 9); *Relations* derives from D-23; its *Verification* names the invariants `program-rule-pick` and `program-closed-lists` | decision (new) | projected entry „How does a program rule join several conditions?”; *Settlements to record*, row 1 | Slices 4, 5, 6, 8 and 9; Slice 6 cites it in tests |
- row 2 (D-23, foundations/decisions.md:8656-8713): | D-23 — the part of its sentence that moved to the new entry leaves it, with what of its *Verification*, *Rationale* and *Rejected* went with it; the sentence of its *Rationale* „A rule group gives what a flat list cannot — two conditions joined, since the condition of a rule is single” rewritten; „rule groups stand one level deep” stays | decision change | To do 9; *Decisions in play*, D-23 | Slice 6 writes it with the test that quotes it |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 55-60:

9. Zmiana wpisuje do fundamentu projektowany wpis „How does a program rule join several conditions?” i projektowaną zmianę D-376 (plan, „Projected entries”: oba realizuje i zapisuje zadanie 6), a w tej samej zmianie poprawia każdą decyzję wymienioną przy nich w definicji: D-23 (część zdania „Conditions are chosen from a closed list, never written as expressions” razem z *Verification*, *Rationale* i *Rejected*, które jej dotyczą), D-288, D-290 i hasło słownika „program rule”; zdanie, które odpowiadało na pytanie nowego wpisu mimochodem, przechodzi do nowego wpisu i znika ze starej decyzji, a jej *Verification* i *Rationale* idą za nim (definicja, „Touched parts and decisions”). Zmiany, które przynoszą odpowiedzi na pytania, stoją przy decyzjach w *Decisions in play* i w wierszach *Settlements to record*. Do tego w tej samej zmianie:
   - zdanie *Rationale* D-23 „A rule group gives what a flat list cannot — two conditions joined, since the condition of a rule is single” przestaje być prawdą i zmiana je przepisuje; część *Rejected* „conditions written as expressions — the player starts writing queries instead of arranging behaviour”, która idzie do nowego wpisu, mówi tam, czym drzewo warunków składane z zamkniętej listy różni się od wyrażenia pisanego tekstem;
   - słowo „condition” w fundamencie znaczy odtąd cały warunek albo jedną jego pozycję — cykl sprawdza je jako słowo w dwóch znaczeniach przez `record-glossary-term`, obok zdania, które dostaje hasło „program rule”;
   - niezmiennik `program-closed-lists` zostaje prawdziwy przy liście warunków, która nie ma rodzaju w `CONDITIONS`: łączniki stoją w pliku danych pod `src/browser/sim/data/`, poza `CONDITIONS` (wybór okna reguły wylicza `Object.keys(CONDITIONS)`), albo niezmiennik i jego test dostają nowe słowa przez `record-invariant` — wybór cyklu; definicja wymienia ten niezmiennik wśród tych, które projekt może zmienić; `program-rule-pick` zostaje przy swoich słowach;
   - D-288 mówi dziś: „In the computer layout „↑”, „↓” and „Usuń” of a rule stand in its row and „↑” and „↓” of a rule group in its header, and the window holds none of them.” Zapis D-288 z wierszy 2, 4 i 19 *Settlements to record* mówi też, że kontrolki wierszy warunku stoją w oknie w każdym układzie, a to zdanie dotyczy strzałek i usuwania samej reguły i grupy (punkt 2); test okna w `tests/view/rule-window.test.mjs`, który to zdanie cytuje, idzie za nowymi słowami;
   - pierwsze zdanie projektowanej zmiany D-376 („A condition that takes a number […] holds while the value it reads is below the number and not at it”) i jej *Verification* („tests: each condition that takes a number holding while the value it reads is below the number and not at it”) mówią, że każdy warunek z liczbą jest spełniony poniżej liczby, a nowy akapit — że „mam co najmniej N sztuk” jest spełniony od liczby w górę. Zmiana wpisuje D-376 ze słowami definicji i dopisuje do pierwszego zdania wyjątek dla warunku „mam co najmniej N sztuk”, a do *Verification* test, że ten warunek jest spełniony od liczby w górę, a pozostałe warunki z liczbą poniżej niej — swoimi słowami; dopiski takie jak w drodze b pytania 13, dokładne brzmienie dobiera cykl. Znaczenie zostaje to, które zatwierdzono: drugi akapit jest wyjątkiem od pierwszego zdania, jak mówią *Rationale* i *Meaning (pl)* wpisu, więc definicja się nie zmienia. Zapis D-376 jest oznaczony jako słowa cyklu (`the cycle's`), a opis prośby o scalenie stawia go przed człowiekiem jednym zdaniem — przy scaleniu słowa się przyjmuje albo odrzuca (WAY-114; pytanie 13).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 70-74:

- Pytanie 1 (pytanie planu: „Jak edytor programu pokazuje wyrażenie warunków z łącznikami i nawiasami i jak gracz je buduje, czytelnie i wygodnie, także na telefonie?” — rozstrzygają je razem pytania 1, 2 i 3): jak gracz składa warunek z kilku warunków w oknie reguły i w oknie grupy?
  - Answer: listy warunków z jednym łącznikiem. Warunek to lista warunków, nad którą gracz wybiera „wszystkie” (AND) albo „którykolwiek” (OR); każda pozycja listy to jeden warunek z dzisiejszego wyboru (warunek → liczba → cel) albo kolejna taka lista — to jest nawias. W oknie pole „Warunek” staje się listą: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, z których każdy otwiera dzisiejszy wybór, „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej. Na jednym poziomie nie da się zmieszać AND i OR, więc gracz nie uczy się kolejności działań — nawias stoi dokładnie tam, gdzie zmienia się łącznik. Koszt: nowy kształt warunku w programie, w zapisie gry i w programach wzorcowych, przebudowane pole warunku w oknie reguły i grupy, zmiana D-23, D-288 i D-306. Słaby punkt, który pytanie podało: „A i B lub C” trzeba od razu rozpisać na „(A i B) lub C” albo „A i (B lub C)”, jednym dotknięciem więcej; każdy poziom nawiasu zabiera wcięcie, więc przy 360 px głęboki nawias zwęża wiersze (ile poziomów mieści się czytelnie — niezmierzone).
  - Not chosen:
    - wyrażenie z klocków: warunki, między każdymi dwoma łącznik „i” albo „lub” (dotknięcie przełącza), nawiasy „(” „)” jako osobne klocki, które gracz wstawia, „i” wiąże mocniej niż „lub” — „Koszt: to, co w a, i reguła kolejności, której gracz nie widzi na ekranie („A lub B i C” znaczy „A lub (B i C)”); wstawianie i przesuwanie nawiasów palcem przy 360 px i sprawdzanie nawiasów bez pary. Cofnięcie później: drogie, jak w a.”
  - Source: doradca dnia w imieniu Mariusza, z jego ustalenia, 2026-12-10, odpowiedź na pakiet rundy 1 doprecyzowania Projektu 3: „WSZYSTKIE REKOMENDACJE I WSZYSTKIE ODPOWIEDZI Z CZĘŚCI C PRZYJĘTE, POZA: […]” — tego pytania (T6 Q1) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 182-182:

- D-23 — „A character acts only by its program: in each free game minute and immediately before its action in each combat turn it carries out the first program rule whose condition holds and whose action of the character can be carried out then, taking rule groups in order, each only while its condition holds, and a rule group whose condition holds but which holds nothing that can be carried out passes on. Conditions are chosen from a closed list, never written as expressions, rule groups stand one level deep, and the player has no way to carry out a character's action by hand. […]” Zmiana, którą zadanie robi (projektowany wpis niżej): część zdania „Conditions are chosen from a closed list, never written as expressions” przechodzi do nowego wpisu, a *Verification* („violates: a text field taking a condition as an expression; a kind of condition added to the closed list that takes a formula as text”), *Rationale* i *Rejected* w tym, co jej dotyczą, idą za nią; „rule groups stand one level deep” zostaje prawdą o grupach reguł, bo nawias w warunku nie jest grupą reguł.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 209-209:

- Projektowany wpis „(new) — How does a program rule join several conditions?” — „The condition of a program rule and of a rule group is one condition of the closed list, or several conditions of the closed list joined by AND and OR, with brackets to any depth. The player builds such a condition from the closed list in the program editor and never types it as text.” *Rationale*: „The player wants a rule that acts when several things hold at once — to make an item when the backpack holds five sticks, two berries and a wolf's fang, so as not to make it while short of what survival needs, or to throw out given items when the backpack is full and holds others. Joining by AND and OR with brackets lets any such combination be written in one rule. Accepted with it: a tree of conditions to show and to build in the program editor readably and comfortably, also on a phone.” *Rejected*: „one connective for each rule, all conditions holding or any of them holding, with no brackets — a rarer combination needs two rules or a rule group; one condition for each rule and each rule group — two conditions join only through a rule group, and three or more not at all.” Definicja: „przy „How does a program rule join several conditions?”: D-23 (warunki nigdy jako wyrażenia, grupy jednego poziomu; także *Verification*, *Rationale*, *Rejected*), D-288 (jak gracz pisze regułę), D-290, hasło słownika „program rule””. Kod zadania czyni prawdą cały wpis; to, jak AND, OR i nawiasy się łączą — listy z jednym łącznikiem, nawias jako lista w liście — dopisuje wiersz 1 *Settlements to record*.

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
