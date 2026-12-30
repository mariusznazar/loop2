---
title: "notatka zadania w prywatnych notatkach autora"
status: draft
created: 2026-12-30T00:27
updated: 2026-12-30
tags: [zadanie]
related: "projekt w prywatnych notatkach autora"
---

# Notatka zadania w prywatnych notatkach autora

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Te same reguły trzeba dziś pisać osobno dla każdej rzeczy: w programie „Podstawowy mag” zestaw „Idź, Wyczuj, Zbierz” stoi pięć razy i zajmuje 15 z 35 reguł.
- Odczuwa to Mariusz, gdy pisze program, który zbiera albo przerabia kilka rzeczy. Dzisiejsza funkcja działa zawsze na tych samych rzeczach, więc jest dla niego „wygodniejszą grupą, którą można reużyć”.
- Bez zmiany da się grać dalej, ale każda nowa rzecz do zbierania dalej wymaga własnej funkcji albo grupy.
- Udane, gdy jedna funkcja „Przerób”, użyta raz dla jagód i suszonych jagód, a raz dla patyków i szczap, robi w obu miejscach to, co dziś dwie osobne grupy.

### To do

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
5. W edycji reguły, która używa funkcji, pod czynnością stoi część „Zmienne”: każda z nazwą i wartością, którą można zmienić. Wygląd pokazuje `m4-wypelnianie.png` (zob. Context).
   - Przy rzeczy widać tylko te, które gracz odkrył i które pasują do każdego miejsca, w którym zmienna stoi w regułach funkcji. Za „Zbierz” nie da się wybrać opatrunku.
   - W trakcie przejścia rzecz, która musi leżeć na mapie, a jej tam nie ma, jest wyszarzona z powodem „nie ma go na tej mapie”. Wartość, którą użycie już ma, zostaje. To jedyny powód wyszarzenia: rzecz, której ta postać nie umie zrobić, da się wybrać, a regułę gra pomija jak dziś, z powodem.
   - Liczba ma jednostkę, zakres i krok warunku, do którego należy.
   - Warunek reguły nie podpowiada wartości.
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

### Acceptance criteria

- Przykład Mariusza, także jako test: jedna funkcja „Przerób” (Idź, Wyczuj, Zbierz surowiec, Wytwórz wyrób) użyta w jednym programie raz dla jagód i suszonych jagód, a raz dla patyków i szczap daje przy tym samym ziarnie ten sam przebieg i wynik, co program z dwiema osobnymi grupami tych reguł.
- Funkcja „Zdobądź [rzecz]” działa dwa razy w jednym programie, na mapie z patykami i włóknem: „Zapas patyków poniżej 6 → Zdobądź — Patyk”, „Zapas włókien poniżej 2 → Zdobądź — Włókno”, „Zawsze → Wytwórz — Latarenka”. Postać, która zna latarenkę i ma na nią energię, robi ją z zebranych rzeczy.
- Funkcja „Znajdź miejsce” z trzema rzeczami w jednym połączonym warunku „Tu leży” działa z łącznikiem „i” oraz „lub”, a jej użycie z tą samą rzeczą w dwóch zmiennych zachowuje się jak warunek o dwóch rzeczach.
- W oknie 360 × 740 każde podkreślone miejsce, pole nazwy i „Cofnij wybór” bierze dotyk na polu co najmniej 48 × 48 px, także gdy w jednej regule stoją dwa takie miejsca obok siebie.
- Program z funkcjami o zmiennych i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg, na mapie, w walce i w obozie.
- Program działa tak samo przed dodaniem zmiennej do jego funkcji i po nim, a passa, liczniki i zapamiętana ocena zostają.
- Funkcja „Ubierz” z dziewięcioma zmiennymi, po jednej regule „Załóż” na każde z 6 miejsc wyposażenia i 3 kieszenie, da się utworzyć, wypełnić i użyć; na telefonie wiersz jej użycia nie rozpycha ekranu, a zapis gry z takimi funkcjami mieści się w swoim limicie.
- Programy bez zmiennych dają te same wyniki co przed zmianą, więc zadanie nie wymaga pomiaru map.

