# Handoff — executor of Slice 15 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 0d08b3ae8fe082c9409af08b0731d792cad88773. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-15/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-15-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 14 (report `.runs/task-cycles/sciany-drabiny/reports/executor-14-report.md`, which you may read) added five reference programs; on seeds 1-500 they make Las, Las — głębiej, Las — głębiej II-IV and Pustkowie read 100 % against 100 %, not harder than their openers. That is Slice 17's to settle, not yours; report what your programs do to the maps before Zbocze, and do not weaken a program only to keep an earlier map's old figure. Zbocze — grań read not harder (98.8 % against Zbocze's 0.2 %) before your slice. A full ladder on seeds 1-500 took 6 min 40 s on 19 threads.
- A gear item the maps before do not give costs 100 stock runs for each candidate and program.
- Run long measurements in the background where a run may pass 10 minutes, keep their outputs in your working directory, put the tables into your report word for word, state the time of each run longer than 15 minutes, and stop a run unfinished after 30 minutes. Tune on seeds 1-100, report on 1-500 (Choice C19).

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

### Slice 15 — Zbocze with the item of „Plecy” and „Wyrzuć”, and Zbocze — grań

- **Goal:** The raise of „nosidło ze skóry” is tuned by the measurement of Zbocze (Settlements row 8; question 3.3 a: +5 a starting point), and Zbocze — grań passes the check of D-438 and D-448 against Zbocze (To do 4; question 1.1 a): its best program solves at least one of the seeds 1 to 500 and a smaller share than Zbocze's best does with Zbocze's character, and it does not refuse entry or solving without clothing. The reference programs stand in `tests/sim/reference-programs.mjs` with their needs in `REFERENCE_PROGRAM_NEEDS`: for Zbocze a program that wears „nosidło ze skóry” and throws loot out with „Wyrzuć — {rzecz}” to make room for the stones (question 3); for Zbocze — grań a program that wears clothing (fibre cap, tunic and leggings, or the leather tunic) and the best without clothing, a program with „Otul” among the programs of the row without the thing, not named as holding it (To do 4). The numbers: `carries.pieces` of `hideCarrier` in `src/browser/sim/data/items.ts`, the frost and the sticks of Zbocze — grań in `src/browser/sim/data/maps.ts`; `tests/invariants/test_map_run_tiles.py` follows a stock it changes. Zbocze's own numbers change only where a check requires it (question 10.1 a): each such number is reported as the map, the number before and after and the check that required it. Tune with seeds 1-100 and report on 1-500 (Choice C19). Then the comparison of Zbocze — grań with clothing and without it (D-468), measured and reported, never tuned to (D-449). The report holds, for the request: Zbocze's measurement with the raise tried and chosen, the wall's check and comparison as in Slice 14, every number of the data row, each changed number of Zbocze, and each command. The cards of Zbocze — grań and of the crafting of „nosidło ze skóry” show the tuned numbers, so this slice walks through them.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/invariants/test_map_run_tiles.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:29-31` To do · `.runs/task-cycles/sciany-drabiny/task.md:34-34` To do · `.runs/task-cycles/sciany-drabiny/task.md:40-51` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:63-94` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:140-144` Questions to settle · Foundation entries, rows 1, 2, 3, 24 and 25 · `foundations/decisions.md:6279-6297` D-438 · `foundations/decisions.md:6298-6314` D-448 · `foundations/decisions.md:6315-6329` D-449 · `foundations/decisions.md:13365-13390` D-468 · `foundations/decisions.md:14005-14049` D-478 · `foundations/decisions.md:6489-6518` D-58 · `foundations/part_map.md:128-139` balance-tools
- **Model:** same — tuning a map and an item together by long measurements, and programs that use the new action
- **Risk:** none
- **Checks:** the progression of Zbocze and Zbocze — grań and the comparison of the wall on seeds 1-500, as the report gives them · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/traits.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przyrząd buduje mierzoną postać mapy ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry, nie tylko z map, które ją otwierają. — entry: D-438, D-448, D-468, D-477
- row 2 — Program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy; tą samą drogą wymienia wyposażenie, które nosi, a przyrząd zakłada je z zapasu z map przed mierzoną. — entry: D-438, D-477
- row 8 — Przedmiot na „Plecy” podnosi pojemność o 5 sztuk i powstaje z 2 skór wilka i 1 sznura w 20 minut; 5 to punkt startowy strojony pomiarem Zbocza. — entry: data: `src/browser/sim/data/items.ts`, no entry
- row 9 — Trzy ściany zadania: o odzież (otwiera Zbocze), o Podmuch z niedźwiedziem (otwiera Pustkowie), o pomysł „idź dalej” na mapie bez odnawiania zasobów (otwiera Las — głębiej IV). — entry: data: `src/browser/sim/data/maps.ts`, no entry


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 29-31, To do

