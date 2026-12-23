---
title: "Scena na three.js — ekran wyprawy rysuje nowa scena, a stara znika z kodu"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie]
related: ["(P) Loop", "plan_projektu_5_loop2", "definicja_projektu_5_loop2"]
---

# Scena na three.js — ekran wyprawy rysuje nowa scena, a stara znika z kodu

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — scena-na-three-js
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz zadania 1): „Na ekranie wyprawy scenę rysuje three.js, a las stoi w niej w perspektywie, z drzewami tej samej paczki co dziś; stara scena znika z kodu: postać chodzi, zbiera, walczy, ginie i rozwiązuje mapę, a pauza i odkrycie wyglądają jak dotąd, na komputerze i telefonie, a przeglądarka, która nie umie jej narysować, gra dalej z nieruchomym obrazem tego lasu i zdaniem pod nim.”
- Zadanie niesie pozycję 1 zakresu definicji: „Scena ekranu wyprawy rysowana przez three.js, w stylu próby, którą Mariusz grał na telefonie.”
- Służy celowi projektu („Gracz, patrząc na samą scenę, bez czytania napisów, widzi, co robi jego program”): daje rysowanie, na którym stają krajobrazy (zadanie 3), walka cios po ciosie (6), zbieranie każdego zasobu (7) i pozostałe czynności (8).
- Dziś scenę składają elementy strony poruszane animacjami CSS, a D-316 zabrania pętli rysowania, więc nie ma w niej głębi, światła padającego na rzeczy ani miejsca na ruch złożony z części.

### To do

1. Scenę ekranu wyprawy rysuje three.js na jednym płótnie, w obu układach i w dwóch rozmiarach z D-349 (672 × 304 i 336 × 152 px). Biblioteka wchodzi w wersji 0.187.0, tej z próby, a jej typy (`@types/three`, z tym samym numerem środkowym) tylko do budowania. Ekrany wokół sceny zostają w Reakcie, bez nakładki three.js na Reacta. Rozmiar sceny, gęstość ekranu i kolory z arkusza stylów scena odczytuje ze strony.
2. Nowa scena pokazuje wszystko, co pokazuje dzisiejsza, tymi samymi obrazkami postaci, zwierząt, ogniska i rzeczy, w tych samych miejscach i czasach:
   - postać (mag i rzemieślnik) stoi, idzie do miejsca czynności, schyla się przy zbieraniu i obchodzie, zwrócona do rekwizytu (D-318, D-319, D-364, D-540);
   - patyki, krzak jagód i mech stoją zawsze, a ognisko, gdy stoi na kafelku postaci: z pełnym płomieniem, z mniejszym przez ostatnie 20 minut albo wygasłe (D-316, D-373);
   - lot ikony po udanym zbieraniu i obłok kurzu po chybieniu (D-365, D-366, D-367);
   - zwierzę wbiega, szamoce się z postacią w obłoku kurzu, pada, odbiega albo zostaje przy postaci (D-316);
   - spotkana postać archetypu stoi przy odkryciu i odbiega po „Wznów” (D-316, D-322);
   - poświata Otuliny, szron na brzegach i plakietka nad głową ze słowami i paskiem (D-316, D-372, D-320);
   - pauza, odkrycie, śmierć (z chłodną warstwą po śmierci z zimna) i rozwiązanie mapy, z ostatnim obrazem chwili od razu po powrocie na ekran, przeładowaniu i wczytaniu (D-322, D-317).
3. Czynność, której scena nie zna, pokazuje tak, jak dziś pokazuje podobną: przy „Wytwórz” postać stoi tam, gdzie stała, a przy czynności na ognisku idzie do ogniska. Scena nie wywraca się na niej i nie zostaje pusta. Czynność, którą projekt 3 wprowadzi przed scaleniem tego zadania, ma w nowej scenie obraz, który miała w starej.
4. Las stoi w scenie w perspektywie, jak w próbie: drzewa osobno, bliżej i dalej, a dalsze są mniejsze. Zostają też pozostałe cechy próby: mgła gęstniejąca z odległością, cienie, poświata jasnych miejsc i rozmycie górnej części obrazu.
   - Drzewa to wszystkie sześć obrazków paczki Pixel Crawler, z których złożony jest dzisiejszy `assets/sprites/forest-scene.png`, razem z małym ośnieżonym drzewkiem; pliki podaje *Context*.
   - Podłoże to powtarzany kafelek śniegu, ten sam co w dzisiejszym obrazku. Ogień też jest z plików, nie rysowany kodem jak w próbie (D-271).
   - Postacie, zwierzęta, ognisko i rekwizyty mają równe piksele i ten sam rozmiar co dziś (D-349).
   - Żadne drzewo nie zasłania postaci, zwierzęcia, spotkanej postaci, ogniska ani rekwizytu, w żadnym z dwóch rozmiarów i przy przyciętych bokach.
   - Las wygląda tak samo przy każdym otwarciu gry: scena niczego nie losuje za każdym razem inaczej.
5. Jedno miejsce w kodzie ustala, o ile mniejsze jest to, co stoi dalej. Po ustawieniu go na równą skalę scena dalej jest cała: nic z niej nie znika, nic nie wychodzi z kadru i nic nie zasłania postaci ani rekwizytów, bez żadnej innej zmiany w kodzie. Nieruchomy obraz z punktu 12 jest plikiem, więc przy takiej zmianie powstaje od nowa. Prośba o scalenie pokazuje zrzut sceny przy równej skali.
6. Plakietki odkrycia dalej wychodzą z koron drzew, a drobinki światła po rozwiązaniu mapy unoszą się nad odkrytym śniegiem. Ich miejsca (`SCENE_MOMENTS` w `src/browser/sim/data/scene.ts`) są dziś dobrane do dzisiejszego obrazka, więc dopasowuje się je do lasu w perspektywie.
7. Światło sceny pada na wszystko, co scena rysuje, i nie jest wrysowane w żaden plik. Płonące ognisko oświetla ciepło to, co stoi blisko, słabiej przy mniejszym płomieniu, a wygasłe nie świeci. Poza światłem, we własnych kolorach, zostają plakietka nad głową, plakietki odkrycia, drobinki po rozwiązaniu mapy i szron. Nie obejmują ich też mgła, poświata jasnych miejsc ani rozmycie góry obrazu, więc zawsze są ostre. Chłodna warstwa po śmierci z zimna leży nad światłem, pod szronem.
8. Do zadania 3 każda mapa ma to samo światło dnia, a jego odcień idzie za passą tak jak dziś (D-316): bez błękitu i bez szarości pauzy. Odcień nie zmienia jasności obrazu: na tym samym kawałku odkrytego śniegu, z dala od ogniska, jasność (luminancja WCAG) przy passie 0, przy passie wymaganej i po rozwiązaniu mapy różni się najwyżej o 2,4%, tyle co dziś. Prośba o scalenie podaje te trzy liczby. Nocy, pory dnia i pogody to zadanie nie wprowadza.
9. Kolory i siła światła stoją w pliku tokenów `src/browser/tokens.css`, a kod sceny je stamtąd czyta. Kolory światła, szronu i efektów (kurzu, drobinek) dobiera wykonawca do nowego światła. Prośba o scalenie pokazuje liczby i zrzuty: czy efekt odróżnia się od rzeczy, przy której stoi, i czy nic go nie zasłania. Koloru i krycia chłodnej warstwy (`--scene-chill`, `--scene-chill-opacity`) zadanie nie zmienia: robi to tylko Mariusz.
10. Kontrast szronu wobec śniegu, co najmniej 3:1 (D-271), jest zmierzony na nowo na śniegu w świetle nowej sceny, przy każdym odcieniu passy, w najmniej korzystnym miejscu, na którym leży krawędź szronu, z cieniem, mgłą i światłem ogniska włącznie, a `tests/view/scene-frost-contrast.test.mjs` trzyma nowe zmierzone kolory śniegu.
11. Gdy przeglądarka nie umie narysować sceny albo przestaje umieć w trakcie wyprawy, wyprawa idzie dalej. W miejscu sceny stoi nieruchomy obraz lasu, a pod nim, na jednolitym tle, zdanie „Nie da się teraz pokazać animacji, ale gra działa dalej.”.
    - Na nieruchomym obrazie nic nie leży: ani plakietki, ani szron, ani szarość pauzy, ani chłodna warstwa. Stan wyprawy gracz czyta z reszty ekranu.
    - Gdy przeglądarka znów może rysować, scena wraca sama i pokazuje bieżącą chwilę wyprawy.
    - Błąd w kodzie samej sceny, przy starcie albo w trakcie rysowania, kończy się tak samo i nie psuje reszty ekranu. Scena nie ponawia wtedy próby co klatkę, tylko przy następnym wejściu na ekran wyprawy.
    - Każde przejście w ten stan zostawia jeden wiersz w konsoli przeglądarki, z przyczyną i bez danych gracza (reguła „Hiding a failure” w `guidelines/coding.md`, D-252).
    - Przeglądarka, która rysuje bez karty graficznej, dalej umie rysować, więc gracz dostaje w niej scenę.
