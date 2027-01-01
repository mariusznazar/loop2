# Handoff — slice 4 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 4.
- Worktree (work from its root and commit there, on its branch): .runs/slice-4
- Base of the slice: 5772af3a2b009d5b5c69ca685955e2439bc66077
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-4-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-4/.runs/executor-4/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 4 — The solving of „Las — głębiej” opens the journeys

- **Goal:** The data of the lands name the map whose solving opens the journeys, and the new module `journey-opening.ts` says from the solved maps whether they are open; no file of the view names that map. The minute that solves it reveals „Idź — obóz” together with what else the minute reveals, as a map's recipe is (`withRecipe`, `isRecipe`), and no earning loop or camp does. A reset of „Odkrycia” alone keeps the action known while the map is solved; a reset of „Mapy” closes the journeys and leaves the action known. The data of the lands also give each land the name the player reads, „Las”, „Pustkowie” and „Martwa strefa”, and its temperatures as the page of the journey writes them. The reason of a suppressed skill is „wygaszone w tej krainie” where the run is a journey and stays „wygaszone na tej mapie” on a map.
- **Change:** `src/browser/sim/data/lands.ts` ·
  `src/browser/sim/journey-opening.ts` ·
  `src/browser/sim/map-recipe.ts` ·
  `src/browser/sim/reset-scope.ts` ·
  `src/browser/sim/understanding.ts` ·
  `tests/sim/journey-opening.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-content-data.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:165-165` Context, the pattern of the recipe ·
  `foundations/decisions.md:9328-9361` D-118 ·
  `foundations/decisions.md:9850-9865` D-1006 ·
  `foundations/decisions.md:4567-4586` D-402 ·
  `foundations/decisions.md:4657-4679` D-548 ·
  Foundation entries, rows 10, 11 and the row of D-1471 ·
  `src/browser/sim/surroundings.ts` ·
  `src/browser/sim/game.ts:780-900` passMinutes
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/sim/journey-opening.test.mjs` ·
  `npm test -- tests/sim/map-recipe.test.mjs` ·
  `npm test -- tests/sim/reset-scope.test.mjs` ·
  `npm test -- tests/sim/suppression-reasons.test.mjs` ·
  `npm test -- tests/sim/completed-understanding.test.mjs` ·
  `npm test -- tests/sim/content-identifiers.test.mjs`
- **Depends on:** Slice 2 · rows 10, 11, D-1471 (Slice 1)
- **Can run beside:** Slices 3, 5, 16

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — Napisy podróży mówią „w tej krainie”, „w odkrytym świecie” i „podróż” tam, gdzie na mapie stoi „na tej mapie”, „wyprawa” i „przejście”. — D-310, D-172, D-287 (entry)
- Settlements to record, row 11 — Kto ma rozwiązaną mapę „Las — głębiej”, ten zna „Idź — obóz”: od jej rozwiązania, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”. — D-118, D-402, D-548 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 10 — D-310, D-172, D-287 — D-310 — D-310, D-172, D-287 (entry)
- Foundation entries, row 11 — D-118, D-402, D-548 — D-118 — D-118, D-402, D-548 (entry)

## Passages of the task that your section names

task.md lines 25-29:

1. **Otwarcie podróży.** Podróże otwiera rozwiązanie mapy „Las — głębiej”, dla całej drużyny.
   - W tej samej chwili gracz poznaje czynność „Idź — obóz”; okno po rozwiązaniu mapy wymienia ją jak każde odkrycie z tej minuty. Kto ma tę mapę już rozwiązaną, poznaje ją przy wczytaniu gry.
   - Kto ma tę mapę rozwiązaną, ten czynność zna, także po wyzerowaniu samych „Odkryć”. Wyzerowanie „Map” zamyka podróże do ponownego rozwiązania mapy, a czynność zostaje poznana.
   - Okno po rozwiązaniu „Las — głębiej” ma przycisk „Otwarte: podróż →”, pierwszy przed przyciskami otwartych map. Prowadzi na stronę podróży i o niezapisane zmiany programu pyta tak jak tamte. Stoi tylko po rozwiązaniu, które podróże otworzyło.
   - Osobnego okna samouczka nie ma.
task.md lines 36-43:

3. **Strona podróży** pod adresem `#/mapy/podroz`, z „← Mapy”: obrazek trzech krain z tytułem „Podróż” i zdaniem „Świat bez końca, za każdym razem nowy”, pod nim sekcja „Krainy” i karta „Wyślij w podróż”. Przed otwarciem podróży adres prowadzi do Siedziby, jak adres zamkniętej mapy.
   - „Krainy” mają trzy linie, z temperaturą z danych krain: „Las — 0 do −9 °C, patyki i jedzenie”, „Pustkowie — −13 do −22 °C, prawie nic”, „Martwa strefa — 37 °C, magia nie działa”.
   - Karta ma kafelki postaci, listę „Program” z tym samym programem na mapę, który postać ma na karcie wysyłania na mapę, „Wejdzie: …”, „Wyrusz jako {imię} →”, a przy „Czekaj na komplet” i brakach nieczynny przycisk z „Brakuje do kompletu: …” w miejscu „Wejdzie: …”.
   - Nie ma w niej oceny programu, pętli, linii o wprawie, żadnego z ostrzeżeń karty mapy ani listy reguł, których postać nie wykona. Przy „Restart” na ekranie podróży ostrzeżeń też nie ma.
   - Gdy żadnej postaci nie da się wybrać, przycisk na karcie i w pasku telefonu to nieczynne „Wyrusz →”, a reszta zachowuje się jak na karcie mapy.
   - Postać w podróży, w przejściu mapy albo w pętli ma kafelek przygaszony. W podróży jego linia brzmi „Podróż: {kraina}”, a po końcu „Podróż: {kraina} · postać zginęła” albo „ · postać wróciła”, tak samo na karcie wysyłania na mapę.
   - Gdy podróż trwa albo czeka na zakończenie, „Wyrusz jako {imię} →” jest nieczynny, a pod nim stoi „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, w tym drugie zdanie jako odnośnik do niej. Przejście mapy innej postaci wyruszenia nie blokuje, a podróż nie blokuje wysłania innej postaci na mapę.
   - Na telefonie karta stoi pierwsza, a na dole pasek z postacią, programem i „Wyrusz →”.