2. Nowe miejsce wyposażenia „Plecy” (dziewiąte, zmienia D-456) i przedmiot z katalogu, który się na nie zakłada (3.2 a, 9.2 b): nazwa robocza „nosidło ze skóry”, nie „plecak” ani nazwa ze słowem „plecak”; podnosi wysokość plecaka o 5 sztuk (punkt startowy, cykl stroi go pomiarem Zbocza) — zmienia D-64 (9.3 a); przepis: 2 skóry wilka i 1 sznur, 20 minut gry, czynność „Wytwórz” (3.3 a); nie zużywa się, a premia jest stała, bez losowania (3.4 a); zakłada się go czynnością „Załóż”, stoi na ekranie Postać i w zapisie gry, wchodzi na mapę i z niej wychodzi jak reszta wyposażenia (D-187). Gracz poznaje go jak kaftan ze skóry, przy pierwszej pobitej napaści wilka.
3. Nowa czynność „Wyrzuć — {rzecz}” (3.5 a): wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia — przy rzeczy trzymanej sztuka po sztuce tę, która pierwsza trafiła do plecaka (D-474), trwa 1 minutę gry, poza walką; sztuka przepada — nie zostaje na polu i nie trafia do skrzyni; czynności bez sztuki rzeczy w plecaku program nie wykonuje i przechodzi do następnej reguły. Gracz poznaje ją przy pierwszym pełnym plecaku — nowe zdarzenie odkrycia z testem (9.4 a).
4. Trzy ściany, każda nowym wierszem danych map, na miejscu, które daje D-466 (1, 9.1): ściana o odzież, którą otwiera Zbocze, region Zbocze (1.1 a); ściana o Podmuch z niedźwiedziem, rozwiązywana samym czasem bez utraty zdrowia od zimna i głodu, bez pobitych napaści w warunku, którą otwiera Pustkowie, region Pustkowie — niedźwiedź ten sam co na Mateczniku, ścianę stroi się częstszymi napaściami (1.2 a, 2.2 a); ściana o pomysł „idź dalej”, z zasobami pól bez odnawiania, którą otwiera Las — głębiej IV, region Las (1.3 a). Każda przechodzi przed wejściem do gry sprawdzenie przyrządem: da się ją rozwiązać tym, co dały mapy przed nią (D-438), jest trudniejsza od mapy, która ją otwiera, i nie odmawia wejścia ani rozwiązania z braku rzeczy, o którą pyta (D-448); porównanie z tą rzeczą i bez niej (D-468) dla każdej idzie do opisu prośby o scalenie i nic się pod nie nie stroi (D-449); program z Otulem na ścianie o odzież stoi w linii bez rzeczy. Programy wzorcowe w pliku programów wzorcowych (D-427). Nazwy map nadaje cykl (8 b).

### Lines 34-34, To do

7. Martwej strefy i Pustkowia zadanie nie zmienia (4 a, 5 a): pomiar Martwej strefy programem z tłukiem i bez niego oraz Pustkowia programem z Otulem (z gałęziami Otula) i programem z wniesionym drewnem (z „Czystym płomieniem”) — wyniki w opisie prośby o scalenie, bez strojenia pod porównanie. Gdy mapa, która już stoi w grze, nie przejdzie sprawdzenia (D-438, D-448), cykl zmienia jej liczby tylko na tyle, ile sprawdzenie wymaga, a każda zmieniona liczba idzie w opisie prośby osobną pozycją: mapa, liczba przed i po, które sprawdzenie jej wymagało (10.1 a).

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

### Lines 63-94, Questions to settle

