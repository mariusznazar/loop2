---
title: "loop2: ekran map pokazuje, które mapy przeszła wybrana postać, a które tylko ktoś inny"
status: draft
created: 2026-12-28
updated: 2026-12-28
tags: [zadanie]
related: ["the project note in the author's backlog"]
---

# loop2: ekran map pokazuje, które mapy przeszła wybrana postać, a które tylko ktoś inny

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- **Jak jest dziś:** ekran map pokazuje mapy rozwiązane przez kogokolwiek z drużyny. Które z nich przeszła dana postać, widać dopiero na stronie pojedynczej mapy.
- **Kto to odczuwa:** gracz, który prowadzi drugą postać i chce wiedzieć, gdzie dostanie ona jeszcze wprawę.
- **Co jeśli nic:** gracz musi otwierać mapy po kolei, a przy trzech postaciach będzie to coraz uciążliwsze.

### To do

1. **Przełącznik.** Na ekranie map, pod zakładkami i nad ich treścią, stoją w rzędzie „Cała drużyna” i każda postać drużyny z obrazkiem i imieniem, w kolejności drużyny.
   - Pojawia się od drugiej postaci w drużynie. Na telefonie zawija się do kolejnych wierszy.
   - Wybrać można każdą postać, także taką, która jest w pętli albo w przejściu.
   - Wejście na ekran Mapy z innego ekranu zaczyna od „Cała drużyna”. Wybór trwa, dopóki stoi ekran Mapy, także pod inną zakładką i po „← Mapy”.
2. **„Cała drużyna”** wygląda i działa jak dziś.
3. **Znaki po wybraniu postaci**, w „Krainach”, „Co daje” i „Postępie”:

   | Mapa | Na pasie krainy | Na listach |
   |---|---|---|
   | przeszła ją wybrana postać | kółko jak dziś: zielona obwódka i zielony ✓ | zielone ● |
   | rozwiązana, ale nie przez tę postać | przerywana zielona obwódka, szary ✓, a pod nazwą napis „da wprawę” | zielone ○, a przy nazwie napis „da wprawę” |
   | czeka na pierwsze rozwiązanie | bursztynowe kółko, bez zmian | ○, bez zmian |
   | jeszcze nieotwarta | kłódka, bez zmian | bez zmian |

   - Napis „da wprawę” jest bursztynowy.
   - Napis nie stoi przy mapie, której wybrana postać nigdy nie rozwiąże, np. u maga przy mapie, która każe zrobić sznury. Znak mapy zostaje. Gra poznaje takie mapy z tego samego miejsca, z którego karta na stronie mapy bierze zdanie „Mag nie robi sznurów, więc tej mapy nie rozwiąże.”
   - Czytnik ekranu odróżnia oba zielone znaki słowami: „Rozwiązana” i „Rozwiązana przez kogoś innego”.
   - Kolejność map na listach zostaje jak dziś.
4. **Liczniki po wybraniu postaci** liczą jej przejścia i mówią, czyje są:
   - przy krainie razem z paskiem: „Kuba: 3 z 19 rozwiązanych”, na telefonie „Kuba: 3 z 19”,
   - w „Postępie” przy krainie „Kuba: 3 z 19”, a nad listą „Kuba: 5 z 23 poznanych”, gdzie 23 to mapy otwarte dla drużyny, jak dziś.
   - Liczniki pod nazwami zakładek i licznik zasobów w „Co daje” dalej dotyczą całej drużyny.
5. **Miejsce otwarcia pasa po wybraniu postaci.** Pas krainy otwiera się na pierwszej mapie, na którą można już wejść, a której ta postać nie przeszła.
   - Pomija mapy, których ta postać nigdy nie rozwiąże, poznane tak samo jak w punkcie 3.
   - Gdy żadna mapa nie zostaje, pas otwiera się tam, gdzie przy „Cała drużyna”.
   - Każda zmiana wyboru, także powrót na „Cała drużyna”, ustawia wszystkie pasy na nowo. Potem pas zostaje tam, gdzie gracz go przewinie, także po „← Mapy”.
