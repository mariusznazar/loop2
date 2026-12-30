# Handoff — slice 1, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element under .the-way/elements/.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-1-report.md
- Your directory for working copies: .runs/executor-1/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:38-46)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 1 — variables in the game state, and the rules filled with the values of a use

- **Goal:** A function of the game state can hold variables, a use can hold their values, and everything that reads `expandedProgram` or `plainProgram` reads the filled rules. In `src/browser/sim/types.ts`: a function has an ordered list of variables, each with a number of its own that is never handed out again, a name, its kind (a thing, or a number with the one kind of condition it belongs to) and its initial value, and the counter of those numbers; a use has the value of each variable by the variable's number. All of these are optional keys: a function that never had a variable, and its uses, keep the shape they have today. Choice 1, word for word: "A rule of a function keeps today's shape with a plain thing and a plain number in it, and a place that is a variable carries beside them a mark with the number of the variable; the thing or number under the mark is only what the rule falls back to when the mark is taken off." A mark stands only at a target that is a thing and at a number of a condition, at any depth of a joined condition; never at a place of the gear. The marks are optional keys too, and a filled rule holds none of them: it equals, data for data, the plain rule the player would write by hand. A new unit `src/browser/sim/function-variables.ts` holds the reading: the limit of ten, the places of a variable in the rules, which things fit every such place (by what the condition and the action take, and for a camp function by what the camp allows; a thing variable that no rule uses takes any thing), a rule filled with the values of a use, and for one use the list of rules a value does not fit, from the top, each with its number in the function and its reason. `expandedProgram` puts the filled rules in the place of the use, and gives the very same object as before for a program without uses. A value that does not fit a rule: only that rule is passed over in that use, with the reason „{rzecz} tu nie pasuje”, for example „patyk tu nie pasuje”, the name as the data write it. A value the game no longer has (a gone part, D-547) passes over only the rules it stands in, with „nie działa w tej wersji: {nazwa}”. Choice 2, word for word: "A place whose thing does not fit becomes in the filled rule a part that every judge passes over as it passes over a gone part, but that is worded „{rzecz} tu nie pasuje” and is never counted as an element the game no longer has." So `goneParts` and `groupHoldsGone` do not name it, and it never stands in a stored program. Choice 3, word for word: "The program written into an earning loop (`plainProgram`) leaves out a rule whose value does not fit, since no such part may stand in a stored program and the rule never acts." `camp-programs.ts` reads `isFunctionUse` from `program-functions.ts` today; it stops doing so in a way that leaves no circle of imports. `src/browser/sim/understanding.ts` stands at 776 of 800 lines, so its two reasons of a gone part only change the function they call. No check, no save and no screen knows of variables yet: Slice 2 makes the program check take them, so the tests here build functions with variables themselves. Writes Foundation entries, row 3, and no other entry. Its test of the invariant covers one function used twice with different things and numbers, the same thing in two variables of one use, a number variable, a joined condition with „i” and with „lub”, on a map, in a fight and at the camp, and a program without variables carried out as before. Also: the comments of `FunctionUse` and `ProgramFunction` in `types.ts`, the head comment and `useJudgement` of `program-functions.ts` and the comment at `src/browser/sim/program.ts:672` (a gone part comes before every other reason) say what now holds; where one rule has both a gone thing and a thing that does not fit, „nie działa w tej wersji” stands (D-310).
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/function-variables.ts` · `src/browser/sim/program-functions.ts` · `src/browser/sim/gone-parts.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/camp-programs.ts` · `tests/sim/program-functions.test.mjs` · `foundations/invariants.md` · `src/browser/sim/program.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/action-targets.ts` · `src/browser/sim/element-words.ts` · `tests/sim/function-fixture.mjs` · `.runs/task-cycles/zmienne-w-funkcjach/task.md:27-28` To do · `.runs/task-cycles/zmienne-w-funkcjach/task.md:46-47` To do, item 9 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:53-55` To do, items 14-16 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:57-66` Acceptance criteria · `.runs/task-cycles/zmienne-w-funkcjach/task.md:134-150` Context · `foundations/invariants.md:248-273` program-rule-pick, program-functions-as-rules · `foundations/invariants.md:374-406` program-closed-lists, program-world-reference · `foundations/decisions.md:10013-10039` D-126 · `foundations/decisions.md:10187-10231` D-547, D-992 · `foundations/decisions.md:10548-10575` D-1140, D-1141 · `foundations/decisions.md:12450-12490` D-310 · `foundations/glossary.md:59-76` program rule, function · Foundation entries, rows 1, 2, 3, 5, 10 and 13
- **Model:** strongest — the shape every later slice stands on, and the one place where the course of the game could change
- **Risk:** none
- **Checks:** first the failing case of one function used twice with other things in `tests/sim/program-functions.test.mjs`; then `npm run build`, `node --test --test-concurrency=2 tests/sim/program-functions.test.mjs tests/sim/program-functions-reading.test.mjs tests/sim/function-acts.test.mjs tests/sim/function-copy.test.mjs tests/sim/function-fed.test.mjs tests/sim/camp-programs.test.mjs tests/sim/loop.test.mjs tests/sim/import-cycles.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja może mieć najwyżej dziesięć zmiennych, każda z nazwą; zmienna jest rzeczą albo liczbą, nigdy czarem, czynnością, warunkiem ani miejscem wyposażenia. — D-1200, D-1140
- Settlements to record, row 2 — Użycie funkcji działa tak, jakby w jego miejscu stały reguły funkcji z wartościami tego użycia. — D-1141
- Settlements to record, row 3 — Program z funkcją o zmiennych i ten sam program rozwinięty na reguły z wpisanymi wartościami dają przy tym samym ziarnie identyczny przebieg. — invariant program-functions-as-rules
- Settlements to record, row 5 — Gdy wpisana rzecz nie pasuje do reguły funkcji, w tym użyciu pomijana jest tylko ta reguła, z powodem „{rzecz} tu nie pasuje”, a zdanie przy użyciach funkcji je wskazuje. — D-1202, D-126
- Settlements to record, row 10 — Zmienna z liczbą należy do jednego rodzaju warunku i ma jego jednostkę i zakres. — D-1205
- Settlements to record, row 13 — Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”, a pomijane są tylko reguły funkcji, w których ona stoi. — D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — what a variable of a function is: at most ten, named, a thing or a number, and what is none — D-1200, D-1140
- Foundation entries, row 2 — a use acts as the function's rules with the values of that use — D-1141
- Foundation entries, row 3 — (written in Slice 1) same course for a program with filled functions and its unfolded twin — invariant program-functions-as-rules
- Foundation entries, row 5 — a thing that does not fit passes over only that rule, with its reason, and the sentence of the uses names it — D-1202, D-126
- Foundation entries, row 10 — a number belongs to one kind of condition — D-1205
- Foundation entries, row 13 — a thing the game no longer has as a value — D-547