- 3. Czy kamień, a z nim tłuk, ma być dla gracza łatwiej osiągalny — jak stroić Zbocze? (plan, *Open questions*, pytanie o kamień i tłuk)
  - Answer: c, z dodatkiem Mariusza — miejsce w plecaku na Zboczu zwalnia nowa czynność „Wyrzuć — {rzecz}”, którą program może pozbyć się łupu, oraz nowy przedmiot „plecak”, który zwiększa pojemność postaci. Ta praca wchodzi do tego zadania (3.1 b); wiersz 14 planu objął ją zmianą planu z 2026-12-05 (cel i kolumna In scope: 4, 6, 9, 10, 23).
    - 3.1 b — czynność „Wyrzuć” i plecak robi to zadanie, razem ze ścianami.
  - Not chosen (3.1):
    - 3.1 a, nowe zadanie w planie przed zadaniem 14 — zmiana planu i zadanie 14 czeka na jeszcze jeden cykl.
    - 3.1 c, nowe zadanie w planie po zadaniu 14 — ściany, które pytają o tłuk, trzeba by stroić drugi raz po plecaku.
  - Not chosen:
    - a, nic teraz, cykl stroi Zbocze tylko wtedy, gdy nie przejdzie sprawdzenia — Zbocze zostaje mapą rozwiązywaną w pojedynczych przejściach na setki, a kamień jest potrzebny do tłuka i toporka.
    - b, 5–8 kamieni w warunku zamiast 10 — jedna liczba w danych; przejście Zbocza daje mniej kamieni.
  - Source: Mariusz, 2026-12-05, na pytanie oceny, czy grał Zbocze ręcznie: „nie grałem jeszcze”; na pytanie 3 (a/b/c, rekomendacja b): „podoba mi się pomysł z c i możemy dodac może przedmiot plecak, który pozwoli zwiększyć dodatkowo pojemnośc postaci”. Pomiar, na którym stało pytanie: PR 195, Zbocze — najlepszy program 1 z 500, zgony z zimna 243, głodu 156, walki 87; bez łupu z wilka 23 z 500; plecak postaci mieści 15 sztuk (`src/browser/sim/data/traits.ts`, `carryingCapacity: 15`), warunek Zbocza 10 kamieni. Słaby punkt pokazany przy pytaniu: to, że przyczyną jest miejsce w plecaku, to przypuszczenie z pomiaru bez łupu, nie pomiar bezpośredni. Mariusz, 2026-12-05, na pytanie 3.1 (a/b/c, rekomendacja a): „b”; słaby punkt b pokazany przy pytaniu: zadanie obejmuje przeróbkę przyrządu, trzy ściany, Matecznik, trzy mapy do przestrojenia, nową czynność i nowy przedmiot z ekranami — dużo na jedną prośbę o scalenie, a plan i tak trzeba zmienić.
  - Przedmiot, który zwiększa pojemność, nie nazywa się „plecak” (pytanie 9.2); w odpowiedziach 3–3.5 „plecak” jako przedmiot znaczy ten przedmiot, roboczo „nosidło ze skóry”.
  - 3.2 Gdzie postać nosi plecak?
    - Answer: a — plecak jest przedmiotem z katalogu, który zakłada się na nowe miejsce wyposażenia „Plecy” (dziewiąte miejsce, zmienia D-456); powstaje czynnością „Wytwórz”, zakłada się go czynnością „Załóż”, a na Las — matecznik wchodzi z postacią razem z resztą wyposażenia (2.1 a).
    - Not chosen: b, nie przedmiot, tylko jednorazowe wytworzenie, które na stałe podnosi pojemność postaci — nowy rodzaj rzeczy w grze, wytwarzanie zmieniające cechę postaci.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „1 a — Mariusz mówił o przedmiocie, a miejsce „Plecy” przyjmie kolejne plecaki jako nowe wpisy w danych, bez nowej mechaniki (docelowy kształt gry)”. Słaby punkt pokazany przy pytaniu: więcej pracy na ekranie Postać na telefonie.
  - 3.3 O ile plecak zwiększa pojemność i z czego powstaje?
    - Answer: a — plecak podnosi pojemność plecaka postaci o 5 sztuk (z 15 do 20); przepis: 2 skóry wilka i 1 sznur, 20 minut. +5 to punkt startowy: cykl stroi tę liczbę pomiarem Zbocza w zwykłym strojeniu ściany.
    - Not chosen:
      - b, +10 z tego samego przepisu — Zbocze i każda mapa z łupem wyraźnie łatwiejsze.
      - c, +5 z samego włókna (6 włókna i 1 sznur) — plecak dostępny od Lasu, wszystkie mapy od Lasu trochę łatwiejsze.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „2 a — +5 to punkt startowy, nie ustalenie liczby: cykl stroi ją pomiarem Zbocza w ramach zwykłego strojenia ściany; skóra jako koszt daje wybór między kaftanem, tarczą i plecakiem, czyli głębię”. Słaby punkt pokazany przy pytaniu: +5 to liczba zgadnięta.
  - 3.4 Czy plecak się zużywa?
    - Answer: a — plecak się nie zużywa, a jego premia do pojemności jest stała, bez losowania przy wytworzeniu.
    - Not chosen: b, zużycie z czasem jak odzież i premia losowana — nowa reguła na rozpad plecaka z nadmiarem w środku.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „3 a — najtaniej i bez nowej reguły rozpadu z nadmiarem w środku; zużycie da się dołożyć później, gdy gra dostanie więcej plecaków”. Słaby punkt pokazany przy pytaniu: jedyna część wyposażenia, która się nie zużywa, więc drugiego plecaka nikt nie robi.
  - 3.5 Jak działa „Wyrzuć — {rzecz}”?
    - Answer: a — czynność „Wyrzuć — {rzecz}” wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia, i trwa 1 minutę gry; sztuka przepada — nie zostaje na polu i nie trafia do skrzyni. Program pozbywa się kilku sztuk, powtarzając regułę; nowego warunku „plecak pełny” zadanie nie dodaje (wystarcza np. „Zawsze → Wyrzuć — skóra wilka”, pomijana, gdy nie ma czego wyrzucić).
    - Not chosen:
      - b, wszystkie sztuki danej rzeczy naraz.
      - c, sztuka zostaje na polu i można ją znów zebrać — nowy mechanizm stanu pola i zapisu gry.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „4 a — program i tak powtarza regułę, więc pojedyncza sztuka wystarcza, a 1 minuta ma koszt widoczny w grze”. Słaby punkt pokazany przy pytaniu: wyrzucenie dużo łupu kosztuje kilka minut.
  - Doradca dnia odpowiada w imieniu Mariusza od pytań 3.2–3.5 — Mariusz, 2026-12-05, w sesji doprecyzowania: „potwierdzam, chciałbym, żeby dalszy ciąg poprowadził doradca dnia dla mnie”.