6. **Karta „Wyślij na wyprawę”.** Każde otwarcie strony mapy zaznacza w karcie postać wybraną nad mapami, jeśli można ją teraz wysłać; inaczej pierwszą postać w kolejności drużyny, którą można wysłać.
   - Zmiana postaci w karcie nie zmienia wyboru nad mapami i trwa do wyjścia ze strony tej mapy.
   - Przy „Cała drużyna” karta działa jak dziś: pamięta postać zaznaczoną w niej ostatnio przy „Cała drużyna”. Zaznaczenia z czasu, gdy nad mapami była wybrana postać, tego nie zmieniają.

### Questions to settle

- 1. Jak wyglądają mapy przejścia wybranej postaci i mapy przejścia tylko kogoś innego?
  - Answer: wariant B — przeszła wybrana postać: kółko jak dziś, na listach ●; przeszedł tylko ktoś inny: przerywana zielona obwódka z szarym ✓ i napis „da wprawę” pod nazwą, na listach ○ i ten sam napis przy nazwie. Słaby punkt: nie widać, kto przeszedł, a mapy bursztynowe też dają wprawę, choć nie mają napisu.
  - Not chosen:
    - Wariant A: przeszła wybrana postać — pełne zielone kółko z ✓; przeszedł tylko ktoś inny — zielona obwódka z obrazkiem tej postaci, a przy kilku osobach obrazek pierwszej i „+1” — postacie tego samego archetypu w tym samym stroju mają ten sam obrazek.
  - Source: Mariusz, 2026-12-28, po obejrzeniu makiety makieta w prywatnych notatkach autora, przez doradcę dnia; „1. b”.
- 2. Co ekran pokazuje: jedną wybraną postać czy wszystkie naraz?
  - Answer: gracz wybiera postać i widzi, co przeszła ona, a co tylko ktoś inny.
  - Not chosen:
    - znaczki wszystkich postaci przy każdej mapie — koszt niezapisany.
  - Source: Mariusz, 2026-12-28, wybór a; „jak wybieram rzemieślnika nie widzę wcale które mapy przeszedł, a których nie, widzę mapy rozwiązane przez wszystkich tylko”, „a, ale nie mam pomysłu jak pokazać to dla wszystkich i jednocześnie dla danej postaci”.
- 3. Czy wybór postaci działa we wszystkich trzech zakładkach?
  - Answer: tak, we wszystkich.
  - Not chosen:
    - tylko w „Krainach” — po przejściu na listę zielone kółko znów znaczy „ktokolwiek”.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-28, „1a”; słów Mariusza na to nie ma.
- 4. Co liczy licznik i pasek krainy po wybraniu postaci?
  - Answer: przejścia tej postaci; licznik mówi, czyj jest, żeby mniejsza liczba nie wyglądała na utratę postępu.
  - Not chosen:
    - nadal całą drużynę — pasek pokazuje co innego niż kółka pod nim.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-28, „2a”; słów Mariusza na to nie ma.
- 5. Czy wybór nad mapami przechodzi do karty „Wyślij na wyprawę”?
  - Answer: tak, tylko jako wstępne zaznaczenie; nic więcej w karcie się nie zmienia.
  - Not chosen:
    - dwa osobne wybory — gracz wskazuje postać drugi raz i może przez pomyłkę wysłać inną.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-28, „3a”; słów Mariusza na to nie ma.
- 6. Czy przełącznik stoi przy jednej postaci albo żadnej?
  - Answer: nie, pojawia się od drugiej.
  - Not chosen:
    - stoi zawsze — przy jednej postaci niczego nie zmienia i zajmuje miejsce nowemu graczowi.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-28, „4a”; słów Mariusza na to nie ma.