task.md lines 55-62:

7. **Słowa w podróży.** Napisy, które na mapie mówią o mapie, wyprawie albo przejściu, w podróży mówią o krainie albo podróży, między innymi:
   - powód przy regule „wygaszone w tej krainie”;
   - uwaga przy wyborze rzeczy „leży w odkrytym świecie” albo „nie ma go w odkrytym świecie”;
   - „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” i dalsza część bez zmian;
   - na ekranie Programy „Zmiany tutaj nie dotykają podróży.”, osobno od zdania o przejściu mapy, gdy trwają obie rzeczy;
   - w zakładkach ekranu Postać „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” i „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”.

   Bez zmiany zostają nazwa „Plan wyprawy”, bo to część programu wspólna z mapami, i słowa o rozwiązaniu mapy w zdaniu o wskrzeszeniu.
task.md lines 165-165:

- Przepis potrawy jest wzorem dla „Idź — obóz”: daje go rozwiązanie mapy, a rozwiązanie po wyzerowaniu odkryć daje go znowu (D-1006). Różnica: podróże są po takim wyzerowaniu otwarte, więc czynność nie może czekać na ponowne rozwiązanie.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-118: foundations/decisions.md:9342-9377
- D-172: foundations/decisions.md:10617-10635
- D-287: foundations/decisions.md:13757-13822
- D-310: foundations/decisions.md:12924-12967
- D-402: foundations/decisions.md:4569-4588
- D-548: foundations/decisions.md:4659-4683
- D-1006: foundations/decisions.md:9866-9881
- D-1471: foundations/decisions.md:17673-17687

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
