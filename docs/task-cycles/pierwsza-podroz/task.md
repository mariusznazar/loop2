---
title: "loop2: pierwsza podróż — gracz wysyła postać z ekranu Mapy i ogląda ją do powrotu albo śmierci"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the note "(P) Loop" of the author", "the note "plan_projektu_7_loop2" of the author", "the note "definicja_projektu_7_loop2" of the author", "the note "zadanie_loop2_zasady_z_kafelka" of the author", "the note "zadanie_loop2_przebieg_podrozy" of the author", "the note "zadanie_loop2_zapis_podrozy" of the author"]
---

# loop2: pierwsza podróż — gracz wysyła postać z ekranu Mapy i ogląda ją do powrotu albo śmierci

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — pierwsza-podroz
Defect introduced by: none

## Description

### Need

- Po zadaniach 1–3 projektu gra umie prowadzić podróż i ją zapisać, ale gracz nie może wyruszyć ani niczego zobaczyć.
- To zadanie daje graczowi pierwszą podróż: wysłanie, ekran, koniec i powrót do niej z innych ekranów. Bez przeciwników i bez wprawy.

### To do

1. **Otwarcie podróży.** Podróże otwiera rozwiązanie mapy „Las — głębiej”, dla całej drużyny.
   - W tej samej chwili gracz poznaje czynność „Idź — obóz”; okno po rozwiązaniu mapy wymienia ją jak każde odkrycie z tej minuty. Kto ma tę mapę już rozwiązaną, poznaje ją przy wczytaniu gry.
   - Kto ma tę mapę rozwiązaną, ten czynność zna, także po wyzerowaniu samych „Odkryć”. Wyzerowanie „Map” zamyka podróże do ponownego rozwiązania mapy, a czynność zostaje poznana.
   - Okno po rozwiązaniu „Las — głębiej” ma przycisk „Otwarte: podróż →”, pierwszy przed przyciskami otwartych map. Prowadzi na stronę podróży i o niezapisane zmiany programu pyta tak jak tamte. Stoi tylko po rozwiązaniu, które podróże otworzyło.
   - Osobnego okna samouczka nie ma.
2. **Pas „Podróż” na ekranie Mapy**, w zakładce „Krainy”, nad krainami:
   - nagłówek „Podróż”, obok „świat bez końca, za każdym razem nowy”, obrazki Lasu, Pustkowia i Martwej strefy, napis „Las · Pustkowie · Martwa strefa” i przycisk „Wyrusz w podróż →”, który prowadzi na stronę podróży;
   - gdy podróż trwa albo czeka na zakończenie, w miejscu tego przycisku stoi „Wróć do podróży →”, który prowadzi na jej ekran;
   - rekordów nie ma, dodaje je zadanie 9;
   - wyszukiwarka i przełącznik postaci nie zmieniają pasa;
   - przed rozwiązaniem „Las — głębiej” pasa nie ma (pytanie 1, wybór Mariusza).
3. **Strona podróży** pod adresem `#/mapy/podroz`, z „← Mapy”: obrazek trzech krain z tytułem „Podróż” i zdaniem „Świat bez końca, za każdym razem nowy”, pod nim sekcja „Krainy” i karta „Wyślij w podróż”. Przed otwarciem podróży adres prowadzi do Siedziby, jak adres zamkniętej mapy.
   - „Krainy” mają trzy linie, z temperaturą z danych krain: „Las — 0 do −9 °C, patyki i jedzenie”, „Pustkowie — −13 do −22 °C, prawie nic”, „Martwa strefa — 37 °C, magia nie działa”.
   - Karta ma kafelki postaci, listę „Program” z tym samym programem na mapę, który postać ma na karcie wysyłania na mapę, „Wejdzie: …”, „Wyrusz jako {imię} →”, a przy „Czekaj na komplet” i brakach nieczynny przycisk z „Brakuje do kompletu: …” w miejscu „Wejdzie: …”.
   - Nie ma w niej oceny programu, pętli, linii o wprawie, żadnego z ostrzeżeń karty mapy ani listy reguł, których postać nie wykona. Przy „Restart” na ekranie podróży ostrzeżeń też nie ma.
   - Gdy żadnej postaci nie da się wybrać, przycisk na karcie i w pasku telefonu to nieczynne „Wyrusz →”, a reszta zachowuje się jak na karcie mapy.
   - Postać w podróży, w przejściu mapy albo w pętli ma kafelek przygaszony. W podróży jego linia brzmi „Podróż: {kraina}”, a po końcu „Podróż: {kraina} · postać zginęła” albo „ · postać wróciła”, tak samo na karcie wysyłania na mapę.
   - Gdy podróż trwa albo czeka na zakończenie, „Wyrusz jako {imię} →” jest nieczynny, a pod nim stoi „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, w tym drugie zdanie jako odnośnik do niej. Przejście mapy innej postaci wyruszenia nie blokuje, a podróż nie blokuje wysłania innej postaci na mapę.
   - Na telefonie karta stoi pierwsza, a na dole pasek z postacią, programem i „Wyrusz →”.
