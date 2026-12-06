# Handoff — executor of Slice 17 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base cff31917c8ee50b1a8cdcd5ed6a74de8e657be08. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-17/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-17-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slices 14-16 (reports `.runs/task-cycles/sciany-drabiny/reports/executor-14-report.md`, `executor-15-report-2.md`, `executor-16-report.md`, which you may read; their probe files stand beside them) added the reference programs up to P40. On the ladder of cff31917 (seeds 1-500) Las, Las — głębiej, II, III, IV, Las — wyręb and Pustkowie read 100 % against 100 %, not harder; every other map passes. With the base's programs the six maps before the wyręb passed (Las 99.4 % against 100 %).
- Question 10.1 a gives the change of a map already in the game only as far as the check requires: make the smallest changes that pass, and do not weaken or remove a reference program to keep a figure.
- Keep Zbocze, Zbocze — grań (margin 3 seeds), Las — matecznik and Pustkowie — legowisko passing: the stock of the carrier, the tunic, the bandages and the club hangs on `forestClearcutMaker` being the best program of Las — wyręb by one seed of 500, and the club on a fed attempt of Zbocze (executor-16-report, Concerns 2 and 3).
- The pocket bandages of Matecznik are inert (a fact for the request, not yours to change).
- A full ladder on seeds 1-500 took about 10 min on 18 threads. Run long measurements in the background where a run may pass 10 minutes, keep their outputs in your working directory, put the tables into your report word for word, state the time of each run longer than 15 minutes, stop a run unfinished after 30 minutes. Tune on seeds 1-100, report on 1-500 (Choice C19).

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 17 — The whole ladder measured, Martwa strefa and Pustkowie measured, the maps already in the game set right where a check needs it

- **Goal:** One full measurement of `progression` of every map of the game on seeds 1 to 500 with every reference program (To do 8): every map can be solved and is harder than the map that opens it (D-438, D-448). Where a map already in the game fails a check, its numbers change only as far as the check requires (question 10.1 a), each changed number reported as the map, the number before and after and the check that required it, and the measurement is run again until every map passes. Then, with no tuning to them (D-449; To do 7; questions 4 a and 5 a): Martwa strefa measured with its program with the club and with its best program without it, and Pustkowie measured with its program with „Otul” (with the branches of „Otul” named) and with its program with wood carried in (with „Czysty płomień” named), each as two rows of a comparison or two runs of `--programs`, with the needs of those programs named in `REFERENCE_PROGRAM_NEEDS` where Slices 14 to 16 did not; where the result shows that the comment of Pustkowie's data („Pustkowie asks for Otul…”) is no longer true, the comment is corrected, not the map (*Questions carried to cycle*). Every comment of `src/browser/sim/data/maps.ts` that this change made untrue says what holds. The report holds, for the request: the two tables and the sentence of the full measurement as the instrument prints them, the measurements of Martwa strefa and Pustkowie with their labels and what each program stands for, each changed number of a map already in the game, and each command. Where a number of a map already in the game changes, its card shows it, so this slice walks through it.
  From Slices 14 and 15: Las, Las — głębiej, Las — głębiej II-IV, Pustkowie and Las — wyręb (through the maker of Slice 15) read not harder than their openers with the reference programs this change adds; each is settled here, by numbers only as far as the check needs (question 10.1 a).
  The comparisons of the three walls for the request are measured again on the final data, since the programs of Slices 15 and 16 stale those of Slice 14: Las — wyręb with `--holder-programs` naming the new programs that walk or wander to other fields too (Slice 15 report), Pustkowie — legowisko, and Zbocze — grań, each with its sentence.
  Where a number of a map that a decision names changes (D-388 for Las and Las — głębiej; D-398 or D-404 for Skraj lasu), the decision's change is written as the foundation step writes (`.the-way/task-cycle/skill/foundation_step.md`, the element skill of decisions), marked the cycle's, with only the numbers the check requires; a test that holds a changed number and passed on the base is brought to the new number and named in the report, though *Change* does not list it. Where the checks of D-438 and D-448 cannot be met by changing numbers only as far as each check requires without breaking an invariant or a requirement no number change may break, return `questions` with the measurements that show it.
  The comment of `slopeStoneKeeper` in `tests/sim/reference-programs.mjs` ("so the stone of the maps after Zbocze comes from it"), untrue since Slice 15, says what holds.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/invariants/test_map_run_tiles.py` · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:34-35` To do · `.runs/task-cycles/sciany-drabiny/task.md:95-106` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:140-144` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:159-164` Questions carried to cycle · `.runs/task-cycles/sciany-drabiny/task.md:211-216` Out of scope · Foundation entries, rows 1 and 2 · `foundations/decisions.md:6279-6297` D-438 · `foundations/decisions.md:6298-6314` D-448 · `foundations/decisions.md:6315-6329` D-449 · `foundations/decisions.md:6198-6216` D-388 · `foundations/decisions.md:6231-6247` D-398 · `foundations/decisions.md:6248-6278` D-404 · `foundations/decisions.md:13365-13390` D-468 · `foundations/part_map.md:128-139` balance-tools
