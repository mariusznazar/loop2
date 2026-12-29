---
title: "loop2: nowa postać się przedstawia, a karta wysyłania mówi, których reguł programu nie wykona"
status: draft
created: 2026-12-28
updated: 2026-12-28
tags: [zadanie]
related: ["the note of the project", "the note of the cook's task", "the note of the cook's dishes task"]
---

## Po co to
- **Jak jest dziś:** po spotkaniu rzemieślnika gracz widzi tylko pasek „Poznano: rzemieślnik”. Nie dowiaduje się, że może nim grać ani czym się różni od maga. Gdy wyśle go z programem maga, postać nie użyje otuliny ani nie zapali ogniska, a gra nie uprzedza o tym przed wejściem.
- **Kto to odczuwa:** gracz przyzwyczajony do maga, przy pierwszym rzemieślniku, a wkrótce przy kucharzu.
- **Co jeśli nic:** gracz gubi się przy każdej nowej postaci i może uznać brak ognia za błąd gry.

# loop2: nowa postać się przedstawia, a karta wysyłania mówi, których reguł programu nie wykona

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Po spotkaniu nowej postaci gra nie mówi graczowi, że może nią grać ani czym różni się ona od maga.
- Przed wejściem na mapę gra nie mówi, których reguł wybranego programu postać nie wykona, więc brak ognia albo otuliny wygląda jak błąd.

### To do

1. **Okno nowej postaci.** Każdy archetyp, którego gracz poznaje na mapie, ma w danych gry własne okno samouczka. Mag go nie ma. Każde okno pojawia się w jednej grze raz, a znów dopiero, gdy gracz przywróci podpowiedzi.
2. **Kiedy okno stoi.**
   - Przy spotkaniu: na ekranie przejścia, od razu gdy gra staje na odkryciu. Po „Rozumiem” gra dalej stoi na pauzie, a pasek „Poznano: …” czeka z „Wznów”.
   - Gdy okno się wtedy nie pokazało, stoi przy następnym wejściu do Siedziby. Dotyczy to gracza, który zna postać sprzed tej zmiany, spotkania w minucie, w której przejście się kończy, i podpowiedzi przywróconych w menu „Konto”, także gdy pasek „Poznano: …” jeszcze stoi.
   - Gdy w tej samej chwili należy się inna podpowiedź: przy spotkaniu najpierw stoi okno, potem krok o odkryciu, a w Siedzibie najpierw kroki pierwszej wizyty, potem okno.
   - Gdy czekają okna dwóch postaci, stoją jedno po drugim, w kolejności archetypów w danych gry.
3. **Wygląd okna.** U góry stoi obrazek postaci, ten sam co na ekranie Postać, bez założonych rzeczy. Pod nim mały nagłówek „Nowa postać”, tytuł z nazwą archetypu, jedno zdanie, trzy punkty i przycisk „Rozumiem”.
4. **Tekst rzemieślnika**, tytuł „Rzemieślnik”:
   > Od teraz możesz grać też rzemieślnikiem.
   > 1. **Tylko on** robi broń, narzędzia i ubrania, wydobywa rudę i kuje przy piecu. Co zrobi, mogą nosić też inne postacie.
   > 2. **Nie rzuca czarów.** Zamiast otuliny grzeje go ognisko i ubranie, które sam robi. Ogień krzesze krzesiwem z kamienia i patyka; kamienie leżą na mapach Zbocza. Ognisko rozpali też latarenką od maga.
   > 3. **Zakładasz go w Siedzibie:** kliknij „+ nowa postać” i wybierz rzemieślnika. Program maga trzeba dla niego zmienić.
5. **Tekst kucharza**, tytuł „Kucharz”:
   > Od teraz możesz grać też kucharzem.
   > 1. **Tylko on** będzie gotował. Potrawy dojdą w jednej z następnych zmian gry.
   > 2. **Nie rzuca czarów** i nie robi broni, narzędzi ani ubrań. Zamiast otuliny grzeje go ognisko i założone ubranie. Ognisko rozpala latarenką od maga.
   > 3. **Zakładasz go w Siedzibie:** kliknij „+ nowa postać” i wybierz kucharza. Program maga trzeba dla niego zmienić.
   - Gdy przy starcie cyklu potrawy kucharza są już w grze, punkt 1 brzmi: „**Tylko on** gotuje przy ognisku potrawy, które może zjeść każda postać.” Gdy wchodzą później, zmienia go zadanie `the task of the cook's dishes` razem ze swoim punktem 11, bo D-482 każe poprawić nieprawdziwe zdanie samouczka w tej samej zmianie.