## Foundation entries it names, at their current ranges (read each whole)

- D-126 — foundations/decisions.md:10017-10044
- D-310 — foundations/decisions.md:12663-12702
- D-547 — foundations/decisions.md:10193-10217
- D-992 — foundations/decisions.md:10220-10241
- D-1140 — foundations/decisions.md:10566-10579
- D-1141 — foundations/decisions.md:10581-10596
- D-1200 — foundations/decisions.md:10744-10760
- D-1202 — foundations/decisions.md:10780-10794
- D-1205 — foundations/decisions.md:10833-10847
- invariant program-rule-pick — foundations/invariants.md:248-262
- invariant program-functions-as-rules — foundations/invariants.md:264-272
- invariant program-closed-lists — foundations/invariants.md:374-383
- invariant program-world-reference — foundations/invariants.md:396-405
- glossary program rule — foundations/glossary.md:59-63
- glossary function — foundations/glossary.md:71-75
- glossary variable — foundations/glossary.md:77-81
- glossary rule group — foundations/glossary.md:65-69

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:27-28

1. Funkcja może mieć najwyżej dziesięć zmiennych. Zmienna ma nazwę i jest rzeczą albo liczbą. Rzecz stoi tam, gdzie warunek albo czynność wymienia rzecz, a liczba tam, gdzie warunek ma liczbę. Ognisko, piec i wędrowcy, wymienieni w nazwach czynności takich jak „Zapal — ognisko”, rzeczami nie są. Czar, cała czynność, warunek i miejsce wyposażenia zmienną nie są. Funkcja bez zmiennych działa jak dziś.
2. Reguła, która używa funkcji, podaje wartość każdej jej zmiennej. Postać działa tak, jakby w miejscu użycia stały reguły funkcji z wpisanymi wartościami. Każde użycie ma swoje wartości, także w tym samym programie. W jednym użyciu ta sama rzecz może stać w dwóch zmiennych.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:46-47