- **Model:** strongest — seven maps read not harder after Slices 14-16, and the slice may have to change numbers a decision holds, weighing the rule of 10.1 a across the whole ladder
- **Risk:** none
- **Checks:** the full `progression` on seeds 1-500 and the measurements of Martwa strefa and Pustkowie, as the report gives them · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/dead-zone-program.test.mjs` · `npm test -- tests/sim/acceptance.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/sim/new-account-first-pass.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 16

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przyrząd buduje mierzoną postać mapy ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry, nie tylko z map, które ją otwierają. — entry: D-438, D-448, D-468, D-477
- row 2 — Program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy; tą samą drogą wymienia wyposażenie, które nosi, a przyrząd zakłada je z zapasu z map przed mierzoną. — entry: D-438, D-477


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 34-35, To do

7. Martwej strefy i Pustkowia zadanie nie zmienia (4 a, 5 a): pomiar Martwej strefy programem z tłukiem i bez niego oraz Pustkowia programem z Otulem (z gałęziami Otula) i programem z wniesionym drewnem (z „Czystym płomieniem”) — wyniki w opisie prośby o scalenie, bez strojenia pod porównanie. Gdy mapa, która już stoi w grze, nie przejdzie sprawdzenia (D-438, D-448), cykl zmienia jej liczby tylko na tyle, ile sprawdzenie wymaga, a każda zmieniona liczba idzie w opisie prośby osobną pozycją: mapa, liczba przed i po, które sprawdzenie jej wymagało (10.1 a).
8. Pełny pomiar `progression` wszystkich map po zmianie: każda da się rozwiązać i jest trudniejsza od mapy, która ją otwiera — wynik w opisie prośby o scalenie.

### Lines 95-106, Questions to settle

- 4. Czy Martwa strefa ma nagradzać tłuk, a nie tylko opatrunki? (plan, *Open questions*)
  - Answer: a — Martwej strefy zadanie nie zmienia. Cykl mierzy ją przyrządem po przeróbce (6.1 c, 6.2 b) programem z tłukiem i bez niego i zapisuje oba wyniki w opisie prośby o scalenie, bez strojenia mapy pod ten wynik; odsetek wygranych z tłukiem i bez niego nie jest wymaganiem gry (D-449).
  - Not chosen:
    - b, przestroić teraz — częstsze albo silniejsze napaści, żeby broń się opłacała; Martwa strefa zaczęłaby pytać o to samo co jar (walka) i słabłoby jej pytanie o program bez czarów.
    - c, jak a, ale z progiem: gdy program z tłukiem nie wygrywa o co najmniej X punktów procentowych częściej, cykl stroi napaści — nowy wpis decyzji, bo próg byłby wymaganiem gry wbrew dzisiejszemu D-449, i liczba X do wybrania przed pomiarem.
  - Source: Mariusz, 2026-12-05: „a” — na pytanie z drogami a/b/c i rekomendacją a. Przy pytaniu pokazane: przy 6.1 c Martwa strefa, ostatnia w danych map, dostaje kamień ze Zbocza, a plecak i „Wyrzuć” zwalniają na niego miejsce, więc przyczyna rzadkiego tłuka (22 z 500 przejść po zadaniu 13) powinna zniknąć bez zmiany mapy — przypuszczenie do sprawdzenia pomiarem. Słaby punkt a pokazany przy pytaniu: tabela szkieletu, wiersz 9, obiecuje odpowiedź „tłuk i opatrunki”, a droga a nie gwarantuje, że tłuk coś da; jeśli nie da, gracz, który zrobił tłuk pod Martwą strefę, poczuje, że nie było warto — rozstrzyga wtedy Mariusz po opisie prośby.
- 5. Czy Pustkowie ma pytać o „Otul”, skoro z gałęzią „Czysty płomień” program z drewnem rozwiązuje je w 94,6 %? (plan, *Open questions*)
  - Answer: a — Pustkowia zadanie nie zmienia; Pustkowie pyta o przetrwanie mrozu na mapie bez patyków, a Otul i wniesione drewno są dwiema odpowiedziami (tabela szkieletu, wiersz 8). Cykl mierzy je przyrządem po przeróbce (6.1 c, 6.2 b) programem z Otulem, z gałęziami Otula, i programem z wniesionym drewnem, z „Czystym płomieniem”, i zapisuje oba wyniki w opisie prośby o scalenie, bez strojenia mapy pod ten wynik (D-449).
  - Not chosen:
    - b, przestroić Pustkowie w cyklu (pułap wnoszenia, temperatura, długość warunku), żeby program z Otulem wygrywał co najmniej tak często jak program z drewnem — drewno, które szkielet wymienia jako odpowiedź, słabnie, a gracz drzewa Płomyka czuje się ukarany.
    - c, zmienić gałąź „Czysty płomień” (np. zapalanie za 1 patyk zamiast 0) — zmiana na każdej mapie, niezmierzona, zmienia D-63.
  - Source: Mariusz, 2026-12-05: „a” — na pytanie z drogami a/b/c i rekomendacją a. Przy pytaniu pokazane: pułap wnoszenia Pustkowia 10 sztuk, ognisko 6 patyków, zapalenie 2 i godzina ognia, więc samo drewno daje 180 z 196 minut warunku; „Czysty płomień” (gałąź drzewa czaru Płomyk, 3 punkty) znosi koszt zapalania; wynik Otula z gałęziami kupionymi przez przyrząd (6.2 b) jest nieznany. Słaby punkt a pokazany przy pytaniu: jeśli Otul zostanie przy 1 na 500, Pustkowie w praktyce pyta o „Czysty płomień”, a komentarz danych mapy (`src/browser/sim/data/maps.ts`, „Pustkowie asks for Otul”) przestaje być prawdą — rozstrzyga wtedy Mariusz po opisie prośby.

