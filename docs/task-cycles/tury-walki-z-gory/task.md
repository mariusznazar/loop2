---
title: "Tury walki znane w chwili ataku — symulacja podaje je z góry, a gra wygląda jak dotąd"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie, loop2]
related: four notes of the author: the project, its plan, its definition and the document of task 6
---

# Tury walki znane w chwili ataku — symulacja podaje je z góry, a gra wygląda jak dotąd

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — tury-walki-z-gory
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 11): „Już w chwili ataku symulacja podaje tury, na jakie walka się rozstrzygnie z programem takim, jaki jest teraz, te same, które gra rozstrzygnie w piątej minucie; gra wygląda i działa jak dotąd, a korzysta z tego zadanie 6.”
- Dziś tury powstają dopiero w piątej minucie walki, więc scena nie ma czego pokazać, gdy walka trwa. Zadanie 6 pokaże je cios po ciosie i potrzebuje ich od chwili ataku.

### To do

1. Symulacja dostaje funkcję, która już w chwili ataku podaje tury, na jakie walka się rozstrzygnie: kto co robi, w jakiej kolejności i z jakim skutkiem, oraz czym walka się kończy.
   - Funkcja liczy z obecnego stanu gry i z programu takiego, jaki jest w tej chwili. Można ją zapytać w każdej minucie walki, także w pauzie i po wczytaniu gry; zawsze podaje tury całej walki, od pierwszej.
   - Zanim policzy tury, przeprowadza świat gry przez minuty, które zostały do końca walki, tak samo, jak robi to gra. Bez tego by się myliła: reguła walki może pytać, ile zostało ogniska albo ile leży zasobu, a jedno i drugie zmienia się w czasie walki bez udziału gracza.
   - Gdy mapa rozwiąże się przed końcem walki, funkcja podaje właśnie to: tury nie zajdą. Gdy mapa rozwiązuje się dopiero w ostatniej minucie walki, tury zachodzą i funkcja je podaje.
   - Gdy żadna walka nie trwa, funkcja nie podaje tur.
   - Zasady walki, chwila, w której działają jej skutki (piąta minuta, D-141), losowanie napaści i kształt zapisu gry się nie zmieniają. Policzone tury nie trafiają do stanu gry ani do zapisu.
   - Wykonawca nie zmienia `resolveCombat` ani kształtu tury (`CombatExchange` w `src/browser/sim/types.ts`), tylko woła istniejący kod gry. Gdyby bez takiej zmiany się nie dało, najpierw pyta doradcę dnia i sesję `loop2-czary-wdrozenie`.
2. Testy pilnują, że tury podane przez funkcję są tymi, które gra rozstrzyga w piątej minucie:
   - dla każdego zwierzęcia, które cykl zastanie w grze, dziś wilka, niedźwiedzia i lisa;
   - z regułą walki, która pyta o ognisko, i z regułą, która pyta o zasób, dobranymi tak, że odpowiedź na to pytanie zmienia się w czasie walki, więc funkcja, która pominęłaby te minuty, nie przechodzi testu;
   - po zmianie reguł w trakcie walki i po przełączeniu na inny program; bez takiej zmiany funkcja podaje w każdej minucie walki to samo;
   - po zapisaniu i wczytaniu gry w trakcie walki;
   - gdy mapa rozwiązuje się przed końcem walki (tur nie ma), gdy rozwiązuje się w jej ostatniej minucie (tury są) i gdy zmiana reguł sprawia, że się nie rozwiąże (tury są).

## Context

- Stan kodu: `main` 80866e7c. Definicja: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, odcisk 6bef9e63.
- Zadanie powstało z podziału planu: bierze z dokumentu zadania 6 (`walka_cios_po_ciosie_loop2.md`) punkt 1 i pierwszy test punktu 10. Podział przyjął doradca dnia za Mariusza, 2026-12-23: „Zadania 11, 12, 14 i 15 przyjęte.” Mariusz jeszcze go nie potwierdził.
- Po scaleniu gracz nie widzi żadnej różnicy: funkcji nie woła jeszcze żaden ekran. Zrobi to zadanie 6.
- Pomiar z definicji: w 3894 walkach na 3894 tury policzone w chwili ataku były tymi, które gra rozstrzygnęła. Grały w nim tylko programy wzorcowe, więc nie rozstrzyga o regułach, które pytają o ognisko albo o zasób; stąd drugi test. Połowa walk miała najwyżej 4 tury, najdłuższa 15, a dane dopuszczają 40.
- Jak walka przebiega dziś:
  - Atak w minucie M rozstrzyga się w M+5: `finishMinute` w `src/browser/sim/run.ts` woła `resolveCombat` z `src/browser/sim/combat.ts`, który niczego nie losuje. Tury to `exchanges` wyniku w `lastCombat`.
  - W M+1 do M+4 `finishMinute` sprawdza rozwiązanie mapy (`meetsSolving`) i kończy wtedy walkę bez tur. W M+5 najpierw idą tury, potem śmierć, a dopiero potem rozwiązanie.
  - W minutach walki stoją ciało, energia natury i Otulina, a zmieniają się passa, to, co się pali, i zasoby na polach (`minuteBeforePick`, gałąź `run.activeCombat`; `worldMinute` w `src/browser/sim/world.ts`). Warunki programu widzą z tego dwie rzeczy: minuty, które zostały ognisku (`campfireLeftBelow`), i zasób na polu postaci (`hereBelow`). Zgasłe ognisko zostaje na polu, więc `awayFromCampfire` się przez to nie zmienia.
