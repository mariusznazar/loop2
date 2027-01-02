---
title: "loop2: obraz obozu w Siedzibie, bez budowli"
status: draft
created: 2027-01-02
updated: 2027-01-02
tags: [zadanie]
related: ["the project's note", "the note on the camp picture", "the list of ideas"]
---

## Po co to

- **Jak jest dziś:** na górze Siedziby postacie stoją w rzędzie przy ognisku, które pali się zawsze. O pracy w obozie mówi tylko tekst na kartach.
- **Kto to odczuwa:** Mariusz przy graniu, 2027-01-02: „ej, a gdzie jest graficzna reprezentacja tego co się dzieje w obozie?”.
- **Co jeśli nic:** praca w obozie działa, ale jej nie widać, a zgaszonego ogniska nie widać na obrazku.

# loop2: obraz obozu w Siedzibie, bez budowli

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Na górze Siedziby postacie stoją w rzędzie przy ognisku, które pali się zawsze. Co naprawdę dzieje się w obozie, mówi tylko tekst na kartach, więc gracz nie widzi, kto co robi, czyja praca stoi ani że ognisko zgasło.
- Gracz ma to zobaczyć na jednym obrazie. Zmienia się tylko wygląd: zasady obozu, czasy, liczby i zapis gry zostają takie, jakie są.

### To do

1. **Miejsce.** Na górze Siedziby, w miejscu dzisiejszego paska, stoi obraz całego obozu: polana w lesie. Reszta ekranu zostaje w tej samej kolejności, niżej.
   - Obraz ma około 336 × 160 pikseli rysunku. W układzie komputera stoi w podwójnej wielkości, ze zbliżeniem po prawej. W układzie telefonu stoi w większej z dwóch wielkości, pojedynczej albo podwójnej, która mieści się w szerokości strony, a zbliżenie otwiera się pod nim. Przy stronie szerokiej na 360 pikseli jest to pojedyncza, z całym obrazem i bez przewijania w bok.
   - Obraz ma zawsze pełne dzienne światło, bez pogody.
2. **Co stoi w obozie.** Ognisko, pień do siedzenia i skrzynka, która wygląda tak samo przy każdej zawartości.
3. **Ogień.** Ognisko na obrazie to ognisko obozu: pełny płomień, mały przez ostatnie 60 minut palenia, a zgaszone wygląda tak jak na scenie wyprawy: cały rysunek wyszarzony i nieruchomy. Żar po zgaśnięciu wygląda jak zgaszone ognisko.
   - W nowej grze ognisko jest zgaszone, aż ktoś je rozpali.
4. **Postacie.** Na obrazie są wszystkie postacie, które są w obozie, także te, których pętla czeka na komplet rzeczy, każda w tym, co ma na sobie. Postaci w podróży, na wyprawie i w przejściu pętli na nim nie ma.
   - Postać, która coś robi, pokazuje przy ognisku ruch tej czynności, ten sam co na scenie wyprawy. Dotyczy to każdej czynności programu obozowego: jedzenia, trzech sposobów rozpalania, dokładania opału, wytwarzania, gotowania zwykłego i w garnku oraz oprawiania tuszy. Potrawę gotuje się przy ognisku, w garnku trzymanym w ręce.
   - Na początku czynności, która bierze coś ze skrzynki, postać podchodzi do skrzynki i wraca na miejsce, w kilka sekund. To sam obraz: czas pracy ani chwila zabrania rzeczy się nie zmieniają. Przy wejściu na Siedzibę w środku czynności postać od razu pracuje na swoim miejscu.
   - Postać, której linia na karcie mówi „praca stoi”, siedzi z małym wykrzyknikiem nad głową. Postać, która nic nie robi, siedzi bez znaku.
   - Postać trzyma swoje miejsce, dopóki jest w obozie i strona jest otwarta; zwolnione bierze następna przychodząca. Po przeładowaniu strony miejsca idą w kolejności z zakładki „Drużyna”.
   - Miejsc jest 16. Gdy postaci jest więcej, stoją częściowo jedna za drugą i dalej da się je wybrać.
