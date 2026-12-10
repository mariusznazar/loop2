# Handoff: executor-11, slice 11

You are the executor of slice 11 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `1db9e7a57e9652635a31a9cded3fa4549804baa2`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-11/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-11-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.
- Reference outside the worktree, read-only: the accepted mockup in `.runs/project-refinement/makieta-warunki-i-laczniki-regul/`.
- Slices 9 and 10 made the field in `src/browser/view/condition-field.tsx`; their reports `reports/executor-9-report.md` and `reports/executor-10-report.md` of the cycle's record, whose sections *What the slice does* and *Choices and departures* you may read.

## Your slice, copied word for word from the plan

### Slice 11 — wrap, move and delete the rows of a condition

- **Goal:** The window has the controls of the rows of a condition that Choice „the edits of a joined condition” gives, copied: "„+ warunek” appends to a list a row „Zawsze”, and at a condition of one row makes of it a top list „wszystkie” holding that row and „Zawsze”. „+ nawias” appends to a list a bracket holding one row „Zawsze”, its connective the other one than that of the list it stands in, a condition of one row counting as a list „wszystkie”. „W nawias” at a row puts it into a new bracket of that row alone, its connective the other one than that of its list; at a list of two parts or more — the whole condition or a bracket — it puts that list into a new list holding it alone, its connective the other one than that of the list taken in. An arrow moves a row one place within its list, past a bracket whole, never into it, and stands off at the ends of its list; a bracket has no arrows of its own. „Usuń” at a row takes it out; „Usuń nawias” takes a bracket out with what it holds; a bracket whose last part goes goes with it; a top list left with one condition of the closed list leaves that condition standing alone; the only row of a condition of one row cannot be deleted, its „Usuń” standing off. The switch „wszystkie / którykolwiek” stands at a list of two parts or more and nowhere else. An edit after which the stored condition would be what it was changes nothing, so no act that leaves the condition reading the same is a change of the rule; every other edit is one, a move of a row included." Slice 8 made these edits as pure functions and Slices 9 and 10 the list in the window with „+ warunek” and „+ nawias”; this slice puts the controls there (To do 2): at the open row its deletion in `danger`, „W nawias” and its two arrows; at each list of two parts or more its „W nawias”; at each bracket its „Usuń nawias”. They stand in the window in every layout, the computer layout included, and have names of their own, other than „W górę”, „W dół” and „Usuń” of the rule, which stand in one window with them in the phone layout. After „W nawias” and after an arrow the same row stays open on the same field and goes with its new place, as a rule moved by an arrow does (D-306); a deletion asks nothing (D-303), and the focus goes to the row now standing in its place, else to the row before it, else to „+ warunek” of its list (the rule "Focus does not fall to the page"). Every control holds the touch target of 48 × 48 px in the phone layout and nothing crosses its frame at a page area 360 px wide. D-288 changes as Foundation entries, row 12 gives, written through the project skill `the-way-record-decision` as `.the-way/task-cycle/skill/foundation_step.md` gives, with the test that quotes its sentence on the computer layout: the test „the window is a dialog named by its heading, not modal, …” of `tests/view/rule-window.test.mjs` follows the new words, still asserting that the bar of the rule's own arrows and deletion (`.rule-panel-bar`) is not drawn in the computer layout, while the controls of the rows of a condition are. In `guidelines/styleguide-browser-view.md` the rule "The window of a rule and of a rule group" says how the field „Warunek”, which Slices 9 and 10 built, looks and works (To do 10), its examples standing on the window after the change, and its sentence „(`drawnColumns` w `src/browser/view/rule-panel.tsx`)” names `src/browser/view/rule-pick.tsx`, where Slice 1 moved the function; the rule names these controls, and its example "Bad" „strzałki albo „Usuń” w oknie w układzie komputera” speaks of the arrows and the deletion of the rule and of the group themselves (To do 10); the rule "Everything is done by touch, and every control holds the touch target" stays true. The tests come first, in `tests/view/condition-window.test.mjs`. Walk in the running game, in both layouts, the controls of To do 2 and the example of question 14: „Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda → Wytwórz — Nóż z kła”, its whole condition taken into a bracket and „Mam co najmniej 1 szt. · Szczapa” added into the list „którykolwiek” at once. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/condition-field.tsx` · `src/browser/program-panel.css` ·
  `tests/view/condition-window.test.mjs` · `tests/view/rule-window.test.mjs` · `foundations/decisions.md` ·
  `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:31-39` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:53-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:59-61` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:141-146` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:230-230` Settlements to record ·
  Foundation entries, row 12 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10797-10852` D-306 · `foundations/decisions.md:10547-10559` D-303 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline ·
  `.the-way/task-cycle/skill/foundation_step.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:243-301` States of shared controls ·
  `guidelines/styleguide-browser-view.md:689-764` Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target ·
  `guidelines/styleguide-browser-view.md:794-860` Main button, secondary action and tab ·
  `guidelines/styleguide-browser-view.md:906-916` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1549-1643` The window of a rule and of a rule group ·
  `src/browser/view/rule-window.tsx` · `.claude/skills/loop2-play/SKILL.md` ·
  `src/browser/view/condition-edits.ts:1-60` · `src/browser/view/condition-edits.ts:143-245` the address of a row ·
  `src/browser/view/condition-edits.ts:381-463` „W nawias”, the arrows and the deletions ·
  the accepted mockup in
  .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-okno.png, po/telefon-przejscie-okno.png and przed/komputer-programy-okno.png), read only
- **Model:** strongest — the controls are designed where the mockup has none, within its threshold, and measured at 360 px
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-window.test.mjs` first · `npm test -- tests/view/condition-window.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide with a row open in a bracket three deep, its lists
  `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 6 · Slice 10 · Foundation entries, row 12

