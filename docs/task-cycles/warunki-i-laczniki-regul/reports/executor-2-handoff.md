# Handoff: executor-2, slice 2

You are the executor of slice 2 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `7dd290d5b7c3502b7084cbaa978aa8961a974a32`. Dependencies are installed (`npm ci` done).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-2/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-2-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.

## Your slice, copied word for word from the plan

### Slice 2 — „Mam co najmniej” in the data and the simulation

- **Goal:** The closed list of conditions holds „Mam co najmniej” (To do 5), as Choice „the new kind” gives, copied: "„Mam co najmniej” is the kind `itemAtLeast` of `CONDITIONS`: label „Mam co najmniej”, description „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”, unit „szt.”, numbers from 1 to 50 on a step of 1, 1 at first, `defaultItem` Patyk (`stick`), revealed by the first piece of an item some recipe uses (`ingredientCollected`, the event of „Wytwórz”), in the section of „Zapas poniżej” at the place right after it, the conditions after it in that section one place on; it names an item of the backpack as „Zapas poniżej” does, and holds while the count of that item in the backpack is at the number or above it." The type of a condition in `src/browser/sim/types.ts` takes the kind; `conditionHolds` holds it from the number up while every other condition with a number still holds below it (Foundation entries, row 3, the changed D-376); the program check takes its numbers and refuses a number off them and an item outside the data as it does for „Zapas poniżej”; it lies in the repertoire, and its item is named by `undiscoveredPart`, as for „Zapas poniżej”; the event of „Wytwórz” reveals it (Foundation entries, row 4, the changed D-121) and the data set it in its place (Foundation entries, row 5, the changed D-290). The settlements this slice makes true are rows 5, 6, 8 and 9. Creature rules keep their conditions. The tests come first, in the new file `tests/sim/item-at-least.test.mjs`: the condition holding at the number and above and not below it, the check taking 1 to 50 by 1 and refusing 0, 51, a fraction and an item the data lack, the reveal by the first piece of an item a recipe uses gathered, patrolled or looted, and the data row; each test that holds a sentence of the changed entries carries its `decision:` line. `tests/sim/data.test.mjs` takes the new kind and the new places in its table of sections and places, and `tests/invariants/test_program_closed_lists.py` the new kind in `CONDITION_KINDS` and in its valid program and group program. The test „in a grid the arrow keys move among the cells, two columns of conditions, …” of `tests/view/rule-editor.test.mjs` walks the cells of the pick of conditions and lists its sections without „Mam co najmniej” (Foundation entries, row 5, the changed D-290): where the new cell breaks it, this slice follows it, comment included. The slice leaves failing `tests/view/program-editor.test.mjs`, whose test of every program the editor builds writes out the keys of `CONDITIONS`; Slice 3 makes it pass. A pick of the new cell in the window changes nothing until Slice 3 teaches the editor the kind. The version of the saved game state rises once, in Slice 7, also because a saved game in which the event had already happened would never get the condition. Walk in the running game what it shows: the cell „Mam co najmniej” stands in the pick of the window after the first piece of an ingredient comes, right after „Zapas poniżej”, with its description under „Opisy”; picking it and what follows (To do 5, the first, third and sixth bullets) are left to Slice 3.
- **Change:** `src/browser/sim/data/conditions.ts` · `src/browser/sim/types.ts` · `src/browser/sim/program.ts` ·
  `src/browser/sim/programs.ts` · `src/browser/sim/understanding.ts` · `tests/sim/item-at-least.test.mjs` ·
  `tests/sim/data.test.mjs` · `tests/invariants/test_program_closed_lists.py` · `tests/view/rule-editor.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:42-48` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:60-60` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:95-102` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:135-140` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:221-229` Settlements to record ·
  Foundation entries, rows 3, 4 and 5 · `foundations/decisions.md:8951-8968` D-376 ·
  `foundations/decisions.md:8227-8337` D-121 · `foundations/decisions.md:10685-10722` D-290 ·
  `foundations/invariants.md:364-373` program-closed-lists · `foundations/invariants.md:226-234` simulation-inputs ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/glossary.md:123-134` Understanding; repertoire ·
  `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` · `tests/sim/data.test.mjs:807-936` the tests of the data of conditions ·
  `tests/sim/conditions.test.mjs:1-160` · `tests/sim/conditions.test.mjs:303-378` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/sim/item-at-least.test.mjs` first · `npm test -- tests/sim/item-at-least.test.mjs` ·
  `npm test -- tests/sim/conditions.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/program.test.mjs` ·
  `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/invariants/test_program_closed_lists.py` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_simulation_inputs.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 3, 4 and 5

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Warunek nazywa się „Mam co najmniej”, a jego opis w danych to „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.” (its place is the data, src/browser/sim/data/conditions.ts, no entry)
- row 6 — „Mam co najmniej” przyjmuje od 1 do 50 sztuk co 1, na start 1. (entry D-376, foundations/decisions.md:8971-8992)
- row 8 — Warunek „Mam co najmniej” odsłania to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku postaci. (entry D-121, foundations/decisions.md:8227-8341)
- row 9 — W wyborze okna reguły „Mam co najmniej” stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas”. (entry D-290, foundations/decisions.md:10775-10817)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:8951-8968` of the plan is now `foundations/decisions.md:8971-8992`
- `foundations/decisions.md:8227-8337` of the plan is now `foundations/decisions.md:8227-8341`
- `foundations/decisions.md:10685-10722` of the plan is now `foundations/decisions.md:10775-10817`
- `foundations/invariants.md:364-373` of the plan is now `foundations/invariants.md:364-374`
- `foundations/invariants.md:226-234` of the plan is now `foundations/invariants.md:226-235`
- `foundations/invariants.md:236-246` of the plan is now `foundations/invariants.md:236-247`
- `foundations/glossary.md:123-134` of the plan is now `foundations/glossary.md:123-135`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 3 (D-376, foundations/decisions.md:8971-8992): | D-376 — the projected change whole (the paragraph of „mam co najmniej N sztuk”), the exception added to the first sentence and the test „from the number up” added to *Verification* in the cycle's words, and the numbers of „Mam co najmniej”: 1 to 50 by 1, 1 at first | decision change, marked `the cycle's` for the added words | projected change of D-376; question 13; *Settlements to record*, row 6 | Slices 2 and 3 |
- row 4 (D-121, foundations/decisions.md:8227-8341): | D-121 — the event that brings „Wytwórz” brings the condition „Mam co najmniej” too | decision change | *Settlements to record*, row 8 | Slice 2 |
- row 5 (D-290, foundations/decisions.md:10775-10817): | D-290 — „Mam co najmniej” in the section of „Zapas”, right after it | decision change | *Settlements to record*, row 9 | Slice 2 |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 42-48:

