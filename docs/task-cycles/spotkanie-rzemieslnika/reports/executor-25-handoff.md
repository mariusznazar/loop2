# Handoff: executor of slice 25 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 24240ef2b04bae96ece1a8b703e3acc125320582
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-25-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-25/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 25 — the walk of a craftsman through the game

- **Goal:** In the running game a craftsman created on „+ nowa postać” is walked through, on the computer and on the phone, and what the walk shows wrong is reported to the orchestrator, not mended here. The walk covers the requirements that slices 12 to 18 left because the product did not show them before slice 24: *To do* 2, the condition „Energia natury poniżej” that never holds and the body row of three cells; *To do* 3, the greyed actions and targets, the reason of a rule's row and the first target written; *To do* 7, the editor's offer outside a map run; *To do* 13, the body row; *To do* 15, the words of a death in „Teraz”, the chronicle, the end window and the judging, and of the combat record. It covers *To do* 8 as well: the craftsman's frames on its card, in the picture band, on the screen Postać, on the send card, and on the scene standing, running, working and falling in 1280 ms. The mage's texts, row and offer are looked at beside them. The report keeps for the merge request the pictures of the fall and of the craftsman beside the mage. A fault found goes to a slice of repair the orchestrator dispatches.
- **Change:** none
- **Read:** `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:28-29` To do, points 2 and 3 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:33-33` To do, point 7 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:34-34` To do, point 8 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53` To do, point 13 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:55-55` To do, point 15 · `.claude/skills/loop2-play/SKILL.md` · Foundation entries, row 19 and Foundation entries, rows 21-24 · `src/browser/sim/data/archetypes.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run local`, driven as the skill `loop2-play` says; the evidence stands in the report · `git status --short` shows no change
- **Depends on:** Slice 13 · Slice 15 · Slice 18 · Slice 23 · Slice 24

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Poza przejściem edytor programu proponuje wszystko, co zna Zrozumienie i co umie którykolwiek archetyp, który Zrozumienie zna.
- row 10 — Wiersz ciała postaci, której archetyp nie ma energii natury, kończy się bez komórki „Energia natury”.
- row 12 — W przejściu czynność albo cel, których archetyp postaci nie uczy, stoją w wyborze panelu reguły wyszarzone z powodem „robi to {archetyp}”, np. „robi to mag” przy „Otul” u rzemieślnika.
- row 13 — Reguła z czynnością, której archetyp postaci przejścia nie uczy, podaje powód „robi to {archetyp}” zamiast „jeszcze nieodkryte”, w kolejności zaraz po „jeszcze nieodkryte: {name}”, przed „gałąź niewykupiona”.
- row 16 — Teksty śmierci i walki zaczynają się od słowa archetypu postaci — „Rzemieślnik zamarzł”, „Rzemieślnik odskakuje”, „Ziarno 2: rzemieślnik zamarzł w 37. minucie” — a teksty maga się nie zmieniają.


## Foundation entries, current ranges

- Foundation entries, row 19: D-178, foundations/decisions.md:8014-8050
- Foundation entries, row 21: D-196, foundations/decisions.md:8153-8172
- Foundation entries, row 22: D-310, foundations/decisions.md:11484-11524
- Foundation entries, row 22: D-120, foundations/decisions.md:8700-8742
- Foundation entries, row 23: D-289, foundations/decisions.md:11162-11234
- Foundation entries, row 24: D-334, foundations/decisions.md:12328-12377
- Foundation entries, row 24: D-368, foundations/decisions.md:12711-12749
- Foundation entries, row 24: D-344, foundations/decisions.md:13236-13269
- Foundation entries, row 24: D-147, foundations/decisions.md:7775-7810

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:28-29 To do, points 2 and 3

