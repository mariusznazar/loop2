# Styleguide guidelines — interfejs gry loop2 w przeglądarce

- **Discipline:** styleguide
- **Applies to:** browser-view

## When to read

Przed zmianą dowolnego pliku części `browser-view`; jej pliki wymienia
`foundations/part_map.md`. Styleguide przyjmuje szablon przypiętego the-way
bez odstępstw zgodnie z D-38.

## Roles

| Role              | Kind       | Meaning for the user                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Text on it | Decision                                                             |
| ----------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------- |
| `page`            | background | Tu jest gra; stoi też jako napis plakietki „nowe” na jej wypełnieniu w `discovery`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `text`     | D-40 · D-513 · D-534                                                 |
| `panel`           | background | To osobny, wydzielony blok, także taki, który leży nad ekranem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `text`     | D-40 · D-320 · D-365 · D-322 · D-513 · D-509                         |
| `highlight`       | background | Ten wiersz, tor albo kontrolka jest zaznaczona albo pod kursorem, a rzecz wyodrębniona na swojej karcie stoi na tym tle stale, jak plakietka przedmiotu; stoi też jako tor paska „Teraz”.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `text`     | D-40 · D-500 · D-320 · D-133 · D-513 · D-509 · D-331 · D-334 · D-501 |
| `rule-winning`    | background | Ta reguła programu wygrywa teraz.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `text`     | D-40                                                                 |
| `rule-running`    | background | Czynność tej reguły programu trwa teraz.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `text`     | D-40                                                                 |
| `bracket`         | background | Ta lista to nawias wstawiony w warunek edycji reguły albo grupy, jaśniejszy niż ramka całego warunku.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `text`     | D-40 · D-42 · D-288                                                  |
| `divider`         | other      | Tu kończy się jedna sekcja, a zaczyna następna; stoi też jako ramka pasa krainy i kółka kłódki, mapy jeszcze nieotwartej, na ekranie Mapy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | —          | D-40 · D-149                                                         |
| `control-border`  | other      | To da się kliknąć albo wpisać, także kafelek postaci w karcie „Wyślij na wyprawę” na swoim stałym tle `highlight` i pierścień jego znaczka wyboru.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | —          | D-40                                                                 |
| `bracket-border`  | other      | W nawiasie warunku to samo co `control-border` poza nim: to da się kliknąć albo wpisać; stoi też jako przerywana krawędź nawiasu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | —          | D-40 · D-42 · D-288                                                  |
| `accent`          | other      | Tu działa gracz albo gra prowadzi tu jego wzrok: wypełnienie głównego przycisku, także „Wejdź jako {imię} →” i „Wejdź →”, i toru włączonego przełącznika ustawienia, tekst i ramka akcji sekcji, także „Oceń na 12 ziarnach” i „Puść w pętlę”, licznik pod nazwą zakładki, który zaprasza do działania, jak „{n} czeka” pod „Krainy”, linia pod wybraną zakładką i pod bieżącą pozycją paska menu, belka po lewej nagłówka sekcji, ramka albo belka tego, czego szczegóły stoją otwarte obok listy albo nad nią, ramka każdego bloku, który leży nad ekranem na `panel`, ramka edycji reguły i grupy i małe nagłówki jej sekcji, i, na ekranie Mapy, ramka i ikona albo „●” kółka mapy, która czeka, ramka karty „Wyślij na wyprawę”, kropka znaczka wyboru na kafelku wybranej postaci i linia u góry paska przypiętego do dołu ekranu w układzie telefonu. Jako tekst stoi na `page`, `panel` i `highlight`, a na obrazie tylko jako „● czeka” u dołu obrazu na górze strony mapy (D-272); poza tymi użyciami nie stoi nigdzie. | —          | D-499 · D-288                                                        |
| `on-accent`       | other      | Tekst głównego przycisku na jego wypełnieniu w `accent` i napis na wypełnieniu `selected`, z co najmniej 4,5:1; stoi też jako gałka włączonego przełącznika ustawienia, choć gałka nie jest tekstem, z co najmniej 3:1 wobec toru w `accent`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —          | D-499 · D-40 · D-42                                                  |
| `selected`        | other      | To jest wartość wybrana w ustawieniu; w edycji reguły i grupy także otwarty wiersz warunku, linia po lewej jego wyboru, wybrana nazwa grupy wyboru i wybrana komórka; stoi też jako ramka włączonego przełącznika ustawienia, jako ramka wybranego kafelka postaci w karcie „Wyślij na wyprawę” i jako wypełnienie przycisku w mocy w przełączniku złączonych przycisków, na przykład tempa. Zakładka, bieżąca pozycja paska menu i to, co stoi otwarte, biorą `accent`, nie tę rolę.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | —          | D-40 · D-499 · D-288                                                 |
| `condition-unmet` | other      | Warunek tej reguły programu albo grupy reguł nie jest spełniony; jest to pasek stanu, bez progu kontrastu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | —          | D-40                                                                 |
| `text-strong`     | text       | Nazwa, nagłówek albo wartość, na którą patrzy się najpierw.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | —          | D-40 · D-509 · D-320 · D-365 · D-512 · D-513 · D-43 · D-322          |
| `text`            | text       | Treść do przeczytania.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | —          | D-40 · D-133 · D-513                                                 |
| `text-secondary`  | text       | Opis, wyjaśnienie albo dopisek, także dopisek pod temperaturą i pod sytością w wierszu ciała, poza „marznie” i „głoduje”; stoi też jako nazwa niewybranej zakładki i niezaznaczonej pozycji paska menu oraz jako gałka i napis wyłączonego przełącznika ustawienia, choć gałka nie jest tekstem, z co najmniej 3:1 wobec toru w `text-disabled` (D-42).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | —          | D-40 · D-42 · D-276 · D-277 · D-447                                  |
| `text-label`      | text       | Nazwa pola, data albo słowo, które łączy warunki albo warunek z czynnością.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | —          | D-40 · D-276 · D-149                                                 |
| `text-disabled`   | text       | Tego teraz nie da się użyć.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | —          | D-40 · D-513                                                         |
| `running`         | text       | Ta czynność trwa teraz; stoi też jako wypełnienie paska „Teraz”, pasek biegnącej reguły i ramka czynności na rysunku w oknie pierwszej wyprawy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | —          | D-334 · D-308 · D-482                                                |
| `positive`        | text       | To działa, jest w porządku albo jest teraz aktywne.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | —          | D-39 · D-510 · D-320 · D-133 · D-331 · D-447 · D-509 · D-246         |
| `warning`         | text       | Uwaga: coś się nie wykona albo nie jest zapisane, także błędny wpis w polu.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | —          | D-39 · D-510                                                         |
| `danger`          | text       | Grozi utrata postaci, postępu albo danych.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | —          | D-39 · D-509                                                         |
| `discovery`       | text       | Odkryto coś nowego; stoi też jako wypełnienie plakietki „nowe” z napisem w `page` i jako kropka zakładki, w której coś nowego czeka.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | —          | D-39 · D-322 · D-416 · D-534 · D-535                                 |
| `player-change`   | text       | To zrobił gracz.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | —          | D-39                                                                 |
| `character`       | other      | Tu jest postać i tu właśnie idzie; cel kroku odróżnia kształt — cienka linia przerywana zamiast grubej ciągłej — nigdy kolor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —          | D-41                                                                 |
| `tile-hidden`     | other      | Tego miejsca jeszcze nie znasz.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | —          | D-41                                                                 |
| `tile-revealed`   | other      | To miejsce znasz; ikony mówią, co tu leży.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | —          | D-41 · D-512                                                         |
| `tile-edge`       | other      | Granica między kafelkami, nieodsłoniętymi i odsłoniętymi.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | —          | D-41                                                                 |
| `link-highlight`  | other      | Ten kafelek i ten wiersz listy odsłoniętych kafelków to to samo miejsce.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | —          | D-41                                                                 |
| `depleted`        | other      | Tego, co tu było, już nie ma.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —          | D-41                                                                 |
| `focus`           | other      | Tu jesteś, obsługując grę klawiaturą.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | —          | D-41                                                                 |
| `satiety-fill`    | other      | Tyle sytości ma postać, a pomarańcz nie jest ostrzeżeniem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | —          | D-39 · D-509                                                         |
| `chill-zone`      | other      | Przy tej temperaturze ciało jest wychłodzone.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | —          | D-509                                                                |
| `safe-zone`       | other      | Przy tej temperaturze ciało jest bezpieczne.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | —          | D-509                                                                |
| `scale-marker`    | other      | Tu stoi wartość na swojej skali.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | —          | D-509                                                                |
| `warming-frame`   | other      | Coś grzeje postać.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | —          | D-509                                                                |

Tabela nie trzyma wartości: wartości ról stoją w pliku tokenów, który wskazuje
Where in code.

## Rules

### Each role in its meaning

- **Decision:** D-39 · D-40 · D-41 · D-42 · D-43 · D-133 · D-149 · D-246 · D-272 · D-276 · D-277 · D-320 · D-322 · D-331 · D-365 · D-447 · D-499 · D-500 · D-509 · D-510 · D-512 · D-513 · D-334 · D-308 · D-501 · D-288
- **Invariant:** none
- **Good:** Komunikat o błędnym wpisie pod polem liczby napisany w `warning`.
- **Bad:** Komunikat o błędnym wpisie w polu napisany w `danger`, bo wygląda groźniej.

Ekran używa każdej roli tylko w znaczeniu, które daje jej decyzja z tabeli
Roles. Nowe albo zmienione znaczenie roli to nowa albo zmieniona decyzja,
zatwierdzona przed kodem, który go używa; ta sama zmiana dostosowuje tabelę
Roles, a jej autor znajduje wiersze po identyfikatorze decyzji. Przegląd każdej
zmiany plików `browser-view` czyta użyte role wobec ich decyzji.

### Every background with its text

- **Decision:** D-38 · D-274 · D-499 · D-40 · D-42 · D-534 · D-535
- **Invariant:** none
- **Good:** Reguła panelu ustawia tło `var(--panel)` i kolor tekstu `var(--text)`, a reguła głównego przycisku tło `var(--accent)` i tekst `var(--on-accent)`.
- **Bad:** Element dostaje tło `var(--highlight)`, a żadna jego reguła nie ustawia mu koloru tekstu z roli; wypełnienie `var(--accent)` z tekstem w `text-strong`.

Rolę rodzaju `background` zapisuj zawsze razem z rolą rodzaju `text`, która
stoi na niej w tabeli Roles: element, któremu styl nadaje tło `page`, `panel`,
`highlight`, `rule-winning` albo `rule-running`, dostaje kolor tekstu `text`,
chyba że ma już inną rolę tekstu. Element albo jego część z inną rolą tekstu
zachowuje ją na każdym z tych pięciu teł, bo każda rola rodzaju `text` stoi
na wszystkich pięciu (D-39, D-40): przycisk niszczący ma tekst w `danger` także
na `highlight` pod kursorem, a przycisk wybrany w grupie — w `text-strong`. Tak
samo razem zapisuje się wypełnienie w `accent` albo `selected` i tekst na nim:
element, który dostaje takie tło i niesie tekst, jak główny przycisk albo przycisk
w mocy w przełączniku złączonych przycisków, dostaje kolor tekstu
`on-accent` i żadnej innej roli (D-274, D-499, D-40). `accent`, `selected` i `on-accent` są
w tabeli rodzaju `other`, bo trzymają inne pary niż tła i teksty wyżej:
`accent` jako tekst stoi tylko na `page`, `panel` i `highlight`, a `on-accent`
jako tekst tylko na `accent` i na `selected` (D-42). Tor włączonego przełącznika ustawienia
w `accent` nie niesie tekstu, a gałka w `on-accent` na nim nie jest tekstem.
Wartości każdej pary trzyma w kodzie reguła Contrast of every pair. Przegląd
zmiany tabeli Roles czyta każde tło z jego tekstem. Tor paska postępu nad głową
postaci i tor paska „Teraz” (`highlight`)
nie mają tekstu, a kod nie ustawia na nich żadnej roli tekstu; wypełnienie
paska „Teraz” w `running` nie jest tekstem (D-334). Tor paska wymagania
warunku mapy w nagłówku (`highlight`) też nie ma tekstu: jego wypełnienie
w `text` nie jest tekstem, a nazwa i liczby wymagania stoją nad paskiem
(D-133). Tor paska wprawy drzewa na ekranie Postać nie jest tłem: stoi
w `text-disabled`, a jego wypełnienie w `text`, i żadne z nich nie jest tekstem;
poziom, liczby i punkty drzewa stoją obok paska (D-513, D-199). Ta reguła nie mówi, czy któryś z tych torów potrzebuje
roli tekstu. Plakietka „nowe” ma wypełnienie w `discovery`, rolę rodzaju `text`, i napis w `page` (D-534, D-535); para ma 4,5:1 z reguły Contrast of every pair.

### No value in place of a design token

- **Decision:** D-43 · D-46 · D-48 · D-349 · D-389 · D-445 · D-446 · D-272 · D-322 · D-550 · D-551 · D-552 · D-553 · D-554 · D-555
- **Invariant:** browser-view-token-values
- **Good:** Odstęp w arkuszu stylów zapisany przez `var()` z tokenu skali odstępów.
- **Bad:** Moduł TypeScript wpisuje do stylu elementu kolor zapisany szesnastkowo.

Pliki części `browser-view` czytają kolory, długości i czcionki z tokenów
projektowych pliku `src/browser/tokens.css`, w stylach przez `var(--…)`. Każda
rola z tabeli Roles jest tam własnością `--<rola>`; każda inna wartość wyglądu —
stos czcionek, rozmiar tekstu, stopień skali odstępów, grubość ramki, belki
albo linii, wzór przerywania, krycie, waga czcionki — własnością nazwaną po
tym, do czego służy, nigdy po kolorze ani po samej liczbie (D-48).

W plikach części poza plikiem tokenów wartością wpisaną zamiast tokenu jest:

- kolor w dowolnym zapisie — szesnastkowy, funkcyjny, nazwa koloru albo kolor
  systemowy — w stylach i w TypeScripcie;
- w stylach: rozmiar albo odstęp w `px`, `rem` lub `em`, nazwa czcionki oraz
  zapisane bez jednostki grubość linii, wzór przerywania, krycie i waga
  czcionki — i żadna inna wartość bez jednostki.

Nie jest nią: `0`, procent, rozmiar w `fr`, `vw` albo `vh`, słowo kluczowe
(`transparent`, `currentColor`, `inherit`, `none`), próg szerokości ekranu
w regule `@media` (które progi wolno napisać, mówi reguła Two layouts and one
threshold between them), geometria rysunku siatki, sceny i obozu liczona w TypeScripcie,
geometria obrazu krainy na pasie i na górze strony mapy w dwukrotnym powiększeniu pikseli
i położenia kółek zygzaka na pasie krainy, liczone w TypeScripcie,
klatki i położenia obrazków postaci — ludzika — i zasobów sceny oraz obozu, atrybuty
`width` i `height` obrazka, wymiar układu — szerokość albo wysokość z jej
minimum i maksimum, rozmiary kolumn siatki układu — ani treść pliku ikony
w `assets/icons/`. Ikona z `assets/icons/` jest rysowana jednym sposobem,
maską: obok tekstu bierze kolor tego tekstu, więc szarzeje razem z wyszarzoną
komórką i zmiana `text-strong` dochodzi do niej sama, a tam, gdzie obok niej nie
ma tekstu — na plakietce ikony lecącej do maga i na rysunku mapy — stoi w `text-strong` (D-43);
tak samo na plakietce odkrycia w scenie (D-322). Ikona nad głową postaci ma słowa obok i bierze ich kolor.

Czcionki interfejsu to Geist i Geist Mono z plików produktu (D-46): tekst gry
idzie stosem Geist, kronika i zegar przejścia stosem Geist Mono.

Test niezmiennika przeszukuje tekst plików części. Wartości, której tekst pliku
nie pokazuje — koloru składanego w TypeScripcie z liczb i wpisywanego do stylu —
pilnuje przegląd zmiany (D-43).

Wyjątki ze sceny przepuszcza test `browser-view-token-values`, bo żaden z nich
nie jest kolorem, nazwą czcionki ani wartością w `px`, `rem` lub `em` spoza
wymiarów układu, a to test czyta: geometria sceny stoi w TypeScripcie, w plikach
`src/browser/view/scene-*.ts` i `src/browser/view/stage*.ts`, jako liczby pikseli
sceny, a elementy strony nad płótnem dostają z niej położenia jako procenty
kadru (`src/browser/view/scene-view.tsx`); rozmiar ikony na plakietce lotu do maga i na plakietce odkrycia jest wymiarem układu w `src/browser/run-screen.css`,
w rozmiarze własnym, niezależnym od rozmiaru sceny, więc ten sam przy obu rozmiarach sceny (D-349); ikona plakietki przedmiotu czyta token `--item-badge-icon-size`. Geometria obozu w Siedzibie — rozmiary jego obrazków, odstępy i położenia —
stoi w TypeScripcie (`src/browser/view/camp.tsx`, `src/browser/view/camp-picture.ts`) jako liczby pikseli
obrazka razy rozmiar piksela obrazka, wpisane w style elementów, a jej liczby w danych gry, w
`src/browser/sim/data/scene.ts`; arkusz stylów obozu nie wpisuje żadnej długości obrazka (D-349, D-389).
Tak samo ludzik na ekranie Postać: rozmiar jego pola oraz rozmiar i położenie klatki w polu stoją w TypeScripcie
(`src/browser/view/character-figure.tsx`) jako liczby pikseli obrazka razy rozmiar piksela obrazka, a pole
w danych gry, w `src/browser/sim/data/scene.ts`; arkusz stylów ekranu nie wpisuje długości obrazka (D-445).
Ludzika w polu rysuje wspólna część, `src/browser/view/standing-figure.tsx`, z warstw na jednym płótnie, a jej arkusz,
`src/browser/standing-figure.css`, układa pasek klatek w procentach pola i nie wpisuje żadnej długości obrazka.
Geometria pasa krainy na ekranie Mapy — obraz krainy w dwukrotnym powiększeniu pikseli, 1344 × 200 px, nigdy
w skali ułamkowej (D-389), i położenia kółek zygzaka na ścieżce, ich odstępy i wysokości, 36 % i 62 %
wysokości pasa — stoi w TypeScripcie widoku pasa, nie w arkuszu: rozmiar obrazu jako liczby pikseli obrazka
razy rozmiar piksela obrazka, położenia kółek jako liczby pikseli i procenty wysokości pasa, wpisane w style
elementów; arkusz ekranu nie wpisuje żadnej długości obrazu krainy (reguła The screen Mapy, D-43, D-272).
Obrazek postaci na jej karcie w Siedzibie, w karcie nagłówka ekranu Postać i na jej kafelku w karcie
„Wyślij na wyprawę” tego wyjątku nie ma: pole
obrazka, rozmiar, w jakim rysowany jest pasek klatek stania, i jego przesunięcie w polu, które pokazuje część
klatki w skali ułamkowej (D-446; na kafelku pole 40 px, pasek 240 × 60 px i przesunięcie −10 px i −20 px, jak rysuje je makieta,
D-272), są tokenami `src/browser/tokens.css` (`--portrait-card-*`, `--portrait-head-*` i tokeny kafelka), każdy z nazwanym źródłem, a czyta je arkusz części, `src/browser/character-portrait.css`;
`src/browser/view/character-portrait.tsx` nie wpisuje żadnej liczby ani nazwy pliku: obrazek rysuje wspólny
ludzik, który nazwy plików warstw i ich klatkę 64 px bierze z danych gry, z
`src/browser/sim/data/worn-things.ts`, a klatki stania z `src/browser/sim/data/scene.ts`; część czyta te dane
i ich nie zmienia (D-446, D-272, D-43).
Ten przewodnik nie wymienia w liście wartości czasów ruchu sceny (klatek, dojścia maga, lotu ikony, kurzu, powrotu ciepła passy, efektów odkrycia, śmierci i rozwiązania, ruchu kamery i tur walki), czasu wypełniania paska w plakietce nad głową i paska „Teraz”, wiersza ciała
(płynnej zmiany długości, pulsu, drgania i gaśnięcia napisu ciosu) i arkusza od dołu Siedziby ani dwóch
szarości sceny, pauzy i martwego maga z wygasłym ogniskiem. Czas klatki arkusza i czas krótkiego
efektu zwykłego zdarzenia stoją w `src/browser/view/scene-thing.ts`, czasy plakietek odkrycia, drobinek
rozwiązania i powrotu ciepła w `src/browser/view/scene-timeline.ts`, czas dojścia maga
w `src/browser/view/scene-movement.ts`, czas ruchu kamery w `src/browser/view/scene-closer-view.ts`,
czasy walki (wbiegania, najkrótszej tury i okna błysków) w `src/browser/view/scene-fight-plan.ts`,
rytm ruchu z opisu postaci w jego danych w plikach `src/browser/sim/data/movements*.ts` (D-710),
rytm ruchów zwierząt w `src/browser/sim/data/creature-movements.ts` (D-834), obrazów zaklęć i znaków
skutków w `src/browser/sim/data/fight-effects.ts`, a ruch pogody w
`src/browser/view/stage-weather.ts`; czasy pasków i wiersza ciała oraz szarość pauzy w regułach
`src/browser/run-screen.css`, arkusz od dołu w `src/browser/over-screen.css`; szarość martwego maga i
wygasłego ogniska w `src/browser/view/stage-things.ts`; grubość szronu w pikselach sceny liczy
`src/browser/view/scene-picture.ts`, a okresy jego zębów i kryształków stoją w
`src/browser/view/stage-overlay.ts`. Źródła są w komentarzach przy tych regułach i stałych. Światło
i pogoda sceny mają kolory i siły w tokenach `--scene-*` (D-553), a geometrię w TypeScripcie. D-43 ich też
nie liczy; czy staną się tokenami, ten przewodnik nie rozstrzyga.

### Visible focus

- **Decision:** D-42 · D-47
- **Invariant:** browser-view-focus-outline
- **Good:** Link zwiniętej sekcji wzmianek pokazuje obwódkę w roli `focus`, gdy dojdzie do niego klawiatura; po otwarciu ekranu przez adres, po przeładowaniu, kontener ekranu ma fokus i nie rysuje obwódki, a Tab prowadzi do pierwszej kontrolki z obwódką.
- **Bad:** `outline: none` na wspólnym przycisku albo obwódka ustawiana z TypeScriptu; jasna obwódka wokół całego ekranu po otwarciu go przez adres.

Kontrolką jest każdy element, na który przeglądarka pozwala wejść klawiaturą,
linki też; kod niczego nie oznacza — ani klasą, ani atrybutem, ani
komponentem. Fokus każdej kontrolki rysuje jedna reguła `:focus-visible`
arkusza stylów gry, `src/browser/styles.css`: obwódka w roli `focus`, z grubością
i odsunięciem z pliku tokenów. Żaden inny styl ani kod części nie ustawia
`outline` ani własności `outline-*`, także z TypeScriptu i także po to, żeby
obwódkę wyłączyć. Jedyny wyjątek: arkusz strony wszystkich stanów powtarza tę
regułę z drugim selektorem, dla próbki stanu z fokusem.

Kontener ekranu, na który strona przenosi fokus ze skryptu (element z
`tabindex="-1"`, do którego klawiatura nie dochodzi sama), zachowuje fokus, żeby czytnik
ekranu i klawiatura zaczynały od ekranu, ale nie rysuje obwódki, gdy fokus nie przyszedł
z klawiatury; obwódka kontrolki, do której doszła klawiatura, zostaje bez zmiany. Przeglądarka
liczy fokus przeniesiony ze skryptu po przeładowaniu albo po kliknięciu za widoczny, więc strona
przenosi go z `focusVisible: false` (reguła Focus does not fall to the page), a reguła
`:focus-visible` i jej selektor zostają bez zmiany. Po „Spróbuj ponownie” w panelu właściciela
kontener nie rysuje obwódki także wtedy, gdy gracz nacisnął przycisk klawiaturą. Powód: przycisk
znika, a obwódka wokół całego ekranu nie wskazuje niczego, co da się nacisnąć; następny Tab
prowadzi do pierwszego przycisku.

Nowa kontrolka albo nowy link pokazuje fokus bez żadnego dodatku. Kontrolka,
która potrzebowałaby innej obwódki, wymaga zmiany D-47. Obwódkę wyłączoną
w nietypowy sposób łapie dopiero przegląd. Reguła trzyma kryterium WCAG 2.2
2.4.7 Focus Visible, jedno z czterech, które interfejs przyjmuje (D-42).

### Contrast of every pair

- **Decision:** D-39 · D-40 · D-41 · D-42 · D-43 · D-133 · D-149 · D-246 · D-272 · D-276 · D-277 · D-320 · D-322 · D-325 · D-331 · D-365 · D-447 · D-499 · D-500 · D-509 · D-510 · D-512 · D-513 · D-334 · D-501 · D-288 · D-416 · D-534 · D-535
- **Invariant:** design-token-contrast
- **Good:** Nowa wartość `text-label` w pliku tokenów ma co najmniej 4,5:1 na `page`, `panel`, `highlight`, `rule-winning` i `rule-running`.
- **Bad:** Jaśniejsza wartość `tile-hidden`, przy której `tile-revealed` ma wobec niej mniej niż 3:1.

Kontrast każdej pary liczy się z wartości pliku tokenów według definicji
współczynnika kontrastu z WCAG 2.2 (D-42):

- każda rola rodzaju `text` poza `text-disabled`, kolory sygnałowe i `running` także, ma
  co najmniej 4,5:1 na `page`, `panel`, `highlight`, `rule-winning`,
  `rule-running` i `bracket`;
- `accent` ma co najmniej 4,5:1 na `page`, `panel` i `highlight`, co trzyma
  każde jego użycie: tekst, linię, ramkę i wypełnienie (D-42);
- `on-accent`, tekst na wypełnieniu głównego przycisku, ma co najmniej 4,5:1 na
  `accent`, a jako napis przycisku w mocy w przełączniku złączonych przycisków
  także na `selected`, jego wypełnieniu — para osobna (D-40, D-42); gałka włączonego przełącznika ustawienia w `on-accent` potrzebuje
  wobec toru w `accent` 3:1, co ta para już daje (D-40, D-42);
- przełącznik ustawienia rozpoznaje się dla kryterium 1.4.11 po ramce, a jego
  stan po gałce wobec toru i, gdy jest włączony, po wypełnieniu toru w `accent`:
  gałka wyłączonego w `text-secondary` ma co najmniej 3:1 wobec toru
  w `text-disabled` — para osobna — a sam tor wyłączonego progu wobec tła nie ma
  (D-42);
- wypełnienie paska „Teraz”, `running` na torze w `highlight`, nie dokłada pary
  ani progu: D-334 wymaga co najmniej 3:1, a `running` ma już 4,5:1 na `highlight`;
- wypełnienie paska postępu nad głową postaci, `positive` na torze w `highlight`,
  nie dokłada pary ani progu: D-320 wymaga dla niego co najmniej 3:1
  wobec toru, a `positive` ma już 4,5:1 na `highlight` z pierwszego
  punktu;
- ramka plakietki odkrycia w scenie, `discovery` na `panel`, nie dokłada pary
  ani progu: D-322 wymaga dla niej co najmniej 3:1 wobec `panel` (D-42), a `discovery` ma już 4,5:1 na `panel` z pierwszego punktu;
- plakietka „nowe”, wypełnienie w `discovery` z napisem w `page`, i kropka zakładki w `discovery` nie dokładają pary ani progu: `discovery` ma już 4,5:1 na `page` i na `panel` z pierwszego punktu (D-534, D-535, D-42);
- zielona ramka karty postaci w Siedzibie, której postać jest na mapie, w pętli
  zarobkowej albo w przejściu ręcznym, `positive`, nie dokłada pary
  ani progu: D-42 wymaga dla niej co najmniej 3:1 wobec barw, których dotyka —
  `panel` karty zakładki, bo karta postaci nie ma własnego tła, i `highlight`
  pod kursorem — a `positive` ma już 4,5:1 na obu z pierwszego punktu (D-447,
  D-42);
- `text-disabled` nie ma progu jako tekst; jako tor paska wprawy drzewa na
  ekranie Postać ma co najmniej 2:1 wobec `page`, `panel` i `highlight` — pary
  osobne, próg własny produktu, nie kryterium WCAG, żeby tor nie zlał się z tłem,
  na którym stoi: z `page`, bo treść zakładki nie ma karty, z `highlight` pod
  kursorem i z `panel`; `text-disabled` ma 2,54:1 na `page`, 2,36:1 na `panel`
  i 2,09:1 na `highlight`, liczone z `src/browser/tokens.css`; tekstu w `text-disabled` ten
  próg nie dotyczy (D-42, D-513);
- `control-border` i `focus` mają co najmniej 3:1 na `page`, `panel`,
  `highlight`, `rule-winning` i `rule-running`, `focus` także na `bracket`,
  a `bracket-border` na `bracket`, `highlight` i `panel` (D-40, D-42);
