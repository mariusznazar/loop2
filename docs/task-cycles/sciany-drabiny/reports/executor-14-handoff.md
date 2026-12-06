# Handoff — executor of Slice 14 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base fb81634a34c5199cb6eb3969c170bd2b1986439f. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-14/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-14-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slices 11-13 (reports `.runs/task-cycles/sciany-drabiny/reports/executor-11-report.md`, `executor-12-report.md`, `executor-13-report.md`, which you may read): the mode `progression` takes every map before in the data order; a program names its passive branches and gear in `REFERENCE_PROGRAM_NEEDS`; a gear item the maps before do not give costs 100 stock runs for each candidate and program. Slice 13 set the walls' starting numbers and says why; it did not read D-448. No full run of the ladder has been timed yet.
- The measurements are long. Run them in the background where a run may pass 10 minutes, keep their printed outputs in your working directory, and put the tables you report into your report word for word (D-429: no result enters the repository). State the time of each run longer than 15 minutes, and stop a run unfinished after 30 minutes, naming it.
- Tune on seeds 1-100, report on 1-500 (Choice C19).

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

### Slice 14 — Las — wyręb and Pustkowie — legowisko pass their checks, with their comparisons

- **Goal:** Measured with the instrument of Slices 11 and 12 (`npm run --silent balance -- progression …`), Las — wyręb and Pustkowie — legowisko each pass the check of D-438 and D-448 — its best reference program solves at least one of the seeds 1 to 500 and a smaller share of its runs than the best program of its opener does with the opener's character — and neither refuses entry or solving for the lack of what it asks for (To do 4). The reference programs they need stand in `tests/sim/reference-programs.mjs`, each named with the passive branches and gear it needs in `REFERENCE_PROGRAM_NEEDS`: for Las — wyręb a program that stays at its field and one that goes further when its field empties (the idea of the wall); for Pustkowie — legowisko a program that ends the bear's encounters with „Podmuch” and the best one without it, which fights with what the maps before it give (no stone, no club; question 9.1); for Pustkowie, which stands before the wall, its program with „Otul” naming the branches of „Otul” it needs and its program with wood carried in naming „Czysty płomień” (questions 5 a, 6.2 b), so that the character of Pustkowie, the wall's opener, holds them. The numbers of the two walls are tuned in `src/browser/sim/data/maps.ts` — the resources of Las — wyręb, the chance and calm of the bear on Pustkowie — legowisko (questions 1.2 a and 2.2 a: that wall is tuned by the frequency of the bear's attacks, the bear's own numbers staying as Slice 13 set them) — and `tests/invariants/test_map_run_tiles.py` follows a stock it changes. Tune with seeds 1-100 and give every number reported on seeds 1-500 (Choice C19: „tuning on seeds 1-100, every reported number on 1-500”). Then the comparison of each wall with its thing and without it (D-468), with `--thing-program` and, where other programs hold the thing too, `--holder-programs` — measured and reported, never tuned to (D-449; To do 4). The report holds, for the request's description: each wall's check (its best share, its opener's best share with the opener's character, harder or not), its comparison (the two rows with their labels and the programs they stand for, and the sentence under the table), the numbers of its data row, and the command of each measurement. No number of a map already in the game changes here; where a check of such a map fails, the report says which, and Slice 17 settles it. The cards of the two walls show the tuned numbers, so this slice walks through them.
  The list of the game's maps for `--map` in `.claude/skills/loop2-balance/SKILL.md` (about lines 44-48) and its byte-identical copy `.agents/skills/loop2-balance/SKILL.md` names the three walls that Slice 13 added to the data — `forestClearcut` (Las — wyręb, which Las — głębiej IV opens), `wastelandDen` (Pustkowie — legowisko, which Pustkowie opens) and `slopeRidge` (Zbocze — grań, which Zbocze opens) — in the form of the other maps of that list.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/invariants/test_map_run_tiles.py` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:31-31` To do · `.runs/task-cycles/sciany-drabiny/task.md:40-51` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:101-117` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:159-164` Questions carried to cycle · Foundation entries, rows 1, 2, 3, 25 and 26 · `foundations/decisions.md:6279-6297` D-438 · `foundations/decisions.md:6298-6314` D-448 · `foundations/decisions.md:6315-6329` D-449 · `foundations/decisions.md:13365-13390` D-468 · `foundations/decisions.md:13318-13332` D-427 · `foundations/decisions.md:7248-7305` D-144 · `foundations/decisions.md:7375-7399` D-146 · `foundations/decisions.md:7195-7222` D-142 · `foundations/glossary.md:302-307` wall · `foundations/part_map.md:128-139` balance-tools