4. **Ekran podróży** pod adresem `#/postac/{n}/podroz` jest taki jak ekran przejścia mapy, z tymi różnicami:
   - nagłówek: „← {imię}”, „Podróż”, minuta, a w miejscu paska warunku rozwiązania kraina i odległość kafelka postaci od obozu: „Las · 4 kafelki od obozu”, z odmianą „1 kafelek”, „2 kafelki”, „5 kafelków”, „0 kafelków”;
   - przełącznik tempa ma tylko „1×” i „2×” i nie zmienia tempa map. Gra pamięta wybór w zapisie, także przy następnej podróży; zaczyna od „1×”. Zachowują go nowa wersja gry i każde wyzerowanie poza „Wszystko”;
   - linii o wprawie nie ma, a panel reguły nie mówi, że zmiana zeruje passę;
   - pierwsza podróż rusza od razu, bez pauzy i bez kroków samouczka o pierwszej wyprawie. Podpowiedzi z późniejszych chwil, na przykład przy odkryciu, działają jak na mapie;
   - kiedy podróż stoi po odkryciu, scena, wstęga odkrycia, kronika i plecak zachowują się jak na mapie. Kronika podróży jest osobna od kroniki przejścia mapy.
5. **Rysunek mapy** pokazuje cały odkryty świat, tak jak dziś całą mapę, z „Powiększ” na komputerze i w zakładce „Teren” na telefonie.
   - Wokół odkrytych kafelków stoi jeden pierścień nieodkrytych sąsiadów.
   - Kafelek obozu ma jedną dużą ikonę ogniska, jak na makiecie; zasobów na nim nie ma (D-1167).
   - Każdy odkryty kafelek ma kolor swojej krainy, a pod rysunkiem i w oknie „Powiększ” stoi legenda „Las”, „Pustkowie”, „Martwa strefa”. Kolory są takie jak na scenie: Las ciemnozielony `#3f6e54`, Pustkowie brązowe `#8a5a40`, Martwa strefa popielatofioletowa `#676379`. Każdy ma co najmniej 3:1 wobec nieodkrytego kafelka i wobec obrysu postaci. Rysunek zwykłej mapy się nie zmienia.
6. **Tło sceny** to gotowe tło rodzaju miejsca „las”, „Pustkowie” albo „Martwa strefa”, zależnie od krainy kafelka postaci, z układem, porą dnia i pogodą pierwszej mapy tego rodzaju w danych. Na granicy zmienia się od razu, w chwili wejścia na kafelek. Ciepła passy nie ma; po powrocie scena kończy się tak jak po rozwiązaniu mapy, z pełnym złotem, a po śmierci jak po śmierci na mapie.
7. **Słowa w podróży.** Napisy, które na mapie mówią o mapie, wyprawie albo przejściu, w podróży mówią o krainie albo podróży, między innymi:
   - powód przy regule „wygaszone w tej krainie”;
   - uwaga przy wyborze rzeczy „leży w odkrytym świecie” albo „nie ma go w odkrytym świecie”;
   - „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” i dalsza część bez zmian;
   - na ekranie Programy „Zmiany tutaj nie dotykają podróży.”, osobno od zdania o przejściu mapy, gdy trwają obie rzeczy;
   - w zakładkach ekranu Postać „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” i „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”.

   Bez zmiany zostają nazwa „Plan wyprawy”, bo to część programu wspólna z mapami, i słowa o rozwiązaniu mapy w zdaniu o wskrzeszeniu.