### Questions to settle

- 1. Co stoi w zmiennych, gdy gracz dopiero wybrał funkcję w regule?
  - Answer: To, co stało w regułach, gdy zmienna powstała. Reguła od razu działa. Przyjęty koszt: kto zapomni podmienić, zbiera jagody zamiast patyków, choć widzi to w wierszu.
  - Not chosen:
    - nic, a reguła jest pomijana do wypełnienia — nowy stan „niewypełnione” w edytorze, zapisie gry i podglądzie
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „1 a”
- 2. Co się dzieje, gdy zmiana funkcji sprawia, że rzecz wpisana w którymś użyciu przestaje pasować?
  - Answer: Zmiana przechodzi, a w tamtym użyciu pomijana jest tylko ta reguła, z podanym powodem. Miejsce, które wymienia użycia funkcji, od razu wskazuje użycia, w których jakaś reguła nie zadziała.
  - Not chosen:
    - gra nie pozwala na taką zmianę — poprawka jednej funkcji wymaga przejścia po innych programach, a zmiana z przejścia i tak może trafić na niepasujące użycie przy zapisie
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2 a”; „okno, które wymienia jej użycia, ma od razu wskazać te, w których jakaś reguła przestanie działać”
- 3. Czy zmienną da się dodać do gotowej funkcji?
  - Answer: Tak, w ten sam sposób co przy tworzeniu. Dotychczasowe użycia dostają to, co stało w regułach. Usunąć można zmienną, której nie używa żadna reguła funkcji, a nazwę zmienić zawsze.
  - Not chosen:
    - tylko przy tworzeniu — funkcje, które Mariusz już zrobił, trzeba rozwinąć, zrobić od nowa i podmienić w każdym programie
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „3 a”
- 4. Czy jedna liczba może stać w warunkach różnego rodzaju?
  - Answer: Nie. Zmienna z liczbą należy do jednego rodzaju warunku, na przykład „Zapas”, i ma jego jednostkę i zakres. Przyjęty koszt: ta sama liczba w „Zapas” i „Tu leży” zajmuje dwie zmienne.
  - Not chosen:
    - tak, gdy jednostka jest ta sama — „pkt” mają i zdrowie, i energia natury, a zakresy bywają różne
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „4 a”
- 5. Co zeruje passę, liczniki i zapamiętane oceny programu?
  - Answer: Zmiana wartości w użyciu działa jak zmiana reguły. Dodanie, nazwanie i usunięcie zmiennej nie zeruje niczego, bo program robi dalej to samo.
  - Not chosen:
    - zeruje każda zmiana, także nazwa — gracz traci passę za porządki, które niczego nie zmieniły
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „5 a”
- 6. Czy przyjęte są założenia, które stoją w To do 3–8, 11, 12 i 14–16?
  - Answer: Tak, wszystkie dziewięć.
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „6 a (wszystkie)”
- 7. Czy przyjęte są odpowiedzi z sekcji Context („Pięć pytań o mechanikę”)?
  - Answer: Tak.
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „7 a”
- 8. Kiedy zwinięty wiersz z funkcją pokazuje „patyk tu nie pasuje”?
  - Answer: Zawsze, także gdy inna reguła tej funkcji działa; przy kilku pierwszy powód od góry. Przyjęty koszt: pomarańczowe zdanie stoi też przy zielonym pasku. Powód zastępuje znak „!”.
  - Not chosen:
    - tylko gdy nic w funkcji nie może ruszyć — błąd widać dopiero po rozwinięciu albo w zdaniu „Używają jej: …”
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „8 a”
- 9. Czy w przejściu da się wpisać rzecz, której postać nie umie zrobić?
  - Answer: Tak. Wyszarzone jest tylko to, czego nie ma na mapie. Przyjęty koszt: inaczej niż w zwykłym wyborze czynności, a ostrzeżenie przychodzi dopiero po wyborze.
  - Not chosen:
    - wyszarzona jak w zwykłym wyborze — w przejściu nie da się wypełnić funkcji, w której tylko jedna z reguł jest dla innej postaci
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „9 a”
- 10. Czy zmienną da się wstawić tam, gdzie żadna rzecz nie pasuje do wszystkich reguł?
  - Answer: Nie, jest wyszarzone ze zdaniem dlaczego. Przyjęty koszt: gracz, który przerabia funkcję po kolei, musi najpierw zmienić drugą regułę.
  - Not chosen:
    - da się wstawić — powstaje funkcja, której nie da się poprawnie wypełnić
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „10 a”
- M1. Do Mariusza: jak wiersz reguły pokazuje, czym wypełniono funkcję?
  - Answer: Zaraz za nazwą, jak przy innych czynnościach: „Przerób — Patyk · Szczapa · 3 szt.”. Przyjęty koszt: nie widać, co znaczy sama liczba, trzeba otworzyć regułę.
  - Not chosen:
    - osobna linia z nazwami, „surowiec: Patyk · wyrób: Szczapa · ile naraz: 3 szt.” — dłuższy tekst przy każdym użyciu, a na telefonie jeszcze więcej linii
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „M1 a, to wybór Mariusza z 30.12”
- M2. Do Mariusza: jak gracz wybiera zmienne po „Zrób z tego funkcję”?
  - Answer: Klikając w podkreślone miejsca w samych regułach. Tak samo działa „+ zmienna” w gotowej funkcji. Przyjęty koszt: na telefonie reguły muszą stać luźniej, a zrobienie tego ekranu to więcej pracy. Wymagania o podpisie pola, cofaniu wyboru i wielkości celów dodał doradca dnia, niepotwierdzone przez Mariusza.
  - Not chosen:
    - lista rzeczy i liczb z polem do zaznaczenia — trzeba skojarzyć „Zapas · Jagoda: 3 szt.” z regułą
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „faktycznie chyba bardziej zrozumiałe będzie b”
- M3. Do Mariusza: jak zmienna wygląda w regułach samej funkcji?
  - Answer: Nazwa na kolorowym, turkusowym polu, taka sama na ekranie tworzenia i w regułach funkcji.
  - Not chosen:
    - nazwa w nawiasach kwadratowych — słabiej odróżnia się od zwykłego tekstu reguły
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „M3 a, wybór Mariusza”