- ramka bloku, który leży nad ekranem, w `accent` — kroku i okna samouczka, podniesionej kopii przeciąganej reguły, menu „Konto”, okna końca przejścia,
  okienka i arkusza szczegółów przedmiotu, arkusza karty Wiedzy, objaśnienia plakietki wskrzeszeń,
  okna „Autorzy grafiki” i menu „⋯” — ma
  co najmniej 3:1 wobec kolorów, których dotyka (D-40, D-42): na `page`, `panel`
  i `highlight` daje to para `accent`, a wierszy na `rule-winning`
  i `rule-running` pod kopią przeciąganej reguły i `bracket` pod menu „⋯” wiersza
  warunku żadna para testu z `accent` nie wymienia, więc przy zmianie jednej
  z tych wartości sprawdza je przegląd. Przyciemnienie pod krokiem i oknem samouczka
  nie ma progu, póki stoją, a krok, okno i podświetlony element go mają (D-42).
  Okienko i arkusz szczegółów przedmiotu, arkusz karty Wiedzy, objaśnienie plakietki, okno „Autorzy
  grafiki” i menu „⋯” nie rzucają cienia, a pod arkuszem na telefonie ekran nie jest
  przyciemniony: blok, którego samouczek nie przyciemnia, odcina się od ekranu
  bursztynową ramką, tak samo jak menu „Konto”. To świadomy wyjątek od zasady, że
  od makiet odchodzi się tylko tam, gdzie wymusza to próg kontrastu: cień
  i przyciemnienie makiet rozjaśnione do progu D-42 nie oddałyby tego, co makiety
  rysują, a dołożyłyby wartości do przeliczania;
- `condition-unmet`, pasek reguły, której warunek nie jest spełniony, nie ma
  progu, a pasek w `positive` i w `warning` nie dokłada pary, bo te role
  mają już próg 4,5:1 na pięciu tłach;
- `accent` i `positive`, każde zmieszane z `panel` w udziale, który plik tokenów
  podaje ramce i ikonie kółka mapy, której szukanie ekranu Mapy nie znajduje
  (reguła The screen Mapy), mają co najmniej 4,5:1 wobec `panel`, tła kółka,
  liczone z kanałów sRGB bez zaokrąglenia — para osobna, więc przy zmianie
  palety udział liczy się od nowa (D-325, D-42);
- `character` ma co najmniej 3:1 na `tile-revealed` i na `tile-hidden`;
- `tile-revealed` ma co najmniej 3:1 wobec `tile-hidden`;
- wypełnienia pasków wiersza ciała — `positive` zdrowia, `satiety-fill` sytości
  i `text-strong` energii natury — mają co najmniej 3:1 wobec swojego toru
  w `highlight`, liczone przy pełnym kryciu (D-39, D-40, D-42); `positive`
  i `text-strong` mają już 4,5:1 na `highlight` z pierwszego punktu, a test
  sprawdza tę parę i tak, jak ją wymienia niezmiennik;
- strefy skali temperatury — `chill-zone`, `safe-zone` i `danger` — mają
  co najmniej 3:1 wobec `panel`, tła bloku, na którym stoją, i tak samo ramka
  przycisku komórki temperatury w obu barwach, `warming-frame` i `chill-zone`
  (D-509, D-42);
- `scale-marker`, ciemne boki kreski temperatury teraz, ma co najmniej 3:1
  wobec każdej z trzech stref (D-509, D-42); jasny środek kreski w `text-strong`
  styka się tylko z jej bokami i nie dokłada pary: od przerw między strefami,
  które pokazują `panel`, odróżnia go próg `text-strong` na `panel` z pierwszego
  punktu, a od ciemnych boków — to, że boki przy 3:1 wobec stref są ciemne;
- dwie strefy skali temperatury nie tworzą pary i nie mają progu wobec siebie,
  bo między nimi stoi wąska przerwa w kolorze `panel` (D-42);
- przygaszona faza pulsowania alarmu — wypełnienie paska wiersza ciała albo
  kreska razem ze swoją strefą schodzą do krycia z tokenu
  `--alarm-pulse-dim-opacity` i wracają do pełnego, płynnie i bez końca — jest
  wyjątkiem od progu 3:1: próg trzyma pełny kolor, a alarm niosą przez cały
  czas czerwona liczba i dopisek; pulsowanie, a także drganie i znikający
  napis ciosu w komórce zdrowia (D-450), ocenia się kryterium błysków WCAG 2.2
  2.3.1 (D-42).

Zmieniając wartość w pliku tokenów, sprawdź ją tym testem przed scaleniem.
Nowa rola albo nowa para wymaga zmiany decyzji ról, D-42 i niezmiennika razem
z jego testem.

### States of shared controls

- **Decision:** D-38 · D-44 · D-507 · D-514 · D-509 · D-265 · D-173 · D-97 · D-222 · D-274 · D-275 · D-276 · D-279 · D-285 · D-288 · D-289 · D-291 · D-39 · D-40 · D-43 · D-47 · D-544 · D-402 · D-411 · D-323 · D-329 · D-439 · D-337 · D-450 · D-461 · D-482 · D-486 · D-42 · D-499 · D-500 · D-501 · D-296 · D-396 · D-217 · D-503 · D-505 · D-287 · D-130 · D-334 · D-516 · D-535
- **Invariant:** none
- **Good:** Pole liczby z błędnym wpisem pokazuje ramkę i komunikat pod polem w `warning`; główny przycisk formularza czekającego na serwer jest wyłączony i pokazuje „Logowanie…”, a przycisk „Wyślij ponownie” czekający na serwer — „Wysyłanie…”; przycisk „Oceń na 12 ziarnach” na czas liczenia oceny wyłączony i z napisem „Oceniam…”, choć na serwer nie czeka; zdanie po prośbie o odnośnik stoi pod formularzem w `text` z belką po lewej w kolorze tego zdania; kafelek pustego miejsca wyposażenia pokazuje bladą nazwę miejsca w `text-label`, a wybrany ma ramkę w `selected`; główny przycisk pod kursorem zachowuje wypełnienie i podkreśla tekst.
- **Bad:** Lista wyboru bez pozycji, która na stronie wszystkich stanów nie ma ani próbki stanu pustego, ani powodu, że stan nie dotyczy; główny przycisk, który pod kursorem dostaje tło `highlight`.

Wspólne kontrolki stoją w `src/browser/view/controls/`, a ekrany budują z nich
swoje kontrolki (D-44). Każda wspólna kontrolka ma stany default, hover,
visible focus, disabled, error, empty i loading; każdy stoi na stronie
wszystkich stanów albo jest oznaczony jako niedotyczący, z powodem. Wygląd
stanów:

- default — kontrolka nie ma własnego tła, widać tło pod nią; tekst w `text`,
  ramka w `control-border`, a w nawiasie warunku w `bracket-border`, którą daje
  właściwość `--place-control-border` ustawiana przez miejsce, jak `--pick-cell-fill`
  przy wyborze na ekranie Postać (D-40). Własne wypełnienie, w `accent`, mają tylko główny
  przycisk i tor włączonego przełącznika ustawienia; własne tło, w `highlight`,
  mają stale cztery rodzaje przycisku, które stoją na swojej karcie jako rzecz
  wyodrębniona: kafelek miejsca wyposażenia, kafel przedmiotu, kafel rzeczy i przycisk
  objaśnienia (D-40);
- hover — tło `highlight` (D-40), ramka i rola tekstu bez zmiany; cztery rodzaje
  ze stałym tłem `highlight` pod kursorem nie zmieniają niczego, ani tła, ani
  ramki;
- visible focus — obwódka z reguły Visible focus, odsunięta od kontrolki
  o `--focus-offset`, więc nie dotyka bursztynu;
- disabled — tekst w `text-disabled`; główny przycisk i akcja sekcji tracą
  akcent i wyglądają jak każdy wyłączony przycisk;
- error — w polach przyjmujących wpis ramka i komunikat pod polem w `warning`;
- empty — w listach i polach: lista bez pozycji, puste pole z podpowiedzią
  w `text-label`;
- loading — dotyczy kontrolki, która czeka na odpowiedź serwera (D-44, D-514):
  przycisk jest wyłączony, a jego tekst stoi w `text-disabled`; przycisk
  wysyłający formularz zmienia napis na „Logowanie…”, „Zakładanie
  konta…”, „Wysyłanie…” (przycisk „Wyślij odnośnik” formularza „Nie pamiętam
  hasła”) albo „Ustawianie…” (przycisk „Ustaw hasło” formularza „Ustaw nowe
  hasło”) zależnie od formularza, a pola tego formularza są wyłączone, więc
  też mają tekst w `text-disabled`; przycisk „Wyślij ponownie” w menu „Konto”,
  który nie wysyła formularza, zmienia napis na „Wysyłanie…”, a przycisk
  „Wyloguj” w tym menu czekający na zapis i na koniec sesji — na
  „Wylogowywanie…” (D-97); menu stoi wtedy otwarte (D-285); przycisk „Przywróć
  poprzedni zapis” na ekranie Programy, czekający na odpowiedź serwera, jest
  wyłączony i zachowuje napis (D-544), a przycisk niszczący „Zacznij od nowa”,
  czekający na odpowiedź na reset, jest wyłączony i zachowuje napis (D-44, D-402); tak samo przycisk „Zablokuj” z listy kont, czekający na odpowiedź serwera (D-411).
  Dostaje go też przycisk oceny „Oceń na 12 ziarnach” w karcie „Wyślij na wyprawę”,
  akcja sekcji, choć na serwer nie czeka: na czas liczenia oceny jest wyłączony, jego tekst
  stoi w `text-disabled`, a napis zmienia się na „Oceniam…” (D-329, D-439).
  Nie ma ruchomego wskaźnika. Odmowa
  serwera i brak połączenia przy formularzu stoją jednym zdaniem pod
  formularzem w `warning` (rola `warning`: coś się nie wykona, D-39). Wyłączony przycisk traci fokus
  klawiatury, więc ekran po odpowiedzi przywraca go na kontrolce, od której
  gracz zaczął. Odpowiedź na prośbę o odnośnik do zmiany hasła niczego nie
  odmawia, więc stoi w tym samym miejscu pod formularzem „Nie pamiętam hasła”
  jednym zdaniem w `text`, z belką po lewej w kolorze tego zdania
  (`currentColor`) o grubości `--bar-width`, bez własnego koloru — nie
  w `warning` i nigdy w `positive` (D-44, D-222, D-279).

Pole hasła to pole tekstowe z ukrytym wpisem (przeglądarka maskuje znaki)
i ma te same stany co ono. Pole z widoczną etykietą stawia jej tekst nad polem
w `text-label`. Formularz stawia pod swoim przyciskiem jedno zdanie w `warning` (formularz „Nie pamiętam hasła” po prośbie — zdanie w `text` z belką); po błędzie,
którego nie obsłużył żaden kod gry, karta logowania ma pod formularzem drugie
zdanie w `warning`, „Coś w grze się zepsuło — odśwież stronę.” (D-323). Przycisk,
który go wysyła, jest przyciskiem zatwierdzającym i ma główny wygląd (D-274).

Każda wspólna kontrolka ma jedną postać, komponent Reacta (D-265). Pole
tekstowe i pole hasła, w `src/browser/view/controls/react-text-field.tsx`, od
listy nie odstępują.

Kontrolki odstępujące od tej listy stanów:

- `src/browser/view/controls/react-button.tsx`
  — przycisk, przycisk niszczący
  i przycisk wybrany w grupie: error nie dotyczy, bo przycisk nie ma
  niepoprawnej wartości; empty nie dotyczy, bo przycisk nie ma pozycji ani
  wpisu. Przycisk niszczący ma już w spoczynku tekst i ramkę w `danger` (ramka
  bierze kolor tekstu, D-279), w każdym układzie, jednym wyglądem; pod kursorem
  dostaje dodatkowo tło `highlight`, jak każdy przycisk, a tekst i ramka zostają
  w `danger`; przy fokusie rysuje się obwódka z reguły Visible focus; wyłączony
  wygląda jak każdy wyłączony przycisk (D-44, D-39). Powód: gracz telefonu nie
  ma kursora, który dochodzi do przycisku przed dotknięciem, więc kolor, który
  pojawiałby się dopiero pod kursorem, nic by mu nie pokazał, i dlatego nie ma
  osobnego wyglądu tego przycisku w układzie telefonu. Są nim „Zakończ”, „Usuń”,
  „Usuń regułę” i „Usuń z regułami” edycji (D-288, D-296), „Usuń warunek” menu
  „⋯” wiersza warunku i „Usuń nawias” (D-288), „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”,
  „Zacznij od nowa” (D-507, D-402), także jej przycisk potwierdzenia w oknie (D-507), i „Zablokuj” na liście kont (D-411), oraz
  „Odrzuć” pytania „Zapisać, odrzucić, wrócić?” (D-173, D-507). „Restart” nim nie
  jest: to zwykły przycisk (D-507, D-311). Przycisk wybrany w grupie ma ramkę
  w `selected` i tekst w `text-strong` (D-40); przyciski tempa go nie mają: stoją
  w przełączniku złączonych przycisków, niżej (D-501). Loading dotyczy zwykłego przycisku, który czeka na odpowiedź
  serwera, i przycisku niszczącego „Zacznij od nowa”, który czeka na odpowiedź na
  reset: jest wtedy wyłączony i zachowuje napis (D-44, D-402); przycisk wybrany
  w grupie nie czeka na serwer.
- `src/browser/view/controls/react-button.tsx`
  — główny przycisk (D-274): error i empty nie dotyczą, jak przycisku. Default —
  wypełnienie i ramka w `accent`, tekst w `on-accent` o wadze
  `--font-weight-emphasis`. Hover — wypełnienie bez zmiany, bez tła `highlight`,
  tekst podkreślony. Wciśnięty — jak pod kursorem i do tego ramka o grubości
  `--frame-width` w `on-accent` wewnątrz wypełnienia, rysowana bez `outline`
  (reguła Visible focus). Powód odstępstwa od hover: tekst w `on-accent` na
  `highlight` miałby kontrast około 1,2:1. Visible focus — obwódka z reguły
  Visible focus. Disabled — traci `accent` i wygląda jak każdy wyłączony
  przycisk: tekst w `text-disabled` o wadze `--font-weight-body`, ramka
  w `control-border`, bez wypełnienia (także „Wejdź jako {imię} →” i „Wejdź →”
  karty „Wyślij na wyprawę” i „Wejdź →” paska telefonu przy przejściu ręcznym,
  które czeka albo się skończyło, i „Wejdź →” karty bez wyboru, D-287, D-329). Loading — przycisk wysyłający
  formularz czeka na serwer wyłączony, ze zmienionym napisem. Odnośnik w tym
  wyglądzie, „Wybierz mapę →” na ekranie Postać (D-274, D-447), ma te same stany,
  a w spoczynku nie jest podkreślony.
- `src/browser/view/controls/react-button.tsx`
  — akcja sekcji (D-274): error i empty nie dotyczą, jak przycisku. Default —
  tekst w `accent` i ramka w kolorze tego tekstu (`currentColor`, D-279), bez
  wypełnienia. Hover — tło `highlight`, ramka i tekst bez zmiany. Visible focus —
  obwódka z reguły Visible focus. Disabled — traci `accent`: tekst
  w `text-disabled`, ramka w `control-border`. Loading dotyczy przycisku oceny
  „Oceń na 12 ziarnach”, który na czas liczenia oceny jest wyłączony i czyta
  „Oceniam…”, choć na serwer nie czeka (D-329, D-439).
- `src/browser/view/controls/react-button.tsx`
  — przycisk w `positive` (D-44, D-39), czyli zwykły przycisk z tekstem w `positive`,
  dziś „Odbierz” przy wierszu raportu z nieobecności (D-246): error i empty nie dotyczą, jak
  przycisku; loading nie dotyczy, bo na serwer czeka tylko przycisk, który wysyła formularz.
  Spoczynek: tekst w `positive`, ramka w `control-border`, bez wypełnienia; pod kursorem tło
  `highlight`, a ramka i tekst bez zmiany; wyłączony — tekst w `text-disabled`, jak każdy
  wyłączony przycisk. Fokus rysuje reguła Visible focus.
- `src/browser/view/controls/react-button.tsx`
  — przycisk przerywany (D-44, D-502), dziś zamknięte „+ nowa postać” po kartach zakładki „Drużyna” Siedziby: error
  i empty nie dotyczą, jak przycisku; loading nie dotyczy, bo na serwer czeka tylko przycisk,
  który wysyła formularz. Spoczynek: ramka w `control-border` przerywana — słowo kluczowe
  `dashed`, bez nowej wartości — tekst w `text` na środku pudełka, które daje mu ekran, bez
  wypełnienia; pod kursorem tło `highlight`, a ramka i tekst bez zmiany, nie jaśniejsza ramka
  i jaśniejszy napis jak w starym Loopie; wyłączony — tekst w `text-disabled`, jak każdy
  wyłączony przycisk. Fokus rysuje reguła Visible focus.
- `src/browser/view/controls/react-button.tsx`
  — akcja poboczna (D-275): error
  i empty nie dotyczą, jak przycisku; loading nie dotyczy, bo na serwer czeka
  tylko przycisk, który wysyła formularz, a akcja poboczna jest wtedy
  wyłączona. Spoczynek: podkreślony tekst w `text-secondary`, bez ramki i bez
  odstępów po bokach, więc zaczyna się równo z polami; pod kursorem tekst
  w `text`, a tło zostaje bez zmiany, bez `highlight`; wyłączona — tekst
  w `text-disabled`.
- `src/browser/view/controls/react-button.tsx`
  — zakładka, czyli przycisk wybrany
  w grupie narysowany jako zakładka (D-276): error i empty nie dotyczą, jak
  przycisku; loading nie dotyczy, bo na serwer czeka tylko przycisk, który
  wysyła formularz, a zakładka jest wtedy wyłączona, z linią wyboru. Zakładka
  nie ma ramki, a jej nazwa stoi w rozmiarze `--font-size-body`; wybrana ma
  nazwę w `text-strong` o wadze `--font-weight-emphasis` i linię u dołu
  w `accent` o grubości `--bar-width`, niewybrana — nazwę w `text-secondary`.
  Pod nazwą zakładka może nieść licznik drobnym pismem (`--font-size-label`)
  w `text-label`, a w `accent`, gdy licznik zaprasza do działania, albo opis
  w `text-secondary` (D-276). Zakładka ma tę samą wysokość z licznikiem pod nazwą i bez
  niego, żeby pasek nie skakał, gdy licznik znika przy zerze. Pod kursorem
  tło `highlight`; wyłączona, gdy formularz czeka na serwer — tekst
  w `text-disabled`, a linia wyboru zostaje.
- Pasek zakładek (D-276), wspólna kontrolka w `src/browser/view/controls/`, która
  trzyma zakładki; sam nie jest przyciskiem. Default — stoi na tle powierzchni,
  na której leży (`page`, a na karcie logowania `panel`), pod zakładkami biegnie
  cienka linia w `divider`, a pasek trzyma się górnej krawędzi strony, gdy treść
  pod nim się przewija. Pasek, którego zakładki się nie mieszczą, przewija się
  w bok w swojej ramce, z przyciąganiem do całych zakładek, bez paska
  przewijania, z zanikiem i szewronem przy każdej krawędzi, za którą stoją
  zakładki, a wybrana zakładka sama przewija się do widoku. Zanik i szewron to
  rysunek, nie kontrolka: nie łapią kliknięcia ani klawiatury, bo klawiatura
  paska to tylko jego zakładki. Hover, visible focus i disabled należą do
  zakładek, nie do paska; error, empty i loading nie dotyczą, bo pasek nie ma
  wpisu, nie stoi bez zakładek i nie czeka na serwer. Przy systemowym ustawieniu
  ograniczonego ruchu pasek przewija się od razu, bez płynnego przejścia. Powód
  odstępstwa: pasek nie jest przyciskiem ani polem.
- `src/browser/view/controls/react-button.tsx`
  — zwijak (D-500), rodzaj wspólnego przycisku, który zwija i rozwija drzewo,
  grupę reguł, sekcję albo listę. Default — kwadrat na początku wiersza, który
  zwija, 32 px w układzie komputera i 40 px w układzie telefonu, z ramką
  w `control-border` i grubym szewronem, który kontrolka rysuje w kolorze swojego
  tekstu: w prawo, gdy to, co zwija, jest zwinięte, i o ćwierć obrotu w dół, gdy
  stoi otwarte. Hover — tło `highlight` bierze cały wiersz zwijaka, a kliknięcie
  albo dotknięcie wiersza zwija i rozwija tak jak zwijak; ramka i szewron bez
  zmiany. W nagłówku grupy reguł zwijak stoi pierwszy, w obu
  układach, i tylko on zwija: nagłówek bierze `highlight` pod kursorem, a
  kliknięcie poza zwijakiem otwiera edycję grupy (D-296). Visible focus — obwódka
  na zwijaku; klawiatura zatrzymuje się w wierszu tylko na nim, a `aria-expanded`
  mówi, czy to, co zwija, stoi otwarte. Disabled, error, empty i loading nie
  dotyczą: zwijak nie ma wpisu ani listy, nie czeka na serwer i żaden stan gry go
  nie wyłącza. Obrót przy systemowym ustawieniu ograniczonego ruchu stoi od razu.
  Zwijak stoi przy każdym zwijaniu: wierszy drzew na ekranie Postać i w Wiedzy,
  grup reguł, sekcji „Plan wyprawy” (D-180) i sekcji „Autorzy grafiki” (D-27);
  ekran Mapy zwijaka nie ma. Żadne z nich nie stoi jako goły znak „▸”
  albo „▾” ani jako znacznik elementu `details`, a wybór, który otwiera swoje
  pozycje, jak „zmień ▾”, zachowuje swój znak. „Autorzy
  grafiki” to podpis wiersza zwijaka w `text-secondary` drobnym pismem, bez belki
  i bez karty; sekcją jest to, co zwijak rozwija. Powód odstępstwa: pod kursorem
  odpowiada cały wiersz, nie sam przycisk.
- Przełącznik ustawienia (D-501), wspólna kontrolka w
  `src/browser/view/controls/`, taka jak „Objaśnienia” w nagłówku programu
  (D-486): element `button` z `aria-pressed`, z napisem i z torem, po którym
  chodzi gałka; 32 px wysokości i tekst 13 px w układzie komputera, 48 px
  wysokości w układzie telefonu. Default — wyłączony, gdy ustawienie nie działa:
  ramka w `control-border`, tor w `text-disabled`, gałka i napis
  w `text-secondary`; włączony: ramka w `selected`, tor wypełniony `accent`,
  gałka w `on-accent`, napis w `text-strong`. Hover — tło `highlight`, a ramka,
  tor, gałka i napis bez zmiany. Visible focus — obwódka z reguły Visible focus.
  Disabled, gdy przełącznika nie da się użyć: napis w `text-disabled`, ramka
  w `control-border`, tor i gałka jak w wyłączonym, bez `accent`. Error, empty
  i loading nie dotyczą: przełącznik nie ma wpisu ani listy i nie czeka na serwer.
  Powód odstępstwa: stan niesie gałka na torze, nie tylko napis i ramka.
- Przełącznik złączonych przycisków (D-501, D-40), wspólna kontrolka
  `src/browser/view/controls/react-joined-switch.tsx`, taka jak tempo (D-130) i łącznik listy warunku (D-516): grupa
  przycisków wariantu `pace` złączonych jedną ramką w `control-border`, z których
  jeden jest w mocy, wybrany w grupie. Default — przycisk nie w mocy: tekst w `text`,
  bez wypełnienia; w mocy: wypełnienie `selected` i napis w `on-accent`, nie w
  `text-strong` ani `page`. Hover — przycisk nie w mocy dostaje tło `highlight`; w mocy
  zostaje przy wypełnieniu i napisie, bo `highlight` zostawiłby ciemny napis nieczytelny.
  Visible focus — obwódka z reguły Visible focus, przycisk z fokusem stoi nad sąsiadem, a pod
  obwódką leży pasek w roli `page`, od przycisku do 2 px za linią obwódki, narysowany cieniem,
  bo `outline` ustawia tylko reguła Visible focus. Powód: bez paska jasna obwódka zlewa się z jasnym
  wypełnieniem przycisku w mocy, własnego albo sąsiedniego (D-42).
  Disabled — każdy napis w `text-disabled`, wypełnienie przycisku w mocy zostaje, żeby
  wartość było widać. Error, empty i loading nie dotyczą: przełącznik nie ma wpisu ani
  listy i nie czeka na serwer. 36 px wysokości w układzie komputera, a w układzie
  telefonu każdy przycisk 48 × 48 px. Powód odstępstwa: stan niesie wypełnienie, nie
  ramka przycisku; to nie zakładki (D-276).
- `src/browser/view/controls/react-more-menu.tsx` — przycisk „⋯” z menu (D-501): zwykły
  wspólny przycisk w stanach zwykłego przycisku, a zamknięty wygląda tak samo
  z ostrzeżeniem w menu i bez niego; disabled nie dotyczy, bo ekran go nie wyłącza;
  error, empty i loading nie dotyczą: nie ma wpisu ani listy, czynności daje ekran,
  i nie czeka na serwer. Otwarte menu stoi pod „⋯”, równo z jego prawą krawędzią, na
  `panel` z tekstem w `text`, w ramce w `accent` (D-40), bez cienia: kliknięcie poza
  nim zamyka je i działa tam, gdzie padło, więc tekst pod menu zostaje pod ręką, a cień
  zepchnąłby go poniżej progu D-42. Czynności są wspólnymi przyciskami, „Zakończ”
  niszczącym, ostrzeżenie linią tekstu w `warning`. Otwieranie, zamykanie i fokus
  mówi D-501. Powód odstępstwa:
  stan niesie menu, nie sam przycisk.
- `src/browser/view/controls/react-item-badge.tsx` — plakietka przedmiotu (D-501, D-40):
  ikona przedmiotu rysowana maską i obok niej tekst, który daje ekran, jak nazwa
  z liczbą albo słowa zużycia. Nic jej nie klika, więc nie jest przyciskiem. Default — stale na tle `highlight`, jako
  rzecz wyodrębniona na swojej karcie, w ramce w `divider`, tekst i ikona w `text-strong`;
  tekst dłuższy niż wiersz łamie się w niej, także w słowie, a plakietka rośnie w dół. Hover — bez zmiany. Visible focus,
  disabled, error, empty i loading nie dotyczą: nic jej nie klika, nie ma wpisu ani
  listy i nie czeka na serwer. Powód odstępstwa: nie jest kontrolką do kliknięcia.
- `src/browser/view/controls/react-checkbox.tsx` — pole wyboru (D-44): native pole z etykietą
  i, pod nią, opcjonalnym objaśnieniem; zaznaczone albo nie, a zablokowane w obu stanach. Default —
  ramka wiersza w `control-border`, etykieta w `text`, wypełnienie zaznaczonego pola w `selected`
  (wartość wybrana, nie działanie, więc nie `accent`), bez wypełnienia wiersza; objaśnienie pod
  wierszem w `text-secondary` w rozmiarze szczegółu. Hover — tło `highlight` na wierszu, ramka
  i tekst bez zmiany, a zablokowane pole go nie dostaje. Visible focus — obwódka z reguły Visible
  focus na samym polu. Disabled — pole zablokowane w swoim stanie zaznaczenia: etykieta w
  `text-disabled`, ramka w `control-border`, zaznaczenie zostaje widoczne w `text-disabled`, a
  kliknięcie niczego nie zmienia; objaśnienie zostaje w `text-secondary`. Error nie dotyczy, bo pole
  nie ma wpisu, który mógłby być błędny. Empty nie dotyczy, bo pole nie jest listą ani pozycją
  wyboru. Loading nie dotyczy, bo pole nie czeka na serwer; gdy czeka formularz, pole stoi
  zablokowane jak w stanie disabled. Powód odstępstwa: pole nie przyjmuje wpisu ani pozycji, a jego
  wartość niesie samo zaznaczenie, nie napis przycisku.
- `src/browser/view/controls/react-select-list.tsx`
  — lista wyboru: error nie
  dotyczy, bo lista podaje tylko poprawne pozycje; loading nie dotyczy, bo
  żaden formularz czekający na serwer jej nie ma.
- `src/browser/view/controls/react-number-field.tsx`
  — pole liczby: loading nie
  dotyczy, bo żaden formularz czekający na serwer go nie ma.
- `src/browser/view/controls/react-pick-cell.tsx`
  — komórka wyboru, czyli jedna
  pozycja wyboru w edycji reguły i grupy (D-288, D-44): default — ramka w
  `control-border`, tekst w `text`, bez wypełnienia, a w wyborze miejsca wyposażenia
  na ekranie Postać na tle `panel`, bo blok wyboru stoi tam na `highlight`, jak
  rysuje makieta ekranu Postać (wiersz 81); wypełnienie, którego miejsce nie
  podaje, zostaje przezroczyste, a miejsce podaje je własnością
  `--pick-cell-fill`; hover — tło `highlight`; visible focus —
  obwódka z reguły Visible focus (D-47); wybrana wygląda jak przycisk wybrany
  w grupie, z ramką w `selected` i tekstem w `text-strong` (D-40);
  wyszarzona (stan disabled) ma ramkę przerywaną w `text-disabled` — słowo
  kluczowe `dashed`, bez nowej wartości — z nazwą też w `text-disabled` i z powodem w `text-secondary` (D-289), który łamie się tylko między słowami, a nazwa komórki także w słowie, gdy żaden odstęp nie pomaga;
  pod kursorem nie dostaje tła `highlight` i zostaje przy wypełnieniu swojego miejsca; klawiatura dochodzi do wyszarzonej komórki, żeby przeczytać jej
  powód, a wybór jej niczego nie robi; wybrana i zarazem wyszarzona, jak wartość reguły spoza tego, co
  wolno wybrać (D-289), wygląda jak wyszarzona, a jej przerywana ramka stoi w `selected`, więc widać,
  że to ona jest wybrana (D-40). Error nie dotyczy, bo komórka nie ma
  wpisu, który mógłby być błędny; empty nie dotyczy, bo komórka jest jedną
  pozycją, nie listą; loading nie dotyczy, bo żaden formularz czekający na
  serwer jej nie ma. Ikona czynności w komórce jest rysowana maską w kolorze
  tekstu obok (D-291, D-43), więc szarzeje razem z wyszarzoną komórką. Komórka z opisem, który
  stawia w niej przełącznik „Objaśnienia” (D-486), ma go pod nazwą, w osobnej linii, w
  `text-secondary` w rozmiarze szczegółu, łamany między słowami, a w słowie tylko tam, gdzie samo
  słowo jest szersze od komórki; w komórce wyszarzonej opis stoi między nazwą a powodem i zostaje
  w `text-secondary`, bo gracz czyta go przed wyborem, a `text-disabled` nie ma progu kontrastu
  (D-42). Opis nie należy do dostępnej nazwy przycisku: jest jego opisem (`aria-describedby`), a
  powód należy do nazwy, jak dotąd, więc czytnik ekranu podaje najpierw nazwę każdej komórki.
  Kafelek postaci w karcie „Wyślij na wyprawę” to ta sama komórka w wyglądzie kafelka: jego stany
  podają D-329 i D-505, a stoi stale na tle `highlight` i pod kursorem nie
  zmienia ani tła, ani ramki (D-40), czym odchodzi od hover komórki w edycji reguły.
