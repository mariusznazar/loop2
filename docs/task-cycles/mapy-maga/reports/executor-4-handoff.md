# Handoff — executor of slice 4, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `440800ffb3afdd45f171d0800952cd258aa6d937`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 4 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 4 — A suppressed skill leaves the repertoire on its map

- **Goal:** on a map run whose map's data list a skill as suppressed (Slice 2), the repertoire of the character is computed as if that skill did not stand among the predispositions of its archetype, so its actions and its branch actions are not in it (D-120 as changed, row 1): the pick and the combat pick pass over a rule with such an action as one outside the repertoire, and the rule stays in the program (D-126). One computation serves the pick of the manual map run, the earning loop (`src/browser/sim/loop.ts`), the judging (`src/browser/sim/judging.ts`), `editorRepertoire` during that map run and the start of a map run in the balance instrument (`startOf` in `balance/engine.mjs`), so the instrument ends a run on such a map as the game does (D-119, invariant instrument-game-agreement). Outside a map run nothing is suppressed. `knownRepertoire` and the Understanding stay as they are: a discovery is made on such a map as on any other (*To do* 3, first bullet; D-119). The map enters as an input the functions take where a map run gives it; `programOf` and `repertoireOf`, called by about forty test cases and by `balance/engine.mjs`, keep working for their callers as written today (an optional input or a new function beside them), so the slice does not rewrite their call sites. The suppression is read from the map's data where it is used and is never kept in the game state. The failing tests come first: in a new file `tests/sim/suppression.test.mjs`, on `deadZone` from the game's data, a rule with an action of a suppressed spell passed over in the pick and in the combat pick while the rule stays in the program, the same action in the repertoire on another map, and a discovery still made on Martwa strefa; and in `tests/balance/agreement.test.mjs` a case on Martwa strefa with a program that casts a spell, the instrument ending each seed as the game does. The reason such a rule shows is Slice 6's.
- **Change:** `src/browser/sim/understanding.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/judging.ts` · `balance/engine.mjs` · `tests/sim/suppression.test.mjs` · `tests/balance/agreement.test.mjs`
- **Read:** `.runs/task-cycles/mapy-maga/task.md:30-34` To do, item 3 · `.runs/task-cycles/mapy-maga/task.md:64-69` Questions to settle, Q3 · `.runs/task-cycles/mapy-maga/task.md:142-143` Context · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `foundations/decisions.md:7881-7913` D-119 · `foundations/decisions.md:7914-7944` D-120 · `foundations/decisions.md:8582-8601` D-126 · `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/invariants.md:226-235` simulation-inputs · Foundation entries row D-120
- **Model:** strongest — it designs how the map enters the one computation of the repertoire that the pick, the combat pick, the loop, the judging, the editor and the instrument share, without rewriting its many call sites.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/suppression.test.mjs` (written first, failing on the base of the slice) · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries row D-120

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Dane mapy wymieniają wygaszone umiejętności, a na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu; reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126). (written as D-120, see its range below)

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:30-34` To do, item 3:

3. Wygaszanie umiejętności przez mapę (Q3): dane mapy wymieniają wygaszone umiejętności, a na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu. Reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126) i w edytorze kopii przejścia ma powód „wygaszone na tej mapie”; karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. Zmienia to D-120, D-327 i zdania o powodach D-289, D-308 i D-310, jak podaje *Decisions in play*. Dalej, z rozstrzygnięć listy decyzji (`.runs/decisions-list/mapy-maga.md` repozytorium loop2, *Verdicts* V1–V4):
   - wygaszenie odbiera tylko użycie: odkrycie działa na tej mapie jak na każdej (D-119), a „ani gałęzi” obejmuje też bierne skutki wykupionych gałęzi wygaszonej umiejętności, jak w starej grze (`src/sim/focus.ts`: „wygaszenie drzewa zdejmuje jedno i drugie, nie tylko czynności, które ono hoduje”);
   - powód „wygaszone na tej mapie” bierze się z osobnego sprawdzenia mapy przejścia, nie z wyjęcia umiejętności z wiedzy, którą pokazuje edytor (`knownRepertoire` w `src/browser/sim/understanding.ts`), więc odkryta czynność wygaszonej umiejętności nigdy nie ma powodu „jeszcze nieodkryte”;
   - gdy reguła albo komórka panelu ma kilka powodów, stoją w kolejności starej gry, którą D-310 przyjmuje („the order is that of loop”; `whySilent` w `src/sim/focus.ts` starej gry): najpierw „jeszcze nieodkryte: {name}”, potem „gałąź niewykupiona”, na końcu „wygaszone na tej mapie”;
   - wiersze „gasi: {umiejętność}” podają nazwę umiejętności z danych (np. „Rzucanie czaru Płomyk”), każdy w `warning`, za wierszami pułapów, jak `src/components/probe/MapPage.tsx` starej gry; część „Odbiera” stoi też na mapie bez pułapów, gdy ma takie wiersze — dziś mapa bez pułapu nie ma tej części (`capLines` w `src/browser/view/map-lines.ts`; test „a map with no cap has no part „Odbiera”” w `tests/view/maps-screen.test.mjs`).

`.runs/task-cycles/mapy-maga/task.md:64-69` Questions to settle, Q3:

