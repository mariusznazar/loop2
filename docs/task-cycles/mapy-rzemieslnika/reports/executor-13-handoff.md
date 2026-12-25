# Handoff: executor-13

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-13-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-13/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- Never run a test or a build while a measurement runs in the same worktree, or the other way round: their builds remove each other's `dist`.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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


## Your section of the plan, word for word

### Slice 13 — The orders are played in the built game on the computer and on the phone

- **Goal:** In the built game, in a real headless browser, the four orders of Slice 7, with the numbers Slice 9 settled, show and do what To do, item 4, and the *Acceptance criteria* say; the walk covers also what Slices 7 and 9 left to it. It compares the header of a map run, the page of a map with its card of sending, the lists „Co daje” and „Postęp” and the panel
  of a rule on a map without an order at 7a970dd2 and at 7abc3c23, the states before and after the counter came in, each built in a worktree in the executor's own directory. At 360 and 390 px it looks at the two labels of the header on „Zbocze — przełęcz”: a broken label that reads whole stays, a cut one or one over another text is mended in `src/browser/run-screen.css` with a test
  in `tests/view/order-header.test.mjs`, and only then do those two files change. It looks at the window of the end of Zbocze with its six opened maps on both layouts. For the description of the request it pushes, by the skill, a screenshot of each of the four maps and of the header of an order on the computer, and gives the links. A fault outside the files named here goes into the report.
  From Slice 7: the header of `tests/view/order-header.test.mjs` at line 4 says that no map of the data holds an order; it is brought to the data where the slice changes the file, and else named in the report.
  From Slice 10: `tests/view/order-header.test.mjs:5-6` says no map of the data holds an order.
