# Handoff — slice 9 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 9.
- Worktree (work from its root and commit there, on its branch): .runs/slice-9
- Base of the slice: 680ec3bee03b7b1b0b930ac598b0f48df1a29296
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-9-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-9/.runs/executor-9/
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

### Slice 9 — The addresses of the page and of the screen of a journey

- **Goal:** Two kinds of screen: `journeyPage` at `#/mapy/podroz`, read before the address of a map, and `journey` at `#/postac/{n}/podroz`. Before the journeys are open the first leads to Siedziba, as the address of a closed map does; the second leads to Postać of the character where that character is on no journey and to Siedziba where there is no such character. The menu marks „Mapy” for the page and nothing for the screen. A loaded game opens the map run where there is one and the screen of the journey where there is only a journey. The entries of the two screens, `journey-page-entry.ts` and `journey-entry.ts`, join the table of the view; until Slices 20 and 22 fill them each draws only its heading, and nothing of the game links to them. `tests/browser/screen-layout.test.mjs` fails for the two new kinds until Slice 24. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/screen-address.ts` ·
  `src/browser/view/game-view.ts` ·
  `src/browser/view/journey-entry.ts` ·
  `src/browser/view/journey-page-entry.ts` ·
  `tests/view/screen-address.test.mjs` ·
  `tests/view/journey-address.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  `foundations/decisions.md:4958-4996` D-281 ·
  `foundations/decisions.md:3287-3311` D-96 ·
  Foundation entries, rows 6 and 14 ·
  `src/browser/view/screen-registry.ts:20-90` ScreenEntry ·
  `foundations/invariants.md:1478-1487` page-address-fragment
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** trust boundary — the page address
- **Checks:** `npm test -- tests/view/screen-address.test.mjs` ·
  `npm test -- tests/view/journey-address.test.mjs` ·
  `npm test -- tests/view/screen-registry.test.mjs` ·
  `npm test -- tests/view/page-screens-by-address.test.mjs`
- **Depends on:** Slices 4, 6 · rows 6, 14 (Slice 1)
- **Can run beside:** Slices 5, 7, 8, 11–18, 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Po wczytaniu gry otwiera się przejście mapy, jeśli jest, a sama podróż otwiera swój ekran. — D-1474, with D-96 (entry)
- Settlements to record, row 14 — Strona podróży ma adres `#/mapy/podroz`, a jej ekran `#/postac/{n}/podroz`. — D-281, invariant page-address-fragment (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-1474, with D-96 — D-1474 — D-1474, with D-96 (entry)
- Foundation entries, row 14 — D-281, invariant page-address-fragment — D-281 — D-281, invariant page-address-fragment (entry)

## Passages of the task that your section names

task.md lines 36-43:

3. **Strona podróży** pod adresem `#/mapy/podroz`, z „← Mapy”: obrazek trzech krain z tytułem „Podróż” i zdaniem „Świat bez końca, za każdym razem nowy”, pod nim sekcja „Krainy” i karta „Wyślij w podróż”. Przed otwarciem podróży adres prowadzi do Siedziby, jak adres zamkniętej mapy.
   - „Krainy” mają trzy linie, z temperaturą z danych krain: „Las — 0 do −9 °C, patyki i jedzenie”, „Pustkowie — −13 do −22 °C, prawie nic”, „Martwa strefa — 37 °C, magia nie działa”.
   - Karta ma kafelki postaci, listę „Program” z tym samym programem na mapę, który postać ma na karcie wysyłania na mapę, „Wejdzie: …”, „Wyrusz jako {imię} →”, a przy „Czekaj na komplet” i brakach nieczynny przycisk z „Brakuje do kompletu: …” w miejscu „Wejdzie: …”.
   - Nie ma w niej oceny programu, pętli, linii o wprawie, żadnego z ostrzeżeń karty mapy ani listy reguł, których postać nie wykona. Przy „Restart” na ekranie podróży ostrzeżeń też nie ma.
   - Gdy żadnej postaci nie da się wybrać, przycisk na karcie i w pasku telefonu to nieczynne „Wyrusz →”, a reszta zachowuje się jak na karcie mapy.
   - Postać w podróży, w przejściu mapy albo w pętli ma kafelek przygaszony. W podróży jego linia brzmi „Podróż: {kraina}”, a po końcu „Podróż: {kraina} · postać zginęła” albo „ · postać wróciła”, tak samo na karcie wysyłania na mapę.
   - Gdy podróż trwa albo czeka na zakończenie, „Wyrusz jako {imię} →” jest nieczynny, a pod nim stoi „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, w tym drugie zdanie jako odnośnik do niej. Przejście mapy innej postaci wyruszenia nie blokuje, a podróż nie blokuje wysłania innej postaci na mapę.
   - Na telefonie karta stoi pierwsza, a na dole pasek z postacią, programem i „Wyrusz →”.
task.md lines 44-49:

4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
task.md lines 72-75:

11. **Podróż na innych ekranach.**
    - Karta postaci w Siedzibie i ekran Postać mówią „Podróż: {kraina} · minuta {m}”, a po końcu dodają „ · postać zginęła” albo „ · postać wróciła”. „Podejrzyj podróż” na karcie prowadzi na jej ekran. Ramka, kropka i brak „Wybierz mapę →” są takie jak przy przejściu mapy.
    - W górnym pasku poza ekranem podróży stoi „Wróć do podróży · {kraina} · minuta {m}”, osobno od „Wróć do przejścia · …”, które stoi pierwsze. Na ekranie jednego z nich zostaje odnośnik do drugiego. Na telefonie każdy ma własny wiersz.
    - Po zalogowaniu i wczytaniu gry otwiera się przejście mapy, jeśli jest, a gdy jest sama podróż, jej ekran: trwająca w pauzie, skończona z oknem końca.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-96: foundations/decisions.md:3287-3311
- D-281: foundations/decisions.md:4962-5002
- D-1474: foundations/decisions.md:17725-17739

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