6. **Karta „Wyślij na wyprawę”** podaje reguły wybranego programu, których wybrana postać nie wykona na tej mapie. Stoją w kolorze ostrzeżenia, po „Wejdzie: …” i dzisiejszych ostrzeżeniach, a przed przyciskiem. Przykład dla programu maga u rzemieślnika:
   > Ala nie wykona 3 z 17 reguł tego programu:
   > Zapal — ognisko → Skrzesaj — ognisko, potrzebne krzesiwo, albo Rozpal latarenką — ognisko, potrzebna latarenka
   > Iskra — robi to mag
   > Otul — robi to mag
   - Powody i ich kolejność są te same, które gra pokazuje przy regule w przejściu (D-310): „nie działa w tej wersji: …”, „jeszcze nieodkryte: …”, „robi to …”, „gałąź niewykupiona”, „wygaszone na tej mapie”.
   - Wiersze stoją w kolejności programu. Ta sama czynność z tym samym celem i powodem stoi raz, a licznik w pierwszym zdaniu liczy każdą regułę.
   - Wiersz zaczyna się nazwą tego, czego dotyczy powód: czynności z celem albo warunku. Z warunku złożonego podaje tylko tę część, której postać nie może użyć. Gdy ten sam powód mają i czynność, i warunek, podaje czynność.
   - Przy jednej regule zdanie i dopisek z punktu 8 mają formę „1 z 1 reguły”.
   - Grupa, której warunku postać nie może użyć, ma jeden wiersz, „Grupa „{nazwa}” — {powód}”, a licznik liczy wszystkie jej reguły.
   - Chwilowy brak nie jest takim powodem: brak rzeczy w plecaku, energii albo niespełniony warunek niczego tu nie dodaje.
   - Gdy postać może wykonać każdą regułę, nic nie dochodzi.
7. **Zamiennik** ma tylko rozpalanie ognia, przy powodzie „robi to …”. Pozostałe czynności mają sam powód.

   | Reguła programu | Mag | Rzemieślnik | Kucharz |
   |---|---|---|---|
   | Zapal — ognisko | — | Skrzesaj — ognisko, potrzebne krzesiwo, albo Rozpal latarenką — ognisko, potrzebna latarenka | Rozpal latarenką — ognisko, potrzebna latarenka |
   | Zapal — {rzecz} | — | Skrzesaj — {rzecz}, potrzebne krzesiwo | sam powód |
   | Skrzesaj — ognisko | Zapal — ognisko | — | Rozpal latarenką — ognisko, potrzebna latarenka |
   | Skrzesaj — {rzecz} | Zapal — {rzecz} | — | sam powód |
   | Rozpal latarenką — ognisko | Zapal — ognisko | — | — |

   - Zamiennik stoi także wtedy, gdy gracz go jeszcze nie odkrył.
   - Gdy program ma już regułę z którymś zamiennikiem, którą ta postać może wykonać, wiersz podaje sam powód.
   - Zamiennik, którego na tej mapie nie da się użyć, nie stoi: gdy mapa go wygasza albo gdy nie da się na nią wnieść krzesiwa lub latarenki, jak na „Las — matecznik”, na którą nie wnosi się niczego. Gdy zostaje drugi, stoi drugi, a gdy żaden, sam powód.
8. **Pasek na dole telefonu** dostaje pod nazwą programu dopisek w kolorze ostrzeżenia, np. „nie wykona 3 z 17 reguł”. Bez takich reguł pasek wygląda jak dziś.

### Acceptance criteria

- Przejście mapy z tym samym programem i ziarnem daje ten sam wynik co przed zmianą.
- Wejście na mapę, ocena na 12 ziarnach i pętla działają także wtedy, gdy karta podaje takie reguły.
- Powód, który podaje karta, jest taki sam jak w przejściu tej samej postaci, z tym samym programem i na tej samej mapie. Wiersz z zamiennikiem powodu nie podaje.
- Archetyp poznawany na mapie, który nie ma w danych okna, nie przechodzi testów.

### Questions to settle

- 1. Jak gra przedstawia nową postać?
  - Answer: Krótkie okno przy poznaniu postaci: kto to jest, co umie tylko on, czego nie umie i że zakłada się go w Siedzibie. Dostaje je każda nowa postać, także kucharz.
  - Not chosen:
    - Sam opis przy zakładaniu postaci.
  - Source: Mariusz, 2026-12-28, wybór a, przez doradcę dnia; „Rzemieślnik nie ma żadnego samouczka. Po jego spotkaniu gracz nie wie, że to nowa postać, którą może grać, czym się różni od maga itp”