5. **Zbliżenie.** Kliknięcie albo dotknięcie postaci pokazuje jej zbliżenie: fragment obrazu 4 razy większy niż rysunek, imię, archetyp, tę samą linię „W obozie …” co na karcie postaci, strzałki „‹” i „›” do poprzedniej i następnej postaci w obozie, w kolejności z zakładki „Drużyna” i w kółko, oraz odnośnik „Postać →” do ekranu tej postaci, a na telefonie też „✕”.
   - Zbliżenie idzie za postacią i pokazuje wycinek około 84 × 51 pikseli rysunku, czyli 336 × 204 na ekranie, także na telefonie szerokim na 360 pikseli, bez ściskania.
   - Na obrazie wybraną postać wskazuje strzałka nad głową, a gdy jej praca stoi, strzałka stoi nad wykrzyknikiem; imion na obrazie nie ma.
   - Kliknięcie albo dotknięcie wybiera najbliższą postać, najwyżej 24 piksele strony od jej figury; dalej nic się nie dzieje. Strzałki „‹” i „›” mają na telefonie pole dotyku co najmniej 48 × 48 pikseli. Kliknięcie w ognisko, pień albo skrzynkę, z dala od postaci, nic nie robi.
   - Na komputerze po wejściu na Siedzibę zbliżenie pokazuje pierwszą postać w obozie, a na telefonie jest zamknięte. Wybór trwa do wyjścia z Siedziby, także przy zmianie zakładki.
   - Gdy w obozie nie ma nikogo, na komputerze w miejscu zbliżenia stoi „W obozie nie ma nikogo.”, a na telefonie nic. Gdy ktoś wtedy wróci, na komputerze zbliżenie od razu go pokazuje, a na telefonie zostaje zamknięte.
   - Gdy wybrana postać opuszcza obóz, na komputerze zbliżenie przechodzi na następną, a na telefonie się zamyka.
   - Przy jednej postaci w obozie strzałek „‹” i „›” nie ma.
6. **Klawiatura, czytnik i ruch.** Każdą postać na obrazie da się wybrać klawiaturą, a czytnik czyta jej imię i linię tego, co robi; sam rysunek jest dla niego ukryty. Przy systemowym ograniczeniu ruchu postacie i ogień stoją nieruchomo na swoich miejscach, bez chodzenia do skrzynki. Obraz nie błyska.
7. **Samouczek.** Okna samouczka, które otwierają nową część gry, zachowują dzisiejszy pasek jako obrazek, z ogniskiem, które pali się zawsze, i postaciami w ubraniu startowym.
8. **Opisy.** Decyzje, hasło słownika, niezmiennik i przewodnik z „Decisions in play” mówią po zmianie to, co gra robi.

### Acceptance criteria

- Przy 12 postaciach w obozie i stronie szerokiej na 360 pikseli strona nie przewija się w bok, a każdą postać da się wybrać samym dotykiem, wprost na obrazie albo strzałkami.
- Po powrocie do gry obraz pokazuje obóz taki, jaki jest po doliczeniu nieobecności, bez odtwarzania tego, co minęło.
- Gdy w obozie jest jedna pracująca postać, a reszta jest na mapach, obraz dalej wygląda na obóz, a nie na pustą polanę.
- Zapis gry ma ten sam kształt co przed zmianą.
- Wynik jest sprawdzony w uruchomionej grze, a opis prośby o scalenie pokazuje zrzuty: obóz z palącym się ogniskiem i kilkoma różnymi czynnościami; obóz ze zgaszonym ogniskiem i postaciami, których praca stoi; 12 postaci na telefonie; zbliżenie na komputerze i na telefonie; obóz z jedną pracującą postacią. Mariusz ocenia wygląd z tych zrzutów i w grze, a scalenie na to nie czeka.

### Questions to settle

- 1. Gdzie w Siedzibie stoi widok obozu?
  - Answer: Na samej górze, w miejscu paska. Słaby punkt: karty postaci schodzą niżej.
  - Not chosen:
    - Osobna zakładka „Obóz”, a pasek zostaje — w pasku ognisko dalej płonie, gdy w zakładce już zgasło.
  - Source: doradca dnia według rekomendacji, niepotwierdzone przez Mariusza, 2027-01-02, notatka zadania: „1. obraz na górze Siedziby, w miejscu paska”
