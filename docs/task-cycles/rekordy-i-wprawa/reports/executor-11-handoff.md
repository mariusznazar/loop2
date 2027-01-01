# Handoff: executor of slice 11

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `the task worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 11 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `3afcd52e5`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-11/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-11-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## The walk

Where your change alters what a user sees, walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives; no limit on checks below holds your walk back. The user's limits on the browser: headless only, never a window; one browser at a time on this computer, and only with at least 6 GB of memory free. Other agents and sessions work beside you: before you start a browser, take the lock by `mkdir .runs/browser.lock` in a loop that waits while it exists, and remove that directory by its full path as soon as your browser is closed.

## Notes from the slices before yours

- Two slices could not load a composed state of an ended or dead journey (the load refuses it as `shape`), so the window after a death and the „Umiejętności” tab after an ended journey are unchecked in the browser. Do not compose these: reach them by playing in the running game (send a character on a journey whose program never turns back, and let it die; use the journey's 2× pace), and check them there.
- Screenshots for the human are needed from the computer and the phone layout: keep them under the directory of your working copies and name them so; the orchestrator publishes them. For a phone screenshot set the touch emulation in the same call that takes the picture.
- The main branch with the attacks of the lands is merged into the task branch, so characters on a journey meet opponents now.

## Your section of the plan

### Slice 11 — the texts for the next agent and the walk of the whole change

- **Goal:** The skill `loop2-play`, section „Send a character on a journey”, says where the records are seen (the card in Siedziba, the strip „Podróż”, the page of a journey), when a
  journey gives practice (only for what had an effect farther from the camp than „Najdalej z powrotem” stood at its start, paid at the return), how a rank is bought on
  the way, and how a state with records is composed; its copy under `.agents/` is the same file. The styleguide's sections „The screen Siedziba”, „The screen Postać”, „The
  screen Mapy” and „The screen of a map run” hold what the new lines follow and no decision or general rule says, each with its reason: the place of the records on the card, the
  section of the character on the page of a journey and its place in the phone layout, the roles of the two sentences of the practice; the sentence that the switch of the
  characters does not change the strip, wherever it still stands, goes; the length of the styleguide stays within D-931. The sections of the styleguide and the skill `loop2-play` are brought up to date in one slice after the screens. Then the executor walks through the whole change
  in the real game, as a player from the first journey, on a computer and in the phone layout of 360 × 740 px: the acceptance criteria and „To do”, items 6-10 and 13, the requirements
  Slice 7 left included (a journey played from its start on its screen and in the window of its end, and the same words after the page is loaded anew). The cases come from
  those passages. What it finds wrong is not repaired here but named in the report with the slice it belongs to. By then the slices before it have put in the game: the records in the
  state, the practice counted only beyond the threshold and paid at a return, the closing of a journey by a new version and by a reset, the purchases on the way, and
  the lines of four screens. The slice also brings the *Verification* of the new decisions D-1530 to D-1533 of `foundations/decisions.md` up to the tests that the slices wrote, since D-1531 still says that no test checks it, and the same for D-190 on the records of journeys, for D-1013 and D-1470 on the records of the strip and of the page, which `tests/view/journey-strip.test.mjs` and `tests/view/journey-page.test.mjs` check, and for any other *Verification* of an entry of this task that the tests now falsify. The slice may be made beside no other slice.
- **Change:** `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:23-69` To do · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:53-60` To do, items 9-10, left by Slice 7 · `.runs/task-cycles/rekordy-i-wprawa/task.md:188-192` Out of scope ·
  `foundations/decisions.md:6226-6241` D-931 · `foundations/decisions.md:6030-6049` D-396 ·
  Foundation entries, rows 1-3, and Foundation entries, rows 9-16 ·
  `foundations/part_map.md:152-171` the part agent-workflow