12. Nieruchomy obraz pokazuje ten sam las co nowa scena: te same drzewa w tych samych miejscach i tej samej wielkości, w pełnym świetle i bez odcienia passy. Światło daje tylko scena, więc w pliku nie ma cieni, mgły, poświaty ani rozmycia (D-315); nie ma w nim też rekwizytów ani ogniska. To jeden plik dla obu rozmiarów sceny. Zastępuje dzisiejszy `forest-scene.png`, który też jest w pełnym świetle i bez cieni.
13. Zanim obrazki sceny się wczytają, w jej miejscu stoi ten sam nieruchomy obraz, bez zdania. Las nie przesuwa się, gdy scena go zastępuje, a gracz nigdy nie widzi pustego miejsca.
    - Gdy któryś obrazek się nie wczyta, gra raz ponawia pobranie brakujących. Dopóki to trwa, zdania nie ma.
    - Gdy i to się nie uda, gracz widzi to, co w punkcie 11: nieruchomy las i zdanie, a w konsoli zostaje wiersz. Przy następnym wejściu na ekran wyprawy gra próbuje wczytać obrazki jeszcze raz.
    - Gdy obrazki są już wczytane, po powrocie na ekran wyprawy od razu stoi scena; nieruchomy obraz nie miga.
14. Okno końca wyprawy otwiera się jak dziś, po efekcie śmierci albo rozwiązania. Otwiera się od razu, gdy efekt nie może się skończyć: gdy scena została ukryta w jego trakcie, gdy przeglądarka jej nie rysuje albo gdy obrazki jeszcze się nie wczytały. Scena, która potem wraca, pokazuje ostatni obraz tej chwili i nie odgrywa efektu drugi raz.
15. Scena sama czyta ustawienie ograniczonego ruchu i trzyma się go, jak podaje D-317. Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek.
    - Jedną klatkę rysuje jednak zawsze, gdy zmieni się to, co ma być widać: po odzyskaniu rysowania, po wczytaniu obrazków, po zmianie rozmiaru lub układu, po „Restart” i po wczytaniu gry, także w pauzie.
    - Dojścia i efekty biegną według czasu, nie według liczby narysowanych klatek. Po przerwie w rysowaniu postać stoi tam, gdzie powinna być teraz, a efekt, który w tym czasie minął, przepada.
16. Stara scena znika z kodu: jej elementy, reguły i animacje CSS oraz testy, które sprawdzają je zamiast wymagania. Nowa scena nie opiera się na żadnym ukrytym elemencie starej (w próbie takie elementy mówiły, kiedy kończy się dojście i chwila). Zostaje to, czego używają inne miejsca: animacja klatek w pasku Siedziby i na ekranie Postać, obrazki postaci na kartach i wiersz ciała.
17. Testy automatyczne sprawdzają to, co scena ma pokazać: kto gdzie stoi, która klatka ruchu, kiedy kończy się chwila i co widać, gdy rysowania nie ma. Wygląd ogląda agent w prawdziwej przeglądarce, a ten sam obraz tej samej chwili dostaje na tym samym komputerze, zatrzymując zegar przeglądarki narzędziem, którym ją prowadzi. Gdy zatrzymanie zegara nie zatrzymuje sceny, wykonawca wraca z pytaniem i nie dodaje do gry żadnego przełącznika.
    - Dowodem karty graficznej jest nazwa, którą podaje płótno samej gry, odczytana narzędziem prowadzącym przeglądarkę. Nazwa rysowania programowego (SwiftShader, llvmpipe, Microsoft Basic Render Driver) dowodem nie jest.
    - Gdy przeglądarka na komputerze wykonawcy nie używa karty graficznej, wygląd zostaje niesprawdzony: wykonawca wraca z tym i nie scala.
18. Treść licencji MIT biblioteki three.js trafia do graczy razem z grą; sam komentarz, który zostawia budowanie, jej nie zawiera. Serwer gry podaje ją jako osobny plik tekstowy, tak jak dziś licencję kroju pisma Geist (`OFL.txt`, kopiowany w `scripts/static-files.mjs`). Na ekranach gry nic z tego powodu nie przybywa.
19. Teksty dla agentów i opisy opisują nową scenę:
    - `guidelines/styleguide-browser-view.md`, rozdział „The screen of a map run”: punkty, które zaczynają się od „Warstwy sceny od dołu”, „Odcień miesza się trybem”, „Poświata Otuliny to dwa pasma”, „Szron buduje CSS” i „Ostatni obraz chwili”;
    - tabela plików w `guidelines/coding-browser-module.md`;
    - skill `loop2-play`: jak zatrzymać i przesunąć zegar oraz jak dowieść, że ogląda się scenę narysowaną przez kartę graficzną;
    - skill `loop2-scene-art` tam, gdzie mówi o lesie, warstwach i ocenie efektu, razem z tym, jak zrobić od nowa nieruchomy obraz po zmianie lasu albo skali; jego skrypt `preview.mjs` i polecenia w `SKILL.md` biorą dziś `forest-scene.png` o wymiarach 336 × 152 px za tło i dalej mają działać; oba skille w `.claude/skills/` i w kopii w `.agents/skills/`;
    - `README.md`, opis obrazków z `assets/sprites/`.
20. Do fundamentu wchodzą wpis „What draws the scene of a map run?”, zmiana D-04 oraz te części dalszych wpisów, które kod tego zadania czyni prawdziwymi. Które to części, podaje *Decisions in play*. Teksty, które powtarzają dzisiejszą D-415, zmieniają się razem z nią; ich listę podaje *Context*.

### Acceptance criteria

- Po scaleniu gra jest grywalna na każdej mapie: scena nigdzie nie jest pusta i żadna czynność nie traci obrazu, który ma dziś. Wykonawca sprawdza to przed scaleniem. Źródło: dziennik zmian planu, 2026-12-23, „każde zadanie zostawia po scaleniu grę grywalną: bez pustej sceny i bez czynności, której obraz znika do następnego zadania”.
- Postać nie zostaje w pół drogi, a chwila nie zostaje niedokończona. Źródło: ryzyko nazwane w definicji przy wpisie „What draws the scene of a map run?” („its removal may bring stuck walks and unfinished moments”).
- Prośba o scalenie zawiera dowód, że zrzuty pokazują scenę narysowaną przez kartę graficzną, a nie programowo, i że na jej miejscu nie stoi nieruchomy obraz. Zrzuty są w układzie komputera i przy obszarze strony szerokości 360 px, w przeglądarce na komputerze wykonawcy; telefon Mariusza nie jest do tego potrzebny. Źródło: odpowiedź na Q3 i werdykt 3 krytyki pierwszej rundy.

### Questions to settle

Odpowiedzi na Q1–Q6 dał doradca dnia za Mariusza, 2026-12-23. To decyzje doradcy, nie słowa Mariusza: Mariusz jeszcze ich nie potwierdził i może każdą zmienić. Wtedy poprawia się definicję, ten dokument i grę.

- Q1. Jak scena rysuje las, a od zadania 3 także jedenaście pozostałych krajobrazów?
  - Answer: perspektywa z próby. Rzeczy stoją osobno, a dalsze są mniejsze. Piksele dalszych drzew są nierówne. Definicja jest do tego dopasowana i zatwierdzona na nowo (D-349, odcisk 2bad9cbf).
  - Not chosen:
    - a) płaskie obrazki jak dziś, a na nich postać, zwierzęta i światło — najmniej pracy, ale wobec próby brakuje: dalsze drzewa nie są mniejsze, nie ma mgły gęstniejącej z odległością, drzewa nie rzucają cieni
    - b) rzeczy stoją osobno, bliżej i dalej, wszystkie w jednej skali — piksele są równe, zostają mgła i cienie, ale głębia jest słabsza niż w próbie; nikt tej drogi nie narysował
  - Source: doradca dnia za Mariusza, 2026-12-23: „1 c. Wzorem w zatwierdzonej definicji jest próba, w którą grał. Powiedział o niej „wygląda bezproblemowo” i „gra wygląda dużo przyjemniej”. Zrzuty obejrzałem.” O jednym miejscu w kodzie, tego samego dnia: „Ułatw to: niech ustawienie dalszych rzeczy jako mniejszych i równych stoi w zadaniu 1 w jednym miejscu kodu, żeby powrót do równej skali nie wymagał przepisywania sceny.”
- Q2.1. Gdzie stoją kolory i siła światła, a od zadania 3 także pory dnia i pogody?
  - Answer: w pliku tokenów `src/browser/tokens.css`. Od zadania 3 dane mapy mówią tylko słowem, na przykład „zmierzch” i „gęsty śnieg”, a plik tokenów mówi, jak to słowo wygląda. Ta sama odpowiedź obowiązuje w zadaniu 3 (pytanie 5 jego dokumentu).
  - Not chosen:
    - b) w danych gry, przy mapie — wszystko o mapie stoi razem i każda może mieć własny odcień, ale kolory gry stoją w dwóch miejscach, a test drugiego nie pilnuje
    - c) w kodzie sceny — wyklucza to definicja, *Touched parts and decisions*: „`browser-view-token-values` — kolory światła i pogody nie mogą stać w kodzie widoku poza plikiem tokenów”; cytat przyjęty
  - Source: doradca dnia za Mariusza, 2026-12-23: „D1 a” i „Cytat przy D1, ustalenia C1–C4 i wszystkie propozycje agentów przyjęte.”