- 7. Na której mapie otwiera się pas krainy po wybraniu postaci?
  - Answer: na pierwszej, na którą można już wejść, a której ta postać nie przeszła; przy całej drużynie jak dziś.
  - Not chosen:
    - dalej na pierwszej, której nikt nie rozwiązał — mapy przejścia tylko kogoś innego leżą zwykle przed nią, więc na telefonie bywają poza widokiem.
  - Source: doradca dnia za Mariusza, 2026-12-28; słów Mariusza na to nie ma.
- 8. Co z mapami, których wybrana postać nigdy nie rozwiąże?
  - Answer: pas pomija je przy szukaniu miejsca otwarcia, a napis „da wprawę” przy nich nie stoi; liczone z tego samego miejsca, z którego bierze się zdanie karty „Mag nie robi sznurów, więc tej mapy nie rozwiąże.”, żeby oba ekrany się nie rozjechały i żeby kucharz działał bez dopisywania. Gdy żadna mapa nie zostaje, pas otwiera się jak dziś. Słaby punkt: gracz widzi przerywane kółko bez napisu i dopiero strona mapy mówi, dlaczego.
  - Not chosen:
    - bez wyjątku — napis obiecuje magowi wprawę, której nie dostanie, a pas Lasu maga otwiera się zawsze na „Las — polana”.
  - Source: doradca dnia za Mariusza, 2026-12-28, „1a”; słów Mariusza na to nie ma.
- 9. Kiedy pas ustawia się na nowo?
  - Answer: przy każdej zmianie wyboru, także przy powrocie na „Cała drużyna”; potem zostaje tam, gdzie gracz go przewinie. Słaby punkt: kto porównuje dwie postacie na tym samym kawałku pasa, przewija go drugi raz.
  - Not chosen:
    - tylko przy pierwszym wyborze danej postaci, a potem zapamiętane miejsce każdej — więcej stanu, a po przejściu mapy pas może stać na starym miejscu.
  - Source: doradca dnia za Mariusza, 2026-12-28, „2a”; słów Mariusza na to nie ma.
- 10. Kogo zaznacza karta, gdy gracz zmienił w niej postać, a potem otwiera następną mapę?
  - Answer: znów postać wybraną nad mapami. Słaby punkt: kto chce wysłać inną postać na kilka map, przełącza ją za każdym razem albo wybiera ją nad mapami.
  - Not chosen:
    - postać zmienioną w karcie, aż do następnej zmiany nad mapami — ekran pokazuje mapy jednej postaci, a karta wysyła drugą.
  - Source: doradca dnia za Mariusza, 2026-12-28, „3a”; słów Mariusza na to nie ma.
- 11. Kogo zaznacza karta, gdy postaci wybranej nad mapami nie można teraz wysłać?
  - Answer: pierwszą postać w kolejności drużyny, którą można wysłać. Słaby punkt: karta nie pamięta, że na poprzedniej mapie gracz zaznaczył kogoś innego.
  - Not chosen:
    - postać zaznaczoną w karcie ostatnio — to samo zaznaczenie raz trwa przez kolejne mapy, a raz nie, zależnie od tego, czy wybrana postać jest w pętli.
  - Source: doradca dnia za Mariusza, 2026-12-28, „1a” (druga runda pytań); słów Mariusza na to nie ma.
- 12. Kogo zaznacza karta po powrocie na „Cała drużyna”?
  - Answer: postać zaznaczoną w karcie ostatnio przy „Cała drużyna”. Słaby punkt: gra pamięta zaznaczenie, które gracz mógł już zapomnieć.
  - Not chosen:
    - postać wybraną ostatnio nad mapami — gracz właśnie z niej zrezygnował.
    - pierwszą, którą można wysłać — zmienia dzisiejsze działanie karty.
  - Source: doradca dnia za Mariusza, 2026-12-28, „2a” (druga runda pytań); słów Mariusza na to nie ma.

## Context