- **Model:** same — tuning two walls by long measurements and writing their programs, with the judgment of what each program stands for
- **Risk:** none
- **Checks:** the progression of the two walls and the comparison of each on seeds 1-500, as the report gives them · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/sim/acceptance.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przyrząd buduje mierzoną postać mapy ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry, nie tylko z map, które ją otwierają. — entry: D-438, D-448, D-468, D-477
- row 2 — Program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy; tą samą drogą wymienia wyposażenie, które nosi, a przyrząd zakłada je z zapasu z map przed mierzoną. — entry: D-438, D-477
- row 9 — Trzy ściany zadania: o odzież (otwiera Zbocze), o Podmuch z niedźwiedziem (otwiera Pustkowie), o pomysł „idź dalej” na mapie bez odnawiania zasobów (otwiera Las — głębiej IV). — entry: data: `src/browser/sim/data/maps.ts`, no entry
- row 10 — Las — matecznik ma pułap wejścia 0, wpuszcza wyposażenie, a jego niedźwiedź jest słabszy niż w starej grze (start 70 zdrowia i cios 12, strojony pomiarem); ten sam niedźwiedź stoi na ścianie o Podmuch. — entry: data: `src/browser/sim/data/maps.ts` and `creatures.ts`, no entry


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 31-31, To do

4. Trzy ściany, każda nowym wierszem danych map, na miejscu, które daje D-466 (1, 9.1): ściana o odzież, którą otwiera Zbocze, region Zbocze (1.1 a); ściana o Podmuch z niedźwiedziem, rozwiązywana samym czasem bez utraty zdrowia od zimna i głodu, bez pobitych napaści w warunku, którą otwiera Pustkowie, region Pustkowie — niedźwiedź ten sam co na Mateczniku, ścianę stroi się częstszymi napaściami (1.2 a, 2.2 a); ściana o pomysł „idź dalej”, z zasobami pól bez odnawiania, którą otwiera Las — głębiej IV, region Las (1.3 a). Każda przechodzi przed wejściem do gry sprawdzenie przyrządem: da się ją rozwiązać tym, co dały mapy przed nią (D-438), jest trudniejsza od mapy, która ją otwiera, i nie odmawia wejścia ani rozwiązania z braku rzeczy, o którą pyta (D-448); porównanie z tą rzeczą i bez niej (D-468) dla każdej idzie do opisu prośby o scalenie i nic się pod nie nie stroi (D-449); program z Otulem na ścianie o odzież stoi w linii bez rzeczy. Programy wzorcowe w pliku programów wzorcowych (D-427). Nazwy map nadaje cykl (8 b).

### Lines 40-51, Questions to settle

- 1. Jakie ściany stawia zadanie 14 — która mapa, kto ją otwiera i o co pyta (przedmiot z katalogu, czar, pomysł programu)?
  - Answer: trzy ściany, każda nowym wierszem danych mapy, bez zmian w kodzie gry:
    - 1.1 ściana o przedmiot z katalogu — mapa mroźna, z rzadkimi patykami, która pyta o odzież (czapka, kaftan i nogawice z włókna, kaftan ze skóry); otwiera ją Zbocze;
    - 1.2 ściana o czar — mapa z niedźwiedziem, rozwiązywana samym czasem bez utraty zdrowia od zimna i głodu, bez pokonanych napaści w warunku, która pyta o Podmuch (kończy starcie ucieczką); leży w regionie Pustkowie, otwiera ją Pustkowie;
    - 1.3 ściana o pomysł programu — mapa, na której zasoby pól się nie odnawiają, a pomysłem jest iść dalej zamiast zostawać przy jednym polu; otwiera ją Las — głębiej IV.
  - Not chosen:
    - 1.1 b, tarcza ze skóry na mapie z częstymi napaściami lisów i wilków — jeden przedmiot zamiast grupy odzieży.
    - 1.1 c, toporek na zimnej mapie, na której liczy się szybkie zbieranie patyków — w pomiarze z PR 195 toporek dał najwyżej +1 punkt procentowy.
    - 1.2 b, Wyczuj na dużej mapie z rzadkimi zasobami — zysk najtrudniejszy do przewidzenia bez pomiaru.
    - 1.2 c, Odnów na długiej mapie z wieloma walkami — słabiej odrębne przeżycie niż ucieczka przed niedźwiedziem.
    - 1.3 b, mapa z drogim przejściem na sąsiednie pole, pomysłem jest jedno miejsce obozu — bliżej tego, czego uczą dotychczasowe mapy (zostań przy ognisku).
  - Source: Mariusz, 2026-12-05: „nie mam wyraźnych preferencji - może być tak jak proponujesz” — na pytanie z wariantami 1.1 a/b/c, 1.2 a/b/c, 1.3 a/b i 1.4 (kto otwiera), z rekomendacją 1.1 a, 1.2 a, 1.3 a i propozycją 1.4. Słabe punkty pokazane przy pytaniu: odzież to drugi mróz po Pustkowiu, a w pomiarze może przegrać z Otulem, więc mapa musi być zimna i uboga w patyki tak, żeby Otul nie wystarczał; niedźwiedź pojawia się drugi raz obok Matecznika; ściana o pomysł programu może nie odróżnić programu z pomysłem, jeśli wzorcowe programy z obchodem już chodzą po polach — wyjdzie w porównaniu.