- 2. Co się dzieje po kliknięciu postaci?
  - Answer: Zbliżenie obok obrazu, a na telefonie pod nim. Słaby punkt: na telefonie spycha karty, dopóki się go nie zamknie.
  - Not chosen:
    - Obraz sam przybliża się do postaci — reszta obozu znika, aż gracz wróci.
  - Source: doradca dnia według rekomendacji, niepotwierdzone przez Mariusza, 2027-01-02, notatka zadania: „2. zbliżenie obok obrazu, na telefonie pod nim”
- 3. Jak zmieścić cały obóz na ekranie telefonu?
  - Answer: Cały obóz naraz, z małymi postaciami. Słaby punkt: w tłoku trudniej trafić palcem.
  - Not chosen:
    - Obraz dwa razy większy, przesuwany w bok — widać tylko połowę obozu, a D-396 potrzebuje nowego wyjątku.
  - Source: doradca dnia według rekomendacji, niepotwierdzone przez Mariusza, 2027-01-02, notatka zadania: „3. cały obóz naraz, z małymi postaciami”
- 4. Gdzie leży obóz?
  - Answer: Polana w lesie. Słaby punkt: wygląda podobnie do pierwszych map.
  - Not chosen:
    - Pod starymi drzewami — pnie zabierają miejsce.
    - Poręba ze stosem drewna — stos stoi w miejscu na przyszłe budowle.
  - Source: doradca dnia według rekomendacji, niepotwierdzone przez Mariusza, 2027-01-02, notatka zadania: „4. polana w lesie”
- 5. Jak widać, że praca postaci stoi?
  - Answer: Wykrzyknik nad głową, a powód w zbliżeniu. Słaby punkt: gdy ognisko zgaśnie, ma go prawie każdy.
  - Not chosen:
    - Bez znaku — postać, która stoi, wygląda jak ta bez programu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „6 a” w `obraz_obozu_loop2.md`
- 6. Czy postać podchodzi do skrzynki?
  - Answer: Tak, na początku czynności, tylko na obrazie. Słaby punkt: rzeczy naprawdę schodzą ze skrzynki dopiero na końcu pracy.
  - Not chosen:
    - Nie — obóz prawie się nie rusza.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „7 a” w `obraz_obozu_loop2.md`
- 7. Co z obrazkiem w oknach samouczka?
  - Answer: Zostaje dzisiejszy pasek. Słaby punkt: w grze są dwa rysunki obozu.
  - Not chosen:
    - Wycinek nowego obrazu — w oknie mogłoby stać zgaszone ognisko i tłum postaci.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „9 a” w `obraz_obozu_loop2.md`
- 8. Czy szczegóły z pliku pytań, bez kuchni, są przyjęte?
  - Answer: Tak; stoją w „To do” 1, 3, 4, 5 i 6. Słaby punkt: na telefonie zbliżenie trzeba odkryć samemu.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „11 a” w `obraz_obozu_loop2.md`
- 9. Co widać w nowej grze, zanim ktoś pierwszy raz rozpali ognisko obozu?
  - Answer: Ognisko zgaszone, aż gracz je rozpali. Słaby punkt: nowy gracz wita się z zimnym obozem, a okna samouczka pokazują ogień.
  - Not chosen:
    - Płonie do pierwszego rozpalenia — obraz kłamie, a zapis gry musi pamiętać, czy ktoś już rozpalał.
  - Source: doradca dnia, niepotwierdzone przez Mariusza, 2027-01-02, „9 a”
- 10. Czy postać na obrazie może mieć na telefonie pole dotyku mniejsze niż 48 × 48 pikseli i jak daleko od niej dotknięcie jeszcze ją wybiera?
  - Answer: Tak. Dotknięcie bierze najbliższą postać, najwyżej 24 piksele strony od jej figury, a strzałki „‹” i „›” mają pełne 48 i dojdą do każdej. Zmienia D-396. Słaby punkt: w tłoku można trafić w sąsiada.
  - Not chosen:
    - Pełne 48 × 48 dla każdej postaci — 16 postaci trzeba rozstawić po całej polanie, z dala od ogniska.
  - Source: doradca dnia, niepotwierdzone przez Mariusza, 2027-01-02, „10 a”