2. Postać bez energii natury (Q7 a): wiersz ciała jej przejścia kończy się bez komórki „Energia natury”, więc ma trzy komórki — temperaturę, sytość i zdrowie — każdą dalej jako przycisk z objaśnieniem (D-509, D-450); warunek „Energia natury poniżej” u takiej postaci nigdy nie jest spełniony. Warunek zostaje w jej repertuarze, jak dziś, bo warunki nie zależą od archetypu, więc reguła z nim nie jest pomijana (D-126 pomija regułę tylko za część warunku spoza repertuaru), tylko jej pasek stoi ciemny, bez powodu (D-308); w liście warunków „którykolwiek” inna część może regułę uruchomić, w liście „wszystkie” — nigdy (D-491). Przykład: „Energia natury poniżej 30 → Jedz” u rzemieślnika nigdy nie rusza. Rozstrzyga o tym archetyp postaci, nie liczba. Pole `natureEnergy` zostaje w stanie przejścia każdej postaci, bo zapisane przejście go wymaga (`MAP_RUN_KEYS` w `src/browser/sim/saved-game.ts`); u rzemieślnika przejście zaczyna się z pełnym 100, jak dziś, ale żaden warunek ani ekran tej liczby nie czyta. Samo 100 nie dałoby „nigdy”: edytor przyjmuje próg od 0 do 100, ale wczytanie bierze z zapisanego programu każdą liczbę (`storedReading` w `src/browser/sim/program-check.ts`; D-213), a warunek porównuje `run.natureEnergy < condition.value`, więc próg 101 byłby spełniony. Przejście nie zna dziś archetypu swojej postaci (`newMapRun` w `src/browser/sim/run.ts` dostaje jej numer, cechy, umiejętności i rzeczy), więc musi dostać to, czy postać ma energię natury — tak samo w przejściu ręcznym, w pętli zarobkowej, w ocenie na 12 ziarnach i w przyrządzie balansu (`startOf` w `balance/engine.mjs`).
3. Czynność, której archetyp postaci przejścia nie uczy (Q8 a, z odpowiedzią a na pytanie zadania 5 o panel reguły): w wyborze czynności w edycji reguły (to, co D-289 nazywa panelem reguły; D-288) w przejściu rzemieślnika każda czynność i każdy cel, które zna Zrozumienie, a których archetyp rzemieślnika nie uczy, stoją wyszarzone z powodem „robi to {archetyp}” — czary maga, a także „Wytwórz” przedmiotów umiejętności „Wytwarzanie prostych narzędzi”, którą w tym zadaniu ma jeszcze tylko mag (punkt 1) — a wiersz reguły z taką czynnością podaje w przejściu ten sam powód zamiast „jeszcze nieodkryte”, w kolejności powodów zaraz po „jeszcze nieodkryte: {nazwa}”, przed „gałąź niewykupiona”. Komórka czynności, która bierze za cel przedmiot, szarzeje z tym powodem tylko wtedy, gdy archetyp nie uczy się jej z żadnym celem z danych gry; gdy uczy się jej choć z jednym, komórka zostaje otwarta, a szarzeją poszczególne cele, bo repertuar otwiera czynność, gdy otwarta jest choć jedna jej para z celem (D-120; `repertoireOf` w `src/browser/sim/understanding.ts`). U rzemieślnika „Wytwórz” jest więc otwarte, bo umie on szczapę, pochodnię, suszoną jagodę i opatrunki, a „Tłuk” stoi w nim wyszarzony z „robi to mag”; „Napraw” szarzeje całe, bo naprawia tylko wyroby umiejętności „Wytwarzanie prostych narzędzi”. Po wybraniu czynności edycja wpisuje do reguły pierwszy znany cel w kolejności danych (`withActionKind` w `src/browser/view/program-editor.ts`); w przejściu ma to być pierwszy cel, który nie jest wyszarzony, a gdy każdy jest — pierwszy znany, jak dziś. W komórce wyboru, w której zachodzi kilka powodów, „robi to {archetyp}” stoi przed każdym innym, bo wybór nie ma nic nieodkrytego (D-289), więc to ta sama kolejność co w wierszu reguły. Powód ma postać „robi to {archetyp}”, ze słowem z danych archetypu, który tej czynności uczy (Q10 b, punkt 14): „robi to mag” przy czarach maga, a nie „robi to mag żywiołów”, choć mag ma w danych nazwę „Mag żywiołów” (`src/browser/sim/data/archetypes.ts:18`). Wybór pokazuje naraz komórki jednej z sześciu nazwanych grup czynności (D-290; `actionPickGroups` w `src/browser/view/rule-picks.ts`), więc szare czary widać po wybraniu grupy „Czary”, „Ogień” („Zapal — ognisko”, „Zapal”) albo „Żywność i walka” („Iskra”, „Podmuch”, „Zawierucha”); komórka celu, który jest przedmiotem, nie podaje dziś żadnego powodu (`itemTargetPick` w `src/browser/view/item-target-pick.ts`) i dostaje go w tym zadaniu. Symulacja dalej pomija taką regułę (D-126), a jej wiersz świeci na bursztynowo z powodem (D-308); krok samouczka o regule, która nie może ruszyć, staje przy takim pasku jak przy każdym bursztynowym (D-527), a jego tekst („powód stoi obok”) zostaje bez zmiany. Zadanie 5 rozszerza to na wyroby rzemieślnika u maga.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:33-33 To do, point 7

