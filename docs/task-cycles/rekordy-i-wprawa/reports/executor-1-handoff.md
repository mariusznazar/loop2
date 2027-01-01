# Handoff: executor of slice 1

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `the task worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 1 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `52232642d`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-1/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-1-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## Your section of the plan

### Slice 1 — the entries of the foundation

- **Goal:** The foundation says what the task settles, before the code does: Foundation entries, rows 1-16
  are written or changed through the recording methods of the-way, each with its identifier from
  D-1530 on for the new decisions. The sentences of Foundation entries, rows 1-4 are those the task
  gives under „Decisions in play”, taken as they stand, except that a distance, a name or a reference that is no
  longer true is named in the report. A standing sentence that stays true stays word for word and the
  new matter comes in a sentence of its own, since tests quote the standing ones; changed are only the
  sentences that become false: in D-200 that a rank is bought in a pause of the journey or after its end
  alone and acts from the next start, and that „Restart” of a journey takes the skills of the journey it
  replaces; in D-287 what the tab „Umiejętności” says at the character of a journey; in D-546 that the
  carrying ends a journey with no practice paid. In D-546 the new sentence names the one exception of
  Foundation entries, row 4: a journey of a save from before this change also pays what was done on the
  camp tile. In D-200 the sentence of a manual map run that goes on and closes the purchases stays and
  holds for the traveller too. The rejected ways are those of „Questions to settle”; the one in D-200's *Rejected*, a
  rank bought at any moment and acting from the next journey, stays, since this choice is another.
  The public repository gets no path and no title of a private note, and no name of a person.
  The slice leaves the tests `tests/sim/carried-journey.test.mjs`, `tests/sim/carried-versions.test.mjs` and
  `tests/sim/closed-outings.test.mjs` (repaired by Slice 8) and `tests/sim/journey-beside.test.mjs` and
  `tests/sim/journey-run.test.mjs` (repaired by Slice 9) quoting words that no longer stand, and the test of the
  invariant `journey-practice` unwritten, which Slice 4 writes. It may be made beside no other slice: the
  slices after it read its entries.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:23-69` To do · `.runs/task-cycles/rekordy-i-wprawa/task.md:77-115` Questions to settle · `.runs/task-cycles/rekordy-i-wprawa/task.md:117-133` Context · `.runs/task-cycles/rekordy-i-wprawa/task.md:143-168` Decisions in play · `.runs/task-cycles/rekordy-i-wprawa/task.md:170-186` Settlements to record · `.runs/task-cycles/rekordy-i-wprawa/task.md:188-192` Out of scope ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` · `.the-way/elements/invariants/template.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` · `.the-way/elements/invariants/skill/draft.md` · `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/common/rules.md` · `.the-way/elements/common/way_of_working.md` ·
  `foundations/decisions.md:11341-11363` D-183 · `foundations/decisions.md:7322-7340` D-190 · `foundations/decisions.md:8716-8729` D-193 · `foundations/decisions.md:8731-8747` D-194 · `foundations/decisions.md:8845-8862` D-200 · `foundations/decisions.md:8864-8881` D-201 · `foundations/decisions.md:4130-4180` D-206 · `foundations/decisions.md:13862-13927` D-287 · `foundations/decisions.md:14426-14449` D-368 · `foundations/decisions.md:4571-4590` D-402 · `foundations/decisions.md:5277-5299` D-447 · `foundations/decisions.md:8991-9024` D-489 · `foundations/decisions.md:9026-9037` D-492 · `foundations/decisions.md:4623-4634` D-545 · `foundations/decisions.md:4636-4659` D-546 · `foundations/decisions.md:7574-7589` D-1010 · `foundations/decisions.md:13655-13668` D-1013 · `foundations/decisions.md:17699-17712` D-1166 · `foundations/decisions.md:17783-17794` D-1450 · `foundations/decisions.md:17796-17809` D-1451 · `foundations/decisions.md:17811-17824` D-1470 · `foundations/decisions.md:17856-17867` D-1473 · `foundations/decisions.md:17944-17957` D-1550 ·
  `foundations/invariants.md:1388-1396` loop-practice-payment · `foundations/invariants.md:1638-1646` journey-tiles · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1118-1126` death-settled-once ·
  `foundations/invariants.md:1638-1657` the end of the log and its withdrawn identifiers ·
  `foundations/glossary.md:211-215` practice · `foundations/glossary.md:236-240` resurrection · `foundations/glossary.md:155-159` manual map run · `foundations/glossary.md:248-252` earning loop · `foundations/glossary.md:461-465` journey ·
  `foundations/part_map.md:3-35` the part browser-view · `foundations/part_map.md:37-57` the part simulation · `foundations/part_map.md:152-171` the part agent-workflow