- 11. Czy postać trzyma swoje miejsce przy ognisku, gdy inna wyjdzie z obozu?
  - Answer: Tak, dopóki jest w obozie i strona jest otwarta. Słaby punkt: po przeładowaniu strony układ może być inny.
  - Not chosen:
    - Miejsca zawsze według kolejności — po każdym wyjściu reszta się przesuwa.
  - Source: doradca dnia, niepotwierdzone przez Mariusza, 2027-01-02, „11 a”
- 12. Jak wygląda zgaszone ognisko?
  - Answer: Tak jak na scenie wyprawy, wyszarzone i nieruchome; zastępuje to „szare, zimne kamienie” ze szczegółów pytania 8. Słaby punkt: widać szary płomień, nie same kamienie.
  - Not chosen:
    - Nowy rysunek, krąg z wypalonym drewnem bez płomienia — obóz i wyprawa różnią się, chyba że zmieni się też scena i D-316.
  - Source: doradca dnia, niepotwierdzone przez Mariusza, 2027-01-02, „12 a”
- 13. Czy szczegóły dopisane przy tym doprecyzowaniu są przyjęte: wygląd żaru, strzałki w kółko i ich brak przy jednej postaci, wybór trwający do wyjścia z Siedziby, brak spaceru do skrzynki przy wejściu w środku czynności, zbliżenie na kogoś, kto wraca do pustego obozu, i jego wielkość 336 × 204 piksele?
  - Answer: Tak, wszystkie; stoją w „To do” 3, 4 i 5. Słaby punkt: na telefonie otwarte zbliżenie jest trochę wyższe niż na makiecie.
  - Source: doradca dnia, niepotwierdzone przez Mariusza, 2027-01-02, „13 a”

## Context

- Zlecenie: Mariusz, 2027-01-02, 10:03, „a”, czyli tak, na pytanie doradcy dnia, czy przywrócić obraz obozu teraz w wersji bez budowli. W pytaniu stało: cały obóz na jednym obrazie, ognisko gaśnie razem z prawdziwym, każda postać pokazuje ruchem, co robi, kliknięcie ją przybliża; zmienia się tylko wygląd, bez nowej mechaniki; wygląd ustala doradca według makiet, a Mariusz ogląda go gotowego w grze.
- Wcześniejszy, odłożony opis z kuchnią: the note on the camp picture.
- Makiety: katalog z makietami w prywatnych notatkach autora, pliki `1-gdzie-stoi-oboz.png`, `2-klikniecie-postaci.png`, `3-kilkanascie-postaci.png`, `4-stany-i-tlo.png`. Kuchni, jej daszku i przerywanych ramek na budowle się nie rysuje.
- Dzisiejszy pasek rysują `src/browser/view/camp.tsx` i `src/browser/view/camp-picture.ts`; ten sam pasek bierze okno samouczka, `src/browser/view/tutorial-picture.tsx`.
- Stan obozu: `state.camp` z `campfireMinutes`, żarem i wpisem każdej postaci (`current`, `stop`); linię na karcie pisze `campLine` w `src/browser/view/camp-lines.ts`, a kto jest w obozie, mówi `inCamp` w `src/browser/view/character-status.ts`.
- Zamkniętą listę czynności programu obozowego trzyma `CAMP_ACTIONS` w `src/browser/sim/data/camp-programs.ts`. Każda z nich ma już ruch w `PLAYS` (`src/browser/sim/data/movements.ts`) i każdy z tych ruchów się powtarza, więc czynność trwająca wiele prawdziwych minut ma co pokazywać.
- Mały płomień sceny wyprawy zaczyna się przy 20 minutach (`SCENE_FIRE.low.lastMinutes` w `src/browser/sim/data/scene.ts`); w obozie jest to 60 minut, bo opał pali się tam 12 razy dłużej (D-1007).
- Pień do siedzenia jest już w grze jako własny rysunek, `assets/sprites/fed-log.png`. Pozy siedzącej postaci w grze nie ma; wśród rysunków nóg jest zgięta (`bent` w `src/browser/sim/data/figure-parts.ts`), z której taką pozę da się złożyć.
- Minuta w obozie trwa minutę prawdziwego czasu (D-1002).
- Obok trwają dwa zadania: „poprawić nieaktualne opisy w fundamencie” (`zadanie_loop2_nieaktualne_opisy_fundamentu.md`) i „zmierzyć grę na nowo po projektach 3, 6 i 7” (`zadanie_loop2_pomiary_po_projekcie_3.md`). Co może ruszyć i tamto, i to, stoi w „Decisions in play”, pod „Wspólne z zadaniami obok”.
- Opis, z odpowiedziami 9–13 i ustaleniami, przyjął doradca dnia 2027-01-02 („14 a, 15 a”), niepotwierdzone przez Mariusza.
- Nowe decyzje dostają numery od D-1690. Zadanie pomiarów ma D-1665–D-1669.
- Zmiana nie rusza zasad gry ani map, więc nie wymaga pomiaru balansu.