- Zadanie `zadanie_loop2_nowa_postac_sie_przedstawia.md` dopisuje w tej samej karcie wiersze o regułach, których postać nie wykona. Dotyczą zawsze postaci zaznaczonej w karcie, także wstępnie. Oba cykle zmieniają te same pliki, więc nie idą równolegle.
- Kolejność cykli: ten idzie przed „nowa postać się przedstawia”, jeśli zadanie kucharza (`kucharz_loop2.md`) nie będzie jeszcze scalone.
- Stan już jest w grze: `completedMaps` przy postaci (`src/browser/sim/types.ts`), dla całego konta `solvedMaps`. Zapis gry się nie zmienia.
- Ekran: `src/browser/view/maps-screen.tsx`, `map-catalog.tsx`, `region-strips.tsx`, `strip-lines.ts`, `catalog-lines.ts`, style w `src/browser/maps-screen.css`. Zaznaczenie w karcie: `pickAfter` w `src/browser/view/send-lines.ts`.
- Zdanie „Mag nie robi sznurów, więc tej mapy nie rozwiąże.” daje `cannotMakeSentence` w `src/browser/view/send-lines.ts`. Dziś mag nie rozwiąże 11 map, a u rzemieślnika to zdanie nie stoi przy żadnej (sprawdzone 2026-12-28).
- Mapa rozwiązana przez postać, której nie ma już w drużynie, też jest „rozwiązana, ale nie przez tę postać”.
- Makieta powstała z kopii plików gry. Drużyna i jej przejścia są w niej zmyślone, a napis „da wprawę” stoi w niej także przy mapach, których postać nie rozwiąże; tu obowiązuje pytanie 8.
- Źródła makiety: katalog roboczy makiety w głównym katalogu repozytorium, poza gitem.
- Do obejrzenia przez Mariusza w grze po scaleniu, bez wstrzymywania scalenia: brak napisu „da wprawę” przy mapie, której wybrana postać nie rozwiąże, przełącznik na telefonie oraz to, że po powrocie z wyprawy ekran map znów zaczyna od „Cała drużyna”, co może przeszkadzać komuś, kto prowadzi głównie drugą postać.
- Wybory samego Mariusza to pytania 1 i 2; pozostałe i cały opis przyjął doradca dnia za Mariusza, 2026-12-28.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Zmieniają się:

- D-134 — Where does the player see that a map is solved? — po wybraniu postaci mapa rozwiązana nie przez nią ma osobny znak. Dziś:
  > From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved: its circle on the strip of its region by „✓” and its frame in `positive` (D-331) […] and its row in the lists of the tabs „Co daje” and „Postęp” by its state circle filled (D-325).
- D-331 — How do the strip of a region and the circles of its maps look on the screen Mapy? — dochodzi przerywane kółko z szarym ✓ i bursztynowym „da wprawę”, które stoi też jako nowe użycie `accent` obok D-499, oraz miejsce otwarcia i ponowne ustawienie pasa. Dziś:
  > a solved map's with its frame and its „✓” in `positive`
  >
  > it opens scrolled to the first map of the region that waits. It opens so when the player enters the screen Mapy from another screen, and while the screen Mapy stands it stays where the player left it, a return by „← Mapy” included
- D-325 — What does the screen Mapy show? — dochodzi przełącznik, jego trwanie, licznik i pasek wybranej postaci, znak ○ i „da wprawę” na listach. Dziś:
  > a counter of its solved maps over all its maps in the game's data, those not yet opened included, a bar of that share
  >
  > The tab picked and the text typed live while the screen Mapy stands, under either of its addresses
- D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order? — przy postaci wybranej nad mapami karta otwiera się z nią, a zmiana w karcie trwa do wyjścia ze strony mapy. Dziś:
  > the card opens with the first character of D-54 that takes a pick, and the pick lives while the screen Mapy stands
- D-330 — What is the first of the three clicks from Siedziba to the first map run? — zdanie dostaje wyjątek dla postaci wybranej nad mapami. Dziś:
  > The page of the map picks the first character that can be picked (D-329).
- D-280 — Which screens does the game have, and how does the player move between them? — ten sam wyjątek. Dziś:
  > The page of the map the player opens picks the first character that can be picked (D-329), whichever card the player came from.