8. **Zmiana programu w podróży** działa jak w przejściu mapy i nie wpływa na łup ani na koniec podróży. Wolno ją robić zawsze, także gdy obok czeka niezakończone przejście mapy innej postaci: każdy ekran zmienia swoją wersję programu, z własnymi niezapisanymi zmianami i własnym pytaniem o nie przy „Zakończ”. Zapis z jednego ekranu drugi pokazuje tak, jak dziś zmianę programu z ekranu Programy.
9. **Znak przy regule, która na pewno nie ruszy**, stoi w podróży tylko z dwóch powodów: warunki reguły i jej grupy przeczą sobie nawzajem albo zasłania ją „Wędruj” stojące wyżej. Powodu z liczbą rzeczy do zebrania w podróży nie ma. Czas 15 sekund, zdania i znikanie znaku są takie jak na mapie, a znaki podróży są osobne od znaków przejścia mapy. Na mapach nic się nie zmienia.
10. **Koniec podróży** otwiera okno takie jak po przejściu mapy, bez najdłuższej passy:
    - nad tytułem „Koniec podróży”, a przycisk w nagłówku, który otwiera okno ponownie, też nazywa się „Koniec podróży”;
    - po powrocie tytuł „Postać wróciła do obozu” w roli `positive`, pod nim „Najdalej w tej podróży: 14 kafelków od obozu” i „Do skrzynki: …”;
    - po śmierci przyczyna jak dziś, pod nią miejsce „Pustkowie, 16 kafelków od obozu, minuta 213”, potem „Najdalej w tej podróży: …” i zdanie o wskrzeszeniu ze słowem „podróży”;
    - „Najdalej” to największa odległość od obozu kafelka, na którym postać stała w tej podróży; gra trzyma ją w zapisie razem z podróżą;
    - sekcja „Podróż i teren” z linią „odsłonięto {n} kafelków”, bez „z {m}” i z odmianą liczby; „Teraz” po powrocie mówi „Postać wróciła do obozu”;
    - „Restart” i „Zakończ”; „Zakończ” prowadzi na ekran Postać.
11. **Podróż na innych ekranach.**
    - Karta postaci w Siedzibie i ekran Postać mówią „Podróż: {kraina} · minuta {m}”, a po końcu dodają „ · postać zginęła” albo „ · postać wróciła”. „Podejrzyj podróż” na karcie prowadzi na jej ekran. Ramka, kropka i brak „Wybierz mapę →” są takie jak przy przejściu mapy.
    - W górnym pasku poza ekranem podróży stoi „Wróć do podróży · {kraina} · minuta {m}”, osobno od „Wróć do przejścia · …”, które stoi pierwsze. Na ekranie jednego z nich zostaje odnośnik do drugiego. Na telefonie każdy ma własny wiersz.
    - Po zalogowaniu i wczytaniu gry otwiera się przejście mapy, jeśli jest, a gdy jest sama podróż, jej ekran: trwająca w pauzie, skończona z oknem końca.
12. **Zegar i zapis.** Podróż idzie tylko na swoim ekranie; wyjście z niego zatrzymuje ją jak „Pauza”. Gra zapisuje się po wyruszeniu, przy każdym działaniu gracza, które dziś zapisuje przejście mapy, przy zmianie tempa podróży, po powrocie i śmierci oraz co 30 sekund, gdy podróż biegnie.
13. **Okno „Zacznij od nowa”**: objaśnienia pól „Postacie”, „Mapy” i „Programy” wymieniają podróż obok wyprawy i pętli.
14. **Numer wersji zapisu** rośnie do następnego, bo dochodzą tempo podróży, „Najdalej” i znaki przy jej regułach. Starszy zapis dostaje tempo „1×”; podróż w nim kończy się tak, jak ustala zadanie zapis-podrozy.
15. **Skill `loop2-play`** opisuje, jak wyruszyć w podróż, obejrzeć ją i zakończyć.

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, postać wyrusza z ekranu Mapy, przechodzi granicę krain i wraca z łupem w skrzynce, a inna podróż kończy się śmiercią. Żaden ekran podróży nie przewija się w bok i żaden napis nie wychodzi poza swoje miejsce.
- Podróż z 1800 minut da się oglądać: rysunek, „Powiększ” i tabela kafelków otwierają się i nadążają za minutami w tempie 2×.
- Ekran przejścia mapy, karta wysyłania na mapę i okno po przejściu mapy wyglądają i działają jak przed zmianą, poza przyciskiem „Otwarte: podróż →”, linią kafelka postaci w podróży, odnośnikiem „Wróć do podróży · …” w górnym pasku i czynnością „Idź — obóz” w wyborze.
- Test pokazuje, że po wejściu postaci na kafelek krainy, która wycisza inne umiejętności, znaki reguł z punktu 9 są liczone od nowa w tej samej minucie. Zadanie zasady-z-kafelka (PR 329) zostawiło to przeliczanie bez testu.

### Questions to settle

- 1. Co na ekranie Mapy widzi gracz, który nie rozwiązał jeszcze „Las — głębiej”?
  - Answer: Pasa nie ma, pojawia się po rozwiązaniu mapy. Przyjęty koszt: nikt nie zapowiada graczowi, że podróże istnieją.
  - Not chosen:
    - przygaszony pas z kłódką — zajmuje górę ekranu nowemu graczowi i spycha pierwszą mapę niżej, na telefonie o około 230 pikseli
  - Source: Mariusz, 2026-12-31, odpowiedź doradcy dnia: „2b”.