## Questions carried to cycle

- Czym rysować obraz i zbliżenie: elementami strony, jak pasek, czy płótnem sceny wyprawy. Nowej biblioteki do rysowania nie ma (D-550). Obraz stoi na ekranie długo, także na telefonie, więc cykl sprawdza, ile kosztuje przy 12 postaciach, i podaje to w prośbie o scalenie.
- Gdzie dokładnie stoi 16 miejsc, ognisko, pień i skrzynka: według makiet, tak żeby postać pracująca przy ognisku była do niego zwrócona.

## Human actions

none

## Decisions in play

Zmieniają się:

- (new, D-1690) — co pokazuje obraz obozu na górze Siedziby: „To do” 1–4 i 6. Decyzja nazywa też, co obraz pamięta poza stanem gry: poprzedni odczyt stanu, z którego wie, że czynność właśnie się zaczęła, gdzie stoi idąca postać i które miejsce zajmuje każda postać.
- (new, D-1691) — jak gracz ogląda jedną postać obozu z bliska: „To do” 5 i 6, z wybraną postacią jako pamięcią ekranu.
- D-389 — „The picture band at the top of Siedziba stands across the content, about 96 px high” oraz „its campfire burns always and is no campfire of the game state; and it is a picture, not a control, taking no click and no key” → na Siedzibie pasek zastępuje obraz obozu; to, co D-389 mówi o pasku, dotyczy już tylko obrazka w oknach samouczka.
- D-502 — „Siedziba shows from the top the picture band of the camp (D-389)” → od góry obraz obozu ze zbliżeniem; reszta kolejności bez zmian.
- D-272 — „in a band at the top of Siedziba” → obraz obozu na górze Siedziby i jego zbliżenie; „The picture at the top of a window of the tutorial that opens a new part of the game is the middle of the band of Siedziba” → obrazek zostaje ten sam, ale nie jest już środkiem paska Siedziby.
- D-271 — „the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are” → ta polana zostaje w oknach samouczka, a obraz obozu składa się z rysunków, które gra już ma, i z własnych; nowa paczka nie dochodzi.
- D-540 — „the figure of the scene, of the picture band of Siedziba and of the screen Postać” → zamiast paska obraz obozu.
- D-445 — „the same picture as that character in the picture band of Siedziba (D-389), at twice its size” → figura na ekranie Postać zostaje bez zmian, zmienia się tylko to, do czego zdanie ją porównuje.
- D-396 — „Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide” → dochodzi wyjątek: postać na obrazie obozu może mieć mniejsze pole dotyku; dotknięcie bierze najbliższą, a do każdej prowadzą strzałki, które trzymają 48 × 48.
- D-532 — „Besides the sources D-04 names, the browser view draws the game only from these memories” → dochodzą pamięci obrazu obozu, nazwane w D-1690 i D-1691.
- D-421 — „the animation of the frames of the sprites of the picture band, whose keyframes the screen Postać uses too” → zmienia się tylko wtedy, gdy ta animacja przestaje służyć paskowi.
- Hasło słownika „at the camp” — „the picture band at the top of the headquarters with the characters drawn in it, of which it holds only the first that fit — `campDrawing`” → uwaga „Not” traci sens, bo obraz ma wszystkie postacie z obozu.
- Niezmiennik `loop2-container-sprites` — „the picture band's drawing” → także rysunki obrazu obozu.
- `guidelines/styleguide-browser-view.md`, sekcja „The screen Siedziba”: pas obozu → obraz, zbliżenie i znak postoju. Skill `loop2-scene-art`, obie kopie: „the picture band at the top of Siedziba” → obraz obozu.