- D-272 — Where may a picture of the game stand? — dochodzi obrazek postaci w przełączniku i napis „da wprawę” w `accent` na obrazie krainy. Dziś:
  > as the figure of a character in the header card of Postać, among the tiles of its gear (D-445), on its card on Siedziba and on its tile in the card „Wyślij na wyprawę”
  >
  > every other label in light text

Zostają:

- D-499 — co znaczy bursztyn; użycie na jednym ekranie zapisuje decyzja tego ekranu:
  > means that here the player acts or the game leads the player's eye, and it stands only in the uses this decision names
- D-39 — `positive` „means that something works, is in order or is active now”.
- D-40 — `selected` to „the value chosen in a setting, such as a button of the switch of the pace or a cell of a picker”; taką ramkę ma wybrana pozycja przełącznika.
- D-44 — przyciski ekranu powstają ze wspólnych kontrolek:
  > The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`
- D-42 — „The short labels laid on a darkened picture (D-272) are judged by eye in the game”.
- D-489 — „a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map”.
- D-327 — z czego bierze się zdanie o mapie nie do rozwiązania: „from what the character can do and not from the name of its archetype”; znacznik „✓ rozwiązana” na stronie mapy zostaje.
- D-54 — „The characters of the team stand on its list in the order they were created.”
- D-149 — kłódki i mapy nieotwarte: „from the opening map's first completion it stands with its circle and its page for every character”.
- D-396 — telefon: bez przewijania w bok, cel dotyku co najmniej 48 px na 48 px.

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-28

Wiersze 1–6 powtarzają wybory z pytań; z pytań 1 i 2 odpowiadał Mariusz, na pozostałe doradca dnia za Mariusza. Wiersz 7 wyprowadził agent, a przyjął doradca dnia („3a”).

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gracz wybiera nad mapami całą drużynę albo jedną postać i we wszystkich zakładkach widzi, co przeszła ona, a co tylko ktoś inny; przełącznik stoi od drugiej postaci. | decision | pytania 2, 3 i 6 | znaczki wszystkich postaci przy każdej mapie albo wybór tylko w „Krainach” |
| 2 | Mapa rozwiązana nie przez wybraną postać ma przerywane kółko z szarym ✓, na listach ○, i napis „da wprawę”. | sentence of D-331 | pytanie 1 | obrazek postaci, która ją przeszła |
| 3 | Licznik i pasek krainy liczą przejścia wybranej postaci i mówią, czyje są. | sentence of D-325 | pytanie 4 | licznik całej drużyny nad znakami jednej postaci |
| 4 | Pas krainy otwiera się na pierwszej otwartej mapie, której wybrana postać nie przeszła, a każda zmiana wyboru ustawia go na nowo. | sentence of D-331 | pytania 7 i 9 | pas na pierwszej mapie, której nikt nie rozwiązał, albo stojący w miejscu po zmianie postaci |
| 5 | Mapa, której wybrana postać nigdy nie rozwiąże, nie obiecuje wprawy i nie otwiera pasa; ekran map i karta poznają ją z jednego miejsca. | sentence of D-331 | pytanie 8 | napis „da wprawę” u maga przy mapie na sznury albo osobna lista takich map |
| 6 | Każde otwarcie strony mapy zaznacza w karcie postać wybraną nad mapami, a zmiana w karcie nie zmienia tamtego wyboru. | sentence of D-329 | pytania 5, 10, 11 i 12 | wybór w karcie trwający przez kolejne mapy, jak dziś |
| 7 | Wejście na ekran Mapy zaczyna od „Cała drużyna”. | sentence of D-325 | punkt 1 „To do” | wybór zapamiętany między wejściami |

## Out of scope

- Znacznik „✓ rozwiązana” na stronie mapy: dalej mówi o całej drużynie, a o wprawie wybranej postaci mówi tam karta.
- Pokazywanie, kto przeszedł mapę.