- `src/browser/view/controls/react-button.tsx`
  — przycisk komórki wiersza ciała, rodzaj `value-cell` (D-44, D-337, D-450): default — bez
  własnego tła, ramka w `control-border`, nazwa wartości w `text-label`, jej liczba w `text-strong`,
  dopisek w `text-secondary`; ramka komórki temperatury ma kolor tego, co działa na postać
  (D-509). Hover — nie tło `highlight`, jak u każdego innego przycisku, tylko
  nazwa wartości jaśnieje do `text-strong`, a tło i ramka zostają bez zmiany; tak samo wygląda
  komórka, której objaśnienie stoi otwarte (`aria-expanded`), więc komórka pod kursorem i komórka
  otwarta wyglądają tak samo, a którą otwarto, mówi objaśnienie pod wierszem. Visible focus —
  obwódka z reguły Visible focus. Disabled — cały tekst komórki w `text-disabled`, jak u każdego
  wyłączonego przycisku. Error nie dotyczy, bo komórka nie ma wpisu; empty nie dotyczy, bo komórka
  nie ma pozycji ani listy; loading nie dotyczy, bo komórka nie czeka na serwer, a kontrolka tego
  rodzaju nie ma tekstu oczekiwania. Powód odstępstwa od hover: tor paska komórki stoi w `highlight`,
  w tym samym kolorze co tło przycisku pod kursorem, więc to tło zlałoby pusty albo prawie pusty pasek
  z tłem komórki; nazwa jaśnieje zamiast tła, jak nazwa otwartej komórki w starym Loopie (D-40).
  Cel dotyku w układzie telefonu trzyma jak każdy przycisk. Komórka zdrowia jest przyciskiem
  tego rodzaju i ma te same stany, a w spoczynku ramkę w `control-border`, jak komórki sytości
  i energii natury (D-44, D-337).
- `src/browser/view/controls/react-button.tsx`
  — kafelek miejsca wyposażenia, rodzaj wspólnego przycisku (D-44, D-461): kwadrat, który
  zamiast tekstu niesie ikonę przedmiotu, jaki miejsce trzyma, albo bladą nazwę miejsca, gdy
  miejsce jest puste. Default — stale na tle `highlight`, jako rzecz wyodrębniona na swojej
  karcie, ramka w `control-border`, ikona rysowana maską
  w `text-strong`, bo obok niej nie ma tekstu (D-43). Hover — bez zmiany tła i ramki:
  tło `highlight` stoi w nim już w spoczynku, a kontrolka na takim tle nie zmienia go pod kursorem
  (D-40). Visible focus — obwódka z reguły Visible focus. Wybrany w swojej
  grupie — ramka w `selected`, jak wybrana komórka wyboru, i `aria-pressed`, a treść w tej samej
  roli co niewybranego; wybrany jest najwyżej jeden kafelek grupy. Disabled — treść w
  `text-disabled`, ramka w `control-border`, jak u każdego wyłączonego przycisku. Empty —
  kafelek miejsca, które nic nie trzyma: pusta jest treść kafelka, nie lista, więc stan to
  blada nazwa miejsca w `text-label` zamiast ikony, jak puste pole z podpowiedzią w `text-label`.
  Error i loading nie dotyczą: kafelek nie ma wpisu i nie czeka na
  serwer. Powód odstępstwa: kafelek ma kształt kwadratu, stałe tło
  i treść, którą jest ikona albo nazwa, więc jego stany nie wynikają z postaci zwykłego przycisku. Cel dotyku
  w układzie telefonu trzyma jak każdy przycisk, kwadratem o obu bokach co najmniej
  `--touch-target-min`.
- `src/browser/view/controls/react-button.tsx`
  — kafel przedmiotu, `kind: "item-tile"`, rodzaj wspólnego przycisku (D-44, D-503): kwadrat,
  który niesie ikonę przedmiotu, a przy przedmiocie liczonym w sztukach liczbę sztuk w prawym
  dolnym rogu. Default — stale na tle `highlight`, jako rzecz wyodrębniona na swojej karcie,
  ramka w `control-border`, ikona rysowana maską w `text-strong`, bo obok niej nie ma tekstu
  (D-43), a liczba w rogu w `text-strong`. Hover — bez zmiany tła i ramki (D-40). Dopóki stoją szczegóły przedmiotu,
  którego jest kafel, kafel ma ramkę w `accent`, nie w `selected`, bo `selected` znaczy wartość
  wybraną w ustawieniu, a ramkę albo belkę tego, czego szczegóły stoją otwarte, daje `accent`
  (D-40, D-499). Visible focus — obwódka z reguły Visible focus. Disabled — treść w
  `text-disabled`, ramka w `control-border`, jak u każdego wyłączonego przycisku. Error, empty
  i loading nie dotyczą: kafel jest jednym przedmiotem, nie ma wpisu i nie czeka na
  serwer. Powód odstępstwa: kafel ma kształt kwadratu, stałe tło i treść, którą jest ikona
  z liczbą, więc jego stany nie wynikają z postaci zwykłego przycisku. Cel dotyku w układzie telefonu
  trzyma jak każdy przycisk, kwadratem o obu bokach co najmniej `--touch-target-min`.
- `src/browser/view/controls/react-button.tsx`
  — kafel rzeczy, `kind: "thing-tile"`, rodzaj wspólnego przycisku (D-44, D-535): ikona nad nazwą,
  szerokość z siatki, a przy rzeczy nowej plakietka „nowe” w rogu. Default — stale na tle `highlight`,
  ramka w `control-border`, ikona maską, nazwa w `text-strong` łamana między słowami; plakietka to
  pigułka wypełniona `discovery` z napisem w `page`. Hover — bez zmiany tła i ramki (D-40). Dopóki
  stoi karta rzeczy, ramka 2 px w `accent` i `aria-expanded` (D-499). Visible focus — obwódka z reguły
  Visible focus. Disabled, error, empty i loading nie dotyczą: kafel zawsze da się kliknąć, nie ma
  wpisu ani listy i nie czeka na serwer. Powód odstępstwa: kafel przedmiotu nie niesie nazwy ani
  plakietki. Cel dotyku w układzie telefonu trzyma jak każdy przycisk.
- `src/browser/view/controls/react-button.tsx`
  — przycisk objaśnienia, `kind: "explain"`, rodzaj wspólnego przycisku (D-44, D-217): pigułka
  z tekstem, która otwiera objaśnienie; dziś plakietka „♥ Wskrzeszenia {u} z {c}” na Siedzibie
  i w karcie nagłówka ekranu Postać. Nie jest „plakietką” w znaczeniu plakietki przedmiotu,
  plakietek „teraz” i „potem” ani plakietki odkrycia, bo te nic nie otwierają. Default — stale
  na tle `highlight`, jako rzecz wyodrębniona na swojej karcie, w ramce w `control-border`, tekst
  w `text`, a w `danger` przy zerze użyć (D-217); po tekście stoi znak „ⓘ”, który mówi, że
  plakietkę da się kliknąć i który czytnik ekranu pomija: dopisek obok tekstu, nie jego część.
  Hover — bez zmiany tła i ramki (D-40). Otwarte objaśnienie nie zmienia wyglądu przycisku,
  a czytnikowi ekranu mówi o nim `aria-expanded`; ramki w `accent` nie ma, bo D-499 daje ją
  tylko temu, czego szczegóły stoją otwarte obok listy albo nad nią. Visible focus — obwódka z reguły Visible focus. Disabled — tekst w
  `text-disabled`, jak u każdego wyłączonego przycisku. Error, empty i loading nie dotyczą: przycisk nie ma
  wpisu ani listy i nie czeka na serwer. Powód odstępstwa: wspólny przycisk jest prostokątem 40 px
  bez własnego tła, a przycisk objaśnienia to pigułka ze stałym tłem. Cel dotyku w układzie
  telefonu trzyma jak każdy przycisk.
- `src/browser/view/controls/react-tutorial-step.tsx` i `src/browser/view/controls/react-tutorial-window.tsx`
  — krok i okno samouczka (D-501, D-482; reguła Hints of the tutorial) — wspólne kontrolki,
  których samych się nie klika: kontrolkami w nich są zwykłe wspólne przyciski, akcja
  poboczna, zwykły i główny (D-274, D-275). Default, w spoczynku — tło `panel`, tekst
  w `text`, ramka w `accent` (D-40) i cień kroku albo okna, bo ekran pod nimi jest
  przyciemniony (D-42). Hover, visible focus i disabled to stany ich przycisków, według
  reguł tych przycisków i reguły Visible focus; przycisk nie jest wyłączany ani zabierany
  z zasięgu. Error nie dotyczy, bo kontrolka nie ma wpisu; empty nie dotyczy, bo nie stoi
  bez tekstu i nie ma listy; loading nie dotyczy, bo nie czeka na serwer. W układzie
  telefonu ramka nie jest szersza niż strona, tekst łamie się w niej, a przyciski trzymają
  cel dotyku `--touch-target-min`. Powód odstępstwa: krok i okno nie są przyciskiem ani
  polem, więc ich stany nie wynikają z postaci żadnej z kontrolek wyżej.

Kontrolka, która odstępuje od listy stanów, stoi tu ze swoją ścieżką i powodem;
reguła nie powtarza listy kontrolek, którą trzyma kod. Przegląd porównuje stany
każdej zmienionej kontrolki z tą listą i ze stroną wszystkich stanów.

### A fault of one screen is fixed in its component

- **Decision:** D-38
- **Invariant:** none
- **Good:** Za ciasny nagłówek ekranu przejścia poprawiony w regułach tego nagłówka innym stopniem skali odstępów.
- **Bad:** Wartość stopnia skali odstępów zmieniona w pliku tokenów, żeby zmieścił się nagłówek ekranu przejścia.

Token projektowy niesie znaczenie dla całego produktu. Zmiana znaczenia roli to
nowa albo zmieniona decyzja (D-39, D-40, D-41); zmiana wartości, która
zachowuje znaczenie, decyzją nie jest. Błąd jednego ekranu poprawiaj
w komponencie tego ekranu — w jego module albo w jego regułach arkusza stylów —
nigdy przez zmianę wartości globalnego tokenu ze względu na ten jeden ekran.
Przegląd zmiany pliku tokenów ocenia, czy zmienia ona znaczenie roli albo
zmienia wartość globalną dla jednego ekranu.

### Every value with its source

- **Decision:** D-38
- **Invariant:** design-token-sources
- **Good:** Nowa wartość w pliku tokenów z komentarzem `Source:` po `;` w tej samej linii, wskazującym element strony gry loop, z którego ją odczytano.
- **Bad:** Wartość dopisana do pliku tokenów bez wpisu źródła albo ze źródłem podanym z pamięci.

Plik tokenów `src/browser/tokens.css` ma tylko jedną regułę `:root`
z własnościami i reguły `@font-face`. Każda deklaracja — własność albo
deskryptor `@font-face` — biegnie od swojej nazwy do `;`, który ją kończy,
przez tyle linii, ile da jej Prettier. Zaraz po tym `;`, w tej samej linii,
stoi komentarz zaczynający się od `Source:` z niepustą treścią. Reguła
`@font-face` ma tylko deskryptory `font-family`, `src` i `font-weight`.

Źródło wartości ustalone z Mariuszem dla loop2, z ośmioma rodzajami dołożonymi
później: grubością belki i linii zakładki (2026-11-02), wyglądem sceny
(2026-11-11), kolorami trzech chwil sceny (2026-11-12), wartościami, których
wybór przyjęty tekst zadania zostawił agentowi (2026-11-26), wartościami
wybranymi przez obejrzenie zbudowanej gry (2026-11-30) oraz trzema z przeglądu
makiet (2026-12-11): wartościami z makiet, wartościami, których żadna makieta
nie rysuje, a przyjętymi z dokumentem zadania, i wartościami zmienionymi wobec
makiety:

- dla wartości wziętej z gry loop — działająca gra loop pod
  https://kantarion.bieda.it/, odczytana 2026-10-20 z wyrenderowanej strony,
  z elementem, z którego wartość wzięto;
- dla wartości zmienionej wobec loop — próg kontrastu z D-42, który ją
  wyznaczył;
- dla wartości, której loop nie pokazała — krycie ikon wyczerpanych — wybór
  Mariusza z podglądu wariantów terenu i fokusu;
- dla wartości, której loop nie pokazała, a którą Mariusz wybrał z podglądu
  wariantów poza terenem i fokusem — grubość `--bar-width` belki przy zdaniu
  pod formularzem i linii wybranej zakładki, z podglądu wariantów karty
  z 2026-11-02 — wybór Mariusza z tego podglądu z datą wyboru;
- dla wartości, których loop nie pokazała, a które Mariusz wybrał z podglądu wartości wyglądu
  sceny — kolor pełnego złota ukończonej mapy oraz wypełnienie
  i kryształki szronu — wybór Mariusza z tego podglądu, ciepły koniec wariantu A i wariant FA szronu,
  z datą wyboru, 2026-11-11;
- dla wartości, których żadne źródło nie ustala, a które zaproponowano na zrzutach sceny trzech chwil,
  gdy czas stoi, a Mariusz wybrał, przyjmując propozycję bez zmian — chłodna warstwa po śmierci
  z zimna z jej kryciem oraz dwa kolory drobinek światła — komentarz `Source:` niesie wybór Mariusza
  z datą, 2026-11-12, a przy kolorze drobinki podaje też piksel nazwanego obrazka paczki Pixel Crawler,
  z którego kolor odczytano;