- Q3. O co pyta Martwa strefa po przeprojektowaniu — czy gra dostaje wygaszanie drzew czarów maga przez mapę, tak jak w starej grze, i jak gracz je widzi?
  - Answer: a) jak w starej grze: dane mapy wymieniają wygaszone umiejętności — na Martwej strefie wszystkie drzewa czarów maga, Płomyk i drzewa z zadania 12 — i na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu. Reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126) i w edytorze kopii przejścia ma powód „wygaszone na tej mapie” (słowa starej gry; ustawienie domyślne do weta, bez weta); karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. Mapa jest na tyle ciepła, że da się ją przeżyć bez ognia, a wynik poprawiają tłuk, opatrunki i umiejętności wspólne. Koszt podany przy drodze: nowe pole danych mapy i nowa reguła symulacji, z testami; zmienia D-120, D-327 i zdania o powodach D-289, D-308 i D-310; cofnięcie średnie — kod symulacji, widoku i testów. Słaby punkt podany przy drodze: w pomiarze na danych starej gry program 11 reguł bez ognia, czaru, tłuka i opatrunku rozwiązywał Martwą strefę na 97,4%; stoi dziś wśród programów wzorcowych i nie używa czarów, więc wygaszenie go nie dotyka — mapa może wyjść łatwiejsza od jaru, a wtedy cykl podniesie jej liczby, np. liczbę wilków do pokonania, tylko tyle, ile trzeba do kolejności trudności.
  - Not chosen:
    - b) bez wygaszania: Martwa strefa jest mapą walki, która pyta o tłuk i opatrunki naraz — same dane, bez kodu; brakuje celu: o tłuk pyta już jar, a o opatrunek wataha, więc mapa nie pyta o nic nowego, i znika „program bez czarów”, o który pyta tabela; cofnięcie tanie.
    - c) wygaszanie jak w a, ale bez wiersza „gasi:” na karcie — mniej pracy w widoku, a D-327 zostaje; gracz dowiaduje się o wygaszeniu dopiero z przejścia, choć D-325 stoi na tym, że gracz poznaje wymagania mapy z karty, zanim wyśle postać; cofnięcie tanie.
  - Source: human — Mariusz przez doradcę dnia, 2026-11-29, pakiet rundy, pozycja 30 = pytanie Q3 rozmowy `.runs/project-refinement/mapy-maga.md` (tura 18): „30 a”; pełny tekst pytania w turze 16 rozmowy `.runs/project-refinement/kamien-i-tluk.md`. Słowa starej gry: `the repository of the predecessor game`, gałąź `feat/archetypes`, cdc7c0d, `src/components/probe/MapPage.tsx:253`, `src/components/probe/silenceLabels.ts:11`; pomiar 97,4%: `analizy_fable/krytyka_progresji_loop2.md`, 3.3.

`.runs/task-cycles/mapy-maga/task.md:142-143` Context:

- Pustkowie w danych starej gry: 5 × 5, losowe wejście, 5 °C („31 minut do wychłodzenia bez ognia — najzimniej w katalogu”), passa 480 minut, bez napaści, wnoszenie do 10 sztuk, rzadkie jagody (gęstość 0.3, zapas 6, odnowienie 60) i kamień, który się nie odnawia (0.3, 15), ani jednego patyka; otwiera je Las; cel „Osiem godzin bez poprawki, na mrozie i bez jednego patyka.”; komentarz danych: „Mag przechodzi ją Otuliną, każdy inny musi wnieść drewno — a dziesięć sztuk to jedno ognisko i dwa dorzucenia, około stu minut ognia. Mapa nie pyta „czy masz X" (D28), tylko „czy przetrwasz bez ognia".” (`the repository of the predecessor game`, gałąź `feat/archetypes`, cdc7c0d, `src/sim/data/maps.ts`, mapa `wasteland`).
- Martwa strefa w danych starej gry: 5 × 5, losowe wejście, 37 °C, bez passy, trzy pokonane napaści wilka (szansa 0.015 na minutę po 90 minutach spokoju), pula zasobów lasu; otwiera ją Pustkowie; cel „Trzy wilki bez jednego czaru.”; wygasza umiejętności `flame`, `wrap`, `spark`, `gust`, `sense`, `mend` — wszystkie drzewa czarów maga; komentarz danych: „wygaszony Płomyk znaczy, że mag nie rozpali tu ognia wcale, więc mapa musi dać się przeżyć bez ognia. Dopiero przy 37 °C ciało nie stygnie” (tamże, mapa `deadZone`, i pole `suppresses` typu `MapDef`: „Umiejętności wygaszone na tej mapie — postać ich tu nie użyje, choćby je miała i wykupiła w nich stopnie.”).

## Foundation entries to read, each whole, with their current ranges

- D-119: `foundations/decisions.md:7881-7913`
- D-120: `foundations/decisions.md:7914-7958`
- D-126: `foundations/decisions.md:8596-8615`
- instrument-game-agreement: `foundations/invariants.md:1438-1447`
- simulation-inputs: `foundations/invariants.md:226-235`
- D-120, as the foundation step wrote it: `foundations/decisions.md:7914-7958`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/coding-balance-instrument.md`
- `guidelines/testing.md`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-4/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-4-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