- 2. Co pokazuje rysunek mapy w podróży do zadania 11?
  - Answer: Cały odkryty świat, jak dziś na mapie, z kolorami krain takimi jak na scenie. Przyjęty koszt: w długiej podróży mały rysunek jest drobny.
  - Not chosen:
    - od razu okolica ze strzałką do obozu — zadanie rośnie o część zadania 11, a całego świata przez jakiś czas nie widać nigdzie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „2 a” i „Dopasuj legendę i kafelki do tego, co gracz widzi na scenie, z czytelnymi ikonami”.
- 3. Jakie tło ma scena do zadania 12?
  - Answer: Gotowe tło mapy danej krainy, zmieniane od razu na granicy. Przyjęty koszt: przeskok obrazu.
  - Not chosen:
    - jedno leśne tło przez całą podróż — w Martwej strefie, gdzie jest 37 °C, dalej widać śnieg
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „3 a”.
- 4. Co mówi okno po końcu podróży?
  - Answer: Z linią „Najdalej w tej podróży”, po powrocie i po śmierci. Przyjęty koszt: gra liczy i zapisuje tę liczbę już teraz.
  - Not chosen:
    - bez tej linii — po powrocie gracz nie wie, czy postać zaszła dalej niż poprzednio
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „4 b” i „linia „Najdalej w tej podróży” stoi też po śmierci, pod miejscem”.
- 5. Jak gracz wraca do podróży z innych ekranów?
  - Answer: Dwa odnośniki w górnym pasku, każdy do swojego. Przyjęty koszt: na telefonie dwa dodatkowe wiersze, gdy trwają obie rzeczy.
  - Not chosen:
    - jeden odnośnik, do podróży — znika odnośnik do przejścia mapy, do którego gracz jest przyzwyczajony
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „5 a”.
- 6. Skąd gracz wie, że podróże się otworzyły?
  - Answer: Z przycisku „Otwarte: podróż →” w oknie po rozwiązaniu mapy. Przyjęty koszt: kto ma mapę rozwiązaną od dawna, widzi tylko pas na ekranie Mapy.
  - Not chosen:
    - nic, gracz sam zauważy pas — łatwo go przegapić
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „6 a”.
- 7. Który ekran otwiera się po wczytaniu gry, gdy czekają przejście mapy i podróż?
  - Answer: Przejście mapy, jak dziś; do podróży prowadzi odnośnik. Przyjęty koszt: gracz może zapomnieć o stojącej podróży.
  - Not chosen:
    - podróż — zmienia się to, do czego gracz jest przyzwyczajony
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „7 a”.
- 8. Czy w podróży reguła dostaje znak, że na pewno nie ruszy?
  - Answer: Tylko z dwóch powodów, które wynikają z samego programu. Przyjęty koszt: błąd w liczbie rzeczy do zebrania gracz musi zauważyć sam.
  - Not chosen:
    - żadnego znaku — program ze sprzecznymi warunkami wygląda w podróży na dobry
    - wszystkie trzy powody — w świecie bez końca prawie zawsze da się coś jeszcze zebrać, więc znak często by się mylił
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „8 a”.
- 9. Czy gra pamięta tempo podróży?
  - Answer: Tak, jak tempo mapy. Przyjęty koszt: nowe pole w zapisie, więc zadanie nie idzie naraz z innym, które podnosi numer wersji.
  - Not chosen:
    - każda podróż od „1×” — gracz klika „2×” za każdym razem
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „9 a”.
- 10. Czy program podróży wolno zmieniać, gdy obok czeka przejście mapy innej postaci?
  - Answer: Tak, zawsze; każdy ekran zmienia swoją wersję. Przyjęty koszt: część pracy przechodzi tu z zadania 10 planu.
  - Not chosen:
    - wtedy tylko odczyt — gracz widzi błąd w programie i nie może go poprawić, a blokadę zaraz usunęłoby zadanie 10
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „10 a”.
- 11. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: wyjście z ekranu podróży zatrzymuje ją do zadania 10; słowa „w tej krainie” i „w odkrytym świecie”; karta bez listy reguł, których postać nie wykona; podróż w objaśnieniach okna „Zacznij od nowa”; wyszukiwarka nie dotyczy pasa; „Wróć do podróży →” na pasie.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „11 tak”.
- 12. Czy pasują rzeczy dopisane po sprawdzeniu opisu?
  - Answer: Tak: „Idź — obóz” znana także po wyzerowaniu samych „Odkryć”; złote światło po powrocie; duża ikona ogniska jako obóz; nazwa „Plan wyprawy” bez zmiany; zdanie o podróży na ekranie Programy; pierwsza podróż rusza od razu; trzy nowe rzeczy w zapisie gry.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „a–g tak, opis przyjęty”.

## Context