7. Edytor programu poza przejściem mapy proponuje sumę: wszystko, co zna Zrozumienie i co umie którykolwiek archetyp, który Zrozumienie zna (Q5 a; zmiana D-196). W tym zadaniu w każdej grze, którą robi sama gra, oferta zostaje ofertą maga, bo rzemieślnik umie tylko część tego, co mag; we wczytanej grze, której Zrozumienie zna samego rzemieślnika (punkt 11), jest ofertą rzemieślnika.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:34-34 To do, point 8

8. Rzemieślnik ma na scenie, w pasku obrazków Siedziby i na ekranie Postać własne klatki stania, biegu, pracy i śmierci (Q2: strój): postać bazowa Pixel Crawlera z ręcznie narysowaną warstwą stroju w kolorach palet paczek, nad każdą klatką, a skrypt skleja ciało ze strojem w pliki obrazków rzemieślnika, zanim gra je weźmie, tak że gra rysuje je jak pliki maga, a każda klatka stoi w ramce sceny tak, jak stoi klatka maga (projektowany D-271). Klatki: stanie z arkusza `Idle_Side` (4), bieg z `Run_Side` (6), praca to klatki 0–5 arkusza zbierania `Collect_Side`, które pochylają się i prostują, bez dwóch ostatnich z rękami uniesionymi nad głowę (Q6, punkt 5), śmierć z `Death_Side` (8), więc upadek rzemieślnika trwa 8 × 160 ms = 1280 ms, bo scena gra upadek w takcie klatek (`src/browser/run-screen.css`, reguły `.scene-mage-death` z `calc(var(--frames) * 160ms)`), a 960 ms, które Mariusz przepuścił dla maga, to sześć klatek maga — cykl poprawia dwa komentarze `run-screen.css` („six frames in which it falls and lies” i „the six frames of its death sheet at the beat of the frames, 160 ms, 960 ms”) i zdanie D-322 o sześciu klatkach i pokazuje upadek w prośbie o scalenie; postać bazowa stoi w klatce wyżej niż mag, a w klatkach śmierci leży pod linią stóp, więc cykl przesuwa każdą klatkę ręcznie (D-271, *Rationale*). Arkusz stania rysuje też nieruchomy obrazek postaci na jej karcie w Siedzibie, w karcie nagłówka ekranu Postać i na kafelku postaci w karcie „Wyślij na wyprawę” na stronie mapy (`CharacterPortrait` w `src/browser/view/character-portrait.tsx`; D-272, D-446), a pas Siedziby stoi też u góry okna samouczka o umiejętnościach (`TutorialPicture` w `src/browser/view/tutorial-picture.tsx`) — ten sam pas, z tymi samymi postaciami, a gdy w obozie nie ma nikogo, z samym ogniem i skrzynką (D-389), więc okno nie wybiera postaci samo; plik biorą z danych archetypu, ale wycinek i skala są jedne dla wszystkich (`src/browser/tokens.css`, `--portrait-…` i `--character-tile-…`): arkusz czterech klatek 64 × 64, z pierwszej klatki mniej więcej kolumny 11–53 i wiersze 21–63. Ten sam arkusz rysuje, już w ruchu, figurę w zakładce „Wyposażenie” ekranu Postać, w ciaśniejszym oknie 32 × 34 piksele, które obcina resztę: kolumny 16–47 i wiersze 30–63 każdej z czterech klatek (`CharacterFigure` w `src/browser/view/character-figure.tsx`, `CHARACTER_FIGURE` w `src/browser/sim/data/scene.ts`; D-445). Arkusz stania rzemieślnika ma więc ten sam rozmiar, a jego figura z czapką mieści się w każdej klatce w kolumnach 16–47 i wierszach 30–63, czyli w obu wycinkach naraz; ciało postaci bazowej ma w klatkach stania najwyżej 15 × 30 pikseli (`sheet-frames.mjs measure`), więc postawione na linii stóp maga zostawia nad głową cztery wiersze na czapkę. Cykl pokazuje te obrazki obok obrazków maga w opisie prośby o scalenie. Gotowe pliki PNG rzemieślnika powstają przed commitem, na komputerze, i leżą w `assets/sprites/`, skąd budowanie bierze je jak pliki maga; skrypt sklejający nie działa w budowaniu obrazu kontenera — na tym stoi wniosek o wdrożeniu w *Context*. Skrypt sklejający to plik `.mjs` leżący wprost w `scripts/`, tak żeby należał do rodzaju kodu `node-script` i jego niezmiennika (punkt 10). Cykl pokazuje gotowe klatki obok maga w opisie prośby o scalenie. To, co decyzje sceny mówią o magu, dotyczy postaci każdego archetypu (projektowany wpis „Which figure does the scene show?”); zadanie poprawia te decyzje tylko tam, gdzie zdania nie da się tak odczytać (*Decisions in play*).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53 To do, point 13