- Q2.2. Kto wybiera kolory światła i pogody oraz nowe kolory efektów i ocenia, czy efekt widać?
  - Answer: wykonawca, a zrzuty i liczby stoją w prośbie o scalenie. Scalenie nie czeka na Mariusza, który może potem kazać je zmienić. Kolor chłodnej warstwy po śmierci z zimna zmienia tylko Mariusz.
  - Not chosen:
    - b) wybiera i ocenia Mariusz przed scaleniem — dzisiejsze zasady D-271 i D-415 zostają, ale zadania 1 i 3 czekają na jego przegląd, w zadaniu 3 do piętnastu pozycji i kolory efektów
  - Source: doradca dnia za Mariusza, 2026-12-23: „2 a.”; chłodna warstwa: definicja (sha256 7e4913c071dc), D-415: „The cold layer after a death of cold (D-322) keeps the colour the human chose for it, and only the human changes it.”
- Q3. Co ze sceny sprawdzają testy automatyczne, skoro ich środowisko nie rysuje obrazu, i jak agent dostaje dwa razy ten sam obraz tej samej chwili?
  - Answer: testy sprawdzają to, co scena ma pokazać. Wygląd ogląda agent w prawdziwej przeglądarce, na scenie narysowanej przez kartę graficzną, i pokazuje dowód, że nie patrzy na obraz zastępczy. Ten sam obraz dostaje na tym samym komputerze, zatrzymując zegar przeglądarki narzędziem, którym ją prowadzi, o ile scena niczego nie losuje inaczej przy każdym otwarciu. Gdy to nie zadziała, wraca z pytaniem.
  - Not chosen:
    - b) zegar zatrzymuje ukryty przełącznik w samej grze — pewniejsze niż narzędzie z zewnątrz, ale kod do sprawdzania trafia do graczy
    - c) do tego testy porównują przed każdym scaleniem zrzuty samej sceny z zapisanymi wzorami — łapie też zepsuty wygląd, ale testy są wolniejsze, wzory trzeba odnawiać po każdej zmianie rysunku, a różne komputery dają fałszywe alarmy; trzeba by uzupełnić D-87
  - Source: doradca dnia za Mariusza, 2026-12-23: „D2 a” i „D2: gdy zatrzymanie zegara nie zadziała, wykonawca wraca z pytaniem, zamiast dodawać przełącznik w grze.”
- Q4. Jakie zdanie czyta gracz pod nieruchomym obrazem, gdy przeglądarka nie rysuje sceny?
  - Answer: „Nie da się teraz pokazać animacji, ale gra działa dalej.”
  - Not chosen:
    - a) „To urządzenie nie pokazuje animacji. Wyprawa trwa dalej.” — na pauzie i po śmierci drugie zdanie jest nieprawdą, a przy chwilowej utracie rysowania pierwsze
    - b) „To urządzenie nie pokazuje animacji.” — gracz może pomyśleć, że wyprawa stoi, a przy chwilowej utracie rysowania to nieprawda
  - Source: doradca dnia za Mariusza, 2026-12-23: „D3 c”
- Q5. Czy animowana scena wraca sama, gdy przeglądarka odzyska możliwość rysowania?
  - Answer: tak, i pokazuje bieżącą chwilę wyprawy.
  - Not chosen:
    - b) nieruchomy las zostaje do ponownego otwarcia gry — prościej, tak robi próba, ale gracz traci animację i nie wie, że wystarczy odświeżyć grę
  - Source: doradca dnia za Mariusza, 2026-12-23: „D4 a”
- Q6. Co widzi gracz, gdy obrazki sceny się nie wczytają, na przykład przez zerwane połączenie?
  - Answer: to samo, co przy przeglądarce, która nie umie rysować: nieruchomy las i zdanie „Nie da się teraz pokazać animacji, ale gra działa dalej.” Zanim zdanie się pojawi, gra raz ponawia pobranie brakujących obrazków. Przy następnym wejściu na ekran wyprawy próbuje jeszcze raz. Koszt: brak jednego małego obrazka zabiera całą animację do następnego wejścia.
  - Not chosen:
    - b) nieruchomy las bez zdania, tak jak w czasie wczytywania — najmniej kodu, ale gracz nie wie, czy gra działa, i nie odróżnia wolnego połączenia od zerwanego
    - c) scena rusza z tym, co się wczytało, a brakującej rzeczy nie widać — postać może schylać się nad niczym albo sama zniknąć, więc trzeba osobno ustalić, bez których obrazków scena nie rusza
  - Source: doradca dnia za Mariusza, 2026-12-23: „1 a” i „Do 1: zanim pojawi się zdanie, gra raz ponawia pobranie brakujących obrazków, żeby chwilowa utrata zasięgu nie zabierała animacji na całą wyprawę.”

## Context