- Cel w planie: „Gracz, który rozwiązał „Las — głębiej”, wysyła postać z ekranu Mapy w podróż, ogląda ją z odległością od obozu i tempem 1× albo 2×, a postać wraca z łupem do skrzynki albo ginie; na razie bez przeciwników i bez wprawy.”
- Definicja projektu, „In scope”, punkty 5, 7, 8, 9, 11, 12, 15, 17, 19, 20, 21, 23, 29, 30, 31 i 35, każdy w części, której plan nie daje późniejszemu zadaniu.
- Wzory wyglądu leżą w `a note in the author's private notes`:
  - `pierwsza-podroz-1.png` … `pierwsza-podroz-6.png`: makiety do pytań 1–6 na prawdziwych ekranach gry, komputer i telefon; obowiązują warianty z odpowiedzi, a liczby są przykładowe;
  - `pytanie-4a.png`: pas i strona podróży wybrane przez Mariusza; rekordów z tej makiety jeszcze nie ma.
- Kolory krain na `pierwsza-podroz-2.png` są tymi z punktu 5. Policzone wobec `tile-hidden` `#1c1814`: Las 3,00:1, Pustkowie 3,04:1, Martwa strefa 3,06:1; wobec obrysu postaci `#ffd230`: 4,07, 4,01 i 3,99:1. Las stoi na samym progu, więc test kontrastu liczy go bez zaokrąglenia.
- Kod odczytany 2026-12-31 na `fb2698582`; `origin/main` stoi na `47a900b30`.
- Miejsca w `src/browser/view/`:
  - ekran Mapy: `maps-screen.tsx`, `map-catalog.tsx`, `region-strips.tsx`, `send-card.tsx`, `send-lines.ts`, `maps-phone-bar.tsx`;
  - ekran przejścia: `run-screen.tsx`, `run-header.tsx` (`PACE_OPTIONS` z `BALANCE.paces`), `run-entry.ts` (`leave()` daje pauzę), `terrain-drawing.tsx`, `terrain-picture.ts`, `map-card.tsx`, `discovery-band.tsx`, `chronicle.ts`;
  - koniec: `end-window.tsx`, `end-window-lines.ts` (`endTitle`, `tripRows`, `wayOnButtons`);
  - inne ekrany: `menu-bar.tsx` (dziś jeden `returnEntry`), `character-status.ts`, `screen-address.ts` (`resolveScreen`, `returnToRunEntry`), `opened-save.ts`, `start-anew-lines.ts`;
  - zegar i zapis: `clock.ts` (`passRun`), `state-store.ts` (`runPasses`, `endedRun`), `game-saver.ts`.