### Lines 140-144, Questions to settle

- 10. Sprawy z przeglądu dokumentu (lista decyzji wykonawcy: `.runs/decisions-list/sciany_drabiny_loop2.md` repozytorium loop2).
  - 10.1 Co robi cykl, gdy po przeróbce przyrządu mapa, która już stoi w grze, nie przejdzie sprawdzenia (D-438, D-448)?
    - Answer: a — cykl zmienia liczby takiej mapy tylko na tyle, ile wymaga sprawdzenie; każda zmieniona liczba mapy, która już stoi w grze, idzie w opisie prośby o scalenie osobną pozycją: mapa, liczba przed i po, które sprawdzenie jej wymagało. Odpowiedzi 4 a i 5 a znaczą „nie stroimy pod porównanie”, nie „nigdy nie ruszamy mapy”.
    - Not chosen: b, cykl zatrzymuje się i oddaje prośbę jako zablokowaną, a Mariusz decyduje o każdej takiej mapie — dodatkowa runda przed scaleniem.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „10.1 a — z dopiskiem: każda zmieniona liczba mapy, która już stoi w grze, idzie w opisie prośby osobną pozycją (mapa, liczba przed i po, które sprawdzenie jej wymagało), żeby była widoczna przy scaleniu; odpowiedzi 4 a i 5 a czytaj jako „nie stroimy pod porównanie””. Słaby punkt pokazany przy pytaniu: Pustkowie albo Martwa strefa mogą się zmienić, choć wybrano „bez zmian”.

### Lines 159-164, Questions carried to cycle

## Questions carried to cycle

- W której grupie czynności edytora programu stoi „Wyrzuć — {rzecz}” i jak brzmi jej odmowa bez sztuki rzeczy w plecaku (D-380).
- Obrazki trzech nowych map i przedmiotu na „Plecy” — według `.claude/skills/loop2-scene-art/SKILL.md`.
- Liczby trzech ścian (zimno i patyki ściany o odzież, częstotliwość napaści niedźwiedzia ściany o Podmuch, zasoby ściany o pomysł programu) i ostateczne liczby niedźwiedzia — strojone pomiarem w granicach odpowiedzi 1 i 2.
- Czy komentarz danych Pustkowia („Pustkowie asks for Otul”, `src/browser/sim/data/maps.ts`) zostaje prawdziwy po pomiarze z 5 a; gdy nie, cykl poprawia komentarz, a nie mapę.

### Lines 211-216, Out of scope

## Out of scope

- Strojenie Martwej strefy i Pustkowia pod wynik pomiaru (4 a, 5 a) — wynik idzie do opisu prośby, decyzję podejmuje Mariusz po nim — poza zmianą, której wymaga sprawdzenie (10.1 a).
- Przyspieszenie pomiaru na wielu rdzeniach — osobne zadanie przed cyklem tego (`_zadania/pomiar_na_wielu_rdzeniach_loop2.md`).
- Nowy warunek programu „plecak pełny” — wystarcza „Zawsze → Wyrzuć — {rzecz}” (3.5 a).
- Stopnie między ścianami — zadanie 16 planu.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-438 — the paragraph of the exception of Las — matecznik goes, and so do the clause on it in the sentence of the measurement and the mentions of the exception in *Rationale* and *Verification*; „the maps before it” are the maps that stand before the map in the order of the rows of the game maps' data, whether they open it or not; the character built for a map also holds the passive branches its reference program names, bought from its practice, and wears the gear that program names, put on from the stock brought out of the maps before it, with nothing the stock lacks added | decision (change) | Settlements rows 1, 2; To do 1, 6; *Decisions in play* D-438 | Slices 11, 12, 16, 17 |
| 2. D-448 — „the maps before that one” read in the same order of the data rows; the measured sentence kept word for word, the order given by an added sentence (Choice C23) | decision (change) | Settlements row 1; *Decisions in play* D-448 | Slices 11, 17 |

Where each row's entry stands:

- Foundation entries row 1 — D-438
- Foundation entries row 2 — D-448

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6279-6297 D-438`
- `foundations/decisions.md:6298-6314 D-448`
- `foundations/decisions.md:6315-6329 D-449`
- `foundations/decisions.md:6198-6216 D-388`
- `foundations/decisions.md:6231-6247 D-398`
- `foundations/decisions.md:6248-6278 D-404`
- `foundations/decisions.md:13372-13393 D-468`
- `foundations/part_map.md:128-139 balance-tools`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