9. W edycji reguły funkcji zamiast rzeczy można wskazać zmienną, która jest rzeczą, a zamiast wpisania liczby zmienną, która jest liczbą z tego samego rodzaju warunku; stoją przed rzeczami do wyboru. Tak samo można wrócić do zwykłej rzeczy albo liczby. Gdy funkcja jest rozwinięta w programie, przy nazwie na tej liście wyboru stoi wartość z tego użycia.
   - Gdy po zmianie funkcji rzecz wpisana w którymś użyciu nie pasuje do reguły, gra pomija w tym użyciu tylko tę regułę i podaje powód „{rzecz} tu nie pasuje”, na przykład „patyk tu nie pasuje”. Powód stoi przy tej regule po rozwinięciu i na zwiniętym wierszu użycia, na ekranie Programy i w przejściu. Na zwiniętym wierszu stoi zawsze, także gdy inna reguła funkcji działa; gdy takich reguł jest kilka, stoi powód pierwszej od góry. Wartość zostaje, aż gracz ją zmieni.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:53-55

14. „Teraz”, „Potem”, kronika, powody, ocena programu, karta wysłania i pętla czytają reguły z wpisanymi wartościami. „Rozwiń na reguły” wpisuje wartości tego użycia do nowych reguł; jest nieaktywne, ze zdaniem dlaczego, także wtedy, gdy któraś wartość nie działa w tej wersji gry albo nie pasuje do reguły.
15. Zapis gry przechowuje zmienne i wartości, a numer wersji zapisu rośnie. Funkcje i użycia ze starszego zapisu wchodzą bez zmian. Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”; pomijane są tylko reguły funkcji, w których ona stoi, a gracz wybiera inną.
16. Funkcja obozowa ma zmienne na tych samych zasadach, tylko z rzeczami i liczbami dozwolonymi w programie obozowym.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:57-66

### Acceptance criteria

- Przykład Mariusza, także jako test: jedna funkcja „Przerób” (Idź, Wyczuj, Zbierz surowiec, Wytwórz wyrób) użyta w jednym programie raz dla jagód i suszonych jagód, a raz dla patyków i szczap daje przy tym samym ziarnie ten sam przebieg i wynik, co program z dwiema osobnymi grupami tych reguł.
- Funkcja „Zdobądź [rzecz]” działa dwa razy w jednym programie, na mapie z patykami i włóknem: „Zapas patyków poniżej 6 → Zdobądź — Patyk”, „Zapas włókien poniżej 2 → Zdobądź — Włókno”, „Zawsze → Wytwórz — Latarenka”. Postać, która zna latarenkę i ma na nią energię, robi ją z zebranych rzeczy.
- Funkcja „Znajdź miejsce” z trzema rzeczami w jednym połączonym warunku „Tu leży” działa z łącznikiem „i” oraz „lub”, a jej użycie z tą samą rzeczą w dwóch zmiennych zachowuje się jak warunek o dwóch rzeczach.
- W oknie 360 × 740 każde podkreślone miejsce, pole nazwy i „Cofnij wybór” bierze dotyk na polu co najmniej 48 × 48 px, także gdy w jednej regule stoją dwa takie miejsca obok siebie.
- Program z funkcjami o zmiennych i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg, na mapie, w walce i w obozie.
- Program działa tak samo przed dodaniem zmiennej do jego funkcji i po nim, a passa, liczniki i zapamiętana ocena zostają.
- Funkcja „Ubierz” z dziewięcioma zmiennymi, po jednej regule „Załóż” na każde z 6 miejsc wyposażenia i 3 kieszenie, da się utworzyć, wypełnić i użyć; na telefonie wiersz jej użycia nie rozpycha ekranu, a zapis gry z takimi funkcjami mieści się w swoim limicie.
- Programy bez zmiennych dają te same wyniki co przed zmianą, więc zadanie nie wymaga pomiaru map.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:134-150