- 2. Skąd gracz wie, że postać nie wykona części programu?
  - Answer: Karta „Wyślij na wyprawę” mówi przed wejściem, których reguł wybranego programu postać nie wykona i co ma zamiast nich, np. „Zapal → Skrzesaj, potrzebne krzesiwo”. Zasady gry zostają bez zmian.
  - Not chosen:
    - Krzesiwo na start dla nowego rzemieślnika.
  - Source: Mariusz, 2026-12-28, wybór a, przez doradcę dnia; „Jako gracz, ktory przyzwyczaił się do maga i mam program z otuliną i zapalaniem ogniska i jak zaczynam rzemieślnikiem to mam mindfucka, że nie mogę ani użyć otuliny, ani zapalić ogniska inaczej.”
- 3. Kiedy okno stoi, gdy gracz poznał postać wcześniej albo przywrócił podpowiedzi?
  - Answer: a — przy spotkaniu, a kto go wtedy nie zobaczył, dostaje je przy następnym wejściu do Siedziby. Słaby punkt: kto zna postać, raz zobaczy zbędne okno.
  - Not chosen:
    - b — tylko przy spotkaniu — obecni gracze nie dowiedzą się niczego o rzemieślniku.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „3a”
- 4. Jak wygląda okno i co mówi?
  - Answer: a — okno z obrazkiem postaci, trzema punktami i „Rozumiem”, z tekstami z punktów 4 i 5 „To do”. Słaby punkt: na niskim telefonie okno może się przewijać. Teksty przyjęte ze zmianą: punkt 2 mówi, czym postać się grzeje zamiast otuliny.
  - Not chosen:
    - b — to samo bez obrazka — gracz nie widzi, kogo spotkał.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „4a”; „Zamiast otuliny grzeje go ognisko i ubranie, które sam robi.”
- 5. Które powody niewykonania reguły podaje karta?
  - Answer: a — wszystkie, tymi samymi słowami co w przejściu. Słaby punkt: więcej tekstu na karcie także u maga.
  - Not chosen:
    - b — tylko czynności innego archetypu — program z niekupioną gałęzią dalej zawodzi bez uprzedzenia.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „5a”
- 6. Co karta podaje zamiast reguły?
  - Answer: a — tylko inny sposób na ogień, reszta ma sam powód. Słaby punkt: przy otulinie karta nie mówi, jak inaczej się ogrzać; mówi to okno postaci.
  - Not chosen:
    - b — także rady, np. „Otul → załóż ubranie” — każdą trzeba wymyślić i poprawiać przy zmianach gry.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „6a”
- 7. Czy pasek na dole telefonu też uprzedza?
  - Answer: a — tak, krótkim dopiskiem. Słaby punkt: pasek jest o wiersz wyższy.
  - Not chosen:
    - b — bez zmian — na telefonie można wejść bez uprzedzenia.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „7a”

- 8. Czy karta radzi krzesiwo albo latarenkę na mapie, na którą nie da się ich wnieść?
  - Answer: Nie, stoi wtedy sam powód.
  - Not chosen:
    - Zamiennik zawsze — na „Las — matecznik” rada jest nie do wykonania, bo D-560 mówi: „on a map that lets nothing of the backpack in, as Las — matecznik, the craftsman lights no fire”.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „8a”

## Context

- Cykl tego zadania idzie po scaleniu `the task of the cook`, bo okno i karta używają latarenki i czynności „Rozpal latarenką — ognisko”.
- Podpowiedzi samouczka z ich momentami stoją w `src/browser/sim/data/hints.ts`; okna rysuje `src/browser/view/tutorial-layer.tsx`, a o kolejności decyduje `src/browser/view/tutorial-tracker.ts`.
- Powód, dla którego postać nie wykona reguły, liczy dziś `outsideReason` w `src/browser/sim/understanding.ts`, w przejściu mapy. Zestaw umiejętności bierze z postaci w przejściu (`reachOf`), więc karta potrzebuje go dla postaci wybranej w karcie.
- Kartę rysują `src/browser/view/send-card.tsx` i `src/browser/view/send-lines.ts`, a pasek telefonu `src/browser/view/maps-phone-bar.tsx`.
- W programach wzorcowych gry rzemieślnik nie umie najwyżej 4 różnych czynności jednego programu (sprawdzone 2026-12-28), więc lista na karcie jest krótka.