- **Model:** same — the new sentences bind three parts and have to agree with sixteen standing entries
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, right after the entries are written, with no error; the printed added lines of `git diff -U0` read for a path or a title of a private note and for a name of a person, of which there is none. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** none

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new decision, its identifier from D-1530 on — What does a journey pay, and what does its end cost? — no entry
- Foundation entries, row 2 — new decision — Which records of its journeys does a character keep? — no entry
- Foundation entries, row 3 — new decision — What does a change of the program during a journey do to its result? — no entry
- Foundation entries, row 4 — `journey-practice` — no entry
- Foundation entries, row 5 — D-190 — a death that takes all practice also zeroes „Najdalej z powrotem” — D-190
- Foundation entries, row 6 — D-206 — both records are carried — D-206
- Foundation entries, row 7 — D-546 — a carried journey pays its practice and raises both records; the exception of an older save — D-546
- Foundation entries, row 8 — D-402 — a reset of „Mapy” alone leaves both records — D-402
- Foundation entries, row 9 — D-200 — a rank bought on a journey acts at once; „Restart” takes the present skills — D-200
- Foundation entries, row 10 — D-492 — no take-back while the journey goes on — D-492
- Foundation entries, row 11 — D-287 — the sentence of the tab „Umiejętności” during a journey — D-287
- Foundation entries, row 12 — D-201 — what the screen of a journey says of its practice — D-201
- Foundation entries, row 13 — D-368 — the new record and the practice in the window of the end — D-368
- Foundation entries, row 14 — D-447 — the line of the records in Siedziba, and none on Postać — D-447
- Foundation entries, row 15 — D-1013 — the switch also picks whose records the strip shows — D-1013
- Foundation entries, row 16 — D-1470 — the records on the strip and the section of the character on the page — D-1470

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:4130-4181` D-206
- `foundations/decisions.md:4571-4591` D-402
- `foundations/decisions.md:4623-4635` D-545
- `foundations/decisions.md:4636-4660` D-546
- `foundations/decisions.md:5277-5300` D-447
- `foundations/decisions.md:7322-7341` D-190
- `foundations/decisions.md:7574-7590` D-1010
- `foundations/decisions.md:8716-8730` D-193
- `foundations/decisions.md:8731-8748` D-194
- `foundations/decisions.md:8845-8863` D-200
- `foundations/decisions.md:8864-8882` D-201
- `foundations/decisions.md:8991-9025` D-489
- `foundations/decisions.md:9026-9038` D-492
- `foundations/decisions.md:11341-11364` D-183
- `foundations/decisions.md:13655-13669` D-1013
- `foundations/decisions.md:13862-13928` D-287
- `foundations/decisions.md:14426-14450` D-368
- `foundations/decisions.md:17699-17713` D-1166
- `foundations/decisions.md:17783-17795` D-1450
- `foundations/decisions.md:17796-17810` D-1451
- `foundations/decisions.md:17811-17825` D-1470
- `foundations/decisions.md:17856-17868` D-1473
- `foundations/decisions.md:17944-17958` D-1550
- `foundations/invariants.md:1118-1127` death-settled-once
- `foundations/invariants.md:1388-1397` loop-practice-payment
- `foundations/invariants.md:1438-1447` saved-game-reader
- `foundations/invariants.md:1638-1647` journey-tiles

## Passages of the task it names

#### task.md:23-69

### To do

1. **Dwa rekordy każdej postaci.**
   - „Najdalej” to największa odległość od obozu kafelka, na którym postać kiedykolwiek stała w podróży. Rośnie od razu w trakcie podróży i zostaje po każdym jej końcu: po powrocie, śmierci, „Zakończ”, „Restart” i wyzerowaniu gry, po którym postać zostaje.
   - „Najdalej z powrotem” to największe „Najdalej w tej podróży” z podróży, z których postać wróciła do obozu. Rośnie w minucie powrotu.
   - Nowa postać ma obie liczby równe 0.
2. **Zerowanie.** Śmierć, która kasuje całą wprawę postaci, ustawia „Najdalej z powrotem” na 0, a „Najdalej” zostawia. Tak samo działa taka śmierć w podróży, w ręcznym przejściu mapy i w pętli. Śmierć, po której wprawa zostaje, rekordów nie zmniejsza.
3. **Wprawa z podróży.**
   - Powrót do obozu wypłaca postaci wprawę za te czynności, które dały efekt na kafelku dalej od obozu niż jej „Najdalej z powrotem” na początku tej podróży, w drodze tam i z powrotem. Liczy się kafelek, na którym postać stoi w chwili efektu, a nie cel czynności. Liczą się te same czynności co na mapie, także ciosy i uniki w walce.
   - Kafelek w odległości równej progowi się nie liczy. Przy progu 0 liczy się wszystko poza kafelkiem obozu.
   - Śmierć, „Zakończ” i „Restart” przed powrotem nie dają żadnej wprawy.
   - Następna podróż, także po „Restart”, bierze próg z rekordu, jaki postać ma w chwili wyruszenia.
   - Czynność zrobiona bliżej niż próg odkrywa nowe rzeczy i drzewa umiejętności tak samo jak dziś, choć wprawy nie daje.
4. **Zmiana programu w trakcie podróży** nie zmienia ani rekordów, ani wprawy, ani łupu.
5. **Nowa wersja gry i wyzerowanie gry.**
   - Podróż, która trwa, gdy nowa wersja gry przenosi zapis, kończy się jak powrót także dla rekordów i wprawy: oba rekordy się liczą, a wprawa jest wypłacona jak w punkcie 3. Postacie zachowują oba rekordy. Zdanie „Podróż zakończyła się bezpiecznym powrotem do obozu.” zostaje bez dopisku.
   - Wyzerowanie gry, które zamyka podróż, nie daje wprawy ani „Najdalej z powrotem”.
   - Wyzerowanie samych „Map” nie kasuje rekordów. „Postacie” kasują je razem z postaciami.
6. **Karta postaci w Siedzibie** ma linię „Podróże: najdalej 31 kafelków, z powrotem 18”, gdy „Najdalej” postaci jest większe od 0. Linia stoi pod wszystkim, co karta mówi o bieżącym zajęciu postaci, z „Zatrzymaj” włącznie, a nad raportem i przyciskiem na dole. Liczba kafelków odmienia się jak na ekranie podróży. Na ekranie Postać rekordów nie ma.
7. **Pas „Podróż” na ekranie Mapy** pokazuje „{imię} · najdalej 31 kafelków · najdalej z powrotem 18” w miejscu napisu „Las · Pustkowie · Martwa strefa”:
   - postaci wybranej w przełączniku nad zakładkami;
   - przy „Cała drużyna”, a także gdy przełącznika nie ma, postaci z największym „Najdalej”, a przy równych pierwszej w kolejności drużyny;
   - gdy „Najdalej” pokazywanej postaci to 0, zostaje napis z nazwami krain.

   To zmienia ustalenie zadania pierwsza-podroz, że przełącznik postaci nie zmienia pasa. Wyszukiwarka dalej go nie zmienia, a przycisk pasa działa jak dotąd.
8. **Strona podróży** ma nad sekcją „Krainy” sekcję „{imię} w podróży” o postaci wybranej w karcie „Wyślij w podróż”:
   - dwa wiersze, „najdalej” i „najdalej z powrotem”, każdy z liczbą w postaci „18 kafelków od obozu”, także gdy jest to 0;
   - pod nimi zdanie „Wprawę daje tylko to, co {imię} zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, a przy progu 0 „Wprawę daje wszystko, co {imię} zrobi poza obozem, jeśli wróci.”;
   - gdy w karcie nie ma wybranej postaci, sekcji nie ma;
   - na telefonie sekcja stoi pod kartą wysyłania, nad „Krainy”.
9. **Ekran podróży** ma linię o wprawie tam, gdzie ekran przejścia mapy ma „Wprawa w tym przejściu: …”:
   - dopóki żadna czynność się nie policzyła, „Wprawa dopiero dalej niż 18 kafelków od obozu.”, a przy progu 0 nic. Liczba to próg z początku tej podróży, a zdanie zostaje także po jej końcu;
   - potem „Wprawa w tej podróży: Eksploracja +3 · …”, tylko z tym, co powrót wypłaci. Linia zostaje po końcu podróży, do „Restart” albo „Zakończ”, także po śmierci, jak na mapie.
10. **Okno końca podróży:**
    - do „Najdalej w tej podróży: 24 kafelki od obozu” dochodzi po powrocie „ · nowy rekord powrotu”, gdy podróż zaszła dalej niż próg z jej początku, a po śmierci „ · nowy rekord”, gdy zaszła dalej niż „Najdalej” sprzed podróży;
    - po powrocie przy linii o łupie dochodzi linia „Wprawa: Eksploracja +3 · …”, a gdy nic się nie policzyło, „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.”, przy progu 0 „Bez wprawy: liczy się tylko to, co postać zrobi poza obozem.”;
    - po śmierci linii o wprawie nie ma, a gdy śmierć skasowała całą wprawę, okno nie mówi o wyzerowanym rekordzie;
    - okno mówi to samo po odświeżeniu strony i wczytaniu gry.
11. **Numer wersji zapisu** rośnie do następnego. Postacie ze starszego zapisu zaczynają od 0 i 0, a podróż, która w nim trwa, kończy się jak powrót: liczy oba rekordy i wypłaca całą zebraną w niej wprawę, także tę z kafelka obozu, bo starszy zapis nie mówi, gdzie ją zebrano. Podróż już zakończona, ale niezamknięta, nie daje ani rekordu, ani wprawy.
12. **Skill `loop2-play`** mówi, gdzie widać rekordy i kiedy podróż daje wprawę.
13. **Umiejętności w trakcie podróży.**
   - „Kup” na ekranie Postać działa u podróżującej postaci przez całą podróż, także bez pauzy, za punkty, które postać już ma. Kupiony stopień działa w tej podróży od następnej minuty gry.
   - „Cofnij” u tej postaci jest nieaktywne, dopóki podróż trwa, także w pauzie; po jej końcu działa jak dotąd.
   - Wprawa zebrana w tej podróży dalej przychodzi dopiero po powrocie, jak w punkcie 3, więc nie daje punktów w drodze.
   - „Restart” podróży wyrusza z umiejętnościami, które postać ma w tej chwili, z kupionymi po drodze stopniami i wypłaconą wprawą.
   - Zdanie w zakładce „Umiejętności” mówi podczas trwającej podróży: „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.” Po jej końcu tego zdania nie ma.
   - Kupowanie u postaci na mapie i w pętli się nie zmienia.
#### task.md:77-115

### Questions to settle

- 1. Kiedy i gdzie w Siedzibie widać rekordy postaci?
  - Answer: Jedna linia na karcie postaci, dopiero gdy postać była choć raz dalej niż obóz. Przyjęty koszt: gracz nie widzi liczb, zanim kogoś wyśle.
  - Not chosen:
    - ta sama linia u każdej postaci od otwarcia podróży, także z zerami — kilka kart z samymi zerami
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
- 2. Czyje rekordy pokazuje pas „Podróż” na ekranie Mapy?
  - Answer: Postaci z przełącznika, a przy „Cała drużyna” tej, która zaszła najdalej; dopóki pokazywana postać nigdzie nie była, zostają nazwy krain. Przyjęty koszt: przy całej drużynie nie widać pozostałych postaci.
  - Not chosen:
    - przy „Cała drużyna” linia dla każdej postaci — pas rośnie, a na telefonie spycha mapy w dół
    - przy „Cała drużyna” bez rekordów — w domyślnym widoku gracz ich nie widzi
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a” i „zapisz w opisie jawnie, że zmienia ustalenie zadania 4 o przełączniku i pasie”.
- 3. Co ekran podróży mówi o wprawie w trakcie?
  - Answer: Najpierw zdanie o progu, a od pierwszej liczonej czynności listę tego, co powrót wypłaci. Przyjęty koszt: w drodze powrotnej, bliżej niż próg, lista stoi w miejscu bez wyjaśnienia.
  - Not chosen:
    - sama lista — gracz przez pół podróży nie wie, czemu wprawa nie rośnie
    - dodatkowa linia z wprawą, która się nie liczy — dwie podobne listy i dwa liczniki w zapisie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.
- 4. Co okno końca podróży mówi o rekordzie i wprawie?
  - Answer: Dopisek o nowym rekordzie, a po powrocie linię o wprawie albo o jej braku. Przyjęty koszt: okno po przejściu mapy wprawy nie pokazuje, więc oba okna się różnią.
  - Not chosen:
    - sam dopisek o rekordzie — po bliskim powrocie gracz nie wie, czemu nie dostał wprawy
    - nic nowego — gracz porównuje liczby sam, na innym ekranie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „4 a”.
- 5. Czy wyzerowanie samych „Map” kasuje rekordy podróży?
  - Answer: Nie, oba zostają. Przyjęty koszt: mapy po takim wyzerowaniu znów płacą wprawę od początku, a podróż dopiero za dotychczasowym progiem.
  - Not chosen:
    - zerują się oba — postać z całą swoją wprawą dostaje ją za te same kafelki drugi raz, a „Najdalej” znika
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „5 a”.
- 6. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: „Najdalej” rośnie od razu i zostaje po każdym końcu podróży; sekcja „{imię} w podróży” jak na makiecie; rekordów nie ma na ekranie Postać; okno śmierci nie mówi o wyzerowanym rekordzie; starszy zapis zaczyna od 0 i 0, a trwająca w nim podróż kończy się jak powrót; zdanie po nowej wersji gry bez dopisku.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „6 tak dla wszystkich liter” i „jeśli przeniesienie wprawy z podróży starszego zapisu okaże się drogie, wystarczy bezpieczny powrót bez wprawy, bo podróży jeszcze nikt nie gra”. Tego ustępstwa „To do” nie bierze: definicja każe wypłacić wprawę, a starszy zapis już ją przy podróży trzyma.
- 7. Czy umiejętności kupione w trakcie podróży działają w tej podróży?
  - Answer: Tak, od razu, za punkty, które postać już ma; „Cofnij” dopiero po podróży. Przyjęty koszt: opłaca się trzymać punkty na trudne miejsce, zamiast wydać je przed wyjściem.
  - Not chosen:
    - także wprawa z drogi liczona od razu — na listę pomysłów, bo trzeba ustalić śmierć i próg wprawy
    - stopień działający dopiero od następnego wyjścia — gracz nie może odpowiedzieć na to, co spotkało postać
  - Source: Mariusz, 2027-01-01: „a na teraz, b na listę pomysłów”. „Restart” z obecnymi umiejętnościami i treść zdania dobrał doradca dnia, niepotwierdzone przez Mariusza.
#### task.md:117-133

## Context

- Cel w planie: „Postać ma „Najdalej” i „Najdalej z powrotem” w Siedzibie i tam, skąd wysyła się ją w podróż, a powrót płaci wprawę tylko za to, co zrobiła dalej niż ten drugi rekord.”
- Definicja projektu, „In scope”, punkty 10, 17, 18, 30 i 33.
- Kierunek Mariusza: najpierw mechanika i podstawowe przykłady, bez komplikowania.
- Wzór wyglądu pasa i strony podróży: `a file in the author's private notes`, wybrany przez Mariusza; liczby są przykładowe.
- Zachowanie gry odczytane 2027-01-01 z gałęzi `task/pierwsza-podroz`, commit `300cfd0d3`. Zadanie 6 (porządek) może przesunąć miejsca w kodzie, więc cykl szuka ich po zachowaniu:
  - „Najdalej w tej podróży” liczy i zapisuje już gra, po każdej minucie;
  - podróż zbiera dziś wprawę za każdą czynność, bez względu na odległość, i nigdy jej nie wypłaca;
  - gra poznaje niektóre odkrycia po tym, że w danej minucie wzrosła zebrana wprawa (`practised` w `src/browser/sim/revealing-events.ts`). Samo niedoliczenie wprawy bliżej niż próg zgubiłoby te odkrycia, stąd ostatni podpunkt „To do” 3;
  - śmierć w podróży, w przejściu mapy i w pętli rozlicza jedna wspólna zasada (`teamAfterDeath` w `src/browser/sim/resurrection.ts`);
  - podróż zamyka i nowa wersja gry, i wyzerowanie gry; dziś oba bez wprawy.