- Definicja: `definicja_projektu_5_loop2.md`, sha256 7e4913c071dc, odcisk 2bad9cbf, zatwierdzona 2026-12-23. Zmiany po pierwszej rundzie przyjął doradca dnia, a Mariusz jeszcze ich nie potwierdził. Plan: sha256 3b452aa1b619.
- Scalenie: zadanie scala się od razu do `main`, a każde scalenie do `main` aktualizuje grę na serwerze, więc gracze widzą tę scenę bez wcześniejszego obejrzenia przez Mariusza. Mariusz, 2026-12-23: „graczy nie ma za dużo, więc lecimy z b” (dziennik zmian planu). Dlatego nowa scena i usunięcie starej idą w jednej prośbie o scalenie.
- Próba: `(the trial's worktree)`, pliki `src/browser/view/stage*.ts` i `scene-stage.tsx`. Definicja: „Jej kod jest wzorem do obejrzenia, nie kodem gry.” Katalogu nie wolno zmieniać: nie jest zapisany w gicie.
- Zrzuty próby: za dnia `(the trial's worktree)\.runs\shots\full-1440-1.png`, dzisiejsza scena obok `switch-flat.png` w tym samym katalogu.
- Czego z próby nie przenosić: doby zależnej od minuty wyprawy, padającego śniegu, śladów stóp, przybliżenia kamery i trzęsienia obrazu w walce, postaci składanych w kodzie, śniegu i płomienia rysowanych kodem, ograniczenia gęstości ekranu do 2,5 ani karty postaci przesuniętej o 0,05 w stronę kamery. Pogodę i porę dnia daje zadanie 3, kamerę i ciosy zadanie 6, a postacie zadania 4 i 5.
- Pliki lasu leżą w grze poprzedniej, `(the predecessor game's repository)\public\sprites\`, więc nie trzeba ciąć arkuszy paczki od nowa: `pine_low.png` i `pine_low2.png` (sosna z młodą sosną obok, w jednym obrazku), `pine_tall.png`, `pine_tall2.png`, `tree_snow.png`, `sap_snow.png` (małe ośnieżone drzewko) i kafelek śniegu `ground.png` (32 × 32 px).
- Porównanie z `assets/sprites/forest-scene.png`, 2026-12-23: próbki pikseli pięciu drzew zgadzają się w całości, a `pine_tall2.png` w 89%, bo jego czubek wystaje tam ponad brzeg, a część zasłaniają inne drzewa. Dolne 42 rzędy śniegu to dokładnie powtarzany `ground.png`. `tree_bare.png`, `sap_bare.png` i `bush.png` z tego samego katalogu w dzisiejszym lesie nie stoją.
- Plików próby `trial-tree0.png`–`trial-tree6.png` nie brać: to wycinki gotowego obrazka, niektóre z kilkoma drzewami naraz, a wysoka sosna ma w nich uciętą koronę.
- Każdy nowy plik obrazka wchodzi jako PNG z samymi pikselami i do opisu obrazków w `README.md`, z którego korzysta niezmiennik `sprite-credits`; serwer musi go podawać (`loop2-container-sprites`).
- Pomiar z próby: kod gry pobierany przy każdym otwarciu rośnie z około 224 do około 380 kB po kompresji (`(the main checkout)\.runs\technology\scene-drawing.md`, 2026-12-23); definicja to przyjmuje.
- Biblioteka wymaga WebGL 2. Gdy go nie ma, jej konstruktor rzuca wyjątek, który gra musi złapać, zanim dojdzie do Reacta (ten sam plik, „Browsers without WebGL 2”).
- Przeglądarka może odebrać rysowanie w trakcie gry, na przykład żeby oszczędzać baterię; po odzyskaniu biblioteka odbudowuje się sama, sprawdzone na małej scenie na komputerze, nie na telefonie (ten sam plik, „Lost WebGL context”). Utratę i odzyskanie rysowania wywołuje na płótnie gry rozszerzenie WebGL `WEBGL_lose_context`, a brak obrazków zablokowanie ich adresów w narzędziu, które prowadzi przeglądarkę; gra nie potrzebuje do tego przełącznika.
- Licencja MIT wymaga swojej treści w każdej kopii (ten sam plik, „Licence”).
- Przeglądarka agenta może rysować bez karty graficznej (ryzyko 1 w tym samym pliku). Próba uruchamiała Chrome z przełącznikami `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist` (`trial/check.mjs`).
- Zatrzymanie zegara: dokumentacja Playwrighta (https://playwright.dev/docs/api/class-clock, czytana 2026-12-23) zapowiada, że zegar zastępuje też `requestAnimationFrame` i `performance`. Nikt nie sprawdził tego na tej scenie.
- Nagrzewanie telefonu i zużycie baterii przy dłuższej grze nie są sprawdzone (definicja, *Inputs and constraints*).
- Przeglądarka ogranicza liczbę płócien three.js żywych naraz na stronie (`scene-drawing.md`, „Added after the critique”; liczby nie potwierdzono), więc gra ma w każdej chwili najwyżej jedno. Próba trzyma jedno przez cały czas otwarcia strony i przenosi je między ekranami, co usuwa też miganie po powrocie.
- Plik ma najwyżej 800 linii kodu, a funkcja 200 (D-425); `src/browser/view/scene.tsx` i `src/browser/view/scene-picture.ts` mają dziś 894 i 814 linii z komentarzami.
- Co scena ma pokazać, liczą dziś osobno od rysowania `src/browser/view/scene-picture.ts`, `scene-memory.ts` i `scene-archetype.ts`; miejsca i obrazki stoją w `src/browser/sim/data/scene.ts`. Dokąd idzie postać, ustala `goalOf` w `scene-picture.ts`; czynność spoza jej listy zostawia postać w miejscu.
- Na efekt końca czeka dziś `src/browser/view/run-screen-state.ts` (`effectPending`), nie wiedząc, czy scena w ogóle rysuje; okno otwiera dopiero wiadomość od sceny, więc musi ona przyjść także wtedy, gdy sceny nie ma.
- Odcień passy nakłada dziś `mix-blend-mode: color`, które zachowuje jasność. Światło o chłodnym kolorze pomnożone przez kolor rzeczy ją przyciemnia, a próba tego nie rozstrzyga, bo jej światło idzie tylko od białego do ciepłego. Dzisiejsze kolory śniegu, z których wynika 2,4%, stoją w `tests/view/scene-frost-contrast.test.mjs`.
- Projekt 3 biegnie równolegle i dokłada czynności. Cykl tego zadania może ruszyć przed jego zadaniem 5 (wytwarzanie-rzemieslnika); oba zmieniają `scene-picture.ts`. Kto scala jako drugi, powtarza testy na połączonym kodzie (dziennik zmian planu).
- Miejsca, które powtarzają dzisiejszą D-415 i zmieniają się razem z nią:
  - `guidelines/styleguide-browser-view.md`: zdanie „czy efekt z tą wartością wygląda dobrze, ocenia człowiek na tych zrzutach przy prośbie o scalenie” (około linii 754) i słowa „jej kontrast ocenia człowiek (D-415)” w punkcie o poświacie Otuliny (około linii 1702);
  - skill `loop2-scene-art`: „D-415 (the human judges the colour of an effect against its prop…” na początku (około linii 17), „the human judges them (D-415)” pod „The three checks” (około linii 86) i pod „Who judges, and the reviewer” (około linii 180);
  - `src/browser/tokens.css`, komentarz przy `--scene-otulina-glow`: „D-415 leaves the colour against the ground and the prop to the human at the request” (około linii 304).
- Zmieniając D-04, cykl poprawia też trzy miejsca wpisu, które mówią o usuwanym zdaniu: przykład *complies* „the scene starting the turn of a mage that is walking from the place the browser gives for it”; w *Rationale* słowa „the place the mage has reached on a walk the browser gives, since the browser draws the walk (D-319)”; w *Rejected* drogę „with the scene counting the place of the mage from the moment its walk starts and the clock itself”.
- *Rationale* D-415 w definicji mówi, że odpowiedzi dał doradca dnia, a Mariusz ich nie potwierdził. Cykl sprawdza, czy to dalej prawda, zanim wpisze te słowa do spisu decyzji.
- Od tego zadania zależą w planie zadania 2, 3 i 4.

## Questions carried to cycle

- Które części obrazu rysuje płótno, a które zostają elementami strony nad nim. Wiążą: słowa plakietki i ikony mają rozmiar własny, niezależny od skali sceny (D-349, D-320), a kolejność warstw podają D-315 i D-322.
- Po jakiej przerwie gra ponawia pobranie brakujących obrazków.
- Czy płótno zostaje między wejściami na ekran wyprawy, czy powstaje od nowa bez mignięcia.
- Jak podzielić kod sceny na pliki, żeby zadania 3, 6, 7 i 8 zmieniały różne z nich.

Oba otwarte pytania definicji, które dotyczyły tego zadania (o testy sceny i o miejsce kolorów), mają odpowiedzi w planie i wyżej, w Q3 i Q2.1.

## Human actions

none

## Decisions in play

Obecne decyzje są cytowane z `foundations/decisions.md` przy main 32172129, a brzmienia z definicji z `definicja_projektu_5_loop2.md`, odcisk 2bad9cbf, *Projected foundation changes*, spod tych samych nagłówków.

### Brzmienia z definicji i część, którą czyni prawdziwą to zadanie

Wpis, który plan każe dokończyć innemu zadaniu, wchodzi do fundamentu w części, którą kod tego zadania czyni prawdziwą, a zdania, które przestają być prawdą, znikają (dziennik zmian planu; WAY-126 the-way).

#### (new) — What draws the scene of a map run?

Wpisuje to zadanie, w całości poza słowami „and what it wears”: te dokłada zadanie 9, bo dopiero ono pokazuje rzeczy na postaci.

> The library three.js draws the scene of a map run, on one canvas in the browser, and no other graphics library stands in the game. The screens around the scene stay in React and no wrapper of three.js for React comes in. Between frames the scene may remember only what D-04 and D-532 name for it, and it holds no other state of the game.
>
> Siedziba, the screen Postać and the scene show a figure and what it wears from the same picture files.

#### (new) — What does the player see where the browser cannot draw the scene?

W części: wszystko poza osobnym plikiem dla każdego rodzaju miejsca. Do zadania 3 każda mapa ma ten sam obraz lasu, więc wpis mówi o nieruchomym obrazie lasu ze sceny. Resztę wpisuje zadanie 3, a zadanie 10 może podmienić obraz lasu.

> Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the landscape of the map's kind of place, one file for each kind, and under it, on a solid background, a sentence that the animation cannot be shown now and that the game still works. Once the browser can draw the scene again, the scene comes back by itself at the current moment of the map run. The game keeps no second, simpler scene.

#### D-04 — What is the game built with?

Wpisuje to zadanie, w całości. Znikają słowa „and for the scene the place the browser gives for the mage while it walks”.

> The game is written in TypeScript and runs in the browser. Its simulation is a set of pure
> functions, of which those that pass game time take a game state and a span of game minutes and
> return the next game state together with the events it produced, and real time enters the
> simulation only as an argument.
>
> The browser view draws the game only from the game state, the
> game's content data, the moment of the browser's clock, which it reads and passes to the
> simulation, the address of the page for the screen it shows (D-281), the system's setting for
> reduced motion for the scene (D-317), the width of the page area for the layout of a screen (D-396), the saver's sentence for the row of saving (D-208, D-407),
> and, for the scene and the chronicle, its previous reading of the game state and the events the
> simulation returned, for the chronicle also the player's acts on the copy with the copy before each
> act and after it (D-348),
> and from the memories that the decision D-532 names; it changes
> the game state only through functions of the simulation, to which it passes
> the player's choices, the passing of real time and a saved game state the browser downloaded from
> the server or the unsaved game state it kept in the page's memory after a save found no session (D-211).
>
> For the blow marker of the health cell of the body row (D-450) the browser view also draws from the
> events the simulation returned, as it does for the scene, and which explanation of the body row
> stands open is the state of the own component of the screen of a map run (D-407). For the hints of
> the tutorial (D-482) the browser view also draws from a memory of the page, in neither the game
> state nor the save, of which hints have stood on the screen without yet counting as shown and of
> which moments of hints, once begun, still last, and it passes a hint that comes to count as shown
> to a function of the simulation. At each entering of the screen Wiedza, an act of the player, the
> browser view passes the entering to a function of the simulation, which sets the counts that tell
> what is new, and through the visit draws the plaques „nowe” and the dots of the tabs from the
> counts held before it, kept in the state of the screen's own component (D-407).
>
> The game state stores the moment of the browser's clock at which the page made the game, which the
> page passes to the function that makes a new game, every save and load keeps, and which tells one
> game of an account from another (D-441).

#### D-271 — Where do the scene's pictures come from?

W części, tylko ostatni akapit, bez słowa „weather”. Zastępuje on ostatni akapit dzisiejszej D-271 („CSS may draw in the scene layers…”), razem ze zdaniem, że kolor światła pochodzi z wyboru człowieka; o kolorze chłodnej warstwy mówi odtąd D-415. Pozostałe akapity dzisiejszej D-271 zostają bez zmian, także ten o rzemieślniku. Resztę wpisują zadania 3–7 i 9, jak podaje dziennik zmian planu.

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack; only a movement a kept figure of a pack lacks is drawn from that figure. A picture of a pack the game already uses — Pixel Crawler, LPC Wolf, „[LPC] bears, deer, lions and more” and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.
>
> Every picture is kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built, and a sprite file holds pixels alone. The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.
>
> The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler, the regions differing by their pictures and Pustkowie standing on dry ground.
>
> The view may draw without a picture file only what has no drawing of its own — light, weather, specks and the frost — while a character, a creature or a thing comes from a file. The colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the ground it lies on.

#### D-315 — Where does the tint of the scene's light stand?

W tym zadaniu prawdziwe staje się to, co mówi całe brzmienie, dla jednego światła dnia i odcienia passy. Nieruchomy obraz też jest plikiem, więc nie ma w nim cieni ani mgły (To do 12). Zadanie 3, które dokańcza wpis, dokłada światło i pogodę mapy oraz relację do wpisu o nich.

> The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file. The badge over the character's head and the plaques of a discovery stay outside them on their solid `panel` background (D-320, D-322), and so do the specks of light after a completion and the frost on the edges of the frame, which keep their own colours; the cold layer after a death of cold (D-322) lies over the light, under the frost.

#### D-316 — What does the scene show, and from what does it draw?

W części: prawdziwy staje się akapit „The scene is drawn anew frame by frame…”. Znikają słowa „Motion comes from CSS at a fixed beat that does not depend on the pace, with no loop of drawing”. Do dalszych zadań zostają dzisiejsze zdania: patyki, krzak i mech stoją zawsze (do 7), walka jako szamotanina w obłoku kurzu, bez pojedynczych ciosów (do 6), odcień idący za passą (do 3). Tury walki przychodzą z zadaniem 6. Wpis dokańcza zadanie 7.

> The scene draws the character, its campfire, what attacks it and the moment of the map run from the game state, its previous reading, the events and the turns of a fight the simulation returned, and it holds no state of the game, the picture of each resource, creature and archetype it shows standing in the game's data. The props of the resources the map holds, and no others, always stand in the scene, and the campfire only while it stands on the character's tile, burning with a fire that moves or extinguished, the same picture in `grayscale(1) brightness(0.55)` and without motion.
>
> What attacks the character runs in from the right edge of the frame and stands on the right of the character, facing it, or on its left where the character stands at the right edge, and the character turns toward it. A defeated creature falls where it stood and is gone, a creature that departs runs off to the right edge it came from, and after a death of the character or the solving of the map in the minutes of a fight it stays beside the character, standing still.
>
> The scene is drawn anew frame by frame while time goes on, its movements at a beat of their own that does not follow the pace, and it stands still where D-322 says.
>
> While Otulina lasts the scene draws its lasting effect around the mage from the game state.
>
> The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character, on its right or, where the figure does not fit in the frame there, on its left, the two facing each other, and at „Wznów” it runs off to the right edge of the frame, as a creature that departs does. Where a creature attacks the character in the same game minute, the creature stands where it stands at every attack and the figure on the other side of the character or, where it does not fit in the frame there, behind the creature, no figure standing on another.

#### D-349 — What size is the scene on the screen of a map run?

W części, z ostatniego akapitu: krajobraz w perspektywie, dalsze rzeczy mniejsze, piksele krajobrazu mogą stale być nierówne, a postacie, zwierzęta, ognisko i rekwizyty mają równe. Bez pogody (zadanie 3) i bez kamery w walce (zadanie 6, które dokańcza wpis). Dwa pierwsze akapity są te same co dziś.

> The scene has two sizes, one and two times its picture of 336 × 152 px: 672 × 304 px in the
> computer layout, and in the phone layout the larger of the two that the place of the scene holds, a
> classic scrollbar counted in the width of the window, so 336 × 152 px at a page area 360 px wide; the
> game keeps no fractional scale of it. Where a few pixels of the width are missing for the whole
> picture, the sides of the scene are cropped slightly, and the crop hides nothing the player acts
> with, such as a creature or an item.
>
> Whatever the scene draws is drawn for these two sizes, and its small elements, such as the icon on
> the plaque of a discovery and the badge over the mage's head, stay readable at either, drawn at a
> size of their own, independent of the scale of the scene, where shrunk with it they are not.
>
> In a fight the camera of the scene comes closer, up to 1.28 times, and goes back when the fight ends, and until it is back a pixel of any picture in the scene may take an uneven number of pixels of the screen. The scene draws its landscape in perspective, what stands farther away in it smaller, so a pixel of the landscape and of the weather, farther away or nearer than the character, may take an uneven number of pixels of the screen at all times, while the characters, the creatures, the campfire and the props keep equal pixels whenever the camera does not stand closer. The frost and the badge over the head do not move with the camera, and under the system's setting for reduced motion the camera stays where it is.

#### D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?

W części: pierwszy akapit bez słów „its weather” oraz pierwsze zdanie drugiego akapitu, o obrazku z paczki. Zdanie o krajobrazach wpisuje zadanie 3, a zdanie o rzeczach bez obrazka zadanie 7, które dokańcza wpis.

> The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost, and judges, from the numbers and the picture the request of the change shows, whether the colour of an effect stands out from the prop it stands at and whether another element of the scene covers it; the merge does not wait for the human, who may have any of it changed afterwards. No threshold decides either, and a threshold binds only where a decision gives it, as D-271 gives the outline or the fill of the frost 3:1 against the ground it lies on. The cold layer after a death of cold (D-322) keeps the colour the human chose for it, and only the human changes it.
>
> A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271). A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards. The landscapes of the other eleven kinds of place (D-314) the maker draws from the accepted description of what each of them shows, and the merge does not wait for the human, who may have any of them changed afterwards.

#### D-532 — Which memories outside the game state does the browser view draw the game from?

W części, z ostatniego akapitu: gdzie stoi rysowana rzecz i jak daleko zaszedł jej ruch, czy obrazki się wczytały i czy przeglądarka umie rysować. Tury walki przychodzą z zadaniem 6, które dokańcza wpis.

> Besides the sources D-04 names, the browser view draws the game only from these memories, none of them in the game state or the save: for the mark beside the list „Program” and the number of a creature's record, the judgings and the record the browser remembers in its lasting storage for the signed-in account and the game (D-441); for the switch „Objaśnienia” in the header of the program, the legend of the colours of the rules and the descriptions under the cells of the pick, the setting of that switch, which the browser remembers in its lasting storage across reloads of the page (D-486); and the memories of the page: the folding of rule groups (D-294), the chronicle with the tab and the filter the player picks over it (D-339, D-346, D-383), the question „Zapisać, odrzucić, wrócić?” (D-324), whether the end-of-run window is open (D-371), the pull of the previous save and the reset control of Programy, which draw their buttons from the previous-save privilege the page keeps from the account's answer (D-400, D-401, D-402) and, for what one screen alone shows, the state of that screen's own component (D-407).
>
> The scene also draws from the turns of a fight a function of the simulation computed from the game state, from where a thing it draws stands and how far its movement has gone, from whether its pictures have loaded, and from whether the browser can draw it.

### Obecne decyzje, które zadanie zmienia w części podanej wyżej

#### D-314 — What does the background of the scene show?

Zmienia to zadanie, a całe nowe brzmienie, z dwunastoma rodzajami miejsc, wpisuje zadanie 3. Do tego czasu tło przestaje być nieruchomym obrazkiem: wpis mówi o lesie w śniegu, złożonym z tych samych obrazków paczki Pixel Crawler, które wycięła gra loop. O perspektywie mówi D-349. Znaczenie tego zdania człowiek przyjmuje przy scaleniu.

> The background of the scene is a still picture of a forest in snow, composed from the pictures of
> the pack Pixel Crawler that the predecessor game, loop, cut out.

#### D-04 — What is the game built with?

> The game is written in TypeScript and runs in the browser. Its simulation is a set of pure
> functions, of which those that pass game time take a game state and a span of game minutes and
> return the next game state together with the events it produced, and real time enters the
> simulation only as an argument.
>
> The browser view draws the game only from the game state, the
> game's content data, the moment of the browser's clock, which it reads and passes to the
> simulation, the address of the page for the screen it shows (D-281), the system's setting for
> reduced motion for the scene (D-317), the width of the page area for the layout of a screen (D-396), the saver's sentence for the row of saving (D-208, D-407),
> and, for the scene and the chronicle, its previous reading of the game state and the events the
> simulation returned, for the chronicle also the player's acts on the copy with the copy before each
> act and after it (D-348), and for the scene the place the browser gives for the mage while it walks,
> and from the memories that the decision D-532 names; it changes
> the game state only through functions of the simulation, to which it passes
> the player's choices, the passing of real time and a saved game state the browser downloaded from
> the server or the unsaved game state it kept in the page's memory after a save found no session (D-211).
>
> For the blow marker of the health cell of the body row (D-450) the browser view also draws from the
> events the simulation returned, as it does for the scene, and which explanation of the body row
> stands open is the state of the own component of the screen of a map run (D-407). For the hints of
> the tutorial (D-482) the browser view also draws from a memory of the page, in neither the game
> state nor the save, of which hints have stood on the screen without yet counting as shown and of
> which moments of hints, once begun, still last, and it passes a hint that comes to count as shown
> to a function of the simulation. At each entering of the screen Wiedza, an act of the player, the
> browser view passes the entering to a function of the simulation, which sets the counts that tell
> what is new, and through the visit draws the plaques „nowe” and the dots of the tabs from the
> counts held before it, kept in the state of the screen's own component (D-407).
>
> The game state stores the moment of the browser's clock at which the page made the game, which the
> page passes to the function that makes a new game, every save and load keeps, and which tells one
> game of an account from another (D-441).

#### D-271 — Where do the scene's pictures come from?

> The scene's pictures and the picture of the game behind the login card are sprites of the packs
> Pixel Crawler, LPC Wolf and „[LPC] bears, deer, lions and more”, and the dust of a miss and the cloud of a scuffle are sprites of the
> pack Smoke & Fire Animated Particle [16x16] recoloured to the scene's colours, all kept in
> `assets/sprites/` outside the directory the account and save server serves and copied into it when
> the application is built. The pictures in the picture band at the top of Siedziba, its clearing, fire, chest
> and characters, and the figure of a character on the screen Postać, are sprites of the pack Pixel
> Crawler kept there in the same way, the figure being the character in the frames of the idle sheet of its archetype, the
> picture a character of the band stands in, and the chest is one still picture whatever it holds. A sprite file holds pixels alone, the game credits each pack
> whose licence asks for a credit, the game takes the pack LPC Wolf under its licence CC BY 3.0, the
> bear's pictures come from the pack „[LPC] bears, deer, lions and more”, which the game takes under its
> licence CC BY 4.0 and credits, and the mage of the scene is the mage of Pixel Crawler.
>
> The picture of each region, which stands on the strip of the region on the screen Mapy and at the
> top of the page of each of its maps (D-272), is a picture of its own composed of sprites of the pack
> Pixel Crawler, every pixel of them unchanged, kept in `assets/sprites/` as the other sprites are, so
> that the regions differ by their pictures, and the picture of Pustkowie stands on dry ground.
>
> The craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running,
> gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of
> the palettes of the packs. A script joins the body and the outfit into the craftsman's sprite files
> before the game takes them (D-539), so that the game draws them as it draws the mage's, and each frame
> stands in the frame of the scene as the mage's does.
>
> CSS may draw in the scene layers, such as the tint of its light,
> the cold layer of a death of cold and the frost, and specks, and the frost and the specks are squares of one pixel of the scene on its
> grid in colours of the palettes of the packs, while the colours of the tint layer and of the cold layer have their source in
> the human's choice; whatever has a drawing — a character, a creature, a thing — comes from a pack, the craftsman's outfit drawn over a figure of a pack excepted,
> and the colour of an effect stands out from the ground it stands on, the outline or the fill of the
> frost by at least 3:1 against the snow it lies on.

#### D-315 — Where does the tint of the scene's light stand?

> The background picture of the scene is in full light and with no tint, and the tint of the scene's
> light is a layer over that picture, never a tint or a darkness in the picture's file. The layer lies
> over everything the scene draws — the background, the props, the campfire burning or extinguished,
> the mage, the wolf, the dust and the flying icon on its plaque — but the badge over the mage's head
> and the plaques of a discovery, which stay on their solid `panel` background (D-320, D-322), the
> specks of light after a completion, which stay in their own colours (D-322), and the
> frost on the edges of the frame, which lies over the layer and does not change its colour with the
> streak; the cold layer after a death of cold (D-322) lies over the layer of the tint, under the frost.

#### D-316 — What does the scene show, and from what does it draw?

> The scene draws the character, its campfire, what attacks it and the moment of the map run from the game
> state, its previous reading and the events the simulation returned, and it holds no state of the game,
> the picture of each resource, creature and archetype it shows standing in the game's data. Sticks, the
> berry bush and moss always stand in the scene, and the campfire only while it stands on the
> character's tile, burning with a fire that moves or extinguished, the same picture in `grayscale(1)
> brightness(0.55)` and without motion.
>
> What attacks the character stands beside the mage through the
> minutes of the combat: it runs in from the right edge of the frame and stands on the right of the
> mage, facing it, or on its left where the mage stands at the right edge, and the mage turns toward it;
> a death of the character or the solving of the map within the run leaves it standing beside the mage.
> The two scuffle, the creature in the frames of its bite and the mage in those of its idle sheet, with a
> small cloud of dust between them and no flash. A defeated creature falls where it stood and is gone, a
> creature that departs runs off to the right edge it came from, and after the character's death in the
> combat the creature stays beside the mage, standing still, as it does where the map run is solved in
> the minutes of a combat.
>
> Motion comes from CSS at a fixed beat that does not depend on the pace, with
> no loop of drawing, and a fight shows as a scuffle that pictures no single blow.
>
> The tint of its light (D-315), never blue and never greying the
> scene as the pause does, follows the streak: it goes evenly from a cool grey-green at streak 0 to
> a trace of the cool tint, 20 %, at the streak the map's condition asks for, stays there while the
> streak grows on, and is full warm gold only at a completion, and it leaves the brightness of the
> picture as it is and has no effect in the game. A loss of the streak while the map run goes on takes
> the tint back to the cool one over 2 s as a change of the scene's state, not an effect, which in the
> player's pause and at a discovery, where time stands still (D-322), begins where the scene goes on,
> while at a death, at a completion, at the start of a map run,
> after „Restart” and after a load the tint stands at once where the streak, or the completion, puts it.
>
> While Otulina lasts the scene draws its lasting effect around the mage from the game state, and the spells of combat stay in the scuffle with no flash of their own.
>
> The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character, on its right or, where the figure does not fit in the frame there, on its left, the two facing each other, and at „Wznów” it runs off to the right edge of the frame, as a creature that departs does. Where a creature attacks the character in the same game minute, the creature stands where it stands at every attack and the figure on the other side of the character or, where it does not fit in the frame there, behind the creature, no figure standing on another.

#### D-349 — What size is the scene on the screen of a map run?

> The scene has two sizes, one and two times its picture of 336 × 152 px: 672 × 304 px in the
> computer layout, and in the phone layout the larger of the two that the place of the scene holds, a
> classic scrollbar counted in the width of the window, so 336 × 152 px at a page area 360 px wide; the
> game keeps no fractional scale of it. Where a few pixels of the width are missing for the whole
> picture, the sides of the scene are cropped slightly, and the crop hides nothing the player acts
> with, such as a creature or an item.
>
> Whatever the scene draws is drawn for these two sizes, and its small elements, such as the icon on
> the plaque of a discovery and the badge over the mage's head, stay readable at either, drawn at a
> size of their own, independent of the scale of the scene, where shrunk with it they are not.

#### D-415 — Who judges the colour of an effect against the prop it stands at, and whether another element of the scene covers it?

> The human judges, at the request that brings an effect of the scene, whether its colour stands out from the prop it stands at and whether another element of the scene covers it, from the numbers and the picture the change shows, and no threshold decides either. A threshold binds only where a decision gives it, as D-271 gives the outline or the fill of the frost 3:1 against the snow.

#### D-532 — Which memories outside the game state does the browser view draw the game from?

> Besides the sources D-04 names, the browser view draws the game only from these memories, none of them in the game state or the save: for the mark beside the list „Program” and the number of a creature's record, the judgings and the record the browser remembers in its lasting storage for the signed-in account and the game (D-441); for the switch „Objaśnienia” in the header of the program, the legend of the colours of the rules and the descriptions under the cells of the pick, the setting of that switch, which the browser remembers in its lasting storage across reloads of the page (D-486); and the memories of the page: the folding of rule groups (D-294), the chronicle with the tab and the filter the player picks over it (D-339, D-346, D-383), the question „Zapisać, odrzucić, wrócić?” (D-324), whether the end-of-run window is open (D-371), the pull of the previous save and the reset control of Programy, which draw their buttons from the previous-save privilege the page keeps from the account's answer (D-400, D-401, D-402) and, for what one screen alone shows, the state of that screen's own component (D-407).

### Obecne decyzje, do których zadanie się stosuje

#### D-03 — How is the browser view built?

> The browser view is built in TypeScript with React, its screens written as `.tsx` components that draw from the game state, except a screen D-265 leaves in the browser's DOM APIs until a task moves it, and no other UI framework stands in its code or its runtime dependencies.

#### D-18 — Where does the game's content live?

> The game's content — game maps, items, creatures, character skills and their numbers — stands in
> data files. A game map, an item or a creature of a kind the simulation already handles is added by a
> change of data alone.

#### D-43 — What counts in the browser view as a value written in place of a design token?

> In the files of the part browser-view other than its file of design tokens, a value written in place of a design token is a colour in any notation — hexadecimal, functional, a named colour or a system colour — in styles and in TypeScript and, in styles, a size or spacing in `px`, `rem` or `em`, a font name, or a unitless stroke width, dash pattern, opacity or font weight, those four unitless kinds being all. None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — on the plaque of the icon flying to the mage and in the drawing of the map among them — from `text-strong`.

#### D-75 — When are complete player journeys tested in a real browser?

> Permanent tests of complete player journeys in a real browser are deferred, and a changed journey is checked manually. Automation is reconsidered when a critical-journey defect escapes smaller tests or repeated manual checking becomes a significant task cost; that task settles the tool and scope.

#### D-87 — When are whole-screen pixel comparisons used?

> Whole screens are not preserved by pixel-by-pixel image comparison, while agreed appearance rules keep their checks and a changed appearance is inspected in a browser. Image comparison is reconsidered on a concrete visual defect or an agreed requirement for an exact layout; this exclusion does not cover the safety of external icons or fonts.

#### D-88 — How are real browser events, focus and SVG checked?

> Real browser events, focus and SVG rendering are checked manually after a change and are not automated; tests on a hand-made document model or on a ready-made document imitation prove only the logic they run, never real events, focus or rendering. Automation is reconsidered on a defect that such a test missed or together with the player-journey automation of D-75, and this exclusion never covers a trust boundary.

#### D-252 — How does loop2 write its failures to its logs, and what does it log?

> Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and
> departs from none of them. A log line of its Node.js code is one JSON object on one line, written
> through `console` with no library and under fixed field names, while its Bash scripts keep their own
> text, a line in the browser's console is plain text, and what a command prints to whoever ran it — the
> readiness line of the server, the sentence of `account-database-check` in the log of an image build,
> the report of `measure-passwords` for the script that ran it — is no log line, and where the command
> works on no value of a player's, as `account-database-check` does on a temporary database and
> `measure-passwords` on made-up passwords, its failure keeps the error's text there and gets no
> failure line in the log form of this decision, with `failure`, `kind`, `code` and `place`; the
> sentence by which `account-block`, `account-previous-save`, `account-role` or `account-backup` answers the operator is the matter of D-354.
>
> The product logs changes of a player's
> account and of access to it and operations that change what runs on the server or its backup, and no
> progress of a game and no housekeeping, and an agent adds alone an item that fits this principle, an
> identifier of a thing included, while anything that points to a person takes the human's consent.
> A change of the role of an account and each operation of the owner panel are such changes: each leaves one line with the number of the account changed, written after a change only, and no address and no number of the account of the owner who acted.

#### D-263 — Which tool bundles the browser's code?

> esbuild bundles the browser's code when the application is built.

#### D-270 — Which libraries built on React may the browser view take?

> A library built on React — a package other than `react` and `react-dom` whose entry in
> `package-lock.json` declares a peer dependency on `react` — counts as another UI framework under
> D-03, whether it draws anything or not, so none stands in the browser view's code or its runtime
> dependencies. A task that needs one names it in this decision and lets it through the check of
> browser-view-framework in the same change.

#### D-317 — How long do the scene's effects last?

> An effect of an ordinary event is a short sign of one event at the character or in a part of the
> scene — the flight of an icon, a cloud of dust, the run of a wolf, the outcome of a combat — and
> lasts at most 300 ms and shows no text at 8× and 16×, and an effect overdue when its turn comes is
> dropped. What the character does through an action, such as bending through a gathering or the
> scuffle through a combat, and a state of the whole scene, such as the tint, the cold layer and the
> frost, are no effect: the first lasts as long as the action, and the second changes at the rate set for
> it. The three moments in which time stands still — a discovery, a death and the solving of a map —
> have no such limit: the effect of each plays once, and then the scene stands on its last image until
> the moment ends with „Wznów”, „Restart” or „Zakończ”, and a scene drawn again on the same moment
> shows that image at once.
>
> The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts.
>
> The scene follows the system's setting for reduced motion: the frames stand
> still, every move from place to place and every change of its state shows its end at once, a short
> effect of an ordinary event appears still at its place for at most 300 ms and goes, and the effect of
> a moment shows its last image at once.
>
> The scene shows no flash of its whole area.

#### D-318 — Where does the mage go for each action?

> The mage walks to the place its current action leads it to: with „Zbierz” and „Obchód” to the
> sticks, the berry bush or the moss, as the target says, with „Wytwórz — ognisko”, „Zapal — ognisko”
> and „Zasil” with every fuel to the place of the campfire, with „Eksploruj”, „Wędruj”, „Idź” and „Idź
> — ognisko” to the right edge of the scene, always the same place, and while it waits, no program
> rule fitting, to the middle of the clearing. Where its action leads nowhere — „Zbierz” and „Obchód”
> with fibre, mushrooms or herbs as the target, „Zapal” and „Zjedz” with an item as the target,
> „Wytwórz” and „Opatrz” with an item as the target, „Otul”, „Wyczuj — {rzecz}” and „Odnów — {rzecz}”,
> and a fight — the mage stays where it stands. „Wyrzuć — {rzecz}” leads it nowhere either, and the
> mage stays where it stands.

#### D-319 — How does the mage walk to its place?

> The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms, at
> every pace, as a movement of the character and no effect of an ordinary event. A target that changes
> on the way turns the mage from the place it has reached. At the start of a map run, after
> „Restart”, after a load and under the system's setting for reduced motion the mage stands at its
> place at once, and under that setting the frames stand still.

#### D-320 — What stands over the mage's head?

> Over the mage's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight
> on the picture of the forest, holding the icon of the current action (D-291), beside it the action and its target, such as „Zbierz · patyk”, or the action alone where it has no target, such as „Eksploruj”, both in `text-strong`, and beside them the progress bar of that action with its fill
> in `positive` on a track in `highlight`. While the character waits no icon, no words and no bar stand there,
> and in combat neither an icon nor words do. Under the system's setting for reduced motion the bar jumps at the
> readings of the clock instead of filling smoothly between them.
>
> The fill of the bar, in `positive`, a role of the kind text, though it is no text, has a contrast ratio of at least 3:1 against what it stands on.

#### D-321 — Does a click on the scene do anything?

> The scene is a picture, not a control: a click on it does nothing and no pause sign stands on it.

#### D-322 — What does the scene show while time stands still?

> While the player's pause holds a map run, or the same pause in which the first map run of a game begins or the animation of the pick holds it, the scene is greyed with `grayscale(1) brightness(0.5)` and all its motion, the fire and the mage together, stands still.
>
> In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once and then stands on its last image until the moment ends with „Wznów”, „Restart” or „Zakończ”, and nothing but the effect moves while it plays, the fire standing as at every stop, and the mage too at a discovery and a completion: at a discovery the scene keeps its colours (D-122) and the icon of each thing discovered that the game's data gives an icon, each icon once, comes out of the forest on a plaque on `panel` with a frame in `discovery`, like the badge over the mage's head (D-320), and stands over the clearing, „Wznów” cutting the effect short; after a death no badge stands over the head, the mage falls in the frames of its death sheet, toward the middle of the frame so that it lies inside the picture, and lies grey with `grayscale(1) brightness(0.55)`, and after a death of cold a blue layer lies over the whole scene, above the tint of the light and under the frost (D-315), which after a death of hunger or in a fight stands nowhere; after a completion no badge stands there, the mage stands in colour and specks of light rise over the clearing and go out, over the full gold of the tint. At the stop at a discovery that the first attack makes, the creature already stands beside the mage, with no run in, and the scuffle begins at „Wznów”.
>
> At the discovery of an archetype (D-541) the icon of the archetype comes out on a plaque as the icon of every other thing discovered does, and the figure of the archetype already stands beside the character in the frames of standing, as D-316 places it, with no run in. Where the map run ends in that game minute, the scene shows no such figure.
>
> Where the map run ends in the game minute of a discovery the scene shows the effect of the end alone, and a moment has just begun where the events of the simulation call that returned the state carry it (D-04), so a scene drawn again on the same moment, after a return to the screen, a reload or a load, shows the last image of the effect at once (D-317, D-319). A scene under the system's setting for reduced motion shows the last image at once too (D-317).
>
> The frame of the plaque of a discovery stands in `discovery`, a role of the kind text, though it is no text, with a contrast ratio of at least 3:1 against `panel`, the solid background of the plaque, and the icon on the plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it (D-43).

#### D-364 — How does the mage show a gathering?

> While the mage gathers, with „Zbierz” or „Obchód”, fibre included, it bends in a loop through the whole action, from the moment it stands at the place of the action to its end, at the fixed beat of the scene's frames. Bending is a continuing occupation of the character, no effect of an ordinary event, so the limit of D-317 does not bind it. It faces the prop of what it gathers, as the game's data gives its side, and where the resource has no prop it bends as it stands.

#### D-365 — What flies when something is gathered?

> When a gathering ends with a piece more in the backpack, the icon of the gathered resource, the one the game's data gives it and the drawing of the map shows, flies in an arc from the prop of the resource to the mage on a small plaque on a solid `panel` background, and vanishes at the mage. A resource with no prop sends it from under the mage's feet, and „Obchód” sends one icon for its whole result.
>
> The icon on its plaque stands in `text-strong`, a role of the kind text, though it is no text and no text stands beside it, the role the icon in the badge over the mage's head takes too (D-320).

#### D-366 — Where does the dust of a miss stand?

> When „Zbierz” ends with no piece more in the backpack, a cloud of dust stands at the prop of the resource, and where the resource has no prop, under the mage's feet.

#### D-367 — Which readings of the game show an effect of the end of a gathering?

> The scene shows an effect of the end of a gathering, D-365 or D-366, only in a reading of a map run that goes on, drawn from a previous reading of the same map run, in which exactly one gathering ended and no action that takes pieces out of the backpack ended, and which a map run started does not accompany; it places the effect at the place the mage stands or walks to at the previous reading. Any other reading starts none, so that an effect overdue when its turn comes, one at a stop or in a reading that carries several ends, is dropped; an effect already running finishes, standing still while the scene does, unless the map run is left, the scene is hidden — by leaving the screen of the run or by the end-of-run window that stands in its place (D-370) — or a new map run starts, and an effect of a gathering that comes while another still runs takes its place, while the effects of the wolf (D-316), which belong to another part of the scene, are neither taken by it nor take it.

#### D-371 — Who remembers whether the end-of-run window is open, and where does „Koniec przejścia” stand?

> Whether the end-of-run window (D-368) is open is a memory of the page, kept by the game view and never written into the game state or the save: it is open when a map run ends and when the game is built on an ended map run, it becomes open again at every entering of the screen of an ended map run, and „✕”, Escape and the question „Zapisać, odrzucić, wrócić?” (D-173) close it, and the window stands only while it is open, the player is on that screen and no question stands. „Koniec przejścia” stands in the header before „Restart”, only while the map run has ended and the window does not stand, which includes the wait of the window for the scene's effect of the end (D-322), when it opens the window at once.

#### D-372 — What does the frost on the edges of the scene's frame show?

> The scene shows frost on the edges of its frame, never over its whole area (D-317), that follows the
> temperature of the character's body: none at 37 °C, growing in thickness as the body cools to
> 35 °C, at 36 °C half of its full thickness, 16 pixels of the scene at its deepest while the
> character is chilled, whatever the size of the scene on the screen, and taken back as the character warms at a fire. Its inner
> edge is ragged, so its thickness is the depth of its deepest teeth, and at the first pixel of
> thickness it is the outline alone, the fill coming with the next pixels. The frost lies over the layer of the tint (D-315).

#### D-373 — How does the flame of the campfire show how long the fire has left?

> A burning campfire in the scene shows its full flame while it has more than 20 minutes of burning
> left and a smaller flame in its last 20 minutes: the same flame on the same stones, cut down by hand
> from the frames of the full flame in colours of the pack Pixel Crawler, in the same number of frames
> and at the same beat, from a sprite file of its own, while the file and the 20 minutes stand in the
> scene's data. An extinguished campfire stays as D-316 gives it.

#### D-396 — In which browsers and from which window size does the game have to work?

> The game works in the current releases of Chrome, Edge and Firefox on a computer and of Chrome on a phone with Android; Safari, on a computer or on a phone, is outside that set. A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout, whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide.
>
> In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch. Nothing in the phone layout scrolls to the side, in a frame either, save a bar of tabs wider than its frame (D-276) and the strip of a region on Mapy (D-331), each scrolling inside its own frame while the page keeps the width of the window.
>
> Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch. A link inside a running sentence keeps the size of its text; a link that stands by itself as a control holds the minimum.
>
> A fault of the phone layout is fixed where a window of its width that is taller than it is wide shows it; a fault in a window narrower than 360 px, or one seen only in a window wider than it is tall, such as a phone turned sideways, is not fixed, and a fault of the computer layout in a window lower than 720 px is not fixed where no decision defines how the game looks there.

#### D-417 — How does an agent operate the game as a player does?

> An agent operates the running game in a real browser with Playwright CLI, and with Playwright MCP
> where the CLI fails, and reads motion from a stream of frames. This inspection adds to the checks
> D-75 and D-88 leave with a person and replaces none of them.

#### D-418 — Where do the screenshots that a task cycle of loop2 shows the human lie, and how does the description of its request embed them?

> The screenshots that a task cycle shows the human lie in the public GitHub repository `mariusznazar/screenshots`, in its directory `loop2/` and in that a directory for each cycle, named as the directory of the cycle's own record, on a branch of that repository named `loop2/` and the name of that directory, never on `main`, and the description of the request embeds each as an image by a link to its file in a particular commit of that repository, with `?raw=true` appended. That repository holds only the screenshots of public products and may be cleared after a long time, and the images of old requests then stop showing. The screenshots of the predecessor game, loop, deployed at `https://kantarion.bieda.it/`, may lie there too, since that game counts as a public product.