## Context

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

**Pięć pytań o mechanikę** (z prywatna notatka autora o mechanikach; przyjęte w pytaniu 7):

1. Rodzaj: żaden z siedmiu. To dalej sposób zapisania programu, drugi krok etapu „funkcje”.
2. Dane i kod: w danych stoją tylko słowa. Kod uzasadnia zasada widoczna dla gracza: funkcja działa tak, jakby w tym miejscu stały jej reguły z wpisanymi rzeczami i liczbami.
3. Nowa reguła: żadna, która zmienia zachowanie postaci.
4. Mapa: żadna tego nie uczy i przez to nie wygrywa inny program.
5. Co zastępuje: osobne funkcje i grupy, które różnią się tylko rzeczą albo liczbą.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na b287155ad.

- D-93: „a change of the condition of that rule starts those counts from zero”. Zmiana: zmiana wartości w użyciu też zeruje liczniki tego użycia; dodanie zmiennej nie.
- D-126: „A program rule of a function is passed over in the same way and stays in the function.”. Zmiana: tak samo pomijana jest reguła, do której wpisana rzecz nie pasuje.
- D-131: „changing its condition or action, and changing a rule group”. Zmiana: zmiana wartości w użyciu zeruje jak zmiana reguły; dodanie, nazwanie i usunięcie zmiennej nie zeruje.
- D-164: „a change of a function made during a map run goes into the copy and acts in that map run alone”. Zmiana: dotyczy też zmiennych i wartości; po zapisie użycia w innych programach dostają wartość początkową nowej zmiennej.
- D-206: „Carried with the programs are the player's functions”. Zmiana: przenoszone są też zmienne i wartości; numer wersji zapisu rośnie.
- D-289: „„nie ma go na tej mapie””. Zmiana: ten sam powód stoi przy wypełnianiu zmiennej, a „robi to {archetyp}” ani „gałąź niewykupiona” rzeczy tam nie wyszarza.
- D-306: „the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2””. Zmiana: przy funkcji z zmiennymi pod czynnością stoi część „Zmienne”; w regule funkcji wybór rzeczy i liczby podaje też zmienne.
- D-310: „The reason names the thing refused as the”. Zmiana: dochodzi powód „{rzecz} tu nie pasuje”, który stoi na zwiniętym wierszu także wtedy, gdy inna reguła funkcji może ruszyć albo trwa.
- D-376: „A condition that takes a number accepts it from a minimum to a maximum, both included”. Bez zmiany; te same zakresy obowiązują liczbę wpisaną do zmiennej.
- D-440: „A saved change of the program rules of a function erases the judgings remembered for every program that uses it, and a change of its name erases none.”. Zmiana: dodanie, nazwanie i usunięcie zmiennej też nie kasuje ocen.
- D-442: „A save after which the program rules of a function differ from what they were raises the content revision of every program that uses it”. Zmiana: nie podnosi jej zmiana, po której reguły z wpisanymi wartościami znaczą to samo.
- D-547: „its place always reads „nie działa w tej wersji: {name}””. Zmiana: dotyczy też rzeczy wpisanej do zmiennej; pomijane są tylko reguły funkcji, w których ona stoi.
- D-987: „The duplicate holds what the original holds”. Bez zmiany: kopia reguły ma te same wartości.
- D-988: „A condition suggests an action only in a rule just added by „+ reguła””. Bez zmiany: warunek nie podpowiada wartości zmiennej.
- D-990: „An edit of the copy may put into it a function that names a resource the map lacks”. Zmiana: dotyczy też wartości, którą użycie już ma.
- D-992: „A function of the kind „obóz” (D-1146) holds only these actions and conditions.”. Zmiana: zmienne funkcji obozowej biorą tylko rzeczy i liczby dozwolone w obozie.
- D-1018: „Where an action or a condition of a rule takes a thing as its target and the pick shows more than”. Bez zmiany; ten sam wybór rzeczy służy zmiennym.
- D-1140: „A function is a named, ordered list of plain program rules”. Zmiana: funkcja może mieć też najwyżej dziesięć nazwanych zmiennych.
- D-1141: „as though the function's rules stood in that place of the program”. Zmiana: jak dziś, z wpisanymi wartościami tego użycia.
- D-1142: „makes a function of the group's program rules under the group's name”. Zmiana: przed utworzeniem gracz wybiera zmienne.
- D-1143: „puts in place of that one use plain program rules”. Zmiana: reguły dostają wartości tego użycia; przycisk jest nieaktywny także, gdy wartość nie działa w tej wersji albo nie pasuje do reguły.
- D-1145: „make for each function changed in the map run a new function”. Bez zmiany: nowa funkcja ma te same zmienne.
- D-1147: „The player unfolds the row into all rules of the function”. Zmiana: rozwinięte reguły pokazują wartości tego użycia; reguła, do której wartość nie pasuje, daje zdanie na zwiniętym wierszu.
- D-1148: „as the sentence beside the function says”. Zmiana: obok staje zdanie o użyciach, w których jakaś reguła nie zadziała; na stronie funkcji stoi lista zmiennych.