Rows of the task's *Settlements to record* that the section above names:
- row 19 — W oknie reguły i w oknie grupy gracz bierze w nawias wiersz albo cały warunek, który już stoi, i przestawia wiersz w obrębie jego listy, nie wybierając warunków od nowa; te kontrolki wierszy warunku, jak usuwanie wiersza i nawiasu, stoją w oknie w każdym układzie, także w układzie komputera, a zdanie D-288 o układzie komputera dotyczy strzałek i „Usuń” samej reguły i grupy. (entry D-288, foundations/decisions.md:10233-10390)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:10187-10320` of the plan is now `foundations/decisions.md:10233-10390`
- `foundations/decisions.md:10797-10852` of the plan is now `foundations/decisions.md:10883-10946`
- `foundations/decisions.md:10547-10559` of the plan is now `foundations/decisions.md:10616-10629`
- `foundations/invariants.md:478-496` of the plan is now `foundations/invariants.md:478-497`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 12 (D-288, foundations/decisions.md:10233-10390): | D-288 — the player takes a row or the whole condition into a bracket and moves a row within its list without picking again; these controls of the rows of a condition, and the deletion of a row and of a bracket, stand in the window in every layout; the sentence on the computer layout („In the computer layout „↑”, „↓” and „Usuń” of a rule stand in its row …, and the window holds none of them.”) speaks of the arrows and the deletion of the rule and of the group themselves | decision change | *Settlements to record*, row 19; To do 2 and 9 | Slice 11 writes it with the test that quotes the sentence |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 31-39:

2. W oknie reguły i w oknie grupy pole „Warunek” staje się listą: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, z których każdy otwiera dzisiejszy wybór (warunek → liczba → cel), „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej (pytanie 1). Okno otwiera się na pierwszym wierszu warunku; po celu wiersza wybór idzie do czynności (wiersz 3 *Settlements to record*). „+ warunek” dokłada wiersz „Zawsze” otwarty na swoim wyborze, jak „Dodaj regułę” dokłada „Zawsze → Eksploruj”; „+ nawias” dokłada nawias z jednym takim wierszem, z łącznikiem przeciwnym do łącznika listy, w której staje; warunek z kilku warunków zaczyna od „wszystkie”. Opis prośby o scalenie mówi, że nowy wiersz „Zawsze” w liście „którykolwiek” czyni cały warunek spełnionym, dopóki gracz nie wybierze warunku. Każdy wiersz i każdy nawias da się usunąć z okna, jak regułę jej „Usuń”; ostatni wiersz warunku nie zostawia warunku pustego (punkt 1) — czy jego „Usuń” stoi wyszarzone, czy zamienia warunek w „Zawsze”, ustala cykl. Gracz bierze w nawias wiersz albo cały warunek, który już stoi, i przestawia wiersz w obrębie jego listy, nie wybierając warunków od nowa; jak wyglądają te kontrolki (np. „W nawias” oraz „↑” i „↓” przy otwartym wierszu, jak strzałki reguł), ustala cykl i pokazuje na zrzutach w prośbie o scalenie, z progiem z pytania 4 (punkt 11); każda ma cel dotyku 48 × 48 px na telefonie (punkt 7). Przenoszenia wiersza z jednego nawiasu do innego zadanie nie daje — taka przebudowa idzie przez usunięcie i ponowny wybór (pytanie 14, wiersz 19 *Settlements to record*). Granice, w których cykl projektuje te kontrolki (przegląd decyzji, które dokument zostawia wykonawcy, `.runs/decisions-list/warunki-i-laczniki-regul.md` repozytorium loop2, *Verdicts — redo for To do 2*); pierwszą i czwartą z nich — kontrolki wierszy warunku w oknie w każdym układzie, przy zdaniu D-288 o układzie komputera, które dotyczy strzałek i „Usuń” samej reguły i grupy, oraz łącznik inny niż lista obok przy braniu w nawias — przyjął człowiek (doradca dnia w imieniu Mariusza, 2026-12-10: „Zawężenie D-288 do strzałek i Usuń samej reguły i grupy oraz łącznik przeciwny przy objęciu nawiasem — przyjęte.”):
   - kontrolki wierszy warunku — usuwanie wiersza i nawiasu, branie w nawias, strzałki wiersza — stoją w oknie reguły i grupy w każdym układzie, także w układzie komputera, bo poszczególne warunki składa się tylko w oknie; to inne kontrolki niż „↑”, „↓” i „Usuń” samej reguły i grupy, które zostają tam, gdzie stawia je D-288, i mają własne nazwy, inne niż „W górę”, „W dół” i „Usuń” reguły (`src/browser/view/rule-window.tsx`), bo w układzie telefonu stoją w jednym oknie z nimi (punkty 9 i 10);
   - „+ warunek” i „+ nawias” stoją pod każdą listą, na jej wcięciu, jak w makiecie, a nowy wiersz staje na końcu listy;
   - otwarty jest naraz jeden wiersz, a dotknięcie innego wiersza otwiera go na wyborze warunku; po „W nawias” i po strzałce ten sam wiersz zostaje otwarty na tym samym polu i idzie za swoim nowym miejscem, jak reguła przesunięta strzałką (D-306); w oknie grupy, które nie ma czynności, okno po celu wiersza zostaje na nim;
   - nowa lista, którą tworzy branie w nawias, ma łącznik inny niż lista obok niej: wzięty w nawias wiersz — inny niż łącznik jego listy, jak przy „+ nawias”; wzięty w nawias cały warunek — inny niż łącznik tej listy. Nawias stoi więc tam, gdzie zmienia się łącznik (pytanie 1), a w przykładzie pytania 14 Szczapa trafia od razu do listy „którykolwiek”, bez przełączania. Czy w nawias da się wziąć także nawias, ustala cykl;
   - strzałka przesuwa wiersz o jedno miejsce w jego liście, a obok nawiasu zamienia się z całym nawiasem i do niego nie wchodzi; na końcach listy strzałka jest wyłączona; czy nawias ma własne strzałki, ustala cykl;
   - żadna lista, także nawias, nie zostaje pusta (punkt 1); jak działa „Usuń” ostatniego wiersza nawiasu — wyszarzone, usuwa nawias czy zamienia go w „Zawsze” — ustala cykl, ważąc to, że kontrolka, która przy warunku z jednego wiersza nigdy nie działa, zajmuje w każdym oknie reguły na telefonie linię 48 px; usunięcie wiersza i nawiasu nie pyta, jak usunięcie reguły i grupy (D-303);
   - po usunięciu wiersza albo nawiasu fokus idzie na wiersz, który stoi teraz w jego miejscu, inaczej na wiersz przed nim, inaczej na „+ warunek” jego listy (reguła styleguide'u „Focus does not fall to the page”);
   - każda z tych czynności i każda inna, po której zapisany warunek jest inny, jest zmianą reguły: daje wpis kroniki (D-342), zeruje serię (D-131) i licznik „Wykonano n×” (D-93); opis prośby o scalenie mówi, że przestawienie wierszy listy zeruje serię i licznik, choć reguła działa tak samo.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 53-53:

7. Edytor po zmianie mieści się w układzie telefonu przy 360 px bez przewijania w bok i bez tekstu poza ramką, także przy warunku zagnieżdżonym w kilku nawiasach, a każda jego kontrolka ma cel dotyku co najmniej 48 × 48 px (D-396). Głębokość nawiasów zostaje dowolna (punkt 1); od pewnego poziomu wcięcie przestaje rosnąć, a od którego i jak gracz widzi wtedy głębokość, ustala cykl po pomiarze przy 360 px (w makiecie przy trzecim poziomie przełącznik „wszystkie / którykolwiek” wychodzi o 3 px poza ramkę; tak samo trzecia wskazówka werdyktu makiety, punkt 6).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 59-61:

   - D-288 mówi dziś: „In the computer layout „↑”, „↓” and „Usuń” of a rule stand in its row and „↑” and „↓” of a rule group in its header, and the window holds none of them.” Zapis D-288 z wierszy 2, 4 i 19 *Settlements to record* mówi też, że kontrolki wierszy warunku stoją w oknie w każdym układzie, a to zdanie dotyczy strzałek i usuwania samej reguły i grupy (punkt 2); test okna w `tests/view/rule-window.test.mjs`, który to zdanie cytuje, idzie za nowymi słowami;
   - pierwsze zdanie projektowanej zmiany D-376 („A condition that takes a number […] holds while the value it reads is below the number and not at it”) i jej *Verification* („tests: each condition that takes a number holding while the value it reads is below the number and not at it”) mówią, że każdy warunek z liczbą jest spełniony poniżej liczby, a nowy akapit — że „mam co najmniej N sztuk” jest spełniony od liczby w górę. Zmiana wpisuje D-376 ze słowami definicji i dopisuje do pierwszego zdania wyjątek dla warunku „mam co najmniej N sztuk”, a do *Verification* test, że ten warunek jest spełniony od liczby w górę, a pozostałe warunki z liczbą poniżej niej — swoimi słowami; dopiski takie jak w drodze b pytania 13, dokładne brzmienie dobiera cykl. Znaczenie zostaje to, które zatwierdzono: drugi akapit jest wyjątkiem od pierwszego zdania, jak mówią *Rationale* i *Meaning (pl)* wpisu, więc definicja się nie zmienia. Zapis D-376 jest oznaczony jako słowa cyklu (`the cycle's`), a opis prośby o scalenie stawia go przed człowiekiem jednym zdaniem — przy scaleniu słowa się przyjmuje albo odrzuca (WAY-114; pytanie 13).