- Okno końca porównuje podróż z rekordami sprzed niej, a rekordy postaci są już wtedy podniesione.
- Zadanie podnosi numer wersji zapisu, więc nie idzie naraz z żadnym innym, które go podnosi, w tym z zadaniem 8. Przepis: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Po tym zadaniu gra nie poznaje żadnego odkrycia po wzroście zebranej wprawy, tylko po samym skutku czynności; termin w tabeli „Znane powtórzenia” w `ramy_mechanik_loop2.md` (doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza).
- Nowe decyzje tego zadania biorą numery od D-1530 do D-1549.
#### task.md:143-168

## Decisions in play

Z definicji projektu, wpisy, które plan każe zapisać temu zadaniu, w całości:

- „What does a journey pay, and what does its end cost?”: „A journey ends well only when the character walks back to the camp, any step onto the tile of the camp ending it, and each such return brings its loot to the chest. A return pays practice only for what the character did farther from the camp than its „Najdalej z powrotem” stood at the start of the journey, on the way out and back.” · „A death on a journey costs what a death on a game map costs (D-190), a use of the resurrection included. „Zakończ” and „Restart” cost what they cost on a game map (D-183).” · „A journey going on when a saved game state is carried to a new version (D-206) ends as if the character had returned: with its loot, its practice and both its records. A reset (D-402) closes a journey as it closes a manual map run, with no practice and no record of a return.” Łup, koszt śmierci i „Zakończ” są prawdziwe już po zadaniach 2 i 3.
- „Which records of its journeys does a character keep?”: „Each character keeps two distances from the camp, each the fewest steps between a tile and the camp and never the steps the character made: „Najdalej”, the farthest it has been from the camp, a journey ended in death included, and „Najdalej z powrotem”, the farthest of the journeys it returned from, one ended by a new version of the saved game state included (D-206). A death that takes all the practice of the character sets „Najdalej z powrotem” to zero and leaves „Najdalej”. The player sees both at the character in Siedziba and where it is sent on a journey.”
- „What does a change of the program during a journey do to its result?”: „The player may change the program during a journey, and the change alters neither the records nor the practice nor the loot of the journey.”
- Niezmiennik `journey-practice`, metoda `test`: „The practice a journey adds to its character equals the practice of the actions the character did on it farther from the camp than its „Najdalej z powrotem” stood at the start where the journey ends at the camp or by the carrying of the saved game state, and is zero where it ends otherwise.” Jedyny wyjątek to podróż z zapisu sprzed tego zadania („To do” 11): wypłaca też wprawę z kafelka obozu. Cykl nazywa go w zdaniu, które zmienia w D-546, a test niezmiennika bierze podróże zaczęte po zmianie.