### Lines 101-117, Questions to settle

- 5. Czy Pustkowie ma pytać o „Otul”, skoro z gałęzią „Czysty płomień” program z drewnem rozwiązuje je w 94,6 %? (plan, *Open questions*)
  - Answer: a — Pustkowia zadanie nie zmienia; Pustkowie pyta o przetrwanie mrozu na mapie bez patyków, a Otul i wniesione drewno są dwiema odpowiedziami (tabela szkieletu, wiersz 8). Cykl mierzy je przyrządem po przeróbce (6.1 c, 6.2 b) programem z Otulem, z gałęziami Otula, i programem z wniesionym drewnem, z „Czystym płomieniem”, i zapisuje oba wyniki w opisie prośby o scalenie, bez strojenia mapy pod ten wynik (D-449).
  - Not chosen:
    - b, przestroić Pustkowie w cyklu (pułap wnoszenia, temperatura, długość warunku), żeby program z Otulem wygrywał co najmniej tak często jak program z drewnem — drewno, które szkielet wymienia jako odpowiedź, słabnie, a gracz drzewa Płomyka czuje się ukarany.
    - c, zmienić gałąź „Czysty płomień” (np. zapalanie za 1 patyk zamiast 0) — zmiana na każdej mapie, niezmierzona, zmienia D-63.
  - Source: Mariusz, 2026-12-05: „a” — na pytanie z drogami a/b/c i rekomendacją a. Przy pytaniu pokazane: pułap wnoszenia Pustkowia 10 sztuk, ognisko 6 patyków, zapalenie 2 i godzina ognia, więc samo drewno daje 180 z 196 minut warunku; „Czysty płomień” (gałąź drzewa czaru Płomyk, 3 punkty) znosi koszt zapalania; wynik Otula z gałęziami kupionymi przez przyrząd (6.2 b) jest nieznany. Słaby punkt a pokazany przy pytaniu: jeśli Otul zostanie przy 1 na 500, Pustkowie w praktyce pyta o „Czysty płomień”, a komentarz danych mapy (`src/browser/sim/data/maps.ts`, „Pustkowie asks for Otul”) przestaje być prawdą — rozstrzyga wtedy Mariusz po opisie prośby.
- 6. Jak pomiar balansu, którym reguły gry pilnują map, ma dostać toporek — i jak przyrząd kupuje gałęzie bierne? (plan, *Open questions*)
  - Answer:
    - 6.1 c — przyrząd buduje mierzoną postać ze wszystkich map, które nie leżą za mierzoną mapą: zapas i wprawa z nich, nie tylko z map, które po kolei otwierają mierzoną mapę; w ten sposób toporek i tłuk z kamienia ze Zbocza wchodzą do pomiaru map, które za Zboczem nie leżą. „Przed” mierzoną mapą stoją mapy wcześniejsze od niej w kolejności wierszy danych map gry (`src/browser/sim/data/maps.ts`), także te, które otwiera ta sama mapa co mierzoną (6.3 a).
    - 6.3 a — kolejność map, z której pomiar bierze „mapy przed”, to kolejność wierszy w danych map gry; nowe ściany i stopnie stają w niej tam, gdzie każe D-466 (pytanie 9.1).
    - 6.2 b — program wzorcowy może nazwać gałęzie bierne (te, które nie otwierają czynności, jak „Czysty płomień”), których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy.
  - Not chosen:
    - 6.1 a, zostaje tylko łańcuch map, które otwierają mierzoną mapę — Matecznik trzeba by ustawić tak, żeby dało się go rozwiązać bez tłuka, choć tabela szkieletu mówi, że pyta o tłuk; toporek zostaje poza pomiarem każdej mapy, która nie leży za Zboczem.
    - 6.1 b, zapas z łańcucha poszerzonego o mapy, które otwierają mapy łańcucha, jak w porównaniu ściany (D-468) — hojniejszy niż gra gracza, który idzie najkrótszą drogą, a nie pokazuje postaci naprawdę zbudowanej.
    - 6.3 b, kolejność z tabeli szkieletu progresji jako nowa liczba w danych każdej mapy — nowa liczba do pilnowania i reguła jej pilnowania.
    - 6.2 a, przyrząd kupuje tylko gałęzie otwierające czynność — Pustkowie mierzy się bez „Czystego płomienia” (z Otulem 1 na 500, z drewnem 0), a gracz, który tę gałąź kupi, ma mapę dużo łatwiejszą (próba z gałęzią: 94,6 %).
  - Source: Mariusz, 2026-12-05: „wydaje mi się, że jeśli to ma mieć sens to jednak 6.1c - tylko kurcze nie wiem jak bardzo to nam skomplikuje życie i ostatecznie jaki będzie z tego zysk / wydaje mi się, że mimo wszystko warto spróbować c, bo ono samo nam pokaże gdzie coś daje zbyt mocną przewagę, gdzie za małą i pozwoli balansować lepiej, chociaż pewnie dużo drożej / 6.2b”. Koszt c pokazany przy pytaniu: największa zmiana przyrządu; wprawa z kilkunastu map kupuje prawie wszystko, więc „da się rozwiązać” przestaje mówić o graczu, który idzie prosto; koszt cofnięcia średni. Słaby punkt 6.2 b: to, czy gałąź jest „potrzebna”, wpisuje autor programu wzorcowego; Pustkowie trzeba przestroić (pytanie 5). Mariusz, 2026-12-05: „6.3a” — słaby punkt pokazany przy tej drodze: między dwiema mapami jednej mapy otwierającej kolejność jest przypadkowa (Matecznik przed jarem), a kolejność wierszy pilnuje też ułożenia stopni, więc nie każde przestawienie mapy jest dozwolone. 6.1 c zmienia D-438 (zdanie o tym, czym mierzy się „da się rozwiązać”), D-468 (którego *Rejected* odrzuca liczenie map otwartych poza łańcuchem jako map przed mapą) i D-477 (wybór map, z których bierze się zapas).