- Miejsca w `src/browser/sim/`: `understanding.ts` (`SUPPRESSED_ON_MAP`), `rule-faults.ts` (bierze `mapId`), `game.ts` (`setPace`, rozliczenie rozwiązania mapy), `reset-scope.ts`, `carried-save.ts`, `saved-game.ts`, `data/lands.ts`, `data/scene-landscape.ts`.
- Zdania ze słowem „mapa”, „wyprawa” albo „przejście” stoją też w `gear.ts`, `character-gear.tsx`, `character-trees.tsx`, `team-lines.ts`, `program-head.tsx`, `trip-plan.tsx`, `rule-picks.ts` (`ON_MAP_NOTE`) i `sim/data/hints.ts`.
- Przepis potrawy jest wzorem dla „Idź — obóz”: daje go rozwiązanie mapy, a rozwiązanie po wyzerowaniu odkryć daje go znowu (D-1006). Różnica: podróże są po takim wyzerowaniu otwarte, więc czynność nie może czekać na ponowne rozwiązanie.
- Podniesiony numer wersji: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”. Nowe role kolorów: `guidelines/styleguide-browser-view.md` i niezmiennik `design-token-contrast` z jego testem. Nowe miejsce wspólnych kontrolek wymaga strony kitchen-sink według styleguide'u.
- Do sprawdzenia po scaleniu zadania zasady-z-kafelka: nazwa wspólnego punktu od temperatury i wyciszonych umiejętności; czy pomiary po nim wykazały różnicę, bo wtedy jej naprawa idzie przed tym zadaniem.
- Do sprawdzenia po scaleniu zadania przebieg-podrozy: nazwy funkcji wyruszenia, „Restart”, „Zakończ”, pauzy i minuty podróży; oznaczenie, że nic nie odsłania „Idź — obóz”; gdzie stoją liczniki i odkrycie podróży; czy zmiana programu, „Zapisz w programie” i przełączenie programu przyjmują już wersję podróży; jak karta wysyłania na mapę traktuje regułę z „Idź — obóz”.
- Do sprawdzenia po scaleniu zadania zapis-podrozy: kształt zapisu podróży, numer wersji, zdania, które dodało do okna „Zacznij od nowa” i do komunikatów po nowej wersji gry; one zostają, a to zadanie zmienia w tym oknie tylko stałe objaśnienia pól (punkt 13).
- Do sprawdzenia po scaleniu zakładki „Teren” (https://github.com/mariusznazar/loop2/pull/324): nazwy zakładek telefonu i słowa podpowiedzi o odkryciu.
- Do sprawdzenia po scaleniu krain na mapach (zadanie 5) i tuszy: słowa krain i układ `maps-screen.tsx`; numer wersji 48 i miejsca zamiast sztuk w „Wejdzie: …” i „Do skrzynki: …”.
- Zadanie nie idzie naraz z żadnym, które podnosi numer wersji zapisu, ani z naprawami po przeglądzie tuszy (`przeglad_porzadku_po_tuszach_loop2.md`). Z zadaniem 5 może iść obok; późniejsze dołącza `maps-screen.tsx` wcześniejszego.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Nowe decyzje tego zadania biorą numery od D-1470 do D-1489.
- Z PR 331 (przebieg podróży): funkcję, której używa już tylko kopia programu w trwającej podróży, da się dziś skasować (`deleteRefusal` i `deleteFunction` w `src/browser/sim/function-acts.ts`). To zadanie daje graczowi podróż, więc tu dostaje ona tę samą odmowę co przy przejściu mapy. Słownik mówi o kopii programu, planie wyprawy i programie obozowym tylko przy przejściu mapy (`foundations/glossary.md`, D-164); dopisać podróż.
- Z PR 332 (zapis podróży): Siedziba pokazuje dziś postać będącą w podróży tak, jakby stała na przejściu mapy innej postaci („Przejście: Las — głębiej · minuta 212” i „Podejrzyj wyprawę”). Pierwszy ekran podróży ustala, co tam stoi.
- Z PR 332, nieobejrzane w przeglądarce, do przejścia tutaj, gdy da się już wyruszyć: wznowiona podróż idzie dalej po wczytaniu gry, zakończona podróż wraca zakończona, „Zacznij od nowa” z zaznaczonymi „Postacie”, „Odkrycia” i „Wszystko” w trakcie podróży.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpisy przypisane przez plan:

- „When can a character go on a journey, and which lands stand in it?”, w całości zapisuje to zadanie: „A character can go on a journey once the map „Las — głębiej” is solved, and every land stands in the world from the first journey, a land whose map the player has not solved included. The character may take along all that its backpack holds, and the trip plan works as on a game map.”
- „By what does a program steer a journey?”, zapisuje zadanie 7. To zadanie czyni prawdziwym tylko dla „Idź — obóz”: „The player gets these actions and conditions at the solving of „Las — głębiej”, which opens the journeys, and where that map is already solved, at the load of the game.”
- „How fast does a journey go, and when does it stand still?”, zapisuje zadanie 10. To zadanie czyni prawdziwym: „A journey goes at one game minute per real second, which the player may only double, by a setting of its own apart from the pace of a game map.” i „It stands still under „Pauza”, while the game is closed and from a new discovery until the player goes on”. Podróży w tle jeszcze nie ma.
- „What does a change of the program during a journey do to its result?”, zapisuje zadanie 9. To zadanie czyni prawdziwym część o łupie: „The player may change the program during a journey, and the change alters neither the records nor the practice nor the loot of the journey.”

Obecne decyzje:

- D-19: „The drawing of the game map is a picture, not a control”. Bez zmiany; rysunek podróży zachowuje się tak samo.
- D-41: „`tile-revealed` a place known, whose icons say what lies there”. Zmiana: wiersz 12 w *Settlements to record*.
- D-42: „and so has `tile-revealed` against `tile-hidden`”. Zmiana: wiersz 12.
- D-53: „„Otwarte: {mapa} →” of the end-of-run window (D-368), which stands after a completion of a map that opens another, leads to the page of the map it opened on the screen Mapy.” Zmiana: wiersz 5.
- D-62: „the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ””. Bez zmiany dla map; „Restart” podróży losuje nowy świat, co do D-1160 dopisuje zadanie przebieg-podrozy.
- D-96: „when the saved game state holds a manual map run, to that map run”. Zmiana: wiersz 6.
- D-118: „or by the completion of a map that gives a recipe (D-1006)”. Zmiana: wiersz 11.
- D-122: „When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza””. Bez zmiany; podróż działa tak samo.
- D-130: „The player picks the pace with one switch of five joined buttons „1×”, „2×”, „4×”, „8×” and „16×””. Zmiana: wiersz 8.
- D-171: „During a map run the program panel shows the copy under the heading „{program name}””. Zmiana: wiersz 9.
- D-170: „The map program is the one the character enters a map with”. Bez zmiany; podróż dopisuje zadanie przebieg-podrozy.
- D-172: „Zapisany program {name} ma zmiany, których nie ma w tym przejściu.” Zmiana tylko słowa w podróży, wiersz 10.
- D-173: „with unsaved changes — „Zakończ” at any moment of a map run — they ask „Zapisać, odrzucić, wrócić?””. Bez zmiany; podróż pyta tak samo.
- D-201: „Below the body row the map-run view shows a line in the role `text`, „Wprawa w tym przejściu”. Bez zmiany; w podróży linii nie ma do zadania 9.
- D-207: „every 30 real seconds while a manual map run passes”. Zmiana: wiersz 13.
- D-212: „one that ended in a completion or in the character's death comes back with its screen after its end”. Bez zmiany; podróż dopisuje zadanie zapis-podrozy.
- D-272: „on the strip of each region of Mapy”. Zmiana: wiersz 1.
- D-280: „it also holds „Wróć do przejścia · {mapa} · minuta {m}””. Zmiana: wiersz 4.
- D-281: „`#/mapy/{map}`” i „`#/postac/{n}/przejscie`”. Zmiana: wiersz 14.
- D-283: „Leaving the screen of a manual map run pauses it as „Pauza” does.” Zmiana: wiersz 15.
- D-287: „Przejście na mapie {mapa} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.” Zmiana: wiersz 10.
- D-302: „Zmiana zeruje passę tego przejścia.” Bez zmiany; podróż nie ma passy, więc zdania tam nie ma.
- D-305: „The explanation names one reason, the first that holds of these three”. Zmiana: wiersz 7.
- D-310: „„wygaszone na tej mapie””. Zmiana: wiersz 10.
- D-311: „then the map's name, the clock, the bar of the solving condition with its numbers (D-133)”. Zmiana: wiersz 2.
- D-314: „The background of the scene shows the landscape of the kind of place the map is”. Bez zmiany; tło podróży zapisuje zadanie 12.
- D-325: „The tab „Krainy” shows each region of the game's data in the order of the data”. Zmiana: wiersz 1.
- D-329: „The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map”. Zmiana: wiersz 1.
- D-338: „A manual map run keeps a chronicle of what happened in it”. Zmiana: wiersz 16.
- D-339: „The chronicle lives in the memory of the page and enters neither the game state nor the save”. Zmiana: wiersz 16.
- D-344: „the character's death and the completion of the map run”. Zmiana: wiersz 17.
- D-368: „When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself”. Zmiana: wiersze 3 i 5.
- D-402: „„Odkrycia” brings the Understanding back to that of a new game”, „every other scope keeps the moment the game was made, the hints shown, the pace and the counters of numbers”. Zmiana: wiersz 11; tempo podróży zostaje tak samo.
- D-447: „„Przejście: {mapa} · minuta {m}” while its manual map run goes on or waits in a pause”. Zmiana: wiersz 4.
- D-505: „„Przejście: {mapa}” while the manual map run of its character goes on or waits in a pause”. Zmiana: wiersz 4.
- D-515: „stand above the tabs „Program”, „Kronika” and „Plecak”, whichever tab is picked”. Bez zmiany; zakładkę „Teren” dodaje osobne zadanie.
- D-519: „The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza””. Bez zmiany; podróż nie jest przejściem mapy i rusza od razu.
- D-548: „Any other event is one of play, which carrying never supposes, so it adds nothing”. Zmiana: wiersz 11.
- D-620: „the game's data give each map one time of day and one weather”. Bez zmiany.
- D-1020: „The card „Wyślij na wyprawę” (D-329) gives, before the entry, every rule of the picked program that the picked character is certain not to carry out on the map”. Bez zmiany; karta podróży tej listy nie ma.
- D-1167: „Nothing to gather lies on the camp tile of a journey.” Bez zmiany.
- D-1022: „„Brakuje do kompletu: krzesiwo 1, jagoda 6.” stands in `text-secondary` directly under the main button”. Bez zmiany; karta podróży działa tak samo.
- D-1100: „a small button „Powiększ”, at the right of the heading „Rysunek mapy””. Bez zmiany do zadania 11.

## Settlements to record

Candidates: 17 shown, 17 accepted — 2026-12-31

Pas z wiersza 1 pojawia się dopiero po rozwiązaniu „Las — głębiej” (pytanie 1). Wiersze 2–9, 12 i część 10 to wybory doradcy dnia między wariantami albo jego uwagi, pozostałe to rzeczy, na które się zgodził albo które wynikają z „To do”; wszystkie w imieniu Mariusza, niepotwierdzone przez niego. Wiersze 16 i 17 dopisał agent po krytyce zmienionej definicji, 2026-12-31; wiersz 16 mówi to, co „To do” 4, a wiersz 17 przenosi na kronikę słowa „Teraz” z „To do” 10; doradca dnia pozwolił nanosić bez pytania poprawki, które nie zmieniają zakresu.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Nad krainami ekranu Mapy stoi pas „Podróż” z obrazkami trzech krain, który prowadzi na stronę podróży z kartą „Wyślij w podróż”, a gdy podróż trwa, na jej ekran; karta nie ma oceny programu, pętli, linii o wprawie ani listy reguł, których postać nie wykona. | decision | definicja, punkt 30; pytanie 11 | kartę taką samą jak przy mapie |
| 2 | Ekran podróży jest ekranem przejścia mapy, a w miejscu paska warunku stoją kraina i odległość od obozu. | sentence of D-311 | definicja, punkty 19 i 35 | osobny ekran o innym układzie |
| 3 | Okno końca podróży mówi po powrocie i po śmierci, jak daleko od obozu postać zaszła, a po śmierci także, gdzie zginęła. | sentence of D-368 | pytanie 4 | samą przyczynę śmierci albo sam łup |
| 4 | Do podróży prowadzi z każdego ekranu własny odnośnik w górnym pasku, obok odnośnika do przejścia mapy, a linia postaci mówi krainę i minutę podróży. | sentence of D-280 i D-447 | pytanie 5 | jeden odnośnik do tego, co trwa |
| 5 | Okno po rozwiązaniu „Las — głębiej” ma pierwszy przycisk „Otwarte: podróż →”. | sentence of D-368 | pytanie 6 | brak ogłoszenia albo okno samouczka |
| 6 | Po wczytaniu gry otwiera się przejście mapy, jeśli jest, a sama podróż otwiera swój ekran. | sentence of D-96 | pytanie 7 | podróż przed przejściem mapy |
| 7 | W podróży znak reguły, która na pewno nie ruszy, ma tylko dwa powody: sprzeczne warunki i zasłaniające „Wędruj”. | sentence of D-305 | pytanie 8 | wszystkie trzy powody albo brak znaku |
| 8 | Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. | sentence of D-130 | definicja, punkt 35; pytanie 9 | powrót do „1×” po wczytaniu |
| 9 | Przejście mapy i podróż mają każde swoją wersję programu, którą gracz zmienia na ich ekranach niezależnie. | sentence of D-171 | pytanie 10 | blokadę zmian w podróży, gdy czeka przejście |
| 10 | Napisy podróży mówią „w tej krainie”, „w odkrytym świecie” i „podróż” tam, gdzie na mapie stoi „na tej mapie”, „wyprawa” i „przejście”. | sentence of D-310 | pytanie 11 | słowa mapy bez zmian |
| 11 | Kto ma rozwiązaną mapę „Las — głębiej”, ten zna „Idź — obóz”: od jej rozwiązania, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”. | sentence of D-118 | definicja, punkt 29; pytanie 12 | po wyzerowaniu „Odkryć” podróż bez czynności powrotu |
| 12 | Na rysunku podróży odkryty kafelek ma kolor swojej krainy, taki jak na scenie, i ten sam próg 3:1 wobec nieodkrytego. | sentence of D-41 i D-42 | uwaga doradcy do pytania 2 | szare kafelki albo kolory bez progu |
| 13 | Gra zapisuje się w podróży w tych samych chwilach co w przejściu mapy. | sentence of D-207 | dziennik zmian planu; „To do” 12 | zapis tylko przy wyruszeniu i końcu |
| 14 | Strona podróży ma adres `#/mapy/podroz`, a jej ekran `#/postac/{n}/podroz`. | sentence of D-281 | „To do” 3 i 4 | inne adresy |
| 15 | Do zadania podroz-w-tle wyjście z ekranu podróży zatrzymuje ją jak „Pauza”. | sentence of D-283 | pytanie 11 | podróż idącą w tle |
| 16 | Podróż ma własną kronikę, osobną od kroniki przejścia mapy, w pamięci strony i poza zapisem. | sentence of D-338 i D-339, glossary term „chronicle” | definicja, punkt 21; „To do” 4 | jedną wspólną kronikę albo podróż bez kroniki |
| 17 | Powrót do obozu daje w kronice wpis „Postać wróciła do obozu”, tymi samymi słowami co „Teraz”. | sentence of D-344 | „To do” 10 | brak wpisu o powrocie |

## Out of scope

- „Wędruj — dalej od obozu” i warunki „Odległość od obozu” i „Jestem w” — zadanie 7 planu.
- Przeciwnicy — zadanie 8; rekordy i wprawa — zadanie 9.
- Podróż idąca w tle i znak na każdym ekranie — zadanie 10.
- Okolica postaci ze strzałką do obozu na rysunku — zadanie 11; krajobrazy krain i łagodne przejście — zadanie 12; streszczenie podróży — poza projektem 7.
- Ocena programu, pętla i przyrząd do balansu: podróży nie obejmują.