Obecne decyzje:

- D-190: „when the resurrection has no use left, it also takes all the character's practice”. Zmiana: dochodzi „Najdalej z powrotem”.
- D-193: „An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect”. Bez zmiany; podróż liczy z tego tylko czynności dalej niż próg.
- D-194: „A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character”. Bez zmiany; podróż ma własną zasadę.
- D-200: „A character on a journey gets a branch rank bought in a pause of the journey or after its end alone” i „„Restart” of a journey takes the skills of the journey it replaces”. Zmiana: wiersz 9. W *Rejected* stoi tam stopień kupiony w dowolnej chwili i działający od następnej podróży; ten wybór jest inny, bo stopień działa od razu.
- D-287: „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci”. Zmiana: wiersz 9, nowe zdanie.
- D-492 (cofanie ostatniego stopnia). Zmiana: wiersz 9, w trwającej podróży nieaktywne.
- D-201: „Below the body row the map-run view shows a line in the role `text`, „Wprawa w tym przejściu: {umiejętność} +{n} · …”, listing the skills with positive practice gathered in that run.” Zmiana: wiersz 3.
- D-206: „Carried are the characters with their gear, practice, branches and completed maps”. Zmiana: dochodzą oba rekordy.
- D-368: „says after a return and after a death how far from the camp the character went, and after a death also where it died”. Zmiana: wiersz 4.
- D-402: „„Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives”. Zmiana: wiersz 5.
- D-447: „The card of a character on Siedziba shows that same line, always, under the character's name and archetype”. Zmiana: wiersz 1.
- D-489: „pays its practice to its character at that character's first completion of that map, once for each character and each map”. Bez zmiany; dotyczy map.
- D-546: „A journey that goes on ends at the carrying as a safe return to the camp, with no practice paid and no use of the resurrection taken”. Zmiana: wprawa jest wypłacona, a oba rekordy się liczą.
- D-1013: „the screen Mapy lets the player pick the whole team or one character, in a switch under the bar of tabs and over the content of every tab”. Zmiana: wiersz 2; przełącznik zmienia też pas „Podróż”.
- D-1470: „the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż””. Zmiana: wiersz 2; karta dalej nie ma linii o wprawie, bo zdanie o niej stoi w sekcji postaci.
#### task.md:170-186