- Wspólny opis obu zadań o funkcjach: prywatna notatka autora. To zadanie robi z sekcji „Jak to działa” punkty 3 i 4 w części o zmiennych oraz punkt 8 w części „z wypełnionymi miejscami”. Funkcje bez zmiennych są w `main`: https://github.com/mariusznazar/loop2/pull/308.
- Nazwa w grze to „zmienna”. Mariusz, 2026-12-30: „wybrane puste miejsca chyba nie jest zbyt zrozumiałe / wybrane zmienne chyba bym zrobił po prostu”. Na ekranie wyboru stoi więc „Wybrane zmienne: 2 z 10”. Makiety, nazwy plików i identyfikator zadania mają jeszcze dawne „puste miejsca”; w tekstach gry, decyzjach i słowniku ma stać „zmienna”.
- Limit dziesięciu zamiast trzech wybrał Mariusz 2026-12-30, bo myśli o „funkcji do ubierania postaci, gdzie miejsca na wyposarzenie postaci jest więcej niż 3”. Skracanie wiersza do trzech wartości zaproponował doradca dnia w tym samym pytaniu. Makiety pokazują jeszcze limit trzech.
- Zasady zmiennych Mariusz zaakceptował 2026-12-30 słowami „na początek chyba będzie ok, a jak będę miał więcej doświadczeń to zobaczymy co dalej”.
- Po użyciu funkcji bez zmiennych napisał 2026-12-30: „chyba nie rozumiem co w tym momencie ona robi poza byciem wygodniejszą grupą, którą można reużyć. Gdzie jest możliwość wymiany jagód i suszonych jagód na patyki i szczapy? to jest ten następny krok? no to trzeba go zrobić”.
- Oba użycia z kryteriów akceptacji, „Zdobądź” przy latarence i „Znajdź miejsce”, podał Mariusz 2026-12-30 przez doradcę dnia. Latarenka wymaga dziś 6 patyków, 2 włókien i 40 energii natury.
- „Znajdź miejsce” w kształcie, który szuka kafelka ze wszystkimi trzema rzeczami: „Tu leży A mniej niż 1 lub Tu leży B mniej niż 1 lub Tu leży C mniej niż 1 → Wędruj”. Z „i” ta sama reguła staje już na kafelku z jedną z nich; „i” pasuje do warunku „Tu leży co najmniej 1” przy czynności, którą postać ma tam zrobić.
- Sprawdzone i odrzucone: czar, cała czynność albo warunek jako zmienna, bo funkcja składałaby się z samych dziur.
- Cały dokument przyjął z góry doradca dnia za Mariusza, 2026-12-30, „w granicach dotychczasowych odpowiedzi”; to nie jest przyjęcie Mariusza. On sam odpowiedział na M1–M3.
- Numery nowych decyzji w `foundations/decisions.md`: od D-1200 do D-1219.
- Makiety, zrobione na ekranach gry z `main` b287155ad, leżą poza gitem w `.runs/refine/puste-miejsca/`: `m1a-wiersz.png`, `m1a-telefon.png`, `m1b-wiersz.png`, `m2a-tworzenie.png`, `m2b-poprawiona.png`, `m2b-poprawiona-telefon.png`, pierwsza wersja `m2b-tworzenie.png` (bez podpisu pola i bez cofania), `m3a-w-funkcji.png`, `m3b-w-funkcji.png`, `m4-wypelnianie.png`. Nie pokazują przycisku „+ zmienna”.
- Równolegle powstaje inne zadanie autora (powrót z edycji reguły) (decyzje od D-1220 do D-1229), które zmienia te same pliki ekranu: `src/browser/view/open-rule.ts` i `src/browser/view/rule-editing.tsx`. Zadanie, które wchodzi drugie, dołącza najpierw `main`; krok wyboru zmiennych też jest edycją, z której lista wraca.
- inne zadanie autora (podpowiedzi samouczka) ma podpowiedź „wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtym programie”. Po tym zadaniu między tymi krokami stoi wybór zmiennych; sprawdź, czy tekst dalej prowadzi dobrze.
- inne zadanie autora (walka z zapowiedzią) też zmienia czynności i zapis gry; numer wersji zapisu weź z `main` przy starcie. Na b287155ad jest to 44, więc ta zmiana daje 45, o ile inne zadanie nie podniesie go wcześniej.
- Wejście do kodu: `src/browser/sim/types.ts` (typ `FunctionUse`, przygotowany na wartości), `src/browser/sim/program-functions.ts` (funkcja `expandedProgram` wstawia reguły funkcji w miejsce użycia), `src/browser/sim/function-acts.ts` (tworzenie, rozwijanie i zmiana funkcji), `src/browser/sim/program-check.ts` (co wolno zapisać), `src/browser/sim/action-targets.ts` (jakie rzeczy bierze czynność), `src/browser/view/function-rows.tsx`, `src/browser/view/function-editing.tsx` i `src/browser/view/thing-pick.tsx`.
- Dzisiejszy kod porównuje zapis funkcji, nie jej działanie, więc punkt 11 wymaga zmiany w `reconcileWritten` i `withCopyReplaced` (`src/browser/sim/programs.ts`) oraz w `editFunction` (`src/browser/sim/function-acts.ts`). Zapis z przejścia przenosi dziś do funkcji same reguły (`savedIntoProgram` w `src/browser/sim/function-copy.ts`), a ma przenosić też dodane zmienne.
- Rzeczy, które leżą na mapie, i rzeczy z plecaka mają w kodzie te same identyfikatory, więc jedna zmienna może stać i w „Zbierz”, i w „Zapas”.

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


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.