- dla wartości, której wybór przyjęty tekst zadania albo uwaga człowieka do zadania
  przed prośbą o scalenie zostawia agentowi — komentarz `Source:` niesie wybór agenta
  („the agent's choice”) z zadaniem, które go zostawia, z datą wyboru i z progiem
  kontrastu z D-42, który wartość ogranicza, oraz miejsce, z którego wartość
  odczytano: kolor gry loop z jej wyrenderowanej strony albo z kodu wersji
  wdrożonej — gałęzi origin/test repozytorium loop, z commitem, plikiem
  i klasą — albo z palety, z której pochodzą kolory loop, z wersją i plikiem;
  z kodu wersji wdrożonej, z commitem, plikiem i klasą, pochodzi też wartość
  wiersza ciała, którą zadanie podaje samo — bursztyn ramki komórki
  temperatury i krycie przygaszonej fazy pulsowania alarmu;
- dla wartości wyglądu efektu sceny, której żadne miejsce do odczytania nie ustala,
  a którą agent wybrał, oglądając zbudowaną grę w prawdziwej przeglądarce — dziś krycie rdzenia i krycie obrzeża
  poświaty Otulina, `--scene-otulina-glow-core-opacity` i `--scene-otulina-glow-rim-opacity`
  — komentarz `Source:` niesie wybór agenta („the agent's choice”) z zadaniem, które go
  zostawia, z datą wyboru i z zapisem, że wartość nie jest odczytana z żadnego miejsca
  (ani z gry loop, ani z jej kodu, ani z palety, ani z podglądu Mariusza), oraz nazwane
  zrzuty, na których wartość oglądano: repozytorium `github.com/mariusznazar/screenshots`,
  jego gałąź, commit i ścieżka każdego pliku. Samo „obejrzano w grze” bez zrzutów nie jest
  źródłem tego rodzaju; czy efekt z tą wartością wygląda dobrze, ocenia wykonawca zmiany z liczb
  i obrazu, które pokazuje prośba o scalenie, scalenie na człowieka nie czeka, a próg kontrastu
  nie rozstrzyga (D-415);
- dla skali odstępów, grubości ramek i belek, stosów czcionek, wag czcionek
  i grubości linii siatki — wybór Mariusza z 2026-10-20;
- dla deskryptorów `@font-face` — wydanie github.com/vercel/geist-font,
  z którego pochodzą pliki czcionek (D-46), z jego tagiem i commitem;
- dla wartości z makiet przeglądu makiet z 2026-12-11 — wybór Mariusza z tego
  przeglądu, plik makiety i linia;
- dla wartości, której żadna makieta nie rysuje, a którą Mariusz przyjął razem
  z dokumentem zadania — wybór Mariusza z datą przyjęcia i nazwą dokumentu
  zadania;
- dla wartości zmienionej wobec makiety — próg kontrastu z D-42, który ją
  wyznaczył, i wartość makiety, którą zastępuje, z jej plikiem i linią.

Wartość i jej źródło bierz z tego, co ustalono z człowiekiem — także z wyboru,
który przyjęty tekst zadania zostawia agentowi, w granicach progu — nigdy
z pamięci ani z makiety; nowa albo zmieniona wartość dostaje wpis swojego źródła w tej
samej zmianie. Agent bez człowieka wybiera wartość tylko tam, gdzie przyjęty tekst zadania
zostawia mu tę wartość albo decyzja daje wybór wykonawcy zmiany, jak D-415 kolory światła,
efektów i szronu sceny, ale nie chłodną warstwę, i nazywa ją w prośbie o scalenie; w każdym innym przypadku nazywa
brakującą albo zmienianą wartość w prośbie i jej nie wybiera. Test sprawdza, że wpis jest, nie czy jest prawdziwy;
prawdziwość ocenia przegląd zmiany pliku tokenów.

### The kitchen-sink page

- **Decision:** D-38 · D-44 · D-45 · D-222 · D-157 · D-269 · D-274 · D-276 · D-482 · D-486 · D-499 · D-500 · D-501 · D-503 · D-217 · D-130 · D-535
- **Invariant:** application-build-kitchen-sink
- **Good:** Strona zbudowana komendą `npm run kitchen-sink` i podawana tylko na komputerze dewelopera.
- **Bad:** Strona składa ręcznie stan gry i rysuje z niego mapę gry albo trafia do wyniku `npm run build`.

Strona wszystkich stanów to `src/browser/kitchen-sink/index.html` — kod
produktu, nie część tekstu styleguide'u. Buduje ją i otwiera lokalnie osobna
komenda `npm run kitchen-sink`; nic, co pisze `npm run build`, a to trafia na
serwer testowy, jej nie zawiera (D-45). Strona pokazuje każdą wspólną kontrolkę
w jej postaci React (D-269), w każdym stanie albo z powodem, dla którego stan
nie dotyczy — przycisk także jako główny i jako akcję sekcji (D-274), jako
zakładkę wybraną i niewybraną, także z licznikiem i z kropką (D-276), w `positive` (D-44,
D-39), przerywany (D-44), jako kafel przedmiotu, jako kafel rzeczy (w spoczynku, otwarty, z plakietką „nowe” i otwarty z nią) i jako przycisk objaśnienia
(D-44, D-503, D-217, D-535), każdy w swoich stanach, i jako zwijak zwinięty i otwarty (D-500), pasek
zakładek przewijany w bok (D-276), przełącznik ustawienia wyłączony (ustawienie
nie działa), włączony i nieaktywny (nie da się go użyć) (D-501), pole wyboru zaznaczone i niezaznaczone, z objaśnieniem i bez, oraz zablokowane w obu stanach (D-44), przełącznik
złączonych przycisków z każdym przyciskiem w mocy i nie w mocy, „⋯” z menu zamkniętym
i otwartym, z ostrzeżeniem i bez, i plakietkę przedmiotu z samą nazwą, z liczbą, ze słowami
zużycia i z napisem dłuższym niż wiersz przy 360 px, na `highlight` z ramką
w `divider` (D-501, D-130), komórkę wyboru
także z opisem pod nazwą (D-486), przycisk niszczący z ramką w `danger`
w spoczynku, pod kursorem, przy fokusie i wyłączony, gdy czeka na serwer
(D-44, D-402) — krok i okno samouczka (D-501, D-482) na `panel` z ramką
w `accent` i z tekstem zmyślonym: w spoczynku, a przy pozostałych stanach
z powodem, dla którego nie dotyczą (reguła States of shared controls) — próbkę karty sekcji z nagłówkiem sekcji (`text-strong`,
rozmiar nagłówka sekcji, belka w `accent` po lewej) i z nagłówkiem grupy
wewnątrz niej (`text-strong`, rozmiar treści, bez belki, licznik
w `text-secondary`) — formularze
logowania i zakładania konta, „Nie pamiętam hasła” i „Ustaw nowe hasło”
czekające na serwer i ze zdaniem odmowy pod nimi oraz formularz „Nie pamiętam
hasła” ze zdaniem odpowiedzi na prośbę w `text` z belką (D-45, D-222),
część menu „Konto” dla niepotwierdzonego adresu (D-157) z przyciskiem „Wyślij
ponownie” czekającym na serwer („Wysyłanie…”) i ze zdaniem odmowy obok
przycisku, zbudowaną na stronie z postaci React wspólnych kontrolek (D-269)
(wszystko z wartościami zmyślonymi, bez stanu gry), każdą rolę
z tabeli Roles, `accent`, `on-accent` i `running` też, i próbki wyglądu kafelków w każdym stanie, narysowane rolami —
nigdy rysunek gry ze stanu gry (D-04, D-45). Nowa wspólna kontrolka, nowy stan
albo nowa rola trafia na stronę w tej samej zmianie.

Źródła strony stoją w `src/browser/kitchen-sink/`. Poza tym katalogiem strona
importuje tylko moduły, których używa gra; kod potrzebny tylko jej zostaje
w tym katalogu, w modułach obok jej modułu wejściowego, a nie w
`src/browser/view/`, gdzie trafiłby do wyniku `npm run build`.

### The drawings page

- **Decision:** D-600 · D-601 · D-45
- **Invariant:** application-build-drawings
- **Good:** Strona rysunków na górze z wyborem mapy i przełącznikiem passy, a pod nimi wiersze, za którymi idzie wybór; każdy rysunek sceny z etykietą i obiema wielkościami jedna pod drugą, a tło w dwukrotnej wielkości tylko w układzie komputera; rysuje go kod sceny.
- **Bad:** Strona rysunków z ikoną lecącą po zbieraniu albo plakietką odkrycia; rysunek rekwizytu, który gra pokazuje, a strona go nie ma; rysunek na stronie narysowany osobnym kodem, który wygląda inaczej niż w grze.

Strona rysunków (`src/browser/drawings/`, D-600) otwiera się na komputerze dewelopera
osobną komendą `npm run drawings`; nic, co pisze `npm run build`, jej ani żadnego
wariantu rysunku nie zawiera. Pokazuje:

- na górze wybór mapy, za którym idą wszystkie wiersze poza tłami, przełącznik passy:
  „0”, na którym strona się otwiera, albo „wymagana”, z pełnym ciepłem
  wymaganej passy (D-620), i dwa wybory obu postaci, za którymi idą ich wiersze: „Broń”,
  „bez broni”, na którym strona się otwiera, albo jedna z broni, i „Ubranie”:
  „ubranie startowe”, na którym strona się otwiera, każda rzecz noszona sama i „komplet: {rzecz}”
  dla każdej rzeczy na tułów, z pierwszą rzeczą każdego innego miejsca;
- każdą komórkę z etykietą i obiema wielkościami naraz, jedna pod drugą; tło w dwukrotnej
  wielkości tylko w układzie komputera (od 1280 px, D-396), a poniżej w jednej, jak w scenie;
- wiersz tła idzie za passą, nie za mapą: każda jego komórka to krajobraz jednej mapy
  w jej własnej porze dnia i pogodzie, a wariant krajobrazu bierze porę i pogodę pierwszej
  mapy swojego rodzaju;
- pozostałe rysunki sceny w krajobrazie, świetle i pogodzie wybranej mapy; ruchoma
  pogoda rusza się pod nimi, a w tłach i pod ograniczeniem ruchu stoi. Powód: rysunek
  ocenia się w tym świetle, w którym pokazuje go gra (D-620);
- wiersz z jedną komórką może stać obok drugiego;
- lukę: komórkę tej samej wielkości z etykietą wariantu, nazwą tego, czego brakuje, i
  słowem, że brakuje; bez rysunku;
- na dole odnośnik do tekstu licencji three.js; podziękowań nie ma, bo żaden obrazek sceny ich nie
  wymaga (D-271), a ikon na stronie nie ma.

Na stronie nie ma ikon interfejsu, które scena wyświetla (lecącej ikony po zbieraniu,
plakietki odkrycia i plakietki nad głową), szronu, poświaty, drobinek światła ani
pełnego złota rozwiązanej mapy. Nie ma też nieruchomych obrazków krajobrazów. Powód: strona
pokazuje rysunki sceny, a ikony interfejsu mają własne wielkości i nie są rysunkami sceny.

Rysunki strony rysuje kod sceny (`openStage` z `src/browser/view/stage.ts`), więc wariant
wygląda na stronie tak jak w grze. Gdy kontekstu rysowania nie da się uzyskać, stage nie
może się otworzyć, zawodzi albo traci kontekst, albo obrazek się nie wczytuje, wszystkie
rysunki znikają, a stoi jedno zdanie po polsku, że rysunków nie da się teraz pokazać;
po odzyskaniu kontekstu wracają.

Zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę w tej samej
zmianie (D-600). Warianty rysunku stoją w `assets/sprite-variants/`, poza
`assets/sprites/`, aż człowiek wybierze (D-601); strona pokazuje to, co stoi w grze,
i wybory, które jeszcze są otwarte.

Strona jest w Reakcie jak strona wszystkich stanów. Poza `src/browser/drawings/` importuje
tylko moduły, których używa gra (reguła _Strona wszystkich stanów z Reactem_ w
`guidelines/coding-browser-module.md`).

### Sections of screens

- **Decision:** D-38
- **Invariant:** none
- **Good:** Sekcja ekranu, który kod trzyma w całości, ma w _Decision_ decyzje, które ekran realizuje, jeden wiersz z plikiem ekranu i tym, czego w nim szukać, i krótką listę reguł tego ekranu, których nie mówi żadna decyzja ani reguła ogólna, każdą z powodem; reguła, którą dostaje drugi ekran, przechodzi do reguł ogólnych.
- **Bad:** Sekcja ukończonego ekranu, która dalej opisuje, co na nim widać, z czego jest zbudowany i jakie ma stany; reguła z listy ekranu, którą dostał drugi ekran, a która zostaje na liście obu.

Każdy ekran ma w tym przewodniku własną sekcję pod `## Rules`, po regułach dalszych produktu, z nagłówkiem z nazwą ekranu i z polami reguły. Dopóki kod nie trzyma ekranu w całości — także gdy powstaje w kilku zmianach — sekcja jest jego opisem: co użytkownik widzi, z jakich składników ekran jest zbudowany i jakie ma stany z komunikatami, które użytkownik czyta. Zmiana, która kończy ekran, zamienia w tej samej zmianie sekcję w kilka wierszy: w _Decision_ decyzje, które ekran realizuje; jeden wiersz z plikiem ekranu i tym, czego w nim szukać, na przykład układem jego obszarów i kart; krótką listę reguł tego ekranu, których nie mówi żadna decyzja ani reguła ogólna — zakazów w postaci „nie X, lecz Y” i poleceń — każdą z krótkim powodem, na przykład kolumna co najmniej 12em szeroka, żeby najwęższy obszar mieścił dwie kolumny.

Zmiana, która daje drugiemu ekranowi regułę z takiej listy, przenosi ją w tej samej zmianie do reguł ogólnych przewodnika, żeby każda reguła stała w jednym miejscu. Kod ukończonego ekranu jest wzorem do porównania, nie jego specyfikacją, tak jak makieta: agent zmieniający ekran albo budujący podobny czyta kod, i recenzent też, a wiążą decyzje, reguły ogólne i lista ekranu. Opis trzymany obok kodu, który pokazuje to samo, rozrasta plik z każdym ekranem i się starzeje, a każdy agent czyta plik w całości. Przegląd zmiany ekranu porównuje ekran z regułą i z jego sekcją.

### A stylesheet of its own for each screen and each shared part

- **Decision:** D-421 · D-408 · D-28 · D-282 · D-396 · D-600
- **Invariant:** none
- **Good:** Nowy ekran z plikiem `.css` leżącym wprost w `src/browser/` i z własnym `<link>` w `src/browser/index.html`; reguły części, której używają dwa ekrany, w pliku tej części, a nie w arkuszu jednego z nich.
- **Bad:** Reguły nowego ekranu dopisane na końcu `src/browser/styles.css` albo do arkusza innego ekranu; arkusz ekranu w podkatalogu `src/browser/` poza arkuszami stron pomocniczych `src/browser/kitchen-sink/` i `src/browser/drawings/` (D-600); strona wszystkich stanów z `<link>` do arkusza ekranu.

Każdy ekran i każda część, której używa kilka ekranów, ma własny arkusz: plik
`.css` leżący wprost w `src/browser/`, nie w podkatalogu, i własny znacznik
`<link>` w `src/browser/index.html`, po `/styles.css`. Nowy ekran dodaje oba
w tej samej zmianie, w której dodaje sam ekran (D-408); budowanie kopiuje plik
tak jak inne pliki tego rodzaju, więc nie dokładasz żadnego kroku budowania.
Plik zaczyna się komentarzem, który mówi, co zawiera, a wartości wyglądu czyta
z tokenów przez `var(--…)` (reguła No value in place of a design token).
Reguły ekranu piszesz w arkuszu tego ekranu, nigdy w `src/browser/styles.css`
ani w arkuszu innego ekranu; gdy tej samej reguły potrzebują dwa ekrany, część
wspólna dostaje własny plik, żaden ekran nie czyta arkusza drugiego. Tak ludzik stojący,
którego rysują Siedziba, Postać i karta „Wyślij na wyprawę”, ma arkusz
`src/browser/standing-figure.css`. Arkusz
ekranu nie ustawia `outline` i nie powtarza reguły `:focus-visible` (reguła
Visible focus).

Strona rysunków (D-600) ma własny arkusz `src/browser/drawings/drawings.css`, leżący
obok swojej strony, tak jak arkusz strony wszystkich stanów
(`src/browser/kitchen-sink/kitchen-sink.css`), a nie w `src/browser/`. Strona czyta go
po `src/browser/tokens.css` i `src/browser/styles.css`; jej `src/browser/drawings/index.html`
linkuje te trzy i nic więcej, a arkusz nie ustawia `outline` ani nie powtarza
`:focus-visible`.

`src/browser/styles.css` trzyma to, co wspólne: reguły podstawowe, jedyną
regułę `:focus-visible`, pasek menu, wiersze zdań, wspólne kontrolki, kartę
sekcji z jej stosem i nagłówki sekcji i grup (reguła Section headings, group
headings and cards), wspólny układ ekranów (miejsce ekranów, czyli `.app-main`, `.screen` i `.screen-area`,
oraz kolumny ekranu Programy z ich `@media`) i reguły tego, co
strona wszystkich stanów rysuje poza kontrolkami. Trzyma też regułę, której
potrzebują elementy kilku ekranów, której nie da się podzielić bez zmiany jej
tekstu i która nie należy do żadnej części z własnym arkuszem — tak jak reguły
treści autorów grafiki, które nazywają złożoną sekcję na karcie logowania i okno
„Autorzy grafiki” na Siedzibie, należą do `src/browser/credits.css`: regułę, której lista selektorów nazywa klasy więcej
niż jednego ekranu, i regułę zdania, które rysuje kilka ekranów. Dziś to, poza
wymienionymi kolumnami, zdanie `trip-warning` i animacja klatek ognia pasa obozu
Siedziby z `@keyframes`, których używa też wspólny ludzik, `src/browser/standing-figure.css`. Taka reguła stoi
w całości w `src/browser/styles.css`, nie w pliku własnym, a komentarz przy niej
mówi, że stoi tam z tego powodu. Reguły jednego ekranu tam nie stoją; wygląd
wspólnej kontrolki stoi tylko tam (D-265). Strona
wszystkich stanów linkuje poza plikiem tokenów `src/browser/styles.css` i własny
arkusz, `src/browser/kitchen-sink/kitchen-sink.css`, i nic więcej: żadnego
arkusza ekranu.

Ekran Mapy zostawia we wspólnym arkuszu tylko to, co dzieli z innymi ekranami: miejsce
ekranu (`.screen` i `.screen-area`). Kolumn ekranu Mapy `src/browser/styles.css` nie ma:
dwie kolumny strony mapy, lewa z „Cel”, „Teren”, „Co tu jest” i „Odbiera” i prawa z kartą
„Wyślij na wyprawę”, wraz z ich układem telefonu stoją w arkuszu ekranu,
`src/browser/maps-screen.css` (reguła The screen Mapy, D-282, D-396).

### Two layouts and one threshold between them

- **Decision:** D-396 · D-280 · D-282 · D-421 · D-43 · D-349 · D-311 · D-276
- **Invariant:** none
- **Good:** Reguły układu telefonu ekranu Programy w bloku `@media (width < 1280px)` w arkuszu tego ekranu, z komentarzem „D-396”, po regułach układu komputera, które ten blok zmienia; ekran przejścia w układzie telefonu w jednej kolumnie — nagłówek, scena i wiersz ciała, a pod nimi zakładki „Program”, „Kronika” i „Plecak” z jedną treścią naraz.
- **Bad:** `@media screen and (width < 1280px)`; `@media (max-width: 720px)` albo `@media (min-width: 1074px)` jako osobny wygląd; osobny układ dla okna węższego niż 1280 px, a szerszego niż telefon; reguła układu komputera przepisana tak, żeby pasowała do telefonu; obszar strony 360 px wpisany w arkusz; ekran z dwiema kolumnami obok siebie w układzie telefonu.

Gra ma dwa układy i jeden próg między nimi (D-396). Okno, którego obszar strony ma 1280 px
szerokości albo więcej, pokazuje układ komputera, a każde węższe okno, także okno komputera,
pokazuje układ telefonu, projektowany pod telefon trzymany pionowo, z obszarem strony szerokim
na 360 px. Obszar strony to obszar strony wewnątrz okna przeglądarki, który podają `innerWidth`
i `document.documentElement.clientWidth`; nie jest rozdzielczością ekranu. Wąskie okno komputera
jest telefonem, nie wąskim komputerem: nie ma trzeciego układu ani osobnego wyglądu dla okna
węższego niż 1280 px, a szerszego niż telefon, i progi 720 px oraz 1074 px nie wyznaczają
osobnego wyglądu.

Jak układ telefonu się zapisuje:

- Reguły układu telefonu stoją w blokach `@media (width < 1280px)`, w składni zakresu i z liczbą z
  D-396 zapisaną tak, jak stoi. Blok stoi w arkuszu, do którego należy element (reguła A stylesheet
  of its own for each screen and each shared part, D-421): w arkuszu ekranu albo części, a dla
  wspólnych kontrolek i wspólnego układu w `src/browser/styles.css`. Każdy blok ma komentarz, który
  nazywa D-396, i stoi po regułach układu komputera, które zmienia; reguł układu komputera blok
  nie dotyka.
- Blok nie ma typu nośnika: `@media (width < 1280px)`, nigdy `@media screen and (width < 1280px)`.
  Powód: jsdom, w którym działają testy, stosuje blok `@media` tylko wtedy, gdy jego lista zawiera
  słowo `screen`, więc blok ze słowem `screen` obowiązywałby w testach przy każdej szerokości.
- Próg 1280 px stoi w każdej regule `@media`, a jego źródłem jest komentarz D-396 przy niej i ta
  reguła. Nie ma na niego tokenu: CSS nie czyta własności niestandardowej w warunku `@media`,
  a D-43 próg zwalnia. Obszaru 360 px nie ma w żadnym arkuszu gry: stoi tylko w skillu `loop2-play`,
  w tej regule i w pudełku próbki plakietki przedmiotu na stronie wszystkich stanów
  (`src/browser/kitchen-sink/kitchen-sink.css`), które pokazuje ją przy szerokości obszaru telefonu.
- Poza progiem 1280 px nie ma żadnego innego progu szerokości w regule `@media`, z jednym
  wyjątkiem: progiem, przy którym scena w układzie telefonu przechodzi na większy rozmiar (D-349). Warunek `prefers-reduced-motion` nie jest progiem szerokości.
  Warunek `hover: none` też nie jest progiem szerokości ani osobnym układem: bloki
  `@media (width < 1280px) and (hover: none)`, każdy w arkuszu, do którego należy element,
  zdejmują tło `highlight` spod kursora tam, gdzie urządzenie nie ma kursora, który najeżdża —
  kontrolkom, których tło w spoczynku jest przezroczyste, i wierszom: wierszowi reguły i nagłówkowi
  grupy w edytorze programu, „Teraz” i „Potem”, wierszowi listy map i listy programów oraz
  wierszowi zwijaka. Wiersz reguły, która wygrywa albo której czynność trwa, zostaje na
  `rule-winning` albo `rule-running`. Tak samo przycisk komórki wiersza ciała, który pod kursorem
  zamiast tła rozjaśnia nazwę, zostaje w takim bloku z nazwą w `text-label`, chyba że jego
  objaśnienie stoi otwarte. Powód: przeglądarka dotyku trzyma `:hover` na ostatnio
  dotkniętym elemencie, także na wierszu wokół dotkniętego przycisku, aż do następnego dotknięcia,
  więc tło zostałoby na dotkniętej kontrolce, także na przycisku niszczącym, na wierszu reguły
  udawałoby regułę wybraną, a jasna nazwa komórki zamkniętej dotknięciem udawałaby komórkę otwartą;
  mysz, także w wąskim oknie komputera, widzi tło i nazwę pod kursorem jak dotąd.
- Reguła układu telefonu nie jest sprawdzana testem, bo jsdom jej nie stosuje; sprawdza ją
  agent w przeglądarce (reguła A change is checked in both layouts). To granica testów, nie
  usterka: zielony test mówi o układzie komputera i o logice, nie o układzie telefonu.

Co układ telefonu robi z ekranem:

- Treść ma szerokość okna pomniejszoną o boczny odstęp strony, a najwyżej 1344 px, jak w układzie
  komputera (D-280); odstęp strony w układzie telefonu to 8 px z każdej strony, na którym stoi
  rachunek rozmiaru sceny (D-349).
- Tekst ma te same rozmiary w obu układach: treść, nagłówek sekcji, nazwy, napisy drobne
  i tytuł ekranu, który ma 24 px także w układzie telefonu. Układy różnią się wysokościami
  kontrolek (reguła Main button, secondary action and tab), nie pismem.
- Obszary ekranu stoją w jednej kolumnie, jeden pod drugim (D-282): ekran przejścia — nagłówek,
  scena i wiersz ciała, a pod nimi zakładki „Program”, „Kronika” i „Plecak” z jedną treścią naraz (D-311, D-276); inny ekran, na
  przykład Mapy albo Postać — w kolejności, w jakiej obszary stoją w układzie komputera, od
  lewej do prawej; zakładka „Wyposażenie” ekranu Postać, której dwie kolumny stoją w układzie
  komputera obok siebie, ma w układzie telefonu jedną kolumnę: ludzik z kafelkami pierwszy, a pod nim to,
  co stoi w drugiej kolumnie (D-282). Ekran, którego obszary układ telefonu mógłby ułożyć tylko obok siebie, narusza
  D-282.
- Usterkę układu telefonu naprawia się tam, gdzie pokazuje ją okno szerokości telefonu, wyższe niż
  szerokie: przy obszarze strony 360 px, a gdy usterka stoi przy innej szerokości, jak napisy komórek
  wyboru przy 1100 px, przy tej szerokości. Usterki w oknie węższym niż 360 px albo widocznej tylko
  w oknie szerszym niż wysokie, jak telefon obrócony bokiem, nie naprawia się, a usterki układu
  komputera w oknie niższym niż 720 px też nie, gdy żadna decyzja nie mówi, jak gra wygląda tam
  (D-396).

Przegląd zmiany ekranu czyta, czy zmiana ma reguły obu układów, czy blok układu telefonu stoi tak,
jak tu napisano, i czy żadna reguła układu komputera nie została dotknięta bez powodu.

### Nothing scrolls to the side in the phone layout, and no text crosses its frame

- **Decision:** D-396 · D-276 · D-280 · D-349 · D-389 · D-331 · D-600
- **Invariant:** none
- **Good:** Tabela odkrytych kafelków i lista kont ułożone tak, że mieszczą się w szerokości ramki przy obszarze strony 360 px: tekst zawija się w swojej kolumnie albo kolumny stają jedna pod drugą; napis komórki wyboru czynności łamie się w komórce; polana pasa obozu przycięta po bokach ramką pasa, która niczego nie przewija; pasek zakładek szerszy od swojej ramki, przewijany w niej w bok, gdy strona się nie przewija; pas krainy na ekranie Mapy z większą liczbą kółek, niż mieści jego ramka, przewijany w niej przeciągnięciem, gdy strona się nie przewija.
- **Bad:** Ramka, w której tabelę przeciąga się palcem w bok; napis wychodzący poza ramkę komórki albo przycisku; ekran szerszy od okna, który przewija stronę w bok; ramka z paskiem przewijania w poziomie, dodanym po to, żeby za szeroka treść się zmieściła; pas krainy, który zamiast przewijać się w swojej ramce rozszerza stronę.

W układzie telefonu każdy ekran mieści się w szerokości okna i nic nie przewija się w bok: ani
strona, ani ramka, w której stoi tabela, lista albo okno (D-396). Wyjątki są trzy, a trzeci, tylko dla strony rysunków, stoi niżej: pasek
zakładek szerszy od swojej ramki i pas krainy na ekranie Mapy, dłuższy od swojego obszaru:
każdy przewija się w bok w swojej ramce, a strona zachowuje szerokość
okna (D-276, D-331, D-396; reguły States of shared controls i The screen Mapy). Żaden napis nie wychodzi poza ramkę,
w której stoi. Powód: gracz, który przeciąga palcem tabelę w bok, przewija w bok, a gry
granej na telefonie od początku do końca bez przewijania w bok to wyklucza. Tabela albo lista,
która w układzie komputera ma kolumny obok siebie, w układzie telefonu układa się tak, żeby zmieścić
się w szerokości swojej ramki — zawija tekst albo przestawia kolumny — nie dostaje przewijania.
Tekst, który wpisał gracz, łamie się w swoim wierszu (reguła A name typed by the player breaks in
its row). Przycięcie obrazka ramką — boki sceny, boki polany pasa obozu — nie jest przewijaniem, o
ile niczego, z czym gracz działa, nie chowa (D-349, D-389).

Trzeci wyjątek, tylko dla strony rysunków (`src/browser/drawings/`, D-600): wiersz komórek, który
jest szerszy niż strona, przewija się w bok w sobie, a strona nigdy. Wyjątek dotyczy tylko
tej strony, nie innego ekranu ani części.

Sprawdza to pomiar z `.claude/skills/loop2-play/SKILL.md`: przy obszarze strony 360 px
`scrollsToTheSide` mówi `false`, a listy `framesThatScrollToTheSide` i `textOverItsFrame` są puste.
Pasek zakładek, który przewija się w bok, i pas krainy na ekranie Mapy mogą stać na pierwszej
z tych list i są zgodne z regułą, o ile przewijają się w swojej ramce, a strona zachowuje szerokość
okna. Stałe testy z `tests/browser/` czytają ten pomiar na każdym ekranie z każdą jego zakładką,
w jednym stanie gry (D-691); przegląd zmiany czyta go w pozostałych stanach zmienionego ekranu.

### Everything is done by touch, and every control holds the touch target

- **Decision:** D-396 · D-44 · D-19 · D-288 · D-306 · D-296 · D-43 · D-47 · D-500
- **Invariant:** none
- **Good:** Reguła przeniesiona przeciągnięciem całego wiersza myszą albo, na ekranie dotykowym, po przytrzymaniu palca; zaznaczenie wiersza tabeli odkrytych kafelków dotknięciem kafelka obok zaznaczenia najechaniem; przycisk niszczący w `danger` już w spoczynku; `min-height: var(--touch-target-min)` w bloku `@media (width < 1280px)` reguły wiersza listy, który jest odnośnikiem.
- **Bad:** Czynność, którą da się zrobić tylko przeciągnięciem myszą albo tylko po najechaniu kursorem; przycisk niższy albo węższy niż `--touch-target-min` w układzie telefonu; zwijak 40 px w nagłówku grupy reguł bez własnego pola 48 × 48 px; `min-height: 48px` wpisane zamiast tokenu; kontrolka bez swojego celu dotyku tylko dlatego, że jej reguła stoi w arkuszu ekranu, a nie we wspólnym.

W układzie telefonu wszystko, co gra oferuje, robi się dotykiem (D-396): logowanie, pisanie i
zmiana programu, puszczenie przejścia i pętli, odczyt raportu z powrotu, odbiór wprawy i kupno
gałęzi. Żadna czynność nie ma za jedyną drogę najechania kursorem ani przeciągania myszą.
Najechanie albo przeciągnięcie wolno zostawić w układzie komputera jako dodatek do drogi dotykiem:

- rysunek mapy: najechanie kursorem na kafelek zaznacza jego wiersz w tabeli odkrytych kafelków,
  a dotknięcie kafelka palcem zaznacza ten wiersz i trzyma zaznaczenie, aż dotknięcie gdzie indziej
  je zdejmie; kliknięcie myszą w kafelek niczego nie zmienia (D-19);
- reguły i grupy reguł: przenosi je przeciągnięcie całego wiersza albo nagłówka, myszą i, na ekranie
  dotykowym, palcem po przytrzymaniu, więc mysz nie jest jedyną drogą (D-288);
- kolor albo wygląd, który pojawia się dopiero pod kursorem, nie niesie żadnej wiedzy, bez której
  gracz telefonu nie może działać: to, co gracz ma wiedzieć przed dotknięciem, stoi w spoczynku, jak
  tekst przycisku niszczącego w `danger` (D-44).

Każda kontrolka układu telefonu — przycisk w każdym rodzaju, strzałka, „✕”, komórka wyboru, lista
wyboru, pole liczby i pole tekstowe, pozycja paska menu, odnośnik menu „Konto”, wiersz listy,
który jest odnośnikiem do ekranu — ma cel dotyku wysoki i szeroki na co najmniej `--touch-target-min`
(D-396). Kontrolką jest to, co reguła Visible focus nazywa kontrolką: każdy element, na który
klawiatura wchodzi, odnośniki też. Wartość tokenu `--touch-target-min` w pliku tokenów pochodzi ze
źródła zapisanego w fakcie środowiska `android-touch-target-size`: wskazówek Androida o dostępności,
w których dp czytamy jako piksel strony, czyli jednostkę, w której liczy się obszar strony. Źródło
zwalnia z minimum wejście precyzyjne, mysz i gładzik, więc minimum dotyczy układu telefonu, a reguły
układu komputera zostają takie, jakie są.

- Minimum czyta `var(--touch-target-min)` w `min-width` i `min-height`, nigdy liczby wpisanej do
  arkusza (reguła No value in place of a design token). Rośnie pole dotyku, nie tekst: tekst stoi
  w środku celu, a linia bieżącej pozycji paska zostaje przy tekście. Wspólna kontrolka,
  którą makieta rysuje niżej niż 48 px, ma w układzie telefonu 48 px wysokości
  (reguła Main button, secondary action and tab).
- Zwijak, narysowany na 40 px, trzyma cel 48 × 48 px wierszem, w którym stoi, bo cały
  wiersz zwija jak on, a w nagłówku grupy reguł, gdzie kliknięcie w inne miejsce nie
  zwija, własnym polem 48 × 48 px wokół kwadratu (D-396, D-500).
- Kontrolka, której reguła stoi w arkuszu ekranu albo części, trzyma minimum tak samo jak wspólna:
  ekran dokłada je w swoim bloku `@media (width < 1280px)`. Wspólne kontrolki i kontrolki,
  których reguły stoją w `src/browser/styles.css`, trzyma jeden blok tego pliku.
- Odnośnik wewnątrz toczącego się zdania zachowuje wielkość swojego tekstu, a odnośnik, który sam
  jest kontrolką — cały wiersz nawigacji, pozycja menu, odnośnik stojący osobno jako cel podobny do
  przycisku — trzyma minimum (D-396). To jedyny wyjątek od minimum: D-47 liczy każdy odnośnik jako
  kontrolkę, a cel wysoki na 48 px rozerwałby linię tekstu.
- Wiersz, który otwiera się dotknięciem, otwiera się dotknięciem w dowolnym miejscu poza
  swoimi przyciskami, a przyciski nie sięgają nad jego środek (D-306, D-296). Wyjątkiem jest pole
  dotyku znaku „!” wiersza reguły: stoi w prawej kolumnie, gdzie żaden tekst nie jest dotykany,
  a dotknięcie w nim tylko rozwija wyjaśnienie i niczego nie zmienia (D-305). Wiersz reguły nie
  ma przycisku poza znakiem wyjaśnienia (D-305), a nagłówek grupy ma tylko zwijak i, gdy grupa
  jest zwinięta, ten znak: przesuwanie i usuwanie stoją w edycji, więc chybione dotknięcie niczego
  nie przesuwa ani nie usuwa (D-288).

Przegląd zmiany czyta każdą kontrolkę zmienionego ekranu wobec minimum, w pomiarze z
`.claude/skills/loop2-play/SKILL.md` (lista `touchAreasSmallerThan48`), i każdą czynność wobec
pytania, czy da się ją zrobić samym dotykiem.

### A change is checked in both layouts

- **Decision:** D-396 · D-331 · D-504
- **Invariant:** none
- **Good:** Zmiana ekranu Wiedza sprawdzona w Chromium przy obszarze strony 1280 × 720 px, bez dotyku, a potem przy 360 px w oknie wyższym niż szerokie, z dotykiem, z pomiarem, który nie zgłasza przewijania w bok, napisu poza ramką ani kontrolki mniejszej niż minimum; ekran Mapy sprawdzony tak samo, z pasem krainy, który pomiar może wymienić na liście ramek przewijanych w bok, bo przewija się w swojej ramce, a strona zachowuje szerokość okna; usterka widziana przy 1100 px sprawdzona przy 1100 px.
- **Bad:** Sprawdzenie przy rozdzielczości ekranu 1280 × 720 px; układ telefonu sprawdzany kliknięciem myszy; ekran zaprojektowany dla komputera, z układem telefonu dopisanym w osobnym zadaniu; reguła układu telefonu uznana za sprawdzoną, bo test jest zielony.

Ekran projektuje się od razu w obu układach: zmiana, która dodaje albo zmienia ekran, dostaje
reguły układu komputera i bloki układu telefonu w tej samej zmianie. Jak agent sprawdza zmianę,
mówi sekcja „Check the phone layout” skilla `.claude/skills/loop2-play/SKILL.md` (D-396):

- układ komputera w Chromium przy obszarze strony 1280 × 720 px, w sesji bez dotyku — nie przy
  rozdzielczości ekranu 1280 × 720 px, bo obszar strony jest wtedy mniejszy; strony mapy, której
  karta „Wyślij na wyprawę” stoi przytrzymana w oknie, nie sprawdza test układu, tylko agent w tym
  oknie, przy karcie z kilkoma postaciami i rozwiniętym wynikiem oceny, także na mapie o krótkiej
  lewej kolumnie (reguła The screen Mapy);
- układ telefonu w Chromium przy obszarze strony szerokim na 360 px, w oknie wyższym niż szerokie,
  z obsługą dotyku; czynność robi się dotknięciem (`tap`), nie kliknięciem myszy, bo reguła, która
  czeka na dotyk, kliknięcia myszy nie widzi; do tego pomiar tego, że nic nie przewija się w bok — poza
  paskiem zakładek i pasem krainy ekranu Mapy, które przewijają się w swojej ramce, a strona zachowuje
  szerokość okna (reguła Nothing scrolls to the side in the phone layout, and no text crosses its frame) —
  że żaden napis nie przekracza swojej ramki i że żadna kontrolka nie jest mniejsza niż minimum celu dotyku;
- inny obszar strony, gdy usterkę widać przy nim, jak 1100 px, i powrót do 1280 × 720 px przez
  zamknięcie sesji i otwarcie zwykłej, bo samo `resize` zostawia dotyk sesji;
- Firefox i Edge sprawdza się ręcznie, w prawdziwej przeglądarce, w osobnej sesji (D-396), a
  Chrome na telefonie z Androidem — gdy ktoś na nim zagra; agent sprawdza układ telefonu w
  Chromium przy wielkości telefonu, więc usterka widoczna tylko na prawdziwym telefonie może
  przejść.

Zrzut, który dostaje człowiek, powstaje według sekcji „Show a screenshot to the human” tego
skilla. Test w jsdom nie sprawdza układu telefonu (reguła Two layouts and one threshold between
them), więc zielony test nie zastępuje tego sprawdzenia.

### Main button, secondary action and tab

- **Decision:** D-274 · D-275 · D-276 · D-277 · D-287 · D-311 · D-280 · D-281 · D-44 · D-39 · D-243 · D-329 · D-447 · D-499 · D-500 · D-501 · D-265 · D-396 · D-330 · D-27 · D-130 · D-288 · D-304 · D-416
- **Invariant:** none
- **Good:** „Zaloguj się” pod formularzem wypełniony `accent` z tekstem w `on-accent`; „Wybierz mapę →” w karcie nagłówka ekranu Postać w tym samym wyglądzie, 52 px wysokie z tekstem 17 px, a na karcie postaci w obozie w Siedzibie w tym samym wyglądzie w wysokości zwykłego przycisku; „Podejrzyj wyprawę” na karcie postaci w przejściu ręcznym zwykłym przyciskiem; „Kup” z tekstem i ramką w `accent`; „Wejdź jako Ala →” w karcie „Wyślij na wyprawę” przyciskiem głównym, a „Oceń na 12 ziarnach” i „Puść w pętlę” pod nim akcjami sekcji; „Restart” zwykłym przyciskiem; „Wróć do logowania” pod formularzem „Nie pamiętam hasła” zrobione wspólną akcją poboczną, a „Wyloguj” w menu „Konto” — zwykłym wspólnym przyciskiem; „Odbierz” przy wierszu raportu w Siedzibie przyciskiem w `positive`; „← Ala” na początku nagłówka ekranu przejścia jako odnośnik do `#/postac/1` w `text-strong`, bez podkreślenia, pod kursorem na `highlight`.
- **Bad:** „Usuń regułę” narysowane jako podkreślony tekst albo formularz z dwoma przyciskami głównymi; „Kup” wypełniony `accent`; „Oceń na 12 ziarnach” albo „Puść w pętlę” w głównym wyglądzie; „Wejdź” przy każdej postaci karty; „Pauza” wysoka na 52 px; mały przycisk na ekranie Siedziby; „Wybierz mapę →” na karcie postaci w Siedzibie zwykłym przyciskiem albo akcją sekcji, a „Podejrzyj wyprawę” w wyglądzie przycisku głównego; „← Ala” w nagłówku ekranu przejścia jako przycisk albo w ramce wspólnego przycisku.

Przycisk ma trzy poziomy (D-274). Główny jest wypełniony `accent`, z tekstem
w `on-accent`. Akcja sekcji ma tekst i ramkę w `accent`, bez wypełnienia. Każde
inne działanie to zwykły przycisk albo inny rodzaj, który daje mu D-44. Wyłączony
przycisk główny i wyłączona akcja sekcji tracą akcent. Główny wygląd, akcja
sekcji, akcja poboczna, zakładka, zwijak, przycisk w `positive` i przycisk
przerywany to wyglądy wspólnego przycisku, każdy na swoim miejscu, które podaje
ta reguła; ich stany podaje reguła States of shared controls.

Kto bierze który poziom:

- Przyciskiem głównym jest przycisk, który wysyła formularz, jeden na formularz
  (karta logowania, „Nie pamiętam hasła”, „Ustaw nowe hasło”, formularze ekranów
  gry), „Pauza” albo „Wznów” w nagłówku ekranu przejścia, „Zapisz w programie”
  niezapisanych zmian kopii, „Gotowe” edycji reguły i grupy (D-288), „Wybierz mapę →” w karcie nagłówka ekranu Postać
  i na karcie każdej postaci w obozie w Siedzibie, które jest odnośnikiem do
  katalogu map (D-447, D-330), „Wejdź jako {imię} →” w karcie „Wyślij na wyprawę”
  strony mapy, jedno na kartę, i, w układzie telefonu, „Wejdź →” w pasku przypiętym do
  dołu ekranu, które robi to samo (D-274, D-329). Siedziba ma więc tyle przycisków głównych, ile
  postaci stoi w obozie (D-274). Wygląd przycisku wysyłającego bierze się z samego
  wysyłania formularza (`<ReactButton submit>`), więc ekran nie daje mu rodzaju
  ani klasy; pozostałym przyciskom daje go rodzaj `main` wspólnego przycisku
  (`<ReactButton kind="main">`, klasa `main`). Tak jest z przyciskami, które
  wysyłają formularz ekranu gry, bo żaden z nich nie stoi w elemencie `form`:
  „Załóż” otwartego kafelka „+ nowa postać” Siedziby (formularzem są pole imienia,
  „Załóż” z Enterem i „Anuluj”) i „Zapisz” każdego pola nazwy programu: tego,
  które otwiera „Zmień nazwę” na liście programów, i tego, które otwierają
  „Zmień nazwę” i „Zapisz jako nowy program” panelu programu (w panelu jako
  mały przycisk główny). „Zapisz”
  pytania „Zapisać, odrzucić, wrócić?” zostaje zwykłym przyciskiem: to pytanie,
  nie formularz. „Wejdź jako {imię} →” i „Wejdź →” karty i paska są przyciskami
  głównymi, choć żaden nie wysyła formularza: wysyłają gracza dalej (D-274). Gdy
  ręczne przejście czeka albo się skończyło i gdy karta nie ma wyboru, stoją
  nieaktywne i tracą główny wygląd (D-287, D-329).
- Akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ grupa” (D-304) oraz „Oceń na 12
  ziarnach” (D-329) i „Puść w pętlę”, także jako „Puść mimo to” po pierwszym
  kliknięciu (D-243), w karcie „Wyślij na wyprawę”; obie stoją pod „Wejdź jako
  {imię} →”, nie w głównym wyglądzie.
- „Restart” i każde inne działanie zostaje przy przycisku, który daje mu D-44.
- Jeden przycisk główny jest większy: ten, który stoi sam w karcie służącej temu,
  by wysłać gracza dalej — karta nagłówka ekranu Postać z „Wybierz mapę →” i karta
  „Wyślij na wyprawę” strony mapy — ma 52 px wysokości i tekst 17 px, w obu
  układach. Żaden inny przycisk główny nie dostaje większego rozmiaru: ani „Wybierz
  mapę →” na karcie postaci w Siedzibie, ani „Wejdź →” w pasku przypiętym do dołu
  ekranu, ani „Pauza” albo „Wznów”, ani przycisk edycji reguły, kroku albo okna
  samouczka czy formularza.
- Przycisk w `positive` (`kind: "positive"`) to zwykły przycisk z tekstem
  w `positive`; jest nim tylko „Odbierz” przy wierszu raportu z nieobecności
  w Siedzibie, który wypłaca czekającą wprawę (D-44, D-39, D-246).
- Przycisk przerywany (`kind: "dashed"`) to zamknięte „+ nowa postać”, które po
  kartach postaci kończy zakładkę „Drużyna” Siedziby i otwiera w swoim miejscu pole
  imienia (D-44; reguła The screen Siedziba).
- Akcją poboczną (`kind: "secondary"`) jest działanie, które otwiera albo
  opuszcza stan formularza i stoi pod tym formularzem — dziś „Nie pamiętam
  hasła”, „Wróć do logowania” i „Anuluj” karty logowania oraz „Anuluj” pod polem
  otwartego kafelka „+ nowa postać”. Drugim rodzajem akcji pobocznej jest odnośnik
  „Autorzy grafiki”, który stoi sam jako ostatnia rzecz Siedziby, pod treścią
  zakładki, i otwiera okno nad ekranem z treścią sekcji autorów grafiki, w tekście
  w rozmiarze drobnym (D-275, D-27; reguła The screen Siedziba).
  Akcja poboczna zostaje przyciskiem, bo zmienia stan ekranu i nie ma adresu,
  nigdy odnośnikiem.

Wysokości w układzie komputera — każda wspólna kontrolka ma wysokość i odstępy,
które rysuje makieta miejsca, w którym stoi:

- zwykły przycisk i pole mają 40 px, także „Gotowe” edycji reguły, „Pauza”
  i „Restart”; boczny odstęp tekstu przycisku jest większy na ekranach Siedziba,
  Postać i Mapy niż na ekranie przejścia, w jego kolumnie programu i w Wiedzy;
- mały przycisk ma 32 px, tekst 13 px i mniejszy odstęp i stoi tylko w kolumnie
  programu ekranu przejścia i w edytorze programu na ekranie Programy, z edycją
  reguły i grupy, także jako przycisk główny i akcja sekcji tam;
- przycisk z samym znakiem to kwadrat 32 × 32 px;
- zakładki mają 52 px na ekranach Siedziba, Mapy, Postać i Wiedza i 46 px na ekranie
  przejścia, przycisk przełącznika złączonych przycisków 36 px z tekstem 13 px, przełącznik ustawienia 32 px,
  a odnośnik „← Siedziba” 36 px;
- zakładka ma szerokość swojej nazwy i boczny odstęp, który rysuje makieta jej
  ekranu: 28 px na Siedzibie, 20 px na ekranie Postać i 16 px na ekranie
  przejścia, a na karcie logowania, której makiety nie rysują, tyle co na ekranie
  przejścia; odstęp inny niż 16 px ekran daje swojemu paskowi zakładek
  własnością `--tab-padding-inline` ze znakiem tokenu w swoim arkuszu (reguła
  Every value with its source), nie wspólny arkusz;
- lista wyboru ma 36 px w kolumnie programu, a wyszukiwarka i lista „Program”
  strony mapy 40 px;
- filtry kroniki to zaokrąglone pigułki z tekstem 12 px; wiersz warunku, komórka wyboru i pole liczby biorą wysokość od
  swojej treści i odstępów; wiersze programu rosną o kontrolki, które w nich stoją;
- zwijak ma 32 px;
- miejsce, którego makiety nie rysują, bierze rozmiary miejsca, do którego należy:
  edytor programu na ekranie Programy z sekcją „Plan wyprawy” — jak kolumna
  programu (mały przycisk, lista wyboru 36 px), a karta logowania, lista kont
  i ekrany oczekiwania — jak ekrany Siedziba, Postać, Mapy i Wiedza (pola 40 px,
  zakładki karty logowania 52 px);
- przycisk ze znakiem, którego makiety nie rysują, bierze rozmiar narysowanego
  przycisku ze znakiem z tego samego rodzaju miejsca: w kolumnie programu,
  w edytorze na ekranie Programy, także „↑” i „↓” „Planu wyprawy” — kwadrat 32 × 32 px; w blokach nad ekranem — „✕” okna
  końca przejścia — wysokość zwykłego przycisku, bez ramki
  i bez bocznego odstępu, a szerokość co najmniej równa tej wysokości (40 × 40 px
  w układzie komputera, 48 × 48 px w układzie telefonu), jak „✕” okienka szczegółów
  przedmiotu w makiecie Siedziby; strona wszystkich stanów pokazuje go w tym rozmiarze.

W układzie telefonu każda kontrolka ma 48 px wysokości, także ta, którą makiety
rysują niżej: mały przycisk, kwadrat ze znakiem (48 × 48 px), przełącznik
ustawienia, przyciski przełącznika złączonych przycisków, każdy 48 × 48 px, zakładki ekranu przejścia, lista wyboru w kolumnie
programu, filtry kroniki, które z pigułek stają się przyciskami, oraz wiersz warunku i komórka wyboru bez opisu. Mały
przycisk ma tam wysokość zwykłego i różni się od niego tekstem i odstępami.
Dwa rozmiary są inne: zwijak ma 40 px, a cel dotyku trzyma wierszem albo
własnym polem (reguła Everything is done by touch), a przycisk główny w karcie,
która wysyła gracza dalej, ma swoje 52 px. Rozmiar miejsca dają klasy i warianty
wspólnych kontrolek w `src/browser/styles.css` (D-265), nie reguły arkusza
ekranu. Zakładki jednego paska nie zostają przy szerokości swoich nazw, tylko
dzielą szerokość paska na równe części, bez odstępu między nimi, jak makiety
rysują dwie zakładki na połówki; żadna nie jest węższa niż jej własny tekst, więc pasek, którego
zakładki się nie mieszczą, nadal się przewija. Ich boczny odstęp jest wtedy
odstępem z makiety ekranu: 2 px na Siedzibie i ekranie przejścia, 4 px na ekranie
Postać, a na karcie logowania taki jak w układzie komputera, 16 px.

Zakładka, pasek menu i odnośnik w nagłówku:

- Zakładka (`kind: "tab"`) to przycisk wybrany w grupie narysowany bez ramki —
  dziś przełącznik „Zaloguj się” i „Załóż konto” karty logowania (D-276),
  „Drużyna” i „Skrzynka” Siedziby, „Wyposażenie” i „Umiejętności” ekranu
  Postać oraz „Krainy”, „Co daje” i „Postęp” ekranu Mapy (D-276) oraz dwa przyciski
  „Kronika” i „Teren” nad treścią obszaru pod
  światem na ekranie przejścia, a w układzie telefonu „Program”, „Kronika” i „Plecak”
  nad treścią (D-311, D-276); edycja reguły stoi w zakładce „Program” i ich nie zastępuje (D-311, D-288). „Zakładka” znaczy
  w wytycznych wygląd: element, atrybut `aria-pressed` i klawiatura zostają jak
  przy przycisku wybranym w grupie — Tab przechodzi przez każdą, Enter albo
  Spacja przełącza — bez strzałek i bez ról zakładek (`role="tab"`). Grupa
  zaznacza wybraną zakładkę jak wybrany przycisk (`selected` przycisku
  `ReactButton`), a zakładki stoją w pasku zakładek, który zostaje u góry okna,
  gdy treść się przewija, a gdy się nie mieści, przewija się w bok. Zakładka może
  nieść pod nazwą licznik albo opis, a obok nazwy kropkę w `discovery` ze słowami „Coś nowego”
  dla czytnika, gdy coś nowego w niej czeka (D-416, D-499). Tempo (D-130) nie jest zakładkami: stoi
  w przełączniku złączonych przycisków (D-501, D-276).
- Pasek menu znaczy pozycję, na której jest gracz, tak jak wybraną zakładkę:
  tekst w `text-strong` i ta sama linia w `accent` u dołu (D-277) — nigdy
  zielenią, tłem ani ramką. Wygląd pozycji paska, menu „Konto” i pozycji listy
  programów podaje reguła Menu bar, the menu „Konto” and the list of programs.
- „← {imię postaci}” na początku nagłówka ekranu przejścia (D-280, D-311) jest
  odnośnikiem do ekranu Postać tej postaci, nie przyciskiem: ma adres (D-281),
  jak pozycja paska menu, a przyciskami nagłówka zostają „Pauza”, przełącznik tempa,
  „Restart” i „Zakończ”, te dwa w układzie telefonu w menu „⋯” (D-501). Stoi w miejscu samego imienia i wygląda jak imię:
  w nagłówku drugiego stopnia, w `text-strong` (rola nazwy, D-40), w rozmiarze
  `--font-size-heading` i wadze `--font-weight-emphasis`, bez podkreślenia i bez
  ramki, strzałka w tym samym kolorze co imię; pod kursorem tło `highlight`,
  a rola tekstu zostaje; fokus rysuje reguła Visible focus bez dodatku (D-47).
  Imię wpisał gracz, więc łamie się w nagłówku (reguła A name typed by the player
  breaks in its row). W układzie telefonu odnośnik stoi sam jako kontrolka, więc
  trzyma cel dotyku `--touch-target-min` w bloku `@media (width < 1280px)` arkusza
  ekranu przejścia, z tekstem pośrodku wysokości celu, a na urządzeniu, które nie
  najeżdża, nie dostaje tła pod kursorem (D-396).

### A line at a text takes the colour of that text

- **Decision:** D-279 · D-39 · D-40 · D-274 · D-499 · D-149 · D-510 · D-331 · D-288
- **Invariant:** none
- **Good:** Ramka akcji sekcji w `currentColor` obok jej tekstu w `accent`; belka zdania po prośbie o odnośnik w kolorze tego zdania.
- **Bad:** Belka zdania po prośbie o odnośnik w `text-secondary` obok zdania w `text` albo ramka akcji sekcji w `control-border` obok tekstu w `accent`; linia wybranej zakładki w `selected`.

Ramka albo belka, którą ekran rysuje przy tekście, żeby go wyróżnić — ramka
akcji sekcji (D-274), ramka przycisku niszczącego, ramka wciśniętego przycisku
głównego, belka zdania po prośbie o odnośnik, ramka pola z błędem w kolorze jego
komunikatu, linia upuszczenia reguły przy napisie „tu wyląduje” w kolorze tego
napisu — bierze kolor tego tekstu: w stylach `currentColor` albo tę samą rolę co
tekst. Jest częścią tekstu, więc nie dostaje własnej roli i nie zmienia
znaczenia roli tego tekstu (D-39, D-40). Linia, która znaczy wybrane, nie jest
taką linią. Przy wartości wybranej w ustawieniu stoi w `selected`: ramka
przycisku wybranego w grupie, wybranej komórki wyboru i wybranego kafelka, a
w edycji reguły i grupy także linia po lewej wyboru otwartego wiersza warunku i czynności (D-288). Tam,
gdzie jest gracz, i przy tym, co stoi otwarte, stoi w `accent`: linia wybranej
zakładki i bieżącej pozycji paska menu oraz belka wybranej pozycji listy
programów (D-40, D-279). Pasek stanu reguły programu i grupy
reguł nie jest taką ramką ani belką: mówi o stanie reguły
i nie bierze koloru tekstu obok (D-510). Nie są nią ramki edycji, warunku
i nawiasu, z przerywaną krawędzią nawiasu w `bracket-border`: nie wyróżniają
tekstu (D-288, D-40). Nie są nią też belka
po lewej nagłówka sekcji ani ramka bloku, który leży nad ekranem, jak ramka
kroku i okna samouczka: obejmuje blok, a nie tekst w nim, i stoi w `accent`
(D-499, D-40). Nie są nią też, na ekranie Mapy, ramka kółka mapy — w `positive`
przy rozwiązanej, w `accent` przy tej, która czeka, w `divider` przy kłódce — i ramka
karty „Wyślij na wyprawę” w `accent`: każda obejmuje kółko albo kartę, nie tekst obok
(D-499, D-331, D-149). Przegląd zmiany czyta kolor każdej takiej ramki i belki wobec
tekstu, przy którym stoi.

### Bars of the game

- **Decision:** D-513
- **Invariant:** none
- **Good:** Paski kart wiersza ciała w `calc(var(--bar-width) * 3)` z promieniem połowy tej grubości.
- **Bad:** Pasek „Na co poszedł czas” wysoki na `--space-s`; pasek najdłuższej passy w klasie innej niż pasek wymagania w nagłówku.

Grubość paska gry to `calc(var(--bar-width) * n)`: n = 1.5 dla paska wymagania w nagłówku ekranu przejścia i paska najdłuższej passy w oknie końca, w tej samej klasie; 2 dla paska „Teraz”; 3 dla paska nad głową maga, pasków kart wiersza ciała i paska wprawy drzewa na ekranie Postać; 4 dla paska „Na co poszedł czas”. Końce, poza paskiem czasu, zaokrągla promień połowy grubości; u paska wprawy drzewa jest to token `--radius-tree-bar`, 3 px, który zmiany `--bar-width` nie rusza. Powód: jeden token trzyma stosunki pasków (D-513).

### A name typed by the player breaks in its row

- **Decision:** none
- **Invariant:** none
- **Good:** Imię postaci z samych liter, dłuższe od karty postaci w Siedzibie, łamie się w tej karcie i nie wychodzi poza nią; tak samo imię jako nagłówek karty nagłówka ekranu Postać, nazwa programu na liście Programy i adres konta w menu „Konto”.
- **Bad:** Długie imię bez spacji wypycha wiersz poza obszar ekranu albo jest ucięte, albo przewijane tylko dlatego, że nie ma w nim spacji.

Tekst, który wpisał gracz, taki jak imię postaci, nazwa albo adres konta, może
nie mieć spacji, więc wiersz, który go pokazuje, łamie go w swoim obrębie, a nie
przepuszcza poza siebie, nie ucina i nie przewija. Reguła dotyczy każdego
wiersza z takim tekstem, także nowego. Powód: wpis bez spacji nie łamie się sam.

Dotyczy to także zdania, które taką nazwę albo taki adres wymienia. Wyjątek:
lista wyboru (`select`) nie łamie nazwy, tylko ją ucina, bo natywne pole wyboru
nie łamie tekstu. Lista nie jest szersza od wiersza, w którym stoi, a wiersz
z listą nie jest szerszy od swojej kolumny: w kolumnie flex, która nie
rozciąga swoich elementów, wiersz dostaje `max-width: 100%`. Nazwa wybranej
pozycji, dłuższa od listy, kończy się wielokropkiem, a pełna nazwa stoi
w rozwiniętych opcjach.

### Focus does not fall to the page

- **Decision:** none
- **Invariant:** none
- **Good:** Po „Zatrzymaj” przy postaci w pętli fokus zostaje w karcie tej postaci, na jej odnośniku, a w karcie nagłówka ekranu Postać przechodzi na „Wybierz mapę →”, które staje w miejscu „Zatrzymaj”; po „Usuń regułę” fokus dostaje wiersz, który stoi na miejscu usuniętej reguły, a bez niego wiersz przed nią albo nagłówek grupy.
- **Bad:** Element z fokusem znika, a fokus ląduje na stronie, więc gracz z klawiaturą zaczyna ekran od góry.

Gdy element, który trzyma fokus, znika z ekranu — zamknięta karta, zamknięty
panel, wiersz albo przycisk, który po kliknięciu znika — ekran oddaje fokus
elementowi, który stoi w jego miejscu albo najbliżej niego, nigdy stronie. Powód:
fokus na stronie każe graczowi klawiatury przechodzić ekran od początku.

Kontener ekranu, na który strona przenosi fokus, dostaje go z `focusVisible: false`,
chyba że element, który trzymał fokus dotąd, pokazuje własną obwódkę (`:focus-visible`),
czyli klawiatura przeniosła fokus: wtedy zostaje reguła przeglądarki. Wyjątek: po „Spróbuj
ponownie” w panelu właściciela kontener dostaje go z `focusVisible: false` zawsze (reguła Visible
focus). Dzięki temu ekran
otwarty przez adres po przeładowaniu albo po kliknięciu nie ma obwódki wokół całej
powierzchni, a reguła Visible focus zostaje jedyną regułą obwódki (D-47).

### The menu bar stays in sight when the screen of a map run opens

- **Decision:** none
- **Invariant:** none
- **Good:** Po „Wejdź jako {imię} →” albo „Wejdź →” na stronie mapy i po „Wróć do przejścia” na pasku menu ekran przejścia otwiera się z paskiem menu w polu widzenia, a fokus klawiatury stoi na tym ekranie.
- **Bad:** Fokus przeniesiony na ekran przejścia przewija stronę, tak że pasek menu wychodzi nad górną krawędź okna.

Gdy otwiera się ekran przejścia, pasek menu stoi w polu widzenia: przeniesienie
fokusu klawiatury na ten ekran nie przewija strony. Powód: pasek menu jest drogą do innych ekranów.

### Menu bar, the menu „Konto” and the list of programs

- **Decision:** D-280 · D-330 · D-329 · D-281 · D-277 · D-276 · D-275 · D-285 · D-157 · D-97 · D-208 · D-262 · D-44 · D-40 · D-39 · D-43 · D-47 · D-410 · D-411 · D-396 · D-482 · D-42 · D-279 · D-499
- **Invariant:** none
- **Good:** Pozycja „Programy” na ekranie Programy w `text-strong` z linią w `accent` u dołu, a „Wyloguj” w menu „Konto”, które po odpowiedzi serwera stoi otwarte ze zdaniem wyniku; po kliknięciu „Pokaż podpowiedzi od nowa” menu stoi otwarte, a pod tą pozycją, nad „Wyloguj”, stoi „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” w `text-secondary`.
- **Bad:** Pozycja paska z ikoną, zaznaczona zielenią albo tłem; rozwinięte menu „Konto” z cieniem albo w ramce `divider`; „Wróć do przejścia” zaznaczone na ekranie przejścia; menu „Konto” zamykające się samo po odpowiedzi serwera albo po kliknięciu „Pokaż podpowiedzi od nowa”; „Pokaż podpowiedzi od nowa” pod „Wyloguj” albo wyłączone po kliknięciu.

Pasek menu stoi u góry każdego ekranu zalogowanego gracza. Treść pod nim ma
najwyżej 1344 px szerokości, a tam, gdzie okno pomniejszone o boczny odstęp strony jest węższe,
tyle, w układzie komputera i w układzie telefonu (D-280, D-396);
szerokość z maksimum jest wymiarem układu, nie wartością wpisaną zamiast tokenu
(D-43).

Pasek:

- po lewej stoi nazwa gry w `text-strong` (rola nazwy, D-40); na ekranach
  oczekiwania (D-262) stoi sama, bez pozycji i bez menu „Konto” (D-280);
- w układzie telefonu nazwa, pozycje i „Konto” stoją w jednej linii, gdy się w niej mieszczą;
  gdy się nie mieszczą, nazwa i „Konto” stoją w pierwszej linii, „Konto” przy prawej krawędzi,
  a pozycje pod nimi, tak że „Konto” przy 360 px nie stoi w osobnej linii (D-396);
- pozycje to „Siedziba”, „Mapy”, „Programy”, „Wiedza” i, poza ekranem przejścia, „Wróć do
  przejścia · {mapa} · minuta {m}”, bez ikon (D-280); każda jest odnośnikiem do
  ekranu (D-281), nie przyciskiem — przeciwnie niż akcja poboczna, która adresu
  nie ma (D-275); „Mapy” i przycisk główny „Wybierz mapę →” na karcie postaci
  w obozie w Siedzibie, który nie wybiera mapy ani postaci, to dwie drogi pierwszego
  z trzech kliknięć do pierwszego przejścia; po nim idą kółko mapy na ekranie Mapy
  i „Wejdź jako {imię} →” w karcie „Wyślij na wyprawę” strony tej mapy, która wybiera
  pierwszą postać, którą da się wybrać (D-330, D-280, D-329);
- pozycja jest narysowana jak zakładka (D-276, D-277), bez ramki: pozycja
  miejsca, w którym jest gracz, ma tekst w `text-strong` i linię u dołu
  w `accent` o grubości `--bar-width`, każda inna — tekst w `text-secondary`;
  pod kursorem tło `highlight`, a rola tekstu zostaje; fokus rysuje reguła
  Visible focus bez dodatku (D-47);
- na ekranie Postać pasek znaczy Siedzibę, na ekranie Mapy pod każdym jego
  adresem znaczy Mapy, na ekranie Wiedza znaczy Wiedzę jak każdą inną pozycję (D-277), a na
  ekranie przejścia nie znaczy żadnej pozycji (D-280);
- pozycje paska są te same dla gracza i dla konta z rolą właściciela (D-280,
  D-410); ekran listy kont (D-411) nie jest pozycją paska i na nim żadna
  pozycja nie jest zaznaczona (D-281);
- pasek nie ma pozycji nieaktywnych (D-280), więc stan disabled nie dotyczy
  pozycji; error, empty i loading też nie, bo pozycja nie ma wpisu, listy
  i nie czeka na serwer;
- ostrzeżenie o nieudanym zapisie stanu gry, także przed wylogowaniem, stoi
  w wierszu pod paskiem, nie w menu „Konto” (D-97, D-208).

Menu „Konto”:

- „Konto” jest wspólnym zwykłym przyciskiem (D-44): ani głównym wyglądem, ani
  akcją poboczną, ani zakładką; jego stany podaje reguła States of shared
  controls;
- otwarte menu stoi pod „Konto” jako blok na tle `panel` z tekstem w `text`,
  w ramce w `accent` (D-40) o promieniu 8 px i bez cienia: kliknięcie poza menu
  zamyka je i działa tam, gdzie padło, więc tekst pod menu zostaje pod ręką,
  a cień przyciemniłby go poniżej progu D-42; od ekranu odróżnia je bursztynowa
  ramka. Menu trzyma adres konta, „Pokaż podpowiedzi od nowa” oraz „Wyloguj”; dla
  niepotwierdzonego adresu także „Adres e-mail niepotwierdzony.” w `text-secondary`
  ze wspólnym przyciskiem „Wyślij ponownie”, obie rzeczy znikają po potwierdzeniu
  adresu (D-157);
- „Pokaż podpowiedzi od nowa” jest u każdego konta wspólnym zwykłym przyciskiem,
  jak „Wyloguj” (D-44); stoi po „Wyślij ponownie”, gdy ten stoi, i tuż nad
  „Wyloguj”, które zostaje ostatnie, i przywraca wszystkie podpowiedzi samouczka
  (D-280, D-482). Po kliknięciu menu zostaje otwarte, a pod tą pozycją staje
  „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” w `text-secondary`, aż gracz menu
  zamknie; pozycja nigdy nie jest wyłączona (D-285);
- u konta z rolą właściciela (D-410) stoi w menu, po adresie i przed
  przyciskami, odnośnik „Panel właściciela” prowadzący do `#/konta` (D-281):
  zwykły odnośnik menu, nie pozycja paska; tekst w `text`, pod kursorem tło
  `highlight`, jak odnośnik na liście programów, a fokus rysuje reguła Visible
  focus. Gracz tego odnośnika nie ma;
- zdanie o wyniku wysyłania stoi w tym miejscu, w kolorach z D-157 (w
  `text-secondary` po wysłaniu, w `warning` przy odmowie i przy błędzie),
  w zamkniętym menu bez znaku na pasku (D-157);
- „Wyloguj” i „Wyślij ponownie” czekają na serwer jak każdy wspólny przycisk
  (reguła States of shared controls);
- menu otwiera się kliknięciem „Konto” i klawiaturą — Enter na „Konto” — a
  zamyka klawiszem Escape, kliknięciem obok i drugim kliknięciem „Konto”;
  po Escape i po drugim kliknięciu „Konto” fokus wraca na „Konto”, po kliknięciu
  obok zostaje tam, gdzie gracz kliknął, a gdy to miejsce fokusu nie przyjmuje,
  wraca na „Konto”, nie zostaje na zamkniętym, ukrytym elemencie menu; menu
  zostaje otwarte, gdy „Wyloguj” albo „Wyślij ponownie” czeka na serwer,
  i po odpowiedzi stoi otwarte, aż gracz je zamknie, a po kliknięciu „Pokaż
  podpowiedzi od nowa” też się nie zamyka (D-285).

Lista programów na ekranie Programy: pozycja jest odnośnikiem do programu
(D-281); wybrana ma tekst w `text-strong` i belkę w `accent` o grubości
`--bar-width` po lewej, każda inna — tekst w `text`; pod kursorem tło
`highlight` (D-40, D-279, D-499). Przegląd zmiany czyta pozycje paska, menu i listy
wobec tej reguły i wobec strony wszystkich stanów.

### A block over the screen closes where the click lands

- **Decision:** D-503 · D-217 · D-27 · D-285 · D-499 · D-40 · D-396 · D-416
- **Invariant:** none
- **Good:** Objaśnienie plakietki wskrzeszeń stoi otwarte, a gracz klika kafel skrzynki: objaśnienie się zamyka, a kafel od razu pokazuje swoje szczegóły; po „✕” albo Escape fokus stoi na plakietce, która je otworzyła.
- **Bad:** Kliknięcie poza otwartym blokiem, które tylko go zamyka, tak że gracz klika drugi raz; fokus po zamknięciu bloku na stronie.

Blok, który leży nad ekranem bez warstwy pod sobą — menu „Konto” (reguła Menu bar, the menu „Konto” and the list of programs), objaśnienie plakietki wskrzeszeń w obu układach, okienko szczegółów przedmiotu i okno „Autorzy grafiki” w układzie komputera — zamyka kliknięcie albo dotknięcie poza nim, a to kliknięcie albo dotknięcie działa tam, gdzie trafiło: kliknięcie innego kafla od razu pokazuje jego szczegóły, kliknięcie zakładki ją przełącza, kliknięcie karty postaci otwiera ekran Postać. Powód: gracz nie powtarza kliknięcia, żeby zrobić to, w co trafił.

Zamknięty drugim kliknięciem tego, co go otworzyło, klawiszem Escape albo „✕”, blok oddaje fokus temu, co go otworzyło; zamknięty kliknięciem poza nim zostawia fokus tam, gdzie padło kliknięcie, a temu, co go otworzyło, gdy to miejsce fokusu nie przyjmuje (reguła Focus does not fall to the page).

„✕” bloku nad ekranem nie leży na tekście, który się pod nim przewija: to, co dzieli z nim wiersz, stoi w miejscu razem z nim, a przewija się tylko to, co niżej. Powód: zasłoniętego końca wiersza, jak adresu licencji w „Autorzy grafiki”, nie da się przeczytać ani dotknąć.

Arkusz od dołu w układzie telefonu — szczegóły przedmiotu, „Autorzy grafiki” i karta rzeczy Wiedzy — ma pod sobą niewidoczną warstwę na cały widoczny ekran, także pasek menu, która bierze dotknięcie poza arkuszem, też drugie dotknięcie otwartego kafla, i tylko go zamyka. Powód: arkusz nie przyciemnia ekranu, a menu „Konto” (D-285) ma inną zasadę. Wysuwa się tylko w `@media (prefers-reduced-motion: no-preference)`, inaczej staje od razu; ma najwyżej 80 % wysokości okna, treść przewija się w nim, a uchwyt i „✕” stoją na miejscu. Powód: ruchu nie chce ten, kto go ograniczył, a wyższy arkusz chowałby „✕”. Zamyka się też przy przewinięciu strony i przy zmianie układu na szerokości 1280 px. Po „✕”, Escape albo dotknięciu warstwy fokus wraca na kafel, który go otworzył (reguła Focus does not fall to the page).

### Section headings, group headings and cards

- **Decision:** D-499 · D-40 · D-43 · D-180 · D-27 · D-500 · D-276 · D-287 · D-325 · D-327 · D-329 · D-331 · D-311 · D-288 · D-93
- **Invariant:** none
- **Good:** Nagłówek krainy „Las” z belką w `accent`, obok niego „2 z 5 rozwiązanych” w `text-secondary`, nad jej pasem w własnej ramce; „Cel”, „Teren” i „Co tu jest” strony mapy każdy w swojej karcie, obok siebie albo jeden pod drugim, a karta „Wyślij na wyprawę” z nagłówkiem sekcji w ramce `accent`.
- **Bad:** Nagłówek sekcji w `text-label` albo bez belki; nagłówek grupy z belką albo we własnej karcie; karta w karcie, jak „Teren” obramowany wewnątrz karty „Cel”; pas krainy w karcie, która obejmuje jeszcze jego własną ramkę; „Program” w karcie „Wyślij na wyprawę” z belką jak nagłówek sekcji; belka w `accent` przy tytule ekranu albo przy „Autorzy grafiki”; „Plecak {pieces}/{cap}” z belką jak nagłówek sekcji.

Ekran dzieli się na sekcje, a sekcja bywa podzielona na grupy. Nagłówek
sekcji, nagłówek grupy, nazwa części i tytuł wyglądają inaczej:

- Nagłówek sekcji stoi w rozmiarze nagłówka sekcji, 18 px, w `text-strong`,
  z belką w `accent` po lewej o szerokości 4 px (D-499). Nagłówkami sekcji są
  nagłówki krain w zakładkach „Krainy” i „Postęp” ekranu Mapy (D-325),
  „Cel”, „Teren”, „Co tu jest” i „Odbiera” strony mapy, każdy w swojej karcie,
  i „Wyślij na wyprawę” karty tej strony (D-327, D-329),
  nazwy sekcji okna końca
  przejścia i „Plan wyprawy” (D-180). Wiersz sekcji „Plan wyprawy” ma na początku zwijak
  (D-500), a za nim belkę i nagłówek. Licznik obok nagłówka sekcji, jak
  „2 z 5 rozwiązanych” przy krainie, stoi w `text-secondary`. Sekcja, która stoi w zakładce
  — „Drużyna” i „Skrzynka” Siedziby, „Wyposażenie” i „Umiejętności” ekranu Postać
  — nagłówka sekcji nie ma: jej nagłówkiem jest nazwa zakładki (D-276, D-287).
- Nagłówek grupy wewnątrz sekcji stoi w `text-strong` w rozmiarze treści
  (`--font-size-body`), bez belki i bez karty, a jego licznik, jak „· 18”,
  w `text-secondary`. Nagłówkami grup są „od poziomu {n}” przy gałęzi ekranu Wiedza, grupy zasobów w „Co daje”
  na ekranie Mapy (D-325), „od poziomu {n}” nad
  rzędem gałęzi na ekranie Postać oraz „Zabierz” i „Wynieś” planu wyprawy; tak samo wygląda napis
  „Koniec przejścia” nad tytułem okna końca przejścia. „sprawdzany od góry — …” nad
  listą reguł jest dopiskiem, a „Kiedy” i „Co robi” edycji reguły — małymi nagłówkami
  w `accent` (D-288), nie nagłówkami sekcji ani grup.
- Nazwa części świata na ekranie przejścia — „Plecak {pieces}/{cap}”, „Wyposażenie”
  i „Rysunek mapy” — to trzeci rodzaj napisu nad częścią ekranu: nad swoją częścią,
  13 px w `text-label`, bez belki; nie jest nagłówkiem sekcji ani grupy (D-40, D-311).
- Tytuł ekranu („Siedziba”, „Wiedza”, „Mapy”, „Panel właściciela”, imię na ekranie
  Postać), nazwa mapy na górze strony mapy, nazwa programu w edytorze, nagłówek
  formularza karty logowania i tytuł okna końca przejścia to tytuły, nie
  nagłówki sekcji: stoją w rozmiarze tytułu ekranu, 24 px, bez belki.
- „Autorzy grafiki” na karcie logowania to nie nagłówek, tylko podpis wiersza
  zwijaka w `text-secondary`, 13 px, bez belki i bez karty, a na Siedzibie
  odnośnik pod zakładkami, nie nagłówek sekcji (reguła States of shared controls,
  zwijak).

Każda sekcja stoi jako karta: blok na tle `panel` z cienką ramką w `divider`
i rogiem zaokrąglonym o promieniu 4 px, z nagłówkiem sekcji u góry, rysowany wspólną klasą `card`
ze `src/browser/styles.css`, nigdy kopią jej wyglądu w arkuszu ekranu. Odstęp
w karcie i odstęp między kartami zależą od miejsca i stoją w pliku tokenów.
Kartami są też sekcje ekranów, których makiety nie rysują: karty logowania,
listy kont i Programów. Części strony mapy — „Cel”, „Teren”, „Co tu jest”
i „Odbiera” — i karta „Wyślij na wyprawę” są kartami, każda sama, żadna w drugiej;
karta „Wyślij na wyprawę” ma ramkę w `accent` zamiast `divider` (D-499). Region w zakładce „Krainy” ma
nagłówek, licznik i pasek nad pasem, który ma własną cienką ramkę w `divider`,
więc nie dostaje karty. Sekcja, która leży już w bloku na `panel` —
sekcje okna końca przejścia — dostaje tylko nagłówek, bez karty w karcie. Na Siedzibie kartą jest
treść wybranej zakładki; na ekranie Postać kartą jest tylko karta nagłówka
postaci, a treść wybranej zakładki stoi wprost pod paskiem zakładek, na tle
strony, bez karty; żaden blok nie obejmuje jej razem z paskiem zakładek. Karty obramowują części ekranu i ich nie przestawiają. Przegląd zmiany
ekranu czyta jego nagłówki i bloki wobec tej reguły.

### A picture of a character and the dot before its line name no one

- **Decision:** D-446 · D-447 · D-445 · D-280
- **Invariant:** none
- **Good:** Obrazek postaci na jej karcie w Siedzibie i w karcie nagłówka ekranu Postać oraz kropka „●” przed linią tego, co postać robi są ukryte przed czytnikiem ekranu, a kartę nazywa imię.
- **Bad:** Obrazek postaci z tekstem alternatywnym, który czytnik ekranu czyta przed imieniem; kropka „●” czytana przed wierszem tego, co postać robi.

Obrazek postaci na jej karcie w Siedzibie i w karcie nagłówka ekranu Postać, ten sam wspólny `src/browser/view/character-portrait.tsx`, i kropka „●” przed linią tego, co postać robi są ukryte przed czytnikiem ekranu. Powód: kartę nazywa imię (D-280), a stan nazywa sam wiersz (D-447).

### A screen is entered by a change of its address

- **Decision:** D-281 · D-502 · D-325 · D-331
- **Invariant:** none
- **Good:** Siedziba otwarta z ekranu Mapy, wstecz w przeglądarce albo po przeładowaniu strony otwiera „Drużynę”; zmiana adresu z `#/postac/1` na `#/postac/2` buduje ekran Postać od nowa; „← Mapy” ze strony mapy wraca do katalogu tam, gdzie gracz go zostawił, i nie jest wejściem na ekran Mapy.
- **Bad:** Kliknięcie pozycji „Siedziba” paska menu na samej Siedzibie, które zamyka szczegóły albo wraca do „Drużyny”; zmiana zakładki albo przerysowanie ekranu, które przywracają jego stan początkowy; wejście na ekran Mapy z innego ekranu, które zostawia pole szukania z poprzedniej wizyty.

Wejściem na ekran jest zmiana adresu na jego adres z adresu spoza ekranu — z innego ekranu, wstecz albo naprzód w przeglądarce, przez odnośnik, przez przeładowanie strony — a na ekranie Postać także z adresu jednej postaci na adres innej. Wejściem nie jest przerysowanie ekranu, kliknięcie jego pozycji paska menu na nim samym, które adresu nie zmienia, zmiana zakładki ani przejście między dwoma adresami jednego ekranu, jak z `#/mapy` na `#/mapy/{map}` i z powrotem. Wejście przywraca stan początkowy, który podają decyzje ekranu; reszta stanu trwa, dopóki ekran stoi. Powód: ekran żyje przez całe życie strony, więc stan początkowy przywraca mu wejście, nie jego zbudowanie.

### Program editor and the editing of a rule

- **Decision:** D-288 · D-516 · D-289 · D-290 · D-291 · D-292 · D-293 · D-294 · D-295 · D-296 · D-297 · D-298 · D-299 · D-300 · D-301 · D-302 · D-303 · D-304 · D-305 · D-306 · D-308 · D-309 · D-310 · D-350 · D-363 · D-93 · D-124 · D-57 · D-171 · D-173 · D-482 · D-486 · D-491 · D-501 · D-507 · D-270 · D-279 · D-39 · D-40 · D-42 · D-43 · D-44 · D-45 · D-47 · D-274 · D-396 · D-499 · D-500 · D-510 · D-811
- **Invariant:** none
- **Good:** Wiersz reguły, która wygrywa, na `rule-winning` z paskiem w `positive`; edycja reguły w miejscu listy, w ramce `accent`, bez cienia.
- **Bad:** Tło `highlight` pod kursorem na wierszu reguły, która wygrywa; „Usuń warunek” w wierszu warunku obok jego zdania.

Pliki: lista `src/browser/view/rule-list.tsx` z wierszem i nagłówkiem `src/browser/view/rule-row.tsx` i przeciąganiem `src/browser/view/rule-drag.ts`; edycja `src/browser/view/rule-editing.tsx` z `src/browser/view/rule-panel.tsx`, warunkiem `src/browser/view/condition-field.tsx` i wyborami `src/browser/view/rule-pick.tsx`; arkusz `src/browser/program-panel.css` — wiersze, ramki warunku i nawiasu, układ telefonu. Znak wyjaśnienia i jego wyjaśnienie: `src/browser/view/rule-fault.tsx`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Wiersz reguły ma trzy stopnie jasności: warunek w `text`, „→” i numer w `text-label`, czynność w `text-strong` w wadze `--font-weight-emphasis`, za nią powód, gdy reguła nie może ruszyć, w `warning`; czas (D-293), „Wykonano {n}×” (D-93) i znak wyjaśnienia (D-305) stoją w kolumnie po prawej wiersza, w `text-label` w rozmiarze podpisu, a znak w swojej roli (poniżej). Powód: warunek jest treścią do przeczytania, nie dopiskiem (D-40), a długie zdanie łamie się obok kolumny, nie spycha jej pod siebie.
- Numer reguły i grupy stoi w kolumnie o najmniejszej szerokości `--space-xl`, a zdanie obok niej. Powód: zdanie każdej reguły i grupy zaczyna się w tym samym miejscu.
- Pasek stanu kopii przejścia stoi po lewej każdego wiersza i nagłówka, w grubości `--bar-width`, wcięty razem z wierszami, więc paski grupy i jej reguł stoją w dwóch kolumnach; wiersz pod kursorem stoi na `highlight`, o ile nie ma tła stanu. Powód: pasek grupy i pasek reguły czyta się osobno, a tło stanu mówi o regule (D-308).
- Nagłówek grupy: numer i nazwa w `text-strong` w rozmiarze `--font-size-heading` i wadze `--font-weight-emphasis`, obok liczba reguł i suma „Wykonano” w `text-label` w rozmiarze podpisu, rozdzielone „·”, a w zwiniętej grupie ze znakiem wyjaśnienia (D-305) znak przed sumą „Wykonano”, pod nimi warunek jednym zdaniem w `text`. Powód: nagłówek widać inaczej niż wiersz.
- Reguły grupy, jej „+ reguła” i „Pusta grupa — przepuszcza dalej.” (D-301) stoją wcięte o `--space-m`, w telefonie o `--space-s`; wiersze rozdziela linia `divider` o grubości `--frame-width`, a grupy taka linia z odstępem `--space-l` po ostatniej części grupy i `--space-m` nad nagłówkiem, oba należące do grupy. Powód: widać, gdzie kończy się reguła, a reguła przeciągnięta nad odstępem ląduje w grupie.
- Napis „tu wyląduje” stoi na prawym końcu swojej linii w `text-strong` na `panel`. Powód: wiersz pod napisem nie prześwituje.
- Zdanie „Zmiana zeruje passę tego przejścia.” (D-302) stoi na dole edycji kopii nad przyciskami; na mapie, która jest zamówieniem, stoi w tym miejscu zdanie „Zmiana zeruje passę i licznik zamówienia.” (D-302), a „Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.” pod warunkiem grupy, oba w `text-secondary`. Powód: oba są wyjaśnieniem (D-40).
- Słowo łącznika, „i” albo „lub”, stoi przed częścią listy w kolumnie jednej szerokości, w `text-label`, na linii pierwszego wiersza części, a przed listą głębszą niż czwarta nad nią; pierwsza część stoi bez słowa. Powód: części jednej listy zaczynają się w jednym miejscu.
- „W nawias” listy to mały zwykły przycisk, dla czytnika „Lista w nawias”, w górnej linii ramki za przełącznikiem i jego linią (D-516); „Usuń nawias” stoi na prawym końcu tej linii, a linia za wąska łamie się w dwie. Powód: kontrolki listy stoją tam, gdzie lista się zaczyna, a działania wiersza pod jego „⋯”.
- Otwarty wiersz warunku jest wybrany w swojej grupie, a to, co rozwija — wybór warunku, liczba, cel — stoi pod nim w ramce warunku, wcięte, z linią w `selected` po lewej (D-279), na tle `panel`, w obu układach, i nie cofa się ani o kolumnę słów, ani o nawias. Powód: wybór stoi pod wierszem, który zmienia, w ramce jego własnej listy.
- „+ warunek” i „+ nawias” pod każdą listą to małe zwykłe przyciski, nigdy wyłączone: pierwszy dokłada na końcu listy wiersz „Zawsze”, drugi nawias z jednym takim wierszem i łącznikiem innym niż listy, a nowy wiersz otwiera się na wyborze warunku z fokusem; zmiana za głęboka dla sprawdzenia programu niczego nie zmienia. Powód: granicy głębokości pilnuje sprawdzenie programu (D-491), nie wygląd przycisku.
- „W nawias” wiersza bierze go w nowy nawias z łącznikiem innym niż jego listy, a warunek z jednego wiersza liczy się przy tym jako lista „wszystkie”; „W nawias” listy bierze ją w nową listę z łącznikiem innym niż jej. Przesunięcie zamienia wiersz z całym sąsiednim nawiasem, do nawiasu nie wchodzi i na końcu listy jest wyłączone; nawias nie ma przesunięć. Nawias, z którego znika ostatnia część, znika z nią, lista na górze z jednym wierszem ustępuje temu wierszowi, a „Usuń warunek” jedynego wiersza jest wyłączone. Żadna zmiana nie pyta (D-303), a każda, po której zapisany warunek jest inny, zmienia regułę, także przestawienie wierszy. Powód: warunek ma jedną postać, którą sprawdzenie programu oddaje bez zmiany.
- Po „W nawias” wiersza i przesunięciu wiersz zostaje otwarty na tym samym polu w nowym miejscu, a fokus idzie na jego „⋯”, po „W nawias” listy — na ten przycisk w nowym miejscu. Po usunięciu fokus dostaje wiersz na miejscu usuniętej części, inaczej wiersz przed nią, inaczej „+ warunek” jej listy, a usunięty otwarty wiersz ustępuje wierszowi z fokusem, inaczej pierwszemu; po zdjęciu samych nawiasów fokus idzie na pierwszy wiersz, który nawias trzymał. Fokus czeka, aż edycja narysuje nowy program. Powód: reguła Focus does not fall to the page.
- Element, którego gra już nie ma (D-547), stoi na swoim miejscu z napisem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. W wierszu reguły i w nagłówku grupy napis stoi w `warning` (`rule-gone`), bez ikony i czasu, a powodu nie powtarza się obok, bo sam już mówi, co nie działa. W polu warunku wiersz pokazuje sam napis, bez numeru i ikony, jako zwykły przycisk wspólnego wyglądu. Na liście wyprawy pozycja pokazuje napis w `warning` (`trip-gone`) z liczbą, strzałkami i przyciskiem usunięcia. Powód: element nie działa, więc wygląda jak reguła, która nie może ruszyć, a nie jak zwykła pozycja.
- Strona wszystkich stanów nie ma próbki edycji: jej kontrolki stoją tam w swoich stanach, a zmyślony nawias pokazuje kontrolki na swoim tle, w spoczynku i pod kursorem. Powód: treść edycji to stan gry (D-45).
- Znak „!” przy regule, która na pewno nie ruszy w ręcznej wyprawie (D-305), to wspólny przycisk w wariancie `square`, mały, z tekstem „!” w roli `warning`. Stoi w kolumnie po prawej wiersza, obok czasu i „Wykonano {n}×”, a w nagłówku zwiniętej grupy przed jej sumą „Wykonano”, gdy któraś z jej reguł ma znak. Nie bierze `accent` (D-499) ani tła stanu reguły, `rule-winning` ani `rule-running` (D-308); pod kursorem ma tło `highlight` jak każdy wspólny przycisk. Czytnik ekranu czyta jego słowa tak, że mówi, co się rozwinie, i czy wyjaśnienie stoi otwarte (`aria-expanded`). Powód: znak mówi o czymś, co się nie wykona, a nie o tym, co teraz wygrywa; `accent` zapraszałby tu do działania, którego nie ma.
- W układzie telefonu pole dotyku znaku ma 48 × 48 px, czyli co najmniej `--touch-target-min` (D-396), a jego wielkość nie zmienia tekstu wiersza. Powód: znak jest jedynym przyciskiem wiersza reguły, a w telefonie gracz nie ma najechania kursorem, którym by go znalazł.
- Zwinięta grupa, której reguła ma znak, pokazuje ten sam znak w nagłówku. Kliknięcie w niego rozwija grupę i wyjaśnienie pierwszej od góry reguły ze znakiem; przy rozwiniętej grupie nagłówek znaku nie pokazuje, bo stoi przy każdej regule osobno. Powód: gracz widzi, że w zwiniętej grupie coś wymaga uwagi, zanim ją rozwinie (D-295, D-305).
- Wyjaśnienie znaku stoi pod swoim wierszem, wewnątrz ramki listy reguł, wcięte jak tekst wiersza: zdania w `text` na `panel`, a pod nimi mały zwykły przycisk „Pokaż obie reguły”. Nic z wyjaśnienia nie leży nad innymi wierszami. Powód: wyjaśnienie mówi, dlaczego ta reguła stoi, obok niej, a nie w oknie nad ekranem, które zasłania resztę programu (D-305, D-288).
- „Pokaż obie reguły” wyróżnia oba wiersze, reguły ze znakiem i regułę, która jest jej przyczyną, obrysem w `warning` wewnątrz ich krawędzi, nigdy tłem, więc tło wiersza, który wygrywa, i jego belka zostają widoczne. Obrys trwa, aż wyjaśnienie zostanie zwinięte. Obrys nie jest ramką przy tekście w sensie D-279, bo mówi o regułach, nie o tekście w wierszu. `warning` ma już co najmniej 4,5:1 na pięciu tłach, więc obrys nie dokłada pary do sprawdzenia. Powód: tło wiersza mówi o stanie reguły (D-308), a obrys w `accent` byłby zaproszeniem do działania, którego tu nie ma (D-811, D-499).
- Strona wszystkich stanów nie ma próbki znaku ani wyjaśnienia: ich treść to stan gry, którego żadna funkcja symulacji nie zwróciła jako próbki (D-45). Powód: próbka zmyślonej reguły pokazałaby powód, którego gra by nie podała (D-04, D-45).

### Hints of the tutorial

- **Decision:** D-482 · D-501 · D-518 · D-525 · D-526 · D-529 · D-536 · D-40 · D-42 · D-43 · D-44 · D-265 · D-272 · D-288 · D-302 · D-311 · D-396 · D-499 · D-329
- **Invariant:** none
- **Good:** Krok na `panel` w ramce `accent`, który stoi pod swoim elementem, i okno pośrodku pod paskiem menu, oba ze wspólnych kontrolek.
- **Bad:** Ekran z własnym krokiem albo oknem; krok na pasku menu, na wierszu ostrzeżeń pod nim albo na zdaniu o stracie z „Zamknij”; krok, przez który strona przewija się w bok.

Wzorcem jest kod kroku, okna i śledzenia podpowiedzi: `src/browser/view/controls/react-tutorial-step.tsx`, `src/browser/view/controls/react-tutorial-window.tsx` i `src/browser/view/tutorial-tracker.ts`; warstwę nad ekranem buduje `src/browser/view/tutorial-layer.tsx`, a to, co krok robi w grze, `src/browser/sim/tutorial.ts`, `src/browser/sim/first-rule.ts` i `src/browser/sim/pick-reading.ts`.

Miejsce ramki kroku przy jego elemencie i przewinięcie strony, które krok robi, by objąć oba, określa D-536, a resztę D-501, D-482, D-525 i D-529.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Ramka kroku i okno nie leżą na pasku menu, na wierszu ostrzeżeń pod nim ani na zdaniu o stracie z „Zamknij” nad ekranem (D-286) i nigdy nie sprawiają, że strona przewija się w bok; ramka kroku późniejszej chwili nie leży też na nagłówku ekranu wyprawy, który trzyma „Pauza”, „Wznów” i warunek rozwiązania. Zdanie o stracie stoi jasne, a zdanie bez przycisku, takie jak „Adres e-mail potwierdzony.”, zostaje przyciemnione. Powód: to miejsca, których gracz nie może stracić z oczu.
- Gdy długie zdanie o stracie zostawia oknu mniej miejsca, niż potrzebuje przycisk, przycisk okna, na który fokus przyszedł z klawiatury, przewija stronę, aż okno stoi całe; kliknięcie i otwarcie okna strony nie przewijają. Powód: okno jest przypięte do ekranu, więc przeglądarka sama do niego nie przewinie, a fokus stałby poza widokiem (D-42).
- Strefę do zostawienia wolną, taką jak pas przypięty do dołu okna, ekran przekazuje kroku, nie przesuwa go. Powód: miejsce jest jedno dla wszystkich ekranów.
- Wygląd kroku i okna stoi w `src/browser/styles.css`, bo to wygląd wspólnej kontrolki (D-265); arkusz części `src/browser/tutorial.css` trzyma tylko to, czego używają okna: obraz u góry i rysunki pętli i nawiasów (`src/browser/view/tutorial-{picture,loop,bracket}.tsx`). Powód: reguła A stylesheet of its own for each screen and each shared part: kontrolka ma wspólny arkusz, a część rysowana przez okna własny.

### The style of the mage and of the wolf

- **Decision:** none
- **Invariant:** none
- **Good:** Rzemieślnik w proporcjach maga, z krawędzią w ciemnym odcieniu obejmowanego materiału i trzema odcieniami nad nim; niedźwiedź i lis z kudłatym futrem w czterech albo więcej odcieniach, bez czarnej linii wokół figury.
- **Bad:** Rzemieślnik z czarnym konturem wszędzie tym samym kolorem albo o płaskich plamach w dwóch odcieniach; lis narysowany jak mag, z kilkoma gładkimi płaszczyznami; wilk przyciemniony albo obwiedziony po to, żeby odcinał się od śniegu.

Rzemieślnika rysuje się w stylu maga, a niedźwiedzia i lisa w stylu wilka.
Wzorem są obrazki maga `assets/sprites/mage-*.png` — warstwy ciała, ubrania startowego i rzeczy
noszonych oraz arkusz schylania `mage-bend.png`, którego trzecia klatka to cała stojąca figura —
i arkusze `assets/sprites/wolf-*.png`,
a obok nich w grze stoją w tym stylu rzemieślnik
(`assets/sprites/craftsman-*.png`), niedźwiedź (`assets/sprites/bear-*.png`,
z krawędzią ciemniejszą niż u wilka, w większości prawie czarną)
i lis (`assets/sprites/fox-*.png`). Postacie różnią się od siebie sylwetką,
a nie samym kolorem, i tak samo zwierzęta, także na późniejszych rysunkach.
Materiały maga stoją w `assets/sprite-sources/mage/`, a materiały rzemieślnika w
`assets/sprite-sources/craftsman/`. Skrypty `node scripts/mage-sprites.mjs` i
`node scripts/craftsman-sprites.mjs` składają z nich dla każdej warstwy — ciała bez ubrania,
ubrania startowego trzech miejsc i każdej rzeczy noszonej — obrazek klatek stania, biegu i śmierci
i obrazek rysunków części, a osobno arkusz schylania w ubraniu startowym; gotowych plików nie
poprawia się ręcznie. Gra kładzie warstwy tego, co postać nosi, na jej ciele, jedną na drugiej.
Jak dodać rzecz noszoną, mówi sekcja „A new worn thing” skilla
`.claude/skills/loop2-scene-art/SKILL.md`. Liczby i kolory niżej odczytano
z rysunków maga i wilka, liczby w pikselach obrazka z pierwszej klatki stania.
Piksel jest w pełni kryjący albo przezroczysty. Powód: następny rysunek bierze
styl stąd, a nie odgaduje go z obrazka.

Mag:

- Proporcje: figura ma 22 px szerokości i 34 px wysokości, smukła, z małą
  głową i długimi kończynami. Kapelusz zajmuje górne 11 px, a jego rondo całą
  szerokość figury; spod ronda widać twarz szeroką na około 6 px, z długą
  brodą na piersi. Tułów ma około 13 px szerokości, ręce sięgają od barku
  około 14 px, za pas, a nogi pod pasem mają 9 px.
- Kontur: jeden piksel dookoła całej figury, w ciemnym odcieniu materiału,
  który obejmuje: inny przy czerwieni, skórze, złocie i włosach, nigdy jedna
  czerń.
- Odcienie: materiał ma najciemniejszy kolor, na krawędzi i w najgłębszym
  cieniu, a nad nim trzy odcienie; klejnot ma trzy odcienie bez krawędzi.
- Szczegół: duże płaszczyzny i kilka akcentów — złota opaska kapelusza
  z niebieskim klejnotem, złoty brzeg szaty, pas z klamrą.
- Paleta, od najciemniejszego, razem 33 kolory:

  | Materiał             | Kolory                                  |
  | -------------------- | --------------------------------------- |
  | czerwone sukno       | `#4a1424` `#7a1f33` `#a82f41` `#cc4a52` |
  | spód ronda kapelusza | `#54202a`                               |
  | złoto                | `#6e4a1c` `#a97830` `#d6a644` `#f2d070` |
  | fioletowa tkanina    | `#241a30` `#33253f` `#463455` `#5e486e` |
  | szare spodnie        | `#2e2838` `#4d4658` `#6b6278` `#8a8096` |
  | skóra ciała          | `#6b3f33` `#b97f62` `#dba583` `#f0c6a4` |
  | włosy i broda        | `#1f1a24` `#2f2833` `#453a48` `#64566a` |
  | buty                 | `#2a1a17` `#412a24` `#5b3c31` `#785244` |
  | klejnot              | `#2f86b4` `#6fd3ee` `#d8f6ff`           |
  | oczy                 | `#2b1c24`                               |

Wilk:

- Proporcje: figura ma 62 px szerokości i 32 px wysokości, czyli stoi prawie
  tak wysoko jak mag i jest prawie trzy razy szersza. Budowa pośrednia między
  krępą a smukłą, poszerzona futrem: kudłata grzywa na karku i barkach, grzbiet
  za nią około 22 px nad łapami, pysk wysunięty około 9 px przed oko, nogi
  wolne pod brzuchem na około 9 px, puszysty ogon na około ćwierć długości.
- Kontur: nie ma osobnej linii. Piksel na krawędzi bierze najciemniejszy odcień
  własnego materiału: kremowy `#83735f`, szary `#2c2930`, `#332f38` albo
  `#443e42`. Żaden z tych czterech kolorów nie stoi wewnątrz figury.
- Odcienie: cztery albo więcej na materiał, ułożone w nieregularne kępki, które
  dają fakturę futra; brzeg futra na piersi i brzuchu jest postrzępiony.
- Wilka nie przyciemnia się i nie dostaje on konturu po to, żeby odcinał się od
  śniegu.
- Paleta, od najciemniejszego, razem 28 kolorów:

  | Materiał                 | Kolory                                                                                                                            |
  | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
  | krawędź szarej sierści   | `#2c2930` `#332f38` `#443e42`                                                                                                     |
  | szara i płowa sierść     | `#37333a` `#38343a` `#443e47` `#443f45` `#4a4450` `#524b4f` `#5a5254` `#5b535a` `#726864` `#7b7274` `#968a80` `#a79c94` `#b9ad9d` |
  | krawędź kremowej sierści | `#83735f`                                                                                                                         |
  | kremowa sierść i zęby    | `#ab9a81` `#cdbea3` `#e6dbc5` `#f7f1e2` `#fbf7ea`                                                                                 |
  | nos i linia pyska        | `#1b191d` `#262329`                                                                                                               |
  | wnętrze paszczy          | `#5a1f27` `#8e2f39` `#c05a5c`                                                                                                     |
  | oko                      | `#f0a828`                                                                                                                         |

### The screen Siedziba

- **Decision:** D-502 · D-389 · D-503 · D-447 · D-217 · D-246 · D-244 · D-245 · D-507 · D-286 · D-282 · D-280 · D-330 · D-287 · D-276 · D-274 · D-275 · D-279 · D-218 · D-446 · D-54 · D-51 · D-52 · D-50 · D-184 · D-474 · D-475 · D-471 · D-467 · D-416 · D-487 · D-27 · D-285 · D-272 · D-271 · D-314 · D-315 · D-316 · D-317 · D-321 · D-349 · D-396 · D-39 · D-40 · D-42 · D-43 · D-44 · D-499
- **Invariant:** none
- **Good:** Karty postaci bez własnego tła, w ramce `control-border`.
- **Bad:** Puste kafle po ostatnim przedmiocie; błysk pasa obozu.

Plik: `src/browser/view/headquarters.tsx` z `src/browser/headquarters.css` — obszary, siatka kart, kafle; pas obozu w `src/browser/view/camp.tsx`; postacie pasa i obrazki na kartach (`src/browser/view/character-portrait.tsx`) rysuje z warstw wspólny ludzik, `src/browser/view/standing-figure.tsx` z `src/browser/standing-figure.css`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Pas obozu nie błyska, cały ani w części. Powód: kryterium 2.3.1 (D-42).
- Szczegóły przedmiotu i objaśnienie plakietki zamyka zmiana zakładki i wyjście; otwarte „+ nowa postać” z imieniem trwa przy zmianie zakładki, przerysowaniu i wyjściu. Powód: ekran żyje całe życie strony.
- Po „Zamknij” raportu z nieobecności fokus dostaje wybrana zakładka. Powód: zakładka nie ma nagłówka sekcji.
- Karta postaci nie ma własnego tła i ma ramkę `control-border`; pod kursorem tło `highlight` przy tej samej ramce, bez tła, gdy urządzenie nie najeżdża. Powód: ramkę daje D-40, brak tła próg zielonej ramki (D-42).
- Karty stoją w siatce kolumn 260–320 px (telefon: jedna), z odstępem kart sekcji, w rzędzie równej wysokości; przycisk karty stoi przy jej dole, w telefonie na całą szerokość. Powód: przyciski rzędu w jednej linii; wymiar poza D-43.
- Imię jest jedynym odnośnikiem karty do ekranu Postać, z polem kliknięcia na całą kartę; przyciski stoją nad nim i go nie otwierają, a obwódka fokusu otacza imię. Powód: czytnik czyta odnośnik imieniem (D-280).
- Wiersze raportu z nieobecności stoją pod linią stanu, za linią `divider`, nad przyciskiem. Powód: to nowa część karty (D-40).
- Objaśnienie plakietki ma 300 px, w telefonie też jako blok przy plakietce, nie arkusz; jeden akapit w `text-secondary` w rozmiarze szczegółu, a czas do wskrzeszenia odświeża się przy każdym odczycie zegara. Powód: gracz czyta aktualny czas.
- Zamknięte „+ nowa postać” zajmuje pole karty, co najmniej 150 px (telefon 56 px); otwarte to kafelek w przerywanej ramce `control-border` z arkusza Siedziby, rosnący z treścią, z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj”. Powód: pole i „Załóż” nie są przyciskiem przerywanym.
- „Załóż” i Enter zakładają postać (D-52), „Anuluj” i Escape zamykają kafelek i czyszczą pole, a fokus dostaje zamknięte „+ nowa postać”; imię puste po obcięciu daje stan błędu pola. Przy pustej drużynie kafelek stoi otwarty, bez „Anuluj”, a Escape go nie zamyka. Powód: pierwsza postać powstaje tu (D-51).
- Gdy Zrozumienie zna więcej niż jeden archetyp, linia archetypu w otwartym kafelku jest wyborem: po jednej komórce wyboru (`ReactPickCell`, rola `selected` dla wybranej) na archetyp, z ikoną i nazwą, w kolejności poznania, w grupie z nazwą „Archetyp nowej postaci”, z pierwszym archetypem wybranym na start. Komórki stoją na tle `panel` karty zakładki bez wypełnienia; pod kursorem dostają tło `highlight`. Wybór wraca do pierwszego archetypu przy „Anuluj”, Escape w polu i założeniu postaci. Escape zamyka kafelek także z komórki, a przy pustej drużynie nie. Enter na komórce wybiera archetyp i nie zakłada postaci. Komórka ma nazwę, którą czytnik ekranu czyta jako jeden wybór. Przy jednym archetypie kafelek wygląda jak dotąd. Powód: postać nowego archetypu zakłada się od razu, bez rozwijanej listy, a pierwszy archetyp wybrany na start zostawia dawne zakładanie bez zmian (D-52, D-44).
- Pasek zapełnienia to udział wszystkich sztuk w pojemności, bez najmniejszej szerokości wypełnienia, ukryty przed czytnikiem; pusta skrzynka ma sam tor. Powód: liczby niesie licznik zakładki (D-184).
- W telefonie siatka kafli ma tyle kolumn co najmniej 56 px, ile zmieści rząd, rozciągniętych na jego szerokość, nie pięć kolumn makiety, a kafel jest kwadratem o boku kolumny. Powód: kafle są kwadratowe (D-503), a 56 px trzyma cel dotyku (D-396).
- Siatka kończy się na ostatnim przedmiocie, bez pustych kafli makiety. Powód: pojemność niosą pasek i licznik (D-184).
- Podpis kafla (`title`) czyta też czytnik: „patyk: 4”, a przy egzemplarzu jego słowa z liczbami (D-475, D-467, D-471). Powód: liczba w rogu jest obrazkiem.
- Okienko szczegółów w komputerze stoi 8 px pod kaflem, a gdy tam się nie mieści, a nad nim tak, 8 px nad, nie dalej w prawo niż obszar, w stronie, z kaflem; zmiana układu przy 1280 px zamyka szczegóły. Powód: szczegóły stoją przy kaflu, w układzie, dla którego je narysowano.
- W komputerze drugie kliknięcie otwartego kafla zostawia szczegóły. Powód: kafel jest kotwicą okienka, nie miejscem poza nim.
- Gdy kafla, który otworzył szczegóły, już nie ma, fokus bierze zakładka „Skrzynka”. Powód: reguła Focus does not fall to the page.
- Gdy skrzynka zmienia się pod otwartymi szczegółami, przedmiot liczony mówi nową liczbę, a egzemplarz idzie za sobą albo za pierwszym równym sobie (D-461); bez takiego szczegóły się zamykają, a ramka `accent` idzie za nimi. Powód: szczegóły mówią o rzeczy, nie o miejscu.
- Linia Wiedzy o przedmiocie dzieli się w szczegółach przy pierwszym dwukropku na parę nazwa–wartość („Skąd”, „Bazowo, bez wprawy i umiejętności” z częściami złączonymi „ · ”). Powód: żadne słowo Wiedzy nie ginie.
- Liczby egzemplarza stoją jedną linią w `text` między opisem a parami, bez „{Przedmiot} — ” (`pieceWords`): „16/22 ciosów, 14 obrażeń”. Powód: nazwa stoi tuż wyżej.
- Okno „Autorzy grafiki” ma nagłówek „Autorzy grafiki” i listę rozwiniętą bez drugiego zwijania; przy otwarciu fokus bierze okno, po zamknięciu odnośnik „Autorzy grafiki”. Powód: okno pokazuje całą sekcję (D-27).

### The screen Postać

- **Decision:** D-445 · D-446 · D-447 · D-454 · D-456 · D-461 · D-462 · D-467 · D-471 · D-474 · D-481 · D-58 · D-144 · D-199 · D-200 · D-492 · D-494 · D-496 · D-513 · D-217 · D-218 · D-244 · D-245 · D-287 · D-280 · D-281 · D-282 · D-276 · D-272 · D-288 · D-289 · D-291 · D-389 · D-39 · D-40 · D-42 · D-43 · D-44 · D-47 · D-396 · D-274 · D-499 · D-500
- **Invariant:** none
- **Good:** Dwa tłuki ze skrzynki jako dwie komórki wyboru.
- **Bad:** Liczba ciosów na kafelku miejsca; ludzik w trzykrotności obrazka.

Plik: `src/browser/view/character-screen.tsx` z `src/browser/character-screen.css` — obszary, karta nagłówka, zakładki; „Wyposażenie” w `src/browser/view/character-gear.tsx`, „Umiejętności” w `src/browser/view/character-trees.tsx`; ludzika (`src/browser/view/character-figure.tsx`) i obrazek w karcie nagłówka (`src/browser/view/character-portrait.tsx`) rysuje z warstw wspólny ludzik, `src/browser/view/standing-figure.tsx` z `src/browser/standing-figure.css`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- „← Siedziba” stoi nad kartą nagłówka w `text-secondary`, bez podkreślenia, pod kursorem na `highlight`; w telefonie trzyma cel `--touch-target-min` w bloku `@media` arkusza, z tekstem pośrodku, bez tła, gdy urządzenie nie najeżdża. Powód: nie znaczy miejsca gracza, pasek znaczy Siedzibę (D-280).
- Obrazek w karcie nagłówka stoi w polu o promieniu 8 px, w skali 2,25. Powód: nieruchomy obrazek w skali ułamkowej nie drga (D-446).
- Nazwa archetypu stoi w `text-secondary`, a plakietka wskrzeszeń pod linią stanu, po zatrzymaniu pętli pod „Pętla zatrzymana …”. Powód: plakietka jest jedna dla drużyny (D-217).
- W telefonie „Wybierz mapę →” albo „Zatrzymaj” stoi pod faktami na całą szerokość karty, z celem `--touch-target-min`. Powód: to jedyna kontrolka karty (D-447).
- Otwarty wybór miejsca i rozwinięte drzewa trwają przy zmianie zakładki, a znikają przy wejściu na ekran, też na inną postać. Powód: ekran buduje się od nowa dla każdej postaci.
- Licznik drzew pod „Umiejętności” stoi w `text-label`, odmieniony: „1 drzewo”, „4 drzewa”, „5 drzew”. Powód: polska odmiana.
- „Wyposażenie” ma w komputerze kolumnę 360 px z ludzikiem i kafelkami, a 32 px dalej resztę, w telefonie jedną kolumnę z odstępem 8 px. Powód: wymiary układu poza D-43.
- Ludzik stoi w dwukrotności obrazka, nie w trzykrotności makiety. Powód: D-445 („dwa razy większy”) i pas w dwukrotności (D-389).
- Kafelki miejsc: siatka kolumn 64 px, reszta, 64 px i czterech rzędów po 64 px, odstęp 8 px, najwyżej 340 px, wyśrodkowana; po lewej „Głowa”, „Tułów”, „Nogi”, po prawej „Ręka główna”, „Druga ręka”, „Plecy”, ludzik pośrodku przez trzy rzędy, w czwartym trzy kieszenie. Powód: wymiar układu poza D-43.
- Kafelek zajętego miejsca ma samą ikonę 34 × 34 px; czytnik czyta „{miejsce}: {rzecz}”, kieszenie po numerach („Kieszeń 1: opatrunek”), a broń w ręce głównej i egzemplarz słowami wiersza zużycia. Powód: obok ikony nie ma tekstu, a trzy opatrunki nie brzmią jednakowo (D-467).
- Kafelek pustego miejsca niesie nazwę miejsca w `text-label` 12 px, nie w `text-disabled` ani przezroczystością. Powód: puste miejsce da się wybrać (D-40).
- Druga kolumna „Wyposażenia” od góry: „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.” w `text-secondary`, wiersze zużycia, wybór miejsca. Powód: liczby czyta się przed zmianą (D-461).
- Wiersz zużycia ma ręka główna z bronią i każde inne miejsce z egzemplarzem, w kolejności „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, kieszenie; nigdy „Plecy”, puste miejsce, ręka bez broni ani kieszeń z rzeczą liczoną. Wiersz: ikona 18 px, nazwa miejsca w `text-secondary` drobnym pismem w kolumnie co najmniej 88 px, słowa w `text`, linia `divider` z odstępem 5 px, łamanie między słowami. Powód: „Plecy” się nie zużywają (D-481), a słowa to wartości.
- Słowa wiersza idą za rodzajem: „Patyk — 8/8 ciosów”, „Tłuk — 16/22 ciosów, 14 obrażeń”, „Czapka z włókna — 480/500 min, −9 % chłodu”, „Tarcza ze skóry — 14/20 ciosów, zdejmuje 2 obrażenia”, „Toporek — 24/30 użyć, 4 min szybciej”; {n} to {limit} bez zużycia, rangi nic do egzemplarza nie dokładają, liczba odmienia rzeczownik, a liczby daje symulacja (`wearWords`, `pieceWords`). Powód: te słowa stoją też na ekranie przejścia i w skrzynce (D-467, D-471).
- Liczby zużycia stoją tylko w wierszach zużycia, nagłówku wyboru, nazwie kafelka dla czytnika i komórkach wyboru, a na Siedzibie w kaflu egzemplarza, nigdy na kafelku miejsca ani kaflu przedmiotu; zużycie odzieży i tarczy widać tylko tu. Powód: kafelek zostaje przy ikonie (D-467).
- Dotknięcie kafelka wybiera go i otwiera wybór pod wierszami zużycia (telefon: pod kafelkami); inny kafelek przenosi wybór, a drugie dotknięcie, wybór przedmiotu albo „Zdejmij” go zamykają; wejście zaczyna bez wyboru. Blok wyboru: promień 6 px, odstęp 12 px, `highlight`, bez ramki. Powód: rzecz wyodrębniona bez ramki (D-40).
- Nad komórkami stoi „{miejsce}: {rzecz}” albo „{miejsce}: nic”, kieszenie po numerach, w `text-strong`; broń w ręce i egzemplarz słowami wiersza zużycia. Powód: nazwę czyta się najpierw (D-40).
- Komórki wyboru: każdy pasujący rodzaj liczony w sztukach z ikoną maską, nazwą i liczbą („4 × patyk”) i każdy pasujący egzemplarz osobno, z ikoną i słowami rodzaju, nie „2 × tłuk”; rodzaje w kolejności danych, egzemplarze w kolejności przybycia do skrzynki; komórka przenosi ten egzemplarz; nic spoza skrzynki; przy zajętym miejscu „Zdejmij” bez ikony. Powód: ikonę ma czynność programu (D-291), „Zdejmij” nią nie jest; kolejność daje D-474.
- Wyszarzona komórka ma powód w `text-secondary`, „Zdejmij” powód „skrzynka pełna” albo „wolne miejsce w skrzynce zajmą rzeczy już zdjęte” (D-460); gdy nic nie pasuje, stoi „W skrzynce nie ma nic, co tu pasuje.” w `text-secondary`, przy zajętym miejscu z „Zdejmij”. Powód: gracz wie, czemu nie wybrać (D-289).
- Wiersz drzewa: kolumny `36px minmax(160px, 1.4fr) auto minmax(120px, 1fr) auto auto`, odstęp 14 px, 12 px nad i pod, linia `divider` pod nim; zwijak, nazwa w `text-strong`, „+{n} pkt czeka w pętli” w `text` drobnym, nie w `positive`, „poziom {p}” w `text-secondary`, pasek, „{wprawa} / {próg}” albo „najwyższy” w `text-secondary` drobnym, „{k} pkt” w `text-strong` tylko przy punktach; w telefonie `36px 1fr auto`, pasek pod nazwą na dwie ostatnie kolumny. Powód: „czeka w pętli” to treść, nie stan, który działa (D-39).
- Gałęzie stoją pod wierszem drzewa 38 px od lewej (telefon bez wcięcia), kafelki rzędu w kolumnach równej szerokości, wspólnych dla rzędów, i równej wysokości. Kafelek to blok w linii `divider`, nie kontrolka: nazwa `text-strong`, kropki „●” i „○” w `text` czytane „stopnie {r} z {m}”, opis `text-secondary`, „teraz {w} → po kupnie {w}” w `text` (pełna gałąź: samo „teraz”), przy kupionej „Drugiej skórze” „Dłuższa otulina” i „Trwała otulina” mają w miejscu „teraz → po kupnie” zdanie „Nic nie dodaje przy „Drugiej skórze”” (D-199), „cena {c}” `text-secondary`, póki jest stopień, na dole „Kup” i „Cofnij”; słowa łamią się w kafelku. Powód: kafelek niesie dwa przyciski, sam nie jest klikany.
- Rząd poza poziomem drzewa: „od poziomu {n}” w `text-secondary`, przerywane ramki, nazwa i kropki w `text-disabled`, opis, „teraz → po kupnie” i cena w `text-secondary`. Powód: `text-disabled` nie ma kontrastu do czytania (D-42), a gracz widzi, co otworzy poziom (D-494).
- Gdy „Kup” albo „Cofnij” z fokusem samo się wyłącza, fokus przechodzi na drugi przycisk kafelka. Powód: reguła Focus does not fall to the page.

### The screen Mapy

- **Decision:** D-325 · D-326 · D-327 · D-328 · D-329 · D-331 · D-332 · D-333 · D-439 · D-440 · D-441 · D-466 · D-243 · D-133 · D-134 · D-149 · D-188 · D-217 · D-244 · D-274 · D-279 · D-287 · D-281 · D-27 · D-39 · D-40 · D-42 · D-43 · D-44 · D-54 · D-55 · D-170 · D-180 · D-271 · D-272 · D-276 · D-282 · D-389 · D-396 · D-447 · D-482 · D-489 · D-490 · D-499 · D-504 · D-505 · D-506
- **Invariant:** none
- **Good:** W „Co daje” rozwiązane mapy pierwsze w grupie.
- **Bad:** Kółko nieznalezione przygaszone przezroczystością; „niedźwiedź: 24 z 120”.

Plik: `src/browser/view/maps-screen.tsx` z `src/browser/maps-screen.css` — obszary, kolumny strony mapy; karta w `src/browser/view/send-card.tsx`; obrazek postaci na jej kafelku (`src/browser/view/character-portrait.tsx`) rysuje z warstw wspólny ludzik, `src/browser/view/standing-figure.tsx` z `src/browser/standing-figure.css`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Pole szukania stoi obok tytułu „Mapy”, w wąskim wierszu pod nim, z napisem i podpowiedzią „Szukaj mapy albo zasobu” i lupą maską w `text-label` po lewej w ramce, przed tekstem pola. Powód: ikona maską bierze kolor tekstu obok (D-27, D-43).
- Szukanie pomija wielkość liter i spacje na brzegach i nie zrównuje polskich liter („ł” nie znajduje „l”); bez wyniku w miejscu list stoi „Nic nie pasuje do „{zapytanie}”.” w `text-secondary`. Powód: D-325 szuka fragmentu nazwy dosłownie, a komunikat to notatka (D-40).
- Liczniki zakładek: „{n} czeka” w `accent` pod „Krainy”, póki mapa czeka, inaczej nic; „lista po zasobach” w `text-label` pod „Co daje”; „{m} z {n}” w `text-label` pod „Postęp”, rozwiązane na wszystkie z danych. Powód: `accent` zaprasza do działania (D-499), pozostałe nie.
- Licznik krainy w `text-secondary`: w komputerze „{m} z {n} rozwiązanych” w rozmiarze treści, w telefonie „{m} z {n}” w rozmiarze podpisu; n to wszystkie mapy krainy. Powód: tak rysuje makieta.
- Strzałki po prawej nagłówka krainy, tylko w komputerze: wspólne przyciski `square` „‹” i „›”, nazwane „W lewo” i „W prawo”, nieaktywne na końcu pasa. Powód: w telefonie pas przewija się przeciągnięciem (D-331, D-396).
- Zanik pasa stoi przy lewej krawędzi pasa przewiniętego od początku i przy prawej, gdy za nią coś stoi; „jeszcze {n} →” liczy kółka, kłódki też, ze środkiem za prawą krawędzią, a przy zerze go nie ma. Powód: za krawędzią stoją kółka (D-331), a kłódka jest kółkiem.
- Pas ma 200 px (telefon 180 px), góra strony mapy 180 px (120 px); większy obraz jest ucięty i wyśrodkowany w pionie, a dłuższy pas powtarza obraz w bok. Powód: wymiary poza D-43; obraz bez rozciągania i skali ułamkowej (D-389).
- Kółka stoją co 140 px (telefon 96 px), skrajne 80 px (56 px) od końców ścieżki. Powód: geometria rysunku, którą D-43 zwalnia.
- Kółko z nazwą to jeden odnośnik do `#/mapy/{map}`; ikona mapy, która czeka, to ikona pierwszego napastnika z danych mapy. Powód: jedna mapa to jeden cel klawiatury i czytnika (D-281, D-332).
- Czytnik czyta kółko na pasie i kółko stanu w listach jako „Rozwiązana” albo „Otwarta”, nie jako „✓” albo „●”. Powód: znak jest obrazkiem (D-134).
- Kłódka nie jest odnośnikiem ani przyciskiem i nie stoi w kolejności klawiatury. Powód: nie otwiera strony (D-149).
- Kółko, którego szukanie nie znajduje, rysuje ramkę, ikonę i podpis kolorem z D-331 zmieszanym z `panel` w udziale z pliku tokenów, nie przezroczystością. Powód: przezroczystość zeszłaby poniżej progów D-42.
- Przyciemnienie pasa samych kłódek i obrazu kafelka postaci, której nie da się wybrać, ocenia się okiem. Powód: D-42 nie daje obrazowi progu.
- Katalog trzyma swoje miejsce w pionie, póki ekran stoi, także pod inną zakładką, a „← Mapy” je przywraca; kółko otwiera stronę mapy od góry okna. Powód: gracz wraca tam, gdzie był (D-325).
- „Co daje” grupuje mapy po zasobie, od dającego najmniej otwartych map; nagłówek grupy to ikona, nazwa i z prawej liczba otwartych map, a w grupie najpierw rozwiązane, potem kolejność danych. Powód: D-466 powołuje się na tę regułę.
- Wiersz w „Co daje” ma pod faktami liczby zasobu grupy: „≈ {n} z {kafelki} · po {zapas}” i „+1 co {min} min” albo „nie wraca” w `warning`; mapa znaleziona po zasobie stoi tylko w jego grupie, po nazwie w każdej swojej, a grupa bez wiersza nie stoi. Powód: wiersz stoi tam, gdzie go znaleziono (D-325); „nie wraca” to coś, co się nie wykona (D-39).
- „Postęp” ma każdą krainę z danych z nagłówkiem i „{m} z {n}” w `text-secondary`; puste miejsca to przerywane kreski w `text-disabled`, bez nazwy, trzech długości po kolei, których przy szukaniu nie ma, a kraina bez wyniku szukania nie stoi. Powód: puste miejsce nic nie oferuje (D-40), a mapy nieotwartej nie wolno nazwać (D-149).
- Wiersz mapy w listach: kółko stanu, nazwa w `text` i z prawej ikony napastników w `text-secondary`, a pod nazwą fakty w `text-secondary`: czas passy („12 h”, inaczej w minutach), „{n} do pokonania”, „{n} × {Przedmiot}” (nazwa z danych, wielką literą), gdy warunek żąda sztuk w plecaku, „{n} × {Przedmiot} do zrobienia”, gdy żąda sztuk zrobionych na mapie, a przy kilku przedmiotach „{komplet} do zrobienia” z nazwą z danych, bez listy przedmiotów, „⊘ wnosisz {n}” i „wynosisz {n}” w `warning`, „bez ognia {n} min” i „krok {n} min”, gdy krok odstaje od większości map (D-333). Fakt nie łamie się w środku, wiersz łamie się między faktami. Powód: fakt przeniesiony w całości czyta się jako jedna liczba.
- Rekord niedźwiedzia, „niedźwiedź: {n} z {zdrowie}” w `text`, stoi jako ostatni fakt wiersza mapy, której dane go nazywają, a na stronie mapy pod wierszem szansy; przed liczbą, której pierwsze słowo zaczyna się od „sze” albo „st” albo jest zerem, stoi „ze”: „ze 120”, „z 24”. Powód: polszczyzna.
- „Cel”: paski wymagań puste, bo strona nie zna przejścia; przy wymaganiu sztuk ikona przedmiotu maską i pod wierszem „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”; przy sztukach zrobionych na mapie po pozostałych paskach stoi pasek „Zrobione tutaj: {przedmiot}” dla każdego przedmiotu zamówienia, także w komplecie, z ikoną przedmiotu maską w kolorze jego tekstu, a to zdanie stoi pod paskami raz, bez wiersza „{n} × {przedmiot} w plecaku”, i nie jest pisane drugi raz, gdy ten wiersz już je niesie; a pod paskami zdanie warunku rozwiązania, zdania w `text-secondary` w rozmiarze szczegółu (D-133). Powód: zdania są wyjaśnieniem (D-40).
- „Teren” to tabela: podpis w `text-secondary`, wartość w `text`, dopisek („— drożej niż zwykle”) w `text-secondary`. W „Co tu jest” ikona stoi w osobnej kolumnie, a pod nazwą szczegół w `text-secondary` drobnym; zasób w `text` z „≈ 16 z 16 kafelków · po 12 · +1 co 30 min” albo „nie odnawia się” w `warning`, stworzenie w `danger`. Powód: role według D-39 i D-40.
- „Odbiera” pisze „wnosisz najwyżej {n}”, „wynosisz najwyżej {n}”, na mapie z listą rzeczy, których się nie wnosi, „Na tę mapę nie wniesiesz: {rzeczy}.” z całą listą nazw z danych po przecinku, i „gasi: {umiejętność}” dla każdej w kolejności danych, w `warning`; stoi też na mapie z samą listą. Powód: każda linia mówi, co się nie wykona (D-39).
- Za linią kafelka postaci nie stoi „ⓘ”. Powód: „ⓘ” ma tylko klikalna plakietka (D-217).
- Wybrany kafelek postaci ma ramkę `selected` podwójnej grubości, z drugą linią w środku ramki. Powód: treść kafelka się nie przesuwa.
- Linia wprawy mapy w `text-secondary` w rozmiarze szczegółu stoi pod „Wejdź jako {imię} →”, w jednym wierszu z „Oceń na 12 ziarnach” i „Puść w pętlę”. Powód: dopisek (D-40) przy akcjach sekcji (D-274).
- Wynik oceny: nagłówek w `text-strong`, „rozwiązane” w `positive`, „{archetyp} zamarzł”, „{archetyp} umarł z głodu” albo „{archetyp} zginął w walce” „w {m}. minucie” w `danger`, gdzie {archetyp} to słowo archetypu ocenianej postaci z danych, małą literą (u maga „mag”, u rzemieślnika „rzemieślnik”), „bez rozstrzygnięcia po {pułap} minutach” w `warning`, zdanie, że ocena nic nie kosztuje, w `text-secondary`. Powód: znaczenia ról (D-39, D-40); śmierć w pętli grozi utratą postaci.
- „oceniono z zapasem, którego dziś nie ma w skrzynce” obok „12 z 12” bez odznaki stoi w `warning`. Powód: coś nie zadziała tak, jak wynik obiecuje (D-39).
- Po „Puść w pętlę” albo „Puść mimo to” fokus dostaje kafelek postaci, na którą przeszedł wybór, a bez takiej nagłówek „Wyślij na wyprawę”, który poza tym nie stoi w kolejności klawiatury. Powód: reguła Focus does not fall to the page.
- „Wróć do niego i je zakończ, żeby wysłać postać.” pod nieaktywnym „Wejdź jako {imię} →” jest odnośnikiem w `text-secondary`, jak reszta zdania. Powód: odnośnik to część zdania (D-287).
- Pasek telefonu stoi za kartą i przykleja się do dołu okna (`position: sticky`), a na końcu strony spoczywa o krok odstępu pod kartą. Powód: koniec strony da się przewinąć spod paska, także wyższego.
- Pasek telefonu leży nad ekranem i jego warstwami; krok go omija jako strefę wolną (D-329). Powód: stoi stale, więc nic nie zasłania „Wejdź →”.
- Pasek telefonu sięga krawędzi okna przez boczny odstęp, z odstępami makiety z tokenów; imię w `text-strong`, pod nim program w `text-secondary` drobnym, „Wejdź →” w wysokości zwykłego przycisku. Powód: większy jest tylko samotny przycisk karty (reguła Main button, secondary action and tab).
- Przytrzymanie karty w oknie, zanik pasa, „jeszcze {n} →” i pasek telefonu sprawdza agent w przeglądarce, nie test. Powód: jsdom nie stosuje układu.

### The screen Programy

- **Decision:** D-166 · D-165 · D-167 · D-169 · D-180 · D-295 · D-298 · D-288 · D-93 · D-544 · D-402 · D-514 · D-507 · D-280 · D-281 · D-282 · D-421 · D-39 · D-40 · D-44 · D-274 · D-275 · D-396 · D-499 · D-500
- **Invariant:** none
- **Good:** Edytor po prawej listy programów, w telefonie pod nią.
- **Bad:** Kopia przejścia w edytorze na ekranie Programy.

Plik: `src/browser/view/program-list.tsx` z `src/browser/programs-screen.css` — lista; panel `src/browser/view/program-panel.tsx`; edytor `src/browser/view/rule-list.tsx`, edycja reguły `src/browser/view/rule-editing.tsx` i `src/browser/view/rule-panel.tsx`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Pod działaniami listy, za „Usuń”, stoją dwa przyciski poprzedniego zapisu: „Zacznij od nowa” (D-402) i „Przywróć poprzedni zapis” (D-544); każdy ma pod sobą swoje zdanie o nieudanej akcji. Dla konta bez uprawnienia nie stoi żaden z nich. Powód: oba działają na zapis gracza, więc stoją tam, gdzie gracz już patrzy na swoje programy.
- Okno „Zacznij od nowa” ma nad pięcioma polami zakresu, „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” i „Programy”, pole „Wszystko”. Każde pole to wspólne pole wyboru z objaśnieniem (D-44); „Odkrycia” blokuje pole „Postacie”, a okno mówi dlaczego. Na dole stoją niszczące „Zacznij od nowa”, zablokowane, póki nic nie jest zaznaczone, i zwykłe „Wróć” (D-507, D-402). Okno jest nie wyższe niż ekran bez 8 px z góry i z dołu i po otwarciu oraz po każdym zaznaczeniu stoi na nim całe. Tytuł, czerwone zdania o skutkach i przyciski stoją w miejscu, a pola z objaśnieniami i szare zdanie pod nimi przewijają się między nimi, tak samo w układzie telefonu. Powód: pola zostają wspólnymi kontrolkami, niszczący przycisk potwierdza tylko to, co gracz zaznaczył, a skutki i oba przyciski widać przy każdym wyborze.
- Pytanie „Przywróć poprzedni zapis” mówi, że obecna gra i poprzedni zapis zamienią się miejscami, i ma główny przycisk potwierdzenia (D-274) oraz zwykłe „Wróć”. Nie ma w nim niszczącego przycisku, bo zamiana nic nie kasuje: drugie przywrócenie cofa pierwsze (D-544, D-507).

Poza tym reguł, których nie mówi decyzja ani reguła ogólna, ten ekran nie ma.

### The screen Wiedza

- **Decision:** D-416 · D-531 · D-534 · D-535 · D-276 · D-487 · D-363 · D-280 · D-281 · D-282 · D-291 · D-199 · D-200 · D-44 · D-39 · D-40 · D-42 · D-43 · D-396 · D-496 · D-499 · D-500
- **Invariant:** none
- **Good:** Kafel rzeczy z plakietką „nowe” w rogu i karta wybranej rzeczy obok siatki; wiersz drzewa ze zwijakiem, rozwijany kliknięciem w dowolnym miejscu.
- **Bad:** Opis rzeczy pod jej nazwą w siatce; „nowe” samym tekstem w `discovery`; przy gałęzi poziom postaci albo „Kup”.

Plik: `src/browser/view/knowledge-screen.tsx` z `src/browser/knowledge-screen.css` — granica ekranu; widok z paskiem zakładek `src/browser/view/knowledge-view.tsx`, zakładka rodzaju z siatką i kartą `src/browser/view/knowledge-kind-tab.tsx`, karta `src/browser/view/knowledge-card.tsx`, drzewa `src/browser/view/knowledge-trees.tsx`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Siatka kafli ma w komputerze tyle kolumn co najmniej 118 px, ile zmieści szerokość, w telefonie trzy; nazwa pod ikoną łamie się między słowami, bez ucinania. Powód: wymiar poza D-43; najdłuższa nazwa ma się zmieścić w kaflu.
- Karta stoi w komputerze obok siatki, po prawej, szeroka na 380 px, jak na makiecie, wymiar układu bez tokena, a siatka bierze resztę; jest kartą sekcji i przy przewijaniu zostaje pod paskiem zakładek, z odstępem wziętym z wysokości paska, nie z liczby. Powód: karta nie znika z oczu przy długiej siatce (reguła No value in place of a design token).
- Przy każdym wejściu do zakładki rodzaju w komputerze stoi wybrany pierwszy kafel, a drugie kliknięcie wybranego nic nie zmienia; w telefonie żaden kafel nie stoi w ramce `accent`, dopóki arkusz karty nie stoi otwarty. Powód: karta w komputerze nie stoi pusta, a ramka mówi o otwartej karcie (D-499).
- Karta w telefonie stoi w arkuszu od dołu z nazwą „Karta: {nazwa}” dla czytnika, według reguły A block over the screen closes where the click lands; przejście do układu komputera stawia wybranym ostatnio dotknięty kafel albo pierwszy, a przejście do układu telefonu nie zostawia otwartego arkusza. Powód: karta nie stoi dwa razy i nie wraca sama.
- Kafelek stopnia to blok na `highlight` w linii `divider`, nie przycisk; ma dwie linie: liczebnik z „· {cena} pkt” w `text-label` (cena w `text-secondary`, „bez gałęzi” bez ceny) i pod nią wartość w `text`. Nagłówek kafelka nie łamie się w środku, kafelki łamią się między sobą, pod opisem gałęzi w obu układach. Powód: stopień z ceną i wartością czyta się jako jedna rzecz wyodrębniona (D-40).
- Wiersz drzewa jest na całą szerokość obszaru, z linią `divider` nad sobą: zwijak (D-500), nazwa w `text-strong` z plakietką „nowe” obok, „{n} gałęzi” po prawej w `text-label`; kliknięcie w dowolnym miejscu wiersza rozwija i zwija. Powód: wiersz tak szeroki jak tekst zostawiałby poszarpany brzeg (D-416).
- Gałąź stoi pod wierszem drzewa: nazwa w `text-strong`, „· {n} stopni” w `text-label`, ceny wszystkich stopni w osobnej kolumnie po prawej w `text-secondary` drobnym pismem, opis pod nazwą w `text-secondary`; w komputerze z wcięciem, w telefonie bez. Powód: wcięcie zabierałoby szerokość telefonu (D-396).
- Rozwinięte drzewa trwają przy zmianie zakładki i zwijają się przy wejściu na ekran. Powód: zmiana zakładki nie jest wejściem (reguła A screen is entered by a change of its address).
- Licznik pod nazwą zakładki i linie wierszy drzew stoją w `text-label`, a zdanie pod tytułem w `text-secondary`; żaden nie jest `accent`. Powód: `accent` zaprasza do działania (D-499), a te liczby tylko mówią, ile czego jest.
- Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, ten sam element w rogu kafla, w karcie i w wierszu drzewa, w kolejności czytania po nazwie; nigdy tekst w `discovery` bez wypełnienia ani w `accent`. Kropka zakładki niesie słowa „Coś nowego” jako `title` i tekst dla czytnika, bez widocznych słów. Powód: kolor nie mówi nic czytnikowi (D-534, D-416).

### The screen of a map run

- **Decision:** D-314 · D-620 · D-621 · D-622 · D-711 · D-311 · D-515 · D-280 · D-281 · D-282 · D-346 · D-288 · D-482 · D-130 · D-132 · D-133 · D-135 · D-148 · D-271 · D-272 · D-291 · D-315 · D-316 · D-317 · D-319 · D-320 · D-321 · D-322 · D-334 · D-335 · D-336 · D-308 · D-349 · D-364 · D-720 · D-365 · D-366 · D-367 · D-372 · D-373 · D-415 · D-337 · D-509 · D-450 · D-178 · D-04 · D-407 · D-57 · D-58 · D-62 · D-64 · D-125 · D-186 · D-387 · D-455 · D-467 · D-471 · D-338 · D-339 · D-343 · D-344 · D-383 · D-46 · D-512 · D-513 · D-368 · D-370 · D-173 · D-122 · D-124 · D-185 · D-216 · D-188 · D-208 · D-323 · D-507 · D-501 · D-276 · D-279 · D-39 · D-40 · D-42 · D-43 · D-44 · D-396 · D-499 · D-550 · D-551 · D-552 · D-553 · D-554 · D-555 · D-830 · D-831 · D-832 · D-833 · D-834 · D-835
- **Invariant:** none
- **Good:** Plakietka nad głową maga nad ciepłem sceny, w swoich kolorach.
- **Bad:** Szron pod ciepłem i złotem sceny.

Plik: `src/browser/view/run-screen.tsx` z `src/browser/run-screen.css` — obszary, jedno drzewo obu układów, zakładki telefonu (`src/browser/view/controls/react-tab-bar.tsx`), ramka sceny z elementami nad płótnem, okno końca; nagłówek z „⋯” `src/browser/view/run-header.tsx` (`src/browser/view/controls/react-more-menu.tsx`), ramka „Teraz / Potem” `src/browser/view/now-rows.tsx`, świat z plakietkami plecaka i wyposażenia `src/browser/view/world-area.tsx` (`src/browser/view/controls/react-item-badge.tsx`), scena `src/browser/view/scene-view.tsx` (płótno, nieruchomy obrazek i elementy strony nad płótnem), gospodarz płótna `src/browser/view/scene-host.ts`, krajobraz i światło mapy `src/browser/view/map-landscape.ts`, ruch i jego czasy `src/browser/view/scene-timeline.ts`, `src/browser/view/scene-thing.ts` i `src/browser/view/scene-movement.ts`, walka `src/browser/view/scene-fight*.ts` (plan tur, klatka walki i to, co scena z niej pokazuje), warstwy tego, co postać nosi, `src/browser/view/worn-layers.ts`, spotkana postać archetypu `src/browser/view/scene-archetype.ts`, kamera `src/browser/view/scene-closer-view.ts`, rysunek `src/browser/view/stage.ts` z plikami `src/browser/view/stage-*.ts`, wiersz ciała `src/browser/view/body-row-cells.tsx`, kronika `src/browser/view/tabs-area.tsx`, okno końca `src/browser/view/end-window.tsx`; edytor `src/browser/view/rule-list.tsx`, edycja reguły `src/browser/view/rule-editing.tsx` i `src/browser/view/rule-panel.tsx`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Oba układy stawiają jedno drzewo w kolejności telefonu — świat, program z paskiem odkrycia i paskiem zakładek, plecak z rysunkiem mapy, obszar zakładek — a komputer rozstawia je siatką, nie `order`; treść niewybranej zakładki jest `hidden`, nie usunięta. Powód: czytnik i klawiatura idą za dokumentem, a zmiana szerokości nie buduje części od nowa.
- Kartą jest w komputerze obszar programu i zakładek, a w telefonie każda ich część; klasę `card` daje ekran według układu. Powód: obszar telefonu nie rysuje pudełka.
- Plakietki „teraz” i „potem” stoją po prawej wiersza reguły, w linii pierwszego warunku, nie w linii czynności. Powód: łamana linia czynności zrzucała je pod czynność, na lewo.
- W telefonie tekst wiersza „Teraz” dłuższy niż dwie linie kończy się w drugiej wielokropkiem, a czytnik ekranu dostaje go w całości. Powód: wiersz trzyma jedną wysokość (D-334), więc początek tekstu zostaje widoczny i żadna linia nie wychodzi poza ramkę (D-396).
- W telefonie przy przewijaniu trzyma się u góry okna sam pasek zakładek; nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną, a „in sight” D-515 znaczy „w nagłówku, nie za „⋯””. Powód: treść zakładki dostaje wysokość okna.
- W telefonie miejsce sceny zabiera boczny odstęp karty sceny, więc scena sięga jej ramki; próg między jej rozmiarami to szerokość okna, przy której miejsce mieści 672 px, liczona z odstępu strony, ramki karty i najszerszego klasycznego paska przewijania, z arytmetyką w komentarzu. Powód: przy 360 px scena 336 × 152 px stoi w karcie cała (D-349).
- Warstwy sceny od dołu: na płótnie niebo; dalekie pasy; podłoże; ślady na podłożu; stojące rzeczy i boczne ściany od najdalszych, z cieniami; pasma mgły albo pyłu z pogody; potem, w stałej kolejności i bez sprawdzania głębi, rekwizyty, ognisko, stworzenie, w walce obrazy zaklęcia i znaki skutków, spotkana postać archetypu, poświata Otuliny i mag (figura z kilku obrazków w jednej płaszczyźnie: w staniu, biegu i śmierci z warstw ciała, tego, co nosi, i broni w ręce, a w ruchu z opisu z części figury, D-711, z rzeczą albo bronią w ręce jako jednym z nich; połówki broni, która pękła, i broń w locie rzutu leżą za figurą, a poświata pod wszystkimi, także pod nimi i pod dalszą ręką), a nad magiem kurz po nieudanym zbieraniu; nad nimi ziarna śniegu albo pyłu; na tak narysowanym obrazie poświata jasnych miejsc i rozmycie góry, dalej ciepło albo złoto, chłodna warstwa po śmierci z zimna, szron i drobinki światła; nad płótnem, jako elementy strony, lot ikony, plakietki odkrycia i plakietka nad głową. Mgła, która gęstnieje z odległością, i zamglenie dalekich pasów należą do rysowania krajobrazu, a drżenie gorącego powietrza rusza tylko krajobrazem. Powód: ciepło i złoto barwią to, co pod nimi, a szron, drobinki i plakietki zostają na własnych kolorach (D-315, D-320, D-322); żadne drzewo ani skała nie zasłania figury, ognia ani rekwizytu (D-622); ręce maga sięgają w rekwizyt i zasłoniłyby kurz, który stoi przy nim (D-366).
- Walkę scena pokazuje turami, które zachodzą, ruchami obu stron: postaci z opisu (`src/browser/sim/data/movements-fight.ts`), stworzenia z klatek jego arkuszy (`src/browser/sim/data/creature-movements.ts`), z obrazami zaklęć i znakami skutków, które trwają przez tury albo do końca walki (`src/browser/sim/data/fight-effects.ts`), tymi samymi po mocy zaklętej broni, od chwili trafienia i bez błysku. Postać trzyma rzecz, którą uderza, rzuca albo opatruje ranę, a rzucona broń leci z ręki do stworzenia. Co zajmuje turę, ile trwa i co widać przy krótkim czasie, mówią D-830–D-833. Powód: walka pokazuje, co robi program (D-830).
- Kamera w walce pokazuje mniejszy prostokąt kadru, powiększony 1,28 raza na cały obraz, więc wszystko w scenie rośnie o tyle samo; dolna krawędź prostokąta leży na dolnej krawędzi kadru, a jego środek na środku między obiema stronami, w granicach kadru. Każdy ruch kamery trwa 400 ms czasu rzeczywistego w każdym tempie, zaczyna i kończy wolno, rusza od tego, co widać w tej chwili, i stoi w pauzie gracza; na przystanku kamera wraca razem z efektem chwili. Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko, a pod ograniczeniem ruchu zawsze pokazuje cały kadr. Rozmycie góry obrazu i drżenie gorącego powietrza liczą się w liniach płótna, więc dostają pokazywany prostokąt; szron i drobinki światła nie ruszają się z kamerą. Powód: D-835; krajobraz jest sprawdzony dla jednego miejsca kamery (D-622).
- Ikona zebranej rzeczy leci między miejscami, w których widać rekwizyt i postać, w swojej wielkości, a plakietki odkrycia stoją w swoich miejscach kadru. Plakietka nad głową stoi tylko przy zwykłym widoku: w walce jej nie ma (D-320), a w powrocie kamery, najwyżej 400 ms, czeka, aż kamera wróci. Powód: idąc za głową, ruszałaby się z kamerą, a stojąc w zwykłym miejscu w czasie powrotu, zasłaniałaby twarz.
- Obraz sceny nie trzęsie się przy ciosach. Powód: cios czyta się z ruchu obu stron (D-833).
- Ciepło passy i złoto ukończenia to jeden krok wykończenia gotowego obrazu w `src/browser/view/stage-finish.ts`, a złoto stoi w miejscu ciepła: kolor to token `--scene-warmth` albo `--scene-gold`, krycie z tokenu idzie liniowo w proporcji siły, a krycie ciepła daje pora dnia; każdy piksel przesuwa odcień wzorem trybu mieszania „color” z CSS i odzyskuje swoją luminancję WCAG, a chłodna warstwa leży nad tym tym samym wzorem, bez przywracania luminancji. Utrata passy prowadzi ciepło równo od tego, jakie stało, a powrót przerwany wyjściem stoi na docelowym. Powód: kolory daje plik tokenów (D-553), a ciepło i złoto nie zmieniają jasności obrazu (D-620).
- Spotkana postać archetypu stoi przy odkryciu obok maga w pierwszej klatce stania, złożona z warstw ciała i ubrania startowego, rysowana przed nim, jak stworzenie, a po „Wznów” odchodzi: biegnie do prawej krawędzi w 300 ms, a pod ograniczeniem ruchu przez ten czas stoi w miejscu i znika; jej klatki patrzą w prawo, więc odbija się ją, gdy patrzy w lewo. Powód: spotkany nie zostaje w scenie po „Wznów” (D-316, D-317).
- Poświata Otuliny to dwa pasma elips z pikseli sceny na siatce klatki maga, rdzeń o 60 % półosi obrzeża, kolor `--scene-otulina-glow`, krycia `--scene-otulina-glow-*`; płótno rysuje ją tuż pod magiem, w świetle i cieple sceny. Powód: piksel poświaty jest pikselem sceny w obu rozmiarach (D-271, D-349); czy się wyróżnia, ocenia wykonawca zmiany (D-415).
- Szron płótno rysuje po wykończeniu obrazu, pod samymi drobinkami światła, na pikselach sceny, w kolorach tokenów `--scene-frost-*`, bez światła, mgły, poświaty i rozmycia, od dwóch pikseli grubości, obrys razem z wypełnieniem (D-372); obrys to piksel, który wypełnienie i kryształki zostawiają przy wewnętrznym brzegu. Zmiana światła, pogody, ciepła, złota, chłodnej warstwy, wykończenia albo krajobrazu, która zmienia to, co leży pod szronem, wymaga nowego pomiaru kolorów w `tests/view/scene-frost-contrast.test.mjs`. Powód: na jasnym tle szron odcina obrys, a na ciemnym wypełnienie, z 3:1 (D-271), a test porównuje tokeny z kolorami zmierzonymi raz.
- Nieruchomy obrazek krajobrazu rodzaju miejsca mapy stoi w miejscu sceny, dopóki płótno jej nie rysuje, i pauza go nie szarzy. Pokazuje układ pierwszej mapy tego rodzaju, w pełnym świetle dnia, bez pory, pogody, rekwizytów i ogniska (D-551), a składa go `scripts/scene-stills.mjs`. Gdy sceny nie da się narysować, pod nim, w osobnym wierszu miejsca sceny, stoi „Nie da się teraz pokazać animacji, ale gra działa dalej.” w `text-secondary` na `panel`, poza częścią ukrytą przed czytnikiem. Powód: obrazek jest ozdobą (D-321), a zdanie czytnik ma przeczytać (D-551, D-552).
- Szarość pauzy to jeden filtr CSS na elemencie, który trzyma płótno i elementy strony, więc obejmuje plakietkę nad głową; szarość martwego maga i wygasłego ogniska płótno nakłada na same ich obrazki, przed światłem. Powód: pauza zatrzymuje całą scenę, a śmierć i wygaśnięcie dotyczą jednej rzeczy (D-316, D-322).
- Zbieranie każdego zasobu to ruch z opisu w `src/browser/sim/data/movements-gathering.ts`, który zasoby mogą dzielić, wspólny dla „Zbierz” i „Obchodu”, a jako obraz pod ograniczeniem ruchu wskazuje ten, po którym widać, co postać robi. Powód: pod ograniczeniem ruchu postać stoi na tym jednym obrazie (D-317, D-364).
- Każda czynność poza walką i zbieraniem ma w `src/browser/sim/data/movements-doings.ts`, a otwierana przez gałąź bez liczby w `src/browser/sim/data/movements-branches.ts`, wiersz z ruchem, który może dzielić z inną czynnością, tak jak rzecz w ręce z `src/browser/sim/data/things-doings.ts` (D-720); „Idź” i „Idź — ognisko” idą zwykłym krokiem bez rzeczy czynności w ręce. Broń postaci jest w ręce w każdym ruchu, którego dane mówią `weaponHand: "free"`, nigdy nie zasłania twarzy ani brody, a na obrazie pod ograniczeniem ruchu widać co najmniej połowę jej rysunku, poza dwiema ostatnimi klatkami umierania rzemieślnika, w których głowa leży przed ręką z bronią (D-540, D-832). Nowy ruch różni się od innych całym ciałem, a obraz pod ograniczeniem ruchu pokazuje rzecz, jeśli jest w ręce. Rzecz, która ma wyglądać na świecącą, nie daje światła, a iskry i płomienie w ręce błyskają najwyżej trzy razy na sekundę. Powód: w telefonie same dłonie mają kilka pikseli.
- Arkusze i położenie stworzenia scena bierze z jego identyfikatora w danych i obniża klatkę o `SCENE_FIGHT.sink`. Powód: łapy niedźwiedzia i lisa stoją nad dołem klatki.
- Efekt chwili, w której czas stoi, liczy się z czasu tej chwili, a ostatni obraz to ten sam opis bez efektu; chwilę czyta się ze zdarzeń wywołania (D-04), a o końcu efektu gospodarz sceny mówi ekranowi po zegarze, bez rysowania klatek. Powód: scena narysowana od nowa i pod ograniczeniem ruchu stoi od razu na ostatnim obrazie.
- Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie. U postaci bez energii natury karty są trzy: w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; każda para bierze tyle szerokości, ile ma kart. Powód: tak rysuje makieta; zdrowie samo w parze połowy wiersza nie bierze (D-178, D-509).
- Strefy skali temperatury rozdziela przerwa `--frame-width`, a kreska ma jasny środek `--bar-width` między bokami `--frame-width`; liczby skali stoją w `temperatureZones`. Powód: cała ciemna kreska wyglądałaby jak jeszcze jedna przerwa (D-509).
- Alarm znaczą klasy `alarm`, `note-danger` i na skali `holds-marker`; pasek i kreska zmieniają się płynnie, a przy pierwszym rysowaniu i pod ograniczeniem ruchu od razu. Powód: wiersz nie skacze przy odczytach.
- Ramkę komórki temperatury znaczą `frame-warming` i `frame-cooling`, w grubości ramki przycisku, bez ruchu. Powód: obwódka fokusu jest grubsza i odsunięta (D-47).
- Objaśnienie to akapit przepływu w `text-secondary` w rozmiarze szczegółu, ze słowami z `bodyExplanation`; które stoi otwarte, jest stanem komponentu, nie gry ani zapisu, z `aria-expanded`. Powód: stan widoku żyje w jego komponencie (D-407).
- Napis ciosu stoi nieruchomo w prawym dolnym rogu karty zdrowia, pod paskiem, w `danger`, i tylko gaśnie. Powód: unoszący się zasłoniłby koniec paska albo wszedł na sąsiada (D-396).
- Ruch wiersza daje sam CSS: TypeScript znaczy `data-standing` i `data-blow`, a ograniczenie ruchu czyta reguła `@media (prefers-reduced-motion: …)`. Powód: D-04 pozwala czytać to ustawienie w TypeScripcie tylko scenie.
- Filtry kroniki mają czcionkę wspólnego przycisku, a lista i pusta kronika Geist Mono (D-46), zdanie pustej w `text-secondary`. Powód: filtr to przycisk, nie wpis; pusta jak puste listy Map (D-325).
- Okno końca rzuca cień, choć menu i okienka nad ekranem go nie mają. Powód: stoi w miejscu ekranu, więc cień nie przyciemnia niczego pod ręką, a pasek menu nad nim trzyma próg D-42 przy brzegu cienia.
- Wysokość okna końca ogranicza `max-height` w `vh`, w telefonie w `svh`. Powód: okno otwiera się przy stronie u góry, z paskiem adresu telefonu.
- W oknie końca tytuł stoi w `text-strong`, sekcje dzieli linia `divider`, numer reguły „Nie zadziałały ani razu” w `text-label`; odkrycie samym tekstem w `discovery` z belką w jego kolorze, bez przycisku. Powód: role D-39 i D-40; regułę z odkrycia gracz dopisuje przez „+ reguła” (D-124).
- „Ostatnie minuty” i akapit ostatniego starcia stoją w Geist Mono, minuta w `text-label`, wpis w roli swojego rodzaju; reszta okna czcionką gry. Powód: to wpisy kroniki (D-46).
- Kawałki paska „Na co poszedł czas” dzieli szczelina `--frame-width`, kawałek jest długi jak jego udział w minutach, a pod paskiem legenda w tej samej kolejności z nazwą i procentem w `text-label`. Powód: kawałki mają jeden kolor (D-368).
- Przyciski okna końca to wspólne `ReactButton`, bez własnego `<button>`, czcionki i wyglądu; ostrzeżenia o przyciętym planie i o rzeczach, których się nie wnosi, stoją obok „Restart” w `warning`, każde w swojej linii, w tej kolejności. Powód: wygląd przycisku stoi we wspólnej kontrolce (D-44).
- Korzeń okna końca to `section` z `role="dialog"`, `aria-labelledby` tytułu i `tabIndex` −1, który bierze fokus raz, przy otwarciu; część przewijana ma `tabIndex` 0; bez `aria-modal` i bez pułapki fokusu. Powód: Escape działa po kliknięciu w okno, klawiatura przewija część bez kontrolek, pasek menu zostaje osiągalny.
- W telefonie przy trzech i więcej przyciskach „Otwarte: {mapa} →” przewijają się one w oknie końca we własnym polu, na dwa i pół wiersza przycisków, a „Restart” z ostrzeżeniami i „Zakończ” stoją nad nim, poza przewijaniem; przy mniej niż trzech i w układzie komputera przyciski stoją razem, bez osobnego pola. Powód: mapa otwierająca wiele map zostawiała raportowi kilkadziesiąt pikseli, a przycięty w połowie ostatni przycisk mówi, że lista idzie dalej.
- Strona wszystkich stanów nie ma próbki okna końca, tylko jego przyciski. Powód: treść okna to stan gry (D-45).
- Układ telefonu świata — karty z otwartym objaśnieniem i napisem ciosu, plakietki plecaka i wyposażenia — sprawdza przy 360 px pomiar `.claude/skills/loop2-play/SKILL.md`. Powód: jsdom układu telefonu nie stosuje.
- Na każdej mapie z nocą, także dodanej później, postać i jej ruch są czytelne na telefonie; agent sprawdza to na zrzucie w szerokości telefonu. Powód: noc zaciemnia scenę, a telefon pokazuje ją mniejszą (D-349); żaden test tego nie sprawdza.
- Śnieg pada — „prószy śnieg”, „gęsty śnieg” albo „zawieja” — tylko na mapie, na której jest najwyżej 7 °C, także na mapie dodanej później. Powód: padający śnieg na cieplejszej mapie przeczyłby jej temperaturze.
- Każdy układ krajobrazu zostawia miejsce na siedem rekwizytów, po jednym na surowiec, w kolumnach 16–319 i liniach 122–151 kadru: nie wchodzi w nie nic, co stoi, ani daleki pas, a ślady leżące płasko mogą; na mapie stoi naraz najwyżej sześć rekwizytów. Krajobraz, który nie pomieści siedmiu bez utraty tego, co pokazuje jego rodzaj, nie jest dla nich rysowany od nowa: jego układ, z zajętymi kolumnami i liczbą miejsc, stoi w liście `ROOM_EXCEPTIONS` w `tests/view/layout-rules.mjs`, a pozostałe reguły układu dalej spełnia. Powód: zasłonięty rekwizyt to rzecz, której zbierania gracz nie widzi (D-622).

Co pokazuje każdy z dwunastu rodzajów miejsc i na jakim podłożu stoi (D-314). Powód: poprawka krajobrazu bez tego opisu postawiłaby na Pustkowiu śnieg.

| Rodzaj miejsca | Co widać                                                                                  | Podłoże                                             |
| -------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Skraj lasu     | rzadkie młode drzewa po jednej stronie, po drugiej otwarta łąka i niska linia lasu daleko | śnieg w łatach, spod niego sucha trawa              |
| Las            | drzewa paczki ustawione w głąb                                                            | śnieg                                               |
| Głębszy las    | grube pnie ucięte górną krawędzią kadru, za nimi ciemna ściana świerków                   | śnieg                                               |
| Wataha         | wydeptana polana, wielki głaz, kości i ślady łap                                          | śnieg zadeptany                                     |
| Wyręb          | pniaki, leżące kłody i stos drewna, prześwit, ściana lasu daleko                          | śnieg z trocinami                                   |
| Matecznik      | powalone drzewa, wielkie wykroty z korzeniami, ciemna jama pod jednym z nich              | śnieg i ciemna ściółka                              |
| Jar            | strome ściany po obu stronach, zwisające korzenie, wąski pas nieba, zamarznięty strumień  | śnieg na dnie, ściany z gołej ziemi                 |
| Pustkowie      | pusty, płaski horyzont, pojedyncze suche drzewa                                           | sucha rdzawa ziemia ze szronem, bez śniegu          |
| Legowisko      | skalny występ z ciemnym wejściem do jaskini, kości                                        | sucha rdzawa ziemia ze szronem                      |
| Martwa strefa  | zwęglone pnie, szczeliny w ziemi                                                          | spękana popielata ziemia, ani śladu śniegu i szronu |
| Zbocze         | stok wznoszący się w tle, skały i karłowate sosny                                         | śnieg z wystającą skałą                             |
| Grań           | wąski grzbiet, za nim przepaść i dalekie szczyty, żadnych drzew                           | goła skała, lód i nawiany śnieg                     |

### The list of accounts

- **Decision:** D-410 · D-411 · D-281 · D-280 · D-402 · D-507 · D-44 · D-39 · D-40 · D-325
- **Invariant:** none
- **Good:** Potwierdzenie „Zablokuj” pod wierszem, z „Tak, zablokuj” i „Wróć”.
- **Bad:** „Zablokuj” przy koncie z rolą właściciela.

Pliki: `src/browser/view/accounts-screen.tsx` z `src/browser/accounts-screen.css` — wiersz konta i potwierdzenie; `src/browser/view/accounts-entry.ts` — stan odczytu, operacji i potwierdzenia, wzór dla nowego ekranu.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Nad listą stoi „Panel właściciela” w `text-strong`, też przy wczytywaniu i błędzie. Powód: żadna pozycja paska nie znaczy ekranu (D-281).
- W wierszu adres w `text-strong`, blokada w `warning` przy koncie zablokowanym, inaczej w `text`, uprawnienie i rola w `text`, ich podpisy w `text-label`. Powód: adres czyta się najpierw, a gra zablokowanego konta się nie wykona (D-39, D-40).
- Potwierdzenie „Zablokuj” stoi jak „Zacznij od nowa” (D-402): pod wierszem zdanie o skutkach w `warning`, niszczące „Tak, zablokuj” i zwykłe „Wróć”, w rzędzie, który się zawija, przyciski zaraz po zdaniu, bez marginesu, który spycha je na koniec wiersza; „Zablokuj” nic nie wysyła, „Tak, zablokuj” wysyła, „Wróć” je zamyka bez zmiany. Powód: to nie formularz, więc „Wróć” nie jest akcją poboczną (D-275).
- Pusta lista stoi bez pozycji z jednym zdaniem w `text-secondary`, jak puste listy Map (D-325), a odmowa albo brak połączenia jednym zdaniem w `warning` nad listą (D-44); słowa pisze autor ekranu.

## Examples

### Mockups

Makieta — także zrzut ekranu gry loop pod https://kantarion.bieda.it/, od
której loop2 zaczyna wygląd — jest wzorcem, z którym porównuje się ekran, nie
jego specyfikacją. Znaczenia na ekranie biorą się ze styleguide'u, a wartości
z pliku tokenów. Kolor odczytany z makiety nie staje się przez to wartością
roli: wartość i jej źródło ustala się z człowiekiem.

### Plan of a user-interface change

Zmiana interfejsu idzie w kolejności: najpierw środowisko i biblioteka, potem
wartości w ich źródle, potem jeden ekran, potem jego stany. Dla loop2 ta
kolejność to: czcionki Geist w plikach produktu i ich kopiowanie przy
budowaniu; plik tokenów z wartościami i ich źródłami; arkusz stylów gry na
tokenach razem z siatką terenu; wspólne kontrolki w ich stanach i strona
wszystkich stanów. To przykład, nie reguła.

## Where in code

- `src/browser/tokens.css`
- `src/browser/view/controls/`
- `src/browser/kitchen-sink/index.html`
- `src/browser/drawings/index.html`