#### D-425 — How large may a function and a file of the code be?

> A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it. The limit on a function covers every file that ESLint checks under D-29 — the application, the scripts, the tests, the balance instrument, the JavaScript of the three agent-workflow directories D-29 names and the two root configuration files — and the limit on a file covers the same files outside `tests/`.
>
> Two exceptions stand whole over a threshold and no other does: the function `accountRoutes` in `src/server/account-routes.ts`, which is the one function that registers the routes of the server, nearly all of its lines being functions nested in it, and the file `src/browser/sim/saved-game.ts`, which keeps the whole turning of a saved document into game state, or into a refusal, in one checked file at a trust boundary. Adding an exception takes a human-accepted change of this decision.
>
> The rule runs as an ESLint run of its own, with the two size rules of ESLint alone, apart from the run on `eslint.config.mjs` that D-29 holds; that run leaves the rule set of D-29 and its configuration as they are, and is no change of D-29.

#### D-540 — Which figure does the scene show?

> The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype. What the decisions of the foundation give the mage as the figure of the scene, of the picture band of Siedziba and of the screen Postać — where it goes for an action, how it walks, what stands over its head, where it stands in the frame — holds for the figure of every archetype.

#### D-541 — How does an archetype come into the game?

> The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122). From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account (D-52).
>
> The band of that discovery reads „Poznano: {archetyp}” (D-122).

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-23