5. W zamkniętej liście warunków staje warunek „Mam co najmniej” — liczba sztuk przedmiotu w plecaku, spełniony od liczby w górę (projektowana zmiana D-376; pytanie 6):
   - wiersz w edytorze czyta się „Mam co najmniej 5 szt. · Patyk”; opis w danych: „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”;
   - liczby od 1 do 50 sztuk co 1, na start 1;
   - cel: przedmioty plecaka, które postać zna, jak przy „Zapas poniżej”; na start Patyk, gdy postać go zna, inaczej pierwszy znany przedmiot w kolejności danych (jak D-423);
   - odsłania go to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku postaci (D-121);
   - w wyborze okna reguły stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas” (D-290).
   - gdy postać nie zna żadnego przedmiotu, który mógłby być jego celem, stoi w wyborze wyszarzony z powodem „nie znasz jeszcze celu”, jak „Zapas poniżej” (D-289; wiersz 13 *Settlements to record*).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 60-60:

   - pierwsze zdanie projektowanej zmiany D-376 („A condition that takes a number […] holds while the value it reads is below the number and not at it”) i jej *Verification* („tests: each condition that takes a number holding while the value it reads is below the number and not at it”) mówią, że każdy warunek z liczbą jest spełniony poniżej liczby, a nowy akapit — że „mam co najmniej N sztuk” jest spełniony od liczby w górę. Zmiana wpisuje D-376 ze słowami definicji i dopisuje do pierwszego zdania wyjątek dla warunku „mam co najmniej N sztuk”, a do *Verification* test, że ten warunek jest spełniony od liczby w górę, a pozostałe warunki z liczbą poniżej niej — swoimi słowami; dopiski takie jak w drodze b pytania 13, dokładne brzmienie dobiera cykl. Znaczenie zostaje to, które zatwierdzono: drugi akapit jest wyjątkiem od pierwszego zdania, jak mówią *Rationale* i *Meaning (pl)* wpisu, więc definicja się nie zmienia. Zapis D-376 jest oznaczony jako słowa cyklu (`the cycle's`), a opis prośby o scalenie stawia go przed człowiekiem jednym zdaniem — przy scaleniu słowa się przyjmuje albo odrzuca (WAY-114; pytanie 13).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 95-102:

- Pytanie 6: jak nazywa się warunek „mam co najmniej N sztuk”, jakie liczby przyjmuje, od jakiego przedmiotu zaczyna, co go odsłania i gdzie stoi w wyborze okna reguły (6.1) — i czy słowa „mam co najmniej N sztuk” w projektowanej zmianie D-376 są nazwą warunku w grze, czy opisem (6.2)?
  - Answer: 6.1 — propozycja z nazwą „Mam co najmniej”: wiersz czyta się „Mam co najmniej 5 szt. · Patyk”; opis w danych „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”; liczby od 1 do 50 sztuk co 1, na start 1 („co najmniej 0” byłoby zawsze spełnione, 50 jak przy „Zapas poniżej”); cel: przedmioty plecaka, które postać zna, jak „Zapas poniżej”, na start Patyk, gdy postać go zna, inaczej pierwszy znany przedmiot w kolejności danych (jak D-423); odsłania go to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku (D-121); w wyborze stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas” (D-290). Nazwa w grze jest ta sama co w definicji i planie (wielka litera i „szt.” po liczbie to sposób, w jaki edytor pisze każdą nazwę i jednostkę), więc nic nie wraca do definicji. Słaby punkt, który pytanie podało: „Mam co najmniej” obok „Zapas poniżej” nie mówi, że to ta sama liczba czytana z dwóch stron, i jest jedynym warunkiem w pierwszej osobie. 6.2 — opis tego, co warunek sprawdza. Pytanie 6.2 stało tylko przy nazwie „Zapas co najmniej”; przy nazwie „Mam co najmniej” nazwa zgadza się z tymi słowami przy obu czytaniach, a odpowiedź zostaje zapisana tak, jak padła.
  - Not chosen:
    - 6.1 a, nazwa „Zapas co najmniej” (para do „Zapas poniżej”, wiersz „Zapas co najmniej 5 szt. · Patyk”), reszta jak w odpowiedzi — koszt jak w odpowiedzi „oraz to, co mówi pytanie 6.2, bo nazwa „Zapas co najmniej” różni się od słów zatwierdzonej definicji”; „Zapas” brzmi jak zapas na przeżycie, a warunek służy głównie wytwarzaniu.
    - 6.1 b2, na start 5 zamiast 1 — „nowy warunek staje z liczbą 5, więc gracz ustawia liczbę przy prawie każdym przepisie w dół — przepisy przedmiotów biorą od 1 do 8 sztuk jednego przedmiotu, a 24 z 27 pozycji przepisów biorą 1–3 sztuki”; „Koszt ponad a: nic — inna liczba w tym samym wierszu danych i w zdaniu D-376. Cofnięcie później: tanie (dane).”
    - 6.1 b3, odsłonięcie razem z „Zapas poniżej”, przy pierwszej skończonej eksploracji — „gracz widzi warunek od pierwszych minut gry, zanim cokolwiek wytwarza, więc wybór warunków nowego gracza jest od początku o jedną komórkę dłuższy”; „Koszt ponad a: nic — inne zdarzenie w tym samym wierszu danych i inne zdanie D-121. Cofnięcie później: tanie (dane i zdanie decyzji).”
    - 6.2 b, nazwa warunku w grze — przy nazwie innej niż słowa definicji zmiana definicji i ponowne zatwierdzenie jej gotowości: „dopóki zmieniona definicja nie przejdzie zatwierdzenia, żadne zadanie projektu nie staje się gotowe — także zadania 1, 2, 4 i 5 tej rundy, których nazwa tego warunku nie dotyczy”.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q6) nie ma wśród wyjątków, więc przyjęte drogi polecane 6.1 b1 i 6.2 a; dane do kosztów: `src/browser/sim/data/conditions.ts:108-120` i `src/browser/sim/data/items.ts:249-581`, `origin/main` 432adf8d.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 135-140:

- Pytanie 13: projektowana zmiana D-376 w zatwierdzonej definicji zostawia bez zmiany pierwsze zdanie („A condition that takes a number […] holds while the value it reads is below the number and not at it”) i *Verification* („tests: each condition that takes a number holding while the value it reads is below the number and not at it”), a dokłada akapit, w którym „mam co najmniej N sztuk” — warunek z liczbą — „holds while the count it reads is at the number or above it”. Jak zmiana zapisuje te zdania?
  - Answer: znaczenie — drugi akapit jest wyjątkiem od pierwszego zdania: „mam co najmniej N sztuk” jest spełniony od liczby w górę, a pozostałe warunki z liczbą poniżej niej. Tak mówi ten sam zatwierdzony wpis — *Rationale*: „Making is to start only when the backpack holds all a recipe uses, so the condition the craftsman's programs ask for holds from the number up, unlike the conditions that guard a need, which hold below it.”; *Meaning (pl)*, zdanie, które człowiek przyjął przy zatwierdzeniu gotowości definicji (WAY-114): „Warunki z liczbą przyjmują liczbę z zakresu i kroku z danych gry i są spełnione poniżej liczby; warunek „mam co najmniej N sztuk” w plecaku jest spełniony od N w górę.” Słowa — cykl dopisuje wyjątek do pierwszego zdania i do zdania o testach jako swoje słowa, a słowa przyjmuje się przy scaleniu: dopiski takie jak w drodze b niżej, dokładne brzmienie dobiera cykl; cykl oznacza zapis D-376 jako słowa cyklu, a opis prośby o scalenie pokazuje go jednym zdaniem. Definicja się nie zmienia i żadne zadanie projektu nie czeka (punkt 9 *To do*). Koszt, który pytanie podało: „jedna pozycja więcej do przejrzenia przy scaleniu; D-376 w fundamencie ma słowa inne niż projektowany tekst w definicji, który zostaje zapisem tego, co zatwierdzono. Cofnięcie później: tanie — zmiana słów jednej decyzji.” Słaby punkt, który pytanie podało: proces każe wpisać projektowany tekst w całości tak, jak go zatwierdzono, i nie zastępować zatwierdzonych słów słowami agenta — ta droga niczego nie zastępuje, tylko dopisuje, ale od dosłownego tekstu definicji odchodzi; prawo do tego daje cyklowi ta odpowiedź, a dopisek można odrzucić przy scaleniu.
  - Not chosen:
    - słowa definicji wpisane bez zmiany, drugi akapit czytany jako wyjątek — „zapis w fundamencie mówi słowo w słowo to, co definicja; jego część o testach dalej żąda dla „każdego warunku z liczbą” testu „spełniony poniżej liczby” — nowy warunek go nie przejdzie, więc cykl czyta ją jako dotyczącą tylko warunków „poniżej”; testu „od liczby w górę” zapis nie wymienia wcale […]. Koszt: w fundamencie zostają dwa zdania szersze, niż mają być — pierwsze zdanie i zdanie o testach; zawęzić je może później przegląd fundamentu, poza tym projektem. Cofnięcie później: tanie — zmiana słów jednej decyzji.”
    - definicja zmienia się przed gotowością zadania, z tekstami po zmianie: pierwsze zdanie „A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and, but for the condition of the next paragraph, holds while the value it reads is below the number and not at it: […]”; testy „tests: each condition that takes a number but „mam co najmniej N sztuk” holding while the value it reads is below the number and not at it; „mam co najmniej N sztuk” holding while the count it reads is at the number or above it; […]” — „Koszt dla całego projektu: dopóki zmieniona definicja nie przejdzie zatwierdzenia, żadne zadanie projektu, które nie jest jeszcze gotowe, nie staje się gotowe — także zadania, których D-376 nie dotyczy. Cofnięcie później: każda zmiana to kolejna zmiana definicji i kolejne zatwierdzenie.”
  - Source: doradca dnia w imieniu Mariusza, z jego ustalenia, 2026-12-10, odpowiedź na pakiet pytań zadań 2 i 6: „T6 Q13: cytat przyjęty, c.” — „cytat przyjęty” to znaczenie odczytane z cytatów definicji (sha256 15ca430f6396, odcisk 46c8f5ca, projektowana zmiana D-376: akapity pierwszy i drugi, *Verification*, *Rationale*, *Meaning (pl)*), nieskreślone; „c” to droga polecana, słowa dopisane przez cykl. Pytanie wyszło z przeglądu decyzji, które dokument zostawia wykonawcy (`.runs/decisions-list/warunki-i-laczniki-regul.md` repozytorium loop2, *Verdicts* 13).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 221-229:

| 5 | Warunek nazywa się „Mam co najmniej”, a jego opis w danych to „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.” | data or code: `src/browser/sim/data/conditions.ts` | pytanie 6, 6.1 (*Not chosen* trzyma „Zapas co najmniej”) — wybór człowieka | nazwę warunku w grze i jego opis |
| 6 | „Mam co najmniej” przyjmuje od 1 do 50 sztuk co 1, na start 1. | sentence of D-376 | pytanie 6, 6.1 (*Not chosen* trzyma start 5) — wybór człowieka | zakres, krok i liczbę na start |
| 7 | Nowy warunek „Mam co najmniej” zaczyna od Patyka, gdy postać go zna, inaczej od pierwszego znanego przedmiotu w kolejności danych; jego cele to przedmioty plecaka, które postać zna. | sentence of D-423 | pytanie 6, 6.1 — wybór człowieka | od którego przedmiotu zaczyna nowy warunek i jakie ma cele |
| 8 | Warunek „Mam co najmniej” odsłania to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku postaci. | sentence of D-121 | pytanie 6, 6.1 (*Not chosen* trzyma odsłonięcie przy pierwszej eksploracji) — wybór człowieka | kiedy gracz dostaje warunek |
| 9 | W wyborze okna reguły „Mam co najmniej” stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas”. | sentence of D-290 | pytanie 6, 6.1 — wybór człowieka | miejsce komórki w wyborze warunków |
| 10 | Symulacja pomija regułę programu, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, w całości, jak regułę z takim warunkiem. | sentence of D-126 | pytanie 8 (*Not chosen* trzyma część liczoną jako niespełniona) — wybór człowieka | czy część poza repertuarem wyłącza całą regułę, czy liczy się jako niespełniona |
| 11 | Symulacja pomija grupę reguł, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, razem ze wszystkimi jej regułami. | sentence of D-127 | pytanie 8 — wybór człowieka | jak przy wierszu 10, dla grupy |
| 12 | Czytnik programów poprzedniego zapisu bierze każdy dawny warunek reguły i grupy jako warunek z jednego warunku, o ile kształt warunku tego wymaga. | sentence of D-401 | pytanie 9 (*Not chosen* trzyma brak wciągania) — wybór człowieka | czy programy sprzed zmiany wciągają się, czy są pomijane jako nieczytelne |
| 13 | „Mam co najmniej” bez celu do wskazania stoi w wyborze wyszarzony z powodem „nie znasz jeszcze celu”, jak „Zapas poniżej”. | sentence of D-289 | punkt 5 *To do* i *Decisions in play*, D-289 — wyprowadzone z odpowiedzi „cel: przedmioty plecaka, które postać zna, jak „Zapas poniżej”” (pytanie 6); przyjęte przez człowieka: doradca dnia w imieniu Mariusza, 2026-12-10, „T6 wiersz 13: a.”; droga niewybrana — odrzucić: „cykl sam wybiera, jak wygląda taka komórka, i nigdzie tego nie zapisuje; gracz jej i tak nie zobaczy. Koszt: nic teraz; gdyby późniejsza zmiana gry sprawiła, że ten stan zachodzi, wygląd komórki będzie tym, co wybrał cykl, bez zapisanej zasady. Cofnięcie później: tanie — zdanie D-289 można dopisać kiedykolwiek.” | czy komórka bez celu jest wyszarzona z powodem, ukryta, czy otwiera puste pole celu |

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