### Lines 140-144, Questions to settle

- 10. Sprawy z przeglądu dokumentu (lista decyzji wykonawcy: `.runs/decisions-list/sciany_drabiny_loop2.md` repozytorium loop2).
  - 10.1 Co robi cykl, gdy po przeróbce przyrządu mapa, która już stoi w grze, nie przejdzie sprawdzenia (D-438, D-448)?
    - Answer: a — cykl zmienia liczby takiej mapy tylko na tyle, ile wymaga sprawdzenie; każda zmieniona liczba mapy, która już stoi w grze, idzie w opisie prośby o scalenie osobną pozycją: mapa, liczba przed i po, które sprawdzenie jej wymagało. Odpowiedzi 4 a i 5 a znaczą „nie stroimy pod porównanie”, nie „nigdy nie ruszamy mapy”.
    - Not chosen: b, cykl zatrzymuje się i oddaje prośbę jako zablokowaną, a Mariusz decyduje o każdej takiej mapie — dodatkowa runda przed scaleniem.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „10.1 a — z dopiskiem: każda zmieniona liczba mapy, która już stoi w grze, idzie w opisie prośby osobną pozycją (mapa, liczba przed i po, które sprawdzenie jej wymagało), żeby była widoczna przy scaleniu; odpowiedzi 4 a i 5 a czytaj jako „nie stroimy pod porównanie””. Słaby punkt pokazany przy pytaniu: Pustkowie albo Martwa strefa mogą się zmienić, choć wybrano „bez zmian”.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-438 — the paragraph of the exception of Las — matecznik goes, and so do the clause on it in the sentence of the measurement and the mentions of the exception in *Rationale* and *Verification*; „the maps before it” are the maps that stand before the map in the order of the rows of the game maps' data, whether they open it or not; the character built for a map also holds the passive branches its reference program names, bought from its practice, and wears the gear that program names, put on from the stock brought out of the maps before it, with nothing the stock lacks added | decision (change) | Settlements rows 1, 2; To do 1, 6; *Decisions in play* D-438 | Slices 11, 12, 16, 17 |
| 2. D-448 — „the maps before that one” read in the same order of the data rows; the measured sentence kept word for word, the order given by an added sentence (Choice C23) | decision (change) | Settlements row 1; *Decisions in play* D-448 | Slices 11, 17 |
| 3. D-468 — the comparison of a wall takes the stock from the same candidates as the check, the maps before the wall in the data order; the widening by the maps that a map of the chain opens, and the sentence that the check stays with the chain, go | decision (change) | Settlements row 1; *Decisions in play* D-468 | Slices 11, 14, 15 |
| 24. Settlements row 8 — the item of „Plecy” in `src/browser/sim/data/items.ts`, +5 a starting point | data | Settlements row 8 | Slices 6, 15 |
| 25. Settlements row 9 — the three walls in `src/browser/sim/data/maps.ts`, each with a comment saying what it asks for | data | Settlements row 9 | Slices 13, 14, 15 |

Where each row's entry stands:

- Foundation entries row 1 — D-438
- Foundation entries row 2 — D-448
- Foundation entries row 3 — D-468
- Foundation entries row 24 — data, no entry
- Foundation entries row 25 — data, no entry

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6279-6297 D-438`
- `foundations/decisions.md:6298-6314 D-448`
- `foundations/decisions.md:6315-6329 D-449`
- `foundations/decisions.md:13372-13393 D-468`
- `foundations/decisions.md:14003-14047 D-478`
- `foundations/decisions.md:6489-6518 D-58`
- `foundations/part_map.md:128-139 balance-tools`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