- **Model:** cheaper
- **Risk:** none
- **Checks:** `diff .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` prints nothing; through the shared queue
  `npm test -- tests/agent_workflow/test_loop2_play_skill.py`, then `npm test -- tests/quality/test_styleguide_length.py`; `python -B .the-way/instruction-files/check_instructions.py`; `python -B .the-way/elements/common/foundation_check.py`, with no error now, the quotations
  and the test of `journey-practice` included; the walk, with a screenshot of each of the five places in both layouts. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 4 · Slice 5 · Slice 6 · Slice 7 · Slice 8 · Slice 9 · Slice 10

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new decision, its identifier from D-1530 on — What does a journey pay, and what does its end cost? — D-1530
- Foundation entries, row 2 — new decision — Which records of its journeys does a character keep? — D-1531
- Foundation entries, row 3 — new decision — What does a change of the program during a journey do to its result? — D-1532
- Foundation entries, row 9 — D-200 — a rank bought on a journey acts at once; „Restart” takes the present skills — D-200
- Foundation entries, row 10 — D-492 — no take-back while the journey goes on — D-492
- Foundation entries, row 11 — D-287 — the sentence of the tab „Umiejętności” during a journey — D-287
- Foundation entries, row 12 — D-201 — what the screen of a journey says of its practice — D-201
- Foundation entries, row 13 — D-368 — the new record and the practice in the window of the end — D-368 — D-368 (unchanged: the new sentence stands in D-1533)
- Foundation entries, row 14 — D-447 — the line of the records in Siedziba, and none on Postać — D-447
- Foundation entries, row 15 — D-1013 — the switch also picks whose records the strip shows — D-1013
- Foundation entries, row 16 — D-1470 — the records on the strip and the section of the character on the page — D-1470

## Entries the foundation step wrote for the rows of the plan

- row 1: D-1530
- row 2: D-1531
- row 3: D-1532
- row 9: D-200
- row 10: D-492
- row 11: D-287
- row 12: D-201
- row 13: D-368 (unchanged: the new sentence stands in D-1533)
- row 14: D-447
- row 15: D-1013
- row 16: D-1470

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:5277-5305` D-447
- `foundations/decisions.md:6035-6055` D-396
- `foundations/decisions.md:6231-6247` D-931
- `foundations/decisions.md:7327-7350` D-190
- `foundations/decisions.md:8856-8874` D-200
- `foundations/decisions.md:8875-8891` D-201
- `foundations/decisions.md:9035-9051` D-492
- `foundations/decisions.md:13668-13686` D-1013
- `foundations/decisions.md:13879-13945` D-287
- `foundations/decisions.md:14443-14467` D-368
- `foundations/decisions.md:17832-17854` D-1470
- `foundations/decisions.md:18053-18071` D-1530
- `foundations/decisions.md:18072-18090` D-1531
- `foundations/decisions.md:18091-18105` D-1532
- `foundations/decisions.md:18106-18120` D-1533
- `foundations/invariants.md:1648-1657` journey-practice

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
#### task.md:71-75

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740: pierwszy powrót daje wprawę i rekord, powrót z bliższej podróży nie daje wprawy, a śmierć dalej niż „Najdalej” podnosi tylko „Najdalej”. Żaden z ekranów z punktów 6–10 nie przewija się w bok, a żaden napis nie wychodzi poza swoje miejsce.
- W prawdziwej grze postać z wolnym punktem kupuje stopień, gdy jej podróż idzie, a test pokazuje, że działa on w tej samej podróży. „Cofnij” jest wtedy nieaktywne, a ekran mówi dlaczego.
- Wprawa z przejścia mapy i z pętli oraz ich ekrany działają jak przed zmianą.
#### task.md:53-60

9. **Ekran podróży** ma linię o wprawie tam, gdzie ekran przejścia mapy ma „Wprawa w tym przejściu: …”:
   - dopóki żadna czynność się nie policzyła, „Wprawa dopiero dalej niż 18 kafelków od obozu.”, a przy progu 0 nic. Liczba to próg z początku tej podróży, a zdanie zostaje także po jej końcu;
   - potem „Wprawa w tej podróży: Eksploracja +3 · …”, tylko z tym, co powrót wypłaci. Linia zostaje po końcu podróży, do „Restart” albo „Zakończ”, także po śmierci, jak na mapie.
10. **Okno końca podróży:**
    - do „Najdalej w tej podróży: 24 kafelki od obozu” dochodzi po powrocie „ · nowy rekord powrotu”, gdy podróż zaszła dalej niż próg z jej początku, a po śmierci „ · nowy rekord”, gdy zaszła dalej niż „Najdalej” sprzed podróży;
    - po powrocie przy linii o łupie dochodzi linia „Wprawa: Eksploracja +3 · …”, a gdy nic się nie policzyło, „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.”, przy progu 0 „Bez wprawy: liczy się tylko to, co postać zrobi poza obozem.”;
    - po śmierci linii o wprawie nie ma, a gdy śmierć skasowała całą wprawę, okno nie mówi o wyzerowanym rekordzie;
    - okno mówi to samo po odświeżeniu strony i wczytaniu gry.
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