Wiersze 1–3 i 7 powtarzają wybór między pokazanymi drogami. Wiersze 4–6 przyjął doradca dnia za Mariusza, 2026-12-23: „2 a”; Mariusz jeszcze ich nie potwierdził, tak jak pozostałych.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Kolory i siła światła sceny stoją w pliku tokenów; dane gry nie podają koloru. | decision | Q2.1 | Wpisałby kolory światła do danych sceny w `src/browser/sim/data/scene.ts`, gdzie test kolorów nie zagląda. |
| 2 | Testy automatyczne sprawdzają, co scena ma pokazać, a jej wygląd ogląda agent w prawdziwej przeglądarce; gra nie ma przełącznika do sprawdzania, a zrzutów sceny nie porównuje się z zapisanymi wzorami. | decision | Q3 | Dodałby do gry przełącznik zatrzymujący scenę albo zapisane wzory zrzutów. |
| 3 | Agent zatrzymuje i przesuwa zegar przeglądarki narzędziem, którym ją prowadzi, i dowodzi, że ogląda scenę narysowaną przez kartę graficzną, a nie obraz zastępczy. | skill or instruction file: loop2-play | Q3 | Sprawdziłby wygląd na scenie rysowanej programowo albo na nieruchomym obrazie i uznał go za dobry. |
| 4 | Jedno miejsce w kodzie ustala, o ile mniejsze jest to, co stoi dalej, a równa skala zostawia scenę całą. | data or code: miejsce w kodzie sceny, które ustala skalę dalszych rzeczy | Q1, słowa doradcy dnia o jednym miejscu; To do 5 | Rozłożyłby wielkości drzew po danych każdego drzewa, a zadanie 3 powtórzyłoby to w jedenastu krajobrazach. |
| 5 | Zanim obrazki sceny się wczytają, w jej miejscu stoi nieruchomy obraz krajobrazu, bez zdania. | decision | To do 13; propozycja agentów przyjęta 2026-12-23 | Pokazałby puste miejsce albo zdanie o braku animacji przy każdym otwarciu gry. |
| 6 | Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek. | sentence of D-316 | To do 15; propozycja agentów przyjęta 2026-12-23 | Rysowałby klatki bez przerwy, także w pauzie i na ukrytej karcie, i zużywał baterię telefonu. |
| 7 | Gdy obrazki sceny się nie wczytają, gra raz ponawia pobranie brakujących, potem pokazuje nieruchomy obraz krajobrazu ze zdaniem jak przy przeglądarce, która nie rysuje, i próbuje znowu przy następnym wejściu na ekran wyprawy. | decision | Q6 | Zostawiłby nieruchomy obraz bez słowa na zawsze albo ruszył scenę bez brakujących rzeczy. |

## Out of scope

- Krajobrazy, pora dnia i pogoda map — zadanie 3.
- Prawdziwe ciosy i przybliżenie kamery w walce — zadanie 6.
- Osobne ruchy i rekwizyty zasobów i pozostałych czynności — zadania 7 i 8.
- Własne rysunki postaci, zwierząt i rzeczy — zadania 4, 5, 7 i 8; własny las — zadania 3 i 10.
- Strona do przeglądania rysunków — zadanie 2.