Zostają i wiążą:

- D-349 — „The scene has two sizes, one and two times its frame” i „the game keeps no fractional scale of it”; obraz trzyma te same dwie skale, a zbliżenie całkowitą, czterokrotną.
- D-316 — „burning with a fire that moves or extinguished, the same picture in `grayscale(1) brightness(0.55)` and without motion”; stąd wygląd zgaszonego ogniska.
- D-317 — „The scene follows the system's setting for reduced motion: the frames stand still” i „The scene shows no flash of its whole area.”
- D-321 — „The scene is a picture, not a control: a click on it does nothing”; dotyczy sceny wyprawy i zostaje. Obraz obozu kliknięcie przyjmuje.
- D-415 — „A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human”.
- D-447 — „The card of a character on Siedziba shows that same line, always”; zbliżenie powtarza jej część „W obozie …”.
- D-550 — „no other graphics library stands in the game”.
- D-711 i D-720 — ruchy czynności opisane w danych; obraz pokazuje te same.
- D-992 — lista czynności programu obozowego.
- D-1002 — „At the camp one game minute passes in one real minute”.
- D-1004 — „Where it has nothing to eat, or the common campfire of the camp does not burn, its work stops until there is food and fire again”.
- D-44 — strzałki, „Postać →” i „✕” ze wspólnych kontrolek.
- D-54 — kolejność postaci.

Wspólne z zadaniami obok:

- **D-532 i D-04** — jedyne decyzje, których treść ruszają oba zadania. „Nieaktualne opisy” zamieniają zamkniętą listę pamięci w D-532 na warunek: widok może rysować z pamięci, którą „nazywa decyzja tej rzeczy”. Jeśli tamto zadanie scali się pierwsze, to zadanie nie dopisuje nic do D-532, bo wystarczą D-1690 i D-1691. Jeśli to będzie pierwsze, dopisuje obie pamięci do listy, a tamto zastępuje ją warunkiem.
- **D-421** — „nieaktualne opisy” dopisują `.part-name` do listy klas; to zadanie może ruszyć inne zdanie, o animacji paska.
- **D-502** — „nieaktualne opisy” tylko się na nią powołują, przy D-518.
- Wspólne pliki bez wspólnej treści: `foundations/decisions.md`, `foundations/glossary.md`, `foundations/invariants.md`, `guidelines/styleguide-browser-view.md` i skill `loop2-scene-art`.
- Zadanie pomiarów rusza D-121, D-207, D-208, D-239, D-247, D-397 i D-404. Żadnej z nich to zadanie nie dotyka.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2027-01-02

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Na górze Siedziby, w miejscu paska, stoi cały obóz na jednym obrazie, na polanie w lesie. | decision | pytania 1, 3 i 4 | gdzie stoi obraz i czy na telefonie się przesuwa |
| 2 | Ognisko na obrazie pali się, przygasa i gaśnie razem z ogniskiem obozu. | decision | „ognisko gaśnie razem z prawdziwym”, zlecenie w „Context”; pytania 8, 9 i 12 | czy ognisko na obrazie czyta stan gry |
| 3 | Każda postać w obozie pokazuje ruchem, co robi, a ta, której praca stoi, siedzi z wykrzyknikiem. | decision | zlecenie w „Context”; pytania 5 i 6 | co pokazuje postać, która nie pracuje |
| 4 | Kliknięcie postaci pokazuje ją z bliska obok obrazu, a na telefonie pod nim. | decision | pytania 2, 8 i 10 | co robi kliknięcie i gdzie stoi zbliżenie |
| 5 | Okna samouczka zachowują dawny pasek z ogniskiem, które pali się zawsze. | sentence of D-389 | pytanie 7 | czy usunąć pasek z gry |

## Out of scope

- Kuchnia polowa, spiżarnia, warsztat, ruszt i każda inna budowla, także puste miejsca na nie.
- Pora dnia i pogoda w obozie, rozmowy postaci, klikanie w ognisko i skrzynkę.
- Zmiany zasad pracy w obozie, jej czasów i liczb.
