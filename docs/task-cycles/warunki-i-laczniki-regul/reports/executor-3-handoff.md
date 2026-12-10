# Handoff: executor-3, slice 3

You are the executor of slice 3 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `dace0726e216f6f0f7a745f803cf72bb3d2c5264`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-3/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-3-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.

## Your slice, copied word for word from the plan

### Slice 3 — „Mam co najmniej” in the program editor

- **Goal:** In the window of a rule and of a group, the cell „Mam co najmniej” that Slice 2 put in the pick of conditions works as „Zapas poniżej” does (To do 5): picking it makes the condition „Mam co najmniej 1 szt. · Patyk” where the character knows Patyk, else with the first item the character knows in the order of the data (Foundation entries, row 9, the changed D-423); its fields are condition, number, target; the number field takes 1 to 50 by 1; its targets are the items of the backpack the character knows, as those of „Zapas poniżej”; with no target to point at it stands greyed with „nie znasz jeszcze celu” (Foundation entries, row 8, the changed D-289); a switch between it and „Zapas poniżej” builds a fresh condition of the kind picked, as every switch of kind does today; its sentence reads „Mam co najmniej 5 szt. · Patyk” in the row of a rule, in the header of a group, in the entry of the chronicle and in the list of rules that did not fire in the end window. The settlements this slice makes true are rows 7 and 13. The tests come first, in the new file `tests/view/item-at-least-editor.test.mjs`; `tests/view/program-editor.test.mjs`, which Slice 2 left failing because its test of every program the editor builds writes out the keys of `CONDITIONS`, takes the new kind there and its items, and passes again; its test „the conditions of the pick stand in four sections with no names, in the order of D-290”, which fails since Slice 2 put the cell in the pick, takes „Mam co najmniej” after „Zapas poniżej” in its list. The grid test of `tests/view/rule-editor.test.mjs` leaves out, since Slice 2, the pick of the new cell by Enter: this slice puts that assertion back. Walk in the running game what this slice shows and what Slice 2 left to it: To do 5, every bullet, in the window on Programy and on the screen of a map run, in the computer and the phone layout.
- **Change:** `src/browser/view/condition-edits.ts` · `src/browser/view/program-editor.ts` ·
  `src/browser/view/rule-sentence.ts` · `tests/view/item-at-least-editor.test.mjs` ·
  `tests/view/program-editor.test.mjs` · `tests/view/rule-editor.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:42-48` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:95-102` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:221-229` Settlements to record ·
  Foundation entries, rows 3, 8 and 9 · `foundations/decisions.md:10603-10615` D-423 ·
  `foundations/decisions.md:10621-10683` D-289 · `foundations/decisions.md:10797-10852` D-306 ·
  `foundations/decisions.md:11071-11086` D-486 · `foundations/decisions.md:8951-8968` D-376 ·
  `foundations/invariants.md:236-246` content-identifiers · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group ·
  `tests/view/program-editor.test.mjs:162-232` · `tests/view/program-editor.test.mjs:809-1000` ·
  `tests/view/program-editor.test.mjs:1318-1346` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of `tests/view/item-at-least-editor.test.mjs` first ·
  `npm test -- tests/view/item-at-least-editor.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` ·
  `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-panel-descriptions.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2 · Foundation entries, rows 8 and 9

Rows of the task's *Settlements to record* that the section above names:
- row 6 — „Mam co najmniej” przyjmuje od 1 do 50 sztuk co 1, na start 1. (entry D-376, foundations/decisions.md:8971-8992)
- row 7 — Nowy warunek „Mam co najmniej” zaczyna od Patyka, gdy postać go zna, inaczej od pierwszego znanego przedmiotu w kolejności danych; jego cele to przedmioty plecaka, które postać zna. (entry D-423, foundations/decisions.md:10680-10701)
- row 13 — „Mam co najmniej” bez celu do wskazania stoi w wyborze wyszarzony z powodem „nie znasz jeszcze celu”, jak „Zapas poniżej”. (entry D-289, foundations/decisions.md:10706-10774)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:10603-10615` of the plan is now `foundations/decisions.md:10680-10701`
- `foundations/decisions.md:10621-10683` of the plan is now `foundations/decisions.md:10706-10774`
- `foundations/decisions.md:10797-10852` of the plan is now `foundations/decisions.md:10891-10954`
- `foundations/decisions.md:11071-11086` of the plan is now `foundations/decisions.md:11172-11188`
- `foundations/decisions.md:8951-8968` of the plan is now `foundations/decisions.md:8971-8992`
- `foundations/invariants.md:236-246` of the plan is now `foundations/invariants.md:236-247`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 3 (D-376, foundations/decisions.md:8971-8992): | D-376 — the projected change whole (the paragraph of „mam co najmniej N sztuk”), the exception added to the first sentence and the test „from the number up” added to *Verification* in the cycle's words, and the numbers of „Mam co najmniej”: 1 to 50 by 1, 1 at first | decision change, marked `the cycle's` for the added words | projected change of D-376; question 13; *Settlements to record*, row 6 | Slices 2 and 3 |
- row 8 (D-289, foundations/decisions.md:10706-10774): | D-289 — „Mam co najmniej” with no target to point at stands greyed with „nie znasz jeszcze celu” | decision change | *Settlements to record*, row 13 | Slice 3 |
- row 9 (D-423, foundations/decisions.md:10680-10701): | D-423 — a new „Mam co najmniej” starts with Patyk where the character knows it, else with the first item it knows in the order of the data, its targets the items of the backpack the character knows | decision change | *Settlements to record*, row 7 | Slice 3 |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 42-48:

5. W zamkniętej liście warunków staje warunek „Mam co najmniej” — liczba sztuk przedmiotu w plecaku, spełniony od liczby w górę (projektowana zmiana D-376; pytanie 6):
   - wiersz w edytorze czyta się „Mam co najmniej 5 szt. · Patyk”; opis w danych: „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”;
   - liczby od 1 do 50 sztuk co 1, na start 1;
   - cel: przedmioty plecaka, które postać zna, jak przy „Zapas poniżej”; na start Patyk, gdy postać go zna, inaczej pierwszy znany przedmiot w kolejności danych (jak D-423);
   - odsłania go to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku postaci (D-121);
   - w wyborze okna reguły stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas” (D-290).
   - gdy postać nie zna żadnego przedmiotu, który mógłby być jego celem, stoi w wyborze wyszarzony z powodem „nie znasz jeszcze celu”, jak „Zapas poniżej” (D-289; wiersz 13 *Settlements to record*).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 95-102:

- Pytanie 6: jak nazywa się warunek „mam co najmniej N sztuk”, jakie liczby przyjmuje, od jakiego przedmiotu zaczyna, co go odsłania i gdzie stoi w wyborze okna reguły (6.1) — i czy słowa „mam co najmniej N sztuk” w projektowanej zmianie D-376 są nazwą warunku w grze, czy opisem (6.2)?
  - Answer: 6.1 — propozycja z nazwą „Mam co najmniej”: wiersz czyta się „Mam co najmniej 5 szt. · Patyk”; opis w danych „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.”; liczby od 1 do 50 sztuk co 1, na start 1 („co najmniej 0” byłoby zawsze spełnione, 50 jak przy „Zapas poniżej”); cel: przedmioty plecaka, które postać zna, jak „Zapas poniżej”, na start Patyk, gdy postać go zna, inaczej pierwszy znany przedmiot w kolejności danych (jak D-423); odsłania go to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku (D-121); w wyborze stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas” (D-290). Nazwa w grze jest ta sama co w definicji i planie (wielka litera i „szt.” po liczbie to sposób, w jaki edytor pisze każdą nazwę i jednostkę), więc nic nie wraca do definicji. Słaby punkt, który pytanie podało: „Mam co najmniej” obok „Zapas poniżej” nie mówi, że to ta sama liczba czytana z dwóch stron, i jest jedynym warunkiem w pierwszej osobie. 6.2 — opis tego, co warunek sprawdza. Pytanie 6.2 stało tylko przy nazwie „Zapas co najmniej”; przy nazwie „Mam co najmniej” nazwa zgadza się z tymi słowami przy obu czytaniach, a odpowiedź zostaje zapisana tak, jak padła.
  - Not chosen:
    - 6.1 a, nazwa „Zapas co najmniej” (para do „Zapas poniżej”, wiersz „Zapas co najmniej 5 szt. · Patyk”), reszta jak w odpowiedzi — koszt jak w odpowiedzi „oraz to, co mówi pytanie 6.2, bo nazwa „Zapas co najmniej” różni się od słów zatwierdzonej definicji”; „Zapas” brzmi jak zapas na przeżycie, a warunek służy głównie wytwarzaniu.
    - 6.1 b2, na start 5 zamiast 1 — „nowy warunek staje z liczbą 5, więc gracz ustawia liczbę przy prawie każdym przepisie w dół — przepisy przedmiotów biorą od 1 do 8 sztuk jednego przedmiotu, a 24 z 27 pozycji przepisów biorą 1–3 sztuki”; „Koszt ponad a: nic — inna liczba w tym samym wierszu danych i w zdaniu D-376. Cofnięcie później: tanie (dane).”
    - 6.1 b3, odsłonięcie razem z „Zapas poniżej”, przy pierwszej skończonej eksploracji — „gracz widzi warunek od pierwszych minut gry, zanim cokolwiek wytwarza, więc wybór warunków nowego gracza jest od początku o jedną komórkę dłuższy”; „Koszt ponad a: nic — inne zdarzenie w tym samym wierszu danych i inne zdanie D-121. Cofnięcie później: tanie (dane i zdanie decyzji).”
    - 6.2 b, nazwa warunku w grze — przy nazwie innej niż słowa definicji zmiana definicji i ponowne zatwierdzenie jej gotowości: „dopóki zmieniona definicja nie przejdzie zatwierdzenia, żadne zadanie projektu nie staje się gotowe — także zadania 1, 2, 4 i 5 tej rundy, których nazwa tego warunku nie dotyczy”.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q6) nie ma wśród wyjątków, więc przyjęte drogi polecane 6.1 b1 i 6.2 a; dane do kosztów: `src/browser/sim/data/conditions.ts:108-120` i `src/browser/sim/data/items.ts:249-581`, `origin/main` 432adf8d.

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