## Settlements to record

Candidates: 9 shown, 9 accepted — 2027-01-01

Wiersz 9 to wybór Mariusza. Wiersze 1–5 to wybory doradcy dnia między wariantami, wiersze 6–8 to rzeczy, na które się zgodził w pytaniu 6; wszystkie w imieniu Mariusza, niepotwierdzone przez niego. Cały opis przyjął tak samo doradca dnia, 2027-01-01: „opis przyjęty, razem z punktami 1–5 i ośmioma ustaleniami”.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Karta postaci w Siedzibie mówi oba rekordy w jednej linii, dopiero gdy postać była choć raz dalej niż obóz. | sentence of D-447 | pytanie 1 | linię z zerami u każdej postaci |
| 2 | Pas „Podróż” pokazuje rekordy postaci z przełącznika, a przy „Cała drużyna” tej, która zaszła najdalej, i nazwy krain, gdy ta postać nigdzie jeszcze nie była. | sentence of D-1470 i D-1013 | pytanie 2 | pas niezależny od przełącznika, jak po zadaniu 4 |
| 3 | Ekran podróży mówi, od jakiej odległości liczy się wprawa, a potem wymienia tylko tę, którą powrót wypłaci. | sentence of D-201 | pytanie 3 | listę całej zebranej wprawy |
| 4 | Okno końca podróży mówi o nowym rekordzie, a po powrocie także o wprawie albo o tym, czemu jej nie ma. | sentence of D-368 | pytanie 4 | samą odległość, bez porównania |
| 5 | Wyzerowanie samych „Map” zostawia postaciom oba rekordy podróży. | sentence of D-402 | pytanie 5 | zerowanie, bo mapy po nim znów płacą wprawę |
| 6 | „Najdalej” rośnie od razu w trakcie podróży i zostaje po każdym jej końcu, także po „Zakończ”, „Restart” i wyzerowaniu, po którym postać zostaje. | decision | pytanie 6; zdanie wpisu „Which records of its journeys does a character keep?” | rekord zapisywany dopiero przy powrocie albo śmierci |
| 7 | Strona podróży mówi o wybranej postaci oba rekordy i to, za co dostanie wprawę. | sentence of D-1470 | pytanie 6 | zdanie o wprawie w karcie wysyłania |
| 8 | Ekran Postać rekordów podróży nie pokazuje. | sentence of D-447 | pytanie 6 | rekordy także w nagłówku ekranu Postać |
| 9 | W trwającej podróży gracz kupuje stopnie za punkty, które postać ma, i działają one od razu; cofnąć je może po podróży, a „Restart” podróży wyrusza z obecnymi umiejętnościami postaci. | sentence of D-200, D-287 i D-492 | pytanie 7 | zakup tylko w pauzie, działający od następnej podróży |
#### task.md:188-192

## Out of scope

- Przeciwnicy krain — zadanie 8 planu; podróż w tle i znak o powrocie — zadanie 10; okolica postaci ze strzałką do obozu — zadanie 11.
- Wprawa z drogi liczona w tej samej podróży — lista pomysłów.
- Warunek programu, który czyta rekord postaci, i wspólny rekord całej drużyny.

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