## Settlements to record

Candidates: 17 shown, 17 accepted — 2026-12-30

Wiersze przyjął doradca dnia, nie Mariusz. Wiersze 14–16 powtarzają wybory Mariusza z M1–M3, wiersz 1 zasady, które zaakceptował wcześniej, a 4–13 odpowiedzi doradcy. Wiersze 2, 3 i 17 wyprowadził agent.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Funkcja może mieć najwyżej dziesięć zmiennych, każda z nazwą; zmienna jest rzeczą albo liczbą, nigdy czarem, czynnością, warunkiem ani miejscem wyposażenia. | decision | To do 1; prywatna notatka autora, „Ustalone z Mariuszem” 3 i 4 | ile ich może być i czy może nim być czynność |
| 2 | Użycie funkcji działa tak, jakby w jego miejscu stały reguły funkcji z wartościami tego użycia. | sentence of D-1141 | To do 2 | czy wartości są wspólne dla wszystkich użyć |
| 3 | Program z funkcją o zmiennych i ten sam program rozwinięty na reguły z wpisanymi wartościami dają przy tym samym ziarnie identyczny przebieg. | invariant | kryterium „Program z funkcjami o zmiennych…”; zmienia niezmiennik `program-functions-as-rules` | czy test porównania obejmuje wypełnione miejsca |
| 4 | Nowe użycie funkcji ma od razu w zmiennych to, co stało w regułach, gdy zmienna powstała. | decision | pytanie 1 | czy reguła może być niewypełniona |
| 5 | Gdy wpisana rzecz nie pasuje do reguły funkcji, w tym użyciu pomijana jest tylko ta reguła, z powodem „{rzecz} tu nie pasuje”, a zdanie przy użyciach funkcji je wskazuje. | decision | pytanie 2; To do 9 i 10 | czy zablokować zmianę funkcji |
| 6 | Powód „{rzecz} tu nie pasuje” stoi na zwiniętym wierszu funkcji zawsze, także gdy inna jej reguła działa. | sentence of D-310 | pytanie 8 | czy powód znika, gdy coś w funkcji działa |
| 7 | Przy wypełnianiu w przejściu wyszarzone jest tylko to, czego nie ma na mapie, a nie to, czego postać nie umie. | sentence of D-289 | pytanie 9 | czy wyszarzyć jak w zwykłym wyborze |
| 8 | Zmienna jest wyszarzona tam, gdzie żadna rzecz nie pasowałaby do wszystkich reguł z tą zmienną. | decision | pytanie 10 | czy pozwolić na funkcję, której nie da się wypełnić |
| 9 | Zmienną można dodać do gotowej funkcji, a jej dotychczasowe użycia działają bez zmian; usunąć można tylko taką, której nie używa żadna reguła funkcji. | decision | pytanie 3; To do 7 i 8 | co wpisać w istniejące użycia i co zrobić z używaną zmienną |
| 10 | Zmienna z liczbą należy do jednego rodzaju warunku i ma jego jednostkę i zakres. | decision | pytanie 4 | czy ta sama liczba może stać w „Zapas” i „Tu leży” |
| 11 | Zmiana wartości w użyciu zeruje to, co zmiana reguły, a dodanie, nazwanie i usunięcie zmiennej nie zeruje niczego. | sentence of D-131 | pytanie 5; to samo dopisuje się do D-93, D-440 i D-442 | czy dodanie zmiennej kasuje passę, liczniki i oceny |
| 12 | Przy wypełnianiu gra pokazuje tylko odkryte rzeczy, które pasują do każdego miejsca, w którym zmienna stoi. | decision | To do 5; pytanie 6 | czy pokazać wszystkie rzeczy i oznaczyć niepasujące |
| 13 | Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”, a pomijane są tylko reguły funkcji, w których ona stoi. | sentence of D-547 | To do 15; pytanie 6 | czy pominąć całe użycie funkcji |
| 14 | Wiersz reguły z funkcją pokazuje wartości zaraz za nazwą, jak cel innych czynności: „Przerób — Patyk · Szczapa · 3 szt.”. | sentence of D-1147 | pytanie M1 | czy podać przy wartościach nazwy zmiennych |
| 15 | Zmienne wybiera się, klikając rzeczy i liczby w samych regułach, przy tworzeniu funkcji i w gotowej funkcji. | decision | pytanie M2 | czy pokazać listę do zaznaczenia |
| 16 | Nazwa zmiennej stoi w regułach funkcji i na ekranie jej wyboru na turkusowym polu. | decision | pytanie M3 | czy wyróżnić ją kolorem czy nawiasami |
| 17 | Zmienna to nazwana część funkcji, w którą każde użycie wpisuje swoją rzecz albo liczbę. | glossary term | To do 1 i 2 | czy nazwać ją parametrem albo „pustym miejscem” i pomylić z wolnym miejscem w plecaku |

## Out of scope

- Funkcja w funkcji i więcej niż dziesięć zmiennych.
- Czwarty rodzaj zmiennej, na przykład czynność albo miejsce wyposażenia.
- Podpowiedź samouczka o zmiennych.