- Funkcja potrzebuje całego stanu gry, a nie samej wyprawy. Gra przed rozstrzygnięciem odsiewa z programu to, czego postać nie zna (`programOf` w `src/browser/sim/game.ts`), a wiedza i archetyp leżą poza wyprawą. Pierwszy atak wilka sam odkrywa czynności walki, więc liczy się wiedza po minucie ataku.
- Odkrycie między minutami walki mogłoby zmienić to, co program umie. W dzisiejszych danych nie widać takiego, które wypadłoby po minucie ataku, a przed turami: ciało i plecak stoją, a żadna czynność się nie kończy (`happened` w `src/browser/sim/understanding.ts`). Pętla gry (`passMinutes` w `game.ts`) i tak by je uwzględniła, ale zatrzymuje się na minucie odkrycia, więc jedno jej wywołanie mogłoby nie dojść do końca walki.
- Symulacja ma już wzór takiego czytania naprzód: `nextLine` w `src/browser/sim/run-readouts.ts` puszcza minuty gry na stanie, czyta wynik dla wiersza „Potem”, a stanu nie zmienia.
- Odpowiedź w trakcie walki zmienia tylko zmiana reguł programu, który postać wykonuje, albo przełączenie na inny program. Sam upływ minut jej nie zmienia. Gałąź kupiona w pauzie też nie, bo wyprawa trzyma umiejętności ze swojego startu (`buyBranch` w `src/browser/sim/skills.ts`). Zadanie 6 może więc pytać przy ataku, po każdej takiej zmianie i po wczytaniu gry, a nie przy każdej klatce.
- Jedno pytanie to najwyżej pięć minut świata i czterdzieści tur. Czasu liczenia nikt nie zmierzył.
- Zmiana programu w środku walki zmienia całą walkę, także tury od pierwszej, bo gra rozstrzyga wszystkie naraz, programem z M+5. Zapis gry trzyma trwającą walkę bez tur, więc po wczytaniu funkcja liczy je ze stanu.
- Cykl rusza z `main`, 80866e7c albo późniejszego. Nie dzieli z innymi zadaniami żadnego pliku, od którego musiałby zacząć na ich gałęzi:
  - gałęzie zadania 2 (2a75db40) i zadania 3 (62c32fa5) zmieniają w symulacji tylko `src/browser/sim/data/scene-landscape.ts`;
  - zadania 12 i 14 dotyczą sceny i jej danych;
  - wytwarzanie z projektu 3 (dba8ff75) nie zmienia `game.ts`, `run.ts`, `combat.ts` ani `run-readouts.ts`, zmienia za to `understanding.ts` i `tests/sim/combat.test.mjs`;
  - cykl czarów z projektu 3 już trwa (gałąź `task/skutki-w-walce-i-czary`, sesja `loop2-czary-wdrozenie`) i zmienia `combat.ts` oraz zapis tury w `types.ts`; 2026-12-23 jego gałąź stoi jeszcze na dba8ff75, bez własnych zmian. Funkcja, która korzysta z rozstrzygania walki, zamiast je powtarzać, przejmie nowe czary sama.
- Kto z tych dwóch zadań, tego i czarów, scala później, puszcza testy obu razem, także z nowymi czarami w programie walki.
- Numery decyzji dla tego zadania, gdyby były potrzebne: D-680 do D-689.
- Granica z *To do* 1 (`resolveCombat` i kształt tury), wspólne testy i numery decyzji: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „wykonawca zadania 11 nie zmienia resolveCombat ani kształtu tury, tylko woła istniejący kod gry. Gdyby bez takiej zmiany się nie dało, najpierw pyta doradcę i sesję loop2-czary-wdrozenie. Kto scala później, puszcza testy obu zadań razem, także z nowymi czarami w programie walki.”
- Wytyczne: `guidelines/coding.md`, `guidelines/coding-simulation-module.md` (nowy plik symulacji dostaje wiersz w jego tabeli) i `guidelines/testing.md`. Jeśli cykl przebuduje istniejącą funkcję symulacji, a nie tylko doda nową, `coding-simulation-module.md` wymaga dowodu, że gra się nie zmieniła: takiego samego wyniku pełnego pomiaru `progression` przed zmianą i po niej.

