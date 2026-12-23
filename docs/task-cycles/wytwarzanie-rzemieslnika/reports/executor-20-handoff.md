# Handoff — executor-20

You are the executor of slice 20 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 20 alone, commit it, and return.
- Slice base: 2116c91cbd274fa01e2a7fc6fd12f4c294fec479
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-20-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-20/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- One test run at a time. A browser may be opened, one at a time, only while at least 6 GB of memory is free; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 20 — the stock gives the ingredients of the five programs that need the craftsman's things

- **Goal:** The control before the full measurement, *To do*, point 8: on the map each program is written for, the stock the mode `progression` brings out gives the ingredients of its thing — the carrier of `slopeBandages` on Zbocze II, the leather tunic of `slopeRidgeTunic` on Zbocze — grań, the club of `forestLairClub` with its 3 bandages on Las — matecznik, two clubs of `ravineClub` on Las — jar and two of `deadZoneClubAndBandages` on Martwa strefa. The hatchet of `slopeToporekKeeper` is not required. The slice runs the instrument on the maps up to the one looked at, not the full measurement, as a background run, one at a time, and reads the stock columns. Where an ingredient or the bandages are missing though some earlier map gives them, only the lists „Zabierz” and „Wynieś” of the programs changed by slice 17 change, with a second run to show it; where that does not suffice, the slice stops and returns the tables with the question. No other number and no other program changes, and no rule „Wyrzuć — skóra wilka” is written. The report holds a table: program, map, ingredients asked, stock brought out, supplier. The outputs stay under `.runs/`.
- **Change:** `tests/sim/reference-programs.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:91-96` To do, point 8, the control before the full measurement · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:97-98` To do, point 8, the numbers this task brings · `foundations/decisions.md:14313-14349` D-477 · `foundations/decisions.md:6706-6725` D-438 · `.claude/skills/loop2-balance/SKILL.md`
- **Model:** same — a missing ingredient has to be traced to a supplier through measured maps, and the answer is a list or a stop
- **Risk:** none
- **Checks:** `npm run --silent balance -- progression --maps <the maps of the five programs>` by the balance skill, in the background · `npm test -- tests/balance/progression-character.test.mjs` where a list changed
- **Depends on:** Slice 19

## Passages of the task your section reads (word for word)

### task.md lines 91-96

   **Kontrola przed pełnym pomiarem.** Cykl sprawdza, czy zapas daje składniki wyrobu na mapie, dla której program jest napisany: nosidła `slopeBandages` na Zboczu II, kaftana `slopeRidgeTunic` na Zboczu — grani, tłuka `forestLairClub` na Lesie — mateczniku i po dwóch tłuków `ravineClub` na Lesie — jarze i `deadZoneClubAndBandages` w Martwej strefie. Zapas pochodzi z przejść jednej mapy, najwyżej z jej dostawcą, czyli mapą, z której wziął zapas jej własny najlepszy program (D-477), więc wszystko z listy musi się spotkać w takiej parze; u `forestLairClub` także 3 opatrunki, które nosi w kieszeniach.
   - Tłuki daje Zbocze II: stoi w danych przed tymi trzema mapami i kładzie kamień, a jego program `slopeBandages` bierze 3 opatrunki z Lasu — wyrębu II, który jako dostawca daje też włókno na sznur.
   - Toporka dla `slopeToporekKeeper` kontrola nie wymaga ani na Zboczu, ani na Zboczu II. Przed Zboczem II kamień kładzie tylko Zbocze, a żaden program nie bierze tam już włókna, więc jego dostawcą będzie najpewniej Skraj lasu, który włókna nie ma. Brak toporka nie jest porażką, gdy Zbocze II przechodzi innym programem. Włókna na listę `slopeStoneCarrier` cykl dla toporka nie przywraca: program nie ma go na co zużyć, a zajęłoby 3 z 15 miejsc. Przy spotkaniu na Zboczu toporek może przyjść najwcześniej na Zboczu III, z kamieniem ze Zbocza II i włóknem od jego dostawcy.
   - Gdy brakuje innego składnika albo opatrunków, choć daje je któraś mapa przed mierzoną, cykl zmienia listy „Zabierz” i „Wynieś” programów, które zmienia to zadanie (Q12: „skąd zmieniane przez nie programy wzorcowe biorą jego wyroby”), a gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta.

   **Pełny pomiar i naprawa.** Przed scaleniem cykl robi jeden pełny pomiar `progression`, w którym każda mapa spełnia każdy warunek (D-438, D-448, D-488), i pokazuje tabele bez treści programów w opisie prośby o scalenie (D-428; `AGENTS.md` loop2 i sekcja „Changes that need a full measurement before the merge” w `.claude/skills/loop2-balance/SKILL.md`: pełnego pomiaru wymaga zmiana programów wzorcowych, krzywych wprawy, rzędów i cen gałęzi — to zadanie zmienia je wszystkie). Gdy mapa oblewa, najpierw działa reguła mapy spotkania z punktu 9. Porażki, które po niej zostają, cykl naprawia, zmieniając najpierw liczby, które wnosi to zadanie, najmniejszą zmianą, w granicach udziału z Q6.2, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka. Liczb map nie rusza, a programów wzorcowych — poza tym, co zmienia samo zadanie (Q12).

### task.md lines 97-98

   - „Liczby, które wnosi zadanie” to progi, ceny i gałęzie drzew rzemieślnika i to, skąd zmieniane programy wzorcowe biorą jego wyroby, a także czas wytworzenia krzesiwa, liczba sztuk każdej rzeczy jego przepisu i liczba jego użyć, oraz liczby dwóch nowych czynności z punktu 12 — 10 użyć i 1 kamień „Naostrz”, 120 minut i 2 włókna „Załataj”, 10 minut każdej z nich (Q13.1). Nie należą do nich rzeczy, z których krzesiwo się robi (Q3), ani to, jak przyrząd robi wyroby rzemieślnika (Q8) — porażka, która bierze się z jednej z tych odpowiedzi, zatrzymuje cykl (Q12).
   - Z tych liczb pomiar widzi tylko listy „Zabierz” i „Wynieś” zmienianych programów: wyroby powstają bez gałęzi (Q8), a krzesiwa, „Naostrz” ani „Załataj” żaden program wzorcowy nie używa. Gdy zmiana list nie wystarcza, cykl nie próbuje pozostałych liczb, tylko staje i pyta.


## Terms of the measurement (from the human's deputy, binding)

- The start signal is given for this control run (and for a repeat after a change of the lists). It is not given for the full measurement of the whole game.
- Use `--jobs 8`. Before each run check that at least 7 GB of memory is free; with less, do not start and return.
- Run it in the background and at low process priority without changing code, for example from PowerShell: `cmd /c start /low /b /wait npm run --silent balance -- progression --maps <maps> --jobs 8 --out .runs/executor-20/<name>.md` and check that the node process has a priority below normal.
- While it runs, start no other test run and no browser.
- Say in the report how long each run took.