10. Reguły „Program editor” i „The window of a rule and of a rule group” styleguide'u `guidelines/styleguide-browser-view.md` mówią, co edytor pokazuje po zmianie, a ich przykłady „Good” i „Bad” stoją na edytorze po zmianie. Przykład „Bad” reguły „The window of a rule and of a rule group” — „strzałki albo „Usuń” w oknie w układzie komputera” — mówi odtąd o strzałkach i „Usuń” samej reguły i grupy, nie o kontrolkach wierszy warunku (punkt 2).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 87-91:

- Pytanie 4: czy odpowiedzi tego zadania o wyglądzie i makieta wiążą agenta dosłownie, czy są progiem?
  - Answer: próg, jak w zadaniach 3, 17, 18, 19, 20 i 21 Projektu 2: odpowiedzi i makieta są punktem wyjścia; agent może od nich odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach w prośbie i mówi, od czego odszedł i dlaczego; nie sięga po warianty niewybrane i nie zmienia sposobu składania warunku z pytania 1. Koszt: odejście, które się nie spodoba, cofa jedna uwaga do prośby. Słaby punkt, który pytanie podało: agent może odejść od makiety w szczegółach, które już oceniono.
  - Not chosen:
    - dosłownie — „Koszt: każde ulepszenie, które agent zobaczy przy robocie, czeka na twoją uwagę przy przeglądzie; edytor wyjdzie najwyżej tak dobry, jak opisują go odpowiedzi i makieta. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q4) nie ma wśród wyjątków, więc przyjęta droga polecana a.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 141-146:

- Pytanie 14: czy gracz może wziąć w nawias warunek, który już stoi w regule, i przestawiać wiersze warunku, czy przebudowa warunku idzie przez usunięcie wierszy i wybranie ich od nowa?
  - Answer: branie w nawias i przestawianie bez wybierania od nowa, a kontrolki projektuje cykl. Wymaganie: gracz bierze w nawias wiersz albo cały warunek, który już stoi, i przestawia wiersz w obrębie jego listy, nie wybierając warunków od nowa; jak wyglądają kontrolki (np. „W nawias” oraz „↑” i „↓” przy otwartym wierszu, jak strzałki reguł), ustala cykl i pokazuje na zrzutach w prośbie o scalenie, z progiem z pytania 4. W przykładzie pytania — reguła „Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda → Wytwórz — Nóż z kła”, a gracz chce „(Patyk i Jagoda) lub Mam co najmniej 1 szt. · Szczapa” — gracz bierze w nawias cały warunek, przełącza nową listę na „którykolwiek” i dodaje Szczapę. Słowo „przenoszenie” w odpowiedzi odnosi się do tej drogi, polecanej w pytaniu („zgodnie z twoją rekomendacją”), która mówi „bierze w nawias”; przenoszenia wiersza z jednego nawiasu do innego ta droga nie daje. Koszt: dwie–trzy kontrolki więcej w oknie, każda 48 × 48 px na telefonie, więc okno jest dłuższe (makieta: ok. 1600 px przy włączonych opisach); ich testy. Słaby punkt, który pytanie podało: każda kontrolka wydłuża okno na telefonie, które już przy warunku złożonym trzeba przewijać; przenoszenie między nawiasami zostaje usunięciu i ponownemu wyborowi.
  - Not chosen:
    - tylko dodawać i usuwać — „w przykładzie gracz usuwa oba warunki, dodaje nawias, wybiera w nim od nowa Patyk i Jagodę (za każdym razem warunek, liczba, przedmiot) i dodaje Szczapę; kolejność wierszy zmienia też tylko usunięciem i ponownym wyborem. Koszt: nic ponad dzisiejsze odpowiedzi; każda przebudowa to wybieranie od nowa. Cofnięcie później: dodanie przycisków potem jest tanie.”
    - to, co wybrane, i przenoszenie wiersza z jednego nawiasu do innego (przeciąganiem albo przyciskiem „Przenieś do…”) — „każdą przebudowę da się zrobić bez wybierania od nowa. Koszt: najwięcej pracy cyklu i najwięcej kontrolek; przeciąganie przy 360 px ma już uwagę z twojego przejścia gry (miganie przy przeciąganiu reguł, uwaga 2). Cofnięcie później: tanie w kodzie.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, uwaga 4 do werdyktu makiety (pytanie 12): „4. Przenoszenie istniejącego warunku do nawiasu i przestawianie warunków - zgodnie z twoją rekomendacją do Q14 jako wymaganie.”; pytanie wyszło z przeglądu decyzji, które dokument zostawia wykonawcy (`.runs/decisions-list/warunki-i-laczniki-regul.md` repozytorium loop2, *Verdicts* 3).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 230-230:

| 19 | W oknie reguły i w oknie grupy gracz bierze w nawias wiersz albo cały warunek, który już stoi, i przestawia wiersz w obrębie jego listy, nie wybierając warunków od nowa; te kontrolki wierszy warunku, jak usuwanie wiersza i nawiasu, stoją w oknie w każdym układzie, także w układzie komputera, a zdanie D-288 o układzie komputera dotyczy strzałek i „Usuń” samej reguły i grupy. | sentence of D-288 | pytanie 14 (*Not chosen* trzyma samo dodawanie i usuwanie oraz przenoszenie między nawiasami) — wybór człowieka; zawężenie zdania D-288 o układzie komputera przyjęte przez człowieka: doradca dnia w imieniu Mariusza, 2026-12-10, „Zawężenie D-288 do strzałek i Usuń samej reguły i grupy oraz łącznik przeciwny przy objęciu nawiasem — przyjęte.” | czy przebudowa warunku idzie tylko przez usunięcie i ponowny wybór, czy okno umie brać w nawias, przestawiać albo przenosić między nawiasami |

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