### Lines 159-164, Questions carried to cycle

## Questions carried to cycle

- W której grupie czynności edytora programu stoi „Wyrzuć — {rzecz}” i jak brzmi jej odmowa bez sztuki rzeczy w plecaku (D-380).
- Obrazki trzech nowych map i przedmiotu na „Plecy” — według `.claude/skills/loop2-scene-art/SKILL.md`.
- Liczby trzech ścian (zimno i patyki ściany o odzież, częstotliwość napaści niedźwiedzia ściany o Podmuch, zasoby ściany o pomysł programu) i ostateczne liczby niedźwiedzia — strojone pomiarem w granicach odpowiedzi 1 i 2.
- Czy komentarz danych Pustkowia („Pustkowie asks for Otul”, `src/browser/sim/data/maps.ts`) zostaje prawdziwy po pomiarze z 5 a; gdy nie, cykl poprawia komentarz, a nie mapę.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-438 — the paragraph of the exception of Las — matecznik goes, and so do the clause on it in the sentence of the measurement and the mentions of the exception in *Rationale* and *Verification*; „the maps before it” are the maps that stand before the map in the order of the rows of the game maps' data, whether they open it or not; the character built for a map also holds the passive branches its reference program names, bought from its practice, and wears the gear that program names, put on from the stock brought out of the maps before it, with nothing the stock lacks added | decision (change) | Settlements rows 1, 2; To do 1, 6; *Decisions in play* D-438 | Slices 11, 12, 16, 17 |
| 2. D-448 — „the maps before that one” read in the same order of the data rows; the measured sentence kept word for word, the order given by an added sentence (Choice C23) | decision (change) | Settlements row 1; *Decisions in play* D-448 | Slices 11, 17 |
| 3. D-468 — the comparison of a wall takes the stock from the same candidates as the check, the maps before the wall in the data order; the widening by the maps that a map of the chain opens, and the sentence that the check stays with the chain, go | decision (change) | Settlements row 1; *Decisions in play* D-468 | Slices 11, 14, 15 |
| 25. Settlements row 9 — the three walls in `src/browser/sim/data/maps.ts`, each with a comment saying what it asks for | data | Settlements row 9 | Slices 13, 14, 15 |
| 26. Settlements row 10 — Las — matecznik with entry cap 0 and gear let in, the bear weaker than in the old game (start 70 health, strike 12, tuned), the same bear on Pustkowie — legowisko | data | Settlements row 10 | Slices 13, 14, 16 |

Where each row's entry stands:

- Foundation entries row 1 — D-438
- Foundation entries row 2 — D-448
- Foundation entries row 3 — D-468
- Foundation entries row 25 — data, no entry
- Foundation entries row 26 — data, no entry

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6279-6297 D-438`
- `foundations/decisions.md:6298-6314 D-448`
- `foundations/decisions.md:6315-6329 D-449`
- `foundations/decisions.md:13372-13393 D-468`
- `foundations/decisions.md:13325-13339 D-427`
- `foundations/decisions.md:7251-7308 D-144`
- `foundations/decisions.md:7378-7402 D-146`
- `foundations/decisions.md:7198-7225 D-142`
- `foundations/part_map.md:128-139 balance-tools`
- `foundations/glossary.md:302-307 wall`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