## Questions carried to cycle

- W którym pliku symulacji stoi funkcja i w jakim kształcie oddaje trzy odpowiedzi: tury, „tury nie zajdą” i „żadna walka nie trwa”.
- Czy funkcja sama pamięta ostatnią odpowiedź, czy zostawia to zadaniu 6, które ma pytanie, jak nie liczyć tur na nowo przy każdej klatce.

## Human actions

none

## Decisions in play

To zadanie nie wpisuje do fundamentu żadnego wpisu i żadnego nie zmienia. Brzmienia D-… są z `foundations/decisions.md`, `main` 80866e7c.

### (new) — What does the scene show of a fight?

Wpis z definicji. Wpisuje go w całości zadanie 6 (plan, *Projected entries*), bo mówi o tym, co pokazuje scena. To zadanie daje funkcję, o której mówi zdanie:

> It reads them from a function of the simulation that gives, at the attack, the turns the fight resolves to with the program as it stands, computed anew after every change of the program, and it invents no blow; the turns take effect when D-141 says.

Że tur nie ma w stanie gry ani w zapisie, mówi też brzmienie D-532 z definicji („none of them in the game state or the save”), które dokańcza zadanie 6.

### D-141 — When do combat turns take effect?

Bez zmian. Słowa jego *Rationale* o czytaniu czynności po fakcie poprawia zadanie 6, bo dopiero wtedy gracz ogląda tury w scenie.

> An encounter is scheduled for five game minutes after its attack minute M, with its turns resolved together in M+5 using the program as it stands then, unless the map run completes earlier as D-71 gives, and the player reads their record afterwards. During M+1 through M+5 the needs, automatic health recovery, the return of nature energy and Otulina stand still, burning and resource renewal continue and the streak grows; the turns change health in M+5. Editing the program during the encounter leaves its resolution minute, attack generator and cooldown intact, and resets solving progress as D-131 gives.
>
> The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there.

### D-71 — In what order does a game minute of a map run take effect?

Bez zmian; drugi i trzeci akapit, o minutach walki i o odkryciach. Przez takie minuty funkcja przeprowadza grę, zanim poda tury.

> In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”, their result and cooldown are recorded, a creature defeated in those turns adds a beaten attack and death ends the run before completion is checked; completion is checked in the earlier combat minutes too and ends the encounter with its attack description and no turns or outcome, while a continuing run after the final combat minute picks its next ordinary action in that same minute.
>
> Discoveries of a manual map run enter the Understanding where their cause occurs — body, ending action or attack — and the following effects and picks read that updated Understanding and program, a rule written by a discovery included, with discoveries collected once for the whole minute and the pause taken after that minute has finished.

### D-131 — Which changes of the program a map run carries out reset its solving progress?

Bez zmian. Dlatego zmiana reguł w trakcie walki może sprawić, że mapa się nie rozwiąże i tury jednak zajdą.

> Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets
> the streak and the number of beaten attacks of the map run in progress to zero — adding, deleting or reordering a program rule,
> changing its condition or action, and changing a rule group — also while the map run is paused; an
> act of the program editor after which the copy is the same as before it, an edit or discard changing the trip plan alone, a save of the copy and an edit of a saved program leave the streak as it
> stands, together with the number of beaten attacks. Every switch of the character to another program sets the streak and the number of beaten attacks of the map run to zero, also where that program holds the same rules. A map run starts with zero beaten attacks, and a game minute with health lost to cold or hunger leaves their count as it stands.

### D-126 — What does the simulation do with a program rule outside the character's repertoire?

Bez zmian. To, co postać zna, leży w stanie gry, a nie w samej wyprawie.

> The simulation passes over a program rule whose condition, action or the target of either lies
> outside the character's repertoire to the next program rule, as over a program rule whose action cannot be
> carried out in that game minute, and the program rule stays in the program. A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole, as one whose condition lies outside it.

### D-04 — What is the game built with?

Bez zmian; pierwszy akapit.

> The game is written in TypeScript and runs in the browser. Its simulation is a set of pure
> functions, of which those that pass game time take a game state and a span of game minutes and
> return the next game state together with the events it produced, and real time enters the
> simulation only as an argument.

## Settlements to record

Candidates: 0 shown, 0 accepted — 2026-12-23

none

## Out of scope

- Pokazanie tur w scenie, podział czasu walki między tury i powrót do pierwszej zmienionej tury: zadanie 6.
- Zasady walki, jej liczby, kronika i pasek zdrowia.