- Zadanie `the task of the screen of a character's maps` zmienia w tej samej karcie wstępne zaznaczenie postaci. Styk: wiersze o regułach i dopisek na pasku telefonu zawsze dotyczą postaci zaznaczonej w karcie, także wstępnie. Oba cykle zmieniają te same pliki, więc nie idą równolegle.
- Do obejrzenia przez Mariusza w grze po scaleniu, bez wstrzymywania scalenia: wygląd okna nowej postaci i teksty rzemieślnika oraz kucharza, na komputerze i na telefonie.
- Pokazane okna wchodzą do listy pokazanych podpowiedzi w zapisie gry (`hints.shown`, `src/browser/sim/saved-game.ts`), której wartości wczytanie sprawdza z danymi podpowiedzi.
- Ubranie nosi każda postać: archetyp nie ogranicza rzeczy (D-120).

- Cały opis przyjął doradca dnia za Mariusza, 2026-12-28; wybory samego Mariusza to pytania 1 i 2.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Zmieniają się:

- D-482 — How does the game teach a new player? — dochodzi okno archetypu: przy spotkaniu, a niepokazane albo przywrócone przy następnym wejściu do Siedziby. Dziś:
  > a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition and when a part of the game first opens, such as the skills, with a button that leads into that part
  >
  > Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment
- D-272 — Where may a picture of the game stand? — dochodzi obrazek postaci u góry okna nowej postaci. Dziś:
  > at the top of the page of a map and at the top of a window of the tutorial that opens a new part of the game. A figure of a character stands with no clearing under it, on the flat background of its area.
- D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order? — dochodzą reguły, których postać nie wykona, po ostrzeżeniach, i dopisek na pasku telefonu. Dziś:
  > „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warnings of D-188 and D-327, the main button „Wejdź jako {imię} →”
  >
  > a bar pinned at the bottom of the screen stands on the page at all times, with the name and the program of the picked character and „Wejdź →” in the main look
- D-528 — kiedy wracają przywrócone podpowiedzi — okno nowej postaci wraca przy następnym wejściu do Siedziby, nie od razu na otwartej Siedzibie ani przy stojącym pasku „Poznano: …”; zdanie o momencie, który trwa, dostaje ten wyjątek.
  > A moment that lasts when the player brings the hints back (D-280), such as a discovery whose band still stands on the screen, is the next occurrence of that moment (D-482), so its step stands at once.

Zostają:

- D-122 — odkrycie zatrzymuje przejście i daje pasek „Poznano: {archetyp}.”; gdy przejście kończy się w tej samej minucie, zamiast paska stoi okno końca:
  > When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza”
- D-541 — jak archetyp wchodzi do gry:
  > From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account (D-52).
- D-310 — słowa i kolejność powodów:
  > A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order.
- D-120 — co archetyp otwiera postaci:
  > An archetype opens character skills, not actions
- D-126, D-127 — reguły i grupy spoza umiejętności postaci gra pomija:
  > The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule
- D-526 — jedna podpowiedź naraz; kolejność dwóch równoczesnych podaje punkt 2 „To do”:
  > One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts
- D-529 — okno samouczka zabiera dostęp do reszty strony, a Escape go nie zamyka.
- D-530 — teksty samouczka bez słów zależnych od płci postaci i gracza:
  > the text holds no word that changes with the sex of the character or of the player
- D-560 — kto czym rozpala ogień, w brzmieniu po zadaniu kucharza.
- D-206 — starsze zapisy — zostaje.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-28

Wiersze powtarzają wybory z pytań 1 i 3–7. Wybór 1 jest Mariusza, pozostałe przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Każdą postać poznaną na mapie przedstawia jej własne okno: przy spotkaniu, a gdy się wtedy nie pokazało, przy następnym wejściu do Siedziby. | decision | pytania 1 i 3 | okno tylko przy spotkaniu, więc nikt, kto zna rzemieślnika, go nie zobaczy |
| 2 | U góry okna nowej postaci stoi jej obrazek. | sentence of D-272 | pytanie 4 | obraz obozu, jak w oknie umiejętności |
| 3 | Karta „Wyślij na wyprawę” podaje przed wejściem każdą regułę programu, której postać na pewno nie wykona, z powodem w tych samych słowach co w przejściu. | decision | pytania 2 i 5 | tylko czynności innego archetypu |
| 4 | Zamiennik karta podaje tylko dla rozpalania ognia. | sentence of the decision of row 3 | pytanie 6 | rady w innych sprawach, np. ubranie zamiast otuliny |
| 5 | Pasek na dole telefonu mówi, ilu reguł programu postać nie wykona. | sentence of D-329 | pytanie 7 | pasek bez uprzedzenia, jak przy ostrzeżeniach o plecaku |

## Out of scope

- Program wybierany na ekranie Postać i programy obozowe.
- Zmiana zasad gry, w tym krzesiwo na start.