- **Change:** `src/browser/run-screen.css` · `tests/view/order-header.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:28-34` To do, item 1 · `.runs/task-cycles/mapy-rzemieslnika/task.md:79-84` To do, item 4 · `.runs/task-cycles/mapy-rzemieslnika/task.md:109-110` To do, item 9 · `.runs/task-cycles/mapy-rzemieslnika/task.md:123-130` Acceptance criteria · `foundations/decisions.md:6444-6484 D-131` · `foundations/decisions.md:6486-6546 D-132` · `foundations/decisions.md:6548-6593 D-133` · `foundations/decisions.md:10564-10584 D-179` · `foundations/decisions.md:10761-10782 D-188` · `foundations/decisions.md:12019-12034 D-302` · `foundations/decisions.md:12391-12437 D-327` · `foundations/decisions.md:12459-12482 D-329` · `foundations/decisions.md:15209-15246 D-439` · `foundations/decisions.md:15708-15725 D-469` · `foundations/decisions.md:7681-7696 D-484` · `foundations/invariants.md:1007-1015` trip-transfer · `foundations/invariants.md:1027-1035` trip-plan-progress · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md:1-104` When to read to Every background with its text · `guidelines/styleguide-browser-view.md:969-1044` Two layouts and one threshold between them · `guidelines/styleguide-browser-view.md:1134-1166` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1881-1950` The screen of a map run · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:646-698` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base
- **Model:** same — a walk of many screens on two layouts
- **Risk:** none
- **Checks:** the walk; `npm test -- tests/view/order-header.test.mjs`; `npm test -- tests/view/order-page.test.mjs`; `python -B .the-way/elements/common/foundation_check.py` where a test changed
- **Depends on:** Slice 10 · Slice 11 · Slice 12

## Passages your section names, word for word


### task.md:28-34

1. Mapy zamówień korzystają z mechanizmu zadania 14 i niczego w nim nie zmieniają: warunek prosi o sztuki zrobione na tej mapie w tym przejściu (`solving.madeHere`), a rzeczy, których postać nie wniesie, wymienia `keepsOut` (`src/browser/sim/data/maps.ts`). Jak gra liczy te sztuki, zeruje licznik i go pokazuje, mówią D-136, D-131, D-133, D-187 i D-327.
   - Każde zamówienie prosi też o passę, kilka godzin bez utraty zdrowia od zimna i głodu (Q6 b). Mapa jest rozwiązana w minucie, w której passa i zamówienie są spełnione razem. Rana od wilka passy nie zeruje (D-136). Passa startowa: 240 minut na każdej z tych map; to liczba do strojenia.
   - Program wzorcowy nie wnosi gotowych sztuk przedmiotu, o który mapa prosi: „Mam co najmniej” liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy (D-376), więc program skończyłby robotę za wcześnie.
   - Każda z czterech map ma listę rzeczy, których postać nie wniesie na nią ze skrzynki (Q12), a szczebel bierze ją z mapy, z której wyrasta.
     - Stoi na niej cały ich materiał razem z półproduktami: sznury — włókno; toporki — kamień, patyk, sznur, włókno; komplet — włókno; noże — kieł wilka. Jedzenie, krzesiwo, opatrunki i gotowe sztuki wchodzą; gotowe się nie liczą.
     - Test danych rozwija przepisy rzeczy z zamówienia aż do surowców i sprawdza na tych czterech mapach i ich szczeblach, że na liście stoi każdy składnik. Mapy z zadań 12 i 13 mogą mieć listę niepełną celowo, więc test wymienia mapy, których pilnuje.
   - Test trzyma, że nóż zrobiony na miejscu i rzucony czynnością „Rzuć” z zadania 11 przestaje się liczyć, a licznik spada. Zadanie 14 nie mogło tego sprawdzić, bo „Rzuć” jeszcze nie było.

### task.md:79-84

4. Cykl ogląda zamówienia w zbudowanej grze, w prawdziwej przeglądarce, na komputerze i na telefonie, bo zadanie 14 sprawdziło je testami i na mapach podłożonych na czas testu.
   - Napisy i paski na prawdziwych mapach: „Zrobione tutaj: toporek 2/4” w nagłówku, osobne paski w „Cel”, „komplet 1/3” przy ubraniach, „4 h · 4 × Toporek do zrobienia” i „4 h · komplet do zrobienia” w listach „Co daje” i „Postęp” (Q19), „Zmiana zeruje passę i licznik zamówienia.” przy regule.
   - Ostrzeżenia: „Mag nie robi toporków, więc tej mapy nie rozwiąże.” przy magu i „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.” na stronie mapy, a gdy plan wyprawy zawiera taką rzecz, także przy wysyłaniu i przy „Restart” (Q20).
   - Mapa nie odmawia wejścia magowi ani nikomu innemu. Mag może na niej zbierać i walczyć, tylko jej nie rozwiąże.
   - Cykl porównuje ekrany zmienione przez zadanie 14 z wcześniejszymi, czyli 7a970dd2 z 7abc3c23, na mapie bez zamówienia: nagłówek przejścia, stronę mapy z kartą wysyłania, listy „Co daje” i „Postęp” oraz panel reguły. Pokazuje też w opisie prośby zrzut nagłówka zamówienia na komputerze, bo po ostatniej zmianie układu nikt go nie zrobił.
   - Na telefonie, przy szerokości 360 i 390 px, dwie etykiety nagłówka łamią się na dwie linie, gdy mapa prosi o trzy rodzaje rzeczy naraz. Tak prosi „Zbocze — przełęcz”. Cykl sprawdza to na niej: złamana etykieta, którą da się przeczytać w całości, zostaje, a uciętą albo nachodzącą na inny napis cykl poprawia.

### task.md:109-110

9. Zapis gry się nie zmienia: znak przy sztuce i liczbę zrobionych sznurów niesie już zadanie 14, a to zadanie dokłada tylko dane map, więc wersji zapisu nie podnosi.
   - Otwarcie mapy gra liczy z listy rozwiązanych map (`canSendMap`, `src/browser/sim/game.ts`), więc kto rozwiązał już Zbocze, ma cztery mapy podstawowe otwarte od razu. Rzemieślnika może wtedy jeszcze nie znać: poznaje go w następnym ręcznym przejściu Zbocza. Opis prośby mówi o tym Mariuszowi.

### task.md:123-130

### Acceptance criteria

- W zbudowanej grze mag, który wnosi na mapę tyle gotowych sztuk, o ile prosi zamówienie, widzi licznik na zerze i mapy nie rozwiązuje. Rzemieślnik, który robi te sztuki na miejscu, rozwiązuje ją.
- Rzemieślnik, który zrobił na miejscu całe zamówienie i złamał albo wyrzucił jedną sztukę, mapy nie rozwiązuje, dopóki nie zrobi następnej. Po zmianie programu licznik stoi na zerze, choć sztuki leżą w plecaku.
- Postać, której plan wyprawy wymienia materiał z listy mapy, wchodzi bez niego, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
- W mapy zamówień da się zagrać bez zadań 12 i 13: cały materiał na zamówienie leży na mapie albo zostaje po stworzeniach pokonanych na niej.
- „Las — wyręb II” i „Las — wataha II” mają w grze te same liczby co przed zmianą. Inne liczby ma tylko mapa, która w pełnym pomiarze cyklu nie była trudniejsza od mapy otwierającej ani na ziarnach 1–500, ani na 501–1500; opis prośby podaje wtedy oba wyniki. Gdy któraś nie była trudniejsza na 1–500, a była na 501–1500, jej liczby zostają, a prośba jest zablokowana, podaje oba wyniki i pyta.
- Tabele pomiaru w opisie prośby o scalenie nie pokazują treści programów (D-428).

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
