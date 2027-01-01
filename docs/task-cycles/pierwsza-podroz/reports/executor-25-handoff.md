# Handoff — slice 25 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 25.
- Worktree (work from its root and commit there, on its branch): .runs/slice-25
- Base of the slice: c98f0d1a5b2a4c3808f0b12f5691b4c5b900b99c
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-25-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-25/.runs/executor-25/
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

### Slice 25 — The journey is walked in the real game

- **Goal:** The tests in the browser get a journey: the known game has the opening map solved and a journey of another character, the two new kinds of screen stand among the screens, and a test opens the page and the screen in both layouts with nothing scrolling sideways and no text outside its place. The skill `loop2-play` says how to start a journey, watch it and end it. Then walk the built game on a computer and at 360 × 740, for Slices 9 to 23 too, which leave their walk here: start from Mapy, cross a border of lands and come back with loot in the chest; end another journey in a death; open the drawing, „Powiększ” and the table of tiles of a journey of 1800 minutes at „2×”; look at the screen of a map run, the card of sending and the end window of a map beside their look before; after a load see a journey go on and an ended one come back ended; and use „Zacznij od nowa” with „Postacie”, „Odkrycia” and „Wszystko” during a journey. Keep screenshots of the strip, the page, the screen, „Powiększ” and both end windows, computer and phone, under `docs/task-cycles/pierwsza-podroz/reports/screens/` for the description of the request. A fault of the product goes into the report with its steps and is not mended here. Also judge by eye what earlier slices left unseen: the line „Las · 4 kafelki od obozu” in its own row on a phone and the header of the journey at 1280 px, the scene at the change from a journey to a map run and back on real WebGL, the ways back of the menu bar in the phone layout, and the card standing first on the page of a journey at phone width. One browser at a time, headless, with at least 6 GB of memory free; `tests/browser` through the queue `heavy.py`.
- **Change:** `.claude/skills/loop2-play/SKILL.md` ·
  `tests/browser/known-game.mjs` ·
  `tests/browser/screens.mjs` ·
  `tests/browser/journey.test.mjs`
- **Read:** `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `.the-way/guidelines/prose.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:30-35` To do 2 ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  `docs/task-cycles/pierwsza-podroz/task.md:44-49` To do 4 ·
  `docs/task-cycles/pierwsza-podroz/task.md:50-53` To do 5 ·
  `docs/task-cycles/pierwsza-podroz/task.md:54-54` To do 6 ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:63-63` To do 8 ·
  `docs/task-cycles/pierwsza-podroz/task.md:64-64` To do 9 ·
  `docs/task-cycles/pierwsza-podroz/task.md:65-71` To do 10 ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  `docs/task-cycles/pierwsza-podroz/task.md:76-76` To do 12 ·
  `docs/task-cycles/pierwsza-podroz/task.md:77-77` To do 13 ·
  `docs/task-cycles/pierwsza-podroz/task.md:79-79` To do 15 ·
  `docs/task-cycles/pierwsza-podroz/task.md:81-86` Acceptance criteria ·
  `docs/task-cycles/pierwsza-podroz/task.md:177-177` Context, PR 332, not seen in a browser ·
  `tests/browser/screen-layout.test.mjs` ·
  the mock-ups in the folder that the task's Context names, for the look
- **Model:** same — the walk judges the whole change by eye
- **Risk:** none
- **Checks:** `npm test -- tests/browser/journey.test.mjs` ·
  `npm test -- tests/browser/screen-layout.test.mjs` ·
  the walk above, each step with what was seen and its screenshot
- **Depends on:** Slice 24
- **Can run beside:** none

## Passages of the task that your section names

task.md lines 30-35:

2. **Pas „Podróż” na ekranie Mapy**, w zakładce „Krainy”, nad krainami:
   - nagłówek „Podróż”, obok „świat bez końca, za każdym razem nowy”, obrazki Lasu, Pustkowia i Martwej strefy, napis „Las · Pustkowie · Martwa strefa” i przycisk „Wyrusz w podróż →”, który prowadzi na stronę podróży;
   - gdy podróż trwa albo czeka na zakończenie, w miejscu tego przycisku stoi „Wróć do podróży →”, który prowadzi na jej ekran;
   - rekordów nie ma, dodaje je zadanie 9;
   - wyszukiwarka i przełącznik postaci nie zmieniają pasa;
   - przed rozwiązaniem „Las — głębiej” pasa nie ma (pytanie 1, wybór Mariusza).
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
task.md lines 50-53:

5. **Rysunek mapy** pokazuje cały odkryty świat, tak jak dziś całą mapę, z „Powiększ” na komputerze i w zakładce „Teren” na telefonie.
   - Wokół odkrytych kafelków stoi jeden pierścień nieodkrytych sąsiadów.
   - Kafelek obozu ma jedną dużą ikonę ogniska, jak na makiecie; zasobów na nim nie ma (D-1167).
   - Każdy odkryty kafelek ma kolor swojej krainy, a pod rysunkiem i w oknie „Powiększ” stoi legenda „Las”, „Pustkowie”, „Martwa strefa”. Kolory są takie jak na scenie: Las ciemnozielony `#3f6e54`, Pustkowie brązowe `#8a5a40`, Martwa strefa popielatofioletowa `#676379`. Każdy ma co najmniej 3:1 wobec nieodkrytego kafelka i wobec obrysu postaci. Rysunek zwykłej mapy się nie zmienia.
task.md lines 54-54:

6. **Tło sceny** to gotowe tło rodzaju miejsca „las”, „Pustkowie” albo „Martwa strefa”, zależnie od krainy kafelka postaci, z układem, porą dnia i pogodą pierwszej mapy tego rodzaju w danych. Na granicy zmienia się od razu, w chwili wejścia na kafelek. Ciepła passy nie ma; po powrocie scena kończy się tak jak po rozwiązaniu mapy, z pełnym złotem, a po śmierci jak po śmierci na mapie.
task.md lines 55-62:

7. **Słowa w podróży.** Napisy, które na mapie mówią o mapie, wyprawie albo przejściu, w podróży mówią o krainie albo podróży, między innymi:
   - powód przy regule „wygaszone w tej krainie”;
   - uwaga przy wyborze rzeczy „leży w odkrytym świecie” albo „nie ma go w odkrytym świecie”;
   - „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” i dalsza część bez zmian;
   - na ekranie Programy „Zmiany tutaj nie dotykają podróży.”, osobno od zdania o przejściu mapy, gdy trwają obie rzeczy;
   - w zakładkach ekranu Postać „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” i „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”.

   Bez zmiany zostają nazwa „Plan wyprawy”, bo to część programu wspólna z mapami, i słowa o rozwiązaniu mapy w zdaniu o wskrzeszeniu.
task.md lines 63-63:

8. **Zmiana programu w podróży** działa jak w przejściu mapy i nie wpływa na łup ani na koniec podróży. Wolno ją robić zawsze, także gdy obok czeka niezakończone przejście mapy innej postaci: każdy ekran zmienia swoją wersję programu, z własnymi niezapisanymi zmianami i własnym pytaniem o nie przy „Zakończ”. Zapis z jednego ekranu drugi pokazuje tak, jak dziś zmianę programu z ekranu Programy.
task.md lines 64-64:

9. **Znak przy regule, która na pewno nie ruszy**, stoi w podróży tylko z dwóch powodów: warunki reguły i jej grupy przeczą sobie nawzajem albo zasłania ją „Wędruj” stojące wyżej. Powodu z liczbą rzeczy do zebrania w podróży nie ma. Czas 15 sekund, zdania i znikanie znaku są takie jak na mapie, a znaki podróży są osobne od znaków przejścia mapy. Na mapach nic się nie zmienia.
task.md lines 65-71:

10. **Koniec podróży** otwiera okno takie jak po przejściu mapy, bez najdłuższej passy:
    - nad tytułem „Koniec podróży”, a przycisk w nagłówku, który otwiera okno ponownie, też nazywa się „Koniec podróży”;
    - po powrocie tytuł „Postać wróciła do obozu” w roli `positive`, pod nim „Najdalej w tej podróży: 14 kafelków od obozu” i „Do skrzynki: …”;
    - po śmierci przyczyna jak dziś, pod nią miejsce „Pustkowie, 16 kafelków od obozu, minuta 213”, potem „Najdalej w tej podróży: …” i zdanie o wskrzeszeniu ze słowem „podróży”;
    - „Najdalej” to największa odległość od obozu kafelka, na którym postać stała w tej podróży; gra trzyma ją w zapisie razem z podróżą;
    - sekcja „Podróż i teren” z linią „odsłonięto {n} kafelków”, bez „z {m}” i z odmianą liczby; „Teraz” po powrocie mówi „Postać wróciła do obozu”;
    - „Restart” i „Zakończ”; „Zakończ” prowadzi na ekran Postać.
task.md lines 72-75:

11. **Podróż na innych ekranach.**
    - Karta postaci w Siedzibie i ekran Postać mówią „Podróż: {kraina} · minuta {m}”, a po końcu dodają „ · postać zginęła” albo „ · postać wróciła”. „Podejrzyj podróż” na karcie prowadzi na jej ekran. Ramka, kropka i brak „Wybierz mapę →” są takie jak przy przejściu mapy.
    - W górnym pasku poza ekranem podróży stoi „Wróć do podróży · {kraina} · minuta {m}”, osobno od „Wróć do przejścia · …”, które stoi pierwsze. Na ekranie jednego z nich zostaje odnośnik do drugiego. Na telefonie każdy ma własny wiersz.
    - Po zalogowaniu i wczytaniu gry otwiera się przejście mapy, jeśli jest, a gdy jest sama podróż, jej ekran: trwająca w pauzie, skończona z oknem końca.
task.md lines 76-76:

12. **Zegar i zapis.** Podróż idzie tylko na swoim ekranie; wyjście z niego zatrzymuje ją jak „Pauza”. Gra zapisuje się po wyruszeniu, przy każdym działaniu gracza, które dziś zapisuje przejście mapy, przy zmianie tempa podróży, po powrocie i śmierci oraz co 30 sekund, gdy podróż biegnie.
task.md lines 77-77:

13. **Okno „Zacznij od nowa”**: objaśnienia pól „Postacie”, „Mapy” i „Programy” wymieniają podróż obok wyprawy i pętli.
task.md lines 79-79:

15. **Skill `loop2-play`** opisuje, jak wyruszyć w podróż, obejrzeć ją i zakończyć.
task.md lines 81-86:

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, postać wyrusza z ekranu Mapy, przechodzi granicę krain i wraca z łupem w skrzynce, a inna podróż kończy się śmiercią. Żaden ekran podróży nie przewija się w bok i żaden napis nie wychodzi poza swoje miejsce.
- Podróż z 1800 minut da się oglądać: rysunek, „Powiększ” i tabela kafelków otwierają się i nadążają za minutami w tempie 2×.
- Ekran przejścia mapy, karta wysyłania na mapę i okno po przejściu mapy wyglądają i działają jak przed zmianą, poza przyciskiem „Otwarte: podróż →”, linią kafelka postaci w podróży, odnośnikiem „Wróć do podróży · …” w górnym pasku i czynnością „Idź — obóz” w wyborze.
- Test pokazuje, że po wejściu postaci na kafelek krainy, która wycisza inne umiejętności, znaki reguł z punktu 9 są liczone od nowa w tej samej minucie. Zadanie zasady-z-kafelka (PR 329) zostawiło to przeliczanie bez testu.
task.md lines 177-177:

- Z PR 332, nieobejrzane w przeglądarce, do przejścia tutaj, gdy da się już wyruszyć: wznowiona podróż idzie dalej po wczytaniu gry, zakończona podróż wraca zakończona, „Zacznij od nowa” z zaznaczonymi „Postacie”, „Odkrycia” i „Wszystko” w trakcie podróży.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

none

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
