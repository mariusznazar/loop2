# Handoff — slice 6, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-6-report.md
- Your directory for working copies: .runs/executor-6/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:88-96)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 6 — acts on variables, and what a change resets

- **Goal:** The simulation gives everything the screens will ask. (Slices 1-5 brought variables, marks and values, `expandedProgram` with filled rules, the program check and version 45 of the save.) In a new unit `src/browser/sim/variable-edits.ts`, pure, on the content of a function and on the rules of a group alike: the places a player may choose; the choice of one place and its taking back; the name the game suggests; whether a name may stand; the renaming; the deletion, refused with its reason while a rule uses the variable; the exchange of a plain thing or number of a rule for a variable and back, and whether a variable may stand there; the initial values of a new use, and a use brought to the variables its function has. A chosen thing becomes the variable everywhere it stands plainly in the rules; choice 5, word for word: "A chosen number becomes the variable wherever it stands plainly in a condition of the same kind, about the same thing and with the same value; two conditions whose thing is a variable are about the same thing when it is the same variable." A thing or number that is already a variable is no place to choose, and a plain one is, also where it equals the value of a variable, and makes a variable of its own. The eleventh is refused. Suggested names: „rzecz” or „liczba”, with the first free „(n)” where taken. A new use, and one whose variable is new, gets the initial value; where that thing does not fit the rules or is gone, the first fitting thing the player has discovered, and where none fits, the initial value stays. Choice 4, word for word: "A value of a use stays at a change of the function where the function has a variable of the same number, kind, condition kind and initial value; every other variable gets its initial value." So each use has exactly the variables of its function after every act. „Zrób z tego funkcję” takes the content with the chosen variables, or none, as today. „Rozwiń na reguły” writes the values of that use as plain things and numbers and is refused, with a reason of its own for each, where a value is gone from the game or does not fit a rule. A save from the map run carries the variables into the list; other programs' uses follow as above; „Zapisz jako nowy program” makes a new function with the same variables; „Porzuć zmiany” removes a variable added in the map run, which is an unsaved change. What counts as a change is judged on filled rules, for each program on its own and the counts for each use on its own: where the filled rules of a program stay the same — a variable added, named or deleted, an exchange that leaves the same thing — the streak, the beaten attacks, the counts of made and extracted pieces, the fed time, the counts „Wykonano”, the content revision and the remembered judgings stay; a changed value of a use does what a change of that rule does: it resets the progress of the map run and the counts of that use alone, and saved it raises the content revision, so the remembered judgings go. The programs a save „zmieni też” are those whose filled rules it changes. For the sentence of the uses: for a function and a list of programs, the uses in which a rule will not work, each with the program, the place of the use, the number of the rule in the function and the reason; only things that do not fit, never the map or the character. The acceptance cases of the simulation stand as tests in `tests/sim/function-variables-play.test.mjs`: „Przerób” used for berries and dried berries and for sticks and splints against two groups, at the same seed; „Zdobądź” twice before „Wytwórz — Latarenka”, the lantern made by a character that knows it and has the energy; „Znajdź miejsce” with three things under „i” and under „lub”, one thing in two variables included; „Ubierz” with nine variables made, filled, used, and the save of a game with such functions within 64 KiB; the streak, the counts and the judging kept when a variable is added. The table of files of `guidelines/coding-simulation-module.md` gets the line of `variable-edits.ts`. Also: the comments at `UnfoldRefusal` and `editFunction` of `function-acts.ts` and at `withProgramContent` of `programs.ts` say what now holds (D-1143, D-442). `unfoldRefusal` of `function-acts.ts` reads the unfilled rules today, so it has to judge the filled ones, else the program check would turn a misfit part into a gone one. Slice 2 left: every act that creates a use of a function with variables fills `values`; every content passed to an edit carries `variables` and `nextVariableId`; `edition` of `function-acts.ts` spreads over the old function and its `sameData(before.rules, …)` does not see a change of variables alone; `groupHoldsGone` does not look at gone values of uses, so the copy of D-987 stays on for a rule the check refuses to double. A name with white space around it is refused by the check, so the acts trim what the player types. Slice 5 read in the code, not reproduced: `savedIntoProgram` and „Zapisz jako nowy program” in `function-copy.ts` compare functions by `rules` alone and leave the values of uses alone, so a saved copy can hold values that no longer match the function on the list, which the load would refuse; `withUsesOf` of `carried-programs.ts` shows how the reader brings such uses to the list.
- **Change:** `src/browser/sim/variable-edits.ts` · `src/browser/sim/function-acts.ts` · `src/browser/sim/function-copy.ts` · `src/browser/sim/programs.ts` · `tests/sim/variable-edits.test.mjs` · `tests/sim/function-acts.test.mjs` · `tests/sim/function-copy.test.mjs` · `tests/sim/function-variables-play.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts:40-190` Condition, Action, GonePart · `src/browser/sim/types.ts:190-310` FunctionUse, ProgramFunction, ProgramCopy · src/browser/sim/function-variables.ts (made by an earlier slice) · `src/browser/sim/program-functions.ts` · `src/browser/sim/program-check.ts:795-889` checkFunctionContent, checkProgramBy · `src/browser/sim/game.ts:318-360` the edit of the copy · `src/browser/sim/judging-record.ts:90-105` the fingerprint of a judging · `tests/sim/function-fixture.mjs` · `tests/sim/understanding-fixture.mjs` · `.runs/task-cycles/zmienne-w-funkcjach/task.md:27-37` To do, items 1-4 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:43-55` To do, items 6-16 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:57-66` Acceptance criteria · `.runs/task-cycles/zmienne-w-funkcjach/task.md:139-140` Context · `.runs/task-cycles/zmienne-w-funkcjach/task.md:149-150` Context · `foundations/invariants.md:888-917` streak-program-change, saved-program-edit, copy-save · `foundations/decisions.md:6466-6499` D-131 · `foundations/decisions.md:9963-10012` D-93 · `foundations/decisions.md:10249-10265` D-164 · `foundations/decisions.md:10492-10512` D-442 · `foundations/decisions.md:10576-10629` D-1142, D-1143, D-1144, D-1145 · `foundations/decisions.md:15714-15741` D-440 · Foundation entries, rows 1, 2, 4, 5, 9, 10, 11 and 20
- **Model:** strongest — the comparison by meaning touches progress the player can lose
- **Risk:** none
- **Checks:** first the failing case that a variable added to a function leaves the streak and the counts; then `npm run build`, `node --test --test-concurrency=2 tests/sim/variable-edits.test.mjs tests/sim/function-acts.test.mjs tests/sim/function-copy.test.mjs tests/sim/function-variables-play.test.mjs tests/sim/streak-program-change.test.mjs tests/sim/saved-program-edit.test.mjs tests/sim/copy.test.mjs tests/sim/copy-save.test.mjs tests/sim/judging-record.test.mjs tests/sim/program-functions.test.mjs tests/sim/import-cycles.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2 · Slice 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja może mieć najwyżej dziesięć zmiennych, każda z nazwą; zmienna jest rzeczą albo liczbą, nigdy czarem, czynnością, warunkiem ani miejscem wyposażenia. — D-1200, D-1140
- Settlements to record, row 2 — Użycie funkcji działa tak, jakby w jego miejscu stały reguły funkcji z wartościami tego użycia. — D-1141
- Settlements to record, row 4 — Nowe użycie funkcji ma od razu w zmiennych to, co stało w regułach, gdy zmienna powstała. — D-1201
- Settlements to record, row 5 — Gdy wpisana rzecz nie pasuje do reguły funkcji, w tym użyciu pomijana jest tylko ta reguła, z powodem „{rzecz} tu nie pasuje”, a zdanie przy użyciach funkcji je wskazuje. — D-1202, D-126
- Settlements to record, row 9 — Zmienną można dodać do gotowej funkcji, a jej dotychczasowe użycia działają bez zmian; usunąć można tylko taką, której nie używa żadna reguła funkcji. — D-1204, D-164
- Settlements to record, row 10 — Zmienna z liczbą należy do jednego rodzaju warunku i ma jego jednostkę i zakres. — D-1205
- Settlements to record, row 11 — Zmiana wartości w użyciu zeruje to, co zmiana reguły, a dodanie, nazwanie i usunięcie zmiennej nie zeruje niczego. — D-131, D-93, D-440, D-442

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — what a variable of a function is: at most ten, named, a thing or a number, and what is none — D-1200, D-1140
- Foundation entries, row 2 — a use acts as the function's rules with the values of that use — D-1141
- Foundation entries, row 4 — a new use holds at once the initial values — D-1201
- Foundation entries, row 5 — a thing that does not fit passes over only that rule, with its reason, and the sentence of the uses names it — D-1202, D-126
- Foundation entries, row 9 — adding a variable to a finished function and deleting one — D-1204, D-164
- Foundation entries, row 10 — a number belongs to one kind of condition — D-1205
- Foundation entries, row 11 — what a changed value resets and what a variable does not — D-131, D-93, D-440, D-442
- Foundation entries, row 20 — „Rozwiń na reguły” writes the values, and when it stands off — D-1143

## Foundation entries it names, at their current ranges (read each whole)

- D-93 — foundations/decisions.md:9967-10015
- D-126 — foundations/decisions.md:10017-10044
- D-131 — foundations/decisions.md:6468-6502
- D-164 — foundations/decisions.md:10261-10280
- D-440 — foundations/decisions.md:15927-15953
- D-442 — foundations/decisions.md:10508-10529
- D-987 — foundations/decisions.md:12330-12341
- D-1140 — foundations/decisions.md:10566-10579
- D-1141 — foundations/decisions.md:10581-10596
- D-1142 — foundations/decisions.md:10598-10615
- D-1143 — foundations/decisions.md:10617-10632
- D-1144 — foundations/decisions.md:10634-10645
- D-1145 — foundations/decisions.md:10647-10658
- D-1200 — foundations/decisions.md:10744-10760
- D-1201 — foundations/decisions.md:10763-10777
- D-1202 — foundations/decisions.md:10780-10794
- D-1204 — foundations/decisions.md:10814-10830
- D-1205 — foundations/decisions.md:10833-10847
- invariant streak-program-change — foundations/invariants.md:888-896
- invariant saved-program-edit — foundations/invariants.md:898-906
- invariant copy-save — foundations/invariants.md:908-916

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:27-37

1. Funkcja może mieć najwyżej dziesięć zmiennych. Zmienna ma nazwę i jest rzeczą albo liczbą. Rzecz stoi tam, gdzie warunek albo czynność wymienia rzecz, a liczba tam, gdzie warunek ma liczbę. Ognisko, piec i wędrowcy, wymienieni w nazwach czynności takich jak „Zapal — ognisko”, rzeczami nie są. Czar, cała czynność, warunek i miejsce wyposażenia zmienną nie są. Funkcja bez zmiennych działa jak dziś.
2. Reguła, która używa funkcji, podaje wartość każdej jej zmiennej. Postać działa tak, jakby w miejscu użycia stały reguły funkcji z wpisanymi wartościami. Każde użycie ma swoje wartości, także w tym samym programie. W jednym użyciu ta sama rzecz może stać w dwóch zmiennych.
3. Po „Zrób z tego funkcję” gracz wybiera, które rzeczy i liczby z reguł grupy stają się zmiennymi, nazywa je i tworzy funkcję albo rezygnuje, a wtedy grupa zostaje bez zmian. Wybór stoi w miejscu edycji grupy, jak na `m2b-poprawiona.png` i `m2b-poprawiona-telefon.png`:
   - Widać reguły grupy, a rzeczy i liczby, które można wybrać, są podkreślone. Kliknięcie robi z nich zmienną, a w regułach od razu stoi tam jej nazwa, wyraźnie zaznaczona.
   - Pod regułami każda wybrana zmienna ma pole nazwy z podpisem, czego dotyczy, na przykład „Nazwa dla: Jagoda”, a przy liczbie „Nazwa dla: Zapas · Jagoda, 3 szt.”. Obok stoi „Cofnij wybór”; ponowne kliknięcie w regule robi to samo.
   - Na telefonie każdy cel dotyku ma co najmniej 48 × 48 px, więc reguły stoją tu luźniej niż na liście.
   - Wybrana rzecz staje się zmienną wszędzie w regułach grupy. Liczba staje się nią wszędzie tam, gdzie stoi w warunku tego samego rodzaju, o tej samej rzeczy i z tą samą wartością.
   - Rzeczy i liczb z warunku samej grupy tu nie ma, bo ten warunek przechodzi do reguły w programie.
   - Jedenastej zmiennej nie da się wybrać, a zdanie mówi dlaczego.
   - Bez żadnego wyboru powstaje funkcja taka jak dziś. Grupa, której reguły nie mają rzeczy ani liczb, pomija ten krok.
4. Nazwę zmiennej podpowiada gra: „rzecz” albo „liczba”, a gdy jest zajęta, z pierwszym wolnym „(n)”. Gracz może ją zmienić. Nazwa nie może być pusta ani powtórzyć się w tej samej funkcji; wielkość liter się nie liczy. Długości nazwy nic nie ogranicza, jak przy funkcjach.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:43-55

6. Funkcja dopiero co wybrana w regule ma w zmiennych to, co stało w regułach, gdy zmienna powstała, czyli wartość początkową. Gdy ta rzecz nie pasuje już do reguł funkcji albo nie ma jej w grze, wchodzi pierwsza pasująca, którą gracz odkrył; gdy nie ma żadnej pasującej, wartość początkowa zostaje.
7. Zmienną można dodać do gotowej funkcji przyciskiem „+ zmienna”, obok „+ reguła” pod regułami funkcji, na ekranie Programy i w przejściu. Wybór jest ten sam co w punkcie 3, na regułach funkcji; to, co już jest zmienną, stoi tam pod swoją nazwą i nie da się go kliknąć. Rzecz albo liczba, która stoi w regułach zwyczajnie, jest do wyboru także wtedy, gdy jest wartością innej zmiennej, i tworzy osobną. Każde dotychczasowe użycie dostaje wartość początkową, więc program działa bez zmian. Przy dziesięciu zmiennych albo bez niczego do wyboru przycisk jest nieaktywny, ze zdaniem dlaczego.
8. Na stronie funkcji na ekranie Programy stoi lista jej zmiennych. Tam zmienia się nazwę i usuwa zmienną. Usunąć można tylko taką, której nie używa żadna reguła funkcji; przy innej „Usuń” jest nieaktywne, ze zdaniem dlaczego. Do usunięcia nieużywana zmienna stoi w użyciach ze swoją wartością i bierze każdą odkrytą rzecz. W przejściu zmienną można tylko dodać i nazwać przy dodawaniu; pomyłkę cofa „Porzuć zmiany”.
9. W edycji reguły funkcji zamiast rzeczy można wskazać zmienną, która jest rzeczą, a zamiast wpisania liczby zmienną, która jest liczbą z tego samego rodzaju warunku; stoją przed rzeczami do wyboru. Tak samo można wrócić do zwykłej rzeczy albo liczby. Gdy funkcja jest rozwinięta w programie, przy nazwie na tej liście wyboru stoi wartość z tego użycia.
   - Gdy po zmianie funkcji rzecz wpisana w którymś użyciu nie pasuje do reguły, gra pomija w tym użyciu tylko tę regułę i podaje powód „{rzecz} tu nie pasuje”, na przykład „patyk tu nie pasuje”. Powód stoi przy tej regule po rozwinięciu i na zwiniętym wierszu użycia, na ekranie Programy i w przejściu. Na zwiniętym wierszu stoi zawsze, także gdy inna reguła funkcji działa; gdy takich reguł jest kilka, stoi powód pierwszej od góry. Wartość zostaje, aż gracz ją zmieni.
   - Zmienna, której nie da się tam wstawić, bo żadna rzecz nie pasowałaby do wszystkich reguł z tą zmienną, jest wyszarzona ze zdaniem „żadna rzecz nie pasuje do wszystkich reguł z tą zmienną”.
10. Zdanie „Używają jej: …” od razu wskazuje użycia, w których jakaś reguła funkcji nie zadziała, na przykład: „Nie zadziała: reguła 4 w programie Podstawowy mag (reguła 2.2) — patyk tu nie pasuje.” Mówi tylko o rzeczach, które nie pasują, a nie o mapie ani o postaci. W przejściu tak samo mówi zdanie przy „Zapisz w programie”, które wymienia inne programy; w bieżącym programie powód stoi przy regule.
11. Zmiana wartości w użyciu jest zmianą reguły: w przejściu działa tylko w nim, aż do „Zapisz w programie”, zeruje postęp przejścia i liczniki „Wykonano” tego użycia, a zapisana kasuje zapamiętane oceny tego programu. Dodanie, nazwanie i usunięcie zmiennej nie zeruje postępu, liczników ani ocen. Tak samo każda inna zmiana funkcji, po której reguły z wpisanymi wartościami zostają te same: liczy się to osobno dla każdego programu, a liczniki osobno dla każdego użycia. Zmienna dodana w przejściu jest jednak niezapisaną zmianą, którą cofa „Porzuć zmiany”.
12. Użycie ma zawsze dokładnie te zmienne, które ma jego funkcja. Gdy zapis z przejścia doda funkcji zmienną, użycia w innych programach dostają jej wartość początkową, a wartość zmiennej, której funkcja już nie ma, znika.
13. Wiersz reguły z funkcją pokazuje jej wartości zaraz za nazwą, w kolejności zmiennych, a liczbę z jednostką: „Przerób — Patyk · Szczapa · 3 szt.”, jak na `m1a-wiersz.png` i `m1a-telefon.png`. Przy więcej niż trzech zmiennych zwinięty wiersz podaje trzy pierwsze wartości i „+ {n} więcej”, a wszystkie, z nazwami zmiennych, widać po rozwinięciu i w edycji reguły. Tak samo czyta się zdanie w edycji reguły. Po rozwinięciu w programie reguły funkcji stoją z wpisanymi wartościami, a wartości z tego użycia są podkreślone. Na stronie funkcji zamiast wartości stoją nazwy zmiennych na turkusowym polu, jak na `m3a-w-funkcji.png`. Tak samo wygląda nazwa na ekranie wyboru z punktu 3.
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

From .runs/task-cycles/zmienne-w-funkcjach/task.md:139-140

- Oba użycia z kryteriów akceptacji, „Zdobądź” przy latarence i „Znajdź miejsce”, podał Mariusz 2026-12-30 przez doradcę dnia. Latarenka wymaga dziś 6 patyków, 2 włókien i 40 energii natury.
- „Znajdź miejsce” w kształcie, który szuka kafelka ze wszystkimi trzema rzeczami: „Tu leży A mniej niż 1 lub Tu leży B mniej niż 1 lub Tu leży C mniej niż 1 → Wędruj”. Z „i” ta sama reguła staje już na kafelku z jedną z nich; „i” pasuje do warunku „Tu leży co najmniej 1” przy czynności, którą postać ma tam zrobić.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:149-150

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


## What earlier slices left

- Slices 1-5: `ProgramFunction.variables?`/`nextVariableId?`, `FunctionUse.values?`, the marks `thingVariable?`/`numberVariable?`; `function-variables.ts` (`MOST_VARIABLES`, `variablePlaces`, `thingsFitting`, `filledRule`, `unfitRules`), their check (`variable-check.ts`), their load, version 45, the reader of older saves. `withUsesOf` in `carried-programs.ts` brings the uses of a kept program to the variables of the list.
- `carried-programs.ts` stands near the 800 lines of D-425; do not add to it.