13. Reguły `guidelines/styleguide-browser-view.md`, które opisują zmieniane zachowanie, cykl dostosowuje w tej samej zmianie, bez nowej roli i bez nowej wartości tokenu. Styleguide napisano od nowa po aaa97ac4; przy 6dfcbd7e są to sekcje:
    - „The screen Siedziba” — reguły o otwartym „+ nowa postać” („z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj””; „„Anuluj” i Escape zamykają kafelek i czyszczą pole”): dochodzi wybór archetypu;
    - „The screen of a map run” — reguła „Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie”: u postaci bez energii natury karty są trzy — w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; dzisiejszy arkusz dałby w komputerze samemu zdrowiu pół wiersza, bo każda para bierze połowę (`.body-cell-pair` w `src/browser/run-screen.css`, pary w `src/browser/view/body-row-cells.tsx`);
    - ta sama sekcja, reguły sceny, które mówią „mag” („Warstwy sceny od dołu: …”, „Poświata Otuliny …”, „Schylenie zbierającego maga …”): czytają się dla postaci każdego archetypu, a dochodzi rzemieślnik przy odkryciu i jego odejście;
    - „The screen Mapy” — reguła „Wynik oceny” („mag zamarzł”, „mag umarł z głodu” albo „mag zginął w walce”): słowo archetypu ocenianej postaci zamiast „mag” (Q11 a, punkt 15).

    Powodów szarej komórki i wiersza reguły styleguide nie wylicza (odsyła do D-289), a tekstu śmierci w oknie końca już nie podaje, więc tam nic się nie zmienia.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:55-55 To do, point 15

15. Teksty śmierci i walki zaczynają się od słowa archetypu postaci (Q11 a; słowo z punktu 14), a teksty maga się nie zmieniają: u rzemieślnika „Teraz” na ekranie przejścia, tytuł okna końca przejścia i wpis kroniki mówią „Rzemieślnik zamarzł”, „Rzemieślnik umarł z głodu” albo „Rzemieślnik zginął w walce”; wiersze oceny programu na 12 ziarnach w karcie „Wyślij na wyprawę” na stronie mapy (D-329) — „Ziarno 2: rzemieślnik zamarzł w 37. minucie” dla ocenianej postaci rzemieślnika; zapis walki zaczyna każdy wiersz postaci od „Rzemieślnik” („Rzemieślnik odskakuje”) i kończy się „Rzemieślnik zginął w walce.”. Zmieniają się zdania D-334, D-368, D-344 (z jego *Verification*) i zdanie D-147 o „Teraz” — „{archetyp}” zamiast „Mag” — oraz teksty śmierci w `src/browser/view/now-lines.ts` i wiersze zapisu walki w `src/browser/view/combat-line.ts`; wiersze oceny biorą tekst śmierci z małą pierwszą literą (`deathWords` w `src/browser/view/judging-lines.ts`). Oczekiwane teksty w testach maga zostają, jakie są. Czasowniki stoją w rodzaju męskim — pasują do maga i rzemieślnika, a archetyp o żeńskiej nazwie wymagałby drugiej formy (słaby punkt przyjęty z Q11 a).


## Note of the orchestrator

Cases earlier slices left unchecked in a browser; walk each, computer and phone, and say for each what you saw:

1. A later map run of Zbocze, after the craftsman was met, shows no archetype icon on its entrance tile (slice 21; a tutorial window may cover the route: close it as a player does).
2. The row of body cards of a craftsman with three cells, without the nature energy cell (slice 13).
3. The cells of the archetype choice on „+ nowa postać” and their focus ring (slice 24).
4. A craftsman on a map run: the scene, the greyed actions in the editor with „robi to mag”, and the sentences of the status, chronicle and end window that begin with the archetype's word, as far as you can reach them.
5. The meeting with the system's reduced-motion setting on (slice 23).

Take screenshots of the craftsman for the request as `loop2-play` gives, only from a test account with no personal data. A defect you find is named in your report, not fixed.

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
